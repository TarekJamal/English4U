/* ==========================================================================
   Lingua — QA for demos/present-simple.html
   يشغّل Chrome بلا واجهة عبر CDP، يتحقق من التشغيل/الإيقاف/السرعة/النهاية/
   تقليل الحركة، ويحفظ لقطات PNG لمراجعة الإخراج البصري.
   التشغيل: node tools/_qa-demo.mjs
   ========================================================================== */

import { spawn } from "node:child_process";
import { mkdtemp, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9333;
const URL = "http://127.0.0.1:4317/demos/present-simple.html";
const OUT = path.resolve("tools/_shots");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = await mkdtemp(path.join(tmpdir(), "lingua-qa-"));
await mkdir(OUT, { recursive: true });

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--disable-extensions",
  "--hide-scrollbars",
  "--force-device-scale-factor=1",
  "--window-size=920,1250",
  "about:blank",
], { stdio: "ignore" });

let wsUrl = null;
for (let i = 0; i < 60 && !wsUrl; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    wsUrl = list.find((t) => t.type === "page")?.webSocketDebuggerUrl || null;
  } catch {}
  if (!wsUrl) await sleep(250);
}
if (!wsUrl) {
  chrome.kill();
  throw new Error("Chrome did not expose a page target");
}

const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => {
  ws.onopen = res;
  ws.onerror = rej;
});

let seq = 0;
const pending = new Map();
const errors = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const { resolve, reject } = pending.get(msg.id);
    pending.delete(msg.id);
    msg.error ? reject(new Error(JSON.stringify(msg.error))) : resolve(msg.result);
    return;
  }
  if (msg.method === "Runtime.exceptionThrown") {
    errors.push("EXCEPTION: " + (msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text));
  }
  if (msg.method === "Log.entryAdded" && msg.params.entry.level === "error") {
    errors.push("LOG: " + msg.params.entry.text);
  }
  if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
    errors.push("CONSOLE: " + msg.params.args.map((a) => a.value ?? a.description).join(" "));
  }
};

function send(method, params = {}) {
  const id = ++seq;
  ws.send(JSON.stringify({ id, method, params }));
  return new Promise((resolve, reject) => pending.set(id, { resolve, reject }));
}

async function evaluate(expression) {
  const r = await send("Runtime.evaluate", {
    expression,
    awaitPromise: true,
    returnByValue: true,
    userGesture: true,
  });
  if (r.exceptionDetails) {
    throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  }
  return r.result.value;
}

async function goto(url) {
  const loaded = new Promise((resolve) => {
    const onMsg = (ev) => {
      const m = JSON.parse(ev.data);
      if (m.method === "Page.loadEventFired") {
        ws.removeEventListener("message", onMsg);
        resolve();
      }
    };
    ws.addEventListener("message", onMsg);
  });
  await send("Page.navigate", { url });
  await loaded;
}

async function shot(name) {
  const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  const file = path.join(OUT, name + ".png");
  await writeFile(file, Buffer.from(data, "base64"));
  return file;
}

const results = {};

try {
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Log.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 900, height: 1200, deviceScaleFactor: 1, mobile: false,
  });

  // ---------------------------------------------------------------- الحركة
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
  await goto(URL + "?v=" + Date.now());
  await evaluate(`new Promise(r => {
    const t = setInterval(() => { if (window.__ps) { clearInterval(t); r(true); } }, 40);
    setTimeout(() => r(false), 8000);
  })`);
  await sleep(350);

  results.initial = await evaluate(`(() => {
    const $ = s => document.querySelector(s);
    const anims = document.getAnimations();
    return {
      reduceClass: document.body.classList.contains('is-reduced'),
      words: document.querySelectorAll('#caption .w').length,
      wordOpacities: [...document.querySelectorAll('#caption .w')].map(w => +getComputedStyle(w).opacity),
      sun: getComputedStyle($('#sun')).transform,
      arm: getComputedStyle($('#arm')).transform,
      bar: getComputedStyle($('#bar')).transform,
      label: $('#play-label').textContent,
      anims: anims.length,
      pausedAnims: anims.filter(a => a.playState === 'paused').length,
      speech: 'speechSynthesis' in window,
      voices: (speechSynthesis.getVoices() || []).length,
      ease: getComputedStyle(document.documentElement).getPropertyValue('--ease').trim(),
    };
  })()`);
  results.initialShot = await shot("01-initial");

  // تشغيل + قياس 1.2 ثانية
  await evaluate(`document.querySelector('#play').click()`);
  await sleep(1200);
  results.playing = await evaluate(`(() => {
    const $ = s => document.querySelector(s);
    return {
      clock: Math.round(window.__ps.clockAnim.currentTime),
      sun: getComputedStyle($('#sun')).transform,
      bar: getComputedStyle($('#bar')).transform,
      wordOpacities: [...document.querySelectorAll('#caption .w')].map(w => +getComputedStyle(w).opacity),
      label: $('#play-label').textContent,
      status: $('#status').innerText.replace(/\\s+/g, ' ').trim(),
      playing: $('#play').classList.contains('is-playing'),
    };
  })()`);
  results.playingShot = await shot("02-playing");

  // إيقاف مؤقت
  await evaluate(`document.querySelector('#play').click()`);
  const pauseA = await evaluate(`window.__ps.clockAnim.currentTime`);
  await sleep(700);
  const pauseB = await evaluate(`window.__ps.clockAnim.currentTime`);
  results.pause = { a: Math.round(pauseA), b: Math.round(pauseB), frozen: Math.abs(pauseB - pauseA) < 40 };
  results.pauseShot = await shot("03-paused");

  // استئناف حتى النهاية
  await evaluate(`document.querySelector('#play').click()`);
  await sleep(5200);
  results.end = await evaluate(`(() => {
    const $ = s => document.querySelector(s);
    return {
      clock: Math.round(window.__ps.clockAnim.currentTime),
      label: $('#play-label').textContent,
      bar: getComputedStyle($('#bar')).transform,
      sun: getComputedStyle($('#sun')).transform,
      arm: getComputedStyle($('#arm')).transform,
      words: [...document.querySelectorAll('#caption .w')].map(w => +getComputedStyle(w).opacity),
      status: $('#status').innerText.replace(/\\s+/g, ' ').trim(),
    };
  })()`);
  results.endShot = await shot("04-end");

  // إعادة
  await evaluate(`document.querySelector('#replay').click()`);
  await sleep(350);
  results.replay = await evaluate(`({
    clock: Math.round(window.__ps.clockAnim.currentTime),
    label: document.querySelector('#play-label').textContent,
    bar: getComputedStyle(document.querySelector('#bar')).transform
  })`);

  // السرعات: قياس تقدّم الساعة مقابل الزمن الحقيقي
  results.speeds = {};
  for (const rate of [0.5, 1, 1.5]) {
    await evaluate(`(() => {
      const b = [...document.querySelectorAll('.seg__btn')].find(x => Number(x.dataset.speed) === ${rate});
      b.click();
      document.querySelector('#replay').click();
    })()`);
    await sleep(250);
    const c0 = await evaluate(`window.__ps.clockAnim.currentTime`);
    await sleep(900);
    const c1 = await evaluate(`window.__ps.clockAnim.currentTime`);
    const delta = c1 - c0;
    results.speeds[rate] = {
      delta: Math.round(delta),
      perSecond: Math.round(delta / 0.9),
      clock: Math.round(c1),
      pressed: await evaluate(`document.querySelector('.seg__btn[data-speed="${rate}"]').getAttribute('aria-pressed')`),
    };
  }
  await evaluate(`document.querySelector('#play').click()`); // إيقاف

  // لقطة الظهيرة: اضبط ساعة المشهد يدوياً على 2000ms بعد الإيقاف
  await evaluate(`(() => {
    document.querySelector('#replay').click();
    document.querySelector('#play').click();
    for (const a of document.getAnimations()) { a.pause(); a.currentTime = 2000; }
    document.querySelector('#bar').style.transform = 'scaleX(0.4)';
  })()`);
  await sleep(250);
  results.noon = await evaluate(`(() => {
    const arm = document.querySelector('#arm');
    const person = document.querySelector('#person').getBoundingClientRect();
    const hand = document.querySelector('#arm circle').getBoundingClientRect();
    return {
      sun: getComputedStyle(document.querySelector('#sun')).transform,
      arm: getComputedStyle(arm).transform,
      hand: { x: Math.round(hand.x), y: Math.round(hand.y) },
      person: { x: Math.round(person.x), y: Math.round(person.y), w: Math.round(person.width), h: Math.round(person.height) },
      handAboveHead: hand.y < person.y + 10,
      words: [...document.querySelectorAll('#caption .w')].map(w => +getComputedStyle(w).opacity),
    };
  })()`);
  results.noonShot = await shot("05-noon");

  // ------------------------------------------------------- تقليل الحركة (OS)
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await goto(URL + "?v=" + Date.now());
  await sleep(600);
  results.reduced = await evaluate(`(() => {
    const $ = s => document.querySelector(s);
    return {
      osMedia: matchMedia('(prefers-reduced-motion: reduce)').matches,
      cls: document.body.className,
      sun: getComputedStyle($('#sun')).transform,
      arm: getComputedStyle($('#arm')).transform,
      words: [...document.querySelectorAll('#caption .w')].map(w => +getComputedStyle(w).opacity),
      playDisabled: $('#play').disabled,
      replayDisabled: $('#replay').disabled,
      speedsDisabled: [...document.querySelectorAll('.seg__btn')].every(b => b.disabled),
      soundDisabled: $('#sound').disabled,
      status: $('#status').innerText.replace(/\\s+/g, ' ').trim(),
    };
  })()`);
  results.reducedShot = await shot("06-reduced");

  // زر الاستماع في وضع تقليل الحركة
  await evaluate(`document.querySelector('#sound').click()`);
  await sleep(400);
  results.reducedSound = await evaluate(`({
    supported: 'speechSynthesis' in window,
    status: document.querySelector('#status').innerText.replace(/\\s+/g, ' ').trim(),
    disabled: document.querySelector('#sound').disabled
  })`);

  // ?reduce=1 مع نظام يسمح بالحركة
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
  await goto(URL + "?reduce=1&v=" + Date.now());
  await sleep(500);
  results.forcedReduce = await evaluate(`({
    cls: document.body.className,
    sun: getComputedStyle(document.querySelector('#sun')).transform,
    words: [...document.querySelectorAll('#caption .w')].map(w => +getComputedStyle(w).opacity),
    playDisabled: document.querySelector('#play').disabled
  })`);

  // ?motion=1 مع نظام يطلب تقليل الحركة
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await goto(URL + "?motion=1&v=" + Date.now());
  await sleep(500);
  results.forcedMotion = await evaluate(`({
    cls: document.body.className,
    playDisabled: document.querySelector('#play').disabled,
    anims: document.getAnimations().length
  })`);

  results.errors = errors;
} finally {
  try { ws.close(); } catch {}
  try { chrome.kill(); } catch {}
}

console.log(JSON.stringify(results, null, 2));
