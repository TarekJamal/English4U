/* ==========================================================================
   Lingua Motion — QA شامل للمشاهد الاثني عشر
   يفتح كل صفحة demo في Chrome بلا واجهة عبر CDP، ويتحقق من:
   التشغيل/الإيقاف، التقدم، الإعادة، السرعة، تقليل الحركة، النطق،
   عدم وجود أخطاء كونسول/404، والتجاوب عند 390px. ويحفظ لقطات للمراجعة.
   التشغيل: node tools/_qa-motion.mjs
   ========================================================================== */

import { spawn } from "node:child_process";
import { mkdtemp, writeFile, mkdir } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9335;
const BASE = "http://127.0.0.1:4319";
const OUT = path.resolve("tools/_shots/motion");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

const profile = await mkdtemp(path.join(tmpdir(), "lingua-motion-qa-"));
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
  "--window-size=900,1250",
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
let errors = [];
let badRequests = [];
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
  if (msg.method === "Network.responseReceived" && msg.params.response.status >= 400) {
    badRequests.push(`${msg.params.response.status} ${msg.params.response.url}`);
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

async function waitPlayer() {
  return evaluate(`new Promise(r => {
    const t = setInterval(() => { if (window.linguaPlayer) { clearInterval(t); r(true); } }, 40);
    setTimeout(() => r(false), 8000);
  })`);
}

async function openUnit(n) {
  errors = [];
  badRequests = [];
  // نوقف البدء التلقائي في فحص التحكم اليدوي حتى تكون البداية حتمية
  const url = `${BASE}/demo/unit-${String(n).padStart(2, "0")}.html?autoplay=0&v=${Date.now()}`;
  await goto(url);
  const ready = await waitPlayer();
  await sleep(250);
  return ready;
}

async function inspectInitial(n) {
  return evaluate(`(() => {
    const host = document.querySelector('#stage');
    const svg = host.querySelector('.anim__stage svg');
    const anims = document.getAnimations();
    const pageLinks = [...document.querySelectorAll('.demo-nav a')].map(a => a.getAttribute('href'));
    const style = getComputedStyle(document.documentElement);
    return {
      unit: ${n},
      hasPlayer: !!window.linguaPlayer,
      arms: host.querySelectorAll('[aria-pressed]').length,
      words: host.querySelectorAll('.anim__word').length,
      animations: anims.length,
      paused: anims.filter(a => a.playState === 'paused').length,
      images: svg.querySelectorAll('image, canvas, foreignObject').length,
      svgTag: svg.tagName,
      viewBox: svg.getAttribute('viewBox'),
      navCount: pageLinks.length,
      navHasAll: pageLinks.length === 12 && pageLinks.at(-1) === 'unit-12.html',
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      fonts: { ar: style.getPropertyValue('--font-ar').trim(), en: style.getPropertyValue('--font-en').trim() },
      colors: {
        blue: style.getPropertyValue('--blue').trim(),
        amber: style.getPropertyValue('--amber').trim(),
        dark: style.getPropertyValue('--ink').trim(),
      },
      playerState: window.linguaPlayer.state,
    };
  })()`);
}

const units = [];
const shots = [];
try {
  await send("Page.enable");
  await send("Runtime.enable");
  await send("Network.enable");
  await send("Log.enable");
  await send("Emulation.setDeviceMetricsOverride", {
    width: 900, height: 1200, deviceScaleFactor: 1, mobile: false,
  });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });

  const golden = {};
  for (let n = 1; n <= 12; n++) {
    const ready = await openUnit(n);
    const initial = await inspectInitial(n);
    initial.ready = ready;
    initial.errors = [...errors];
    initial.badRequests = [...badRequests];
    units.push(initial);

    // شغّل: لقطة عند 1.15s ثم عند 2.75s ثم النهاية
    await evaluate(`document.querySelector('[data-act="play"]').click()`);
    await sleep(1150);
    const progress = await evaluate(`(() => {
      const p = window.linguaPlayer.state;
      const bar = document.querySelector('.anim__bar');
      return {
        elapsed: Math.round(p.elapsed),
        playing: p.playing,
        speed: p.speed,
        barNow: bar.getAttribute('aria-valuenow'),
        wordsOn: [...document.querySelectorAll('.anim__word.is-on')].map(w => w.textContent),
        playIcon: document.querySelector('[data-act="play"]').getAttribute('aria-label'),
      };
    })()`);

    if ([7, 9, 10, 11, 12].includes(n)) shots.push(await shot(`u${String(n).padStart(2, "0")}-1150`));
    await sleep(1600);
    if ([7, 9, 10, 11, 12].includes(n)) shots.push(await shot(`u${String(n).padStart(2, "0")}-2750`));

    await sleep(2100);
    await evaluate(`new Promise((resolve) => {
      const t = setInterval(() => {
        if (!window.linguaPlayer.state.playing) { clearInterval(t); resolve(true); }
      }, 30);
      setTimeout(() => { clearInterval(t); resolve(false); }, 1200);
    })`);
    const end = await evaluate(`(() => {
      const p = window.linguaPlayer.state;
      return {
        elapsed: Math.round(p.elapsed),
        playing: p.playing,
        barNow: document.querySelector('.anim__bar').getAttribute('aria-valuenow'),
        label: document.querySelector('[data-act="play"]').getAttribute('aria-label'),
        wordsOn: [...document.querySelectorAll('.anim__word.is-on')].map(w => w.textContent),
      };
    })()`);
    if ([10, 11, 12].includes(n)) shots.push(await shot(`u${String(n).padStart(2, "0")}-end`));

    // إعادة وسرعة
    await evaluate(`document.querySelector('[data-act="replay"]').click()`);
    await sleep(200);
    const replayStart = await evaluate(`Math.round(window.linguaPlayer.state.elapsed)`);
    await evaluate(`document.querySelector('[data-speed="1.5"]').click()`);
    const t0 = await evaluate(`window.linguaPlayer.state.elapsed`);
    await sleep(600);
    const t1 = await evaluate(`window.linguaPlayer.state.elapsed`);
    await evaluate(`document.querySelector('[data-act="play"]').click()`); // إيقاف

    initial.progress = progress;
    initial.end = end;
    initial.replayStart = replayStart;
    initial.speed15 = { delta: Math.round(t1 - t0), speed: await evaluate(`window.linguaPlayer.state.speed`) };
    initial.finalErrors = [...errors];
    initial.finalBad = [...badRequests];
  }

  // فحص البدء التلقائي: صفحة عادية بلا autoplay=0 يجب أن تتحرك خلال ~1.2s
  errors = [];
  badRequests = [];
  await goto(`${BASE}/demo/unit-07.html?v=${Date.now()}`);
  await waitPlayer();
  await sleep(1250);
  const autoplayTest = await evaluate(`({
    state: window.linguaPlayer.state,
    bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow'),
    running: document.getAnimations().filter(a => a.playState === 'running').length,
    paused: document.getAnimations().filter(a => a.playState === 'paused').length,
  })`);
  shots.push(await shot("u07-autoplay"));
  await evaluate(`document.querySelector('[data-act="play"]').click()`); // إيقاف
  await sleep(250);
  autoplayTest.afterPause = await evaluate(`window.linguaPlayer.state.playing`);

  // فحص المعرض: 12 بطاقة + 12 رابطاً + معاينات مرسومة
  await openUnit(1);
  await goto(`${BASE}/demo/index.html?v=${Date.now()}`);
  await sleep(900);
  const index = await evaluate(`(() => ({
    cards: document.querySelectorAll('.demo-card').length,
    nav: document.querySelectorAll('.demo-nav a').length,
    thumbs: document.querySelectorAll('.thumb svg').length,
    navLast: [...document.querySelectorAll('.demo-nav a')].at(-1)?.getAttribute('href'),
    footer: document.querySelector('.demo-foot')?.textContent.trim(),
    headingDirs: [...document.querySelectorAll('.demo-card__body h2')].map((h) => getComputedStyle(h).direction),
    css: getComputedStyle(document.querySelector('.demo-card__body h2')).fontFamily,
    overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
  }))()`);
  const indexErrors = [...errors];
  const indexBad = [...badRequests];

  // فحص 390px + تقليل الحركة
  await send("Emulation.setDeviceMetricsOverride", { width: 390, height: 844, deviceScaleFactor: 1, mobile: true });
  const narrow = {};
  for (const n of [1, 10, 11, 12]) {
    await openUnit(n);
    narrow[n] = await evaluate(`({
      overflow: document.documentElement.scrollWidth - document.documentElement.clientWidth,
      viewW: innerWidth,
      navW: document.querySelector('.demo-nav').getBoundingClientRect().width,
      wrapW: document.querySelector('.wrap').getBoundingClientRect().width,
      stageW: document.querySelector('.anim__stage').getBoundingClientRect().width,
    })`);
    shots.push(await shot(`u${String(n).padStart(2, "0")}-390`));
  }

  await send("Emulation.setDeviceMetricsOverride", { width: 900, height: 1200, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  const reduced = {};
  for (let n = 1; n <= 12; n++) {
    await openUnit(n);
    await sleep(300);
    reduced[n] = await evaluate(`(() => {
      const host = document.querySelector('#stage');
      return {
        state: window.linguaPlayer.state,
        reduceBadge: !!host.querySelector('.anim__reduced'),
        badgeText: host.querySelector('.anim__reduced')?.textContent.trim(),
        wordsOn: host.querySelectorAll('.anim__word.is-on').length,
        barNow: document.querySelector('.anim__bar').getAttribute('aria-valuenow'),
        animations: document.getAnimations().map(a => a.playState),
      };
    })()`);
    if (n >= 10) shots.push(await shot(`u${String(n).padStart(2, "0")}-reduced`));

    // الضغط الصريح يجب أن يشغّل الحركة حتى مع تقليل الحركة
    await evaluate(`document.querySelector('[data-act="play"]').click()`);
    await sleep(600);
    // الحركة في وضع «تقليل الحركة» تُدار عبر currentTime لا playState، لذلك نقيس الزمن والموضع
    reduced[n].afterPlay = await evaluate(`(() => {
      const anims = document.getAnimations();
      return {
        state: window.linguaPlayer.state,
        bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow'),
        maxTime: Math.round(Math.max(0, ...anims.map(a => Number(a.currentTime) || 0))),
        transforms: [...document.querySelectorAll('.anim__stage [style]')]
          .slice(0, 8)
          .map(el => getComputedStyle(el).transform)
          .filter(t => t && t !== 'none')
          .slice(0, 4),
      };
    })()`);
    if (n >= 10) shots.push(await shot(`u${String(n).padStart(2, "0")}-reduced-play`));
    await evaluate(`document.querySelector('[data-act="play"]').click()`); // إيقاف
  }

  // استمع في وضع تقليل الحركة + زر الإيقاف/الاستئناف
  await openUnit(10);
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
  await goto(`${BASE}/demo/unit-10.html?reduced=1&v=${Date.now()}`);
  await waitPlayer();
  await sleep(300);
  await evaluate(`document.querySelector('[data-act="play"]').click()`);
  await sleep(500);
  const reducedPlay = await evaluate(`(() => {
    const anims = document.getAnimations();
    return {
      state: window.linguaPlayer.state,
      bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow'),
      maxTime: Math.round(Math.max(0, ...anims.map(a => Number(a.currentTime) || 0))),
      transforms: [...document.querySelectorAll('.anim__stage [style]')]
        .slice(0, 8)
        .map(el => getComputedStyle(el).transform)
        .filter(t => t && t !== 'none')
        .slice(0, 4),
    };
  })()`);

  console.log(JSON.stringify({ units, autoplayTest, index, indexErrors, indexBad, narrow, reduced, reducedPlay, shots }, null, 2));
} finally {
  try { ws.close(); } catch {}
  try { chrome.kill(); } catch {}
}
