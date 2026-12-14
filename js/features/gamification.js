/* ==========================================================================
   Lingua — Gamification
   XP + المستويات + الشارات. الشارات تُحسب من البيانات الحقيقية لا من عدّاد وهمي.
   ========================================================================== */

import { prefs, addXp, levelInfo } from "../core/store.js";
import { db } from "../core/db.js";
import { loadContent } from "./content.js";
import { toast, confetti } from "../core/ui.js";
import { getLang } from "../core/i18n.js";

const T = (ar, en) => (getLang() === "ar" ? ar : en);

/** تعريف الشارات — الأيقونة من icons.js */
export const BADGES = [
  {
    id: "first-read",
    icon: "star",
    color: "primary",
    ar: "أول خطوة",
    en: "First step",
    desc_ar: "أكملت قراءة أول وحدة",
    desc_en: "Read your first unit",
  },
  {
    id: "five-read",
    icon: "book",
    color: "violet",
    ar: "قارئ نشِط",
    en: "Active reader",
    desc_ar: "قرأت خمس وحدات",
    desc_en: "Read five units",
  },
  {
    id: "all-read",
    icon: "trophy",
    color: "accent",
    ar: "موسوعة القواعد",
    en: "Grammar explorer",
    desc_ar: "أكملت الوحدات الاثنتي عشرة",
    desc_en: "Finished all twelve units",
  },
  {
    id: "first-practice",
    icon: "target",
    color: "info",
    ar: "أول تدريب",
    en: "First practice",
    desc_ar: "أكملت أول جلسة تمارين",
    desc_en: "Completed your first practice",
  },
  {
    id: "perfect",
    icon: "check",
    color: "success",
    ar: "بلا أخطاء",
    en: "Flawless",
    desc_ar: "حصلت على 100% في تدريب",
    desc_en: "Scored 100% in a practice",
  },
  {
    id: "streak-3",
    icon: "flame",
    color: "accent",
    ar: "ثلاثة أيام",
    en: "Three-day streak",
    desc_ar: "حافظت على السلسلة 3 أيام",
    desc_en: "Kept a 3-day streak",
  },
  {
    id: "streak-7",
    icon: "flame",
    color: "danger",
    ar: "أسبوع كامل",
    en: "Full week",
    desc_ar: "حافظت على السلسلة 7 أيام",
    desc_en: "Kept a 7-day streak",
  },
  {
    id: "xp-100",
    icon: "sparkles",
    color: "primary",
    ar: "مئة نقطة",
    en: "100 XP",
    desc_ar: "جمعت 100 نقطة خبرة",
    desc_en: "Earned 100 XP",
  },
  {
    id: "xp-500",
    icon: "sparkles",
    color: "violet",
    ar: "خمسمئة نقطة",
    en: "500 XP",
    desc_ar: "جمعت 500 نقطة خبرة",
    desc_en: "Earned 500 XP",
  },
  {
    id: "level-3",
    icon: "chart",
    color: "success",
    ar: "المستوى الثالث",
    en: "Level 3",
    desc_ar: "وصلت إلى المستوى 3",
    desc_en: "Reached level 3",
  },
  {
    id: "cards-10",
    icon: "cards",
    color: "info",
    ar: "ذاكرة حديدية",
    en: "Memory builder",
    desc_ar: "راجعت 10 بطاقات",
    desc_en: "Reviewed 10 flashcards",
  },
  {
    id: "placement",
    icon: "target",
    color: "primary",
    ar: "اعرف مستواك",
    en: "Level check",
    desc_ar: "أكملت اختبار تحديد المستوى",
    desc_en: "Completed the placement test",
  },
  {
    id: "note-taker",
    icon: "note",
    color: "violet",
    ar: "مدوّن الملاحظات",
    en: "Note taker",
    desc_ar: "كتبت ملاحظتك الأولى",
    desc_en: "Wrote your first note",
  },
];

export const badgeById = new Map(BADGES.map((b) => [b.id, b]));

export function unlockedBadges() {
  const ids = prefs.get("badges");
  return Array.isArray(ids) ? ids : [];
}

/** منح XP مع إعلان ترقية المستوى */
export function grantXp(amount, { announce = true } = {}) {
  const before = levelInfo();
  const xp = addXp(amount);
  const after = levelInfo(xp);
  if (announce && after.level > before.level) {
    toast(T(`المستوى ${after.level} — أحسنت!`, `Level ${after.level} — nice!`), "ok", 3200);
    confetti(document.querySelector(".topbar"), 34);
  }
  return { xp, before, after, levelUp: after.level > before.level };
}

/** هل الشارة مفتوحة؟ */
export function hasBadge(id) {
  return unlockedBadges().includes(id);
}

/**
 * فحص كل الشارات ومنح الجديدة.
 * @returns {Promise<Array>} الشارات الجديدة
 */
export async function refreshBadges({ silent = false } = {}) {
  try {
    const [data, rows, sessions, cards, notes] = await Promise.all([
      loadContent(),
      db.allProgress(),
      db.allSessions(),
      db.allCards(),
      db.allNotes(),
    ]);

    const read = rows.filter((r) => r.readAt).length;
    const practiced = sessions.some((s) => s.kind === "practice") || rows.some((r) => r.attempts > 0);
    const perfect = rows.some((r) => r.bestScore === 100);
    const streak = prefs.get("streak") || { count: 0, best: 0 };
    const bestStreak = Math.max(streak.count || 0, streak.best || 0);
    const xp = prefs.get("xp") || 0;
    const level = levelInfo(xp).level;
    const reviewed = cards.reduce((sum, c) => sum + (c.reps || 0), 0);
    const hasNote = notes.some((n) => (n.text || "").trim().length > 0);

    const earned = new Set();
    if (read >= 1) earned.add("first-read");
    if (read >= 5) earned.add("five-read");
    if (data.units.length && read >= data.units.length) earned.add("all-read");
    if (practiced) earned.add("first-practice");
    if (perfect) earned.add("perfect");
    if (bestStreak >= 3) earned.add("streak-3");
    if (bestStreak >= 7) earned.add("streak-7");
    if (xp >= 100) earned.add("xp-100");
    if (xp >= 500) earned.add("xp-500");
    if (level >= 3) earned.add("level-3");
    if (reviewed >= 10) earned.add("cards-10");
    if (prefs.get("level")) earned.add("placement");
    if (hasNote) earned.add("note-taker");

    const current = new Set(unlockedBadges());
    const fresh = [...earned].filter((id) => !current.has(id));
    if (fresh.length) {
      prefs.patch({ badges: [...current, ...fresh] });
      if (!silent) {
        const names = fresh
          .map((id) => {
            const b = badgeById.get(id);
            return b ? T(b.ar, b.en) : id;
          })
          .join(" · ");
        toast(T(`شارة جديدة: ${names}`, `New badge: ${names}`), "ok", 4200);
        confetti(document.querySelector(".topbar"), 24);
      }
    }
    return fresh.map((id) => badgeById.get(id)).filter(Boolean);
  } catch (err) {
    console.warn("[badges] check failed", err);
    return [];
  }
}
