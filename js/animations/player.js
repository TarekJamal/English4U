/* ==========================================================================
   Lingua — Animation Player
   مشغّل عام لكل مشاهد SVG: تشغيل/إيقاف، إعادة، سرعة، نطق، ترجمة كلمة بكلمة.
   الحركة تُنفّذ على ساعة rAF واحدة، لذا تتوقف كل العناصر معاً عند الإيقاف.
   ========================================================================== */

import { getScene } from "./scenes.js";
import { icon } from "../icons.js";
import { esc, haptic } from "../core/ui.js";
import { speak, stopSpeaking } from "../core/speech.js";
import { prefs } from "../core/store.js";
import { getLang } from "../core/i18n.js";

const T = (ar, en) => (getLang() === "ar" ? ar : en);

function prefersReduced() {
  return (
    document.documentElement.dataset.reduceMotion === "1" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * تركيب أنيميشن داخل عنصر حاوية.
 * @param {HTMLElement} host
 * @param {string} animationId
 * @returns {{play:Function, pause:Function, replay:Function, destroy:Function}}
 */
export function mountAnimation(host, animationId) {
  if (!host) return null;
  const scene = getScene(animationId);
  const uid = `an${Math.random().toString(36).slice(2, 7)}`;
  const params = new URLSearchParams(location.search);
  // ?motion=1 تجاوز صريح لتفضيل النظام عند طلب المستخدم
  const reduced = params.get("motion") !== "1" && prefersReduced();
  // ?autoplay=0 يمنع البدء التلقائي (مفيد للاختبار)
  const autoplay = !reduced && params.get("autoplay") !== "0";
  const words = scene.sentence.split(/\s+/).filter(Boolean);
  const wordStep = 0.235;

  host.innerHTML = `
    <div class="anim-player ${reduced ? "is-reduced" : ""}" data-scene="${esc(animationId)}">
      <div class="anim-player__stage">
        <span class="anim-player__tag">${icon("sparkles")} ${T("رسم يشرح الفكرة", "A visual explanation")}</span>
        ${reduced ? `<span class="anim-player__reduced">${T("تقليل الحركة · شغّل للحركة", "Reduced motion · press play")}</span>` : ""}
        <svg class="anim-player__svg" viewBox="0 0 640 360" role="img" aria-label="${esc(scene.title.ar)} — ${esc(scene.sentence)}"
             preserveAspectRatio="xMidYMid meet">
          ${scene.render(uid)}
        </svg>
      </div>

      <div class="anim-player__caption" aria-live="polite">
        <p class="anim-cap" dir="ltr">${words
          .map(
            (word, i) =>
              `<span class="anim-cap__word" data-at="${(scene.captionAt + i * wordStep).toFixed(2)}">${esc(word)}</span>`
          )
          .join(" ")}</p>
        <p class="anim-cap__ar">${esc(scene.translation)}</p>
      </div>

      <div class="anim-player__bar"><i></i></div>

      <div class="anim-player__controls">
        <button class="anim-btn anim-btn--main" data-act="play" type="button" aria-label="${T("تشغيل", "Play")}">
          ${icon("play")}
        </button>
        <button class="anim-btn" data-act="replay" type="button" aria-label="${T("إعادة", "Replay")}" title="${T("إعادة", "Replay")}">
          ${icon("refresh")}
        </button>

        <div class="anim-speed" role="group" aria-label="${T("سرعة الأنيميشن", "Animation speed")}">
          ${[0.75, 1, 1.5]
            .map(
              (s) =>
                `<button class="anim-speed__btn ${s === 1 ? "is-on" : ""}" data-speed="${s}" type="button" aria-pressed="${s === 1}">${s}x</button>`
            )
            .join("")}
        </div>

        <button class="anim-btn anim-btn--sound" data-act="sound" type="button" aria-label="${T("استمع للجملة", "Listen to the sentence")}">
          ${icon("volume")}
        </button>
        <span class="anim-player__hint">${T("كلمة بكلمة", "word by word")}</span>
      </div>
    </div>`;

  const root = host.querySelector(".anim-player");
  const svg = root.querySelector(".anim-player__svg");
  const bar = root.querySelector(".anim-player__bar i");
  const playBtn = root.querySelector('[data-act="play"]');
  const capWords = [...root.querySelectorAll(".anim-cap__word")];
  const captionAt = scene.captionAt;

  let animations = [];
  let fired = new Set();
  let elapsed = 0;
  let playing = false;
  let speed = 1;
  let raf = 0;
  let last = 0;
  let disposed = false;
  let posterAttrs = null;

  const setPlayIcon = () => {
    if (playing) {
      playBtn.innerHTML = icon("pause");
      playBtn.setAttribute("aria-label", T("إيقاف مؤقت", "Pause"));
      root.classList.add("is-playing");
    } else {
      playBtn.innerHTML = elapsed >= scene.duration - 0.01 ? icon("refresh") : icon("play");
      playBtn.setAttribute("aria-label", elapsed >= scene.duration - 0.01 ? T("إعادة", "Replay") : T("تشغيل", "Play"));
      root.classList.remove("is-playing");
    }
  };

  const paintProgress = () => {
    const p = Math.max(0, Math.min(1, elapsed / scene.duration));
    bar.style.transform = `scaleX(${p})`;
    root.style.setProperty("--progress", p.toFixed(4));
  };

  const paintWords = () => {
    capWords.forEach((word) => {
      const at = Number(word.dataset.at) || 0;
      word.classList.toggle("is-on", elapsed >= at);
    });
  };

  function fire(step) {
    const nodes = svg.querySelectorAll(step.target);
    if (!nodes.length) return;
    const opt = step.options || {};
    const duration = Math.max(0.001, (opt.duration || 0.5) / speed);
    nodes.forEach((node) => {
      try {
        const anim = node.animate(step.keyframes, {
          duration: duration * 1000,
          delay: 0,
          easing: opt.easing || "cubic-bezier(.22,1,.36,1)",
          iterations: opt.iterations || 1,
          direction: opt.direction || "normal",
          fill: opt.fill || "both",
        });
        animations.push(anim);
      } catch (err) {
        // SVG قديم؟ نُظهر الحالة النهائية بدلاً من التعطّل
        const lastFrame = step.keyframes[step.keyframes.length - 1];
        if (lastFrame?.opacity != null) node.style.opacity = lastFrame.opacity;
      }
    });
  }

  function tick(now) {
    if (!playing || disposed) return;
    const dt = Math.min(80, now - last);
    last = now;
    elapsed += (dt / 1000) * speed;

    scene.steps.forEach((s, i) => {
      if (!fired.has(i) && elapsed >= s.at) {
        fired.add(i);
        fire(s);
      }
    });

    paintWords();
    paintProgress();

    if (elapsed < scene.duration) {
      raf = requestAnimationFrame(tick);
    } else {
      finish();
    }
  }

  function finish() {
    playing = false;
    cancelAnimationFrame(raf);
    elapsed = scene.duration;
    capWords.forEach((w) => w.classList.add("is-on"));
    paintProgress();
    root.classList.remove("is-narrating");
    setPlayIcon();
  }

  function reset() {
    // أعِد ما كان على العناصر قبل لصق «الإطار النهائي» في وضع تقليل الحركة
    if (posterAttrs) {
      for (const [node, attr] of posterAttrs) {
        if (attr == null) node.removeAttribute("style");
        else node.setAttribute("style", attr);
      }
      posterAttrs = null;
    }
    cancelAnimationFrame(raf);
    playing = false;
    animations.forEach((a) => {
      try {
        a.cancel();
      } catch {}
    });
    animations = [];
    fired = new Set();
    elapsed = 0;
    capWords.forEach((w) => w.classList.remove("is-on"));
    paintProgress();
    setPlayIcon();
    stopSpeaking();
  }

  function play({ narrate = true } = {}) {
    if (elapsed >= scene.duration - 0.01) reset();
    if (playing) return;
    // نطق تلقائي عند البداية فقط (وليس عند استئناف مشهد موقوف)
    if (narrate && elapsed < 0.05 && prefs.get("autoNarrate") !== false) {
      const started = speak(scene.sentence, {
        rate: Math.min(1.25, speed * 0.95),
        onEnd: () => root.classList.remove("is-narrating"),
      });
      if (started) root.classList.add("is-narrating");
    }
    playing = true;
    last = performance.now();
    animations.forEach((a) => {
      if (a.playState === "paused") a.play();
    });
    setPlayIcon();
    raf = requestAnimationFrame(tick);
  }

  function pause({ silent = false } = {}) {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(raf);
    animations.forEach((a) => {
      if (a.playState === "running") a.pause();
    });
    if (!silent) {
      stopSpeaking();
      root.classList.remove("is-narrating");
    }
    setPlayIcon();
  }

  function replay() {
    reset();
    play();
    haptic(8);
  }

  function renderFinal() {
    // احفظ الحالة الأصلية قبل لصق الإطار النهائي حتى تعود عند التشغيل اليدوي
    posterAttrs = new Map();
    scene.steps.forEach((s) => {
      svg.querySelectorAll(s.target).forEach((node) => {
        if (!posterAttrs.has(node)) posterAttrs.set(node, node.getAttribute("style"));
      });
    });
    // عند تقليل الحركة: نطبّق نهاية كل خطوة فوراً ونُظهر النص كاملاً
    animations.forEach((a) => {
      try {
        a.cancel();
      } catch {}
    });
    animations = [];
    scene.steps.forEach((s) => {
      const nodes = svg.querySelectorAll(s.target);
      const lastFrame = s.keyframes[s.keyframes.length - 1];
      nodes.forEach((node) => {
        if (lastFrame.opacity != null) node.style.opacity = lastFrame.opacity;
        if (lastFrame.transform) node.style.transform = lastFrame.transform;
      });
    });
    capWords.forEach((w) => w.classList.add("is-on"));
    elapsed = scene.duration;
    paintProgress();
    setPlayIcon();
  }

  /* ------------------------------ الأحداث ------------------------------ */
  playBtn.addEventListener("click", () => {
    if (playing) pause();
    else if (elapsed >= scene.duration - 0.01) replay();
    else play();
  });

  root.querySelector('[data-act="replay"]').addEventListener("click", replay);

  root.querySelector('[data-act="sound"]').addEventListener("click", (e) => {
    const btn = e.currentTarget;
    btn.classList.add("is-speaking");
    speak(scene.sentence, { rate: Math.min(1.25, speed * 0.95), onEnd: () => btn.classList.remove("is-speaking") });
    setTimeout(() => btn.classList.remove("is-speaking"), 6000);
  });

  root.querySelectorAll("[data-speed]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = Number(btn.dataset.speed);
      if (!next) return;
      // نحافظ على التزامن: نوقف كل الحركة ثم نكمل بالسرعة الجديدة
      const wasPlaying = playing;
      pause({ silent: true });
      speed = next;
      root.querySelectorAll("[data-speed]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      if (wasPlaying) play({ narrate: false });
    });
  });

  if (reduced) {
    // احترام التفضيل: إطار نهائي ثابت، والحركة تبدأ فقط بضغطة صريحة
    renderFinal();
    const hint = root.querySelector(".anim-player__hint");
    if (hint) hint.textContent = T("تقليل الحركة · شغّل للحركة", "Reduced motion · press play");
  } else {
    setPlayIcon();
    paintProgress();
    // تشغيل تلقائي هادئ بعد دخول الشاشة
    if (autoplay) {
      setTimeout(() => {
        if (!disposed && root.isConnected) play();
      }, 320);
    }
  }

  return {
    play,
    pause,
    replay,
    stopSpeech() {
      stopSpeaking();
      root.classList.remove("is-narrating");
    },
    destroy() {
      disposed = true;
      playing = false;
      cancelAnimationFrame(raf);
      stopSpeaking();
      animations.forEach((a) => {
        try {
          a.cancel();
        } catch {}
      });
      animations = [];
      host.innerHTML = "";
    },
  };
}
