/* ==========================================================================
   Lingua — Units Screen
   قائمة الوحدات: ملخّص تقدّم، تصفية حسب القسم، عرض شبكة/قائمة، تقدّم كل وحدة
   ========================================================================== */

import { t, pick, num, getLang } from "../core/i18n.js";
import { prefs } from "../core/store.js";
import { icon } from "../icons.js";
import { esc } from "../core/ui.js";
import { loadContent } from "../features/content.js";
import { progressMap, percentFor } from "../features/progress.js";

const RING_R = 52;
const RING_C = +(2 * Math.PI * RING_R).toFixed(2);

/* ألوان الأقسام كما وردت في data/sections.json */
const COLORS = {
  blue: "var(--primary)",
  violet: "var(--violet)",
  amber: "var(--accent-strong)",
  green: "var(--success)",
};

const pad2 = (n) => String(n).padStart(2, "0");

/** تسمية حالة الوحدة */
function statusLabel(status) {
  if (status === "mastered") return t("units.status.mastered");
  if (status === "practiced") return t("units.status.practiced");
  if (status === "read") return t("units.status.read");
  return t("units.status.new");
}

/** زر الإجراء على البطاقة */
function actionLabel(status) {
  if (status === "mastered") return t("units.review");
  if (status === "practiced" || status === "read") return t("units.continue");
  return t("units.start");
}

/** بطاقة وحدة واحدة */
function unitCard(unit, row) {
  const pct = percentFor(row);
  const status = row?.status || "new";
  const title = pick(unit, "title");
  const subtitle = pick(unit, "subtitle");
  /* العنوان والعنوان الفرعي باللغة الأخرى أيضاً (ثنائي اللغة دائماً) */
  const langNow = getLang();
  const altTitle = langNow === "ar" ? unit.title_en : unit.title_ar;
  const altSub = langNow === "ar" ? unit.subtitle_en : unit.subtitle_ar;
  const cls = pct >= 100 ? "is-done" : pct > 0 ? "is-progress" : "";

  return `
    <a class="unit-card ${cls}" href="#/unit/${unit.id}" aria-label="${esc(title)}${altTitle ? ` — ${esc(altTitle)}` : ""} — ${esc(statusLabel(status))} ${num(pct)}%">
      <span class="unit-card__top">
        <span class="unit-card__num mono">${pad2(unit.order)}</span>
        <span class="unit-card__level">${esc(unit.level)}</span>
      </span>
      <span class="unit-card__titles">
        <b class="unit-card__title">${esc(title)}</b>
        ${altTitle ? `<span class="unit-card__title-alt ${langNow === "ar" ? "en" : ""}" dir="${langNow === "ar" ? "ltr" : "rtl"}" aria-hidden="true">${esc(altTitle)}</span>` : ""}
      </span>
      <small class="unit-card__sub">${esc(subtitle)}${altSub ? `<span class="unit-card__alt ${langNow === "ar" ? "en" : ""}" dir="${langNow === "ar" ? "ltr" : "rtl"}" aria-hidden="true">${esc(altSub)}</span>` : ""}</small>
      <span class="unit-card__meta">
        <span>${icon("clock")} ${t("units.min", { n: num(unit.minutes) })}</span>
        <span>${icon("target")} ${t("units.ex", { n: num(unit.exercises.length) })}</span>
      </span>
      <span class="unit-card__foot">
        <span class="unit-status unit-status--${status}">
          ${status === "mastered" ? icon("check") : ""}${statusLabel(status)}
        </span>
        <span class="unit-card__action">${actionLabel(status)} ${icon("chevronRight")}</span>
      </span>
      <span class="unit-mini" aria-hidden="true"><i style="width:${pct}%"></i></span>
    </a>`;
}

/** هيكل الشاشة الأولي (سكيلتون قبل وصول البيانات) */
export function unitsScreen() {
  const el = document.createElement("div");
  el.className = "page units-page";

  el.innerHTML = `
    <header class="page-head">
      <h1>${t("units.title")}</h1>
      <p>${t("units.sub")}</p>
    </header>

    <section class="units-overview" id="units-overview" aria-live="polite">
      <div class="units-overview__body">
        <p class="u-eyebrow">${t("units.overall")}</p>
        <div class="skeleton skeleton--title" style="width:120px;height:34px"></div>
        <div class="skeleton skeleton--line" style="width:160px;margin-block-start:10px"></div>
      </div>
      <div class="units-ring skeleton skeleton--circle" style="width:104px;height:104px"></div>
    </section>

    <div class="chips-scroll" id="units-chips" role="group" aria-label="${t("units.filter")}"></div>

    <div class="units-toolbar">
      <span class="units-count" id="units-count">…</span>
      <div class="seg" role="group" aria-label="${t("units.view.grid")} / ${t("units.view.list")}">
        <button class="seg__btn" data-view="grid" aria-pressed="true" title="${t("units.view.grid")}">${icon("grid")}<span class="sr-only">${t("units.view.grid")}</span></button>
        <button class="seg__btn" data-view="list" aria-pressed="false" title="${t("units.view.list")}">${icon("list")}<span class="sr-only">${t("units.view.list")}</span></button>
      </div>
    </div>

    <div class="units-grid" id="units-grid">
      ${Array.from({ length: 4 })
        .map(
          () => `<div class="card card--pad unit-skel">
            <div class="skeleton skeleton--line" style="width:34%"></div>
            <div class="skeleton skeleton--title" style="width:70%"></div>
            <div class="skeleton skeleton--line" style="width:90%"></div>
            <div class="skeleton skeleton--line" style="width:46%"></div>
          </div>`
        )
        .join("")}
    </div>
  `;

  hydrate(el);
  return el;
}

/* ------------------------------ التعبئة ------------------------------ */
async function hydrate(el) {
  const data = await loadContent();
  const map = await progressMap();

  const overview = el.querySelector("#units-overview");
  const chips = el.querySelector("#units-chips");
  const grid = el.querySelector("#units-grid");
  const count = el.querySelector("#units-count");
  const segBtns = [...el.querySelectorAll("[data-view]")];

  if (!data.units.length) {
    if (overview) overview.remove();
    if (chips) chips.remove();
    if (count) count.textContent = "";
    if (grid) {
      grid.className = "units-grid";
      grid.innerHTML = `
        <div class="empty" style="grid-column:1/-1">
          ${icon("wifiOff")}
          <b>${t("units.loadfail")}</b>
          <p>${t("units.loadfail.sub")}</p>
          <button class="btn btn--soft" id="units-retry">${t("action.retry")}</button>
        </div>`;
      grid.querySelector("#units-retry")?.addEventListener("click", () => location.reload());
    }
    return;
  }

  /* ---------- الملخّص ---------- */
  let done = 0;
  let mastered = 0;
  let total = 0;
  for (const u of data.units) {
    const row = map.get(u.id);
    total += percentFor(row);
    if (row?.readAt) done += 1;
    if (row?.status === "mastered") mastered += 1;
  }
  const overall = Math.round(total / data.units.length);

  if (overview) {
    overview.innerHTML = `
      <div class="units-overview__body">
        <p class="u-eyebrow">${t("units.overall")}</p>
        <div class="units-overview__pct">
          <b class="mono">${num(overall)}</b><span>%</span>
        </div>
        <p class="u-sub">${t("units.of", { done: num(done), total: num(data.units.length) })}</p>
        <div class="units-overview__chips">
          <span class="chip chip--success">${icon("check")} ${t("units.done", { n: num(done) })}</span>
          <span class="chip chip--accent">${icon("trophy")} ${t("units.mastered", { n: num(mastered) })}</span>
        </div>
      </div>
      <div class="units-ring" style="--ring-c:${RING_C}">
        <svg viewBox="0 0 120 120" aria-hidden="true">
          <circle class="units-ring__track" cx="60" cy="60" r="${RING_R}"></circle>
          <circle class="units-ring__value" cx="60" cy="60" r="${RING_R}"
            stroke-dasharray="${RING_C}"
            stroke-dashoffset="${RING_C * (1 - overall / 100)}"></circle>
        </svg>
        <span class="units-ring__label mono">${num(overall)}<small>%</small></span>
      </div>`;
  }

  /* ---------- شرائح الأقسام ---------- */
  const sectionList = data.sections.filter((s) => data.units.some((u) => u.section === s.id));
  const soonCount = data.sections.filter((s) => !data.units.some((u) => u.section === s.id)).length;

  if (chips) {
    chips.innerHTML = `
      <button class="fchip is-on" data-section="all" aria-pressed="true">
        ${t("units.all")}<span class="fchip__n mono">${num(data.units.length)}</span>
      </button>
      ${sectionList
        .map((s) => {
          const n = data.units.filter((u) => u.section === s.id).length;
          return `<button class="fchip" data-section="${s.id}" aria-pressed="false" style="--c:${COLORS[s.color] || "var(--primary)"}">
            <i class="fchip__dot" aria-hidden="true"></i>
            ${esc(pick(s, "title"))}<span class="fchip__n mono">${num(n)}</span>
          </button>`;
        })
        .join("")}
      ${soonCount ? `<span class="fchip fchip--soon">${icon("sparkles")} ${t("units.more.sections", { n: num(soonCount) })}</span>` : ""}
    `;
  }

  /* ---------- العرض ---------- */
  let active = "all";
  const pending = prefs.get("unitsSection");
  if (pending && sectionList.some((s) => s.id === pending)) {
    active = pending;
    prefs.patch({ unitsSection: null }, { silent: true });
  }

  let view = prefs.get("view") === "list" ? "list" : "grid";

  const paintChips = () => {
    el.querySelectorAll(".fchip[data-section]").forEach((b) => {
      const on = b.dataset.section === active;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  };

  const paintSeg = () => {
    segBtns.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.view === view)));
  };

  const paintList = () => {
    const list = data.units.filter((u) => active === "all" || u.section === active);
    grid.className = `units-grid ${view === "list" ? "units-grid--list" : ""}`;
    grid.innerHTML = list.length
      ? list.map((u) => unitCard(u, map.get(u.id))).join("")
      : `<div class="empty" style="grid-column:1/-1">${icon("book")}<b>${t("units.empty.section")}</b></div>`;

    if (count) {
      count.textContent =
        list.length === 1 ? t("units.count.one") : t("units.count", { n: num(list.length) });
    }
    paintChips();
    paintSeg();
  };

  paintList();

  /* ---------- التفاعلات ---------- */
  el.addEventListener("click", (e) => {
    const chip = e.target.closest(".fchip[data-section]");
    if (chip) {
      active = chip.dataset.section;
      paintList();
      return;
    }
    const seg = e.target.closest("[data-view]");
    if (seg && view !== seg.dataset.view) {
      view = seg.dataset.view;
      prefs.patch({ view });
      paintList();
    }
  });
}
