/* ==========================================================================
   Lingua — Results Screen
   نتيجة التدريب: حلقة متحركة، ملخص، شارات جديدة، ومراجعة كل سؤال بشرحه.
   ========================================================================== */

import { icon } from "../icons.js";
import { esc, confetti } from "../core/ui.js";
import { tr, t, num } from "../core/i18n.js";
import { navigate } from "../core/router.js";

const RESULT_KEY = "lingua.lastResult.v1";

export function resultsScreen() {
  const el = document.createElement("div");
  el.className = "page results-page";

  let result = null;
  try {
    result = JSON.parse(sessionStorage.getItem(RESULT_KEY) || "null");
  } catch {}

  if (!result || typeof result.score !== "number") {
    el.innerHTML = `
      <div class="empty" style="padding-block:60px">
        ${icon("target")}
        <b>${tr("لا توجد نتيجة بعد", "No result yet")}</b>
        <p>${tr("أكمل تمريناً قصيراً لتظهر نتيجتك هنا.", "Finish a short practice to see your result here.")}</p>
        <a class="btn btn--soft" href="#/units">${t("units.title")}</a>
      </div>`;
    return el;
  }

  const score = Math.max(0, Math.min(100, Math.round(result.score)));
  const verdict =
    score === 100
      ? tr("ممتاز، بلا أخطاء!", "Perfect, no mistakes!")
      : score >= 80
        ? tr("أداء رائع", "Great work")
        : score >= 60
          ? tr("جيد، واصل التقدّم", "Good — keep going")
          : tr("البداية دائماً صعبة", "Every start is hard");
  const sub =
    score >= 80
      ? tr("أتقنت هذه الوحدة تقريباً. راجع الأخطاء البسيطة وثبّت القاعدة.", "You've nearly mastered this unit. Review the small slips and lock it in.")
      : score >= 60
        ? tr("أساس جيد. أعد المحاولة بعد مراجعة الشرح، والنتيجة ستتحسّن.", "A solid base. Review the explanation and try again — you'll improve.")
        : tr("لا تقلق: الأخطاء هي الخريطة. اقرأ الشرح ثم أعد التمرين بهدوء.", "Don't worry — mistakes are the map. Read the explanation, then retry calmly.");

  const R = 62;
  const C = 2 * Math.PI * R;
  const offset = C * (1 - score / 100);
  const correct = result.correct ?? result.answers?.filter((a) => a.correct).length ?? 0;
  const total = result.total ?? result.answers?.length ?? 0;

  el.innerHTML = `
    <div class="unit-topbar">
      <a class="unit-back" href="#/unit/${esc(result.unitId)}">${icon("arrowLeft")}<span>${t("unit.back")}</span></a>
      <span class="unit-back unit-back--end"><span>${esc(result.unitTitle || "")}</span>${icon("check")}</span>
    </div>

    <section class="result-hero reveal is-visible" aria-labelledby="result-title">
      <div class="result-ring" role="img" aria-label="${tr("نتيجتك", "Your score")} ${score}%">
        <svg viewBox="0 0 160 160" aria-hidden="true">
          <defs>
            <linearGradient id="resultGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stop-color="#2563eb"/><stop offset=".55" stop-color="#38bdf8"/><stop offset="1" stop-color="#34d399"/>
            </linearGradient>
          </defs>
          <circle class="result-ring__track" cx="80" cy="80" r="${R}"></circle>
          <circle class="result-ring__value" id="result-ring-value" cx="80" cy="80" r="${R}"
            stroke-dasharray="${C.toFixed(2)}" stroke-dashoffset="${C.toFixed(2)}"></circle>
        </svg>
        <div class="result-ring__center">
          <b class="mono">${num(score)}<small style="font-size:1.1rem">%</small></b>
          <small>${tr("النتيجة", "score")}</small>
        </div>
      </div>

      <h1 class="result-verdict" id="result-title">${verdict}</h1>
      <p class="result-sub">${sub}</p>

      <div class="result-chips">
        <span class="chip chip--success">${icon("check")} ${num(correct)}/${num(total)}</span>
        <span class="chip chip--accent">${icon("sparkles")} +${num(result.xp || 0)} XP</span>
        <span class="chip">${icon("clock")} ${tr(`${num(result.minutes || 1)} دقيقة`, `${num(result.minutes || 1)} min`)}</span>
        <span class="chip chip--primary">${esc(result.unitTitle || "")}</span>
      </div>

      ${result.badges?.length ? `
        <div class="result-badges">
          ${result.badges.map((b) => `<span class="result-badge">${icon(b.icon || "award")} ${esc(tr(b.ar, b.en))}</span>`).join("")}
        </div>` : ""}
    </section>

    <div class="result-actions">
      ${
        result.nextUnit
          ? `<button class="btn btn--lg btn--block" id="result-next">${tr("الوحدة التالية", "Next unit")}: ${esc(result.nextUnit.title)} ${icon("arrowRight")}</button>`
          : `<a class="btn btn--lg btn--block" href="#/units">${tr("كل الوحدات", "All units")} ${icon("arrowRight")}</a>`
      }
      <div class="row">
        <a class="btn btn--soft" href="#/unit/${esc(result.unitId)}/practice">${icon("refresh")} ${tr("أعد التمرين", "Try again")}</a>
        <a class="btn btn--ghost" href="#/unit/${esc(result.unitId)}">${icon("book")} ${tr("راجع الشرح", "Review unit")}</a>
      </div>
      <a class="btn btn--ghost btn--block" href="#/home">${icon("home")} ${t("nav.home")}</a>
    </div>

    <div class="section-title"><h2>${tr("مراجعة الأسئلة", "Question review")}</h2><span class="chip">${num(total)}</span></div>
    <div class="review-list">
      ${(result.answers || [])
        .map(
          (a, i) => `
        <details class="review-item ${a.correct ? "" : "review-item--no"}">
          <summary>
            <span class="review-item__ico">${icon(a.correct ? "check" : "x")}</span>
            <span class="review-item__q">${num(i + 1)}. ${esc(a.prompt)}</span>
            ${icon("chevronDown")}
          </summary>
          <div class="review-item__body">
            <div class="line"><span>${tr("إجابتك", "Your answer")}:</span> <b class="en" dir="ltr">${esc(a.response)}</b></div>
            ${a.correct ? "" : `<div class="line"><span>${tr("الصواب", "Correct")}:</span> <b class="en" dir="ltr">${esc(a.correctText)}</b></div>`}
            ${a.explain ? `<p class="explain">${esc(a.explain)}</p>` : ""}
          </div>
        </details>`
        )
        .join("")}
    </div>`;

  el.querySelector("#result-next")?.addEventListener("click", () => navigate(`/unit/${result.nextUnit.id}`));

  // تحريك الحلقة بعد الرسم
  const ring = el.querySelector("#result-ring-value");
  requestAnimationFrame(() => {
    requestAnimationFrame(() => {
      if (ring) ring.style.strokeDashoffset = String(offset);
    });
  });

  if (score >= 80) {
    setTimeout(() => confetti(el.querySelector(".result-ring"), 42), 420);
  }

  return el;
}
