/* ==========================================================================
   Lingua — Placement Test
   15 سؤالاً أصلياً تقيس المستوى تقديرياً (A1 → C1)، مع تحليل لكل مهارة.
   ========================================================================== */

import { icon } from "../icons.js";
import { esc, toast, confetti } from "../core/ui.js";
import { tr, num, pick, bilingualParts } from "../core/i18n.js";
import { prefs } from "../core/store.js";
import { navigate } from "../core/router.js";
import { loadContent } from "../features/content.js";
import { grantXp, refreshBadges } from "../features/gamification.js";

const LETTERS = ["A", "B", "C", "D"];

/** بادئة عربية + جملة إنجليزية بسطر مستقل لتفادي خلط الاتجاهين */
function promptMarkup(text) {
  const parts = bilingualParts(text);
  if (!parts) return esc(text);
  return `<span class="q-prompt__label">${esc(parts.label)}:</span><span class="q-prompt__en" dir="ltr">${esc(parts.body)}</span>`;
}

const LEVELS = {
  A1: {
    color: "var(--success)",
    ar: "مبتدئ",
    en: "Beginner",
    desc_ar: "تفهم الأساسيات وتستطيع التعامل مع جمل قصيرة عن الحياة اليومية.",
    desc_en: "You understand the basics and can handle short everyday sentences.",
    unit: "u01",
  },
  A2: {
    color: "var(--primary)",
    ar: "أساسي",
    en: "Elementary",
    desc_ar: "تستطيع التعبير عن احتياجات بسيطة، وتحتاج لتثبيت الأزمنة والمفردات.",
    desc_en: "You can express simple needs; focus on solidifying tenses and vocabulary.",
    unit: "u04",
  },
  B1: {
    color: "var(--violet)",
    ar: "متوسط",
    en: "Intermediate",
    desc_ar: "تتعامل مع معظم مواقف الحياة، والخطوة التالية هي الدقة في الأزمنة المركّبة.",
    desc_en: "You cope with most everyday situations; next comes accuracy with complex tenses.",
    unit: "u06",
  },
  B2: {
    color: "var(--accent-strong)",
    ar: "متقدّم",
    en: "Upper intermediate",
    desc_ar: "لديك أساس قوي. ركّز على المبني للمجهول، الكلام المنقول، والتراكيب الدقيقة.",
    desc_en: "A strong base. Focus on passives, reported speech, and precise structures.",
    unit: "u10",
  },
  C1: {
    color: "var(--danger)",
    ar: "متقدّم جداً",
    en: "Advanced",
    desc_ar: "تتحكم في تراكيب متقدّمة. راجع التفاصيل الدقيقة والاستثناءات لتصل للإتقان.",
    desc_en: "You control advanced structures. Review fine details and exceptions for mastery.",
    unit: "u11",
  },
};

export function placementScreen() {
  const el = document.createElement("div");
  el.className = "page placement-page";
  el.innerHTML = `<div class="placement-loading"><div class="skeleton skeleton--title" style="width:60%;height:28px"></div>
    <div class="skeleton skeleton--card" style="margin-block-start:18px"></div></div>`;
  start(el);
  return el;
}

async function start(el) {
  const data = await loadContent();
  const res = await fetch("./data/placement.json", { cache: "no-cache" });
  if (!res.ok) throw new Error("placement.json missing");
  const doc = await res.json();
  const questions = doc.questions || [];

  const state = {
    phase: "intro",
    index: 0,
    answers: new Array(questions.length).fill(null),
    startedAt: 0,
  };

  const paintIntro = () => {
    const previous = prefs.get("level");
    el.innerHTML = `
      <div class="unit-topbar">
        <a class="unit-back" href="#/home">${icon("arrowLeft")}<span>${tr("الرئيسية", "Home")}</span></a>
        ${previous ? `<span class="chip chip--primary">${icon("award")} ${tr("مستواك", "Your level")}: ${esc(previous)}</span>` : ""}
      </div>

      <section class="placement-hero reveal is-visible">
        <div class="placement-art" aria-hidden="true">
          <svg viewBox="0 0 320 200" fill="none">
            <defs>
              <linearGradient id="pl-grad" x1="0" y1="1" x2="1" y2="0">
                <stop offset="0" stop-color="#2563eb"/><stop offset=".6" stop-color="#38bdf8"/><stop offset="1" stop-color="#34d399"/>
              </linearGradient>
            </defs>
            <path d="M18 176C70 168 92 140 126 130c34-10 48-34 74-48 26-14 50-26 102-44" stroke="url(#pl-grad)" stroke-width="5" stroke-linecap="round" opacity=".25"/>
            <g font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#94a3b8">
              <text x="22" y="192">A1</text><text x="98" y="158">A2</text><text x="174" y="108">B1</text><text x="244" y="62">B2</text><text x="292" y="26">C1</text>
            </g>
            <circle cx="126" cy="130" r="7" fill="#2563eb" stroke="#fff" stroke-width="3"/>
            <circle cx="238" cy="68" r="11" fill="#fbbf24" opacity=".22"/>
            <circle cx="238" cy="68" r="5" fill="#f59e0b"/>
            <path d="M244 40l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fbbf24"/>
          </svg>
        </div>
        <span class="chip chip--accent">${icon("target")} ${tr("تقديري — ليس امتحاناً رسمياً", "Diagnostic — not an official exam")}</span>
        <h1>${tr("أين يقف مستواك الآن؟", "Where is your English right now?")}</h1>
        <p>${tr("خمسة عشر سؤالاً قصيراً، من A1 إلى C1. لا توجد إجابات صحيحة تُعرض أثناء الاختبار، لذا أجب بصدق دون بحث.", "Fifteen short questions, from A1 to C1. No answers are shown during the test — answer honestly, without searching.")}</p>
        <div class="placement-meta">
          <span class="chip">${icon("clock")} ${tr("8 دقائق تقريباً", "About 8 minutes")}</span>
          <span class="chip">${icon("target")} ${tr("15 سؤالاً", "15 questions")}</span>
          <span class="chip">${icon("chart")} 5 ${tr("مستويات", "levels")}</span>
        </div>
        <button class="btn btn--lg btn--block" id="pl-start">${icon("play")} ${tr("ابدأ الاختبار", "Start the test")}</button>
        <p class="placement-note">${tr("يمكنك تغيير إجابتك قبل الانتقال، والعودة للسؤال السابق.", "You can change an answer before moving on, and go back.")}</p>
      </section>

      <section class="card card--pad placement-how reveal is-visible">
        <h2>${tr("كيف نقرأ النتيجة؟", "How to read your result")}</h2>
        <div class="placement-scale">
          ${Object.entries(LEVELS).map(([k, v]) => `<span class="pl-level" style="--c:${v.color}"><b>${k}</b><small>${esc(tr(v.ar, v.en))}</small></span>`).join("")}
        </div>
        <p class="text-muted" style="font-size:.82rem">${tr("النتيجة اقتراح لبداية مناسبة، وليست حكماً نهائياً على قدرتك.", "The result is a suggested starting point, not a final judgement of your ability.")}</p>
      </section>`;

    el.querySelector("#pl-start").addEventListener("click", () => {
      state.phase = "test";
      state.startedAt = Date.now();
      paintTest();
    });
  };

  const paintTest = () => {
    const q = questions[state.index];
    const selected = state.answers[state.index];
    const pct = Math.round((state.index / questions.length) * 100);

    el.innerHTML = `
      <div class="practice-top">
        <button class="practice-close" id="pl-exit" type="button" aria-label="${tr("خروج", "Exit")}">${icon("x")}</button>
        <div class="practice-meter" role="progressbar" aria-label="${tr("تقدّم الاختبار", "Test progress")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%"></i></div>
        <span class="practice-count mono">${num(state.index + 1)} / ${num(questions.length)}</span>
        <span class="chip">${esc(q.level)}</span>
      </div>

      <article class="q-card anim-fade-up">
        <div class="q-card__top">
          <span class="q-num mono">${String(state.index + 1).padStart(2, "0")}</span>
          <span class="q-xp">${icon("target")} ${esc(q.level)}</span>
        </div>
        <p class="q-prompt" dir="auto">${promptMarkup(pick(q, "prompt"))}</p>
        <div class="q-options" role="group" aria-label="${tr("الخيارات", "Options")}">
          ${q.options
            .map(
              (opt, i) => `<button class="q-option ${selected === i ? "is-selected" : ""}" type="button" data-opt="${i}" aria-pressed="${selected === i}">
                <span class="q-option__key">${LETTERS[i]}</span>
                <span class="q-option__text en" dir="ltr">${esc(opt)}</span>
              </button>`
            )
            .join("")}
        </div>
      </article>

      <div class="placement-actions">
        <button class="btn btn--ghost" id="pl-prev" ${state.index === 0 ? "disabled" : ""}>${icon("arrowLeft")} ${tr("السابق", "Back")}</button>
        <button class="btn btn--lg" id="pl-next" ${selected == null ? "disabled" : ""}>
          ${state.index === questions.length - 1 ? tr("عرض النتيجة", "See result") : tr("التالي", "Next")} ${icon("arrowRight")}
        </button>
      </div>`;

    el.querySelectorAll("[data-opt]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.answers[state.index] = Number(btn.dataset.opt);
        el.querySelectorAll("[data-opt]").forEach((b) => {
          const on = b === btn;
          b.classList.toggle("is-selected", on);
          b.setAttribute("aria-pressed", String(on));
        });
        el.querySelector("#pl-next").disabled = false;
      });
    });

    el.querySelector("#pl-prev").addEventListener("click", () => {
      if (state.index > 0) {
        state.index -= 1;
        paintTest();
      }
    });
    el.querySelector("#pl-next").addEventListener("click", () => {
      if (state.answers[state.index] == null) return;
      if (state.index === questions.length - 1) finish();
      else {
        state.index += 1;
        paintTest();
      }
    });
    el.querySelector("#pl-exit").addEventListener("click", exit);
  };

  const exit = () => {
    if (state.answers.some((a) => a != null)) {
      if (!confirm(tr("هل تريد الخروج من اختبار المستوى؟", "Leave the placement test?"))) return;
    }
    navigate("/home");
  };

  const finish = async () => {
    const correct = questions.reduce((sum, q, i) => sum + (state.answers[i] === q.answer ? 1 : 0), 0);
    const score = Math.round((correct / questions.length) * 100);
    const level =
      correct >= 13 ? "C1" : correct >= 10 ? "B2" : correct >= 6 ? "B1" : correct >= 3 ? "A2" : "A1";
    const info = LEVELS[level];
    const byLevel = {};
    questions.forEach((q, i) => {
      byLevel[q.level] = byLevel[q.level] || { correct: 0, total: 0 };
      byLevel[q.level].total += 1;
      if (state.answers[i] === q.answer) byLevel[q.level].correct += 1;
    });

    prefs.patch({ level, placementScore: score, placementAt: Date.now() });
    grantXp(30);
    await refreshBadges();

    const R = 62;
    const C = 2 * Math.PI * R;
    el.innerHTML = `
      <div class="unit-topbar">
        <a class="unit-back" href="#/home">${icon("arrowLeft")}<span>${tr("الرئيسية", "Home")}</span></a>
        <span class="chip chip--accent">${icon("award")} ${tr("اختبار المستوى", "Placement")}</span>
      </div>

      <section class="result-hero reveal is-visible">
        <div class="result-ring">
          <svg viewBox="0 0 160 160" aria-hidden="true">
            <defs><linearGradient id="plRing" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#2563eb"/><stop offset="1" stop-color="#34d399"/></linearGradient></defs>
            <circle class="result-ring__track" cx="80" cy="80" r="${R}"></circle>
            <circle class="result-ring__value" id="pl-ring" cx="80" cy="80" r="${R}" stroke="url(#plRing)"
              stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}"></circle>
          </svg>
          <div class="result-ring__center"><b class="mono">${num(correct)}<small style="font-size:1rem">/${num(questions.length)}</small></b><small>${tr("إجابات صحيحة", "correct")}</small></div>
        </div>
        <span class="placement-level-badge" style="--c:${info.color}">${esc(level)} · ${esc(tr(info.ar, info.en))}</span>
        <h1 class="result-verdict">${esc(tr(info.ar, info.en))}</h1>
        <p class="result-sub">${esc(tr(info.desc_ar, info.desc_en))}</p>
        <div class="result-chips">
          <span class="chip chip--accent">${icon("sparkles")} +30 XP</span>
          <span class="chip">${icon("clock")} ${num(Math.max(1, Math.round((Date.now() - state.startedAt) / 60000)))} ${tr("دقيقة", "min")}</span>
        </div>
      </section>

      <section class="card card--pad placement-breakdown reveal is-visible">
        <div class="section-title" style="margin-block-start:0"><h2>${tr("التحليل حسب المستوى", "Breakdown by level")}</h2></div>
        <div class="pl-bars">
          ${Object.entries(byLevel)
            .map(([lvl, v]) => {
              const p = Math.round((v.correct / v.total) * 100);
              return `<div class="pl-bar">
                <span class="pl-bar__label"><b>${lvl}</b><small>${num(v.correct)}/${num(v.total)}</small></span>
                <span class="pl-bar__track"><i style="width:${p}%"></i></span>
              </div>`;
            })
            .join("")}
        </div>
      </section>

      <div class="result-actions">
        <a class="btn btn--lg btn--block" href="#/unit/${info.unit}">${icon("play")} ${tr("ابدأ من الوحدة المناسبة", "Start at the right unit")}</a>
        <div class="row">
          <button class="btn btn--soft" id="pl-retry">${icon("refresh")} ${tr("أعد الاختبار", "Retake")}</button>
          <a class="btn btn--ghost" href="#/units">${icon("book")} ${tr("كل الوحدات", "All units")}</a>
        </div>
      </div>

      <p class="placement-note">${tr("نصيحة: ابدأ من الوحدة المقترحة، ولا تقفز لموضوع متقدّم قبل إتقان أساسه.", "Tip: start with the suggested unit; don't jump ahead before its foundation is solid.")}</p>`;

    const ring = el.querySelector("#pl-ring");
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        if (ring) ring.style.strokeDashoffset = String(C * (1 - score / 100));
      });
    });
    confetti(el.querySelector(".result-ring"), 40);

    el.querySelector("#pl-retry").addEventListener("click", () => {
      state.index = 0;
      state.answers = new Array(questions.length).fill(null);
      state.phase = "intro";
      paintIntro();
    });
  };

  paintIntro();
}
