/* ==========================================================================
   Lingua — Preferences Store
   تفضيلات خفيفة في localStorage + نظام اشتراك بسيط (pub/sub)
   ========================================================================== */

const KEY = "lingua.prefs.v1";

/** القيم الافتراضية لكل تفضيل */
const DEFAULTS = {
  lang: "ar",
  theme: "auto", // auto | light | dark
  onboarded: false,
  level: null, // نتيجة اختبار تحديد المستوى
  motion: "full", // full | reduced
  haptics: true,
  speakRate: 1,
  autoNarrate: true, // نطق جملة المشهد تلقائياً عند التشغيل
  dailyGoal: 20, // دقائق
  view: "grid", // طريقة عرض الوحدات
  xp: 0,
  badges: [],
  name: "",
  focusMode: false,
  dailyRemind: false, // تذكير يومي بالمراجعة المستحقة
  streak: { count: 0, best: 0, last: null },
  lastUnit: null,
  installed: false,
};

/** قراءة آمنة من localStorage */
function read() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return { ...DEFAULTS };
    const parsed = JSON.parse(raw);
    return { ...DEFAULTS, ...parsed, streak: { ...DEFAULTS.streak, ...(parsed.streak || {}) } };
  } catch {
    return { ...DEFAULTS };
  }
}

let state = read();
const subs = new Set();

function persist() {
  try {
    localStorage.setItem(KEY, JSON.stringify(state));
  } catch {
    /* التخزين ممتلئ أو محجوب — نتجاهل بهدوء */
  }
}

function emit(changed) {
  subs.forEach((fn) => {
    try {
      fn(state, changed);
    } catch (e) {
      console.warn("[prefs] listener error", e);
    }
  });
  document.dispatchEvent(new CustomEvent("lingua:prefs", { detail: { state, changed } }));
}

export const prefs = {
  get(key) {
    return state[key];
  },
  all() {
    return { ...state };
  },
  /** تحديث مجموعة قيم دفعة واحدة */
  patch(patchObj, { silent = false } = {}) {
    const changed = Object.keys(patchObj);
    state = { ...state, ...patchObj };
    persist();
    if (!silent) emit(changed);
    return state;
  },
  /** الاشتراك بأي تغيير — يرجع دالة إلغاء */
  subscribe(fn) {
    subs.add(fn);
    return () => subs.delete(fn);
  },
  reset() {
    state = { ...DEFAULTS };
    persist();
    emit(["*"]);
  },
  DEFAULTS,
};

/* ------------------------------ XP والمستويات ------------------------------ */

/** منح نقاط XP وإرجاع المستوى الجديد */
export function addXp(amount) {
  const xp = Math.max(0, (state.xp || 0) + amount);
  prefs.patch({ xp });
  return xp;
}

/** منحنى المستويات: كل مستوى يحتاج 120 × رقم المستوى */
export function levelInfo(xp = state.xp) {
  let level = 1;
  let need = 120;
  let rest = xp;
  while (rest >= need) {
    rest -= need;
    level++;
    need = 120 * level;
  }
  return { level, xpInto: rest, need, pct: Math.round((rest / need) * 100) };
}

/* ------------------------------ السلسلة اليومية ------------------------------ */

/** يرجع تاريخ اليوم بصيغة YYYY-MM-DD */
export function todayKey(d = new Date()) {
  const s = new Date(d.getFullYear(), d.getMonth(), d.getDate());
  return `${s.getFullYear()}-${String(s.getMonth() + 1).padStart(2, "0")}-${String(s.getDate()).padStart(2, "0")}`;
}

function daysBetween(a, b) {
  const [ay, am, ad] = a.split("-").map(Number);
  const [by, bm, bd] = b.split("-").map(Number);
  const t1 = Date.UTC(ay, am - 1, ad);
  const t2 = Date.UTC(by, bm - 1, bd);
  return Math.round((t2 - t1) / 86400000);
}

/**
 * تسجيل نشاط اليوم وتحديث السلسلة.
 * منطق: نفس اليوم = لا تغيير، اليوم التالي = +1، غير ذلك = البداية من 1.
 */
export function touchStreak() {
  const today = todayKey();
  const s = { ...state.streak };
  if (s.last === today) return s;

  if (s.last && daysBetween(s.last, today) === 1) s.count += 1;
  else s.count = 1;

  s.last = today;
  s.best = Math.max(s.best || 0, s.count);
  prefs.patch({ streak: s });
  return s;
}

/** هل السلسلة مازالت "حية" (نشاط أمس أو اليوم)؟ */
export function streakAlive() {
  const s = state.streak;
  if (!s.last) return false;
  const d = daysBetween(s.last, todayKey());
  return d === 0 || d === 1;
}
