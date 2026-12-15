/* لقطات ثنائية اللغة: بطاقة الوحدة u01 + ترويسة الوحدة + الرئيسية */
import { spawn } from "node:child_process";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9353;
const BASE = "http://127.0.0.1:4319/";
const OUT = path.join(process.cwd(), "tools", "_shots", "motion");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-phase4-"));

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
const shot = async (name) => {
  const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await writeFile(path.join(OUT, name + ".png"), Buffer.from(data, "base64"));
};
const scrollIt = async () => {
  await evaluate(`document.querySelector('.anim-player')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
  await sleep(250);
};

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
await goto(BASE + "?nosw=1");
await evaluate(`localStorage.setItem('lingua.prefs.v1', JSON.stringify({ onboarded: true, lang: 'ar', theme: 'light', motion: 'full' }))`);
await goto(BASE + "?nosw=1&r=10");
await waitFor(".anim-player", 3000).catch(() => false);

const cases = [
  ["u01", 800, "bilingual-hero-u01"],
];
for (const [id, waitMs, name] of cases) {
  await evaluate(`location.hash = '#/unit/${id}'`);
  await waitFor(".anim-player__svg", 9000);
  await sleep(waitMs);
  await scrollIt();
  await shot(name);
  console.log("shot", name);
}

/* بطاقة قائمة الوحدات */
await evaluate(`location.hash = '#/units'`);
await waitFor(".unit-card__alt", 9000);
await sleep(900);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(300);
const cardAlt = await evaluate(`document.querySelector('.unit-card__alt')?.textContent || ''`);
console.log("CARD_ALT:", cardAlt);
await shot("bilingual-units-card");

/* وضع القائمة */
await evaluate(`document.querySelector('[data-view="list"]')?.click()`);
await sleep(700);
await shot("bilingual-units-list");

/* الرئيسية: عنوان الوحدة التالية باللغتين */
await evaluate(`location.hash = '#/home'`);
await waitFor("#hero-title-alt:not(:empty)", 9000).catch(() => false);
await sleep(1200);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(300);
const heroAlt = await evaluate(`({t: document.querySelector('#hero-title')?.textContent || '', a: document.querySelector('#hero-title-alt')?.textContent || ''})`);
console.log("HERO:", JSON.stringify(heroAlt));
await shot("bilingual-home-hero");

/* ترويسة الوحدة دون أنيميشن */
await evaluate(`location.hash = '#/unit/u01'`);
await waitFor(".unit-hero__sub-alt", 9000).catch(() => false);
await sleep(600);
await evaluate(`window.scrollTo(0, 0)`);
await sleep(300);
const heroUnit = await evaluate(`({en: document.querySelector('.unit-hero__en')?.textContent || '', sub: document.querySelector('.unit-hero__sub-alt')?.textContent || '', pager: document.querySelector('.unit-pager__alt')?.textContent || ''})`);
console.log("UNIT_HERO:", JSON.stringify(heroUnit));
await shot("bilingual-unit-hero");

// ملصق تقليل حركة لـ u147 (تحميل جديد بوضع reduce)
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await goto(BASE + "?nosw=1&r=11#/unit/u147");
await waitFor(".anim-player__svg", 9000);
await sleep(500);
await scrollIt();
const reducedInfo = await evaluate(`({
  badge: !!document.querySelector('.anim-player__reduced'),
  anims: document.getAnimations().length,
  bar: document.querySelector('.anim-player__bar i') ? getComputedStyle(document.querySelector('.anim-player__bar i')).transform : null,
})`);
console.log("U147_REDUCED", JSON.stringify(reducedInfo));
await shot("app-u147-reduced");
console.log("ERRORS", JSON.stringify(errors));

ws.close();
clearTimeout(guard);
chrome.kill();
