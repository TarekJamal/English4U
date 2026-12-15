/* ==========================================================================
   Lingua — Flashcards (SM-2)
   لوحة البطاقات: المستحقّ الآن، مراجعة بقلب ثلاثي الأبعاد، تقييم رباعي،
   تصفّح كل البطاقات، وملخّص جلسة. كل تقييم يُحفظ فوراً في قاعدة البيانات.
   ========================================================================== */

import { tr, num, getLang } from "../core/i18n.js";
import { prefs } from "../core/store.js";
import { icon } from "../icons.js";
import { esc, toast, confetti, confirmSheet, haptic } from "../core/ui.js";
import { navigate } from "../core/router.js";
import { db } from "../core/db.js";
import {
  GRADES,
  dueCards,
  reviewCard,
  previewInterval,
  ensureSeed,
  cardStats,
  nextDue,
  intervalLabel,
} from "../features/srs.js";
import { grantXp, refreshBadges } from "../features/gamification.js";
import { speak, speechSupported } from "../core/speech.js";

const SESSION_LIMIT = 30;
const XP_PER_CARD = 2;

/* ------------------------------ أدوات مساعدة ------------------------------ */

const unitTitle = (card) => tr(card.unitTitle_ar || "", card.unitTitle_en || "");

/** وصف قصير لموعد الاستحقاق */
function dueLabel(card) {
  if (!card?.due) return tr("جديدة", "New");
  const diff = card.due - Date.now();
  if (diff <= 60000) return tr("مستحقة الآن", "Due now");
  const mins = Math.round(diff / 60000);
  if (mins < 60) return tr(`بعد ${num(mins)} د`, `in ${num(mins)}m`);
  const hours = Math.round(mins / 60);
  if (hours < 24) return tr(`بعد ${num(hours)} س`, `in ${num(hours)}h`);
  const days = Math.round(hours / 24);
  if (days < 30) return tr(`بعد ${num(days)} ي`, `in ${num(days)}d`);
  return tr(`بعد ${num(Math.round(days / 30))} شهر`, `in ${num(Math.round(days / 30))}mo`);
}

/** موعد قادم بشكل مقروء */
function whenLabel(ts) {
  if (!ts) return tr("لا مواعيد قادمة", "Nothing scheduled");
  const d = new Date(ts);
  try {
    return new Intl.DateTimeFormat(getLang() === "ar" ? "ar" : "en", {
      weekday: "short",
      hour: "numeric",
      minute: "2-digit",
    }).format(d);
  } catch {
    return dueLabel({ due: ts });
  }
}

/* ------------------------------ الشاشة ------------------------------ */

export function cardsScreen() {
  const el = document.createElement("div");
  el.className = "page cards-page";

  el.innerHTML = `
    <header class="page-head cards-head">
      <div>
        <h1>${tr("البطاقات", "Flashcards")}</h1>
        <p>${tr("مراجعة ذكية تعيد الكلمة في اللحظة المناسبة تماماً.", "Smart review brings each sentence back at the right moment.")}</p>
      </div>
      <span class="chip chip--primary" id="cards-head-chip">${icon("brain")} SM-2</span>
    </header>

    <section class="cards-deck" id="cards-deck" aria-live="polite">
      <div class="cards-hero cards-hero--skeleton">
        <div class="skeleton skeleton--line" style="width:34%;background:rgba(255,255,255,.25)"></div>
        <div class="skeleton skeleton--title" style="width:58%;height:46px;margin-block:16px;background:rgba(255,255,255,.25)"></div>
        <div class="skeleton skeleton--line" style="width:44%;background:rgba(255,255,255,.2)"></div>
      </div>
    </section>

    <div class="section-title cards-list-title">
      <h2>${tr("كل البطاقات", "All cards")}</h2>
      <span class="chip" id="cards-total">…</span>
    </div>

    <div class="cards-filter" id="cards-filter" role="group" aria-label="${tr("تصفية البطاقات", "Filter cards")}">
      <button class="cards-filter__btn is-on" data-filter="all" aria-pressed="true">${tr("الكل", "All")}</button>
      <button class="cards-filter__btn" data-filter="due" aria-pressed="false">${tr("مستحقة", "Due")}</button>
      <button class="cards-filter__btn" data-filter="new" aria-pressed="false">${tr("جديدة", "New")}</button>
      <button class="cards-filter__btn" data-filter="learned" aria-pressed="false">${tr("متعلّمة", "Learned")}</button>
    </div>

    <div class="cards-list" id="cards-list">
      ${Array.from({ length: 4 })
        .map(
          () => `<div class="card card--pad card-row-skel">
            <div class="skeleton skeleton--line" style="width:62%"></div>
            <div class="skeleton skeleton--line" style="width:38%;margin-block-start:9px"></div>
          </div>`
        )
        .join("")}
    </div>`;

  hydrate(el);
  return el;
}

/* ------------------------------ التعبئة ------------------------------ */

async function hydrate(el) {
  await ensureSeed();
  const [stats, all, next] = await Promise.all([cardStats(), db.allCards(), nextDue()]);
  if (!el.isConnected) return;

  paintDeck(el, stats, next, all.length);
  paintList(el, all);

  // جلسة نقاط الضعف القادمة من الرئيسية (إن وُجدت)
  try {
    const raw = sessionStorage.getItem("lingua.weakPreset");
    if (raw) {
      sessionStorage.removeItem("lingua.weakPreset");
      const ids = JSON.parse(raw);
      const preset = (Array.isArray(ids) ? ids : []).map((id) => all.find((c) => c.id === id)).filter(Boolean);
      if (preset.length && el.isConnected) await startSession(el, { preset });
    }
  } catch {}
}

/* ------------------------------ لوحة المجموعة ------------------------------ */

function paintDeck(el, stats, next, total) {
  const deck = el.querySelector("#cards-deck");
  if (!deck) return;

  const due = stats.due;
  const pct = total ? Math.round((due / total) * 100) : 0;
  const started = stats.learned > 0;

  deck.innerHTML = `
    <section class="cards-hero ${due ? "is-due" : "is-clear"}" aria-labelledby="cards-hero-title">
      <div class="cards-hero__glow" aria-hidden="true"></div>
      <div class="cards-hero__top">
        <span class="cards-hero__eyebrow">${icon(due ? "bolt" : "check")} ${due ? tr("مستحقة للمراجعة", "Due for review") : tr("كل شيء محدّث", "All caught up")}</span>
        <span class="cards-hero__pct mono">${num(pct)}%</span>
      </div>

      <div class="cards-hero__count">
        <b class="mono" id="cards-hero-title">${num(due)}</b>
        <span>${due === 1 ? tr("بطاقة", "card") : tr("بطاقات", "cards")}</span>
      </div>

      <p class="cards-hero__sub">
        ${due
          ? tr("راجع الآن قبل أن ينسى عقلك ما تعلّمته.", "Review now, before your brain lets it fade.")
          : started
            ? tr(`المراجعة القادمة ${whenLabel(next)}.`, `Next review ${whenLabel(next)}.`)
            : tr("ابدأ أول جلسة لبناء ذاكرتك الطويلة.", "Start your first session to build long-term memory.")}
      </p>

      <div class="cards-hero__chips">
        <span class="cards-chip">${icon("brain")} ${num(stats.newCards)} ${tr("جديدة", "new")}</span>
        <span class="cards-chip">${icon("refresh")} ${num(stats.reviews)} ${tr("مراجعة", "reviews")}</span>
        <span class="cards-chip">${icon("award")} ${num(stats.mature)} ${tr("راسخة", "mature")}</span>
      </div>

      <div class="cards-hero__actions">
        <button class="btn btn--lg cards-hero__cta" id="cards-start">
          ${icon(due ? "play" : "bolt")}
          <span>${due ? tr("ابدأ المراجعة", "Start review") : started ? tr("راجع مبكراً", "Review early") : tr("ابدأ الآن", "Get started")}</span>
          ${icon("arrowRight")}
        </button>
        <a class="cards-hero__link" href="#/units">${icon("book")} ${tr("راجع الشرح", "Review units")}</a>
      </div>

      <svg class="cards-hero__art" viewBox="0 0 140 140" fill="none" aria-hidden="true">
        <g transform="rotate(-8 70 70)" opacity=".5">
          <rect x="34" y="28" width="70" height="92" rx="12" stroke="rgba(255,255,255,.35)" stroke-width="1.5"/>
        </g>
        <g transform="rotate(-3 70 70)" opacity=".8">
          <rect x="38" y="24" width="70" height="92" rx="12" stroke="rgba(255,255,255,.5)" stroke-width="1.5"/>
        </g>
        <g transform="rotate(3 70 70)">
          <rect x="42" y="20" width="70" height="92" rx="12" fill="rgba(255,255,255,.12)" stroke="rgba(255,255,255,.6)" stroke-width="1.5"/>
          <rect x="54" y="38" width="34" height="6" rx="3" fill="rgba(255,255,255,.55)"/>
          <rect x="54" y="52" width="46" height="6" rx="3" fill="rgba(255,255,255,.35)"/>
          <path d="M54 78l8 8 16-18" stroke="#fbbf24" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
        </g>
        <circle cx="118" cy="28" r="4" fill="#fbbf24"/>
        <circle cx="24" cy="112" r="3" fill="rgba(255,255,255,.5)"/>
      </svg>
    </section>`;

  deck.querySelector("#cards-start")?.addEventListener("click", () => {
    startSession(el, { ahead: due === 0 });
  });
}

/* ------------------------------ قائمة البطاقات ------------------------------ */

function paintList(el, all) {
  const host = el.querySelector("#cards-list");
  const filterHost = el.querySelector("#cards-filter");
  const totalChip = el.querySelector("#cards-total");
  if (!host) return;

  if (totalChip) totalChip.textContent = tr(`${num(all.length)} بطاقة`, `${num(all.length)} cards`);
  if (!all.length) {
    host.innerHTML = `
      <div class="empty">
        ${icon("cards")}
        <b>${tr("لا بطاقات بعد", "No cards yet")}</b>
        <p>${tr("ستُبنى البطاقات تلقائياً من أمثلة الوحدات.", "Cards will be built from the unit examples automatically.")}</p>
      </div>`;
    return;
  }

  let filter = "all";
  const matches = (card) => {
    if (filter === "due") return (card.due || 0) <= Date.now();
    if (filter === "new") return !card.reps;
    if (filter === "learned") return (card.reps || 0) > 0;
    return true;
  };

  const paint = () => {
    const list = all
      .filter(matches)
      .sort((a, b) => (a.due || 0) - (b.due || 0));

    host.innerHTML = list.length
      ? list.map(cardRow).join("")
      : `<div class="empty">${icon("check")}<b>${tr("لا شيء هنا", "Nothing here")}</b><p>${tr("جرّب تصفية أخرى.", "Try another filter.")}</p></div>`;
  };

  function cardRow(card) {
    const isDue = (card.due || 0) <= Date.now();
    const isNew = !card.reps;
    const note = tr(card.note_ar || "", card.note_en || "");
    return `
      <details class="card-row ${isDue ? "is-due" : ""}">
        <summary>
          <span class="card-row__state ${isNew ? "is-new" : isDue ? "is-due" : "is-ok"}" aria-hidden="true"></span>
          <span class="card-row__main">
            <span class="card-row__front en" dir="ltr">${esc(card.front)}</span>
            <span class="card-row__meta">${esc(unitTitle(card))}${card.level ? ` · ${esc(card.level)}` : ""}</span>
          </span>
          <span class="card-row__due">${esc(dueLabel(card))}</span>
          ${icon("chevronDown")}
        </summary>
        <div class="card-row__body">
          <p class="card-row__back">${esc(card.back)}</p>
          ${note ? `<p class="card-row__note">${icon("note")} ${esc(note)}</p>` : ""}
          <div class="card-row__foot">
            <span class="chip">${icon("refresh")} ${num(card.reps || 0)} ${tr("مراجعة", "reviews")}</span>
            <span class="chip">${icon("clock")} ${esc(intervalLabel(card) || tr("جديدة", "new"))}</span>
            <span class="chip">${icon("brain")} ${tr("سهولة", "ease")} ${num(card.ease || 2.5)}</span>
            ${speechSupported ? `<button class="card-row__say" type="button" data-say="${esc(card.front)}" aria-label="${tr("استمع", "Listen")}">${icon("volume")}</button>` : ""}
          </div>
        </div>
      </details>`;
  }

  filterHost?.querySelectorAll("[data-filter]").forEach((btn) => {
    btn.addEventListener("click", () => {
      filter = btn.dataset.filter;
      filterHost.querySelectorAll("[data-filter]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      paint();
    });
  });

  host.addEventListener("click", (e) => {
    const say = e.target.closest("[data-say]");
    if (!say) return;
    e.preventDefault();
    e.stopPropagation();
    say.classList.add("is-speaking");
    speak(say.dataset.say, { onEnd: () => say.classList.remove("is-speaking") });
    setTimeout(() => say.classList.remove("is-speaking"), 5000);
  });

  paint();
}

/* ------------------------------ جلسة المراجعة ------------------------------ */

async function startSession(el, { ahead = false, preset = null } = {}) {
  const queue = Array.isArray(preset) ? preset : await dueCards({ limit: SESSION_LIMIT, ahead });
  if (!queue.length) {
    toast(tr("لا توجد بطاقات مستحقة الآن.", "No cards due right now."), "info");
    return;
  }

  const session = {
    cards: queue,
    index: 0,
    flipped: false,
    busy: false,
    reviewed: 0,
    again: 0,
    xp: 0,
    startedAt: Date.now(),
    reviewedIds: new Set(),
    finished: false,
  };

  const focusOn = Boolean(prefs.get("focusMode"));
  if (focusOn) document.body.classList.add("focus-mode");

  el.innerHTML = `
    <div class="cards-session">
      <header class="practice-top">
        <button class="practice-close" id="cards-exit" type="button" aria-label="${tr("خروج", "Exit")}">${icon("x")}</button>
        <div class="practice-meter" role="progressbar" aria-label="${tr("تقدّم الجلسة", "Session progress")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0"><i></i></div>
        <span class="practice-count mono" id="cards-count">1 / ${num(session.cards.length)}</span>
      </header>
      <div class="cards-session-body" id="cards-body"></div>
    </div>`;

  const body = el.querySelector("#cards-body");
  const meter = el.querySelector(".practice-meter i");
  const counter = el.querySelector("#cards-count");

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

  const exit = async () => {
    if (!session.reviewed) {
      cleanup();
      navigate("/cards");
      return;
    }
    const ok = await confirmSheet({
      title: tr("إنهاء الجلسة؟", "End this session?"),
      body: tr(
        "ستُحفظ تقييماتك، لكن ملخّص الجلسة لن يُسجَّل في الإحصائيات.",
        "Your grades are saved, but the session summary won't be logged."
      ),
      ok: tr("إنهاء", "End"),
      cancel: tr("أكمل", "Keep going"),
      danger: true,
    });
    if (!ok) return;
    await logSession();
    cleanup();
    navigate("/cards");
  };

  el.querySelector("#cards-exit")?.addEventListener("click", exit);

  async function logSession() {
    const minutes = Math.max(1, Math.round((Date.now() - session.startedAt) / 60000));
    try {
      await db.logSession({
        kind: "cards",
        minutes,
        count: session.reviewed,
        again: session.again,
      });
    } catch {}
    return minutes;
  }

  function paintProgress() {
    const pct = Math.round((session.reviewed / session.cards.length) * 100);
    if (meter) meter.style.width = `${pct}%`;
    el.querySelector(".practice-meter")?.setAttribute("aria-valuenow", String(pct));
    if (counter) counter.textContent = `${num(Math.min(session.index + 1, session.cards.length))} / ${num(session.cards.length)}`;
  }

  function renderCard() {
    const card = session.cards[session.index];
    if (!card) return finish();
    session.flipped = false;
    session.busy = false;

    const note = tr(card.note_ar || "", card.note_en || "");
    const hint = tr("اضغط لكشف الترجمة", "Tap to reveal the meaning");
    const frontTitle = tr("الإنجليزية", "English");
    const backTitle = tr("العربية", "Arabic");

    body.innerHTML = `
      <div class="cards-session-head">
        <span class="chip chip--primary">${esc(unitTitle(card))}</span>
        <span class="chip">${esc(dueLabel(card))}</span>
        <span class="cards-session-xp mono">${icon("sparkles")} +${num(XP_PER_CARD)} XP</span>
      </div>

      <div class="flip-wrap">
        <div class="flip-card" id="flip-card" role="button" tabindex="0" aria-pressed="false"
             aria-label="${tr("بطاقة مراجعة — اضغط للكشف", "Review card — press to reveal")}">
          <div class="flip-card__inner">
            <div class="flip-face flip-face--front">
              <span class="flip-badge">${esc(frontTitle)}</span>
              <p class="flip-front en" dir="ltr">${esc(card.front)}</p>
              <span class="flip-unit">${esc(unitTitle(card))}${card.level ? ` · ${esc(card.level)}` : ""}</span>
              <span class="flip-hint">${icon("refresh")} ${hint}</span>
            </div>
            <div class="flip-face flip-face--back">
              <span class="flip-badge flip-badge--ar">${esc(backTitle)}</span>
              <p class="flip-back">${esc(card.back)}</p>
              ${note ? `<p class="flip-note">${esc(note)}</p>` : ""}
              <span class="flip-unit en" dir="ltr">${esc(card.front)}</span>
            </div>
          </div>
        </div>
        ${speechSupported ? `<button class="flip-sound" id="flip-sound" type="button" aria-label="${tr("استمع للجملة", "Listen")}">${icon("volume")}</button>` : ""}
      </div>

      <div class="cards-reveal" id="cards-reveal">
        <button class="btn btn--lg btn--block" id="cards-show" type="button">${icon("refresh")} ${tr("اكشف الإجابة", "Show answer")}</button>
      </div>

      <div class="grade-row" id="grade-row" hidden>
        ${GRADES.map(
          (g) => `<button class="grade-btn grade-btn--${g.tone}" type="button" data-grade="${g.id}">
            <b>${esc(tr(g.ar, g.en))}</b>
            <small>${esc(tr(g.hint_ar, g.hint_en))}</small>
            <span class="grade-btn__int" data-int="${g.id}">${esc(previewInterval(card, g.id))}</span>
          </button>`
        ).join("")}
      </div>

      <p class="cards-tip">${icon("bolt")} ${tr("مسافة للكشف · 1–4 للتقييم · Esc للخروج", "Space to flip · 1–4 to grade · Esc to exit")}</p>`;

    const flipEl = body.querySelector("#flip-card");
    const reveal = body.querySelector("#cards-reveal");
    const grades = body.querySelector("#grade-row");

    flipEl.addEventListener("click", revealCard);
    flipEl.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        revealCard();
      }
    });
    body.querySelector("#cards-show")?.addEventListener("click", revealCard);
    body.querySelector("#flip-sound")?.addEventListener("click", (e) => {
      e.stopPropagation();
      const btn = e.currentTarget;
      btn.classList.add("is-speaking");
      speak(card.front, { onEnd: () => btn.classList.remove("is-speaking") });
      setTimeout(() => btn.classList.remove("is-speaking"), 6000);
    });

    grades.querySelectorAll("[data-grade]").forEach((btn) => {
      btn.addEventListener("click", () => gradeCard(btn.dataset.grade));
    });

    function revealCard() {
      if (session.flipped || session.busy) return;
      session.flipped = true;
      flipEl.classList.add("is-flipped");
      flipEl.setAttribute("aria-pressed", "true");
      reveal.hidden = true;
      grades.hidden = false;
      haptic(7);
      grades.querySelector("[data-grade]")?.focus({ preventScroll: true });
      requestAnimationFrame(() => {
        if (flipEl) flipEl.classList.add("is-revealed");
      });
    }

    paintProgress();
    requestAnimationFrame(() => flipEl.focus({ preventScroll: true }));
  }

  async function gradeCard(gradeId) {
    if (!session.flipped || session.busy) return;
    session.busy = true;
    const card = session.cards[session.index];
    body.querySelectorAll("[data-grade]").forEach((b) => (b.disabled = true));

    try {
      await reviewCard(card, gradeId);
    } catch (err) {
      console.warn("[cards] save failed", err);
      toast(tr("تعذّر حفظ التقييم. حاول مجدداً.", "Couldn't save that grade. Try again."), "err");
      session.busy = false;
      body.querySelectorAll("[data-grade]").forEach((b) => (b.disabled = false));
      return;
    }

    session.reviewed += 1;
    session.reviewedIds.add(card.id);
    if (gradeId === "again") session.again += 1;
    session.xp += XP_PER_CARD;
    grantXp(XP_PER_CARD);
    haptic(gradeId === "again" ? [16, 40, 16] : 8);

    session.index += 1;
    if (session.index >= session.cards.length) finish();
    else renderCard();
  }

  async function finish() {
    if (session.finished) return;
    session.finished = true;
    const minutes = await logSession();
    const earned = await refreshBadges();
    const accuracy = session.reviewed ? Math.round(((session.reviewed - session.again) / session.reviewed) * 100) : 100;
    const next = await nextDue();
    const all = await db.allCards();
    const remaining = all.filter((c) => !session.reviewedIds.has(c.id)).sort((a, b) => (a.due || 0) - (b.due || 0));

    body.innerHTML = `
      <section class="cards-done" aria-live="polite">
        <div class="cards-done__orb ${accuracy >= 70 ? "is-good" : ""}">${icon(accuracy >= 70 ? "check" : "refresh")}</div>
        <h2>${tr("جلسة مكتملة!", "Session complete!")}</h2>
        <p>${tr(
          accuracy >= 70 ? "ذاكرتك تثبّت هذه الجمل شيئاً فشيئاً." : "التكرار هو المفتاح — ستعود هذه البطاقات قريباً.",
          accuracy >= 70 ? "Your memory is locking these sentences in." : "Repetition is the key — these cards will return soon."
        )}</p>

        <div class="cards-done__stats">
          <div class="cards-done__stat"><b class="mono">${num(session.reviewed)}</b><small>${tr("بطاقة", "cards")}</small></div>
          <div class="cards-done__stat"><b class="mono">${num(accuracy)}%</b><small>${tr("تذكّر", "recalled")}</small></div>
          <div class="cards-done__stat"><b class="mono">+${num(session.xp)}</b><small>XP</small></div>
          <div class="cards-done__stat"><b class="mono">${num(minutes)}</b><small>${tr("دقيقة", "min")}</small></div>
        </div>

        ${earned.length ? `<div class="result-badges">${earned.map((b) => `<span class="result-badge">${icon(b.icon || "award")} ${esc(tr(b.ar, b.en))}</span>`).join("")}</div>` : ""}

        <p class="cards-done__next">${icon("calendar")} ${tr("المراجعة القادمة", "Next review")}: <b>${whenLabel(next)}</b></p>

        <div class="result-actions">
          ${remaining.length ? `<button class="btn btn--lg btn--block" id="cards-more">${icon("bolt")} ${tr("راجع بطاقات إضافية", "Review a few more")}</button>` : ""}
          <button class="btn btn--soft btn--block" id="cards-back">${icon("cards")} ${tr("كل البطاقات", "All cards")}</button>
          <a class="btn btn--ghost btn--block" href="#/home">${icon("home")} ${tr("الرئيسية", "Home")}</a>
        </div>
      </section>`;

    body.querySelector("#cards-back")?.addEventListener("click", () => navigate("/cards"));
    body.querySelector("#cards-more")?.addEventListener("click", () => {
      startSession(el, { preset: remaining.slice(0, 10) });
    });

    if (accuracy >= 70) confetti(body.querySelector(".cards-done__orb"), 34);
  }

  function onKey(e) {
    if (e.key === "Escape") {
      if (document.body.classList.contains("focus-mode") && !session.reviewed) {
        document.body.classList.remove("focus-mode");
        return;
      }
      exit();
      return;
    }
    if (session.finished) return;
    if (e.key === " " || e.key === "Enter") {
      if (!session.flipped) {
        e.preventDefault();
        body.querySelector("#flip-card")?.click();
      }
      return;
    }
    if (/^[1-4]$/.test(e.key) && session.flipped && !session.busy) {
      const grade = GRADES[Number(e.key) - 1];
      if (grade) gradeCard(grade.id);
    }
  }
  document.addEventListener("keydown", onKey);

  renderCard();
}
