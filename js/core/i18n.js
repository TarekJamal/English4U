/* ==========================================================================
   Lingua — i18n
   قاموس النصوص (عربي/إنجليزي) + تبديل الاتجاه + دوال مساعدة
   ========================================================================== */

import { prefs } from "./store.js";

export const dict = {
  ar: {
    "app.name": "Lingua",
    "app.tagline": "قواعد الإنجليزية، بالصورة",
    "nav.home": "الرئيسية",
    "nav.units": "الوحدات",
    "nav.cards": "البطاقات",
    "nav.stats": "الإحصائيات",
    "nav.profile": "حسابي",
    "nav.settings": "الإعدادات",
    "action.continue": "متابعة",
    "action.start": "ابدأ الآن",
    "action.next": "التالي",
    "action.back": "رجوع",
    "action.skip": "تخطّي",
    "action.done": "تم",
    "action.cancel": "إلغاء",
    "action.close": "إغلاق",
    "action.retry": "إعادة المحاولة",
    "action.save": "حفظ",
    "action.delete": "حذف",
    "action.install": "تثبيت",
    "action.later": "لاحقاً",
    "action.replay": "إعادة",
    "action.listen": "استمع",
    "ob.skip": "تخطّي",
    "ob.1.title": "افهم القاعدة قبل أن تحفظها",
    "ob.1.body": "كل قاعدة مشروحة بالعربية والإنجليزية، مع أنيميشن قصير يوضّح الفكرة في ثوانٍ.",
    "ob.2.title": "تدرّب ذكياً، ولا تنسَ",
    "ob.2.body": "تمارين قصيرة، وبطاقات مراجعة بمواعيد ذكية تذكّرك بالكلمة في اللحظة المناسبة.",
    "ob.3.title": "جاهز؟ اختر لغتك",
    "ob.3.body": "يمكنك تغيير اللغة والوضع الليلي في أي وقت من الإعدادات.",
    "lang.pick": "لغة التطبيق",
    "lang.ar": "العربية",
    "lang.en": "English",
    "lang.ar.sub": "واجهة من اليمين لليسار",
    "lang.en.sub": "Left-to-right interface",
    "onboard.start": "هيا نبدأ",
    "home.greeting.morning": "صباح الخير",
    "home.greeting.afternoon": "نهارك سعيد",
    "home.greeting.evening": "مساء الخير",
    "home.greeting.sub": "خطوة صغيرة اليوم، فرق كبير بعد شهر.",
    "home.streak": "سلسلتك",
    "home.day": "يوم",
    "home.goal": "هدف اليوم",
    "home.continue.title": "أكمل من حيث توقفت",
    "home.start.title": "ابدأ أول وحدة",
    "home.quick": "وصول سريع",
    "home.status": "حالة التطبيق",
    "home.status.online": "متصل — كل شيء محدّث",
    "home.status.offline": "غير متصل — التطبيق يعمل من الذاكرة",
    "home.status.cache": "جاهز للعمل دون إنترنت",
    "units.title": "الوحدات",
    "units.sub": "12 وحدة أساسية، مرتّبة بعناية من السهل إلى المركّب.",
    "units.all": "الكل",
    "units.view.grid": "شبكة",
    "units.view.list": "قائمة",
    "units.soon": "قريباً",
    "units.overall": "إجمالي التقدّم",
    "units.filter": "تصفية حسب القسم",
    "units.of": "{done} من {total} وحدة",
    "units.count": "{n} وحدات",
    "units.count.one": "وحدة واحدة",
    "units.more.sections": "{n} أقسام قريباً",
    "units.min": "{n} دقائق",
    "units.ex": "{n} تمارين",
    "units.done": "{n} مكتملة",
    "units.mastered": "{n} متقنة",
    "units.status.new": "لم تبدأ",
    "units.status.read": "تمت القراءة",
    "units.status.practiced": "تم التدريب",
    "units.status.mastered": "متقنة",
    "units.start": "ابدأ",
    "units.continue": "أكمل",
    "units.review": "راجع",
    "units.empty.section": "لا توجد وحدات في هذا القسم بعد.",
    "units.loadfail": "تعذّر تحميل المحتوى",
    "units.loadfail.sub": "تأكد من الاتصال في أول زيارة، ثم سيعمل التطبيق دون إنترنت.",
    "home.next": "وحدتك التالية",
    "home.overall": "إجمالي التقدّم",
    "home.completed": "وحدات مكتملة",
    "home.goal.today": "هدف اليوم",
    "home.goal.mins": "{done} / {goal} دقيقة",
    "home.goal.done": "أكملت هدف اليوم — أحسنت! 🎉",
    "home.goal.hint": "اقرأ وحدة واحدة اليوم لتقترب من هدفك.",
    "home.sections": "تقدّم الأقسام",
    "home.browse": "كل الوحدات",
    "unit.back": "كل الوحدات",
    "unit.read": "القراءة",
    "unit.animation": "الرسم التوضيحي",
    "unit.animation.live": "مشهد تفاعلي",
    "unit.watchScene": "شاهد المشهد التفاعلي",
    "unit.watchScene.sub": "تجربة تفاعلية سريعة",
    "unit.animation.note": "رسم متحرك يشرح الفكرة كلمة بكلمة — يُفتح في المرحلة القادمة.",
    "unit.soon": "قريباً",
    "unit.exercises.count": "{n} تمارين جاهزة",
    "unit.markread": "أكملت القراءة",
    "unit.markread.done": "تمت القراءة",
    "unit.markread.sub": "أضف +10 XP واحفظ تقدّمك",
    "unit.markread.subdone": "يمكنك دائماً العودة للمراجعة",
    "unit.practice": "ابدأ التمارين",
    "unit.notes.hint": "ملاحظاتك تُحفظ تلقائياً على جهازك فقط.",
    "unit.notes.ph": "اكتب ملاحظتك هنا…",
    "unit.notes.saved": "محفوظ",
    "unit.notes.saving": "جارٍ الحفظ…",
    "unit.prev": "السابق",
    "unit.next": "التالي",
    "unit.notfound": "لم نجد هذه الوحدة.",
    "toast.unit.read": "أحسنت! +10 XP",
    "toast.unit.already": "هذه الوحدة مقروءة بالفعل",
    "unit.explanation": "الشرح",
    "unit.examples": "أمثلة",
    "unit.practice": "تدريب",
    "unit.notes": "ملاحظاتي",
    "unit.keypoints": "نقاط سريعة",
    "soon.title": "هذه الشاشة قيد التجهيز",
    "soon.body": "نعمل عليها الآن. عد قريباً!",
    "theme.light": "نهاري",
    "theme.dark": "ليلي",
    "theme.auto": "تلقائي",
    "toast.offline": "أنت غير متصل — التطبيق يعمل محلياً",
    "toast.online": "تم استعادة الاتصال",
    "toast.installed": "تم تثبيت التطبيق بنجاح",
    "toast.copied": "تم النسخ",
    "toast.reset": "تمت إعادة ضبط التقدّم",
    "err.generic": "حدث خطأ غير متوقع. جرّب إعادة التحميل.",
    "install.title": "ثبّت Lingua على جهازك",
    "install.body": "وصول أسرع، وبدون متصفح.",
    "search.placeholder": "ابحث في القواعد، الأمثلة، الملاحظات…",
    "settings.title": "الإعدادات",
    "settings.appearance": "المظهر",
    "settings.language": "اللغة",
    "settings.speed": "سرعة النطق",
    "settings.motion": "تقليل الحركة",
    "settings.motion.sub": "أوقف أنيميشن الواجهة للراحة البصرية",
    "settings.data": "البيانات",
    "settings.reset": "إعادة ضبط التقدّم",
    "settings.reset.sub": "حذف كل التقدّم والملاحظات والبطاقات",
    "settings.about": "عن التطبيق",
    "settings.version": "الإصدار",
    "settings.offline.ready": "جاهز دون إنترنت",
    "confirm.reset.title": "إعادة ضبط كل شيء؟",
    "confirm.reset.body": "سيتم حذف التقدّم، XP، السلسلة، الملاحظات والبطاقات. لا يمكن التراجع.",
    "search.title": "البحث",
    "search.empty": "لا نتائج بعد. جرّب كلمة أخرى.",
  },
  en: {
    "app.name": "Lingua",
    "app.tagline": "Grammar, made visual",
    "nav.home": "Home",
    "nav.units": "Units",
    "nav.cards": "Cards",
    "nav.stats": "Stats",
    "nav.profile": "Me",
    "nav.settings": "Settings",
    "action.continue": "Continue",
    "action.start": "Get started",
    "action.next": "Next",
    "action.back": "Back",
    "action.skip": "Skip",
    "action.done": "Done",
    "action.cancel": "Cancel",
    "action.close": "Close",
    "action.retry": "Retry",
    "action.save": "Save",
    "action.delete": "Delete",
    "action.install": "Install",
    "action.later": "Later",
    "action.replay": "Replay",
    "action.listen": "Listen",
    "ob.skip": "Skip",
    "ob.1.title": "Understand the rule before memorising it",
    "ob.1.body": "Every rule is explained in both Arabic and English, with a short animation that shows the idea in seconds.",
    "ob.2.title": "Practise smart, remember longer",
    "ob.2.body": "Short exercises and spaced-repetition flashcards bring each word back at the perfect moment.",
    "ob.3.title": "Ready? Pick your language",
    "ob.3.body": "You can change the language and dark mode anytime in settings.",
    "lang.pick": "App language",
    "lang.ar": "العربية",
    "lang.en": "English",
    "lang.ar.sub": "واجهة من اليمين لليسار",
    "lang.en.sub": "Left-to-right interface",
    "onboard.start": "Let's go",
    "home.greeting.morning": "Good morning",
    "home.greeting.afternoon": "Good afternoon",
    "home.greeting.evening": "Good evening",
    "home.greeting.sub": "A small step today is a big difference in a month.",
    "home.streak": "Your streak",
    "home.day": "days",
    "home.goal": "Today's goal",
    "home.continue.title": "Pick up where you left off",
    "home.start.title": "Start your first unit",
    "home.quick": "Quick access",
    "home.status": "App status",
    "home.status.online": "Online — everything is up to date",
    "home.status.offline": "Offline — running from cache",
    "home.status.cache": "Ready to work without internet",
    "units.title": "Units",
    "units.sub": "12 core units, ordered carefully from simple to complex.",
    "units.all": "All",
    "units.view.grid": "Grid",
    "units.view.list": "List",
    "units.soon": "Soon",
    "units.overall": "Overall progress",
    "units.filter": "Filter by section",
    "units.of": "{done} of {total} units",
    "units.count": "{n} units",
    "units.count.one": "1 unit",
    "units.more.sections": "{n} more sections soon",
    "units.min": "{n} min",
    "units.ex": "{n} exercises",
    "units.done": "{n} completed",
    "units.mastered": "{n} mastered",
    "units.status.new": "Not started",
    "units.status.read": "Read",
    "units.status.practiced": "Practised",
    "units.status.mastered": "Mastered",
    "units.start": "Start",
    "units.continue": "Continue",
    "units.review": "Review",
    "units.empty.section": "No units in this section yet.",
    "units.loadfail": "Could not load the content",
    "units.loadfail.sub": "Connect once on your first visit, then the app works fully offline.",
    "home.next": "Your next unit",
    "home.overall": "Overall progress",
    "home.completed": "Units completed",
    "home.goal.today": "Today's goal",
    "home.goal.mins": "{done} / {goal} min",
    "home.goal.done": "Goal complete — well done! 🎉",
    "home.goal.hint": "Read one unit today to move closer to your goal.",
    "home.sections": "Section progress",
    "home.browse": "All units",
    "unit.back": "All units",
    "unit.read": "Reading",
    "unit.animation": "Visual explainer",
    "unit.animation.live": "Interactive scene",
    "unit.watchScene": "Watch the interactive scene",
    "unit.watchScene.sub": "A quick interactive experience",
    "unit.animation.note": "A short animation that explains the idea word by word — arriving in the next phase.",
    "unit.soon": "Soon",
    "unit.exercises.count": "{n} exercises ready",
    "unit.markread": "Mark as read",
    "unit.markread.done": "Read",
    "unit.markread.sub": "Add +10 XP and save your progress",
    "unit.markread.subdone": "You can always come back to review",
    "unit.practice": "Start exercises",
    "unit.notes.hint": "Your notes save automatically on this device only.",
    "unit.notes.ph": "Write your note here…",
    "unit.notes.saved": "Saved",
    "unit.notes.saving": "Saving…",
    "unit.prev": "Previous",
    "unit.next": "Next",
    "unit.notfound": "We couldn't find that unit.",
    "toast.unit.read": "Nice! +10 XP",
    "toast.unit.already": "This unit is already read",
    "unit.explanation": "Explanation",
    "unit.examples": "Examples",
    "unit.practice": "Practice",
    "unit.notes": "My notes",
    "unit.keypoints": "Key points",
    "soon.title": "This screen is being prepared",
    "soon.body": "We're working on it. Check back soon!",
    "theme.light": "Light",
    "theme.dark": "Dark",
    "theme.auto": "Auto",
    "toast.offline": "You're offline — the app keeps working",
    "toast.online": "Connection restored",
    "toast.installed": "App installed successfully",
    "toast.copied": "Copied",
    "toast.reset": "Progress reset",
    "err.generic": "Something went wrong. Try reloading.",
    "install.title": "Install Lingua on your device",
    "install.body": "Faster access, no browser chrome.",
    "search.placeholder": "Search rules, examples, notes…",
    "settings.title": "Settings",
    "settings.appearance": "Appearance",
    "settings.language": "Language",
    "settings.speed": "Speech speed",
    "settings.motion": "Reduce motion",
    "settings.motion.sub": "Disable interface animation for visual comfort",
    "settings.data": "Data",
    "settings.reset": "Reset progress",
    "settings.reset.sub": "Delete all progress, notes and cards",
    "settings.about": "About",
    "settings.version": "Version",
    "settings.offline.ready": "Ready offline",
    "confirm.reset.title": "Reset everything?",
    "confirm.reset.body": "Progress, XP, streak, notes and cards will be deleted. This cannot be undone.",
    "search.title": "Search",
    "search.empty": "No results yet. Try another word.",
  },
};

let lang = prefs.get("lang") || "ar";

export const getLang = () => lang;
export const getDir = () => (lang === "ar" ? "rtl" : "ltr");
export const isRTL = () => lang === "ar";
/** الاتجاه كعامل عددي: +1 للعربي، -1 للإنجليزي — يُستخدم في الأنيميشن */
export const dirSign = () => (lang === "ar" ? 1 : -1);

/** ترجمة مفتاح، مع استبدال متغيّرات {x} */
export function t(key, vars) {
  let s = (dict[lang] && dict[lang][key]) ?? (dict.en && dict.en[key]) ?? key;
  if (vars) {
    for (const k in vars) s = s.replaceAll(`{${k}}`, vars[k]);
  }
  return s;
}

/** اختيار نص عربي/إنجليزي من محتوى مزدوج */
export function pick(obj, field) {
  return obj?.[`${field}_${lang}`] ?? obj?.[`${field}_ar`] ?? "";
}

/** تطبيق اللغة على مستند الصفحة */
export function applyLang(next, { persist = true } = {}) {
  if (next !== "ar" && next !== "en") next = "ar";
  lang = next;
  const html = document.documentElement;
  html.lang = lang;
  html.dir = getDir();
  if (persist) prefs.patch({ lang });

  // ترجمة كل العناصر المعلّمة بـ data-i18n
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => {
    el.setAttribute("placeholder", t(el.getAttribute("data-i18n-ph")));
  });
  document.querySelectorAll("[data-i18n-aria]").forEach((el) => {
    el.setAttribute("aria-label", t(el.getAttribute("data-i18n-aria")));
  });

  // إعادة رسم الشاشة الحالية لو كانت تعتمد على اللغة
  document.dispatchEvent(new CustomEvent("lingua:lang", { detail: { lang } }));
}

/** تنسيق أرقام حسب اللغة */
export function num(n) {
  try {
    return new Intl.NumberFormat(lang === "ar" ? "ar-EG" : "en-US").format(n);
  } catch {
    return String(n);
  }
}

/**
 * نص ثنائي مباشر للشاشات الجديدة.
 * tr("عربي", "English") — يختار حسب اللغة الحالية.
 */
export function tr(ar, en) {
  return lang === "ar" ? ar : en;
}

/**
 * فصل بادئة عربية (حتى النقطتين) عن جملة إنجليزية، لعرضها في سطرين
 * بدل خلط اتجاهين داخل سطر واحد.
 * returns { label, body } أو null إن لم يكن النص مختلطاً.
 */
export function bilingualParts(text) {
  const value = String(text || "");
  const m = value.match(/^([^:]{1,80}):\s*(.+)$/);
  if (!m) return null;
  const hasAr = /[\u0600-\u06FF]/.test(m[1]);
  const hasEn = /[A-Za-z]/.test(m[2]);
  return hasAr && hasEn ? { label: m[1].trim(), body: m[2].trim() } : null;
}

/** اسم اليوم/الشهر المختصر حسب اللغة */
export function weekdayShort(date, width = "short") {
  try {
    return new Intl.DateTimeFormat(lang === "ar" ? "ar-EG" : "en-US", { weekday: width }).format(date);
  } catch {
    return "";
  }
}
