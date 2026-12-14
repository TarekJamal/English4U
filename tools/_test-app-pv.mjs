/* لقطات مشهد المبني للمجهول في التطبيق (u10) + قياس صناديق العناصر */
import { spawn } from "node:child_process";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9346;
const BASE = "http://127.0.0.1:4319/";
const OUT = path.join(process.cwd(), "tools", "_shots", "motion");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-apppv-"));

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
const guard = setTimeout(() => { console.error("HARD_TIMEOUT"); try { chrome.kill(); } catch {} process.exit(3); }, 90000);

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
const waitFor = (sel, timeout = 9000) => evaluate(`new Promise(r => {
  const t = setInterval(() => { if (document.querySelector(${JSON.stringify(sel)})) { clearInterval(t); r(true); } }, 60);
  setTimeout(() => { clearInterval(t); r(false); }, ${timeout});
})`);
const shotStage = async (name) => {
  const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await writeFile(path.join(OUT, name + ".png"), Buffer.from(data, "base64"));
};
const scrollIt = async () => {
  await evaluate(`document.querySelector('.anim-player')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await sleep(250);
};
const boxes = () => evaluate(`(() => {
  const svg = document.querySelector('.anim-player__svg');
  const grab = (sel) => { const el = svg.querySelector(sel); if (!el) return null; const b = el.getBBox(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width), h: Math.round(b.height) }; };
  const texts = [...svg.querySelectorAll('text')].map(t => ({ t: t.textContent.trim().slice(0, 18), ...(() => { const b = t.getBBox(); return { x: Math.round(b.x), y: Math.round(b.y), w: Math.round(b.width) }; })() }));
  return {
    panel: grab('.pv-passive rect'),
    chipSub: grab('.pv-chip-sub rect'),
    chipObj: grab('.pv-chip-obj rect'),
    finalChip: grab('.pv-final rect'),
    mover: grab('.pv-mover rect'),
    bySara: grab('.pv-by rect'),
    texts,
  };
})()`);

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
await goto(BASE + "?nosw=1");
await evaluate(`localStorage.setItem('lingua.prefs.v1', JSON.stringify({ onboarded: true, lang: 'ar', theme: 'light', motion: 'full' }))`);
await goto(BASE + "?nosw=1&r=5");
await waitFor(".anim-player");
await evaluate(`location.hash = '#/unit/u10'`);
await waitFor(".anim-player");
await sleep(900);
await scrollIt();
console.log("BOXES_NATURAL", JSON.stringify(await boxes()));
await shotStage("app-pv-t09");
await sleep(2000);
await shotStage("app-pv-t29");
await sleep(1600);
await shotStage("app-pv-t45");

// وضع تقليل الحركة: الملصق الثابت (حالة المستخدم في اللقطة)
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await evaluate(`location.hash = '#/unit/u10'`);
await sleep(800);
await scrollIt();
console.log("BOXES_REDUCED", JSON.stringify(await boxes()));
await shotStage("app-pv-reduced");

ws.close();
clearTimeout(guard);
chrome.kill();
