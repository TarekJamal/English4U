/* ==========================================================================
   Lingua — App Bootstrap
   ترتيب الإقلاع: الثيم → اللغة → Splash → Onboarding/Shell → الراوتر → SW
   ========================================================================== */

import { prefs, streakAlive, levelInfo, todayKey } from "./core/store.js";
import { applyLang, getLang, t } from "./core/i18n.js";
import { initTheme, cycle as cycleTheme } from "./core/theme.js";
import { icon } from "./icons.js";
import { toast, initRipples, observeReveals, openSheet } from "./core/ui.js";
import { route, startRouter, navigate } from "./core/router.js";
import { loadVoices } from "./core/speech.js";
import { db } from "./core/db.js";

import { showOnboarding } from "./screens/onboarding.js";
import { homeScreen } from "./screens/home.js";
import { unitsScreen } from "./screens/units.js";
import { unitScreen } from "./screens/unit.js";
import { practiceScreen } from "./screens/practice.js";
import { resultsScreen } from "./screens/results.js";
import { placementScreen } from "./screens/placement.js";
import { cardsScreen } from "./screens/cards.js";
import { statsScreen } from "./screens/stats.js";
import { settingsScreen } from "./screens/settings.js";
import { searchScreen } from "./screens/search.js";
import { profileScreen } from "./screens/profile.js";

/* ------------------------------ الحالة العامة ------------------------------ */
const boot = { installPrompt: null, swReady: false, startAt: performance.now() };

/* ------------------------------ شاشة البداية ------------------------------ */
function hideSplash(minMs = 1100) {
  const el = document.getElementById("splash");
  if (!el) return;
  const reduced =
    document.documentElement.dataset.motion === "reduced" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const wait = Math.max(0, minMs - (performance.now() - boot.startAt));
  const go = () => {
    el.classList.add("is-out");
    el.addEventListener("animationend", () => el.remove(), { once: true });
    setTimeout(() => el.remove(), 900);
  };
  if (reduced) setTimeout(go, Math.min(wait, 350));
  else setTimeout(go, wait);
}

/* ------------------------------ الإقلاع ------------------------------ */
async function main() {
  // 1) الثيم واللغة قبل أي رسم
  initTheme();
  applyLang(prefs.get("lang"), { persist: false });
  applyMotion();

  // 2) أيقونات الشريط العلوي
  const btnTheme = document.getElementById("btn-theme");
  const btnSearch = document.getElementById("btn-search");
  const btnInstall = document.getElementById("btn-install");
  btnTheme.innerHTML = icon("monitor");
  btnSearch.innerHTML = icon("search");
  btnInstall.innerHTML = icon("download");

  // 3) تفاعلات عامة
  initRipples();
  setupTopbar(btnTheme, btnSearch, btnInstall);
  setupNetworkBar();
  setupInstallPrompt(btnInstall);
  setupScrollState();

  // 4) الأصوات (تحميل مبكر لتسريع أول نطق)
  loadVoices();

  // 5) الراوتر + تسجيل الشاشات
  registerRoutes();

  // 6) قرار: تهيئة أولى أم الدخول للتطبيق
  const finished = prefs.get("onboarded");
  if (!finished) {
    // Splash يختفي بينما التهيئة ظاهرة تحته
    hideSplash(1250);
    showOnboarding({
      onDone: ({ lang }) => {
        applyLang(lang);
        prefs.patch({ onboarded: true });
        enterApp();
      },
    });
  } else {
    hideSplash(1100);
    setTimeout(enterApp, 60);
  }

  // 7) عامل الخدمة
  registerServiceWorker();

  // 8) جلسة اليوم: السلسلة تُحسب عند أول نشاط فعلي (في المرحلة 4)
  if (prefs.get("onboarded") && streakAlive()) document.documentElement.dataset.streak = "alive";

  console.info("%c lingua. ", "background:#2563eb;color:#fff;border-radius:4px", "v1.0 — boot ok");
  window.__lingua = { boot, prefs, db, levelInfo };
}

/* تذكير المراجعة اليومية: إشعار محلي مرة واحدة يومياً عند فتح التطبيق إن وُجدت بطاقات مستحقة */
async function maybeRemind() {
  try {
    if (prefs.get("dailyRemind") !== true || !("Notification" in window) || Notification.permission !== "granted") return;
    const today = todayKey();
    if (prefs.get("lastRemindDay") === today) return;
    const cards = await db.allCards();
    const due = cards.filter((c) => (c.due || 0) <= Date.now()).length;
    if (!due) return;
    prefs.patch({ lastRemindDay: today }, { silent: true });
    const ar = getLang() === "ar";
    setTimeout(() => {
      try {
        new Notification(ar ? "وقت المراجعة" : "Review time", {
          body: ar ? `${due} بطاقة بانتظارك في Lingua` : `${due} cards are waiting for you in Lingua`,
          icon: "./icons/icon-192.png",
        });
      } catch {}
    }, 1500);
  } catch {}
}

function enterApp() {
  const shell = document.getElementById("app-shell");
  const ob = document.getElementById("onboarding");
  if (ob && !ob.hidden) {
    ob.classList.add("is-out");
    setTimeout(() => ob.remove(), 320);
  }
  if (shell) shell.hidden = false;
  document.body.style.overflow = "";
  document.dispatchEvent(new CustomEvent("lingua:shell"));
  document.addEventListener("lingua:route", () => {
    observeReveals();
    requestAnimationFrame(() => {
      const pill = document.querySelector(".nav-pill");
      if (pill) pill.classList.add("is-on");
    });
  });
  startRouter();
  maybeRemind();
  requestAnimationFrame(() => observeReveals());
}

/* ------------------------------ الثيم ------------------------------ */
function setupTopbar(btnTheme, btnSearch, btnInstall) {
  const paint = () => {
    const mode = prefs.get("theme");
    btnTheme.innerHTML = icon(mode === "dark" ? "moon" : mode === "light" ? "sun" : "monitor");
    btnTheme.setAttribute("aria-label", `${t("settings.appearance")}: ${t(`theme.${mode}`)}`);
    btnTheme.title = t(`theme.${mode}`);
  };
  paint();
  document.addEventListener("lingua:theme", paint);
  document.addEventListener("lingua:prefs", (e) => {
    if (e.detail.changed.includes("theme")) paint();
    if (e.detail.changed.includes("motion")) applyMotion();
  });

  btnTheme.addEventListener("click", () => {
    const next = cycleTheme();
    toast(`${t("settings.appearance")}: ${t(`theme.${next}`)}`, "info", 1500);
  });

  btnSearch.addEventListener("click", () => navigate("/search"));
  btnInstall.addEventListener("click", async () => {
    if (boot.installPrompt) {
      boot.installPrompt.prompt();
      const { outcome } = await boot.installPrompt.userChoice;
      if (outcome === "accepted") {
        boot.installPrompt = null;
        btnInstall.hidden = true;
        toast(t("toast.installed"), "ok");
      }
      return;
    }
    openSheet({
      title: t("install.title"),
      body: getLang() === "ar"
        ? "من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»."
        : "Use your browser menu → “Install app” or “Add to Home screen”.",
      actions: [{ label: t("action.done"), value: true, variant: "primary" }],
    });
  });
}

function applyMotion() {
  const reduced =
    prefs.get("motion") === "reduced" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (prefs.get("motion") === "reduced") document.documentElement.dataset.motion = "reduced";
  else delete document.documentElement.dataset.motion;
  document.documentElement.dataset.reduceMotion = reduced ? "1" : "0";
}

/* ------------------------------ الشبكة ------------------------------ */
function setupNetworkBar() {
  const bar = document.getElementById("offline-bar");
  const paint = (online) => {
    const shellReady = !document.getElementById("app-shell")?.hidden;
    if (bar) bar.classList.toggle("is-on", !online && shellReady);
    document.documentElement.dataset.online = online ? "1" : "0";
    document.dispatchEvent(new CustomEvent("lingua:net", { detail: { online } }));
  };
  paint(navigator.onLine);
  document.addEventListener("lingua:shell", () => paint(navigator.onLine));
  window.addEventListener("online", () => {
    paint(true);
    toast(t("toast.online"), "ok", 1800);
  });
  window.addEventListener("offline", () => {
    paint(false);
    toast(t("toast.offline"), "info", 2400);
  });
}

/* ------------------------------ PWA Install ------------------------------ */
function setupInstallPrompt(btn) {
  const standalone =
    window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) {
    btn.hidden = true;
    return;
  }
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    boot.installPrompt = e;
    btn.hidden = false;
    btn.classList.add("anim-pop");
    setTimeout(() => btn.classList.remove("anim-pop"), 500);
  });
  window.addEventListener("appinstalled", () => {
    boot.installPrompt = null;
    btn.hidden = true;
    prefs.patch({ installed: true });
    toast(t("toast.installed"), "ok");
  });
}

/* ------------------------------ Scroll state ------------------------------ */
function setupScrollState() {
  let ticking = false;
  window.addEventListener(
    "scroll",
    () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        const topbar = document.querySelector(".topbar");
        if (topbar) topbar.classList.toggle("is-scrolled", window.scrollY > 6);
        ticking = false;
      });
    },
    { passive: true }
  );
}

/* ------------------------------ Routes ------------------------------ */
function registerRoutes() {
  route("/home", () => homeScreen());
  route("/units", () => unitsScreen());
  // المسار الأخص أولاً حتى لا يلتقطه /unit/:id
  route("/unit/:id/practice", (p) => practiceScreen(p));
  route("/unit/:id", (p) => unitScreen(p));
  route("/cards", () => cardsScreen());
  route("/stats", () => statsScreen());
  route("/settings", () => settingsScreen());
  route("/profile", () => profileScreen());
  route("/search", () => searchScreen());
  route("/results", () => resultsScreen());
  route("/placement", () => placementScreen());
}

/* ------------------------------ Service Worker ------------------------------ */
async function registerServiceWorker() {
  if (!("serviceWorker" in navigator)) return;

  // وضع التطوير: ?nosw=1 يوقف السيولة ويحذف الكاش حتى لا تُخدم نسخ قديمة
  if (location.search.includes("nosw")) {
    try {
      const regs = await navigator.serviceWorker.getRegistrations();
      await Promise.all(regs.map((r) => r.unregister()));
      const keys = await caches.keys();
      await Promise.all(keys.map((k) => caches.delete(k)));
      console.info("[sw] disabled for development");
    } catch {}
    return;
  }

  try {
    const reg = await navigator.serviceWorker.register("./service-worker.js", { scope: "./" });
    boot.swReady = true;
    document.documentElement.dataset.sw = "ready";

    reg.addEventListener("updatefound", () => {
      const sw = reg.installing;
      if (!sw) return;
      sw.addEventListener("statechange", () => {
        if (sw.state === "installed" && navigator.serviceWorker.controller) {
          toast(
            getLang() === "ar" ? "تم تنزيل تحديث — أعد التحميل لتفعيله" : "Update ready — reload to apply",
            "info",
            4200
          );
        }
      });
    });
  } catch (err) {
    console.warn("[sw] registration failed", err);
    document.documentElement.dataset.sw = "failed";
  }
}

/* ------------------------------ تشغيل ------------------------------ */
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", main, { once: true });
} else {
  main();
}

/* شبكة أمان: أي خطأ غير معالج يظهر في الكونسول ولا يُجمّد الواجهة */
window.addEventListener("unhandledrejection", (e) => {
  console.error("[lingua] unhandled rejection", e.reason);
});
