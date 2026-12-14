/* اختبار التفاعلية الجديدة: مفاتيح، سحب، نقر كلمة، Hotspot، تركيز، Reduced كسول، Destroy */
import { spawn } from "node:child_process";
import { mkdtemp, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9342;
const BASE = "http://127.0.0.1:4319";
const OUT = path.join(process.cwd(), "tools", "_shots", "motion");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-inter-"));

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
const waitPlayer = () => evaluate(`new Promise(r => {
  const t = setInterval(() => { if (window.linguaPlayer) { clearInterval(t); r(true); } }, 40);
  setTimeout(() => r(false), 8000);
})`);
const shot = async (name) => {
  const { data } = await send("Page.captureScreenshot", { format: "png", captureBeyondViewport: false });
  await writeFile(path.join(OUT, name + ".png"), Buffer.from(data, "base64"));
};
const key = async (k, code, vk) => {
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: vk });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk });
};
const mouse = async (type, x, y) => {
  await send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
};
const centerOf = (sel, idx = 0) => evaluate(`(() => {
  const els = document.querySelectorAll(${JSON.stringify(sel)});
  const r = els[${idx}]?.getBoundingClientRect();
  return r ? { x: r.left + r.width / 2, y: r.top + r.height / 2, hit: document.elementFromPoint(r.left + r.width/2, r.top + r.height/2)?.closest('button, .anim__word, .anim__bar, [data-act="focus"]') ? true : document.elementFromPoint(r.left + r.width/2, r.top + r.height/2)?.tagName } : null;
})()`);

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });

await goto(`${BASE}/demo/unit-01.html?autoplay=0&v=${Date.now()}`);
await waitPlayer();
await sleep(500);
const init = await evaluate(`({
  state: window.linguaPlayer.state,
  loaderGone: !document.querySelector('.anim__loading'),
  anims: document.getAnimations().length,
  barNow: document.querySelector('.anim__bar').getAttribute('aria-valuenow'),
})`);
console.log("INIT", JSON.stringify(init));

// تركيز على الشريط ثم أسهم/أرقام/كتم
await evaluate(`document.querySelector('.anim__bar').focus()`);
await key("ArrowRight", "ArrowRight", 39);
await sleep(150);
const afterArrow = await evaluate(`({ elapsed: Math.round(window.linguaPlayer.state.elapsed), bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow') })`);
console.log("ARROW_RIGHT", JSON.stringify(afterArrow));
await key("1", "Digit1", 49); await sleep(120);
const sp1 = await evaluate(`window.linguaPlayer.state.speed`);
await key("3", "Digit3", 51); await sleep(120);
const sp3 = await evaluate(`window.linguaPlayer.state.speed`);
await key("2", "Digit2", 50); await sleep(120);
const sp2 = await evaluate(`window.linguaPlayer.state.speed`);
console.log("SPEEDS", JSON.stringify({ sp1, sp2, sp3 }));
await key("m", "KeyM", 77); await sleep(120);
const muted = await evaluate(`window.linguaPlayer.state.soundOn`);
await key("m", "KeyM", 77); await sleep(120);
const unmuted = await evaluate(`window.linguaPlayer.state.soundOn`);
console.log("MUTE_TOGGLE", JSON.stringify({ muted, unmuted }));

// نقر كلمة sun -> تلميح الترجمة
const wordPt = await centerOf(".anim__word", 1);
await mouse("mousePressed", wordPt.x, wordPt.y);
await mouse("mouseReleased", wordPt.x, wordPt.y);
await sleep(250);
const tip1 = await evaluate(`(() => { const t = document.querySelector('.anim__tip'); return { hidden: t.hidden, text: t.textContent }; })()`);
console.log("WORD_TIP", JSON.stringify(tip1));

// مرور على الشمس (hotspot) -> تلميح
const sunPt = await centerOf(".u1-sun");
await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: sunPt.x, y: sunPt.y });
await sleep(250);
const tip2 = await evaluate(`(() => { const t = document.querySelector('.anim__tip'); return { hidden: t.hidden, text: t.textContent }; })()`);
console.log("HOTSPOT_TIP", JSON.stringify(tip2));

// سحب الشريط إلى 52% (لقطة التركيز السينمائي) ثم 70%
const barRect = await evaluate(`(() => { const r = document.querySelector('.anim__bar').getBoundingClientRect(); return { x: r.left, y: r.top + r.height / 2, w: r.width }; })()`);
await mouse("mousePressed", barRect.x + barRect.w * 0.1, barRect.y);
await mouse("mouseMoved", barRect.x + barRect.w * 0.52, barRect.y);
await sleep(200);
const scrub52 = await evaluate(`({ elapsed: Math.round(window.linguaPlayer.state.elapsed), bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow') })`);
await shot("demo-u01-focus");
await mouse("mouseMoved", barRect.x + barRect.w * 0.7, barRect.y);
await sleep(150);
await mouse("mouseReleased", barRect.x + barRect.w * 0.7, barRect.y);
const scrub70 = await evaluate(`({ elapsed: Math.round(window.linguaPlayer.state.elapsed), bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow') })`);
console.log("SCRUB", JSON.stringify({ scrub52, scrub70 }));

// Space عبر الشريط المركّز: تشغيل ثم إيقاف
await evaluate(`document.querySelector('.anim__bar').focus()`);
await key(" ", "Space", 32);
await sleep(500);
const playingNow = await evaluate(`({ playing: window.linguaPlayer.state.playing, elapsed: Math.round(window.linguaPlayer.state.elapsed) })`);
await key(" ", "Space", 32);
await sleep(200);
const pausedNow = await evaluate(`window.linguaPlayer.state.playing`);
console.log("SPACE_TOGGLE", JSON.stringify({ playingNow, pausedNow }));

// R إعادة: يبدأ من الصفر ويشغّل
await key("r", "KeyR", 82);
await sleep(450);
const afterR = await evaluate(`({ playing: window.linguaPlayer.state.playing, elapsed: Math.round(window.linguaPlayer.state.elapsed) })`);
console.log("REPLAY_R", JSON.stringify(afterR));

// وضع التركيز
const focusPt = await centerOf('[data-act="focus"]');
await mouse("mousePressed", focusPt.x, focusPt.y);
await mouse("mouseReleased", focusPt.x, focusPt.y);
await sleep(300);
const focusOn = await evaluate(`document.querySelector('.anim').classList.contains('is-focus')`);
await evaluate(`document.querySelector('[data-act="focus"]').click()`);
await sleep(300);
const focusOff = await evaluate(`document.querySelector('.anim').classList.contains('is-focus')`);
console.log("FOCUS_MODE", JSON.stringify({ focusOn, focusOff }));

// التفكيك: لا تسرب ولا بقايا
await evaluate(`window.linguaPlayer.destroy()`);
await sleep(200);
const afterDestroy = await evaluate(`({ hostEmpty: document.querySelector('#stage').innerHTML === '', anims: document.getAnimations().length })`);
console.log("DESTROY", JSON.stringify(afterDestroy));

// unit-06: الطائرة في منتصف الطيران (أثر شبحي + بوابة)
await goto(`${BASE}/demo/unit-06.html?v=${Date.now()}`);
await waitPlayer();
await sleep(2700);
const u06 = await evaluate(`({
  state: window.linguaPlayer.state,
  ghosts: document.querySelectorAll('.u6-ghost1, .u6-ghost2').length,
  planeOpacity: getComputedStyle(document.querySelector('.u6-plane')).opacity,
})`);
await shot("demo-u06-gate");
console.log("UNIT06", JSON.stringify(u06));

// وضع تقليل الحركة: لا حركات عند التهيئة، إطار نهائي، بناء عند أول تشغيل
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "reduce" }] });
await goto(`${BASE}/demo/unit-01.html?reduced=1&v=${Date.now()}`);
await waitPlayer();
await sleep(500);
const redInit = await evaluate(`({
  state: window.linguaPlayer.state,
  anims: document.getAnimations().length,
  bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow'),
})`);
await evaluate(`document.querySelector('[data-act="play"]').click()`);
await sleep(650);
const redPlay = await evaluate(`({
  state: window.linguaPlayer.state,
  anims: document.getAnimations().length,
  bar: document.querySelector('.anim__bar').getAttribute('aria-valuenow'),
})`);
console.log("REDUCED_INIT", JSON.stringify(redInit));
console.log("REDUCED_PLAY", JSON.stringify(redPlay));
console.log("ERRORS", JSON.stringify(errors));

ws.close();
clearTimeout(guard);
chrome.kill();
