/* اختبار سبرنت التفاعلية: مشغّل التطبيق (نقر/سحب/مفاتيح) + إملاء + بطاقة عند الخطأ */
import { spawn } from "node:child_process";
import { mkdtemp, writeFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9348;
const BASE = "http://127.0.0.1:4319/";
const OUT = path.join(process.cwd(), "tools", "_shots", "motion");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-sprint-"));

const unitsData = JSON.parse(await readFile("data/units.json", "utf8"));
const u01 = unitsData.units.find((u) => u.id === "u01");
const listenAnswers = u01.exercises.filter((e) => e.type === "listen").map((e) => e.answer);
console.log("LISTEN_ANSWERS", JSON.stringify(listenAnswers));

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
const guard = setTimeout(() => { console.error("HARD_TIMEOUT"); try { chrome.kill(); } catch {} process.exit(3); }, 240000);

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
const key = async (k, code, vk) => {
  await send("Input.dispatchKeyEvent", { type: "keyDown", key: k, code, windowsVirtualKeyCode: vk });
  await send("Input.dispatchKeyEvent", { type: "keyUp", key: k, code, windowsVirtualKeyCode: vk });
};
const mouse = async (type, x, y) => send("Input.dispatchMouseEvent", { type, x, y, button: "left", clickCount: 1 });
const center = (expr) => evaluate(`(() => { const el = (${expr}); if (!el) return null; const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; })()`);

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
await goto(BASE + "?nosw=1");
await evaluate(`localStorage.setItem('lingua.prefs.v1', JSON.stringify({ onboarded: true, lang: 'ar', theme: 'light', motion: 'full' }))`);
await goto(BASE + "?nosw=1&r=7");
await waitFor(".anim-player");
await evaluate(`location.hash = '#/unit/u10'`);
await waitFor(".anim-player");
console.log("STEP player-ready");
await sleep(500);
await evaluate(`document.querySelector('.anim-player')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
await sleep(2200); // حتى تظهر كلمة letter (captionAt 1.6 + 1*0.235 + autoplay 0.32)

// 1) نقر كلمة letter
const wordPt = await center(`document.querySelectorAll('.anim-cap__word')[1]`);
await mouse("mousePressed", wordPt.x, wordPt.y);
await mouse("mouseReleased", wordPt.x, wordPt.y);
await sleep(300);
const tip = await evaluate(`(() => { const t = document.querySelector('.anim-cap__tip'); return { hidden: t.hidden, text: t.textContent }; })()`);
console.log("WORD_CLICK_TIP", JSON.stringify(tip));
await shot("app-sprint-wordclick");

// 2) مفاتيح: تركيز المشغّل ثم سهم أيمن (RTL: اليمين = ... نتوقع تغير التقدم) ورقم 3 للسرعة
await evaluate(`document.querySelector('.anim-player').focus()`);
const progBefore = await evaluate(`parseFloat(document.querySelector('.anim-player').style.getPropertyValue('--progress'))`);
await key("ArrowRight", "ArrowRight", 39);
await sleep(250);
const progAfterArrow = await evaluate(`parseFloat(document.querySelector('.anim-player').style.getPropertyValue('--progress'))`);
await key("3", "Digit3", 51);
await sleep(250);
const speedOn = await evaluate(`document.querySelector('[data-speed="1.5"]')?.classList.contains('is-on')`);
console.log("KEYS", JSON.stringify({ progBefore: +progBefore.toFixed(3), progAfterArrow: +progAfterArrow.toFixed(3), speed15On: speedOn }));

// 3) سحب الشريط: من اليسار 35% من العرض (RTL ⇒ تقدم ~65%)
const barRect = await evaluate(`(() => { const r = document.querySelector('.anim-player__bar').getBoundingClientRect(); return { x: r.left, y: r.top + r.height / 2, w: r.width }; })()`);
await send("Input.dispatchMouseEvent", { type: "mousePressed", x: barRect.x + barRect.w * 0.9, y: barRect.y, button: "left", clickCount: 1 });
await send("Input.dispatchMouseEvent", { type: "mouseMoved", x: barRect.x + barRect.w * 0.35, y: barRect.y });
await sleep(200);
await send("Input.dispatchMouseEvent", { type: "mouseReleased", x: barRect.x + barRect.w * 0.35, y: barRect.y, button: "left", clickCount: 1 });
await sleep(250);
const progScrub = await evaluate(`parseFloat(document.querySelector('.anim-player').style.getPropertyValue('--progress'))`);
const playingAfterScrub = await evaluate(`document.querySelector('.anim-player').classList.contains('is-playing')`);
console.log("SCRUB", JSON.stringify({ prog: +progScrub.toFixed(3), playingAfterScrub }));

// 4) التمارين: تقدّم خلال أسئلة u01 حتى الإملاء
await evaluate(`location.hash = '#/unit/u01/practice'`);
await waitFor("#q-card");
await sleep(500);
let listenSeen = 0;
let listenWrongCardLine = false;
let listenCorrectOk = false;
let cardAfterWrong = null;
for (let step = 0; step < 10; step++) {
  const snap = await evaluate(`({
    opt: !!document.querySelector('.q-option'),
    play: !!document.querySelector('#q-play'),
    input: !!document.querySelector('#q-input'),
    tokens: document.querySelectorAll('#q-bank .q-token').length,
    checkDisabled: document.querySelector('#q-check')?.disabled,
  })`);
  console.log("STEP practice", step, JSON.stringify(snap));
  if (snap.play) {
    listenSeen++;
    await shot(listenSeen === 1 ? "app-practice-listen" : "app-practice-listen2");
    const answerText = listenSeen === 1 ? "wrong answer here" : listenAnswers[1];
    await evaluate(`(() => {
      const inp = document.querySelector('#q-input');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(inp, ${JSON.stringify(answerText)});
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await sleep(200);
    await evaluate(`document.querySelector('#q-check')?.click()`);
    await sleep(600);
    const fb = await evaluate(`({
      ok: document.querySelector('.feedback--ok') ? true : false,
      no: document.querySelector('.feedback--no') ? true : false,
      cardLine: !!document.querySelector('.feedback__card'),
    })`);
    if (listenSeen === 1) {
      listenWrongCardLine = fb.cardLine;
      cardAfterWrong = await evaluate(`(async () => {
        const cards = await window.__lingua.db.allCards();
        const c = cards.find((x) => x.id === 'u01-ex1');
        return c ? { id: c.id, lapses: c.lapses, lastGrade: c.lastGrade || null, dueInMin: Math.round((c.due - Date.now()) / 60000) } : null;
      })()`);
    } else {
      listenCorrectOk = fb.ok;
    }
    console.log(`LISTEN_${listenSeen}`, JSON.stringify(fb));
    if (listenSeen >= 2) break;
  } else if (snap.opt) {
    await evaluate(`document.querySelector('.q-option')?.click()`);
    await sleep(150);
    await evaluate(`document.querySelector('#q-check')?.click()`);
    await sleep(450);
  } else if (snap.input) {
    await evaluate(`(() => {
      const inp = document.querySelector('#q-input');
      const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
      setter.call(inp, 'x');
      inp.dispatchEvent(new Event('input', { bubbles: true }));
    })()`);
    await sleep(150);
    await evaluate(`document.querySelector('#q-check')?.click()`);
    await sleep(450);
  } else if (snap.tokens > 0) {
    // ترتيب النقر على كل الكلمات في البنك (قد تكون خاطئة — لا يهم هنا)
    for (let t = 0; t < 12; t++) {
      const left = await evaluate(`document.querySelectorAll('#q-bank .q-token').length`);
      if (!left) break;
      await evaluate(`document.querySelector('#q-bank .q-token')?.click()`);
      await sleep(80);
    }
    await sleep(150);
    await evaluate(`document.querySelector('#q-check')?.click()`);
    await sleep(450);
  } else {
    await sleep(400);
  }
  const nextClick = await evaluate(`(() => { const b = document.querySelector('#q-next'); if (b) { b.click(); return true; } return false; })()`);
  await sleep(600);
  if (!nextClick) break;
}
console.log("LISTEN_WRONG_CARD", JSON.stringify({ cardLine: listenWrongCardLine, card: cardAfterWrong, correctOk2: listenCorrectOk, seen: listenSeen }));
console.log("ERRORS", JSON.stringify(errors));

ws.close();
clearTimeout(guard);
chrome.kill();
