/* فحص جميع وحدات التطبيق: هل المشاهد تتحرك فعلاً؟ (12 وحدة) */
import { spawn } from "node:child_process";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9339;
const BASE = "http://127.0.0.1:4319/";
const OUT = path.join(process.cwd(), "tools", "_shots", "motion");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-appqa-"));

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
const guard = setTimeout(() => { console.error("HARD_TIMEOUT"); try { chrome.kill(); } catch {} process.exit(3); }, 900000);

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
let exceptions = [];
let consoleErrors = [];
let badRequests = [];
ws.onmessage = (ev) => {
  const msg = JSON.parse(ev.data);
  if (msg.id && pending.has(msg.id)) {
    const p = pending.get(msg.id); pending.delete(msg.id);
    msg.error ? p.reject(new Error(JSON.stringify(msg.error))) : p.resolve(msg.result);
    return;
  }
  if (msg.method === "Runtime.exceptionThrown") {
    exceptions.push(msg.params.exceptionDetails?.exception?.description || msg.params.exceptionDetails?.text);
  }
  if (msg.method === "Runtime.consoleAPICalled" && msg.params.type === "error") {
    consoleErrors.push(msg.params.args.map((a) => a.value ?? a.description).join(" ").slice(0, 300));
  }
  if (msg.method === "Network.loadingFailed" && !msg.params.canceled) {
    badRequests.push(`${msg.params.type} ${msg.params.errorText}`);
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
const shot = async (name) => {
  const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await writeFile(path.join(OUT, name + ".png"), Buffer.from(data, "base64"));
};

await send("Page.enable");
await send("Runtime.enable");
await send("Network.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });

await goto(BASE + "?nosw=1");
await evaluate(`localStorage.setItem('lingua.prefs.v1', JSON.stringify({ onboarded: true, lang: 'ar', theme: 'light', motion: 'full' }))`);
await goto(BASE + "?nosw=1&r=2");
await waitFor(".anim-player");

const units = {};
for (let n = 1; n <= 147; n++) {
  const id = `u${String(n).padStart(2, "0")}`;
  exceptions = []; consoleErrors = []; badRequests = [];
  await evaluate(`location.hash = '#/unit/${id}'`);
  const ready = await waitFor(".anim-player");
  await sleep(950);
  units[id] = await evaluate(`(() => {
    const root = document.querySelector('.anim-player');
    const svg = root?.querySelector('.anim-player__svg');
    const bar = root?.querySelector('.anim-player__bar i');
    const anims = document.getAnimations();
    const targets = [...(svg?.querySelectorAll('*') || [])].filter(el => el.style.transform || el.style.opacity).length;
    const html = svg?.innerHTML || '';
    let sig = 0;
    for (let i = 0; i < html.length; i++) sig = (sig * 31 + html.charCodeAt(i)) | 0;
    return {
      ready: !!root,
      viewBox: svg?.getAttribute('viewBox') || null,
      progress: bar ? getComputedStyle(bar).transform : null,
      anims: anims.length,
      active: anims.filter(a => a.playState === 'running').length,
      finished: anims.filter(a => a.playState === 'finished').length,
      targets,
      playing: root?.classList.contains('is-playing') || false,
      reduced: root?.classList.contains('is-reduced') || false,
      title: svg?.getAttribute('aria-label') || null,
      sig,
      chars: html.length,
    };
  })()`);
  units[id].ready = units[id].ready && ready;
  units[id].exceptions = [...exceptions];
  units[id].consoleErrors = [...consoleErrors];
  units[id].badRequests = [...badRequests];
  if (id === "u09") {
    await evaluate(`document.querySelector('.anim-player [data-act="play"]')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
    await sleep(250);
    await shot("app-u09-autoplay");
  }
}

const report = { units, exceptions, consoleErrors, badRequests };
await writeFile(path.join(OUT, "app-qa.json"), JSON.stringify(report, null, 2), "utf8");
console.log(JSON.stringify(report, null, 2));

ws.close();
clearTimeout(guard);
chrome.kill();
