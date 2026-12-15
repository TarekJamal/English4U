/* ==========================================================================
   Lingua — Animation Player
   مشغّل عام لكل مشاهد SVG: تشغيل/إيقاف، إعادة، سرعة، نطق، ترجمة كلمة بكلمة.
   الحركة تُنفّذ على ساعة rAF واحدة، لذا تتوقف كل العناصر معاً عند الإيقاف.
   ========================================================================== */

/* المشاهد تُحمّل كسولاً عند أول تركيب (انظر loadScenes أسفل) */
import { icon } from "../icons.js";
import { esc, haptic } from "../core/ui.js";
import { speak, stopSpeaking, pronounce } from "../core/speech.js";
import { createFx } from "../../animations/fx.js";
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
/* تحميل كسول للمشاهد: لا تُحمّل حزمة المشاهد إلا عند أول مشغّل فعلي */
let scenesMod = null;
let scenesPromise = null;
function loadScenes() {
  return (scenesPromise ??= import("./scenes.js"));
}

export function mountAnimation(host, animationId, opts = {}) {
  if (!host) return null;
  if (scenesMod) return buildPlayer(host, animationId, scenesMod, opts);
  const params0 = new URLSearchParams(location.search);
  const reduced0 = params0.get("motion") !== "1" && prefersReduced();
  let disposed = false;
  let impl = null;
  let pendingPlay = false;
  let pendingSeek = null;
  host.innerHTML = `<div class="anim-player is-loading" aria-hidden="true"><span class="anim-player__skel"></span></div>`;
  loadScenes()
    .then((m) => {
      scenesMod = m;
      if (disposed || !host.isConnected) return;
      impl = buildPlayer(host, animationId, m, opts);
      if (!impl) return;
      if (pendingSeek != null) impl.seek(pendingSeek);
      if (pendingPlay) impl.play();
    })
    .catch(() => {
      if (host.isConnected) host.innerHTML = "";
    });
  return {
    play() {
      if (impl) impl.play();
      else pendingPlay = true;
    },
    pause() {
      if (impl) impl.pause();
      else pendingPlay = false;
    },
    replay() {
      if (impl) impl.replay();
      else {
        pendingSeek = 0;
        pendingPlay = true;
      }
    },
    seek(sec) {
      if (impl) impl.seek(sec);
      else pendingSeek = sec;
    },
    stopSpeech() {
      impl?.stopSpeech();
    },
    destroy() {
      disposed = true;
      pendingPlay = false;
      pendingSeek = null;
      if (impl) impl.destroy();
      else host.innerHTML = "";
    },
    get state() {
      return impl ? impl.state : { playing: false, elapsed: pendingSeek || 0, speed: 1, soundOn: true, reduced: reduced0 };
    },
  };
}

function buildPlayer(host, animationId, scenesModule, opts = {}) {
  const { getScene } = scenesModule;
  const scene = getScene(animationId);
  const uid = `an${Math.random().toString(36).slice(2, 7)}`;
  const params = new URLSearchParams(location.search);
  // ?motion=1 تجاوز صريح لتفضيل النظام عند طلب المستخدم؛ وforceMotion لفتح صريح بضغطة (المسرح)
  const reduced = !opts.forceMotion && params.get("motion") !== "1" && prefersReduced();
  // ?autoplay=0 يمنع البدء التلقائي (مفيد للاختبار)
  const autoplay = !reduced && params.get("autoplay") !== "0";
  const words = scene.sentence.split(/\s+/).filter(Boolean);
  const wordStep = 0.235;
  const glosses = Array.isArray(scene.glosses) ? scene.glosses : [];

  host.innerHTML = `
    <div class="anim-player ${reduced ? "is-reduced" : ""}" data-scene="${esc(animationId)}" tabindex="0">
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
              `<span class="anim-cap__word" data-word="${i}" tabindex="0" role="button" aria-label="${esc(word)}${glosses[i] ? ` = ${esc(glosses[i])}` : ""}" data-at="${(scene.captionAt + i * wordStep).toFixed(2)}">${esc(word)}</span>`
          )
          .join(" ")}</p>
        <p class="anim-cap__ar">${esc(scene.translation)}</p>
        <p class="anim-cap__tip" hidden></p>
      </div>

      <div class="anim-player__bar" tabindex="0" aria-label="${T("شريط التقدم — اسحب للتنقل", "Progress bar — drag to seek")}"><i></i></div>

      <div class="anim-player__controls">
        <button class="anim-btn anim-btn--main" data-act="play" type="button" aria-label="${T("تشغيل", "Play")}" aria-keyshortcuts="Space">
          ${icon("play")}
        </button>
        <button class="anim-btn" data-act="replay" type="button" aria-label="${T("إعادة", "Replay")}" title="${T("إعادة", "Replay")}" aria-keyshortcuts="R">
          ${icon("refresh")}
        </button>

        <div class="anim-speed" role="group" aria-label="${T("سرعة الأنيميشن", "Animation speed")}">
          ${[0.75, 1, 1.5]
            .map(
              (s, i) =>
                `<button class="anim-speed__btn ${s === 1 ? "is-on" : ""}" data-speed="${s}" type="button" aria-pressed="${s === 1}" aria-keyshortcuts="${i + 1}">${s}x</button>`
            )
            .join("")}
        </div>

        <button class="anim-btn anim-btn--sound" data-act="sound" type="button" aria-label="${T("استمع للجملة", "Listen to the sentence")}" aria-keyshortcuts="M">
          ${icon("volume")}
        </button>
        <span class="anim-player__hint">${T("كلمة بكلمة · انقر أي كلمة لنطقها", "word by word · tap a word to hear it")}</span>
      </div>
    </div>`;

  const root = host.querySelector(".anim-player");
  const svg = root.querySelector(".anim-player__svg");
  const bar = root.querySelector(".anim-player__bar i");
  const barEl = root.querySelector(".anim-player__bar");
  const tipEl = root.querySelector(".anim-cap__tip");
  const playBtn = root.querySelector('[data-act="play"]');
  const capWords = [...root.querySelectorAll(".anim-cap__word")];
  const captionAt = scene.captionAt;

  let animations = [];
  const targetEls = [];
  let built = false;
  const lite = (() => {
    try {
      const c = navigator.connection;
      return !!(c && (c.saveData || ["slow-2g", "2g", "3g"].includes(c.effectiveType)));
    } catch {
      return false;
    }
  })();
  let elapsed = 0;
  let playing = false;
  let speed = 1;
  let raf = 0;
  let last = 0;
  let disposed = false;
  let prevOnCount = 0;
  let scrubbing = false;
  let tipTimer = 0;
  let visObserver = null;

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

  /* مؤثرات صوتية مشتركة مع مكتبة Demo (نواة fx.js الواحدة) */
  const fx = createFx();
  const resumeAudio = () => fx.resume();
  const blip = (...args) => fx.blip(...args);
  const chime = () => fx.chime();

  const paintWords = () => {
    let onCount = 0;
    capWords.forEach((word) => {
      const at = Number(word.dataset.at) || 0;
      const on = elapsed >= at;
      word.classList.toggle("is-on", on);
      if (on) onCount++;
    });
    // نبضة خفيفة مع كل كلمة جديدة أثناء التشغيل (تُكتم أثناء السحب)
    if (playing && !scrubbing && onCount > prevOnCount) blip(640 + onCount * 35);
    prevOnCount = onCount;
  };

  const kebab = (prop) => prop.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

  // الحالة النهائية فوراً (وضع تقليل الحركة): آخر إطار من كل خطوة كـ inline style
  function applyFinalStyles() {
    for (const step of scene.steps || []) {
      const frames = step.keyframes || [];
      const lastFrame = frames[frames.length - 1] || {};
      svg.querySelectorAll(step.target).forEach((node) => {
        for (const [prop, value] of Object.entries(lastFrame)) {
          if (prop === "offset" || prop === "easing") continue;
          try {
            node.style.setProperty(kebab(prop), String(value));
          } catch {}
        }
      });
    }
  }

  // بناء كل الحركات مقدماً بحالة إيقاف (نموذج seek الموحّد مع مكتبة Demo)
  function buildAnimations() {
    if (built) return;
    built = true;
    for (const step of scene.steps || []) {
      const opt = step.options || {};
      const duration = Math.max(1, opt.duration || 0.5) * 1000;
      svg.querySelectorAll(step.target).forEach((node) => {
        try {
          const anim = node.animate(step.keyframes, {
            duration,
            delay: step.at * 1000,
            easing: opt.easing || "cubic-bezier(.22,1,.36,1)",
            iterations: opt.iterations || 1,
            direction: opt.direction || "normal",
            fill: opt.fill || "both",
          });
          anim.pause();
          anim.currentTime = 0;
          animations.push(anim);
          if (!targetEls.includes(node)) targetEls.push(node);
        } catch {
          // SVG قديم؟ نُظهر الحالة النهائية بدلاً من التعطّل
          const lastFrame = step.keyframes[step.keyframes.length - 1];
          if (lastFrame?.opacity != null) node.style.opacity = lastFrame.opacity;
        }
      });
    }
    // Camera Push خفيف على المشهد كله (يُتخطى في الوضع الخفيف)
    if (!lite) {
      const stageEl = root.querySelector(".anim-player__stage");
      if (stageEl) {
        const camera = stageEl.animate(
          [{ transform: "scale(1)" }, { transform: "scale(1.02)" }],
          { duration: scene.duration * 1000, easing: "linear", fill: "both" }
        );
        camera.pause();
        camera.currentTime = 0;
        animations.push(camera);
      }
    }
  }

  const ensureBuilt = () => {
    if (!built) buildAnimations();
  };

  // will-change ديناميكي: أثناء التشغيل فقط
  const setWillChange = (on) => {
    if (lite || !built) return;
    for (const el of targetEls) el.style.willChange = on ? "transform, opacity" : "";
  };

  const seekAnimations = (sec) => {
    const ms = Math.max(0, Math.min(scene.duration * 1000, sec * 1000));
    for (const a of animations) {
      try {
        a.currentTime = ms;
      } catch {}
    }
  };

  const render = () => {
    seekAnimations(elapsed);
    paintWords();
    paintProgress();
  };

  function tick(now) {
    if (!playing || disposed) return;
    const dt = Math.min(80, now - last);
    last = now;
    elapsed += (dt / 1000) * speed;
    render();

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
    prevOnCount = capWords.length;
    paintProgress();
    root.classList.remove("is-narrating");
    setPlayIcon();
    setWillChange(false);
    chime();
  }

  function reset() {
    cancelAnimationFrame(raf);
    playing = false;
    elapsed = 0;
    prevOnCount = 0;
    setWillChange(false);
    for (const a of animations) {
      try {
        a.pause();
        a.currentTime = 0;
      } catch {}
    }
    capWords.forEach((w) => w.classList.remove("is-on"));
    paintProgress();
    setPlayIcon();
    stopSpeaking();
  }

  function play({ narrate = true } = {}) {
    if (elapsed >= scene.duration - 0.01) reset();
    if (playing) return;
    resumeAudio();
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
    ensureBuilt();
    setWillChange(true);
    render();
    setPlayIcon();
    raf = requestAnimationFrame(tick);
  }

  function pause({ silent = false } = {}) {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(raf);
    setWillChange(false);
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

  function togglePlay() {
    if (playing) pause();
    else if (elapsed >= scene.duration - 0.01) replay();
    else play();
  }

  /** قفز فوري إلى زمن محدد (seek): الحركات مبنية مسبقاً وتُقدَّم مباشرة */
  function seekTo(targetSec) {
    ensureBuilt();
    const wasPlaying = playing;
    playing = false;
    cancelAnimationFrame(raf);
    stopSpeaking();
    root.classList.remove("is-narrating");
    elapsed = Math.max(0, Math.min(scene.duration, Number(targetSec) || 0));
    scrubbing = true;
    render();
    scrubbing = false;
    setWillChange(false);
    setPlayIcon();
    if (wasPlaying) {
      playing = true;
      last = performance.now();
      setWillChange(true);
      setPlayIcon();
      raf = requestAnimationFrame(tick);
    }
    return wasPlaying;
  }

  function setSpeed(next) {
    next = Number(next);
    if (!next) return;
    speed = next;
    root.querySelectorAll("[data-speed]").forEach((b) => {
      const on = Number(b.dataset.speed) === next;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  function renderFinal() {
    // وضع تقليل الحركة: حالة نهائية فورية دون إنشاء حركات (تُبنى كسولاً عند أول تشغيل صريح)
    applyFinalStyles();
    animations = [];
    capWords.forEach((w) => w.classList.add("is-on"));
    prevOnCount = capWords.length;
    elapsed = scene.duration;
    paintProgress();
    setPlayIcon();
  }

  /* ------------------------------ الأحداث ------------------------------ */
  playBtn.addEventListener("click", togglePlay);

  root.querySelector('[data-act="replay"]').addEventListener("click", replay);

  root.querySelector('[data-act="sound"]').addEventListener("click", (e) => {
    const btn = e.currentTarget;
    btn.classList.add("is-speaking");
    speak(scene.sentence, { rate: Math.min(1.25, speed * 0.95), onEnd: () => btn.classList.remove("is-speaking") });
    setTimeout(() => btn.classList.remove("is-speaking"), 6000);
  });

  root.querySelectorAll("[data-speed]").forEach((btn) => {
    btn.addEventListener("click", () => setSpeed(btn.dataset.speed));
  });

  /* نقر أي كلمة في الترجمة: نطق مفرد + ترجمتها */
  const showTip = (text) => {
    if (!tipEl || !text) return;
    tipEl.textContent = text;
    tipEl.hidden = false;
    tipEl.classList.add("is-on");
    clearTimeout(tipTimer);
    tipTimer = setTimeout(() => {
      tipEl.classList.remove("is-on");
      tipEl.hidden = true;
    }, 2200);
  };

  const speakCaptionWord = (i) => {
    const word = words[i];
    if (!word) return;
    resumeAudio();
    stopSpeaking();
    pronounce(word.replace(/[.,!?;]+$/, ""));
    capWords[i]?.classList.add("is-just");
    setTimeout(() => capWords[i]?.classList.remove("is-just"), 500);
    blip(880, 0.04, 0.05);
    if (glosses[i]) showTip(`${word} = ${glosses[i]}`);
    haptic(6);
  };

  capWords.forEach((el, i) => {
    el.addEventListener("click", () => speakCaptionWord(i));
    el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.code === "Space") {
        e.preventDefault();
        e.stopPropagation();
        speakCaptionWord(i);
      }
    });
  });

  /* سحب شريط التقدم للتنقل في المشهد */
  barEl.addEventListener("pointerdown", (e) => {
    resumeAudio();
    try {
      barEl.setPointerCapture(e.pointerId);
    } catch {}
    const rtl = getComputedStyle(barEl).direction === "rtl";
    const toSec = (clientX) => {
      const r = barEl.getBoundingClientRect();
      if (!r.width) return elapsed;
      const f = Math.min(1, Math.max(0, (clientX - r.left) / r.width));
      return (rtl ? 1 - f : f) * scene.duration;
    };
    seekTo(toSec(e.clientX));
    const move = (ev) => seekTo(toSec(ev.clientX));
    const up = () => {
      barEl.removeEventListener("pointermove", move);
      barEl.removeEventListener("pointerup", up);
      barEl.removeEventListener("pointercancel", up);
    };
    barEl.addEventListener("pointermove", move);
    barEl.addEventListener("pointerup", up);
    barEl.addEventListener("pointercancel", up);
  });

  /* لوحة المفاتيح: مسافة ⏯ · ←→ تنقل · R إعادة · M إيقاف النطق · 1/2/3 سرعة */
  root.addEventListener("keydown", (e) => {
    if (e.target.closest?.("input, textarea")) return;
    const onBtn = !!e.target.closest?.("button");
    const onWord = !!e.target.classList?.contains("anim-cap__word");
    if (e.code === "Space" && !onBtn && !onWord) {
      e.preventDefault();
      togglePlay();
      return;
    }
    switch (e.key) {
      case "ArrowRight":
        e.preventDefault();
        seekTo(elapsed + 0.5);
        break;
      case "ArrowLeft":
        e.preventDefault();
        seekTo(elapsed - 0.5);
        break;
      case "r":
      case "R":
        replay();
        break;
      case "m":
      case "M":
        stopSpeaking();
        root.classList.remove("is-narrating");
        break;
      case "1":
        setSpeed(0.75);
        break;
      case "2":
        setSpeed(1);
        break;
      case "3":
        setSpeed(1.5);
        break;
      default:
        break;
    }
  });

  if (reduced) {
    // احترام التفضيل: إطار نهائي ثابت بلا حركات عند التهيئة، والحركة تبدأ فقط بضغطة صريحة
    renderFinal();
    const hint = root.querySelector(".anim-player__hint");
    if (hint) hint.textContent = T("تقليل الحركة · شغّل للحركة", "Reduced motion · press play");
  } else {
    buildAnimations();
    setPlayIcon();
    paintProgress();
    // تشغيل تلقائي بمجرد ظهور المشهد على الشاشة (لا قبلها وهو خارج الشاشة)
    if (autoplay) {
      let started = false;
      const startOnce = () => {
        if (started || disposed || !root.isConnected) return;
        started = true;
        visObserver?.disconnect();
        visObserver = null;
        play();
      };
      if ("IntersectionObserver" in window) {
        visObserver = new IntersectionObserver(
          (entries) => { if (entries.some((e) => e.isIntersecting)) startOnce(); },
          { threshold: 0.35 }
        );
        visObserver.observe(root);
        setTimeout(startOnce, 4000); // احتياطي إن لم يُرصد الظهور (تبويب مخفي مثلاً)
      } else {
        setTimeout(startOnce, 320);
      }
    }
  }

  return {
    play,
    pause,
    replay,
    seek: seekTo,
    get state() {
      return { playing, elapsed, speed, soundOn: true, reduced, lite, built };
    },
    stopSpeech() {
      stopSpeaking();
      root.classList.remove("is-narrating");
    },
    destroy() {
      disposed = true;
      visObserver?.disconnect();
      visObserver = null;
      playing = false;
      cancelAnimationFrame(raf);
      clearTimeout(tipTimer);
      stopSpeaking();
      fx.close();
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
