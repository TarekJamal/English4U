/* ==========================================================================
   Lingua — Search
   بحث موحّد في العناوين، الشرح، الأمثلة، النقاط السريعة، الوسوم، والملاحظات.
   يطبّع العربية (همزات/تاء مربوطة/تشكيل) ويُبرز نتائج المطابقة.
   ========================================================================== */

import { tr, num, pick } from "../core/i18n.js";
import { prefs } from "../core/store.js";
import { icon } from "../icons.js";
import { esc } from "../core/ui.js";
import { loadContent } from "../features/content.js";
import { db } from "../core/db.js";

const SUGGESTIONS = [
  { q: "present perfect", ar: "المضارع التام", en: "Present perfect", icon: "refresh" },
  { q: "past simple", ar: "الماضي البسيط", en: "Past simple", icon: "clock" },
  { q: "passive", ar: "المبني للمجهول", en: "Passive", icon: "refresh" },
  { q: "articles", ar: "الأدوات", en: "Articles", icon: "grid" },
  { q: "modals", ar: "الأفعال الناقصة", en: "Modals", icon: "target" },
  { q: "future", ar: "المستقبل", en: "Future", icon: "arrowRight" },
  { q: "comparatives", ar: "المقارنة", en: "Comparatives", icon: "chart" },
];

const TYPE_META = {
  unit: { icon: "book", color: "var(--primary)", bg: "var(--primary-soft)", ar: "وحدة", en: "Unit" },
  example: { icon: "sparkles", color: "var(--accent-strong)", bg: "var(--accent-soft)", ar: "مثال", en: "Example" },
  keypoint: { icon: "target", color: "var(--violet)", bg: "var(--violet-soft)", ar: "نقطة", en: "Key point" },
  note: { icon: "note", color: "var(--success)", bg: "var(--success-soft)", ar: "ملاحظة", en: "Note" },
};

/* ------------------------------ التطبيع ------------------------------ */

function normalize(value) {
  return String(value ?? "")
    .toLowerCase()
    .replace(/[\u064B-\u0652\u0670\u0640]/g, "") // تشكيل وتطويل
    .replace(/[أإآٱ]/g, "ا")
    .replace(/ى/g, "ي")
    .replace(/ؤ/g, "و")
    .replace(/ئ/g, "ي")
    .replace(/ة/g, "ه")
    .replace(/[’‘`´]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/\s+/g, " ")
    .trim();
}

function queryTokens(query) {
  const tokens = normalize(query).split(" ").filter(Boolean);
  const strong = tokens.filter((t) => t.length >= 2);
  return strong.length ? strong : tokens;
}

function escapeRegex(s) {
  return String(s).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

/** إبراز الكلمات المطابقة بعد التهريب */
function highlight(text, tokens) {
  const value = String(text ?? "");
  const usable = tokens.filter((t) => t.length >= 2);
  if (!usable.length) return esc(value);
  const re = new RegExp(`(${usable.map(escapeRegex).join("|")})`, "gi");
  return value
    .split(re)
    .map((part, i) => (i % 2 ? `<mark>${esc(part)}</mark>` : esc(part)))
    .join("");
}

function snippetAround(text, tokens, max = 150) {
  const value = String(text || "").replace(/\s+/g, " ").trim();
  if (value.length <= max) return value;

  const lower = value.toLowerCase();
  let at = -1;
  for (const token of tokens) {
    const i = lower.indexOf(token.toLowerCase());
    if (i >= 0 && (at < 0 || i < at)) at = i;
  }
  if (at < 0) return `${value.slice(0, max).trim()}…`;
  const start = Math.max(0, at - Math.round(max * 0.28));
  const end = Math.min(value.length, start + max);
  return `${start > 0 ? "…" : ""}${value.slice(start, end).trim()}${end < value.length ? "…" : ""}`;
}

/* ------------------------------ الشاشة ------------------------------ */

export function searchScreen() {
  const el = document.createElement("div");
  el.className = "page search-page";

  el.innerHTML = `
    <header class="search-head">
      <h1>${tr("البحث", "Search")}</h1>
      <p>${tr("ابحث في كل القواعد، الأمثلة، والنقاط — بالعربية أو الإنجليزية.", "Search every rule, example and key point — in Arabic or English.")}</p>
    </header>

    <form class="searchbar searchbar--lg" id="search-form" role="search">
      ${icon("search")}
      <input id="search-input" type="search" autocomplete="off" spellcheck="false"
             placeholder="${tr("ابحث في القواعد، الأمثلة، الملاحظات…", "Search rules, examples, notes…")}"
             aria-label="${tr("البحث", "Search")}" />
      <button class="search-clear" id="search-clear" type="button" aria-label="${tr("مسح", "Clear")}" hidden>${icon("x")}</button>
    </form>

    <div class="search-suggest" id="search-suggest"></div>
    <div class="search-results" id="search-results" aria-live="polite"></div>
  `;

  hydrate(el);
  return el;
}

async function hydrate(el) {
  const [data, notes] = await Promise.all([loadContent(), db.allNotes()]);
  if (!el.isConnected) return;

  const entries = buildEntries(data, notes);
  const input = el.querySelector("#search-input");
  const clear = el.querySelector("#search-clear");
  const suggestionsHost = el.querySelector("#search-suggest");
  const resultsHost = el.querySelector("#search-results");

  const paintSuggestions = () => {
    const last = prefs.get("lastUnit") ? data.byId.get(prefs.get("lastUnit")) : null;
    suggestionsHost.innerHTML = `
      ${last ? `<a class="search-last" href="#/unit/${esc(last.id)}">
        <span class="search-last__ico">${icon("play")}</span>
        <span><small>${tr("تابع من حيث توقفت", "Pick up where you left off")}</small><b>${esc(pick(last, "title"))}</b></span>
        ${icon("arrowRight")}
      </a>` : ""}
      <div class="search-suggest__chips">
        ${SUGGESTIONS.map(
          (s) => `<button class="search-chip" type="button" data-q="${esc(s.q)}">${icon(s.icon)} ${esc(tr(s.ar, s.en))}</button>`
        ).join("")}
      </div>
      <p class="search-hint">${icon("info")} ${tr("جرّب البحث بكلمة واحدة، أو باسم القاعدة بالإنجليزية.", "Try a single word, or the rule name in English.")}</p>`;

    suggestionsHost.querySelectorAll("[data-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        input.value = btn.dataset.q;
        run();
        input.focus();
      });
    });
  };

  let timer = 0;

  const run = () => {
    const raw = input.value.trim();
    clear.hidden = !raw;

    if (!raw) {
      paintSuggestions();
      suggestionsHost.hidden = false;
      resultsHost.innerHTML = "";
      return;
    }

    suggestionsHost.hidden = true;
    const tokens = queryTokens(raw);
    if (!tokens.length) return;

    const found = [];
    for (const entry of entries) {
      const nText = entry._nText;
      if (!tokens.every((t) => nText.includes(t))) continue;
      const nTitle = entry._nTitle;
      let score = entry.weight * 10;
      for (const token of tokens) {
        if (nTitle.includes(token)) score += 16;
        const count = Math.min(4, countOccurrences(nText, token));
        score += count * 2;
      }
      found.push({ entry, score });
    }

    found.sort((a, b) => b.score - a.score || a.entry.order - b.entry.order);

    if (!found.length) {
      resultsHost.innerHTML = `
        <div class="empty search-empty">
          ${icon("search")}
          <b>${tr("لا نتائج", "No results")}</b>
          <p>${tr(`لم نجد «${raw}». جرّب كلمة أقصر أو مرادفاً آخر.`, `We couldn't find “${raw}”. Try a shorter word or another term.`)}</p>
          <button class="btn btn--soft" type="button" id="search-reset">${icon("refresh")} ${tr("مسح البحث", "Clear search")}</button>
        </div>`;
      resultsHost.querySelector("#search-reset")?.addEventListener("click", () => {
        input.value = "";
        run();
        input.focus();
      });
      return;
    }

    const groups = ["unit", "example", "keypoint", "note"];
    const grouped = new Map(groups.map((g) => [g, []]));
    let total = 0;
    for (const item of found) {
      if (total >= 40) break;
      grouped.get(item.entry.type).push(item);
      total += 1;
    }

    resultsHost.innerHTML = `
      <div class="search-summary">
        <span>${icon("search")} ${tr(`${num(found.length)} نتيجة`, `${num(found.length)} results`)}</span>
        <span class="search-summary__q">«${esc(raw)}»</span>
      </div>
      ${groups
        .filter((g) => grouped.get(g).length)
        .map((g) => {
          const list = grouped.get(g);
          const meta = TYPE_META[g];
          return `<section class="search-group" aria-labelledby="sg-${g}">
            <h2 class="search-group__title" id="sg-${g}">
              <span class="search-group__badge" style="--c:${meta.color};--bg:${meta.bg}">${icon(meta.icon)}</span>
              ${esc(tr(meta.ar, meta.en))}
              <span class="search-group__n">${num(list.length)}</span>
            </h2>
            <div class="search-items">
              ${list
                .map(({ entry }) => {
                  const bodyText = snippetAround(entry.snippet || entry.text, tokens);
                  return `<a class="search-item" href="${entry.href}">
                    <span class="search-item__ico" style="--c:${meta.color};--bg:${meta.bg}">${icon(meta.icon)}</span>
                    <span class="search-item__body">
                      <span class="search-item__title">${highlight(entry.title, tokens)}</span>
                      <span class="search-item__meta">${esc(entry.meta || "")}</span>
                      <span class="search-item__snippet">${highlight(bodyText, tokens)}</span>
                    </span>
                    ${icon("chevronRight")}
                  </a>`;
                })
                .join("")}
            </div>
          </section>`;
        })
        .join("")}`;
  };

  input.addEventListener("input", () => {
    clearTimeout(timer);
    timer = setTimeout(run, 140);
  });

  el.querySelector("#search-form").addEventListener("submit", (e) => {
    e.preventDefault();
    clearTimeout(timer);
    run();
  });

  clear.addEventListener("click", () => {
    input.value = "";
    run();
    input.focus();
  });

  input.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && input.value) {
      e.preventDefault();
      input.value = "";
      run();
    }
  });

  paintSuggestions();
  if (input.value.trim()) run();

  requestAnimationFrame(() => input.focus({ preventScroll: true }));
}

/* ------------------------------ بناء الفهرس ------------------------------ */

function buildEntries(data, notes) {
  const entries = [];

  for (const unit of data.units) {
    const section = data.sectionById.get(unit.section);
    const sectionTitle = section ? pick(section, "title") : "";
    const title = pick(unit, "title");
    const titleBoth = `${unit.title_ar || ""} ${unit.title_en || ""}`;
    const firstPara = String(pick(unit, "explanation") || "").split(/\n{2,}/)[0] || "";
    const tags = (unit.tags || []).join(" ");

    push({
      type: "unit",
      entry: {
        type: "unit",
        order: unit.order * 10,
        unitId: unit.id,
        title: titleBoth,
        meta: `${sectionTitle}${unit.level ? ` · ${unit.level}` : ""}`,
        snippet: firstPara,
        text: `${titleBoth} ${title} ${unit.subtitle_ar || ""} ${unit.subtitle_en || ""} ${unit.explanation_ar || ""} ${unit.explanation_en || ""} ${tags}`,
        weight: 5,
        href: `#/unit/${unit.id}`,
      },
    });

    (unit.examples || []).forEach((ex, i) => {
      push({
        type: "example",
        entry: {
          type: "example",
          order: unit.order * 10 + 1 + i * 0.01,
          unitId: unit.id,
          title: ex.en,
          meta: title,
          snippet: ex.ar,
          text: `${ex.en} ${ex.ar} ${ex.note_ar || ""} ${ex.note_en || ""}`,
          weight: 2.4,
          href: `#/unit/${unit.id}`,
        },
      });
    });

    (unit.key_points || []).forEach((k, i) => {
      push({
        type: "keypoint",
        entry: {
          type: "keypoint",
          order: unit.order * 10 + 2 + i * 0.01,
          unitId: unit.id,
          title: k.ar || k.en || "",
          meta: title,
          snippet: k.en || k.ar || "",
          text: `${k.ar || ""} ${k.en || ""}`,
          weight: 2.2,
          href: `#/unit/${unit.id}`,
        },
      });
    });
  }

  for (const note of notes) {
    const text = String(note.text || "").trim();
    if (!text) continue;
    const unit = data.byId.get(note.unitId);
    if (!unit) continue;
    push({
      type: "note",
      entry: {
        type: "note",
        order: 5,
        unitId: unit.id,
        title: pick(unit, "title"),
        meta: tr("ملاحظتك", "Your note"),
        snippet: text,
        text,
        weight: 3.2,
        href: `#/unit/${unit.id}`,
      },
    });
  }

  return entries;

  function push({ entry }) {
    entry._nText = normalize(entry.text);
    entry._nTitle = normalize(entry.title);
    entries.push(entry);
  }
}

function countOccurrences(haystack, needle) {
  if (!needle) return 0;
  let count = 0;
  let at = haystack.indexOf(needle);
  while (at >= 0 && count < 10) {
    count += 1;
    at = haystack.indexOf(needle, at + needle.length);
  }
  return count;
}
