/* ==========================================================================
   Lingua — Theme
   وضع فاتح/داكن/تلقائي مع تحديث لون شريط المتصفح وعدم وميض الشاشة
   ========================================================================== */

import { prefs } from "./store.js";

const media = window.matchMedia("(prefers-color-scheme: dark)");
const META = document.querySelector('meta[name="theme-color"]');

/** يحوّل "auto" إلى الوضع الفعلي */
export function resolve(mode = prefs.get("theme")) {
  if (mode === "auto") return media.matches ? "dark" : "light";
  return mode === "dark" ? "dark" : "light";
}

export function apply(mode = prefs.get("theme")) {
  const actual = resolve(mode);
  document.documentElement.dataset.theme = actual;
  if (META) META.setAttribute("content", actual === "dark" ? "#070e1b" : "#f8fafc");

  // أيقونة زر التبديل تُحدّث من الشاشة نفسها عبر الحدث
  document.dispatchEvent(new CustomEvent("lingua:theme", { detail: { actual, mode } }));
  return actual;
}

/** تبديل يدوي: فاتح → داكن → تلقائي → فاتح */
export function cycle() {
  const order = ["light", "dark", "auto"];
  const current = prefs.get("theme") || "auto";
  const next = order[(order.indexOf(current) + 1) % order.length];
  prefs.patch({ theme: next });
  apply(next);
  return next;
}

export function initTheme() {
  apply(prefs.get("theme"));
  media.addEventListener("change", () => {
    if (prefs.get("theme") === "auto") apply("auto");
  });
  prefs.subscribe((state, changed) => {
    if (changed.includes("theme") || changed.includes("*")) apply(state.theme);
  });
}
