/* ==========================================================================
   Lingua — Spaced Repetition (SM-2)
   خوارزمية SM-2 الأصلية مع تعديلات بسيطة لأزرار Four-grade:
   Again (q=1) / Hard (q=3) / Good (q=4) / Easy (q=5).
   ========================================================================== */

import { db } from "../core/db.js";
import { loadContent } from "./content.js";

const DAY = 86400000;
const TEN_MIN = 10 * 60 * 1000;
const SEED_KEY = "srs.seed.v1";

export const GRADES = [
  { id: "again", q: 1, ar: "أعد", en: "Again", tone: "danger", hint_ar: "لم أتذكّر", hint_en: "Forgot" },
  { id: "hard", q: 3, ar: "صعب", en: "Hard", tone: "accent", hint_ar: "بتعب", hint_en: "Tough" },
  { id: "good", q: 4, ar: "جيد", en: "Good", tone: "primary", hint_ar: "تذكّرت", hint_en: "Recalled" },
  { id: "easy", q: 5, ar: "سهل", en: "Easy", tone: "success", hint_ar: "سهل جداً", hint_en: "Too easy" },
];

/** حساب الحالة الجديدة للبطاقة بعد تقييم */
export function sm2(card, gradeId) {
  const grade = GRADES.find((g) => g.id === gradeId) || GRADES[2];
  const q = grade.q;

  let ease = Number(card.ease) || 2.5;
  let reps = Number(card.reps) || 0;
  let interval = Number(card.interval) || 0;
  let lapses = Number(card.lapses) || 0;

  if (q < 3) {
    // نسيناها: نعود للبداية ونراجعها بعد 10 دقائق
    reps = 0;
    interval = 1;
    lapses += 1;
  } else {
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 6;
    else interval = Math.max(1, Math.round(interval * ease));

    if (gradeId === "hard") interval = Math.max(1, Math.round(interval * 0.8));
    if (gradeId === "easy") interval = Math.max(1, Math.round(interval * 1.25));
    reps += 1;
  }

  // معادلة SM-2 الشهيرة لتحديث معامل السهولة
  ease = ease + (0.1 - (5 - q) * (0.08 + (5 - q) * 0.02));
  ease = Math.max(1.3, Math.round(ease * 100) / 100);

  const due = Date.now() + (q < 3 ? TEN_MIN : interval * DAY);
  return {
    ...card,
    ease,
    reps,
    interval,
    lapses,
    due,
    last: Date.now(),
    lastGrade: gradeId,
  };
}

/** معاينة الفاصل الزمني قبل الاختيار */
export function previewInterval(card, gradeId) {
  if (gradeId === "again") return "10m";
  const next = sm2(card, gradeId);
  return `${next.interval}d`;
}

/** تسمية عربية/إنجليزية للفاصل */
export function intervalLabel(card) {
  if (!card?.due) return "";
  const days = Math.round((card.due - Date.now()) / DAY);
  if (days <= 0) return "now";
  if (days === 1) return "1d";
  if (days < 30) return `${days}d`;
  return `${Math.round(days / 30)}mo`;
}

/**
 * إنشاء بطاقات من أمثلة الوحدات.
 * كل مثال إنجليزي في الأمام، والترجمة والملاحظة في الخلف.
 */
export async function ensureSeed({ force = false } = {}) {
  const seeded = await db.getMeta(SEED_KEY, false);
  const existing = await db.allCards();
  if (!force && (seeded || existing.length)) return existing;

  const data = await loadContent();
  const now = Date.now();
  const rows = [];
  for (const unit of data.units) {
    (unit.examples || []).forEach((ex, i) => {
      if (!ex?.en || !ex?.ar) return;
      rows.push({
        id: `${unit.id}-ex${i + 1}`,
        unitId: unit.id,
        unitTitle_ar: unit.title_ar,
        unitTitle_en: unit.title_en,
        level: unit.level,
        front: ex.en,
        back: ex.ar,
        note_ar: ex.note_ar || "",
        note_en: ex.note_en || "",
        ease: 2.5,
        interval: 0,
        reps: 0,
        lapses: 0,
        due: now,
        createdAt: now,
        last: null,
      });
    });
  }
  if (rows.length) {
    if (force) {
      const old = await db.allCards();
      await Promise.all(old.map((c) => db.deleteCard(c.id)));
    }
    await db.putCards(rows);
  }
  await db.setMeta(SEED_KEY, true);
  return rows;
}

/** البطاقات المستحقة الآن (أو القادمة إن طلبنا المراجعة المبكرة) */
export async function dueCards({ limit = 30, ahead = false } = {}) {
  await ensureSeed();
  const all = await db.allCards();
  const now = Date.now();
  const due = all.filter((c) => (c.due || 0) <= now).sort((a, b) => a.due - b.due);
  if (due.length) return due.slice(0, limit);
  if (ahead) return all.sort((a, b) => a.due - b.due).slice(0, limit);
  return [];
}

/** أقرب موعد مراجعة قادم */
export async function nextDue() {
  const all = await db.allCards();
  const now = Date.now();
  const next = all.filter((c) => (c.due || 0) > now).sort((a, b) => a.due - b.due)[0];
  return next ? next.due : null;
}

/** إحصاءات البطاقات */
export async function cardStats() {
  const all = await db.allCards();
  const now = Date.now();
  return {
    total: all.length,
    due: all.filter((c) => (c.due || 0) <= now).length,
    newCards: all.filter((c) => !c.reps).length,
    learned: all.filter((c) => (c.reps || 0) > 0).length,
    mature: all.filter((c) => (c.interval || 0) >= 21).length,
    reviews: all.reduce((sum, c) => sum + (c.reps || 0), 0),
  };
}

/** حفظ تقييم بطاقة */
export async function reviewCard(card, gradeId) {
  const next = sm2(card, gradeId);
  await db.putCard(next);
  return next;
}
