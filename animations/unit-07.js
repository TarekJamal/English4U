/* ==========================================================================
   Unit 07 — Modals · الأفعال الناقصة (can / should / must)
   الفكرة البصرية: ثلاث بوابات في صالة واحدة؛ كل بوابة تشرح قوة مختلفة:
   CAN تفتح نفسها بضوء أخضر (قدرة/إذن)، SHOULD تُدفع بلطف بأسهم كهرمانية
   (نصيحة)، MUST لا تُفتح إلا ببطاقة هوية (إلزام). شخص يمشي أمامها بالترتيب.
   اللمسات: ظهور البوابات بإزاحة 150ms، أشرعة تنزلق، شعاع يتمدد بـ clip-path،
   قفل ينبض، بطاقة ترتفع، وشخص يمشي بخطوتين متعاكستين.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CSS = `
  .u7-gate, .u7-shutter, .u7-sign, .u7-beam, .u7-flare, .u7-check,
  .u7-push, .u7-lock, .u7-shackle, .u7-lockring, .u7-card, .u7-leak,
  .u7-walk, .u7-wbob, .u7-legL, .u7-legR, .u7-armL, .u7-armR, .u7-head,
  .u7-mote { transform-box: fill-box; }
  .u7-sign { transform-origin: 50% 0%; }
  .u7-wbob { transform-origin: 50% 100%; }
  .u7-legL, .u7-legR, .u7-armL, .u7-armR { transform-origin: 50% 0%; }
  .u7-head { transform-origin: 50% 100%; }
  .u7-shackle { transform-origin: 50% 100%; }
  .u7-lockring, .u7-check, .u7-push, .u7-card, .u7-flare, .u7-mote { transform-origin: 50% 50%; }
  .u7-beam { transform-origin: 50% 0%; }
`;

const GATES = [
  {
    n: 1,
    cx: 76,
    label: "CAN",
    accent: "#10B981",
    deep: "#047857",
    ink: "#F8FAFC",
  },
  {
    n: 2,
    cx: 200,
    label: "SHOULD",
    accent: "#F59E0B",
    deep: "#B45309",
    ink: "#1E293B",
  },
  {
    n: 3,
    cx: 324,
    label: "MUST",
    accent: "#EF4444",
    deep: "#B91C1C",
    ink: "#F8FAFC",
  },
];

const MOTES = [
  { x: 30, y: 64, r: 1.6, d: 0 },
  { x: 96, y: 38, r: 1.2, d: 0.3 },
  { x: 148, y: 88, r: 1.8, d: 0.6 },
  { x: 214, y: 52, r: 1.3, d: 0.9 },
  { x: 268, y: 82, r: 1.6, d: 1.2 },
  { x: 344, y: 44, r: 1.4, d: 1.5 },
  { x: 372, y: 94, r: 1.2, d: 1.8 },
  { x: 58, y: 108, r: 1.1, d: 2.1 },
];

/* بوابة واحدة: إطار غائر، شعاع خلفي، شراع، لافتة، وأحياناً قفل */
function gateMarkup(p, g) {
  const x = g.cx;
  const chevrons =
    g.n === 2
      ? [0, 1, 2]
          .map(
            (i) => `<g class="u7-push u7-push-${i}" opacity="0">
        <path d="M${x - 54 + i * 9} 172 l7 7 -7 7" fill="none" stroke="${g.accent}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
      </g>`
          )
          .join("")
      : "";

  const lock =
    g.n === 3
      ? `<g class="u7-lock">
          <g class="u7-shackle">
            <path d="M${x - 4} 170 v-5 a4 4 0 0 1 8 0 v5" fill="none" stroke="${g.accent}" stroke-width="2.4" stroke-linecap="round"/>
          </g>
          <rect x="${x - 7.5}" y="169" width="15" height="12" rx="2.6" fill="${g.accent}"/>
          <circle cx="${x}" cy="174.4" r="1.7" fill="#1E293B"/>
          <circle class="u7-lockring" cx="${x}" cy="173" r="14" fill="none" stroke="${g.accent}" stroke-width="2" opacity="0"/>
        </g>`
      : "";

  const card =
    g.n === 3
      ? `<g class="u7-card" opacity="0">
          <rect x="${x - 14}" y="186" width="28" height="18" rx="3.2" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
          <rect x="${x - 14}" y="186" width="5" height="18" rx="2.5" fill="${g.accent}"/>
          <circle cx="${x - 4}" cy="193" r="2.4" fill="#94A3B8"/>
          <rect x="${x - 0.6}" y="190.4" width="10" height="1.8" rx=".9" fill="#CBD5E1"/>
          <rect x="${x - 0.6}" y="194.2" width="7" height="1.6" rx=".8" fill="#E2E8F0"/>
        </g>`
      : "";

  const check =
    g.n === 1
      ? `<g class="u7-check" opacity="0">
          <circle cx="${x + 27}" cy="95" r="6.4" fill="#10B981" stroke="#F8FAFC" stroke-width="1.4"/>
          <path d="M${x + 24.2} 95 l2 2 3.4 -4" fill="none" stroke="#F8FAFC" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        </g>`
      : "";

  return `
  <!-- بوابة ${g.n} · ${g.label} -->
  <g class="u7-gate u7-g${g.n}">
    <rect x="${x - 34}" y="118" width="68" height="98" rx="11" fill="#0B1220" opacity=".6"/>
    <rect x="${x - 31}" y="121" width="62" height="95" rx="9" fill="#0F172A"/>

    <g class="u7-beam" style="clip-path: polygon(45% 0%, 55% 0%, 57% 100%, 43% 100%)">
      <path d="M${x - 27} 126 L${x + 27} 126 L${x + 42} 244 L${x - 42} 244 Z" fill="url(#${p}-beam-${g.n})"/>
    </g>
    <g class="u7-flare" opacity="0">
      <ellipse cx="${x}" cy="238" rx="34" ry="9" fill="${g.accent}" opacity=".3"/>
    </g>

    <g clip-path="url(#${p}-slot-${g.n})">
    <g class="u7-shutter">
      <rect x="${x - 26}" y="127" width="52" height="87" rx="5" fill="url(#${p}-door)"/>
      <rect x="${x - 21}" y="133" width="42" height="32" rx="3" fill="#0B1220" opacity=".22"/>
      <rect x="${x - 21}" y="171" width="42" height="37" rx="3" fill="#0B1220" opacity=".16"/>
      <path d="M${x - 26} 127 v87" stroke="#F8FAFC" stroke-width="0.9" opacity=".16"/>
      <circle cx="${x + 17}" cy="176" r="2.4" fill="${g.accent}"/>
      ${lock}
    </g>
    </g>

    <!-- تسريب ضوء من تحت الباب -->
    <g class="u7-leak" opacity="0">
      <rect x="${x - 24}" y="213.4" width="48" height="2.4" rx="1.2" fill="${g.accent}"/>
    </g>

    ${chevrons}
    ${card}

    <g class="u7-sign u7-sign-${g.n}">
      <rect x="${x - 18}" y="86" width="2.4" height="11" fill="#475569"/>
      <rect x="${x + 15.6}" y="86" width="2.4" height="11" fill="#475569"/>
      <rect x="${x - 31}" y="96" width="62" height="17" rx="8.5" fill="${g.accent}"/>
      <rect x="${x - 31}" y="96" width="62" height="17" rx="8.5" fill="none" stroke="${g.deep}" stroke-width="1" opacity=".55"/>
      <text x="${x}" y="108.2" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="800" letter-spacing=".7" fill="${g.ink}">${g.label}</text>
      ${check}
    </g>
  </g>`;
}

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#24344A"/>
      <stop offset=".62" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#172033"/>
    </linearGradient>
    <linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#111C2E"/>
      <stop offset="1" stop-color="#0B1220"/>
    </linearGradient>
    <linearGradient id="${p}-door" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#44607F"/>
      <stop offset=".5" stop-color="#334155"/>
      <stop offset="1" stop-color="#26364A"/>
    </linearGradient>
    ${GATES.map(
      (g) =>
        `<clipPath id="${p}-slot-${g.n}"><rect x="${g.cx - 27}" y="124" width="54" height="90" rx="6"/></clipPath>`
    ).join("")}
    <radialGradient id="${p}-haze" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#F8FAFC" stop-opacity=".2"/>
      <stop offset="1" stop-color="#F8FAFC" stop-opacity="0"/>
    </radialGradient>
    ${GATES.map(
      (g) => `<linearGradient id="${p}-beam-${g.n}" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${g.accent}" stop-opacity=".62"/>
      <stop offset=".55" stop-color="${g.accent}" stop-opacity=".22"/>
      <stop offset="1" stop-color="${g.accent}" stop-opacity="0"/>
    </linearGradient>`
    ).join("")}
    <style>${CSS}</style>
  </defs>

  <!-- L0 · الجدار والأرض -->
  <rect width="400" height="300" fill="url(#${p}-wall)"/>
  <g stroke="#F8FAFC" stroke-width="1" opacity=".05">
    <path d="M20 0 V216"/>
    <path d="M140 0 V216"/>
    <path d="M260 0 V216"/>
    <path d="M380 0 V216"/>
    <path d="M0 58 H400"/>
    <path d="M0 150 H400"/>
  </g>

  <!-- ضباب ضوء متحرك بسرعتين (parallax) -->
  <ellipse class="u7-hazeB" cx="286" cy="64" rx="150" ry="42" fill="url(#${p}-haze)"/>
  <ellipse class="u7-hazeA" cx="96" cy="102" rx="140" ry="38" fill="url(#${p}-haze)"/>

  <!-- L1 · الأرض -->
  <rect y="216" width="400" height="84" fill="url(#${p}-floor)"/>
  <rect y="216" width="400" height="1.6" fill="#F8FAFC" opacity=".13"/>
  <g stroke="#F8FAFC" stroke-width="1" opacity=".06">
    <path d="M-40 300 L150 216"/>
    <path d="M200 300 L200 216"/>
    <path d="M440 300 L250 216"/>
  </g>

  <!-- دواسات عند كل بوابة -->
  ${GATES.map(
    (g) =>
      `<ellipse cx="${g.cx}" cy="223" rx="31" ry="4.4" fill="${g.accent}" opacity=".13"/>
       <ellipse cx="${g.cx}" cy="234" rx="20" ry="2.4" fill="${g.accent}" opacity=".06"/>`
  ).join("")}

  <!-- L2 · البوابات الثلاث -->
  ${GATES.map((g) => gateMarkup(p, g)).join("")}

  <!-- L3 · غبار الضوء -->
  <g fill="#F8FAFC">
    ${MOTES.slice(0, 4)
      .map((m) => `<circle class="u7-moteA" cx="${m.x}" cy="${m.y}" r="${m.r}" opacity=".34"/>`)
      .join("")}
    ${MOTES.slice(4)
      .map((m) => `<circle class="u7-moteB" cx="${m.x}" cy="${m.y}" r="${m.r}" opacity=".26"/>`)
      .join("")}
  </g>

  <!-- L4 · الشخص يمشي أمام البوابات (منظر خلفي) -->
  <g class="u7-walk">
    <g transform="translate(200,284) scale(.84)">
      <ellipse class="u7-wshadow" cx="0" cy="5" rx="17" ry="3.4" fill="#0B1220" opacity=".5"/>
      <g class="u7-wbob">
        <g class="u7-legL"><rect x="-6.4" y="-28" width="5.2" height="28" rx="2.6" fill="#1E293B"/></g>
        <g class="u7-legR"><rect x="1.2" y="-28" width="5.2" height="28" rx="2.6" fill="#334155"/></g>
        <g class="u7-armL"><rect x="-13.4" y="-56" width="4.6" height="23" rx="2.3" fill="#2563EB"/></g>
        <g class="u7-armR"><rect x="8.8" y="-56" width="4.6" height="23" rx="2.3" fill="#2563EB"/></g>
        <path d="M-11 -58 q11 -6 22 0 l3.4 30 q-14.4 5 -28.8 0 z" fill="#2563EB"/>
        <path d="M-11 -58 q11 -6 22 0" fill="none" stroke="#1D4ED8" stroke-width="1.6" opacity=".8"/>
        <g class="u7-head">
          <circle cx="0" cy="-66" r="9" fill="#1E293B"/>
          <path d="M-7.6 -70.4 a8.6 8.6 0 0 1 15.2 0" fill="none" stroke="#F8FAFC" stroke-width="1.1" opacity=".24" stroke-linecap="round"/>
          <path d="M-8.8 -68.4 a8.8 8.8 0 0 1 17.6 0 q-8.8 3.4 -17.6 0z" fill="#0F172A"/>
        </g>
      </g>
    </g>
  </g>`;
}

const steps = [
  /* -------------------- parallax: ضباب بسرعتين -------------------- */
  { at: 0, target: ".u7-hazeA", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-30px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u7-hazeB", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(26px)" }], options: { duration: 5, easing: "linear" } },

  /* غبار يطفو ويتلألأ */
  {
    at: 0,
    target: ".u7-moteA",
    keyframes: [
      { offset: 0, transform: "translate(0,0)", opacity: 0.34 },
      { offset: 0.5, transform: "translate(-9px,-7px)", opacity: 0.14 },
      { offset: 1, transform: "translate(-2px,-13px)", opacity: 0.3 },
    ],
    options: { duration: 2.6, iterations: 2, easing: BASE_EASING },
  },
  {
    at: 0.15,
    target: ".u7-moteB",
    keyframes: [
      { offset: 0, transform: "translate(0,0)", opacity: 0.26 },
      { offset: 0.5, transform: "translate(10px,-6px)", opacity: 0.1 },
      { offset: 1, transform: "translate(3px,-12px)", opacity: 0.24 },
    ],
    options: { duration: 2.6, iterations: 2, easing: BASE_EASING },
  },

  /* -------------------- ظهور البوابات بإزاحة 150ms -------------------- */
  ...[0, 1, 2].map((i) => ({
    at: 0.06 + i * 0.15,
    target: `.u7-g${i + 1}`,
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(12px)" },
      { offset: 1, opacity: 1, transform: "translateY(0)" },
    ],
    options: { duration: 0.62, easing: SPRING_EASING },
  })),

  /* اللافتات تتمايل: حركة ثانوية بثلاث إزاحات */
  ...[0, 1, 2].map((i) => ({
    at: 0.5 + i * 0.15,
    target: `.u7-sign-${i + 1}`,
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(-1.4deg)" }],
    options: { duration: 1.5, iterations: 2, direction: "alternate", easing: BASE_EASING },
  })),

  /* -------------------- CAN: الباب يفتح نفسه -------------------- */
  {
    at: 0.62,
    target: ".u7-g1 .u7-shutter",
    keyframes: [{ transform: "translateY(0)" }, { transform: "translateY(-92px)" }],
    options: { duration: 0.64, easing: SPRING_EASING },
  },
  {
    at: 0.78,
    target: ".u7-g1 .u7-beam",
    keyframes: [
      { clipPath: "polygon(45% 0%, 55% 0%, 57% 100%, 43% 100%)", opacity: 0.85 },
      { clipPath: "polygon(-8% 0%, 108% 0%, 132% 100%, -32% 100%)", opacity: 1 },
    ],
    options: { duration: 0.9, easing: BASE_EASING },
  },
  {
    at: 0.88,
    target: ".u7-g1 .u7-flare",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.6)" },
      { offset: 0.55, opacity: 0.9, transform: "scale(1.05)" },
      { offset: 1, opacity: 0.45, transform: "scale(1)" },
    ],
    options: { duration: 0.9, easing: BASE_EASING },
  },
  {
    at: 0.9,
    target: ".u7-g1 .u7-leak",
    keyframes: [{ opacity: 0 }, { opacity: 0.8 }],
    options: { duration: 0.45, easing: BASE_EASING },
  },
  {
    at: 0.98,
    target: ".u7-check",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.2) rotate(-14deg)" },
      { offset: 0.7, opacity: 1, transform: "scale(1.16) rotate(4deg)" },
      { offset: 1, opacity: 1, transform: "scale(1) rotate(0deg)" },
    ],
    options: { duration: 0.6, easing: SPRING_EASING },
  },

  /* -------------------- SHOULD: دفعة لطيفة دون فتح -------------------- */
  ...[0, 1, 2].map((i) => ({
    at: 1.34 + i * 0.15,
    target: `.u7-g2 .u7-push-${i}`,
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateX(0)" },
      { offset: 0.45, opacity: 0.95, transform: "translateX(8px)" },
      { offset: 1, opacity: 0, transform: "translateX(13px)" },
    ],
    options: { duration: 0.58, easing: BASE_EASING },
  })),
  {
    at: 1.6,
    target: ".u7-g2 .u7-shutter",
    keyframes: [
      { offset: 0, transform: "translateX(0)" },
      { offset: 0.35, transform: "translateX(3px)" },
      { offset: 1, transform: "translateX(0)" },
    ],
    options: { duration: 0.55, easing: SPRING_EASING },
  },
  {
    at: 1.64,
    target: ".u7-g2 .u7-leak",
    keyframes: [{ opacity: 0 }, { opacity: 0.45 }],
    options: { duration: 0.5, easing: BASE_EASING },
  },

  /* -------------------- MUST: لا يفتح إلا ببطاقة -------------------- */
  {
    at: 2.05,
    target: ".u7-card",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(28px) scale(.7) rotate(-9deg)" },
      { offset: 0.55, opacity: 1, transform: "translateY(0) scale(1.02) rotate(0deg)", easing: SPRING_EASING },
      { offset: 0.78, opacity: 1, transform: "translateY(-2px) scale(1) rotate(-1.5deg)" },
      { offset: 1, opacity: 1, transform: "translateY(0) scale(1) rotate(0deg)" },
    ],
    options: { duration: 0.95, easing: BASE_EASING },
  },
  {
    at: 2.34,
    target: ".u7-lockring",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.8)" },
      { offset: 0.45, opacity: 0.9, transform: "scale(1.12)" },
      { offset: 1, opacity: 0, transform: "scale(1.45)" },
    ],
    options: { duration: 0.62, iterations: 2, easing: BASE_EASING },
  },
  {
    at: 2.56,
    target: ".u7-shackle",
    keyframes: [
      { offset: 0, transform: "translateY(0) rotate(0deg)" },
      { offset: 0.6, transform: "translateY(-3.4px) rotate(-13deg)", easing: SPRING_EASING },
      { offset: 1, transform: "translateY(-3px) rotate(-10deg)" },
    ],
    options: { duration: 0.42 },
  },
  {
    at: 2.72,
    target: ".u7-g3 .u7-shutter",
    keyframes: [{ transform: "translateY(0)" }, { transform: "translateY(-92px)" }],
    options: { duration: 0.7, easing: SPRING_EASING },
  },
  {
    at: 2.84,
    target: ".u7-g3 .u7-beam",
    keyframes: [
      { clipPath: "polygon(45% 0%, 55% 0%, 57% 100%, 43% 100%)", opacity: 0.85 },
      { clipPath: "polygon(-8% 0%, 108% 0%, 132% 100%, -32% 100%)", opacity: 1 },
    ],
    options: { duration: 0.9, easing: BASE_EASING },
  },
  {
    at: 2.94,
    target: ".u7-g3 .u7-flare",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.6)" },
      { offset: 0.55, opacity: 0.95, transform: "scale(1.05)" },
      { offset: 1, opacity: 0.5, transform: "scale(1)" },
    ],
    options: { duration: 0.9, easing: BASE_EASING },
  },
  {
    at: 2.96,
    target: ".u7-g3 .u7-leak",
    keyframes: [{ opacity: 0 }, { opacity: 0.85 }],
    options: { duration: 0.45, easing: BASE_EASING },
  },
  /* -------------------- المشي: خطوتان متعاكستان + تأرجح -------------------- */
  {
    at: 0.05,
    target: ".u7-walk",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translate(-168px, 0) scale(.96)" },
      { offset: 0.07, opacity: 1, transform: "translate(-150px, 0) scale(.98)" },
      { offset: 1, opacity: 1, transform: "translate(152px, 0) scale(1)" },
    ],
    options: { duration: 4.15, easing: "linear" },
  },
  {
    at: 0.12,
    target: ".u7-wbob",
    keyframes: [{ transform: "translateY(0)" }, { transform: "translateY(-1.9px)" }],
    options: { duration: 0.32, iterations: 13, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.12,
    target: ".u7-legL",
    keyframes: [{ transform: "rotate(-15deg)" }, { transform: "rotate(15deg)" }],
    options: { duration: 0.34, iterations: 12, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.12,
    target: ".u7-legR",
    keyframes: [{ transform: "rotate(15deg)" }, { transform: "rotate(-15deg)" }],
    options: { duration: 0.34, iterations: 12, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.12,
    target: ".u7-armL",
    keyframes: [{ transform: "rotate(11deg)" }, { transform: "rotate(-11deg)" }],
    options: { duration: 0.34, iterations: 12, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.12,
    target: ".u7-armR",
    keyframes: [{ transform: "rotate(-11deg)" }, { transform: "rotate(11deg)" }],
    options: { duration: 0.34, iterations: 12, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 2.3,
    target: ".u7-head",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)" },
      { offset: 0.4, transform: "rotate(7deg)" },
      { offset: 1, transform: "rotate(0deg)" },
    ],
    options: { duration: 1.2, easing: BASE_EASING },
  },
];

export const scene = {
  id: "modals",
  kicker: "Modals · الأفعال الناقصة",
  titleAr: "ثلاث بوابات، ثلاث درجات من القوة",
  sentence: "You can sit, you should rest, but you must stop.",
  translationAr: "تستطيع الجلوس، ويُستحسن أن ترتاح، لكن عليك التوقف — can قدرة، should نصيحة، must إلزام.",
  badge: "can · should · must",
  duration: 5,
  captionAt: 0.95,
  wordStep: 0.35,
  glosses: ["أنت", "تستطيع", "تجلس", "أنت", "ينبغي", "تستريح", "لكن", "أنت", "يجب", "تقف"],
  hotspots: [
    { target: ".u7-sign-1", gloss: "can = قدرة", speak: "can" },
    { target: ".u7-sign-2", gloss: "should = نصيحة", speak: "should" },
    { target: ".u7-sign-3", gloss: "must = إلزام", speak: "must" },
  ],
  cues: [
    { at: 0.95, type: "flash" },
    { at: 2.7, type: "shake" },
  ],
  render,
  steps,
};

export default scene;
