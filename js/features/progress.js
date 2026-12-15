/* ==========================================================================
   Lingua — Progress API
   تقدّم كل وحدة: مقروءة (40%) ثم نتيجة التدريب (60%).
   يُستخدم في الرئيسية، قائمة الوحدات، واختبارات المرحلة الثالثة.
   ========================================================================== */

import { db } from "../core/db.js";
import { addXp, touchStreak, todayKey } from "../core/store.js";

/** نقاط القراءة الكاملة لوحدة */
export const READ_XP = 10;

/** نسبة إتمام الوحدة من صف التقدّم */
export function percentFor(row) {
  if (!row) return 0;
  if (row.status === "mastered") return 100;
  const base = row.readAt ? 40 : 0;
  const score = typeof row.bestScore === "number" ? Math.max(0, Math.min(100, row.bestScore)) : 0;
  const practice = row.status === "practiced" || row.status === "mastered" ? Math.round(score * 0.6) : 0;
  return Math.min(100, base + practice);
}

/** خريطة unitId → صف تقدّم */
export async function progressMap() {
  const rows = await db.allProgress();
  const map = new Map();
  for (const row of rows) {
    if (row?.unitId) map.set(row.unitId, row);
  }
  return map;
}

/** حالة وحدة واحدة */
export async function getUnitProgress(unitId) {
  const row = await db.getProgress(unitId);
  return {
    row,
    percent: percentFor(row),
    status: row?.status || "new",
    read: Boolean(row?.readAt),
  };
}

/**
 * تعليم وحدة كمقروءة.
 * لا يمنح XP إلا في المرة الأولى، ويسجّل جلسة قراءة لدقائق الوحدة أول مرة.
 */
export async function markRead(unitId, minutes = 0) {
  const row = await db.getProgress(unitId);
  const first = !row?.readAt;
  const next = {
    ...(row || {}),
    unitId,
    readAt: row?.readAt || Date.now(),
    status: row?.status === "practiced" || row?.status === "mastered" ? row.status : "read",
  };
  await db.saveProgress(next);
  if (first) {
    addXp(READ_XP);
    const mins = Math.max(0, Math.round(Number(minutes) || 0));
    if (mins > 0) {
      db.logSession({ kind: "read", unitId, minutes: mins }).catch(() => {});
    }
  }
  touchStreak();
  return { first, xp: first ? READ_XP : 0, row: next, percent: percentFor(next) };
}

/**
 * تسجيل نتيجة تمارين الوحدة (جاهزة للمرحلة الثالثة).
 * 80% أو أكثر = متقنة.
 */
export async function recordScore(unitId, score, { minutes = 0 } = {}) {
  const value = Math.max(0, Math.min(100, Math.round(score)));
  const row = await db.getProgress(unitId);
  const best = Math.max(value, row?.bestScore || 0);
  const mastered = best >= 80;
  const next = {
    ...(row || {}),
    unitId,
    readAt: row?.readAt || Date.now(),
    status: mastered ? "mastered" : "practiced",
    bestScore: best,
    lastScore: value,
    attempts: (row?.attempts || 0) + 1,
  };
  await db.saveProgress(next);
  touchStreak();
  if (minutes) {
    db.logSession({ kind: "practice", unitId, minutes, score: value }).catch(() => {});
  }
  return { row: next, percent: percentFor(next), mastered, gained: value >= 80 ? 6 : 3 };
}

/* ------------------------------ نقاط الضعف ------------------------------ */
const WEAK_KEY = "weak.answers.v1";
const WEAK_CAP = 300;

/**
 * حفظ أخطاء التمارين (آخر 300 خطأ) لبناء ملخص نقاط الضعف.
 * كل سجل: {unitId, type, cardId|null, at}
 */
export async function recordAnswers(unitId, answers = []) {
  try {
    const wrong = (answers || [])
      .filter((a) => a && !a.correct)
      .map((a) => ({ unitId, type: a.type || "mcq", cardId: a.cardId || null, at: Date.now() }));
    if (!wrong.length) return;
    const prev = await db.getMeta(WEAK_KEY, []);
    const list = [...(Array.isArray(prev) ? prev : []), ...wrong].slice(-WEAK_CAP);
    await db.setMeta(WEAK_KEY, list);
  } catch {}
}

/** ملخص الأخطاء: حسب الوحدة ونوع التمرين + بطاقات مرتبطة (الأحدث أولاً) */
export async function weakSummary() {
  try {
    const list = await db.getMeta(WEAK_KEY, []);
    const rows = Array.isArray(list) ? list : [];
    const byUnitMap = new Map();
    const byType = {};
    const cardIds = [];
    const seen = new Set();
    for (let i = rows.length - 1; i >= 0; i--) {
      const r = rows[i];
      if (!r?.unitId) continue;
      byUnitMap.set(r.unitId, (byUnitMap.get(r.unitId) || 0) + 1);
      if (r.type) byType[r.type] = (byType[r.type] || 0) + 1;
      if (r.cardId && !seen.has(r.cardId)) {
        seen.add(r.cardId);
        cardIds.push(r.cardId);
      }
    }
    return {
      total: rows.length,
      byUnit: [...byUnitMap.entries()].map(([unitId, count]) => ({ unitId, count })).sort((a, b) => b.count - a.count),
      byType,
      cardIds: cardIds.slice(0, 30),
    };
  } catch {
    return { total: 0, byUnit: [], byType: {}, cardIds: [] };
  }
}

/** هل أُنجزت الوحدة اليوم؟ (لحساب هدف اليوم) */
function isToday(ts) {
  if (!ts) return false;
  return todayKey(new Date(ts)) === todayKey();
}

/**
 * ملخّص عام لكل الوحدات.
 * todayMinutes: دقائق الوحدات التي قُرئت اليوم.
 */
export function overallStats(units, map) {
  let done = 0;
  let mastered = 0;
  let sum = 0;
  let todayMinutes = 0;

  for (const unit of units) {
    const row = map.get(unit.id);
    const pct = percentFor(row);
    sum += pct;
    if (row?.readAt) done += 1;
    if (row?.status === "mastered") mastered += 1;
    if (row?.readAt && isToday(row.readAt)) todayMinutes += unit.minutes || 0;
  }

  return {
    total: units.length,
    done,
    mastered,
    overall: units.length ? Math.round(sum / units.length) : 0,
    todayMinutes,
  };
}

/**
 * الوحدة المقترحة للمتابعة:
 * 1) آخر وحدة فُتحت إن لم تكتمل.
 * 2) أول وحدة لم تُقرأ.
 * 3) أول وحدة غير متقنة.
 * 4) الوحدة الأولى.
 */
export function nextUnit(units, map, lastUnitId = null) {
  if (!units.length) return null;
  const last = units.find((u) => u.id === lastUnitId);
  if (last && percentFor(map.get(last.id)) < 100) return last;

  const unread = units.find((u) => !map.get(u.id)?.readAt);
  if (unread) return unread;

  const unfinished = units.find((u) => percentFor(map.get(u.id)) < 100);
  return unfinished || last || units[0];
}
