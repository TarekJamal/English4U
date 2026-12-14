/* ==========================================================================
   Lingua — Content Loader
   يحمّل الوحدات والأقسام مرة واحدة، ويحتفظ بنسخة في IndexedDB (meta)
   حتى يعمل المحتوى دون إنترنت حتى لو تعطّل كاش عامل الخدمة.
   ========================================================================== */

import { db } from "../core/db.js";

const UNITS_META = "content.units";
const SECTIONS_META = "content.sections";

let cache = null;
let loading = null;

/** طلب JSON مع تحقّق من نوع المحتوى (حتى لا نُخزّن صفحة HTML بالخطأ) */
async function fetchJson(path) {
  const res = await fetch(path, { cache: "no-cache" });
  if (!res.ok) throw new Error(`${path} → HTTP ${res.status}`);
  const type = res.headers.get("content-type") || "";
  if (!type.includes("json")) throw new Error(`${path} ليس JSON (${type || "unknown"})`);
  return res.json();
}

/** تجهيز فهارس سريعة للبحث */
function normalize(unitsDoc, sectionsDoc) {
  const units = [...(unitsDoc?.units || [])].sort((a, b) => a.order - b.order);
  const sections = [...(sectionsDoc?.sections || [])].sort((a, b) => a.order - b.order);
  return {
    units,
    sections,
    byId: new Map(units.map((u) => [u.id, u])),
    sectionById: new Map(sections.map((s) => [s.id, s])),
  };
}

/**
 * تحميل المحتوى.
 * الترتيب: الذاكرة → الشبكة/الكاش → النسخة المحفوظة في قاعدة البيانات.
 */
export async function loadContent({ force = false } = {}) {
  if (cache && !force) return cache;
  if (loading && !force) return loading;

  loading = (async () => {
    try {
      const [unitsDoc, sectionsDoc] = await Promise.all([
        fetchJson("./data/units.json"),
        fetchJson("./data/sections.json"),
      ]);
      const data = normalize(unitsDoc, sectionsDoc);
      if (!data.units.length) throw new Error("ملف الوحدات فارغ");

      cache = data;
      // نسخة احتياطية داخل قاعدة البيانات — تعمل حتى دون عامل خدمة
      Promise.all([
        db.setMeta(UNITS_META, unitsDoc),
        db.setMeta(SECTIONS_META, sectionsDoc),
      ]).catch(() => {});
      return data;
    } catch (err) {
      console.warn("[content] تعذّر تحميل المحتوى من الشبكة، نستخدم النسخة المحفوظة", err);
      try {
        const [unitsDoc, sectionsDoc] = await Promise.all([
          db.getMeta(UNITS_META),
          db.getMeta(SECTIONS_META),
        ]);
        if (unitsDoc?.units?.length) {
          cache = normalize(unitsDoc, sectionsDoc);
          return cache;
        }
      } catch {}
      // آخر حل: محتوى فارغ — الشاشات تعرض حالة "تعذّر التحميل"
      cache = normalize({ units: [] }, { sections: [] });
      return cache;
    } finally {
      loading = null;
    }
  })();

  return loading;
}

/** المحتوى المحمّل حالياً (قد يكون فارغاً قبل انتهاء loadContent) */
export function getContent() {
  return cache || normalize({ units: [] }, { sections: [] });
}

/** وحدة واحدة بالمعرّف */
export function getUnit(id) {
  return getContent().byId.get(id) || null;
}

/** قسم واحد بالمعرّف */
export function getSection(id) {
  return getContent().sectionById.get(id) || null;
}

/** كل وحدات قسم معيّن */
export function unitsInSection(sectionId) {
  const { units } = getContent();
  if (!sectionId || sectionId === "all") return units;
  return units.filter((u) => u.section === sectionId);
}

/** القسم الذي تنتمي إليه وحدة */
export function sectionOf(unit) {
  return unit ? getSection(unit.section) : null;
}

/** الوحدة السابقة والتالية حسب الترتيب */
export function neighbors(id) {
  const { units } = getContent();
  const i = units.findIndex((u) => u.id === id);
  if (i < 0) return { prev: null, next: null };
  return { prev: units[i - 1] || null, next: units[i + 1] || null };
}

/** إحصاء الأقسام المتاحة وعدد وحدات كل قسم */
export function sectionStats() {
  const { units, sections } = getContent();
  return sections.map((s) => ({ ...s, count: units.filter((u) => u.section === s.id).length }));
}
