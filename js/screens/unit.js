/* ==========================================================================
   Lingua — Unit Screen (قراءة)
   شرح القاعدة + أمثلة قابلة للاستماع + نقاط سريعة + ملاحظات + تعليم كمقروءة
   ========================================================================== */

import { t, pick, num, getLang, tr } from "../core/i18n.js";
import { prefs } from "../core/store.js";
import { icon } from "../icons.js";
import { esc, toast, confetti, openSheet, haptic } from "../core/ui.js";
import { db } from "../core/db.js";
import { speak, speechSupported, stopSpeaking } from "../core/speech.js";
import { loadContent, neighbors, sectionOf } from "../features/content.js";
import { getUnitProgress, markRead, percentFor } from "../features/progress.js";
import { mountAnimation } from "../animations/player.js";
import { renderExplain } from "../features/explain.js";

/** خريطة الوحدة → مشهد الأنيميشن (كل مشهد يشرح فكرة الوحدة الأساسية) */
const UNIT_SCENES = {
  u01: "present-simple",
  u02: "present-continuous",
  u03: "simple-vs-continuous",
  u04: "past-simple",
  u05: "past-continuous",
  u06: "present-perfect",
  u07: "perfect-vs-past",
  u08: "future",
  u09: "modals",
  u10: "passive",
  u11: "comparatives",
  u12: "articles",
  u13: "reported-speech",
  u14: "conditionals",
  u15: "questions",
  u16: "ing-to",
  u17: "pronouns",
  u18: "conjunctions",
  u19: "phrasal-verbs",
  u20: "perfect-continuous",
  u21: "going-to",
  u22: "have-to",
  u23: "passive-tenses",
  u24: "superlatives",
  u25: "zero-article",
  u26: "reported-questions",
  u27: "wishes",
  u28: "reported-commands",
  u29: "question-tags",
  u30: "verb-patterns",
  u31: "possessives",
  u32: "prepositions-place",
  u33: "separable-phrasal",
  u34: "frequency",
  u35: "experiences",
  u36: "future-continuous",
  u37: "modal-perfect",
  u38: "third-conditional",
  u39: "passive-gift",
  u40: "indirect-questions",
  u41: "like-forms",
  u42: "institutions",
  u43: "object-pronouns",
  u44: "as-as",
  u45: "time-conjunctions",
  u46: "movement-phrasals",
  u47: "perfect-adverbs",
  u48: "how-long",
  u49: "arrangements",
  u50: "about-to",
  u51: "may-might",
  u52: "deductions",
  u53: "mixed-conditional",
  u54: "get-passive",
  u55: "reporting-verbs",
  u56: "choice-questions",
  u57: "ing-verbs",
  u58: "daily-phrasals",
  u59: "geo-articles",
  u60: "partitives",
  u61: "demonstratives",
  u62: "indefinite-pronouns",
  u63: "double-comparative",
  u64: "adj-adv",
  u65: "contrast-connectors",
  u66: "too-enough",
  u67: "idiomatic-phrasals",
  u68: "three-word-phrasals",
  u69: "perfect-states",
  u70: "perfect-qa",
  u71: "been-gone",
  u72: "ever-superlative",
  u73: "perfect-contrast",
  u74: "finished-time",
  u75: "will-decisions",
  u76: "future-review",
  u77: "polite-requests",
  u78: "advice-modals",
  u79: "mustnt-contrast",
  u80: "passive-agents",
  u81: "stop-remember",
  u82: "purpose-infinitive",
  u83: "start-forms",
  u84: "job-articles",
  u85: "plural-generals",
  u86: "reflexive-emphasis",
  u87: "determiners",
  u88: "fewer-less",
  u89: "adjective-order",
  u90: "reason-connectors",
  u91: "as-soon-as",
  u92: "also-too-either",
  u93: "feeling-phrasals",
  u94: "movement-two",
  u95: "advanced-idioms",
  u96: "offers-suggestions",
  u97: "past-ability",
  u98: "obligation-ladder",
  u99: "speculation",
  u100: "prep-ing",
  u101: "bare-infinitive",
  u102: "easy-to-do",
  u103: "used-to",
  u104: "be-used-to",
  u105: "go-ing",
  u106: "have-trouble",
  u107: "a-an-sound",
  u108: "the-unique",
  u109: "time-phrases",
  u110: "little-few",
  u111: "articles-review",
  u112: "subject-object",
  u113: "possessive-drill",
  u114: "who-whom",
  u115: "one-ones",
  u116: "each-other",
  u117: "dummy-it",
  u118: "more-less-than",
  u119: "extreme-adjectives",
  u120: "adverb-formation",
  u121: "correlatives",
  u122: "so-such",
  u123: "when-while-narration",
  u124: "by-the-time",
  u125: "unless-provided",
  u126: "participle-openers",
  u127: "movement-preps",
  u128: "by-until",
  u129: "combining",
  u130: "as-if",
  u131: "relative-clauses",
  u132: "routines-two",
  u133: "communication-phrasals",
  u134: "travel-phrasals",
  u135: "home-phrasals",
  u136: "work-phrasals",
  u137: "health-phrasals",
  u138: "money-phrasals",
  u139: "relationship-phrasals",
  u140: "time-phrasals",
  u141: "weather-phrasals",
  u142: "business-phrasals",
  u143: "emotion-phrasals",
  u144: "separable-mastery",
  u145: "idioms-two",
  u146: "discussion-phrasals",
  u147: "phrasal-review",
};

const pad2 = (n) => String(n).padStart(2, "0");

/** شاشة الوحدة — تُرجع الهيكل فوراً ثم تُعبّئه */
export function unitScreen(params = {}) {
  const id = params.id;
  const el = document.createElement("div");
  el.className = "page unit-page";

  el.innerHTML = `
    <div class="unit-topbar">
      <a class="unit-back" href="#/units">${icon("arrowLeft")}<span>${t("unit.back")}</span></a>
    </div>
    <div class="unit-loading" aria-live="polite">
      <div class="skeleton skeleton--line" style="width:30%"></div>
      <div class="skeleton skeleton--title" style="width:75%;height:30px;margin-block:14px"></div>
      <div class="skeleton skeleton--line" style="width:55%"></div>
      <div class="skeleton skeleton--card" style="margin-block-start:22px"></div>
      <div class="skeleton skeleton--line" style="width:92%;margin-block-start:22px"></div>
      <div class="skeleton skeleton--line" style="width:86%;margin-block-start:8px"></div>
      <div class="skeleton skeleton--line" style="width:64%;margin-block-start:8px"></div>
    </div>`;

  hydrate(el, id);
  return el;
}

/* ------------------------------ التعبئة ------------------------------ */
async function hydrate(el, id) {
  const data = await loadContent();
  const unit = data.byId.get(id);

  if (!unit) {
    el.innerHTML = `
      <div class="empty">
        ${icon("book")}
        <b>${t("unit.notfound")}</b>
        <a class="btn btn--soft" href="#/units">${t("unit.back")}</a>
      </div>`;
    return;
  }

  const section = sectionOf(unit);
  const state = await getUnitProgress(unit.id);
  const pct = percentFor(state.row);
  const { prev, next } = neighbors(unit.id);
  const title = pick(unit, "title");
  const subtitle = pick(unit, "subtitle");
  /* العنوان والعنوان الفرعي باللغتين معاً دائماً */
  const altTitle = getLang() === "ar" ? unit.title_en : unit.title_ar;
  const altSub = getLang() === "ar" ? unit.subtitle_en : unit.subtitle_ar;
  const sectionTitle = section ? pick(section, "title") : "";
  const lang = getLang();

  prefs.patch({ lastUnit: unit.id }, { silent: true });

  /* ---------- كلمات مشهد الأنيميشن (من أول مثال) ---------- */
  const sceneId = UNIT_SCENES[unit.id] || "present-simple";

  el.innerHTML = `
    <div class="unit-topbar">
      <a class="unit-back" href="#/units">${icon("arrowLeft")}<span>${t("unit.back")}</span></a>
      <a class="unit-back unit-back--end" href="#/units" data-section-link="${unit.section}">
        <span>${esc(sectionTitle)}</span>${icon("chevronRight")}
      </a>
    </div>

    <header class="unit-hero">
      <span class="unit-hero__num mono" aria-hidden="true">${pad2(unit.order)}</span>
      <div class="unit-hero__chips">
        <span class="chip chip--primary">${esc(unit.level)}</span>
        <span class="chip">${icon("clock")} ${t("units.min", { n: num(unit.minutes) })}</span>
        <span class="chip">${icon("target")} ${t("units.ex", { n: num(unit.exercises.length) })}</span>
      </div>
      <h1>${esc(title)}</h1>
      ${altTitle ? `<p class="unit-hero__en ${getLang() === "ar" ? "en" : ""}" ${getLang() === "en" ? 'dir="rtl"' : ""}>${esc(altTitle)}</p>` : ""}
      <p class="unit-hero__sub">${esc(subtitle)}</p>
      ${altSub ? `<p class="unit-hero__sub-alt ${getLang() === "ar" ? "en" : ""}" ${getLang() === "en" ? 'dir="rtl"' : ""}>${esc(altSub)}</p>` : ""}
      <div class="unit-hero__state">
        <span class="unit-status unit-status--${state.status}" id="unit-status-chip">
          ${state.status === "mastered" ? icon("check") : ""}${statusLabel(state.status)}
        </span>
        <span class="unit-hero__pct mono">${num(pct)}%</span>
      </div>
      <button class="unit-watch" id="unit-watch" type="button" aria-haspopup="dialog" aria-label="${t("unit.watchScene")} — ${t("unit.animation.live")}">
        <span class="unit-watch__play" aria-hidden="true">${icon("play")}</span>
        <span class="unit-watch__texts">
          <b>${t("unit.watchScene")}</b>
          <small>${t("unit.watchScene.sub")}</small>
        </span>
        <span class="unit-watch__spark" aria-hidden="true">${icon("sparkles")}</span>
      </button>
      <div class="unit-mini unit-mini--hero" aria-hidden="true"><i style="width:${pct}%"></i></div>

      <svg class="unit-hero__art" viewBox="0 0 140 110" fill="none" aria-hidden="true">
        <path d="M6 96c22 0 24-46 48-46s26 30 46 30 22-22 34-22" stroke="rgba(37,99,235,.18)" stroke-width="2" stroke-linecap="round"/>
        <circle cx="54" cy="50" r="4" fill="#f59e0b"/>
        <circle cx="100" cy="80" r="3" fill="#2563eb"/>
        <path d="M108 20h24M120 32h12" stroke="rgba(37,99,235,.2)" stroke-width="2.4" stroke-linecap="round"/>
      </svg>
    </header>

    <div class="unit-tabs" role="group" aria-label="${t("unit.read")}">
      <button class="unit-tab is-on" data-goto="unit-explain">${t("unit.explanation")}</button>
      <button class="unit-tab" data-goto="unit-examples">${t("unit.examples")}</button>
      <button class="unit-tab" data-goto="unit-key">${t("unit.keypoints")}</button>
      <button class="unit-tab" data-goto="unit-notes">${t("unit.notes")}</button>
    </div>

    <section class="unit-block" id="unit-explain" aria-labelledby="h-explain">
      <h2 class="unit-block__title" id="h-explain">${icon("book")} ${t("unit.explanation")}</h2>
      <div id="unit-explain-body"></div>
    </section>

    <section class="anim-mount" aria-labelledby="h-anim">
      <div class="anim-mount__head">
        <h2 id="h-anim">${icon("sparkles")} ${t("unit.animation")}</h2>
        <button class="chip chip--accent anim-open" id="unit-anim-open" type="button" aria-haspopup="dialog" title="${t("unit.animation")}">
          ${icon("play")} ${t("unit.animation.live")}
        </button>
      </div>
      <div id="unit-anim"></div>
    </section>

    ${
      Array.isArray(unit.dialogue) && unit.dialogue.length
        ? `
    <section class="unit-block" aria-labelledby="h-dialogue">
      <div class="unit-dialogue__head">
        <h2 class="unit-block__title" id="h-dialogue" style="margin:0">${icon("volume")} ${tr("حوار قصير", "Quick dialogue")}</h2>
        <button class="btn btn--soft" id="dlg-play" type="button">${icon("play")}<span>${tr("شغّل الحوار", "Play dialogue")}</span></button>
      </div>
      <div class="unit-dialogue">
        ${unit.dialogue
          .map(
            (line, i) => `
          <div class="unit-dialogue__line is-${line.who === "A" ? "a" : "b"}" data-line="${i}" role="button" tabindex="0" aria-label="${esc(line.en)}">
            <span class="unit-dialogue__who" aria-hidden="true">${esc(line.who)}</span>
            <div class="unit-dialogue__body">
              <p class="en" dir="ltr">${esc(line.en)}</p>
              <small>${esc(line.ar)}</small>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </section>`
        : ""
    }

    <section class="unit-block" id="unit-examples" aria-labelledby="h-examples">
      <h2 class="unit-block__title" id="h-examples">${icon("sparkles")} ${t("unit.examples")}</h2>
      <div class="unit-examples">
        ${unit.examples
          .map(
            (ex) => `
          <figure class="unit-example">
            <div class="unit-example__head">
              <blockquote class="en">${esc(ex.en)}</blockquote>
              ${
                speechSupported
                  ? `<button class="ex-listen" type="button" data-say="${esc(ex.en)}" aria-label="${t("action.listen")}">${icon("volume")}</button>`
                  : ""
              }
            </div>
            <figcaption>${esc(ex.ar)}</figcaption>
            ${ex.note_ar || ex.note_en ? `<p class="unit-example__note">${icon("note")} ${esc(pick(ex, "note"))}</p>` : ""}
          </figure>`
          )
          .join("")}
      </div>
    </section>

    <section class="unit-block" id="unit-key" aria-labelledby="h-key">
      <h2 class="unit-block__title" id="h-key">${icon("target")} ${t("unit.keypoints")}</h2>
      <ul class="unit-keys">
        ${unit.key_points
          .map(
            (k) => `<li class="unit-key">
              <span class="unit-key__ico">${icon("check")}</span>
              <span>${esc(lang === "ar" ? k.ar : k.en)}</span>
            </li>`
          )
          .join("")}
      </ul>
    </section>

    <section class="unit-block" id="unit-notes" aria-labelledby="h-notes">
      <h2 class="unit-block__title" id="h-notes">${icon("note")} ${t("unit.notes")}</h2>
      <div class="unit-notes card card--pad">
        <textarea class="unit-notes__area" id="unit-note-area" rows="4" maxlength="2000"
          placeholder="${t("unit.notes.ph")}" aria-label="${t("unit.notes")}"></textarea>
        <div class="unit-notes__foot">
          <small>${t("unit.notes.hint")}</small>
          <span class="unit-notes__state" id="note-state">${t("unit.notes.saved")}</span>
        </div>
      </div>
    </section>

    <section class="unit-actions" aria-label="${t("unit.read")}">
      <div class="unit-actions__text">
        <b>${state.read ? t("unit.markread.done") : t("unit.markread.sub")}</b>
        <small>${state.read ? t("unit.markread.subdone") : `+${num(10)} XP`}</small>
      </div>
      <button class="btn btn--lg unit-read-btn ${state.read ? "btn--soft" : ""}" id="unit-read">
        ${icon("check")}<span>${state.read ? t("unit.markread.done") : t("unit.markread")}</span>
      </button>
      <a class="btn btn--lg unit-practice-btn" id="unit-practice" href="#/unit/${unit.id}/practice">
        ${icon("play")}<span>${t("unit.practice")}</span>${icon("arrowRight")}
      </a>
    </section>

    <nav class="unit-pager" aria-label="${t("units.title")}">
      ${
        prev
          ? `<a class="unit-pager__card" href="#/unit/${prev.id}">
              <span class="unit-pager__dir">${icon("arrowLeft")} ${t("unit.prev")}</span>
              <b>${esc(pick(prev, "title"))}</b>
              <small class="unit-pager__alt ${getLang() === "ar" ? "en" : ""}" ${getLang() === "en" ? 'dir="rtl"' : ""}>${esc(getLang() === "ar" ? prev.title_en : prev.title_ar)}</small>
            </a>`
          : "<span></span>"
      }
      ${
        next
          ? `<a class="unit-pager__card unit-pager__card--next" href="#/unit/${next.id}">
              <span class="unit-pager__dir">${t("unit.next")} ${icon("arrowRight")}</span>
              <b>${esc(pick(next, "title"))}</b>
              <small class="unit-pager__alt ${getLang() === "ar" ? "en" : ""}" ${getLang() === "en" ? 'dir="rtl"' : ""}>${esc(getLang() === "ar" ? next.title_en : next.title_ar)}</small>
            </a>`
          : "<span></span>"
      }
    </nav>
  `;

  /* ---------- الشرح التفاعلي (خطوات قصيرة) ---------- */
  el.querySelector("#unit-explain-body")?.append(renderExplain(unit));

  /* ---------- مشهد الأنيميشن (مشغّل حقيقي) ---------- */
  const animHost = el.querySelector("#unit-anim");
  const animOpen = el.querySelector("#unit-anim-open");
  // نركّب المشغل فوراً؛ التشغيل التلقائي ينتظر اتصال العنصر بالصفحة.
  const player = mountAnimation(animHost, sceneId);

  /* ---------- حوار صوتي ثنائي الشخصيات ---------- */
  const dlgLines = Array.isArray(unit.dialogue) ? unit.dialogue : [];
  if (dlgLines.length) {
    const dlgBtn = el.querySelector("#dlg-play");
    const dlgEls = [...el.querySelectorAll(".unit-dialogue__line")];
    let dlgToken = 0;
    let dlgPlaying = false;
    const stopDialogue = () => {
      dlgPlaying = false;
      dlgToken++;
      stopSpeaking();
      dlgEls.forEach((l) => l.classList.remove("is-speaking"));
      if (dlgBtn) {
        dlgBtn.classList.remove("is-speaking");
        const span = dlgBtn.querySelector("span");
        if (span) span.textContent = tr("شغّل الحوار", "Play dialogue");
      }
    };
    const speakLine = (i) =>
      new Promise((resolve) => {
        const line = dlgLines[i];
        let done = false;
        const finish = () => {
          if (!done) {
            done = true;
            resolve();
          }
        };
        const started = speak(line.en, {
          rate: 0.95,
          pitch: line.who === "A" ? 1.15 : 0.8,
          onEnd: finish,
        });
        if (!started) finish();
        setTimeout(finish, 6000);
      });
    dlgBtn?.addEventListener("click", async () => {
      if (dlgPlaying) {
        stopDialogue();
        return;
      }
      dlgPlaying = true;
      const token = ++dlgToken;
      dlgBtn.classList.add("is-speaking");
      const span = dlgBtn.querySelector("span");
      if (span) span.textContent = tr("إيقاف", "Stop");
      haptic(6);
      for (let i = 0; i < dlgLines.length; i++) {
        if (token !== dlgToken) return;
        dlgEls.forEach((l, j) => l.classList.toggle("is-speaking", j === i));
        dlgEls[i]?.scrollIntoView({ block: "nearest", behavior: "smooth" });
        await speakLine(i);
        await new Promise((r) => setTimeout(r, 250));
      }
      if (token === dlgToken) stopDialogue();
    });
    dlgEls.forEach((lineEl, i) => {
      const playOne = () => {
        stopDialogue();
        dlgEls.forEach((l, j) => l.classList.toggle("is-speaking", j === i));
        speak(dlgLines[i].en, {
          rate: 0.95,
          pitch: dlgLines[i].who === "A" ? 1.15 : 0.8,
          onEnd: () => lineEl.classList.remove("is-speaking"),
        });
        haptic(5);
      };
      lineEl.addEventListener("click", playOne);
      lineEl.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.code === "Space") {
          e.preventDefault();
          playOne();
        }
      });
    });
    const onRouteLeave = () => {
      if (!el.isConnected) {
        stopDialogue();
        document.removeEventListener("lingua:route", onRouteLeave);
      }
    };
    document.addEventListener("lingua:route", onRouteLeave);
  }

  // فتح المشهد في لوحة أكبر — من شارة القسم أو من زر الترويسة البارز
  const openTheater = () => {
    const theaterHost = document.createElement("div");
    theaterHost.className = "anim-theater";

    const soundRow = document.createElement("div");
    soundRow.className = "anim-theater__sound";
    soundRow.innerHTML = `
      <span class="anim-theater__sound-label">${icon("headphones")} ${tr("النطق التلقائي", "Auto narration")}</span>
      <button class="switch" type="button" role="switch" data-theater-narrate
              aria-checked="${prefs.get("autoNarrate") !== false}"
              aria-label="${tr("النطق التلقائي", "Auto narration")}"></button>`;

    const playerHost = document.createElement("div");
    theaterHost.append(soundRow, playerHost);

    const closed = openSheet({
      title: t("unit.animation"),
      content: theaterHost,
      dismissible: true,
    });
    const theaterPlayer = mountAnimation(playerHost, sceneId, { forceMotion: true });
    // ضغطة صريحة على زر المشاهدة = تشغيل فوري من البداية مهما كانت تفضيلات الحركة
    theaterPlayer?.replay();

    // مفتاح سريع داخل المشهد — نفس تفضيل الإعدادات
    const narrateSwitch = soundRow.querySelector("[data-theater-narrate]");
    narrateSwitch?.addEventListener("click", () => {
      const next = prefs.get("autoNarrate") === false;
      prefs.patch({ autoNarrate: next });
      narrateSwitch.setAttribute("aria-checked", String(next));
      if (next) theaterPlayer?.replay();
      else theaterPlayer?.stopSpeech();
    });

    closed.then(() => theaterPlayer?.destroy());
  };
  animOpen?.addEventListener("click", openTheater);
  el.querySelector("#unit-watch")?.addEventListener("click", openTheater);

  // تنظيف المشغل عند مغادرة الشاشة فقط (وليس عند الرسم الأول لها)
  const onRouteLeave = () => {
    if (el.isConnected) return;
    player?.destroy();
    document.removeEventListener("lingua:route", onRouteLeave);
  };
  document.addEventListener("lingua:route", onRouteLeave);

  /* ---------- الملاحظات (تحميل + حفظ تلقائي) ---------- */
  const area = el.querySelector("#unit-note-area");
  const noteState = el.querySelector("#note-state");
  let saveTimer = null;
  let loaded = false;

  db.getNote(unit.id)
    .then((note) => {
      if (note?.text && !area.value) area.value = note.text;
      loaded = true;
    })
    .catch(() => {
      loaded = true;
    });

  const saveNote = async () => {
    if (!area) return;
    clearTimeout(saveTimer);
    try {
      await db.saveNote(unit.id, area.value);
      noteState.textContent = t("unit.notes.saved");
      noteState.classList.remove("is-saving");
    } catch {
      noteState.textContent = t("err.generic");
    }
  };

  area?.addEventListener("input", () => {
    if (!loaded) return;
    noteState.textContent = t("unit.notes.saving");
    noteState.classList.add("is-saving");
    clearTimeout(saveTimer);
    saveTimer = setTimeout(saveNote, 550);
  });

  // حفظ فوري عند مغادرة الحقل حتى لا يضيع آخر سطر
  area?.addEventListener("blur", () => {
    if (noteState.classList.contains("is-saving")) saveNote();
  });

  /* ---------- تعليم كمقروءة ---------- */
  const readBtn = el.querySelector("#unit-read");
  readBtn?.addEventListener("click", async () => {
    readBtn.disabled = true;
    const res = await markRead(unit.id, unit.minutes);

    const chip = el.querySelector("#unit-status-chip");
    if (chip) {
      chip.className = "unit-status unit-status--read";
      chip.innerHTML = `${icon("check")}${statusLabel("read")}`;
    }
    const heroPct = el.querySelector(".unit-hero__pct");
    if (heroPct) heroPct.textContent = `${num(Math.max(40, res.percent))}%`;
    const heroBar = el.querySelector(".unit-mini--hero i");
    if (heroBar) heroBar.style.width = `${Math.max(40, res.percent)}%`;

    readBtn.classList.add("btn--soft");
    readBtn.querySelector("span").textContent = t("unit.markread.done");

    if (res.first) {
      toast(t("toast.unit.read"), "ok");
      confetti(readBtn, 30);
    } else {
      toast(t("toast.unit.already"), "info");
    }
    readBtn.disabled = false;
  });

  /* ---------- الاستماع للأمثلة ---------- */
  el.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-say]");
    if (!btn) return;
    // قسم الشرح يدير أزراره بنفسه (نطق متزامن مع الكلمات)
    if (btn.closest(".explain")) return;
    btn.classList.add("is-playing");
    speak(btn.dataset.say, {
      rate: Math.min(1.2, (prefs.get("speakRate") || 1) * 0.95),
      onEnd: () => btn.classList.remove("is-playing"),
    });
    setTimeout(() => btn.classList.remove("is-playing"), 7000);
  });

  /* ---------- تبويبات القراءة ---------- */
  el.querySelectorAll("[data-goto]").forEach((tab) => {
    tab.addEventListener("click", () => {
      el.querySelectorAll(".unit-tab").forEach((x) => x.classList.toggle("is-on", x === tab));
      const target = el.querySelector(`#${tab.dataset.goto}`);
      target?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  });

  /* ---------- ربط شريحة القسم بالتصفية ---------- */
  el.querySelector("[data-section-link]")?.addEventListener("click", () => {
    prefs.patch({ unitsSection: unit.section }, { silent: true });
  });
}

function statusLabel(status) {
  if (status === "mastered") return t("units.status.mastered");
  if (status === "practiced") return t("units.status.practiced");
  if (status === "read") return t("units.status.read");
  return t("units.status.new");
}
