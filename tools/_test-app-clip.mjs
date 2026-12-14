/* تدقيق قصّ النصوص في كل مشاهد التطبيق: أي نص يخرج عن 640x360؟ */
import { spawn } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9347;
const BASE = "http://127.0.0.1:4319/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-clip-"));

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
const guard = setTimeout(() => { console.error("HARD_TIMEOUT"); try { chrome.kill(); } catch {} process.exit(3); }, 120000);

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
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await goto(BASE + "?nosw=1");
await evaluate(`localStorage.setItem('lingua.prefs.v1', JSON.stringify({ onboarded: true, lang: 'ar', theme: 'light', motion: 'full' }))`);
await goto(BASE + "?nosw=1&r=6");

for (let n = 1; n <= 12; n++) {
  const id = `u${String(n).padStart(2, "0")}`;
  await evaluate(`location.hash = '#/unit/${id}'`);
  await evaluate(`new Promise(r => { const t = setInterval(() => { if (document.querySelector('.anim-player__svg')) { clearInterval(t); r(true); } }, 60); setTimeout(() => r(false), 6000); })`);
  await sleep(450);
  const clipped = await evaluate(`(() => {
    const svg = document.querySelector('.anim-player__svg');
    if (!svg) return ['NO SVG'];
    const out = [];
    for (const t of svg.querySelectorAll('text')) {
      try {
        const b = t.getBBox();
        if (b.x < -1 || b.x + b.width > 641 || b.y < -1 || b.y + b.height > 361) {
          out.push(t.textContent.trim().slice(0, 24) + ' @x=' + Math.round(b.x) + ' w=' + Math.round(b.width) + ' y=' + Math.round(b.y));
        }
      } catch {}
    }
    return out;
  })()`);
  console.log(id, clipped.length ? "CLIPPED: " + clipped.join(" | ") : "OK");
}

ws.close();
clearTimeout(guard);
chrome.kill();
