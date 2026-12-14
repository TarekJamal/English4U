/* فحص تطبيق Lingua: وضع تقليل الحركة + التشغيل اليدوي + ?motion=1 */
import { spawn } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9338;
const BASE = "http://127.0.0.1:4319/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-app-"));

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--hide-scrollbars",
  "--window-size=900,1400",
  "about:blank",
], { stdio: "ignore" });
const guard = setTimeout(() => { console.error("HARD_TIMEOUT"); try { chrome.kill(); } catch {} process.exit(3); }, 60000);

let wsUrl;
for (let i = 0; i < 60 && !wsUrl; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    wsUrl = list.find((t) => t.type === "page")?.webSocketDebuggerUrl;
  } catch {}
  if (!wsUrl) await sleep(250);
}
if (!wsUrl) { chrome.kill(); throw new Error("no chrome"); }

const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const p = pending.get(msg.id); pending.delete(msg.id);
    msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result);
  }
};
const send = (method, params = {}) => new Promise((resolve, reject) => {
  const id = ++seq; pending.set(id, { resolve, reject });
  ws.send(JSON.stringify({ id, method, params }));
});
const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};
const goto = async (url) => {
  const loaded = new Promise((resolve) => {
    const h = (ev) => { const m = JSON.parse(ev.data); if (m.method === "Page.loadEventFired") { ws.removeEventListener("message", h); resolve(); } };
    ws.addEventListener("message", h);
  });
  await send("Page.navigate", { url });
  await loaded;
};
const waitFor = (selector, timeout = 9000) => evaluate(`new Promise(r => {
  const t = setInterval(() => { if (document.querySelector(${JSON.stringify(selector)})) { clearInterval(t); r(true); } }, 60);
  setTimeout(() => { clearInterval(t); r(false); }, ${timeout});
})`);
const clickPlay = async () => {
  await evaluate(`document.querySelector('.anim-player [data-act="play"]').scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await sleep(350);
  const info = await evaluate(`(() => {
    const b = document.querySelector('.anim-player [data-act="play"]');
    const r = b.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    return { x, y, hit: document.elementFromPoint(x, y)?.closest('button') === b, yView: innerHeight };
  })()`);
  console.log("STEP click", JSON.stringify(info));
  await send("Input.dispatchMouseEvent", { type: "mousePressed", x: info.x, y: info.y, button: "left", clickCount: 1 });
  await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: info.x, y: info.y, button: "left", clickCount: 1 });
};
const snapshot = () => evaluate(`(() => {
  const root = document.querySelector('.anim-player');
  const play = root.querySelector('[data-act="play"]');
  const bar = root.querySelector('.anim-player__bar i');
  return {
    reduced: root.classList.contains('is-reduced'),
    playing: root.classList.contains('is-playing'),
    disabled: play.disabled,
    label: play.getAttribute('aria-label'),
    bar: getComputedStyle(bar).transform,
    wordsOn: root.querySelectorAll('.anim-cap__word.is-on').length,
    hint: root.querySelector('.anim-player__hint')?.textContent.trim(),
    running: document.getAnimations().filter(a => a.playState === 'running').length,
    anims: document.getAnimations().map(a => ({
      s: a.playState,
      t: Math.round(Number(a.currentTime) || 0),
      c: a.effect?.target?.getAttribute?.('class') || a.effect?.target?.tagName || '?',
    })),
    posters: [...root.querySelectorAll('svg [style]')].length,
  };
})()`);

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
console.log("STEP chrome-ready");

// 1) تهيئة التخزين: تخطّي التهيئة الأولى
await goto(BASE + "?nosw=1");
console.log("STEP loaded-root");
await evaluate(`localStorage.setItem('lingua.prefs.v1', JSON.stringify({ onboarded: true, lang: 'ar', theme: 'light', motion: 'full' }))`);
console.log("STEP prefs-set");
await goto(BASE + "?nosw=1&r=2");
console.log("STEP reloaded");

// 2) وضع تقليل الحركة: إطار نهائي ثابت
await evaluate(`location.hash = '#/unit/u09'`);
console.log("STEP routed");
await waitFor(".anim-player");
console.log("STEP player-ready");
await sleep(500);
const reducedInit = await snapshot();
await evaluate(`document.querySelector('.anim-player')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
await sleep(300);
await send("Page.captureScreenshot", { format: "png" }).then(async ({ data }) => {
  const { writeFile } = await import("node:fs/promises");
  await writeFile(path.join(process.cwd(), "tools", "_shots", "motion", "app-u09-reduced.png"), Buffer.from(data, "base64"));
});
console.log("APP_REDUCED_INIT", JSON.stringify(reducedInit));

// 3) ضغطة صريحة على زر التشغيل يجب أن تحرّك المشهد
await clickPlay();
await sleep(350);
const reducedPlay = await snapshot();
await send("Page.captureScreenshot", { format: "png" }).then(async ({ data }) => {
  const { writeFile } = await import("node:fs/promises");
  await writeFile(path.join(process.cwd(), "tools", "_shots", "motion", "app-u09-reduced-play.png"), Buffer.from(data, "base64"));
});
console.log("APP_REDUCED_PLAY", JSON.stringify(reducedPlay));

// 4) ?motion=1 يتجاوز التفضيل ويشغّل تلقائياً
await goto(BASE + "?nosw=1&motion=1#/unit/u09");
await waitFor(".anim-player");
await sleep(1300);
const forced = await snapshot();
console.log("APP_MOTION_1", JSON.stringify(forced));

ws.close();
clearTimeout(guard);
chrome.kill();
