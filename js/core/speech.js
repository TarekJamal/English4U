/* ==========================================================================
   Lingua — Speech (Web Speech API)
   نطق النصوص الإنجليزية بجودة جيدة + التحكم بالسرعة + تقسيم النصوص الطويلة
   ========================================================================== */

import { prefs } from "./store.js";

const synth = window.speechSynthesis;
let voices = [];
let currentUtterance = null;

export const speechSupported = !!synth;

/** تحميل الأصوات (تصل متأخرة في كروم) */
export function loadVoices() {
  if (!speechSupported) return [];
  const grab = () => {
    voices = synth.getVoices().filter((v) => /^en/i.test(v.lang));
    return voices;
  };
  grab();
  if (voices.length === 0) {
    synth.addEventListener?.("voiceschanged", grab);
    // بعض المتصفحات لا تدعم الحدث
    let tries = 0;
    const iv = setInterval(() => {
      grab();
      if (voices.length || ++tries > 12) clearInterval(iv);
    }, 220);
  }
  return voices;
}

/** اختيار أفضل صوت إنجليزي متاح */
function pickVoice(lang = "en-US") {
  loadVoices();
  if (!voices.length) return null;
  const exact = voices.filter((v) => v.lang.replace("_", "-") === lang);
  const pool = exact.length ? exact : voices;
  //تفضيل الأصوات المحلية (أسرع/أدق) والأسماء المعروفة
  const score = (v) =>
    (v.localService ? 3 : 0) +
    (/google|natural|samantha|aria|jenny|guy|daniel|serena/i.test(v.name) ? 2 : 0) +
    (v.default ? 1 : 0);
  return [...pool].sort((a, b) => score(b) - score(a))[0] || null;
}

/** إيقاف أي نطق جارٍ */
export function stopSpeaking() {
  if (!speechSupported) return;
  try {
    synth.cancel();
  } catch {}
  currentUtterance = null;
}

/**
 * نطق نص.
 * @param {string} text
 * @param {{rate?:number, lang?:string, onEnd?:Function, onStart?:Function, onBoundary?:Function}} opts
 */
export function speak(text, opts = {}) {
  if (!speechSupported || !text) return false;
  stopSpeaking();

  const clean = String(text)
    .replace(/[_*#`]/g, "")
    .replace(/[“”]/g, '"')
    .trim();
  if (!clean) return false;

  // تقسيم النصوص الطويلة على حدود الجُمل لتجنّب قطع المتصفح
  const queue = [...clean.matchAll(/[^.!?…]+[.!?…]*/g)]
    .map((m) => {
      const raw = m[0];
      const lead = raw.length - raw.trimStart().length;
      return { text: raw.trim(), offset: (m.index || 0) + lead };
    })
    .filter((chunk) => chunk.text);
  if (!queue.length) queue.push({ text: clean, offset: 0 });

  const rate = Math.min(1.6, Math.max(0.5, opts.rate ?? prefs.get("speakRate") ?? 1));
  const lang = opts.lang || "en-US";
  const voice = pickVoice(lang);

  let started = false;

  queue.forEach((chunk, i) => {
    const u = new SpeechSynthesisUtterance(chunk.text);
    u.lang = lang;
    u.rate = rate;
    u.pitch = opts.pitch ?? 1;
    u.volume = 1;
    if (voice) u.voice = voice;
    u.onstart = () => {
      if (!started) {
        started = true;
        opts.onStart?.();
      }
    };
    u.onboundary = (event) => {
      opts.onBoundary?.({
        charIndex: chunk.offset + (event.charIndex || 0),
        charLength: event.charLength || 0,
        name: event.name || "",
      });
    };
    if (i === queue.length - 1) {
      u.onend = () => {
        currentUtterance = null;
        opts.onEnd?.();
      };
    }
    u.onerror = () => {
      currentUtterance = null;
      opts.onEnd?.();
    };
    currentUtterance = u;
    synth.speak(u);
  });

  return true;
}

/** نطق كلمة مفردة بسرعة مناسبة للحفظ */
export function pronounce(word) {
  return speak(word, { rate: Math.min(1, (prefs.get("speakRate") || 1) * 0.92) });
}

export const isSpeaking = () => !!synth?.speaking;
