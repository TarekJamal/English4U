import { spawn } from "node:child_process";
import { mkdtemp } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9334;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-probe-"));
const chrome = spawn(CHROME, ["--headless=new", `--remote-debugging-port=${PORT}`, `--user-data-dir=${profile}`, "--no-first-run", "--no-default-browser-check", "--hide-scrollbars", "--window-size=900,1200", "about:blank"], { stdio: "ignore" });

let wsUrl = null;
for (let i = 0; i < 60 && !wsUrl; i++) {
  try {
    const list = await (await fetch(`http://127.0.0.1:${PORT}/json/list`)).json();
    wsUrl = list.find((t) => t.type === "page")?.webSocketDebuggerUrl || null;
  } catch {}
  if (!wsUrl) await sleep(250);
}
const ws = new WebSocket(wsUrl);
await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
let seq = 0;
const pending = new Map();
ws.onmessage = (ev) => {
  const m = JSON.parse(ev.data);
  if (m.id && pending.has(m.id)) { const p = pending.get(m.id); pending.delete(m.id); m.error ? p.reject(new Error(JSON.stringify(m.error))) : p.resolve(m.result); }
};
const send = (method, params = {}) => { const id = ++seq; ws.send(JSON.stringify({ id, method, params })); return new Promise((resolve, reject) => pending.set(id, { resolve, reject })); };
const evaluate = async (expression) => {
  const r = await send("Runtime.evaluate", { expression, awaitPromise: true, returnByValue: true, userGesture: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text);
  return r.result.value;
};

try {
  await send("Page.enable"); await send("Runtime.enable");
  await send("Emulation.setDeviceMetricsOverride", { width: 900, height: 1200, deviceScaleFactor: 1, mobile: false });
  await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
  await send("Page.navigate", { url: "http://127.0.0.1:4317/demos/present-simple.html?probe=1" });
  await sleep(1500);
  const out = await evaluate(`(async () => {
    const sleep = ms => new Promise(r => setTimeout(r, ms));
    const $ = s => document.querySelector(s);
    const ps = window.__ps;
    ps.replay();
    await sleep(300);
    ps.pause();
    for (const a of document.getAnimations()) { a.pause(); a.currentTime = 2000; }
    await sleep(100);
    const timing = ps.sunAnim.effect.getComputedTiming();
    const kf = ps.sunAnim.effect.getKeyframes().map(k => ({ offset: k.offset, transform: k.transform, easing: k.easing }));
    const a = ps.sunAnim;
    return {
      timeline: document.timeline.currentTime,
      anim: { currentTime: a.currentTime, startTime: a.startTime, rate: a.playbackRate, state: a.playState },
      timing: { progress: timing.progress, localTime: timing.localTime, activeDuration: timing.activeDuration, delay: timing.delay },
      computed: getComputedStyle($('#sun')).transform,
      armComputed: getComputedStyle($('#arm')).transform,
      kf,
      clock: ps.clockAnim.currentTime,
      bar: getComputedStyle($('#bar')).transform,
      svgBox: (()=>{const b=$('#scene').getBoundingClientRect();return {x:b.x,y:b.y,w:b.width,h:b.height}})()
    };
  })()`);
  console.log(JSON.stringify(out, null, 2));

  // جرّب خطوة بخطوة: 0, 1000, 2000, 3000, 4000
  const steps = await evaluate(`(async () => {
    const $ = s => document.querySelector(s);
    const ps = window.__ps;
    const rows = [];
    for (const t of [0, 1000, 2000, 3000, 4000, 5000]) {
      for (const a of document.getAnimations()) { a.pause(); a.currentTime = t; }
      await new Promise(r => requestAnimationFrame(r));
      rows.push({ t, sun: getComputedStyle($('#sun')).transform, arm: getComputedStyle($('#arm')).transform, clock: Math.round(ps.clockAnim.currentTime), word0: +getComputedStyle($('.w')).opacity });
    }
    return rows;
  })()`);
  console.log(JSON.stringify(steps, null, 2));
} finally {
  try { ws.close(); } catch {}
  chrome.kill();
}
