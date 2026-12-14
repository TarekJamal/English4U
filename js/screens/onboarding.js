/* ==========================================================================
   Lingua — شاشة التهيئة (Onboarding)
   3 شرائح + سحب باللمس + اختيار اللغة + إتمام
   ========================================================================== */

import { t, applyLang, getLang } from "../core/i18n.js";
import { haptic } from "../core/ui.js";

/**
 * يعرض التهيئة ويُرجع Promise ينتهي عند الإتمام أو التخطّي.
 * @param {{onDone:(payload:{lang:string})=>void}} opts
 */
export function showOnboarding({ onDone } = {}) {
  return new Promise((resolve) => {
    const root = document.getElementById("onboarding");
    const track = document.getElementById("ob-track");
    const viewport = document.getElementById("ob-viewport");
    const dots = [...document.querySelectorAll("#ob-dots .ob__dot")];
    const nextBtn = document.getElementById("ob-next");
    const skipBtn = document.getElementById("ob-skip");
    const langBtns = [...document.querySelectorAll("#ob-langs .lang-opt")];

    if (!root || !track || !nextBtn) {
      resolve({ lang: getLang() });
      return;
    }

    let index = 0;
    const total = 3;
    const rtl = () => document.documentElement.dir === "rtl";

    root.hidden = false;
    document.body.style.overflow = "hidden";

    /* ---------- رسم الشريحة الحالية ---------- */
    function paint() {
      const sign = rtl() ? 1 : -1;
      track.style.transform = `translate3d(${sign * index * 100}%, 0, 0)`;
      dots.forEach((d, i) => d.classList.toggle("is-on", i === index));
      nextBtn.textContent = index === total - 1 ? t("onboard.start") : t("action.next");
      nextBtn.classList.toggle("btn--accent", index === total - 1);
      skipBtn.style.visibility = index === total - 1 ? "hidden" : "visible";
      // الشريحة الثالثة فقط تُظهر اختيار اللغة
      const langs = document.getElementById("ob-langs-wrap");
      if (langs) {
        const on = index === total - 1;
        langs.classList.toggle("is-on", on);
        langs.setAttribute("aria-hidden", on ? "false" : "true");
      }
    }

    function go(next) {
      index = Math.max(0, Math.min(total - 1, next));
      haptic(8);
      paint();
    }

    /* ---------- اختيار اللغة ---------- */
    function setLang(lang) {
      applyLang(lang);
      langBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === lang ? "true" : "false"));
      paint();
    }
    langBtns.forEach((b) => b.addEventListener("click", () => setLang(b.dataset.lang)));
    // مزامنة الزر مع اللغة الحالية
    langBtns.forEach((b) => b.setAttribute("aria-pressed", b.dataset.lang === getLang() ? "true" : "false"));

    /* ---------- أزرار ---------- */
    function finish() {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("lingua:lang", paint);
      document.body.style.overflow = "";
      resolve({ lang: getLang() });
      onDone?.({ lang: getLang() });
    }

    nextBtn.addEventListener("click", () => {
      if (index === total - 1) finish();
      else go(index + 1);
    });
    skipBtn.addEventListener("click", finish);

    const onKey = (e) => {
      if (e.key === "ArrowRight") go(index + (rtl() ? -1 : 1));
      if (e.key === "ArrowLeft") go(index + (rtl() ? 1 : -1));
      if (e.key === "Escape") finish();
      if (e.key === "Enter" && index === total - 1) finish();
    };
    document.addEventListener("keydown", onKey);

    /* ---------- السحب باللمس ---------- */
    let startX = null;
    let startY = null;
    let dragging = false;

    viewport.addEventListener(
      "touchstart",
      (e) => {
        startX = e.touches[0].clientX;
        startY = e.touches[0].clientY;
        dragging = false;
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchmove",
      (e) => {
        if (startX == null) return;
        const dx = e.touches[0].clientX - startX;
        const dy = e.touches[0].clientY - startY;
        if (Math.abs(dx) > Math.abs(dy) + 6) dragging = true;
      },
      { passive: true }
    );

    viewport.addEventListener(
      "touchend",
      (e) => {
        if (startX == null) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        if (dragging && Math.abs(dx) > 46 && Math.abs(dx) > Math.abs(dy)) {
          const forward = rtl() ? dx < 0 : dx > 0;
          go(index + (forward ? 1 : -1));
        }
        startX = startY = null;
        dragging = false;
      },
      { passive: true }
    );

    // إعادة الرسم عند تغيير اللغة
    document.addEventListener("lingua:lang", paint);

    paint();
  });
}
