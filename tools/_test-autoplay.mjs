/* فحص البدء التلقائي في الوضع العادي + الإيقاف/الاستئناف */
import { spawn } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9337;
const URL = "http://127.0.0.1:4319/demo/unit-07.html?v=" + Date.now() + (process.argv[2] || "");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-auto-"));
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

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: process.env.MEDIA || "no-preference" }] });
await goto(URL);
const t0 = await evaluate(`new Promise((resolve) => {
  const t = setInterval(() => { if (window.linguaPlayer) { clearInterval(t); resolve(window.linguaPlayer.state); } }, 30);
  setTimeout(() => { clearInterval(t); resolve(null); }, 4000);
})`);
console.log("PLAYER_READY", JSON.stringify(t0));
await sleep(1200);
const auto = await evaluate(`({ state: window.linguaPlayer.state, bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow') })`);
console.log("AUTO_1200", JSON.stringify(auto));

const b = await evaluate(`(() => { const r = document.querySelector('[data-act="play"]').getBoundingClientRect(); return { x:r.left+r.width/2, y:r.top+r.height/2 }; })()`);
await send("Input.dispatchMouseEvent", { type: "mousePressed", x: b.x, y: b.y, button: "left", clickCount: 1 });
await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: b.x, y: b.y, button: "left", clickCount: 1 });
await sleep(400);
const paused = await evaluate(`({ state: window.linguaPlayer.state, bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow'), icon: document.querySelector('[data-act="play"]').getAttribute('aria-label') })`);
console.log("AFTER_PAUSE", JSON.stringify(paused));
await sleep(400);
const still = await evaluate(`window.linguaPlayer.state`);
console.log("STILL_PAUSED", JSON.stringify(still));
ws.close(); chrome.kill();
