/* فحص تشغيل حقيقي: هل زر التشغيل يعمل بنقرة ماوس فعلية؟ */
import { spawn } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9336;
const URL = "http://127.0.0.1:4319/demo/unit-07.html?v=" + Date.now();
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-click-"));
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
await goto(URL);
await sleep(700);
const before = await evaluate(`(() => {
  const b = document.querySelector('[data-act="play"]');
  const r = b.getBoundingClientRect();
  const x = r.left + r.width / 2, y = r.top + r.height / 2;
  return { state: window.linguaPlayer.state, rect: {x,y,w:r.width,h:r.height}, hit: document.elementFromPoint(x,y)?.outerHTML.slice(0,80), scrollY, innerH: innerHeight };
})()`);
console.log("BEFORE", JSON.stringify(before));
await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: before.rect.x, y: before.rect.y });
await send("Input.dispatchMouseEvent", { type: "mousePressed", x: before.rect.x, y: before.rect.y, button: "left", clickCount: 1 });
await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: before.rect.x, y: before.rect.y, button: "left", clickCount: 1 });
await sleep(500);
const after = await evaluate(`({ state: window.linguaPlayer.state, bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow') })`);
console.log("AFTER500", JSON.stringify(after));
await sleep(1000);
const after2 = await evaluate(`({ state: window.linguaPlayer.state, bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow'), anims: [...document.querySelectorAll('.anim__stage [style]')].length })`);
console.log("AFTER1500", JSON.stringify(after2));
ws.close(); chrome.kill();
