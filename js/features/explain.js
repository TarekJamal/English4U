/* ==========================================================================
   Lingua — Explanation Steps
   عرض الشرح كخطوات قصيرة قابلة للتنقل/السحب، مع تمييز القواعد بصرياً،
   جداول مقارنة، وأمثلة متحركة تتوهّج كلمة بكلمة أثناء النطق.
   ========================================================================== */

import { esc } from "../core/ui.js";
import { icon } from "../icons.js";
import { speak, speechSupported, stopSpeaking } from "../core/speech.js";
import { tr, num, pick, getLang } from "../core/i18n.js";
import { EXPLAIN_STEPS } from "./explain-data.js";

const T = (ar, en) => (getLang() === "ar" ? ar : en);

/* ------------------------------ تمييز بصري ------------------------------ */

// صفات شائعة نُلوّن لواحق المقارنة/التفضيل الخاصة بها فقط (لتجنّب أخطاء مثل after)
const SUFFIX_BASES =
  "tall|fast|old|big|happy|large|hot|easy|heavy|clever|short|small|long|cheap|rich|poor|safe|nice|busy|early|late|thin|fat|slim|new|young|strong|weak|cold|warm|high|low|deep|wide|narrow|simple|modern|expensive|beautiful|interesting|important|difficult|comfortable|organised|organized|famous|common|useful|careful|quiet|loud|hard|soft|clean|dirty|bright|dark|lucky|funny|angry|hungry|thirsty|healthy|wealthy|polite|honest|kind|friendly";

const SUFFIX_RE = new RegExp(`\\b(${SUFFIX_BASES})(er|est)\\b`, "gi");
const IRREGULAR_RE = /\b(better|best|worse|worst|farther|further|farthest|furthest)\b/gi;
const MORE_RE = /\b(more|the most|most|less|least)\b/gi;
const LINK_RE = /\b(than|as)\b/gi;

/**
 * نص غني: يهرّب HTML أولاً ثم يضيف تمييزاً آمناً.
 * يدعم **عريض**، ألوان اللواحق، more/the most، و than/as.
 */
function rich(text) {
  let out = esc(text)
    .replace(/^([^:<>\n]{2,34}):\s*/, '<b class="explain-label">$1:</b> ')
    .replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")
    .replace(SUFFIX_RE, '<span class="explain-hl explain-hl--blue">$1<span class="explain-suffix">$2</span></span>')
    .replace(IRREGULAR_RE, '<span class="explain-hl explain-hl--violet">$1</span>')
    .replace(MORE_RE, '<span class="explain-hl explain-hl--amber">$1</span>')
    .replace(LINK_RE, '<span class="explain-hl explain-hl--green">$1</span>')
    .replace(/([←→])/g, '<span class="explain-arrow">$1</span>');
  return out;
}

/** يستخرج نصاً إنجليزياً قابلاً للنطق من سطر مختلط */
function audioText(line) {
  const raw = String(line || "").replace(/^•\s*/, "");
  const arabic = (raw.match(/[\u0600-\u06FF]/g) || []).length;
  if (arabic > 0) return "";
  const words = raw.match(/[A-Za-z][A-Za-z'’-]*/g) || [];
  if (words.length < 2) return "";
  const clean = raw
    .replace(/[←→•+—–|]/g, " ")
    .replace(/_{2,}/g, " ")
    .replace(/\s+/g, " ")
    .trim();
  return clean && clean.length <= 140 ? clean : "";
}

function playButton(text, label = T("استمع", "Listen")) {
  if (!speechSupported || !text) return "";
  return `<button class="explain-play" type="button" data-say="${esc(text)}" aria-label="${esc(label)}" title="${esc(label)}">${icon("volume")}</button>`;
}

/** يقسّم الجملة إلى كلمات قابلة للتوهّج أثناء النطق، مع حفظ مواضعها */
function animatedSentence(text) {
  const source = String(text || "");
  const re = /[A-Za-z0-9][A-Za-z0-9'’\-]*/g;
  let html = "";
  let last = 0;
  let wordIndex = 0;
  let match;

  while ((match = re.exec(source))) {
    html += esc(source.slice(last, match.index));
    const word = match[0];
    html += `<span class="ex-word" data-start="${match.index}" data-end="${match.index + word.length}" style="--i:${Math.min(wordIndex, 26)}">${rich(word)}</span>`;
    last = match.index + word.length;
    wordIndex += 1;
  }
  html += esc(source.slice(last));
  return html;
}

/* ------------------------------ محتوى الخطوات ------------------------------ */

function localized(value, lang) {
  if (value == null) return "";
  if (typeof value === "string") return value;
  return value[lang] ?? value.ar ?? value.en ?? "";
}

/** يبني خطوات من الشرح النصي لوحدة لا تملك خطوات مخصّصة */
function genericSteps(unit) {
  const text = pick(unit, "explanation");
  return String(text || "")
    .split(/\n{2,}/)
    .map((block) => block.trim())
    .filter(Boolean)
    .map((block) => {
      let body = block;
      let title = "";
      // عنوان قصير فقط إذا كان التمهيد قصيراً وبعده محتوى فعلي
      const lead = block.match(/^([^:\n]{3,30}):\s+([\s\S]{24,})$/);
      if (lead) {
        title = `${lead[1].trim()}:`;
        body = lead[2].trim();
      }
      return {
        title,
        body,
      };
    });
}

/** يحوّل خطوات u11 المهيكلة إلى الشكل الموحّد باللغة الحالية */
function structuredSteps(unit, lang) {
  const raw = EXPLAIN_STEPS[unit.id];
  if (!raw) return null;
  return raw.map((step) => ({
    kicker: localized(step.kicker, lang),
    title: localized(step.title, lang),
    body: localized(step.body, lang),
    formula: step.formula,
    formulaSpeak: step.formulaSpeak,
    examples: step.examples,
    table: step.table
      ? {
          head: localized(step.table.head, lang),
          rows: step.table.rows,
          caption: localized(step.table.caption, lang),
        }
      : null,
    callout: step.callout
      ? {
          tone: step.callout.tone,
          title: localized(step.callout.title, lang),
          text: localized(step.callout.text, lang),
        }
      : null,
  }));
}

/* ------------------------------ أجزاء العرض ------------------------------ */

function renderBody(text) {
  const lines = String(text || "")
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);
  const out = [];
  let bullets = [];

  const flush = () => {
    if (!bullets.length) return;
    out.push(
      `<ul class="explain-bullets">${bullets
        .map((line) => {
          const say = audioText(line);
          return `<li><span>${rich(line)}</span>${say ? playButton(say) : ""}</li>`;
        })
        .join("")}</ul>`
    );
    bullets = [];
  };

  for (const line of lines) {
    if (line.startsWith("•")) {
      bullets.push(line.replace(/^•\s*/, ""));
    } else {
      flush();
      const say = audioText(line);
      out.push(`<p class="explain-text">${rich(line)}${say ? playButton(say) : ""}</p>`);
    }
  }
  flush();
  return out.join("");
}

function renderFormula(formula, speakText) {
  if (!Array.isArray(formula) || !formula.length) return "";
  return `
    <div class="explain-formula-row">
      <div class="explain-formula" dir="ltr">
        ${formula
          .map((token, tokenIndex) =>
            typeof token === "string"
              ? `<span class="explain-token is-base" style="--i:${tokenIndex}">${esc(token)}</span>`
              : `<span class="explain-token is-${esc(token.tone || "base")}" style="--i:${tokenIndex}">${esc(token.text)}</span>`
          )
          .join("")}
      </div>
      ${speakText ? playButton(speakText, T("استمع للصيغة", "Listen to the pattern")) : ""}
    </div>`;
}

function renderTable(table) {
  if (!table || !table.rows?.length) return "";
  const head = Array.isArray(table.head) ? table.head : [];
  return `
    <div class="explain-table-wrap">
      <table class="explain-table">
        ${
          head.length
            ? `<thead><tr>${head.map((h) => `<th scope="col">${esc(h)}</th>`).join("")}</tr></thead>`
            : ""
        }
        <tbody>
          ${table.rows
            .map(
              (row) =>
                `<tr>${row
                  .map((cell, i) => `<td${i === 0 ? ' class="is-base"' : ""}>${rich(cell)}</td>`)
                  .join("")}</tr>`
            )
            .join("")}
        </tbody>
      </table>
      ${table.caption ? `<p class="explain-table__cap">${esc(table.caption)}</p>` : ""}
    </div>`;
}

function renderExamples(examples) {
  if (!Array.isArray(examples) || !examples.length) return "";
  return `
    <div class="explain-examples">
      ${examples
        .map(
          (ex, i) => `
        <div class="explain-example explain-example--anim" data-example style="--d:${i * 150}ms">
          ${playButton(ex.en, T("استمع للمثال", "Listen to the example"))}
          <div class="explain-example__body">
            <p class="explain-example__en" dir="ltr">${animatedSentence(ex.en)}</p>
            <span class="ex-audio-track" aria-hidden="true"><i></i></span>
            ${ex.ar ? `<p class="explain-example__ar">${esc(ex.ar)}</p>` : ""}
          </div>
        </div>`
        )
        .join("")}
    </div>`;
}

function renderCallout(callout) {
  if (!callout) return "";
  const warn = callout.tone === "warn";
  return `
    <aside class="explain-callout ${warn ? "explain-callout--warn" : "explain-callout--tip"}" role="note">
      <span class="explain-callout__ico">${icon(warn ? "info" : "sparkles")}</span>
      <div>
        <b>${esc(callout.title)}</b>
        <p>${rich(callout.text)}</p>
      </div>
    </aside>`;
}

function stepCard(step, i, total) {
  const heading = step.title || "";
  const aria = step.title
    ? `${T("الخطوة", "Step")} ${i + 1} ${T("من", "of")} ${total}: ${step.title}`
    : `${T("الخطوة", "Step")} ${i + 1} ${T("من", "of")} ${total}`;
  return `
    <article class="explain-card" id="explain-step-${i}" tabindex="-1" role="group" aria-label="${esc(aria)}"${i ? " hidden" : ""}>
      <header class="explain-card__head">
        <span class="explain-card__num" aria-hidden="true">${num(i + 1)}</span>
        ${
          heading || step.kicker
            ? `<div class="explain-card__titles">
          ${step.kicker ? `<span class="explain-card__kicker">${esc(step.kicker)}</span>` : ""}
          ${heading ? `<h3>${esc(heading)}</h3>` : ""}
        </div>`
            : ""
        }
      </header>
      ${renderBody(step.body)}
      ${renderFormula(step.formula, step.formulaSpeak)}
      ${renderTable(step.table)}
      ${renderExamples(step.examples)}
      ${renderCallout(step.callout)}
    </article>`;
}

/* ------------------------------ الحاوية التفاعلية ------------------------------ */

/**
 * ينشئ قسم الشرح التفاعلي.
 * @param {object} unit
 * @returns {HTMLElement}
 */
export function renderExplain(unit) {
  const lang = getLang();
  const steps = structuredSteps(unit, lang) || genericSteps(unit);
  const total = steps.length;
  const root = document.createElement("div");
  root.className = "explain";
  if (!total) return root;

  const nextIcon = document.documentElement.dir === "rtl" ? "arrowLeft" : "arrowRight";
  const prevIcon = document.documentElement.dir === "rtl" ? "arrowRight" : "arrowLeft";

  root.innerHTML = `
    <div class="explain__head">
      <div class="explain__meta">
        <span class="explain__count mono" data-explain-count>${num(1)} / ${num(total)}</span>
        <span class="explain__hint">${T("خطوات قصيرة — خطوة واحدة في كل مرة", "Short steps — one at a time")}</span>
      </div>
      <div class="explain__dots" role="group" aria-label="${T("خطوات الشرح", "Explanation steps")}">
        ${steps
          .map(
            (s, i) =>
              `<button class="explain__dot${i === 0 ? " is-on" : ""}" type="button" data-step="${i}"
                aria-label="${T(`الخطوة ${i + 1}`, `Step ${i + 1}`)}"${i === 0 ? ' aria-current="step"' : ""}></button>`
          )
          .join("")}
      </div>
    </div>
    <div class="explain__bar" aria-hidden="true"><i data-explain-bar></i></div>
    <div class="explain__viewport" tabindex="0" aria-roledescription="${T("عرض خطوات", "Step carousel")}">
      ${steps.map((s, i) => stepCard(s, i, total)).join("")}
    </div>
    <div class="explain__foot">
      <button class="explain__nav" type="button" data-nav="prev" disabled>
        ${icon(prevIcon)}<span>${T("السابق", "Previous")}</span>
      </button>
      <span class="explain__swipe">${T("اسحب لتبديل الخطوة", "Swipe to change step")}</span>
      <button class="explain__nav explain__nav--next" type="button" data-nav="next">
        <span>${T("التالي", "Next")}</span>${icon(nextIcon)}
      </button>
    </div>
    <p class="sr-only" aria-live="polite" data-explain-status></p>`;

  const cards = [...root.querySelectorAll(".explain-card")];
  const dots = [...root.querySelectorAll(".explain__dot")];
  const count = root.querySelector("[data-explain-count]");
  const bar = root.querySelector("[data-explain-bar]");
  const status = root.querySelector("[data-explain-status]");
  const prevBtn = root.querySelector('[data-nav="prev"]');
  const nextBtn = root.querySelector('[data-nav="next"]');
  const viewport = root.querySelector(".explain__viewport");
  let index = 0;
  let speakingExample = null;

  /** يوقف تأثيرات نطق المثال ويعيد شريط الصوت إلى البداية */
  const resetExample = (example) => {
    if (!example) return;
    example.classList.remove("is-playing");
    example.querySelectorAll(".ex-word.is-saying").forEach((w) => w.classList.remove("is-saying"));
    example.querySelector(".explain-play")?.classList.remove("is-speaking");
    const bar = example.querySelector(".ex-audio-track i");
    if (bar) bar.style.width = "0%";
  };

  const paint = (nextIndex, { focus = false } = {}) => {
    index = Math.max(0, Math.min(total - 1, nextIndex));
    if (speakingExample) {
      stopSpeaking();
      resetExample(speakingExample);
      speakingExample = null;
    }
    cards.forEach((card, i) => {
      const on = i === index;
      card.hidden = !on;
      card.classList.toggle("is-on", on);
      card.classList.toggle("is-live", on);
    });
    // إعادة تشغيل حركة الكلمات عند العودة إلى الخطوة نفسها
    const active = cards[index];
    if (active) {
      active.classList.remove("is-live");
      void active.offsetWidth;
      active.classList.add("is-live");
    }
    dots.forEach((dot, i) => {
      dot.classList.toggle("is-on", i === index);
      if (i === index) dot.setAttribute("aria-current", "step");
      else dot.removeAttribute("aria-current");
    });
    count.textContent = `${num(index + 1)} / ${num(total)}`;
    bar.style.width = `${((index + 1) / total) * 100}%`;
    prevBtn.disabled = index === 0;
    nextBtn.disabled = index === total - 1;
    const title = steps[index]?.title;
    status.textContent = title
      ? `${T("الخطوة", "Step")} ${index + 1} ${T("من", "of")} ${total}: ${title}`
      : `${T("الخطوة", "Step")} ${index + 1} ${T("من", "of")} ${total}`;
    if (focus) cards[index]?.focus({ preventScroll: true });
  };

  const go = (dir, opts) => paint(index + dir, opts);

  root.addEventListener("click", (e) => {
    const dot = e.target.closest("[data-step]");
    if (dot) {
      paint(Number(dot.dataset.step));
      return;
    }
    const nav = e.target.closest("[data-nav]");
    if (nav) {
      go(nav.dataset.nav === "next" ? 1 : -1);
      return;
    }
    const play = e.target.closest("[data-say]");
    if (play) {
      const example = play.closest("[data-example]");
      const sentence = play.dataset.say || "";
      const words = example ? [...example.querySelectorAll(".ex-word")] : [];
      const bar = example?.querySelector(".ex-audio-track i");

      if (speakingExample && speakingExample !== example) {
        stopSpeaking();
        resetExample(speakingExample);
      }
      resetExample(example);

      const onEnd = () => {
        play.classList.remove("is-speaking");
        if (example) {
          example.classList.remove("is-playing");
          words.forEach((w) => w.classList.remove("is-saying"));
          if (bar) bar.style.width = "0%";
        }
        if (speakingExample === example) speakingExample = null;
      };

      const ok = speak(sentence, {
        onStart: () => example?.classList.add("is-playing"),
        onBoundary: (event) => {
          if (!example) return;
          const pos = event.charIndex || 0;
          let active = words.find((w) => pos >= +w.dataset.start && pos < +w.dataset.end);
          if (!active) active = words.find((w) => +w.dataset.start >= pos) || words[words.length - 1];
          words.forEach((w) => w.classList.toggle("is-saying", w === active));
          if (bar) bar.style.width = `${Math.min(100, Math.round((pos / Math.max(1, sentence.length)) * 100))}%`;
        },
        onEnd,
      });

      if (ok) {
        play.classList.add("is-speaking");
        if (example) speakingExample = example;
      }
    }
  });

  root.addEventListener("keydown", (e) => {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    const rtl = document.documentElement.dir === "rtl";
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      go(rtl ? 1 : -1);
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      go(rtl ? -1 : 1);
    }
  });

  // السحب على الجوال: حركة أفقية واضحة فقط، حتى لا نعطّل التمرير العمودي
  let start = null;
  viewport.addEventListener("pointerdown", (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    start = { x: e.clientX, y: e.clientY };
  });
  viewport.addEventListener("pointerup", (e) => {
    if (!start) return;
    const dx = e.clientX - start.x;
    const dy = e.clientY - start.y;
    start = null;
    if (Math.abs(dx) < 46 || Math.abs(dx) < Math.abs(dy) * 1.2) return;
    go(dx < 0 ? 1 : -1);
  });
  viewport.addEventListener("pointercancel", () => (start = null));

  paint(0);
  return root;
}
