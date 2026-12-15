/* اختبار المرحلة الثانية: نقاط الضعف + حوار صوتي + وحدة Reported + تمرين نطق */
import { spawn } from "node:child_process";
import { mkdtemp, writeFile, readFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import path from "node:path";

const CHROME = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const PORT = 9349;
const BASE = "http://127.0.0.1:4319/";
const OUT = path.join(process.cwd(), "tools", "_shots", "motion");
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const profile = await mkdtemp(path.join(tmpdir(), "lingua-phase2-"));

const unitsData = JSON.parse(await readFile("data/units.json", "utf8"));
const u13 = unitsData.units.find((u) => u.id === "u13");
const speakAnswer13 = u13.exercises.find((e) => e.type === "speak")?.answer;
console.log("U13_SPEAK_TARGET", speakAnswer13);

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
const typeInto = (text) => evaluate(`(() => {
  const inp = document.querySelector('#q-input');
  if (!inp) return false;
  const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, 'value').set;
  setter.call(inp, ${JSON.stringify(text)});
  inp.dispatchEvent(new Event('input', { bubbles: true }));
  return true;
})()`);
const clickSel = (sel) => evaluate(`document.querySelector(${JSON.stringify(sel)})?.click() === undefined ? true : true`);

// إجابة سؤال واحد مهما كان نوعه (إلا النطق يُعالج منفصلاً عند الحاجة)
async function answerCurrent({ speakSelfOk = false } = {}) {
  const snap = await evaluate(`({
    opt: !!document.querySelector('.q-option'),
    play: !!document.querySelector('#q-play'),
    mic: !!document.querySelector('#q-mic'),
    input: !!document.querySelector('#q-input'),
    tokens: document.querySelectorAll('#q-bank .q-token').length,
    selfHidden: document.querySelector('#q-self')?.hidden,
    target: document.querySelector('.q-speak-target')?.textContent?.trim() || null,
  })`);
  if (snap.mic) {
    if (snap.selfHidden === false) {
      await clickSel(speakSelfOk ? "#q-self-ok" : "#q-self-retry");
    } else {
      // جرّب الميكروفون (سيخطئ غالباً في headless) ثم البديل اليدوي
      await clickSel("#q-mic");
      await sleep(1400);
      const selfNow = await evaluate(`document.querySelector('#q-self')?.hidden`);
      if (selfNow === false) await clickSel(speakSelfOk ? "#q-self-ok" : "#q-self-retry");
      else await clickSel("#q-self-ok");
    }
    await sleep(250);
    return snap;
  }
  if (snap.play) {
    await typeInto("wrong answer");
  } else if (snap.input) {
    await typeInto("x");
  } else if (snap.opt) {
    await evaluate(`document.querySelector('.q-option')?.click()`);
    await sleep(150);
  } else if (snap.tokens > 0) {
    for (let i = 0; i < 14; i++) {
      const left = await evaluate(`document.querySelectorAll('#q-bank .q-token').length`);
      if (!left) break;
      await evaluate(`document.querySelector('#q-bank .q-token')?.click()`);
      await sleep(70);
    }
  }
  await sleep(200);
  await clickSel("#q-check");
  await sleep(500);
  return snap;
}
const clickNext = async () => {
  await sleep(150);
  const clicked = await evaluate(`(() => { const b = document.querySelector('#q-next'); if (b) { b.click(); return true; } return false; })()`);
  await sleep(650);
  return clicked;
};

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setEmulatedMedia", { features: [{ name: "prefers-reduced-motion", value: "no-preference" }] });
await goto(BASE + "?nosw=1");
await evaluate(`localStorage.setItem('lingua.prefs.v1', JSON.stringify({ onboarded: true, lang: 'ar', theme: 'light', motion: 'full' }))`);
await goto(BASE + "?nosw=1&r=8");

// ---- 1) جلسة u01 كاملة بأخطاء مقصودة ثم الرئيسية ونقاط الضعف ----
await evaluate(`location.hash = '#/unit/u01/practice'`);
await waitFor("#q-card");
await sleep(500);
for (let i = 0; i < 12; i++) {
  const done = await evaluate(`!!document.querySelector('.practice-saving') || location.hash.includes('/results')`);
  if (done) break;
  const hasCard = await evaluate(`!!document.querySelector('#q-card')`);
  if (!hasCard) break;
  await answerCurrent({ speakSelfOk: false });
  const progressed = await clickNext();
  if (!progressed) break;
}
await sleep(1200);
await evaluate(`location.hash = '#/home'`);
await sleep(800);
await waitFor("#weak-cta", 9000);
const weakVisible = await evaluate(`!!document.querySelector('#weak-cta')`);
console.log("WEAK_HOME_CTA", weakVisible);
if (weakVisible) {
  await shot("app-phase2-weakhome");
  await evaluate(`document.querySelector('#weak-cta')?.click()`);
  await waitFor(".cards-session", 9000);
  await sleep(600);
  const sessionInfo = await evaluate(`({
    session: !!document.querySelector('.cards-session'),
    count: document.querySelector('#cards-count')?.textContent?.trim() || null,
    front: document.querySelector('.cards-session-body')?.textContent?.replace(/\\s+/g, ' ').trim().slice(0, 80) || null,
  })`);
  console.log("WEAK_SESSION", JSON.stringify(sessionInfo));
  await shot("app-phase2-weaksession");
  await evaluate(`document.querySelector('#cards-exit')?.click()`);
  await sleep(800);
}

// ---- 2) الحوار الصوتي في u01 ----
await evaluate(`location.hash = '#/unit/u01'`);
await waitFor("#dlg-play", 9000);
await sleep(400);
await evaluate(`document.querySelector('.anim-player')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
await sleep(300);
await evaluate(`document.querySelector('#dlg-play')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
await sleep(300);
await evaluate(`document.querySelector('#dlg-play')?.click()`);
await sleep(900);
const dlgState = await evaluate(`({
  firstSpeaking: document.querySelectorAll('.unit-dialogue__line')[0]?.classList.contains('is-speaking') || false,
  btnText: document.querySelector('#dlg-play span')?.textContent?.trim() || null,
  lines: document.querySelectorAll('.unit-dialogue__line').length,
})`);
console.log("DIALOGUE", JSON.stringify(dlgState));
await shot("app-phase2-dialogue");
await evaluate(`document.querySelector('#dlg-play')?.click()`);
await sleep(300);
const dlgStopped = await evaluate(`document.querySelectorAll('.unit-dialogue__line.is-speaking').length`);
console.log("DIALOGUE_STOPPED_SPEAKING_COUNT", dlgStopped);

// ---- 3) الوحدة الجديدة u13 + تمرين النطق في تمارينها ----
await evaluate(`location.hash = '#/unit/u13'`);
await waitFor(".anim-player__svg", 9000);
await sleep(700);
const u13Info = await evaluate(`({
  title: document.querySelector('.unit-hero h1')?.textContent?.trim() || null,
  dialogueLines: document.querySelectorAll('.unit-dialogue__line').length,
  scene: document.querySelector('.anim-player__svg')?.getAttribute('aria-label') || null,
})`);
console.log("U13", JSON.stringify(u13Info));
await evaluate(`document.querySelector('.anim-player')?.scrollIntoView({ block: 'center', behavior: 'instant' })`);
await sleep(1200);
await shot("app-phase2-u13");

await evaluate(`location.hash = '#/unit/u13/practice'`);
await waitFor("#q-card", 9000);
await sleep(500);
let speakSeen = false;
let speakFeedbackOk = false;
for (let i = 0; i < 12; i++) {
  const hasCard = await evaluate(`!!document.querySelector('#q-card')`);
  if (!hasCard) break;
  const snap = await answerCurrent({ speakSelfOk: true });
  if (snap.mic) {
    speakSeen = true;
    const fb = await evaluate(`({
      ok: !!document.querySelector('.feedback--ok'),
      no: !!document.querySelector('.feedback--no'),
      target: document.querySelector('.q-speak-target')?.textContent?.trim() || null,
    })`);
    speakFeedbackOk = fb.ok;
    console.log("SPEAK_U13", JSON.stringify({ snapTarget: snap.target, fb }));
    break;
  }
  const progressed = await clickNext();
  if (!progressed) break;
}
console.log("SPEAK_RESULT", JSON.stringify({ seen: speakSeen, ok: speakFeedbackOk, expected: speakAnswer13 }));
console.log("ERRORS", JSON.stringify(errors));

ws.close();
clearTimeout(guard);
chrome.kill();
