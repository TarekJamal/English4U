/* ==========================================================================
   Lingua — Settings
   المظهر، اللغة، الصوت، الحركة، الهدف اليومي، الاسم، النسخ الاحتياطي، التثبيت
   ========================================================================== */

import { tr, applyLang, getLang } from "../core/i18n.js";
import { prefs, todayKey } from "../core/store.js";
import { apply as applyTheme } from "../core/theme.js";
import { icon } from "../icons.js";
import { esc, toast, confirmSheet, openSheet, haptic } from "../core/ui.js";
import { navigate } from "../core/router.js";
import { db } from "../core/db.js";
import { speak, speechSupported } from "../core/speech.js";

const APP_VERSION = "1.0.0";
const GOALS = [10, 20, 30, 45];
const SPEEDS = { min: 0.6, max: 1.4, step: 0.05 };

export function settingsScreen() {
  const el = document.createElement("div");
  el.className = "page settings-page";

  const theme = prefs.get("theme");
  const lang = getLang();
  const rate = Number(prefs.get("speakRate")) || 1;
  const goal = Number(prefs.get("dailyGoal")) || 20;
  const name = prefs.get("name") || "";

  el.innerHTML = `
    <header class="page-head">
      <h1>${tr("الإعدادات", "Settings")}</h1>
      <p>${tr("اضبط التجربة على مقاسك — كل شيء يُحفظ على جهازك.", "Tune the experience to fit you — everything stays on your device.")}</p>
    </header>

    <section class="set-card card" aria-labelledby="set-appearance">
      <h2 class="set-title" id="set-appearance">${icon("monitor")} ${tr("المظهر", "Appearance")}</h2>
      <div class="theme-picker" role="group" aria-label="${tr("الوضع", "Theme")}">
        ${themeButton("light", theme, "sun", tr("نهاري", "Light"))}
        ${themeButton("dark", theme, "moon", tr("ليلي", "Dark"))}
        ${themeButton("auto", theme, "monitor", tr("تلقائي", "Auto"))}
      </div>
      <p class="set-note">${tr("التلقائي يتبع إعداد جهازك تلقائياً.", "Auto follows your device setting.")}</p>
    </section>

    <section class="set-card card" aria-labelledby="set-language">
      <h2 class="set-title" id="set-language">${icon("globe")} ${tr("اللغة", "Language")}</h2>
      <div class="lang-grid" role="group" aria-label="${tr("لغة التطبيق", "App language")}">
        <button class="lang-opt" data-lang-opt="ar" aria-pressed="${lang === "ar"}">
          <b>العربية</b>
          <small>${tr("واجهة من اليمين لليسار", "Right-to-left interface")}</small>
        </button>
        <button class="lang-opt" data-lang-opt="en" aria-pressed="${lang === "en"}">
          <b>English</b>
          <small>${tr("واجهة من اليسار لليمين", "Left-to-right interface")}</small>
        </button>
      </div>
    </section>

    <section class="set-card card" aria-labelledby="set-audio">
      <h2 class="set-title" id="set-audio">${icon("volume")} ${tr("الصوت", "Sound")}</h2>

      <div class="setting-row">
        <span class="setting-row__icon" style="--c:var(--primary);background:var(--primary-soft)">${icon("headphones")}</span>
        <div class="setting-row__main">
          <b>${tr("نطق المشهد تلقائياً", "Auto narrate scenes")}</b>
          <small>${tr("يُنطق جملة الرسم التوضيحي عند بدء تشغيله.", "Reads the visual explainer sentence when it starts.")}</small>
        </div>
        <button class="switch" type="button" role="switch" data-switch="autoNarrate" aria-checked="${prefs.get("autoNarrate") !== false}" aria-label="${tr("نطق المشهد تلقائياً", "Auto narrate scenes")}"></button>
      </div>

      <p class="set-note">${tr("يمكنك دائماً تشغيل الصوت يدوياً من زر السماعة داخل المشهد.", "You can always play the sound manually with the speaker button inside the scene.")}</p>
    </section>

    <section class="set-card card" aria-labelledby="set-learning">
      <h2 class="set-title" id="set-learning">${icon("brain")} ${tr("التعلّم", "Learning")}</h2>

      <div class="set-field">
        <div class="set-field__head">
          <div>
            <b>${tr("سرعة النطق", "Speech speed")}</b>
            <small>${tr("سرعة قراءة الجمل الإنجليزية.", "How fast English sentences are read.")}</small>
          </div>
          <span class="set-badge mono" id="set-rate-val">${rate.toFixed(2)}×</span>
        </div>
        <div class="set-range">
          <input type="range" id="set-rate" min="${SPEEDS.min}" max="${SPEEDS.max}" step="${SPEEDS.step}" value="${rate}"
                 aria-label="${tr("سرعة النطق", "Speech speed")}" />
          ${speechSupported ? `<button class="btn btn--soft btn--sm" id="set-rate-test" type="button">${icon("volume")} ${tr("جرّب", "Test")}</button>` : ""}
        </div>
      </div>

      <div class="set-field">
        <div class="set-field__head">
          <div>
            <b>${tr("هدف اليوم", "Daily goal")}</b>
            <small>${tr("دقائق التعلّم التي تريد الوصول إليها كل يوم.", "Minutes of learning you aim for each day.")}</small>
          </div>
        </div>
        <div class="goal-picker" role="group" aria-label="${tr("هدف اليوم", "Daily goal")}">
          ${GOALS.map(
            (g) => `<button class="goal-pick ${g === goal ? "is-on" : ""}" data-goal="${g}" type="button" aria-pressed="${g === goal}">${g}<small>${tr("د", "min")}</small></button>`
          ).join("")}
        </div>
      </div>

      <div class="setting-row">
        <span class="setting-row__icon" style="--c:var(--violet);background:var(--violet-soft)">${icon("target")}</span>
        <div class="setting-row__main">
          <b>${tr("وضع التركيز افتراضياً", "Focus mode by default")}</b>
          <small>${tr("إخفاء التنقل أثناء التمارين والبطاقات.", "Hide navigation during practice and cards.")}</small>
        </div>
        <button class="switch" type="button" role="switch" data-switch="focusMode" aria-checked="${prefs.get("focusMode")}" aria-label="${tr("وضع التركيز افتراضياً", "Focus mode by default")}"></button>
      </div>
    </section>

    <section class="set-card card" aria-labelledby="set-access">
      <h2 class="set-title" id="set-access">${icon("sparkles")} ${tr("الراحة والحركة", "Comfort & motion")}</h2>

      <div class="setting-row">
        <span class="setting-row__icon" style="--c:var(--primary);background:var(--primary-soft)">${icon("bolt")}</span>
        <div class="setting-row__main">
          <b>${tr("تقليل الحركة", "Reduce motion")}</b>
          <small>${tr("أوقف أنيميشن الواجهة والرسوم التوضيحية.", "Turn off interface animation and visual explainers.")}</small>
        </div>
        <button class="switch" type="button" role="switch" data-switch="motion" aria-checked="${prefs.get("motion") === "reduced"}" aria-label="${tr("تقليل الحركة", "Reduce motion")}"></button>
      </div>

      <div class="setting-row">
        <span class="setting-row__icon" style="--c:var(--accent-strong);background:var(--accent-soft)">${icon("headphones")}</span>
        <div class="setting-row__main">
          <b>${tr("الاهتزاز الخفيف", "Light haptics")}</b>
          <small>${tr("لمسة اهتزاز صغيرة عند الإجابة والتقييم.", "A tiny vibration when you answer or grade.")}</small>
        </div>
        <button class="switch" type="button" role="switch" data-switch="haptics" aria-checked="${prefs.get("haptics")}" aria-label="${tr("الاهتزاز الخفيف", "Light haptics")}"></button>
      </div>

      <div class="setting-row">
        <span class="setting-row__icon" style="--c:var(--primary);background:var(--primary-soft)">${icon("clock")}</span>
        <div class="setting-row__main">
          <b>${tr("تذكير المراجعة اليومية", "Daily review reminder")}</b>
          <small>${tr("تنبيه مرة واحدة يومياً عند فتح التطبيق إن وُجدت بطاقات مستحقة.", "One gentle ping a day when you open the app, if cards are due.")}</small>
        </div>
        <button class="switch" type="button" role="switch" data-switch="dailyRemind" aria-checked="${prefs.get("dailyRemind") === true}" aria-label="${tr("تذكير المراجعة اليومية", "Daily review reminder")}"></button>
      </div>
    </section>

    <section class="set-card card" aria-labelledby="set-account">
      <h2 class="set-title" id="set-account">${icon("user")} ${tr("اسمك", "Your name")}</h2>
      <p class="set-note">${tr("يظهر على ملفك الشخصي فقط، ولا يُرسل لأي مكان.", "Shown on your profile only, never sent anywhere.")}</p>
      <form class="set-name" id="set-name-form">
        <input class="input" id="set-name" type="text" maxlength="40" autocomplete="nickname"
               value="${esc(name)}" placeholder="${tr("اكتب اسمك…", "Type your name…")}" aria-label="${tr("اسمك", "Your name")}" />
        <button class="btn btn--sm" type="submit">${icon("check")} ${tr("حفظ", "Save")}</button>
      </form>
    </section>

    <section class="set-card card" aria-labelledby="set-data">
      <h2 class="set-title" id="set-data">${icon("lock")} ${tr("بياناتك", "Your data")}</h2>
      <div class="set-action" data-action="export">
        <span class="set-action__ico" style="--c:var(--success);background:var(--success-soft)">${icon("download")}</span>
        <span class="set-action__body">
          <b>${tr("تصدير نسخة احتياطية", "Export a backup")}</b>
          <small>${tr("ملف JSON فيه تقدّمك، ملاحظاتك، وبطاقاتك.", "A JSON file with your progress, notes and cards.")}</small>
        </span>
        ${icon("chevronRight")}
      </div>
      <div class="set-action" data-action="import">
        <span class="set-action__ico" style="--c:var(--info);background:var(--info-soft)">${icon("upload")}</span>
        <span class="set-action__body">
          <b>${tr("استيراد نسخة", "Import a backup")}</b>
          <small>${tr("دمج آمن مع بياناتك الحالية.", "Safe merge with your current data.")}</small>
        </span>
        ${icon("chevronRight")}
        <input type="file" id="set-import" accept="application/json,.json" hidden />
      </div>
      <div class="set-action set-action--danger" data-action="reset">
        <span class="set-action__ico" style="--c:var(--danger);background:var(--danger-soft)">${icon("trash")}</span>
        <span class="set-action__body">
          <b>${tr("إعادة ضبط التقدّم", "Reset progress")}</b>
          <small>${tr("حذف الوحدات المقروءة، XP، السلسلة، الملاحظات والبطاقات.", "Delete read units, XP, streak, notes and cards.")}</small>
        </span>
        ${icon("chevronRight")}
      </div>
    </section>

    <section class="set-card card" aria-labelledby="set-app">
      <h2 class="set-title" id="set-app">${icon("info")} ${tr("التطبيق", "The app")}</h2>
      <div class="set-action" data-action="install">
        <span class="set-action__ico" style="--c:var(--primary);background:var(--primary-soft)">${icon("download")}</span>
        <span class="set-action__body">
          <b>${tr("ثبّت Lingua", "Install Lingua")}</b>
          <small>${tr("تطبيق على الشاشة الرئيسية يعمل دون إنترنت.", "A home-screen app that works offline.")}</small>
        </span>
        ${icon("chevronRight")}
      </div>

      <div class="setting-row">
        <span class="setting-row__icon" style="--c:var(--success);background:var(--success-soft)">${icon("check")}</span>
        <div class="setting-row__main">
          <b>${tr("جاهز دون إنترنت", "Ready offline")}</b>
          <small id="set-offline-line">${tr("جارٍ التحقق…", "Checking…")}</small>
        </div>
        <span class="chip chip--success" id="set-offline-chip"><span class="badge-dot"></span>PWA</span>
      </div>

      <div class="setting-row">
        <span class="setting-row__icon" style="--c:var(--violet);background:var(--violet-soft)">${icon("chart")}</span>
        <div class="setting-row__main">
          <b>${tr("مساحة التخزين", "Storage used")}</b>
          <small id="set-storage-line">${tr("جارٍ الحساب…", "Calculating…")}</small>
        </div>
        <span class="chip" id="set-db-kind">…</span>
      </div>

      <div class="setting-row">
        <span class="setting-row__icon" style="--c:var(--accent-strong);background:var(--accent-soft)">${icon("sparkles")}</span>
        <div class="setting-row__main">
          <b>Lingua ${tr("الإصدار", "version")} ${APP_VERSION}</b>
          <small>${tr("مبني بـ HTML وCSS وJavaScript — بلا خطوة بناء.", "Built with HTML, CSS and JavaScript — no build step.")}</small>
        </div>
        <span class="chip chip--accent">${icon("star")} ${tr("أصلي", "Original")}</span>
      </div>
    </section>

    <p class="set-foot">${tr("صنع بعناية للمتعلّمين العرب · يعمل دون إنترنت", "Crafted for Arabic-speaking learners · Works offline")}</p>
  `;

  bind(el);
  afterPaint(el);

  return el;
}

function themeButton(mode, current, iconName, label) {
  return `<button class="theme-opt ${mode === current ? "is-on" : ""}" data-theme-opt="${mode}" type="button" aria-pressed="${mode === current}">
    <span class="theme-opt__swatch theme-opt__swatch--${mode}">${icon(iconName)}</span>
    <b>${label}</b>
  </button>`;
}

/* ------------------------------ الأحداث ------------------------------ */

function bind(el) {
  /* المظهر */
  el.querySelectorAll("[data-theme-opt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const mode = btn.dataset.themeOpt;
      prefs.patch({ theme: mode });
      applyTheme(mode);
      el.querySelectorAll("[data-theme-opt]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      haptic(5);
    });
  });

  /* اللغة */
  el.querySelectorAll("[data-lang-opt]").forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.dataset.langOpt === getLang()) return;
      applyLang(btn.dataset.langOpt);
    });
  });

  /* سرعة النطق */
  const rateInput = el.querySelector("#set-rate");
  const rateVal = el.querySelector("#set-rate-val");
  rateInput?.addEventListener("input", () => {
    const rate = Number(rateInput.value);
    rateVal.textContent = `${rate.toFixed(2)}×`;
    prefs.patch({ speakRate: rate }, { silent: true });
  });
  rateInput?.addEventListener("change", () => prefs.patch({ speakRate: Number(rateInput.value) }));

  el.querySelector("#set-rate-test")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    btn.classList.add("is-speaking");
    speak("Practice makes perfect. Read a little every day.", {
      rate: Number(prefs.get("speakRate")) || 1,
      onEnd: () => btn.classList.remove("is-speaking"),
    });
    setTimeout(() => btn.classList.remove("is-speaking"), 6000);
  });

  /* هدف اليوم */
  el.querySelectorAll("[data-goal]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const goal = Number(btn.dataset.goal);
      prefs.patch({ dailyGoal: goal });
      el.querySelectorAll("[data-goal]").forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-on", on);
        b.setAttribute("aria-pressed", String(on));
      });
      haptic(5);
      toast(tr(`هدف اليوم: ${goal} دقيقة`, `Daily goal: ${goal} min`), "ok", 1800);
    });
  });

  /* المفاتيح */
  el.querySelectorAll("[data-switch]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.switch;
      let next;
      if (key === "motion") next = prefs.get("motion") !== "reduced";
      else next = !prefs.get(key);
      prefs.patch({ [key]: key === "motion" ? (next ? "reduced" : "full") : next });
      btn.setAttribute("aria-checked", String(next));
      if (key === "haptics" && next) haptic(20);
      if (key === "dailyRemind" && next) {
        try {
          Notification.requestPermission().catch(() => {});
        } catch {}
        toast(tr("سنذكّرك بالمراجعة عند فتح التطبيق", "We'll remind you when you open the app"), "info", 2200);
      }
      if (key === "autoNarrate") {
        if (next) speak("The sun rises in the east.", { rate: Number(prefs.get("speakRate")) || 1 });
        toast(next ? tr("تم تشغيل النطق التلقائي", "Auto narration on") : tr("تم إيقاف النطق التلقائي", "Auto narration off"), "info", 1800);
      }
      if (key === "motion") {
        toast(next ? tr("تم تقليل الحركة", "Motion reduced") : tr("الحركة مفعّلة", "Motion enabled"), "info", 1800);
      }
    });
  });

  /* الاسم */
  el.querySelector("#set-name-form")?.addEventListener("submit", (e) => {
    e.preventDefault();
    const input = el.querySelector("#set-name");
    const name = input.value.trim().slice(0, 40);
    prefs.patch({ name });
    toast(name ? tr("تم حفظ اسمك", "Name saved") : tr("تمت إزالة الاسم", "Name cleared"), "ok", 1800);
  });

  /* الإجراءات */
  el.querySelectorAll("[data-action]").forEach((row) => {
    row.addEventListener("click", () => {
      const action = row.dataset.action;
      if (action === "export") exportData();
      if (action === "import") el.querySelector("#set-import")?.click();
      if (action === "reset") resetData(el);
      if (action === "install") installApp(el);
    });
    row.setAttribute("role", "button");
    row.setAttribute("tabindex", "0");
    row.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        row.click();
      }
    });
  });

  el.querySelector("#set-import")?.addEventListener("change", (e) => importData(el, e.target));
}

/* ------------------------------ بيانات التطبيق ------------------------------ */

async function afterPaint(el) {
  const offlineLine = el.querySelector("#set-offline-line");
  const offlineChip = el.querySelector("#set-offline-chip");

  const paintNet = (online) => {
    if (!offlineLine) return;
    const controlled = Boolean(navigator.serviceWorker?.controller);
    offlineLine.textContent = online
      ? controlled
        ? tr("متصل — النسخة المحلية محدّثة", "Online — local copy is up to date")
        : tr("متصل — سيعمل دون إنترنت بعد أول زيارة", "Online — works offline after the first visit")
      : tr("غير متصل — التطبيق يعمل من الذاكرة", "Offline — running from memory");
    if (offlineChip) {
      offlineChip.className = online ? "chip chip--success" : "chip chip--accent";
    }
  };
  paintNet(navigator.onLine);
  window.addEventListener("online", () => paintNet(true), { once: false });
  window.addEventListener("offline", () => paintNet(false), { once: false });

  db.ready().then(() => {
    const kind = el.querySelector("#set-db-kind");
    if (kind) kind.textContent = db.kind === "dexie" ? "IndexedDB" : "localStorage";
  });

  const storageLine = el.querySelector("#set-storage-line");
  if (storageLine) {
    if (navigator.storage?.estimate) {
      try {
        const { usage, quota } = await navigator.storage.estimate();
        const mb = (bytes) => `${(bytes / 1048576).toFixed(1)} MB`;
        storageLine.textContent = `${mb(usage || 0)} ${tr("من", "of")} ${mb(quota || 0)}`;
      } catch {
        storageLine.textContent = tr("تقدير غير متاح", "Estimate unavailable");
      }
    } else {
      storageLine.textContent = tr("تقدير غير متاح", "Estimate unavailable");
    }
  }
}

/* ------------------------------ تصدير / استيراد ------------------------------ */

async function exportData() {
  try {
    const doc = await db.exportAll();
    doc.prefs = prefs.all();
    doc.manifest = { app: "lingua", version: APP_VERSION, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(doc, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lingua-backup-${todayKey()}.json`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1200);
    toast(tr("تم تصدير نسختك الاحتياطية", "Backup exported"), "ok");
  } catch (err) {
    console.error("[settings] export failed", err);
    toast(tr("تعذّر التصدير. حاول مجدداً.", "Export failed. Try again."), "err");
  }
}

async function importData(el, input) {
  const file = input?.files?.[0];
  input.value = "";
  if (!file) return;

  let doc = null;
  try {
    doc = JSON.parse(await file.text());
  } catch {
    toast(tr("ملف غير صالح — تأكد أنه JSON.", "Invalid file — make sure it's JSON."), "err");
    return;
  }
  if (!doc || doc.app !== "lingua" || !Array.isArray(doc.progress ?? [])) {
    toast(tr("هذا ليس ملف نسخة احتياطية من Lingua.", "This isn't a Lingua backup file."), "err");
    return;
  }

  const ok = await confirmSheet({
    title: tr("استيراد هذه النسخة؟", "Import this backup?"),
    body: tr(
      "ستُدمج البيانات مع تقدّمك الحالي، ولن يُحذف شيء.",
      "Data will merge with your current progress; nothing will be deleted."
    ),
    ok: tr("استيراد", "Import"),
    cancel: tr("إلغاء", "Cancel"),
  });
  if (!ok) return;

  try {
    const counts = await db.importAll(doc);
    if (doc.prefs && typeof doc.prefs === "object") {
      const keep = {};
      const keys = [
        "lang",
        "theme",
        "motion",
        "haptics",
        "speakRate",
        "autoNarrate",
        "dailyGoal",
        "xp",
        "badges",
        "name",
        "focusMode",
        "streak",
        "level",
        "lastUnit",
      ];
      for (const key of keys) if (key in doc.prefs) keep[key] = doc.prefs[key];
      prefs.patch(keep);
      if (keep.lang) applyLang(keep.lang);
      if (keep.theme) applyTheme(keep.theme);
    }
    toast(
      tr(
        `تم الاستيراد: ${counts.progress} وحدة، ${counts.notes} ملاحظة، ${counts.cards} بطاقة`,
        `Imported: ${counts.progress} units, ${counts.notes} notes, ${counts.cards} cards`
      ),
      "ok",
      4200
    );
    navigate("/home");
  } catch (err) {
    console.error("[settings] import failed", err);
    toast(tr("تعذّر الاستيراد. تحقق من الملف.", "Import failed. Check the file."), "err");
  }
}

async function resetData(el) {
  const ok = await confirmSheet({
    title: tr("إعادة ضبط كل شيء؟", "Reset everything?"),
    body: tr(
      "سيُحذف التقدّم، XP، السلسلة، الملاحظات، والبطاقات. لا يمكن التراجع.",
      "Progress, XP, streak, notes and cards will be deleted. This cannot be undone."
    ),
    ok: tr("حذف الكل", "Delete all"),
    cancel: tr("احتفظ ببياناتي", "Keep my data"),
    danger: true,
  });
  if (!ok) return;

  try {
    await db.clearAll();
    prefs.patch({
      xp: 0,
      badges: [],
      level: null,
      placementScore: null,
      placementAt: null,
      lastUnit: null,
      streak: { count: 0, best: 0, last: null },
    });
    toast(tr("تمت إعادة ضبط التقدّم", "Progress reset"), "ok");
    navigate("/home");
  } catch (err) {
    console.error("[settings] reset failed", err);
    toast(tr("تعذّرت إعادة الضبط.", "Reset failed."), "err");
  }
}

/* ------------------------------ التثبيت ------------------------------ */

async function installApp() {
  const prompt = window.__lingua?.boot?.installPrompt;
  if (prompt) {
    try {
      prompt.prompt();
      const { outcome } = await prompt.userChoice;
      if (outcome === "accepted") {
        window.__lingua.boot.installPrompt = null;
        toast(tr("تم تثبيت التطبيق", "App installed"), "ok");
        return;
      }
    } catch {}
  }
  openSheet({
    title: tr("ثبّت Lingua على جهازك", "Install Lingua on your device"),
    body:
      getLang() === "ar"
        ? "من قائمة المتصفح اختر «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية» — ثم سيعمل التطبيق دون إنترنت."
        : "Use your browser menu → “Install app” or “Add to Home screen” — then it works fully offline.",
    actions: [{ label: tr("تم", "Done"), value: true, variant: "primary" }],
  });
}
