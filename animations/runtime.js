/* ==========================================================================
   Lingua Motion Runtime — v2 (تجربة حية تفاعلية)
   مشغّل مستقل لمشاهد SVG: ساعة واحدة، تشغيل/إيقاف، إعادة، سرعات،
   نطق متزامن كلمة بكلمة، شريط تقدم قابل للسحب، لوحة مفاتيح كاملة،
   صوت خفيف (Web Audio)، إشارات سينمائية (cues)، واحترام
   prefers-reduced-motion (بناء كسول + حالة نهائية فورية).
   لا يعتمد على أي مكتبة خارجية. الواجهة: mountAnimation(host, scene).
   إضافات اختيارية على المشهد: glosses[], hotspots[], cues[].
   ========================================================================== */

const SPEEDS = [0.5, 1, 1.5];
const BASE_EASING = "cubic-bezier(0.4, 0, 0.2, 1)";
const SPRING_EASING = "cubic-bezier(0.34, 1.56, 0.64, 1)";

const ICON = {
  play: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8 5.2v13.6L19 12z" fill="currentColor"/></svg>',
  pause: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="5" width="3.8" height="14" rx="1.4" fill="currentColor"/><rect x="13.7" y="5" width="3.8" height="14" rx="1.4" fill="currentColor"/></svg>',
  replay: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4.5 12a7.5 7.5 0 1 0 2.3-5.4"/><path d="M4.2 4.8v4.4h4.4"/></svg>',
  volume: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5.2 6.6 8.8H3.4v6.4h3.2L11 18.8z"/><path d="M15.4 9a4.2 4.2 0 0 1 0 6M18.2 6.4a8 8 0 0 1 0 11.2"/></svg>',
  mute: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5.2 6.6 8.8H3.4v6.4h3.2L11 18.8z"/><path d="m15.5 9.5 5 5m0-5-5 5"/></svg>',
  spark: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.2 13.6 8l4.8 1.6-4.8 1.6L12 16l-1.6-4.8L5.6 9.6 10.4 8z" fill="currentColor"/><path d="M18.4 15.2l.8 2.2 2.2.8-2.2.8-.8 2.2-.8-2.2-2.2-.8 2.2-.8z" fill="currentColor"/></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>',
};

const speechOK = typeof window !== "undefined" && "speechSynthesis" in window;

const prefersReduced = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
  document.documentElement.dataset.reduceMotion === "1";

/** وضع البيانات المقللة: اتصال بطيء أو توفير بيانات — نخفف الكاميرا والمؤثرات والجزيئات */
const liteConnection = () => {
  try {
    const c = navigator.connection;
    return !!(c && (c.saveData || ["slow-2g", "2g", "3g"].includes(c.effectiveType)));
  } catch {
    return false;
  }
};

/** عدد الكلمات في مقطع نصي — لتحويل boundary إلى رقم كلمة */
const countWords = (text) => (String(text).match(/[A-Za-z0-9][A-Za-z0-9'’\-]*/g) || []).length;

/**
 * تركيب مشهد داخل حاوية.
 * @param {HTMLElement} host
 * @param {object} scene
 * @returns {{play:Function, pause:Function, replay:Function, destroy:Function}}
 */
export function mountAnimation(host, scene, options = {}) {
  if (!host || !scene) return null;

  const words = String(scene.sentence || "")
    .split(/\s+/)
    .filter(Boolean);
  const total = Math.round((scene.duration || 5) * 1000);
  const captionStart = Math.round((scene.captionAt ?? 0.8) * 1000);
  const wordStep = Math.round((scene.wordStep ?? 0.35) * 1000);
  const params = new URLSearchParams(location.search);
  // ?motion=1 تجاوز صريح لتفضيل النظام (اختيار المستخدم)، و?autoplay=0 يمنع البدء التلقائي
  const forceMotion = params.get("motion") === "1";
  const reduced = !forceMotion && prefersReduced();
  // الحركة تبدأ تلقائياً في الوضع العادي، وتنتظر ضغطة صريحة عند تقليل الحركة.
  const autoplay =
    options.autoplay !== false && !reduced && params.get("autoplay") !== "0";
  const uid = `m${Math.random().toString(36).slice(2, 7)}`;
  const hidden = `aria-hidden="true"`;
  const glosses = Array.isArray(scene.glosses) ? scene.glosses : [];
  const lite = liteConnection();
  const controller = new AbortController();
  const { signal } = controller;

  host.innerHTML = `
    <section class="anim" data-scene="${scene.id}" data-reduced="${reduced ? "1" : "0"}">
      <header class="anim__top">
        <span class="anim__kicker">${ICON.spark}<span>${scene.kicker}</span></span>
        <span class="anim__durat">${scene.duration || 5}s · SVG</span>
      </header>

      <div class="anim__stage">
        <svg viewBox="0 0 400 300" role="img" aria-label="${scene.titleAr} — ${scene.sentence}" preserveAspectRatio="xMidYMid meet">
          ${scene.render(uid)}
        </svg>
        <span class="anim__flash" ${hidden}></span>
        <span class="anim__tip" hidden></span>
        <span class="anim__badge" ${hidden}>${scene.badge || ""}</span>
        ${reduced ? `<span class="anim__reduced">تقليل الحركة · شغّل للحركة</span>` : ""}
      </div>

      <div class="anim__caption">
        <p class="anim__sentence" dir="ltr">${words
          .map(
            (word, i) =>
              `<span class="anim__word" data-word="${i}" tabindex="0" role="button" aria-label="${word}${glosses[i] ? ` = ${glosses[i]}` : ""}">${word}</span>`
          )
          .join(" ")}</p>
        <p class="anim__translation">${scene.translationAr}</p>
        <span class="anim__sr" role="status" aria-live="polite"></span>
      </div>

      <div class="anim__bar" role="progressbar" tabindex="0" aria-label="تقدم الأنيميشن — اسحب للتنقل" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <i></i>
      </div>

      <div class="anim__controls">
        <button class="anim__btn anim__btn--main" data-act="play" type="button" aria-label="تشغيل" aria-keyshortcuts="Space">
          ${ICON.play}
        </button>
        <button class="anim__btn" data-act="replay" type="button" aria-label="إعادة" title="إعادة" aria-keyshortcuts="R">
          ${ICON.replay}
        </button>

        <div class="anim__speeds" role="group" aria-label="سرعة الأنيميشن">
          ${SPEEDS.map(
            (value, i) =>
              `<button class="anim__speed${value === 1 ? " is-on" : ""}" data-speed="${value}" type="button" aria-pressed="${value === 1}" aria-keyshortcuts="${i + 1}">${value}x</button>`
          ).join("")}
        </div>

        <button class="anim__btn anim__btn--sound" data-act="sound" type="button" aria-label="كتم الصوت" aria-pressed="true" aria-keyshortcuts="M">
          ${ICON.volume}
        </button>
        <button class="anim__btn" data-act="focus" type="button" aria-label="وضع التركيز" aria-pressed="false" title="وضع التركيز" aria-keyshortcuts="F">
          ${ICON.expand}
        </button>
      </div>

      <p class="anim__hint">كلمة كل ${Math.round(wordStep)}ms · انقر أي كلمة لنطقها · مسافة تشغيل/إيقاف · ←→ تنقّل · R إعادة · M كتم · 1/2/3 سرعة</p>
    </section>`;

  const $ = (selector) => host.querySelector(selector);
  const rootEl = $(".anim");
  const stage = $(".anim__stage");
  const bar = $(".anim__bar");
  const barFill = $(".anim__bar i");
  const playBtn = $('[data-act="play"]');
  const soundBtn = $('[data-act="sound"]');
  const focusBtn = $('[data-act="focus"]');
  const flashEl = $(".anim__flash");
  const tipEl = $(".anim__tip");
  const liveEl = $(".anim__sr");
  const wordEls = [...host.querySelectorAll(".anim__word")];

  if (lite) {
    rootEl.classList.add("is-lite");
    host.querySelectorAll("[data-particles]").forEach((el) => {
      el.style.display = "none";
    });
  }

  /* هيكل تحميل خفيف يختفي بسرعة بعد أول رسم */
  const loader = document.createElement("div");
  loader.className = "anim__loading";
  loader.setAttribute("aria-hidden", "true");
  loader.innerHTML = "<span></span>";
  host.appendChild(loader);
  const loaderTimer = setTimeout(() => loader.remove(), 340);

  /* ------------------------------ الحركة (بناء كسول) ------------------------------ */

  const animations = [];
  const targetEls = [];
  let built = false;

  const kebab = (prop) =>
    prop.replace(/[A-Z]/g, (c) => `-${c.toLowerCase()}`);

  // في وضع تقليل الحركة لا ننشئ أي Animation عند التهيئة: نلصق الحالة النهائية مباشرة
  const applyFinalStyles = () => {
    for (const step of scene.steps || []) {
      const frames = step.keyframes || [];
      const lastFrame = frames[frames.length - 1] || {};
      for (const el of stage.querySelectorAll(step.target)) {
        for (const [prop, value] of Object.entries(lastFrame)) {
          if (prop === "offset" || prop === "easing") continue;
          try {
            el.style.setProperty(kebab(prop), String(value));
          } catch {
            /* تجاهل القيم غير القابلة للتطبيق كـ inline style */
          }
        }
      }
    }
  };

  const buildAnimations = () => {
    if (built) return;
    built = true;
    for (const step of scene.steps || []) {
      const targets = [...stage.querySelectorAll(step.target)];
      for (const el of targets) {
        const timing = step.options || {};
        const duration = Math.max(1, timing.duration ?? (scene.duration - step.at)) * 1000;
        // التحكم في الـ easing يكون على مستوى الـ keyframe حتى لا تُطبَّق مرتين
        const frames = (step.keyframes || []).map((frame) => ({
          ...frame,
          easing: frame.easing || timing.easing || BASE_EASING,
        }));
        // حماية من تسرب الإطار الأول: عنصر شفاف أصلاً (opacity="0") وإطاره الأول
        // مرئي كان سيظهر من الزمن صفر بملء both — نُحوله إلى forwards فيبقى مخفياً حتى وقته
        const attrOpacity = el.getAttribute?.("opacity");
        const firstOpacity = frames[0]?.opacity;
        const fillMode =
          timing.fill ||
          (attrOpacity === "0" && typeof firstOpacity === "number" && firstOpacity > 0
            ? "forwards"
            : "both");
        const animation = el.animate(frames, {
          duration,
          delay: step.at * 1000,
          easing: "linear",
          fill: fillMode,
          iterations: timing.iterations ?? 1,
          direction: timing.direction || "normal",
        });
        animation.pause();
        animation.currentTime = 0;
        animations.push(animation);
        if (!targetEls.includes(el)) targetEls.push(el);
      }
    }

    // Camera Push: زحف بصري بطيء جداً على الـ stage لإحساس سينمائي حي
    if (!lite) {
      const camera = stage.animate(
        [{ transform: "scale(1)" }, { transform: "scale(1.02)" }],
        { duration: total, easing: "linear", fill: "both" }
      );
      camera.pause();
      camera.currentTime = 0;
      animations.push(camera);
      if (!targetEls.includes(stage)) targetEls.push(stage);
    }
  };

  const ensureBuilt = () => {
    if (!built) buildAnimations();
  };

  // will-change ديناميكي: يُفعَّل أثناء التشغيل فقط حفاظاً على الذاكرة
  const setWillChange = (on) => {
    if (lite || !built) return;
    for (const el of targetEls) {
      el.style.willChange = on ? "transform, opacity" : "";
    }
  };

  /* ------------------------------ الحالة ------------------------------ */

  let elapsed = 0;
  let prevElapsed = 0;
  let playing = false;
  let speed = 1;
  // الصوت العام (نطق + مؤثرات) يعمل حتى لو غاب SpeechSynthesis
  let soundOn = true;
  let speechDriven = false;
  let speechPaused = false;
  let utterance = null;
  let activeWord = -1;
  let scrubbing = false;
  let raf = 0;
  let last = 0;
  let autoTimer = 0;
  let tipTimer = 0;

  const setActive = (index) => {
    const next = Math.max(-1, Math.min(words.length - 1, index));
    if (next === activeWord) return;
    activeWord = next;
    wordEls.forEach((el, i) => el.classList.toggle("is-on", i === next));
    // قارئ الشاشة يسمع الكلمة النشطة، والمؤثر الصوتي ينبض معها (أثناء التشغيل فقط)
    if (liveEl) liveEl.textContent = next >= 0 ? words[next] : "";
    if (playing && !scrubbing && next >= 0) blip(660 + next * 35, 0.03, 0.045);
  };

  const paintPlay = () => {
    playBtn.innerHTML = playing ? ICON.pause : ICON.play;
    playBtn.setAttribute("aria-label", playing ? "إيقاف مؤقت" : "تشغيل");
    host.classList.toggle("is-playing", playing);
  };

  const paintSound = () => {
    soundBtn.classList.toggle("is-off", !soundOn);
    soundBtn.innerHTML = soundOn ? ICON.volume : ICON.mute;
    soundBtn.setAttribute("aria-label", soundOn ? "كتم الصوت" : "تشغيل الصوت");
    soundBtn.setAttribute("aria-pressed", String(soundOn));
  };

  const seekAnimations = (ms) => {
    const time = Math.max(0, Math.min(total, ms));
    for (const animation of animations) {
      try {
        animation.currentTime = time;
      } catch {
        /* بعض المتصفحات ترفض الأزمنة خارج المدة */
      }
    }
  };

  const updateWords = (ms) => {
    if (ms < captionStart) {
      setActive(-1);
      return;
    }
    if (speechDriven && soundOn) return;
    setActive(Math.min(words.length - 1, Math.floor((ms - captionStart) / wordStep)));
  };

  const render = (ms) => {
    const time = Math.max(0, Math.min(total, ms));
    seekAnimations(time);
    barFill.style.width = `${(time / total) * 100}%`;
    bar.setAttribute("aria-valuenow", String(Math.round((time / total) * 100)));
    updateWords(time);
  };

  /* ------------------------------ مؤثرات صوتية (Web Audio) ------------------------------ */
  // سياق صوتي يُنشأ كسولاً عند أول تفاعل فعلي (سياسات المتصفح)، وكل الفشل مُحتوى
  let audioCtx = null;
  let masterGain = null;

  const ensureAudio = () => {
    if (audioCtx || lite) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = new AC();
      masterGain = audioCtx.createGain();
      masterGain.gain.value = 0.9;
      masterGain.connect(audioCtx.destination);
    } catch {
      audioCtx = null;
    }
  };

  const resumeAudio = () => {
    ensureAudio();
    try {
      if (audioCtx && audioCtx.state === "suspended") audioCtx.resume();
    } catch {
      /* تجاهل */
    }
  };

  const blip = (freq = 740, dur = 0.03, vol = 0.08) => {
    if (!audioCtx || !soundOn) return;
    try {
      const t = audioCtx.currentTime;
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(vol, t);
      gain.gain.exponentialRampToValueAtTime(0.001, t + dur);
      osc.connect(gain);
      gain.connect(masterGain);
      osc.start(t);
      osc.stop(t + dur + 0.02);
    } catch {
      /* تجاهل */
    }
  };

  const chime = () => {
    if (!audioCtx || !soundOn) return;
    blip(1318.5, 0.5, 0.11);
    setTimeout(() => blip(1975.5, 0.6, 0.09), 95);
  };

  const whoosh = () => {
    if (!audioCtx || !soundOn || lite) return;
    try {
      const t = audioCtx.currentTime;
      const len = Math.floor(audioCtx.sampleRate * 0.35);
      const buffer = audioCtx.createBuffer(1, len, audioCtx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
      const src = audioCtx.createBufferSource();
      src.buffer = buffer;
      const bp = audioCtx.createBiquadFilter();
      bp.type = "bandpass";
      bp.Q.value = 1.1;
      bp.frequency.setValueAtTime(420, t);
      bp.frequency.exponentialRampToValueAtTime(1900, t + 0.28);
      const gain = audioCtx.createGain();
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(0.15, t + 0.08);
      gain.gain.exponentialRampToValueAtTime(0.001, t + 0.35);
      src.connect(bp);
      bp.connect(gain);
      gain.connect(masterGain);
      src.start(t);
    } catch {
      /* تجاهل */
    }
  };

  /* إشارات سينمائية يعرّفها المشهد: cues:[{at:2.2,type:'flash'|'shake'}] */
  const cues = (scene.cues || [])
    .map((cue) => ({ at: Math.round((cue.at || 0) * 1000), type: cue.type || "flash" }))
    .filter((cue) => cue.at > 0 && cue.at < total);

  const triggerCue = (type) => {
    if (lite) return;
    if (type === "shake") {
      // Impact Frame: اهتزاز خفيف جداً على جذع المشهد (لا يتعارض مع كاميرا الـ stage)
      try {
        rootEl.animate(
          [
            { transform: "translate(0,0)" },
            { transform: "translate(1.5px,-1px)" },
            { transform: "translate(-1px,1px)" },
            { transform: "translate(0,0)" },
          ],
          { duration: 90, easing: "ease-out" }
        );
      } catch {
        /* تجاهل */
      }
    } else {
      // Lighting Cue: وميض شعاعي + Whoosh عند اللحظة الدرامية
      try {
        flashEl.animate(
          [{ opacity: 0 }, { opacity: 0.5, offset: 0.35 }, { opacity: 0 }],
          { duration: 380, easing: "ease-out" }
        );
      } catch {
        /* تجاهل */
      }
      whoosh();
    }
  };

  /* ------------------------------ الصوت ------------------------------ */

  const stopSpeech = () => {
    if (speechOK) {
      try {
        window.speechSynthesis.cancel();
      } catch {
        /* تجاهل */
      }
    }
    utterance = null;
    speechDriven = false;
    speechPaused = false;
  };

  const speakFrom = (index = 0) => {
    if (!speechOK || !soundOn) return;
    const text = words.slice(Math.max(0, index)).join(" ");
    if (!text) return;

    const next = new SpeechSynthesisUtterance(text);
    next.lang = "en-US";
    next.rate = Math.min(1.6, Math.max(0.5, speed));
    // نبرة أرفع قليلاً للأسئلة، طبيعية للأخبار
    next.pitch = /\?\s*$/.test(text) ? 1.15 : 1;
    next.volume = 1;

    next.onstart = () => {
      speechDriven = true;
      setActive(index);
    };
    next.onboundary = (event) => {
      speechDriven = true;
      const before = text.slice(0, event.charIndex || 0).trim();
      setActive(index + (before ? countWords(before) : 0));
    };
    next.onend = () => {
      speechDriven = false;
      utterance = null;
    };
    next.onerror = () => {
      speechDriven = false;
      utterance = null;
    };

    try {
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(next);
      utterance = next;
    } catch {
      utterance = null;
    }
  };

  /** نطق نص حر (كلمة مفردة عند النقر / عناصر تفاعلية) دون لمس ساعة المشهد */
  const speakText = (text) => {
    if (!speechOK || !soundOn || !text) return;
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.lang = "en-US";
      u.rate = Math.min(1.4, Math.max(0.6, speed));
      u.pitch = 0.95;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {
      /* تجاهل */
    }
  };

  /* ------------------------------ الساعة ------------------------------ */

  const finish = (silent = false) => {
    playing = false;
    cancelAnimationFrame(raf);
    elapsed = total;
    prevElapsed = total;
    setWillChange(false);
    stopSpeech();
    render(total);
    setActive(words.length - 1);
    paintPlay();
    if (!silent) chime();
  };

  const tick = (now) => {
    if (!playing) return;
    // سقف صغير يمنع «القفزة» عند العودة من تبويب متوقف
    const delta = Math.min(80, Math.max(0, now - last));
    last = now;
    const before = elapsed;
    elapsed += delta * speed;
    // إطلاق الإشارات السينمائية عند عبور لحظتها
    for (const cue of cues) {
      if (before < cue.at && elapsed >= cue.at) triggerCue(cue.type);
    }
    prevElapsed = elapsed;
    if (elapsed >= total) {
      finish();
      return;
    }
    render(elapsed);
    raf = requestAnimationFrame(tick);
  };

  const play = () => {
    if (playing) {
      pause();
      return;
    }
    // أول تفاعل حقيقي: نبني الحركات كسولاً (إن لزم) ونُحيي سياق الصوت
    ensureBuilt();
    resumeAudio();
    if (elapsed >= total - 20) resetClock();
    playing = true;
    last = performance.now();
    paintPlay();
    setWillChange(true);

    if (soundOn && speechOK) {
      if (speechPaused) {
        try {
          window.speechSynthesis.resume();
        } catch {
          /* تجاهل */
        }
        speechPaused = false;
        speechDriven = true;
      } else if (elapsed < 80) {
        speakFrom(0);
      } else if (!utterance) {
        speakFrom(Math.max(0, activeWord));
      }
    }

    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  };

  const pause = () => {
    if (!playing) return;
    playing = false;
    cancelAnimationFrame(raf);
    setWillChange(false);
    if (utterance) {
      try {
        window.speechSynthesis.pause();
        speechPaused = true;
      } catch {
        /* تجاهل */
      }
    }
    paintPlay();
  };

  // بدء تلقائي بصري فقط: لا نطلب النطق قبل أول تفاعل من المستخدم
  const startAutoPlay = () => {
    if (!autoplay || reduced || playing || elapsed > 0) return;
    ensureBuilt();
    playing = true;
    last = performance.now();
    paintPlay();
    setWillChange(true);
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  };

  const resetClock = () => {
    cancelAnimationFrame(raf);
    stopSpeech();
    elapsed = 0;
    prevElapsed = 0;
    setWillChange(false);
    activeWord = -1;
    wordEls.forEach((el) => el.classList.remove("is-on"));
    for (const animation of animations) {
      animation.pause();
      animation.currentTime = 0;
    }
    render(0);
  };

  const replay = () => {
    resetClock();
    playing = false;
    paintPlay();
    play();
  };

  /* ------------------------------ تنقّل وسرعة وصوت وتركيز ------------------------------ */

  const resumeAfterSeek = () => {
    playing = true;
    last = performance.now();
    paintPlay();
    setWillChange(true);
    if (soundOn && speechOK) speakFrom(Math.max(0, activeWord));
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(tick);
  };

  /** قفز فوري إلى زمن محدد مع تحديث الحركة والكلمات (الاستئناف اختياري) */
  const seekTo = (ms, resume = false) => {
    ensureBuilt();
    const wasPlaying = playing;
    playing = false;
    cancelAnimationFrame(raf);
    stopSpeech();
    elapsed = Math.max(0, Math.min(total, ms));
    prevElapsed = elapsed;
    scrubbing = true;
    render(elapsed);
    scrubbing = false;
    setWillChange(false);
    paintPlay();
    if (resume && wasPlaying) resumeAfterSeek();
    return wasPlaying;
  };

  const seekStep = (delta) => {
    const wasPlaying = playing;
    seekTo(elapsed + delta);
    if (wasPlaying) resumeAfterSeek();
  };

  const setSpeed = (value) => {
    speed = Number(value) || 1;
    host.querySelectorAll("[data-speed]").forEach((button) => {
      const on = Number(button.dataset.speed) === speed;
      button.classList.toggle("is-on", on);
      button.setAttribute("aria-pressed", String(on));
    });
    if (playing && soundOn) {
      stopSpeech();
      speakFrom(Math.max(0, activeWord));
    }
  };

  const toggleSound = () => {
    resumeAudio();
    soundOn = !soundOn;
    paintSound();
    if (!soundOn) {
      stopSpeech();
      if (masterGain) masterGain.gain.value = 0;
    } else {
      if (masterGain) masterGain.gain.value = 0.9;
      if (playing && speechOK) speakFrom(Math.max(0, activeWord));
    }
  };

  let focusMode = false;
  const toggleFocus = () => {
    focusMode = !focusMode;
    rootEl.classList.toggle("is-focus", focusMode);
    focusBtn.setAttribute("aria-pressed", String(focusMode));
    focusBtn.setAttribute("aria-label", focusMode ? "إنهاء وضع التركيز" : "وضع التركيز");
    if (focusMode) {
      try {
        const p = rootEl.requestFullscreen?.();
        if (p && p.catch) p.catch(() => {});
      } catch {
        /* وضع التركيز المنزلي (CSS) يكفي */
      }
    } else if (document.fullscreenElement === rootEl) {
      try {
        document.exitFullscreen().catch(() => {});
      } catch {
        /* تجاهل */
      }
    }
  };

  /* ------------------------------ الأحداث ------------------------------ */

  // الضغط الصريح يعمل في كل الأوضاع: حتى مع تقليل الحركة يبدأ المشهد عند الطلب
  playBtn.addEventListener("click", play, { signal });
  host.querySelector('[data-act="replay"]').addEventListener("click", replay, { signal });
  focusBtn.addEventListener("click", toggleFocus, { signal });

  host.querySelectorAll("[data-speed]").forEach((button) => {
    button.addEventListener("click", () => setSpeed(button.dataset.speed), { signal });
  });

  soundBtn.addEventListener("click", toggleSound, { signal });

  document.addEventListener(
    "fullscreenchange",
    () => {
      if (focusMode && !document.fullscreenElement) {
        focusMode = false;
        rootEl.classList.remove("is-focus");
        focusBtn.setAttribute("aria-pressed", "false");
        focusBtn.setAttribute("aria-label", "وضع التركيز");
      }
    },
    { signal }
  );

  /* ---------- تلميح الترجمة + نطق الكلمة المفردة ---------- */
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

  const speakWord = (wordIndex) => {
    resumeAudio();
    const word = words[wordIndex];
    if (!word) return;
    wordEls.forEach((el, j) => el.classList.toggle("is-just", j === wordIndex));
    setTimeout(() => wordEls[wordIndex]?.classList.remove("is-just"), 500);
    speakText(word);
    blip(880, 0.04, 0.06);
    if (glosses[wordIndex]) showTip(`${word} = ${glosses[wordIndex]}`);
  };

  wordEls.forEach((el, i) => {
    el.addEventListener("click", () => speakWord(i), { signal });
    el.addEventListener(
      "keydown",
      (event) => {
        if (event.key === "Enter" || event.code === "Space") {
          event.preventDefault();
          event.stopPropagation();
          speakWord(i);
        }
      },
      { signal }
    );
  });

  /* ---------- عناصر قابلة لنقر داخل المشهد (hotspots) ---------- */
  for (const hs of scene.hotspots || []) {
    stage.querySelectorAll(hs.target).forEach((el) => {
      el.classList.add("is-hotspot");
      el.addEventListener(
        "mouseenter",
        () => {
          if (hs.gloss) showTip(hs.gloss);
        },
        { signal }
      );
      el.addEventListener(
        "click",
        () => {
          resumeAudio();
          if (hs.gloss) showTip(hs.gloss);
          if (hs.speak) speakText(hs.speak);
          blip(880, 0.04, 0.06);
        },
        { signal }
      );
    });
  }

  /* ---------- سحب شريط التقدم (scrub) ---------- */
  bar.addEventListener(
    "pointerdown",
    (event) => {
      resumeAudio();
      try {
        bar.setPointerCapture?.(event.pointerId);
      } catch {
        /* تجاهل */
      }
      const wasPlaying = playing;
      const fromClientX = (clientX) => {
        const rect = bar.getBoundingClientRect();
        if (!rect.width) return;
        seekTo(((clientX - rect.left) / rect.width) * total);
      };
      fromClientX(event.clientX);
      const move = (ev) => fromClientX(ev.clientX);
      const up = () => {
        bar.removeEventListener("pointermove", move);
        bar.removeEventListener("pointerup", up);
        bar.removeEventListener("pointercancel", up);
        if (wasPlaying) resumeAfterSeek();
      };
      bar.addEventListener("pointermove", move);
      bar.addEventListener("pointerup", up);
      bar.addEventListener("pointercancel", up);
    },
    { signal }
  );

  /* لوحة المفاتيح كاملة: Space ⏯ · ←→ تنقل · R إعادة · M كتم · F تركيز · 1/2/3 سرعة */
  host.addEventListener(
    "keydown",
    (event) => {
      if (event.target.closest?.("input, textarea, select")) return;
      const onWord = !!event.target.classList?.contains("anim__word");
      const onButton = !!event.target.closest?.("button");
      if (event.code === "Space" && !onButton && !onWord) {
        event.preventDefault();
        play();
        return;
      }
      switch (event.key) {
        case "ArrowRight":
          event.preventDefault();
          seekStep(500);
          break;
        case "ArrowLeft":
          event.preventDefault();
          seekStep(-500);
          break;
        case "r":
        case "R":
          replay();
          break;
        case "m":
        case "M":
          toggleSound();
          break;
        case "f":
        case "F":
          toggleFocus();
          break;
        case "1":
          setSpeed(SPEEDS[0]);
          break;
        case "2":
          setSpeed(SPEEDS[1]);
          break;
        case "3":
          setSpeed(SPEEDS[2]);
          break;
        default:
          break;
      }
    },
    { signal }
  );

  /* ------------------------------ البداية ------------------------------ */

  paintSound();
  if (reduced) {
    // احترام التفضيل: لا حركات عند التهيئة — حالة نهائية فورية،
    // وتُبنى الحركات كسولاً عند أول ضغطة صريحة من المستخدم
    applyFinalStyles();
    finish(true);
  } else {
    buildAnimations();
    paintPlay();
    resetClock();
    if (autoplay) autoTimer = setTimeout(startAutoPlay, 320);
  }

  return {
    play,
    pause,
    replay,
    seek: seekTo,
    destroy() {
      // تفكيك كامل بلا تسرب: مستمعون عبر AbortController، مؤقّتات، صوت، ملء شاشة
      controller.abort();
      cancelAnimationFrame(raf);
      clearTimeout(autoTimer);
      clearTimeout(loaderTimer);
      clearTimeout(tipTimer);
      stopSpeech();
      setWillChange(false);
      for (const animation of animations) {
        try {
          animation.cancel();
        } catch {
          /* تجاهل */
        }
      }
      try {
        if (audioCtx) audioCtx.close();
      } catch {
        /* تجاهل */
      }
      audioCtx = null;
      if (document.fullscreenElement === rootEl) {
        try {
          document.exitFullscreen().catch(() => {});
        } catch {
          /* تجاهل */
        }
      }
      host.innerHTML = "";
    },
    get state() {
      return { playing, elapsed, speed, soundOn, reduced, lite, built };
    },
  };
}

export { BASE_EASING, SPRING_EASING, SPEEDS };
