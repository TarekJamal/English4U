/* تحقق حي من التعميم: unit-11 (كلمة + Hotspot) وunit-08 (لحظة الختم) وunit-12 (كلمة taller) */
import { spawn } from "node:child_process";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9343;
const BASE = "http://127.0.0.1:4319";
const OUT = path.join(process.cwd(), "tools", "_shots", "motion");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-roll-"));

const chrome = spawn(CHROME, [
  "--headless=new",
  `--remote-debugging-port=${PORT}`,
  `--user-data-dir=${profile}`,
  "--no-first-run",
  "--no-default-browser-check",
  "--hide-scrollbars",
  "--window-size=900,1250",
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
const errors = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const p = pending.get(msg.id); pending.delete(msg.id);
    msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result);
    return;
  }
  if (msg.method === "Runtime.exceptionThrown") {
    errors.push(msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text);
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
const waitPlayer = () => evaluate(`new Promise(r => {
  const t = setInterval(() => { if (window.linguaPlayer) { clearInterval(t); r(true); } }, 40);
  setTimeout(() => r(false), 8000);
})`);
const shot = async (name) => {
  const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await writeFile(path.join(OUT, name + ".png"), Buffer.from(data, "base64"));
};
const mouse = async (type, x, y) => send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
const tip = () => evaluate(`(() => { const t = document.querySelector('.anim__tip'); return { hidden: t.hidden, text: t.textContent }; })()`);

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });

// unit-11: قفز إلى 2.6s (لافتة the ظاهرة) ثم Hotspot + نقر كلمة an
await goto(`${BASE}/demo/unit-11.html?autoplay=0&v=${Date.now()}`);
await waitPlayer();
await sleep(400);
await evaluate(`window.linguaPlayer.seek(2600)`);
await sleep(200);
const tagPt = await evaluate(`(() => { const r = document.querySelector('.u11-tagB').getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: tagPt.x, y: tagPt.y });
await sleep(250);
const tipHot = await tip();
const wordPt = await evaluate(`(() => { const r = document.querySelectorAll('.anim__word')[2].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
await mouse("mousePressed", wordPt.x, wordPt.y);
await mouse("mouseReleased", wordPt.x, wordPt.y);
await sleep(250);
const tipWord = await tip();
await shot("demo-u11-the");
console.log("U11_HOTSPOT", JSON.stringify(tipHot));
console.log("U11_WORD_AN", JSON.stringify(tipWord));

// unit-08: تشغيل ثم لقطة لحظة الختم (~2.1s)
await goto(`${BASE}/demo/unit-08.html?v=${Date.now()}`);
await waitPlayer();
await sleep(2150);
const u08 = await evaluate(`({
  playing: window.linguaPlayer.state.playing,
  elapsed: Math.round(window.linguaPlayer.state.elapsed),
  tagOpacity: getComputedStyle(document.querySelector('.u8-tag')).opacity,
  flashAnims: document.querySelector('.anim__flash').getAnimations().length,
})`);
await shot("demo-u08-stamp");
console.log("U08", JSON.stringify(u08));

// unit-12: نقر كلمة taller
await goto(`${BASE}/demo/unit-12.html?autoplay=0&v=${Date.now()}`);
await waitPlayer();
await sleep(400);
const tallerPt = await evaluate(`(() => { const r = document.querySelectorAll('.anim__word')[3].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);
await mouse("mousePressed", tallerPt.x, tallerPt.y);
await mouse("mouseReleased", tallerPt.x, tallerPt.y);
await sleep(250);
const tipTaller = await tip();
console.log("U12_WORD_TALLER", JSON.stringify(tipTaller));
console.log("ERRORS", JSON.stringify(errors));

ws.close();
clearTimeout(guard);
chrome.kill();
