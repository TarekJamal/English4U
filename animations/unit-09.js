/* ==========================================================================
   Unit 09 — Conditionals · if / wish
   الفكرة البصرية: حجرتا دومينو على طاولة: IF تسقط فتُسقط THEN (شرط يتحقق)،
   وبجانبهما حجر WISH شفاف لا يسقط أبداً رغم ارتجافه (تمنٍّ لم يحدث).
   اللمسات: ضربة إصبع من اليسار، سقوط بإزاحة 150ms، حلقتا صدمة، انضغاط ظل،
   توسّع مخروط الضوء بـ clip-path، ونجمة تتمنى فوق الحجر الشفاف.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CSS = `
  .u9-dom-if, .u9-dom-then, .u9-ghost, .u9-star, .u9-focus, .u9-ring,
  .u9-dust, .u9-spark, .u9-wish, .u9-cone, .u9-lamp,
  .u9-push, .u9-sh-if, .u9-sh-then { transform-box: fill-box; }
  .u9-dom-if, .u9-dom-then { transform-origin: 100% 100%; }
  .u9-ghost { transform-origin: 50% 100%; }
  .u9-star, .u9-focus, .u9-ring, .u9-dust, .u9-spark,
  .u9-wish, .u9-sh-if, .u9-sh-then { transform-origin: 50% 50%; }
  .u9-lamp { transform-origin: 50% 0%; }
`;

const BOKEH = [
  { i: 1, x: 36, y: 58, r: 7, o: 0.16, c: "#F59E0B" },
  { i: 2, x: 84, y: 104, r: 4, o: 0.12, c: "#FDE68A" },
  { i: 3, x: 132, y: 48, r: 3, o: 0.14, c: "#F8FAFC" },
  { i: 4, x: 262, y: 92, r: 6, o: 0.1, c: "#2563EB" },
  { i: 5, x: 314, y: 52, r: 4, o: 0.16, c: "#F59E0B" },
  { i: 6, x: 362, y: 118, r: 8, o: 0.1, c: "#F8FAFC" },
  { i: 7, x: 44, y: 158, r: 5, o: 0.12, c: "#2563EB" },
  { i: 8, x: 250, y: 144, r: 3, o: 0.18, c: "#FDE68A" },
];

const DUST = [
  { i: 1, x: 252, y: 250, dx: -14, dy: -10 },
  { i: 2, x: 260, y: 252, dx: 6, dy: -14 },
  { i: 3, x: 270, y: 248, dx: 18, dy: -6 },
  { i: 4, x: 246, y: 246, dx: -20, dy: -4 },
];

const SPARKS = [
  { i: 1, x: 190, y: 204, dx: -8, dy: -12 },
  { i: 2, x: 192, y: 202, dx: 6, dy: -14 },
  { i: 3, x: 191, y: 206, dx: 12, dy: -4 },
  { i: 4, x: 189, y: 208, dx: -12, dy: -2 },
];

const WISHES = [
  { i: 1, x: 334, y: 168, at: 2.35 },
  { i: 2, x: 300, y: 154, at: 2.5 },
  { i: 3, x: 346, y: 206, at: 2.65 },
  { i: 4, x: 294, y: 214, at: 2.8 },
];

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#16202F"/>
    </linearGradient>
    <linearGradient id="${p}-table" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#5B4026"/>
      <stop offset=".28" stop-color="#46301C"/>
      <stop offset="1" stop-color="#2E1F12"/>
    </linearGradient>
    <linearGradient id="${p}-if" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#60A5FA"/>
      <stop offset=".5" stop-color="#2563EB"/>
      <stop offset="1" stop-color="#1D4ED8"/>
    </linearGradient>
    <linearGradient id="${p}-then" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FCD34D"/>
      <stop offset=".5" stop-color="#F59E0B"/>
      <stop offset="1" stop-color="#D97706"/>
    </linearGradient>
    <radialGradient id="${p}-warm" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#F59E0B" stop-opacity=".22"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-cone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FDE68A" stop-opacity=".34"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${p}-star" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FEF3C7"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · الجدار -->
  <rect width="400" height="300" fill="url(#${p}-wall)"/>
  <g stroke="#F8FAFC" stroke-width="1" opacity=".05">
    <path d="M0 44 H400"/>
    <path d="M0 150 H400"/>
    <path d="M72 0 V238"/>
    <path d="M328 0 V238"/>
  </g>

  <!-- بوكيه بسرعتين (parallax) -->
  <g class="u9-bokehA" fill="#F59E0B">
    ${BOKEH.slice(0, 4)
      .map((b) => `<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${b.c}" opacity="${b.o}"/>`)
      .join("")}
  </g>
  <g class="u9-bokehB" fill="#2563EB">
    ${BOKEH.slice(4)
      .map((b) => `<circle cx="${b.x}" cy="${b.y}" r="${b.r}" fill="${b.c}" opacity="${b.o}"/>`)
      .join("")}
  </g>

  <!-- هالة دافئة خلف الحجارة -->
  <ellipse cx="216" cy="182" rx="150" ry="92" fill="url(#${p}-warm)"/>

  <!-- L1 · الطاولة -->
  <rect y="238" width="400" height="62" fill="url(#${p}-table)"/>
  <rect y="238" width="400" height="2.2" fill="#F59E0B" opacity=".34"/>
  <g stroke="#F59E0B" stroke-width="1" fill="none" opacity=".08">
    <path d="M-10 256 q90 6 180 0 t240 2"/>
    <path d="M-10 272 q110 -8 210 2 t210 -4"/>
    <path d="M-10 290 q80 8 170 1 t250 3"/>
  </g>
  <rect y="288" width="400" height="12" fill="#231710"/>
  <path d="M0 288 H400" stroke="#F59E0B" stroke-width="1" opacity=".16"/>

  <!-- L2 · مخروط ضوء المصباح -->
  <g class="u9-cone" style="clip-path: polygon(20% 0%, 80% 0%, 94% 100%, 6% 100%)">
    <path d="M192 44 L208 44 L360 300 L40 300 Z" fill="url(#${p}-cone)"/>
  </g>
  <g class="u9-lamp">
    <path d="M200 0 V27" stroke="#64748B" stroke-width="2"/>
    <path d="M185 40 L215 40 L208.4 27 L191.6 27 Z" fill="#334155"/>
    <path d="M185 40 L215 40" stroke="#475569" stroke-width="2"/>
    <ellipse cx="200" cy="40" rx="15" ry="3.2" fill="#FCD34D" opacity=".85"/>
    <circle cx="200" cy="42" r="3.4" fill="#FEF3C7"/>
    <ellipse cx="200" cy="45" rx="24" ry="5.4" fill="#FDE68A" opacity=".16"/>
  </g>

  <!-- L3 · ظلال الحجارة -->
  <ellipse class="u9-sh-if" cx="140" cy="253" rx="15" ry="3.4" fill="#0B1220" opacity=".4"/>
  <ellipse class="u9-sh-then" cx="198" cy="253" rx="15" ry="3.4" fill="#0B1220" opacity=".4"/>
  <ellipse cx="316" cy="253" rx="12" ry="3" fill="#0B1220" opacity=".18"/>

  <!-- L4 · حجر IF -->
  <g class="u9-dom-if">
    <g transform="translate(140,252)">
      <rect x="-9" y="-64" width="18" height="64" rx="3.5" fill="url(#${p}-if)"/>
      <rect x="-9" y="-64" width="18" height="64" rx="3.5" fill="none" stroke="#F8FAFC" stroke-width="1" opacity=".28"/>
      <path d="M-9 -32 h18" stroke="#F8FAFC" stroke-width="1.2" opacity=".4"/>
      <text x="0" y="-44" text-anchor="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" letter-spacing=".4" fill="#F8FAFC">IF</text>
      <circle cx="-2.6" cy="-21" r="2" fill="#F8FAFC" opacity=".92"/>
      <circle cx="2.6" cy="-21" r="2" fill="#F8FAFC" opacity=".92"/>
      <circle cx="0" cy="-13" r="2" fill="#F8FAFC" opacity=".92"/>
    </g>
  </g>

  <!-- L4 · حجر THEN -->
  <g class="u9-dom-then">
    <g transform="translate(198,252)">
      <rect x="-9" y="-64" width="18" height="64" rx="3.5" fill="url(#${p}-then)"/>
      <rect x="-9" y="-64" width="18" height="64" rx="3.5" fill="none" stroke="#F8FAFC" stroke-width="1" opacity=".34"/>
      <path d="M-9 -32 h18" stroke="#F8FAFC" stroke-width="1.2" opacity=".5"/>
      <text x="0" y="-44" text-anchor="middle" font-family="Inter, sans-serif" font-size="6" font-weight="800" letter-spacing=".2" fill="#1E293B">THEN</text>
      <path d="M-3.4 -21 l2.4 2.4 4.4 -5" fill="none" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity=".8"/>
      <circle cx="0" cy="-12" r="2" fill="#1E293B" opacity=".45"/>
    </g>
  </g>

  <!-- L5 · حجر WISH الشفاف: لا يسقط -->
  <g class="u9-ghost">
    <g transform="translate(316,252)">
      <rect x="-9" y="-64" width="18" height="64" rx="3.5" fill="#F8FAFC" fill-opacity=".06" stroke="#F8FAFC" stroke-opacity=".5" stroke-width="1.4" stroke-dasharray="4 3"/>
      <path d="M-9 -32 h18" stroke="#F8FAFC" stroke-width="1" opacity=".28"/>
      <text x="0" y="-45" text-anchor="middle" font-family="Inter, sans-serif" font-size="5.4" font-weight="800" letter-spacing=".2" fill="#F8FAFC" opacity=".72">WISH</text>
      <path d="M0 -22 l1.8 3.4 3.8 .5 -2.8 2.6 .7 3.7 -3.5 -1.9 -3.5 1.9 .7 -3.7 -2.8 -2.6 3.8 -.5 z" fill="#FDE68A" opacity=".55"/>
    </g>
  </g>

  <!-- نجمة الأمنية -->
  <circle cx="316" cy="172" r="17" fill="url(#${p}-star)" opacity=".55"/>
  <g class="u9-star">
    <g transform="translate(316,172)">
      <path d="M0 -8 L2 -2 L8 0 L2 2 L0 8 L-2 2 L-8 0 L-2 -2 Z" fill="#FDE68A"/>
    </g>
  </g>

  <!-- بريق حول الحجر الشفاف -->
  ${WISHES.map(
    (w) => `<circle class="u9-wish u9-wish-${w.i}" cx="${w.x}" cy="${w.y}" r="1.7" fill="#FDE68A" opacity="0"/>`
  ).join("")}

  <!-- إطار تركيز على wish -->
  <rect class="u9-focus" x="296" y="176" width="40" height="82" rx="9" fill="none" stroke="#2563EB" stroke-width="2" stroke-dasharray="5 4" opacity="0"/>

  <!-- L6 · الإصبع يدفع -->
  <g class="u9-push">
    <g transform="translate(58,214)">
      <rect x="-260" y="-8" width="252" height="16" rx="8" fill="#2563EB"/>
      <path d="M-252 -4 H-22" stroke="#1D4ED8" stroke-width="2" opacity=".55"/>
      <rect x="-16" y="-9" width="10" height="18" rx="4" fill="#1D4ED8"/>
      <circle cx="0" cy="0" r="8.5" fill="#F5C39B"/>
      <rect x="6" y="-3.2" width="16" height="6.4" rx="3.2" fill="#F5C39B"/>
    </g>
  </g>

  <!-- L7 · صدمات وغبار -->
  <circle class="u9-ring-if" cx="190" cy="204" r="14" fill="none" stroke="#FDE68A" stroke-width="2" opacity="0"/>
  <circle class="u9-ring-then" cx="256" cy="244" r="18" fill="none" stroke="#FDE68A" stroke-width="2.2" opacity="0"/>
  ${DUST.map(
    (d) => `<circle class="u9-dust u9-dust-${d.i}" cx="${d.x}" cy="${d.y}" r="2.6" fill="#D9A96B" opacity="0"/>`
  ).join("")}
  ${SPARKS.map(
    (s) => `<circle class="u9-spark u9-spark-${s.i}" cx="${s.x}" cy="${s.y}" r="2" fill="#FEF3C7" opacity="0"/>`
  ).join("")}`;
}

const steps = [
  /* -------------------- parallax: بوكيه بسرعتين -------------------- */
  { at: 0, target: ".u9-bokehA", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-24px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u9-bokehB", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(30px)" }], options: { duration: 5, easing: "linear" } },

  /* -------------------- المصباح يتمايل والضوء يخفق -------------------- */
  {
    at: 0.1,
    target: ".u9-lamp",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(1.3deg)" }],
    options: { duration: 1.8, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0,
    target: ".u9-cone",
    keyframes: [{ opacity: 0.45 }, { opacity: 0.68 }],
    options: { duration: 1.4, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },

  /* -------------------- الحجارة تدخل بإزاحة 150ms -------------------- */
  ...[0, 1, 2].map((i) => ({
    at: 0.1 + i * 0.15,
    target: [".u9-dom-if", ".u9-dom-then", ".u9-ghost"][i],
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(12px) scale(.96)" },
      { offset: 1, opacity: 1, transform: "translateY(0) scale(1)" },
    ],
    options: { duration: 0.6, easing: SPRING_EASING },
  })),

  /* النجمة تتمنى من البداية */
  {
    at: 0.35,
    target: ".u9-star",
    keyframes: [
      { offset: 0, opacity: 0.55, transform: "scale(.75) rotate(0deg)" },
      { offset: 0.5, opacity: 1, transform: "scale(1.14) rotate(18deg)" },
      { offset: 1, opacity: 0.8, transform: "scale(1) rotate(36deg)" },
    ],
    options: { duration: 1.1, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },

  /* -------------------- الإصبع: تراجع ثم دفع -------------------- */
  {
    at: 0.55,
    target: ".u9-push",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateX(-16px)" },
      { offset: 0.1, opacity: 1, transform: "translateX(0)" },
      { offset: 0.3, transform: "translateX(-7px)", easing: BASE_EASING },
      { offset: 0.52, transform: "translateX(50px)", easing: BASE_EASING },
      { offset: 0.62, transform: "translateX(50px)" },
      { offset: 0.84, transform: "translateX(0)", easing: SPRING_EASING },
      { offset: 1, transform: "translateX(0)" },
    ],
    options: { duration: 1.05 },
  },

  /* -------------------- IF تسقط -------------------- */
  {
    at: 1.13,
    target: ".u9-dom-if",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)" },
      { offset: 0.8, transform: "rotate(72deg)", easing: BASE_EASING },
      { offset: 1, transform: "rotate(78deg)", easing: BASE_EASING },
    ],
    options: { duration: 0.6 },
  },
  {
    at: 1.13,
    target: ".u9-sh-if",
    keyframes: [
      { offset: 0, opacity: 0.4, transform: "scaleX(1)" },
      { offset: 1, opacity: 0.2, transform: "scaleX(1.55)" },
    ],
    options: { duration: 0.6, easing: BASE_EASING },
  },
  {
    at: 1.4,
    target: ".u9-ring-if",
    keyframes: [
      { offset: 0, opacity: 0.9, transform: "scale(.45)" },
      { offset: 1, opacity: 0, transform: "scale(1.45)" },
    ],
    options: { duration: 0.55, easing: BASE_EASING },
  },
  ...SPARKS.map((s, i) => ({
    at: 1.4 + i * 0.04,
    target: `.u9-spark-${s.i}`,
    keyframes: [
      { offset: 0, opacity: 1, transform: "translate(0,0) scale(1)" },
      { offset: 1, opacity: 0, transform: `translate(${s.dx}px, ${s.dy}px) scale(.35)` },
    ],
    options: { duration: 0.62, easing: BASE_EASING },
  })),

  /* -------------------- THEN تسقط: تسلسل السبب -------------------- */
  {
    at: 1.41,
    target: ".u9-dom-then",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)" },
      { offset: 0.78, transform: "rotate(70deg)", easing: BASE_EASING },
      { offset: 1, transform: "rotate(77deg)", easing: BASE_EASING },
    ],
    options: { duration: 0.58 },
  },
  {
    at: 1.41,
    target: ".u9-sh-then",
    keyframes: [
      { offset: 0, opacity: 0.4, transform: "scaleX(1)" },
      { offset: 1, opacity: 0.18, transform: "scaleX(1.6)" },
    ],
    options: { duration: 0.58, easing: BASE_EASING },
  },
  {
    at: 1.98,
    target: ".u9-ring-then",
    keyframes: [
      { offset: 0, opacity: 0.85, transform: "scale(.4)" },
      { offset: 1, opacity: 0, transform: "scale(1.5)" },
    ],
    options: { duration: 0.6, easing: BASE_EASING },
  },
  ...DUST.map((d, i) => ({
    at: 2 + i * 0.05,
    target: `.u9-dust-${d.i}`,
    keyframes: [
      { offset: 0, opacity: 0.75, transform: "translate(0,0) scale(.6)" },
      { offset: 1, opacity: 0, transform: `translate(${d.dx}px, ${d.dy}px) scale(1.3)` },
    ],
    options: { duration: 0.8, easing: BASE_EASING },
  })),

  /* الضوء يتسع لحظة تحقق الشرط (مورف) */
  {
    at: 1.41,
    target: ".u9-cone",
    keyframes: [
      { clipPath: "polygon(20% 0%, 80% 0%, 94% 100%, 6% 100%)" },
      { clipPath: "polygon(-3% 0%, 103% 0%, 124% 100%, -24% 100%)" },
    ],
    options: { duration: 0.9, easing: BASE_EASING },
  },

  /* -------------------- WISH تبقى واقفة -------------------- */
  {
    at: 2.4,
    target: ".u9-ghost",
    keyframes: [{ transform: "rotate(-1.8deg)" }, { transform: "rotate(1.8deg)" }],
    options: { duration: 0.65, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
  ...WISHES.map((w) => ({
    at: w.at,
    target: `.u9-wish-${w.i}`,
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.3)" },
      { offset: 0.45, opacity: 1, transform: "scale(1.35)" },
      { offset: 1, opacity: 0, transform: "scale(.2)" },
    ],
    options: { duration: 0.8, easing: BASE_EASING },
  })),
  {
    at: 2.9,
    target: ".u9-focus",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.96)" },
      { offset: 0.35, opacity: 0.95, transform: "scale(1.04)" },
      { offset: 0.7, opacity: 0.4, transform: "scale(1)" },
      { offset: 1, opacity: 0, transform: "scale(1.02)" },
    ],
    options: { duration: 0.95, iterations: 2, easing: BASE_EASING },
  },
];

export const scene = {
  id: "conditionals",
  kicker: "Conditionals · if / wish",
  titleAr: "IF تُسقط THEN، وWISH لا تسقط",
  sentence: "If you push it, it will fall.",
  translationAr: "إن دفعتها ستسقط: الشرط أولاً ثم النتيجة. أما wish فحجر شفاف لا يسقط أبداً — احتمال لم يحدث.",
  badge: "if + present · will + base",
  duration: 5,
  captionAt: 0.95,
  wordStep: 0.35,
  glosses: ["إذا", "أنت", "تدفع", "الـ(الشيء)", "هو/هي", "سوف", "يسقط"],
  hotspots: [
    { target: ".u9-dom-if", gloss: "if = إذا", speak: "if" },
    { target: ".u9-dom-then", gloss: "will fall = سيسقط", speak: "will fall" },
    { target: ".u9-push", gloss: "push = يدفع", speak: "push" },
  ],
  cues: [
    { at: 2.0, type: "flash" },
    { at: 2.0, type: "shake" },
  ],
  render,
  steps,
};

export default scene;

