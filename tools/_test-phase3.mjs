/* فحص المتبقي: مفتاح تذكير المراجعة + بطاقة المشاركة في البروفايل + تمرين وحدة الأسئلة */
import { spawn } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9350;
const BASE = "http://127.0.0.1:4319/";
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-phase3-"));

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
const waitFor = (sel, timeout = 9000) => evaluate(`new Promise(r => {
  const t = setInterval(() => { if (document.querySelector(${JSON.stringify(sel)})) { clearInterval(t); r(true); } }, 60);
  setTimeout(() => { clearInterval(t); r(false); }, ${timeout});
})`);

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
await goto(BASE + "?nosw=1");
await evaluate(`localStorage.setItem('lingua.prefs.v1', JSON.stringify({ onboarded: true, lang: 'ar', theme: 'light', motion: 'full' }))`);
await goto(BASE + "?nosw=1&r=9");
await waitFor(".anim-player", 3000).catch(() => false);

// مفتاح التذكير في الإعدادات
await evaluate(`location.hash = '#/settings'`);
await waitFor('[data-switch="dailyRemind"]');
await sleep(400);
await evaluate(`document.querySelector('[data-switch="dailyRemind"]')?.click()`);
await sleep(400);
const remindState = await evaluate(`({
  pref: window.__lingua.prefs.get('dailyRemind'),
  checked: document.querySelector('[data-switch="dailyRemind"]')?.getAttribute('aria-checked'),
  permission: ('Notification' in window) ? Notification.permission : 'unsupported',
})`);
console.log("DAILY_REMIND", JSON.stringify(remindState));

// بطاقة المشاركة في البروفايل
await evaluate(`location.hash = '#/profile'`);
await waitFor("#profile-share", 9000);
await sleep(500);
await evaluate(`document.querySelector('#profile-share')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
await sleep(300);
const shareCap = await evaluate(`({
  hasShare: typeof navigator.share,
  canShareFile: (() => { try { return navigator.canShare?.({ files: [new File(["x"], "a.png", { type: "image/png" })] }); } catch (e) { return "err:" + e.name; } })(),
})`);
console.log("SHARE_CAP", JSON.stringify(shareCap));
await evaluate(`document.querySelector('#profile-share')?.click()`);
await sleep(2200);
const shareToast = await evaluate(`[...document.querySelectorAll('.toast')].map(t => t.textContent.trim())`);
console.log("SHARE_TOAST", JSON.stringify(shareToast));

// تمرين وحدة الأسئلة الأولى يُرسم
await evaluate(`location.hash = '#/unit/u15/practice'`);
await waitFor("#q-card", 9000);
await sleep(600);
const qInfo = await evaluate(`({
  type: document.querySelector('.practice-type')?.textContent?.trim() || null,
  prompt: document.querySelector('.q-prompt')?.textContent?.trim().slice(0, 60) || null,
  options: document.querySelectorAll('.q-option').length,
})`);
console.log("U15_PRACTICE", JSON.stringify(qInfo));
console.log("ERRORS", JSON.stringify(errors));

ws.close();
clearTimeout(guard);
chrome.kill();
