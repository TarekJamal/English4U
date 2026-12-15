/* ==========================================================================
   Lingua — Practice Screen
   محرّك التمارين: اختيار من متعدد + إكمال الفراغ + ترتيب/سحب الكلمات.
   يقيّم كل سؤال مرة واحدة، يشرح الإجابة، ثم يحفظ النتيجة ويمنح XP.
   ========================================================================== */

import { t, pick, num, tr, bilingualParts } from "../core/i18n.js";
import { prefs } from "../core/store.js";
import { icon } from "../icons.js";
import { esc, toast, confetti, flashOk, flashErr, confirmSheet, haptic } from "../core/ui.js";
import { navigate } from "../core/router.js";
import { loadContent } from "../features/content.js";
import { recordScore, recordAnswers } from "../features/progress.js";
import { grantXp, refreshBadges } from "../features/gamification.js";
import { speak } from "../core/speech.js";
import { db } from "../core/db.js";
import { ensureSeed, reviewCard } from "../features/srs.js";

const RESULT_KEY = "lingua.lastResult.v1";
const LETTERS = ["A", "B", "C", "D", "E", "F"];

/** تطبيع نص للمقارنة: حالة الأحرف، الاقتباسات، المسافات، علامات النهاية */
function normalize(value) {
  return String(value ?? "")
    .replace(/[’‘`´]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[.,!?;:]+$/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .toLowerCase();
}

/** خلط Fisher–Yates */
function shuffle(list) {
  const arr = [...list];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

const typeLabel = (type) =>
  type === "fill"
    ? tr("أكمل الفراغ", "Fill the gap")
    : type === "drag"
      ? tr("رتّب الكلمات", "Put in order")
      : type === "listen"
        ? tr("استمع واكتب", "Listen & write")
        : type === "speak"
          ? tr("تحدّث", "Speak up")
          : tr("اختر الإجابة", "Choose the answer");

/** تنسيق السؤال: بادئة عربية + جملة إنجليزية في سطر مستقل باتجاه LTR */
function promptMarkup(text) {
  const markBlanks = (value) =>
    esc(value).replace(/(_{3,}|\.{3,})/g, '<span class="q-blank">$1</span>');
  const parts = bilingualParts(text);
  if (!parts) return markBlanks(text);
  return `<span class="q-prompt__label">${esc(parts.label)}:</span><span class="q-prompt__en" dir="ltr">${markBlanks(parts.body)}</span>`;
}

/** شاشة التمرين — هيكل + سكيلتون */
export function practiceScreen(params = {}) {
  const el = document.createElement("div");
  el.className = "page practice-page";
  el.innerHTML = `
    <header class="practice-top">
      <a class="practice-close" href="#/units" aria-label="${tr("رجوع", "Back")}">${icon("x")}</a>
      <div class="practice-meter" role="progressbar" aria-label="${tr("تقدّم التمرين", "Exercise progress")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
        <i></i>
      </div>
      <span class="practice-count mono">1 / …</span>
      <button class="practice-focus" type="button" aria-pressed="false" aria-label="${tr("وضع التركيز", "Focus mode")}" title="${tr("وضع التركيز", "Focus mode")}">
        ${icon("target")}
      </button>
    </header>
    <div class="practice-body" id="practice-body">
      <div class="practice-skel">
        <div class="skeleton skeleton--line" style="width:36%"></div>
        <div class="skeleton skeleton--title" style="width:82%;height:26px;margin-block:16px"></div>
        <div class="skeleton skeleton--card"></div>
        <div class="skeleton skeleton--card" style="margin-block-start:10px"></div>
      </div>
    </div>`;

  hydrate(el, params.id);
  return el;
}

/* ------------------------------ التعبئة ------------------------------ */
async function hydrate(el, unitId) {
  const data = await loadContent();
  const unit = data.byId.get(unitId);

  if (!unit) {
    el.querySelector("#practice-body").innerHTML = `
      <div class="empty">
        ${icon("book")}
        <b>${t("unit.notfound")}</b>
        <a class="btn btn--soft" href="#/units">${t("unit.back")}</a>
      </div>`;
    return;
  }

  const exercises = unit.exercises || [];
  if (!exercises.length) {
    el.querySelector("#practice-body").innerHTML = `
      <div class="empty">
        ${icon("target")}
        <b>${tr("لا توجد تمارين لهذه الوحدة بعد.", "No exercises for this unit yet.")}</b>
        <a class="btn btn--soft" href="#/unit/${unit.id}">${t("unit.back")}</a>
      </div>`;
    return;
  }

  const state = {
    index: 0,
    answers: [],
    locked: false,
    chosen: null,
    input: "",
    drag: null,
    startedAt: Date.now(),
    finished: false,
  };

  const body = el.querySelector("#practice-body");
  const meter = el.querySelector(".practice-meter");
  const meterFill = meter.querySelector("i");
  const counter = el.querySelector(".practice-count");

  /* ---------- وضع التركيز ---------- */
  const focusBtn = el.querySelector(".practice-focus");
  const setFocus = (on) => {
    document.body.classList.toggle("focus-mode", on);
    focusBtn.setAttribute("aria-pressed", String(on));
    toast(on ? tr("وضع التركيز — اضغط Esc للخروج", "Focus mode — press Esc to exit") : tr("تم إيقاف وضع التركيز", "Focus mode off"), "info", 2200);
  };
  focusBtn.addEventListener("click", () => setFocus(!document.body.classList.contains("focus-mode")));
  // التفضيل الافتراضي من الإعدادات يُطبّق فوراً دون إزعاج
  if (prefs.get("focusMode")) {
    document.body.classList.add("focus-mode");
    focusBtn.setAttribute("aria-pressed", "true");
  }

  const cleanup = () => {
    document.body.classList.remove("focus-mode");
    document.removeEventListener("keydown", onKey);
  };
  // ننظّف عند مغادرة الشاشة فقط، لا عند حدث الرسم الأول
  const onRouteLeave = () => {
    if (el.isConnected) return;
    cleanup();
    document.removeEventListener("lingua:route", onRouteLeave);
  };
  document.addEventListener("lingua:route", onRouteLeave);

  /* ---------- الخروج ---------- */
  const exit = async (e) => {
    e?.preventDefault();
    if (!state.answers.length) {
      navigate(`/unit/${unit.id}`);
      return;
    }
    const ok = await confirmSheet({
      title: tr("مغادرة التمرين؟", "Leave practice?"),
      body: tr("سيُفقد تقدمك في هذه الجلسة، لكن لن تُحذف أي نتيجة سابقة.", "This session's progress will be lost. Past results are safe."),
      ok: tr("خروج", "Leave"),
      cancel: tr("أكمل", "Keep going"),
      danger: true,
    });
    if (ok) navigate(`/unit/${unit.id}`);
  };
  el.querySelector(".practice-close").addEventListener("click", exit);

  /* ---------- تحديث الشريط ---------- */
  const paintProgress = () => {
    const pct = Math.round((state.index / exercises.length) * 100);
    meterFill.style.width = `${pct}%`;
    meter.setAttribute("aria-valuenow", String(pct));
    counter.textContent = `${num(Math.min(state.index + 1, exercises.length))} / ${num(exercises.length)}`;
  };

  /* ---------- رسم السؤال ---------- */
  function renderQuestion() {
    const ex = exercises[state.index];
    state.locked = false;
    state.chosen = null;
    state.input = "";
    state.spokenOk = null;
    state.drag = null;

    const prompt = pick(ex, "prompt") || ex.prompt_en || "";
    const promptHtml = promptMarkup(prompt);
    const isLast = state.index === exercises.length - 1;

    body.innerHTML = `
      <div class="practice-unit-line">
        <span class="chip chip--primary">${esc(pick(unit, "title"))}</span>
        <span class="practice-type">${typeLabel(ex.type)}</span>
      </div>

      <article class="q-card" id="q-card">
        <div class="q-card__top">
          <span class="q-num mono">${String(state.index + 1).padStart(2, "0")}</span>
          <span class="q-xp">${icon("sparkles")} +5 XP</span>
        </div>
        <p class="q-prompt" dir="auto">${promptHtml}</p>

        <div class="q-zone" id="q-zone"></div>
        <p class="q-tip" id="q-tip"></p>
      </article>

      <div class="practice-actions">
        <button class="btn btn--lg btn--block" id="q-check" disabled>${icon("check")} ${tr("تحقّق", "Check")}</button>
      </div>`;

    const zone = body.querySelector("#q-zone");
    const tip = body.querySelector("#q-tip");
    const check = body.querySelector("#q-check");

    if (ex.type === "mcq") {
      tip.textContent = tr("اختر إجابة واحدة ثم اضغط تحقّق.", "Pick one answer, then check.");
      zone.innerHTML = `
        <div class="q-options" role="group" aria-label="${tr("الخيارات", "Options")}">
          ${(ex.options || [])
            .map(
              (opt, i) => `
            <button class="q-option" type="button" data-opt="${i}" aria-pressed="false">
              <span class="q-option__key">${LETTERS[i] || i + 1}</span>
              <span class="q-option__text en" dir="ltr">${esc(opt)}</span>
              <span class="q-option__mark" aria-hidden="true"></span>
            </button>`
            )
            .join("")}
        </div>`;
      zone.querySelectorAll("[data-opt]").forEach((btn) => {
        btn.addEventListener("click", () => {
          if (state.locked) return;
          state.chosen = Number(btn.dataset.opt);
          zone.querySelectorAll("[data-opt]").forEach((b) => {
            const on = b === btn;
            b.classList.toggle("is-selected", on);
            b.setAttribute("aria-pressed", String(on));
          });
          check.disabled = false;
          haptic(6);
        });
      });
    } else if (ex.type === "fill") {
      tip.textContent = tr("اكتب الكلمة أو العبارة الناقصة فقط.", "Write only the missing word or phrase.");
      zone.innerHTML = `
        <label class="q-fill">
          <span class="sr-only">${tr("إجابتك", "Your answer")}</span>
          <input class="q-input en" id="q-input" type="text" dir="ltr" autocomplete="off"
                 autocapitalize="off" spellcheck="false" placeholder="${tr("اكتب هنا…", "Type here…")}" />
        </label>`;
      const input = zone.querySelector("#q-input");
      input.addEventListener("input", () => {
        state.input = input.value;
        check.disabled = !input.value.trim();
      });
      requestAnimationFrame(() => input.focus({ preventScroll: true }));
    } else if (ex.type === "listen") {
      tip.textContent = tr("استمع للجملة ثم اكتبها كاملة كما سمعتها.", "Listen to the sentence, then write it exactly as you heard.");
      zone.innerHTML = `
        <div class="q-listen-play">
          <button class="btn btn--soft" id="q-play" type="button">${icon("volume")} ${tr("استمع للجملة", "Listen to the sentence")}</button>
        </div>
        <label class="q-fill">
          <span class="sr-only">${tr("إجابتك", "Your answer")}</span>
          <input class="q-input en" id="q-input" type="text" dir="ltr" autocomplete="off"
                 autocapitalize="off" spellcheck="false" placeholder="${tr("اكتب ما سمعته…", "Write what you heard…")}" />
        </label>`;
      zone.querySelector("#q-play").addEventListener("click", () => {
        speak(ex.answer, { rate: 0.85 });
        haptic(6);
      });
      const input = zone.querySelector("#q-input");
      input.addEventListener("input", () => {
        state.input = input.value;
        check.disabled = !input.value.trim();
      });
      requestAnimationFrame(() => input.focus({ preventScroll: true }));
    } else if (ex.type === "speak") {
      tip.textContent = tr("اقرأ الجملة بصوت عالٍ ثم اضغط تحقّق.", "Read the sentence aloud, then check.");
      zone.innerHTML = `
        <p class="q-speak-target en" dir="ltr">${esc(ex.answer)}</p>
        <div class="q-listen-play">
          <button class="btn btn--soft" id="q-mic" type="button">${icon("mic")} ${tr("ابدأ النطق", "Start speaking")}</button>
          <p class="q-speak-heard" id="q-heard" aria-live="polite"></p>
          <div class="q-speak-self" id="q-self" hidden>
            <span>${tr("تعذّر التعرف الصوتي — قيّم نفسك بنزاهة:", "Speech recognition unavailable — self-check honestly:")}</span>
            <button class="btn btn--soft" id="q-self-ok" type="button">${icon("check")} ${tr("نطقتها صح", "I said it right")}</button>
            <button class="btn btn--soft" id="q-self-retry" type="button">${icon("refresh")} ${tr("حاول مجدداً", "Try again")}</button>
          </div>
        </div>`;
      const micBtn = zone.querySelector("#q-mic");
      const heard = zone.querySelector("#q-heard");
      const selfRow = zone.querySelector("#q-self");
      const normDict = (v) => normalize(v).replace(/[.,!?;:"']/g, "");
      const finishBySelf = (ok) => {
        if (state.locked) return;
        state.spokenOk = ok;
        state.input = ok ? ex.answer : "";
        check.disabled = false;
        check.click();
      };
      zone.querySelector("#q-self-ok")?.addEventListener("click", () => finishBySelf(true));
      zone.querySelector("#q-self-retry")?.addEventListener("click", () => finishBySelf(false));
      const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
      if (!SR) {
        micBtn.disabled = true;
        micBtn.innerHTML = `${icon("mic")} ${tr("التعرف الصوتي غير متاح هنا", "Speech recognition unavailable here")}`;
        selfRow.hidden = false;
      } else {
        micBtn.addEventListener("click", () => {
          if (state.locked) return;
          let rec;
          try {
            rec = new SR();
          } catch {
            selfRow.hidden = false;
            return;
          }
          rec.lang = "en-US";
          rec.interimResults = false;
          rec.maxAlternatives = 1;
          micBtn.classList.add("is-speaking");
          micBtn.disabled = true;
          heard.textContent = tr("استمع إليك الآن…", "Listening…");
          rec.onresult = (ev) => {
            const transcript = ev.results?.[0]?.[0]?.transcript || "";
            heard.textContent = transcript;
            const target = normDict(ex.answer);
            const got = normDict(transcript);
            const targetWords = target.split(" ").filter(Boolean);
            const overlap = targetWords.filter((w) => got.split(" ").includes(w)).length;
            state.spokenOk = got === target || (targetWords.length > 0 && overlap / targetWords.length >= 0.8);
            state.input = transcript;
            check.disabled = false;
          };
          rec.onerror = () => {
            selfRow.hidden = false;
            heard.textContent = "";
          };
          rec.onend = () => {
            micBtn.classList.remove("is-speaking");
            micBtn.disabled = false;
          };
          try {
            rec.start();
          } catch {
            selfRow.hidden = false;
            micBtn.classList.remove("is-speaking");
            micBtn.disabled = false;
          }
          haptic(6);
        });
      }
    } else {
      tip.textContent = tr("اضغط الكلمات بالترتيب، أو اسحبها إلى المساحة.", "Tap the words in order, or drag them into the area.");
      const tokens = (ex.tokens || []).map((text, i) => ({ text, id: i }));
      state.drag = { tokens, bank: shuffle(tokens), order: [] };
      zone.innerHTML = `
        <div class="q-drag">
          <div class="q-drag__drop" id="q-drop" aria-label="${tr("ترتيبك", "Your order")}"></div>
          <div class="q-drag__bank" id="q-bank" aria-label="${tr("الكلمات", "Word bank")}"></div>
        </div>`;
      paintDrag(zone, check);
    }

    paintProgress();
    check.addEventListener("click", () => checkAnswer(zone, check, isLast));
    body.querySelector("#q-card").classList.add("anim-fade-up");
    observeArrowKeys(zone);
  }

  /* ---------- السحب والترتيب ---------- */
  function paintDrag(zone, check) {
    const { bank, order } = state.drag;
    const drop = zone.querySelector("#q-drop");
    const bankEl = zone.querySelector("#q-bank");

    drop.innerHTML = order.length
      ? order
          .map(
            (tok) => `<button class="q-token q-token--placed" type="button" draggable="true" data-id="${tok.id}">${esc(tok.text)}</button>`
          )
          .join("")
      : `<span class="q-drag__ph">${tr("رتّب الكلمات هنا…", "Arrange the words here…")}</span>`;

    bankEl.innerHTML = bank.length
      ? bank
          .map(
            (tok) => `<button class="q-token" type="button" draggable="true" data-id="${tok.id}">${esc(tok.text)}</button>`
          )
          .join("")
      : `<span class="q-drag__ph">${tr("كل الكلمات مستخدمة", "All words used")}</span>`;

    const moveToOrder = (id) => {
      if (state.locked) return;
      const i = state.drag.bank.findIndex((x) => x.id === id);
      if (i < 0) return;
      const [tok] = state.drag.bank.splice(i, 1);
      state.drag.order.push(tok);
      paintDrag(zone, check);
      check.disabled = state.drag.order.length !== state.drag.tokens.length;
      haptic(5);
    };
    const moveToBank = (id) => {
      if (state.locked) return;
      const i = state.drag.order.findIndex((x) => x.id === id);
      if (i < 0) return;
      const [tok] = state.drag.order.splice(i, 1);
      state.drag.bank.push(tok);
      paintDrag(zone, check);
      check.disabled = state.drag.order.length !== state.drag.tokens.length;
      haptic(5);
    };

    drop.querySelectorAll("[data-id]").forEach((chip) => {
      chip.addEventListener("click", () => moveToBank(Number(chip.dataset.id)));
      chip.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", chip.dataset.id);
        e.dataTransfer.effectAllowed = "move";
      });
    });
    bankEl.querySelectorAll("[data-id]").forEach((chip) => {
      chip.addEventListener("click", () => moveToOrder(Number(chip.dataset.id)));
      chip.addEventListener("dragstart", (e) => {
        e.dataTransfer.setData("text/plain", chip.dataset.id);
        e.dataTransfer.effectAllowed = "move";
      });
    });

    drop.ondragover = (e) => {
      e.preventDefault();
      drop.classList.add("is-over");
    };
    drop.ondragleave = () => drop.classList.remove("is-over");
    drop.ondrop = (e) => {
      e.preventDefault();
      drop.classList.remove("is-over");
      moveToOrder(Number(e.dataTransfer.getData("text/plain")));
    };
    bankEl.ondragover = (e) => {
      e.preventDefault();
      bankEl.classList.add("is-over");
    };
    bankEl.ondragleave = () => bankEl.classList.remove("is-over");
    bankEl.ondrop = (e) => {
      e.preventDefault();
      bankEl.classList.remove("is-over");
      moveToBank(Number(e.dataTransfer.getData("text/plain")));
    };

    check.disabled = state.drag.order.length !== state.drag.tokens.length;
  }

  /* ---------- اختصارات لوحة المفاتيح ---------- */
  function observeArrowKeys(zone) {
    // اختيار MCQ بالأرقام يتم في onKey العام أدناه
  }

  /* ---------- التقييم ---------- */
  function checkAnswer(zone, checkBtn, isLast) {
    if (state.locked) return;
    const ex = exercises[state.index];
    let correct = false;
    let response = "";
    let correctText = "";

    if (ex.type === "mcq") {
      const idx = Number(ex.answer);
      correct = state.chosen === idx;
      response = ex.options?.[state.chosen] ?? "";
      correctText = ex.options?.[idx] ?? "";
      zone.querySelectorAll("[data-opt]").forEach((btn) => {
        const i = Number(btn.dataset.opt);
        btn.disabled = true;
        if (i === idx) btn.classList.add("is-correct");
        if (i === state.chosen && i !== idx) btn.classList.add("is-wrong");
      });
    } else if (ex.type === "fill") {
      const accepted = (ex.answers || []).map(normalize);
      response = state.input.trim();
      correct = accepted.includes(normalize(response));
      correctText = (ex.answers || []).join(tr(" أو ", " / "));
      const input = zone.querySelector("#q-input");
      if (input) {
        input.disabled = true;
        input.classList.add(correct ? "is-correct" : "is-wrong");
      }
    } else if (ex.type === "listen") {
      response = state.input.trim();
      // مقارنة إملائية متسامحة مع الترقيم وعلامات التنصيص
      const normDict = (v) => normalize(v).replace(/[.,!?;:"']/g, "");
      correct = normDict(response) === normDict(ex.answer);
      correctText = ex.answer;
      const input = zone.querySelector("#q-input");
      if (input) {
        input.disabled = true;
        input.classList.add(correct ? "is-correct" : "is-wrong");
      }
    } else if (ex.type === "speak") {
      response = state.input || "";
      correct = state.spokenOk === true;
      correctText = ex.answer;
      zone.querySelectorAll("#q-mic, #q-self-ok, #q-self-retry").forEach((b) => {
        if (b) b.disabled = true;
      });
    } else {
      const expected = (ex.tokens || []).join(" ");
      response = state.drag.order.map((x) => x.text).join(" ");
      correct = normalize(response) === normalize(expected);
      correctText = expected;
      zone.querySelectorAll(".q-token").forEach((chip) => {
        chip.disabled = true;
        chip.setAttribute("draggable", "false");
      });
      const drop = zone.querySelector("#q-drop");
      if (drop) drop.classList.add(correct ? "is-correct" : "is-wrong");
    }

    state.locked = true;
    state.answers.push({
      index: state.index,
      type: ex.type,
      prompt: pick(ex, "prompt") || ex.prompt_en || "",
      response: response || tr("(فارغ)", "(blank)"),
      correct,
      correctText,
      explain: pick(ex, "explain") || "",
    });

    // الخطأ يعود فوراً كبطاقة مراجعة ذكية (بعد 10 دقائق) إن وُجدت بطاقة مرتبطة
    if (!correct && ex.cardId) {
      (async () => {
        try {
          await ensureSeed();
          const cards = await db.allCards();
          const card = cards.find((c) => c.id === ex.cardId);
          if (card) await reviewCard(card, "again");
        } catch {}
      })();
    }

    const card = body.querySelector("#q-card");
    if (correct) {
      flashOk(card);
      confetti(card, 16);
    } else {
      flashErr(card);
    }

    const explain = pick(ex, "explain") || "";
    const feedback = document.createElement("div");
    feedback.className = `feedback ${correct ? "feedback--ok" : "feedback--no"}`;
    feedback.innerHTML = `
      <div class="feedback__head">
        <span class="feedback__ico">${icon(correct ? "check" : "x")}</span>
        <b>${correct ? tr("إجابة صحيحة!", "Correct!") : tr("ليست الإجابة الصحيحة", "Not quite")}</b>
        <span class="feedback__xp">${correct ? "+5 XP" : "+0 XP"}</span>
      </div>
      ${!correct ? `<p class="feedback__answer"><span>${tr("الصواب", "Answer")}:</span> <b class="en" dir="ltr">${esc(correctText)}</b></p>` : ""}
      ${!correct && ex.cardId ? `<p class="feedback__card">${icon("refresh")} ${tr("أضفناها لبطاقات المراجعة الذكية — ستعود إليك بعد قليل.", "Added to your smart review — it will come back soon.")}</p>` : ""}
      ${explain ? `<p class="feedback__explain">${esc(explain)}</p>` : ""}
      <button class="btn btn--lg btn--block" id="q-next">
        ${isLast ? tr("عرض النتيجة", "See results") : tr("السؤال التالي", "Next question")} ${icon("arrowRight")}
      </button>`;

    body.querySelector(".practice-actions").replaceWith(feedback);
    body.querySelector("#q-next").addEventListener("click", () => {
      if (isLast) finish();
      else {
        state.index += 1;
        renderQuestion();
        requestAnimationFrame(() => document.querySelector("#q-card")?.scrollIntoView({ behavior: "smooth", block: "start" }));
      }
    });
    body.querySelector("#q-next").focus({ preventScroll: true });
  }

  /* ---------- إنهاء الجلسة ---------- */
  async function finish() {
    if (state.finished) return;
    state.finished = true;
    const total = exercises.length;
    const correctCount = state.answers.filter((a) => a.correct).length;
    const score = Math.round((correctCount / total) * 100);
    const minutes = Math.max(1, Math.round((Date.now() - state.startedAt) / 60000));
    const xpEarned = correctCount * 5 + 10 + (score === 100 ? 15 : 0);

    body.innerHTML = `<div class="practice-saving"><div class="practice-saving__orb">${icon("sparkles")}</div>
      <b>${tr("نجمع نتيجتك…", "Adding up your score…")}</b>
      <div class="practice-saving__bar"><i></i></div></div>`;

    try {
      await recordAnswers(
        unit.id,
        state.answers.map((a) => ({ ...a, cardId: exercises[a.index]?.cardId || null }))
      );
      await recordScore(unit.id, score, { minutes });
      grantXp(xpEarned);
      const newBadges = await refreshBadges();

      const data2 = await loadContent();
      const idx = data2.units.findIndex((u) => u.id === unit.id);
      const next = data2.units[idx + 1] || null;

      const result = {
        kind: "practice",
        unitId: unit.id,
        unitTitle: pick(unit, "title"),
        unitTitleEn: unit.title_en,
        section: unit.section,
        score,
        correct: correctCount,
        total,
        minutes,
        xp: xpEarned,
        answers: state.answers,
        badges: newBadges.map((b) => ({ id: b.id, ar: b.ar, en: b.en, icon: b.icon, color: b.color })),
        nextUnit: next ? { id: next.id, title: pick(next, "title") } : null,
        at: Date.now(),
      };
      try {
        sessionStorage.setItem(RESULT_KEY, JSON.stringify(result));
      } catch {}
      navigate("/results");
    } catch (err) {
      console.error("[practice] save failed", err);
      toast(t("err.generic"), "err");
      navigate(`/unit/${unit.id}`);
    }
  }

  /* ---------- مفاتيح لوحة المفاتيح ---------- */
  function onKey(e) {
    if (e.key === "Escape") {
      if (document.body.classList.contains("focus-mode")) setFocus(false);
      else exit();
      return;
    }
    const next = body.querySelector("#q-next");
    if (e.key === "Enter") {
      if (next) {
        e.preventDefault();
        next.click();
        return;
      }
      const check = body.querySelector("#q-check");
      if (check && !check.disabled) {
        e.preventDefault();
        check.click();
        return;
      }
      if (state.drag && state.drag.order.length === state.drag.tokens.length) {
        const c = body.querySelector("#q-check");
        if (c && !c.disabled) c.click();
      }
      return;
    }
    if (/^[1-6]$/.test(e.key) && !state.locked && exercises[state.index]?.type === "mcq") {
      const btn = body.querySelector(`[data-opt="${Number(e.key) - 1}"]`);
      if (btn) btn.click();
    }
  }
  document.addEventListener("keydown", onKey);

  renderQuestion();
}
