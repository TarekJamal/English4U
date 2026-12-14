/* ==========================================================================
   Unit 12 — Comparatives · taller than
   الفكرة البصرية: نافذة عند الغروب، نبتتان في أصيصين على الحافة تنموان
   بمعدّلين مختلفين؛ مسطرة على اليمين وعلامتان ذهبيتان وخطّان متقطّعان
   يثبتان الفرق، وقوس «taller than» يرسم الفرق بين القمّتين.
   اللمسات: ساقان تنموان من التربة، أوراق تتفتّح بإزاحة، خفقان أجنحة نحلة،
   ومورف clip-path للضوء المسكوب على الحافة ولقضيب القياس.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CSS = `
  .u12-window, .u12-sill, .u12-halo, .u12-sun, .u12-sunglow, .u12-rays,
  .u12-star1, .u12-star2, .u12-cloudA, .u12-cloudB, .u12-moteA, .u12-moteB,
  .u12-guideA, .u12-guideB, .u12-ruler, .u12-beam, .u12-patch,
  .u12-potA, .u12-potB, .u12-stemA, .u12-stemB,
  .u12-leafA1, .u12-leafA2, .u12-leafA3,
  .u12-leafB1, .u12-leafB2, .u12-leafB3, .u12-leafB4, .u12-leafB5,
  .u12-bracket, .u12-arrowTop, .u12-label, .u12-bee,
  .u12-wingL, .u12-wingR, .u12-spark1, .u12-spark2, .u12-potGlow { transform-box: fill-box; }
  .u12-window, .u12-halo, .u12-sun, .u12-sunglow, .u12-rays, .u12-star1,
  .u12-star2, .u12-cloudA, .u12-cloudB, .u12-moteA, .u12-moteB, .u12-beam,
  .u12-patch, .u12-leafA1, .u12-leafA2, .u12-leafA3, .u12-leafB1,
  .u12-leafB2, .u12-leafB3, .u12-leafB4, .u12-leafB5, .u12-arrowTop,
  .u12-label, .u12-bee, .u12-spark1, .u12-spark2,
  .u12-potGlow { transform-origin: 50% 50%; }
  .u12-sill, .u12-potA, .u12-potB { transform-origin: 50% 100%; }
  .u12-stemA, .u12-stemB, .u12-bracket { transform-origin: 50% 100%; }
  .u12-guideA, .u12-guideB { transform-origin: 0% 50%; }
  .u12-wingL, .u12-wingR { transform-origin: 50% 100%; }
`;

const MOTES = [
  { x: 74, y: 158, r: 1.3 },
  { x: 128, y: 132, r: 1.1 },
  { x: 186, y: 176, r: 1.4 },
  { x: 232, y: 150, r: 1 },
  { x: 274, y: 190, r: 1.3 },
  { x: 312, y: 156, r: 1.1 },
  { x: 96, y: 214, r: 1.2 },
  { x: 206, y: 218, r: 1 },
];

const LEAVES_A = [
  { cls: "A1", x: 151, y: 198, rot: -10, flip: false },
  { cls: "A2", x: 149, y: 188, rot: -8, flip: true },
  { cls: "A3", x: 150, y: 176, rot: -48, flip: false },
];

const LEAVES_B = [
  { cls: "B1", x: 259, y: 202, rot: -6, flip: false },
  { cls: "B2", x: 257, y: 190, rot: -8, flip: true },
  { cls: "B3", x: 259, y: 176, rot: -14, flip: false },
  { cls: "B4", x: 257, y: 158, rot: -6, flip: true },
  { cls: "B5", x: 258, y: 142, rot: -52, flip: false },
];

const TICKS = Array.from({ length: 17 }, (_, i) => {
  const y = 112 + i * 8;
  const long = i % 2 === 0;
  return `<path d="M333 ${y} h${long ? 5.4 : 3}" stroke="#64748B" stroke-width="1"/>`;
}).join("");

const leafMarkup = (leaf, color) => `
  <g class="u12-leaf${leaf.cls}">
    <g transform="translate(${leaf.x},${leaf.y}) scale(${leaf.flip ? -1 : 1},1) rotate(${leaf.rot})">
      <path d="M0 0 C7 -5 15 -4 19 2 C14 8 5 8 0 0 Z" fill="${color}"/>
      <path d="M1 0 C7 -1 13 0 17.6 1.8" fill="none" stroke="#065F46" stroke-width=".8" opacity=".5"/>
    </g>
  </g>`;

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#131C29"/>
    </linearGradient>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E3A8A"/>
      <stop offset=".46" stop-color="#2563EB"/>
      <stop offset=".82" stop-color="#F59E0B"/>
      <stop offset="1" stop-color="#FDE68A"/>
    </linearGradient>
    <linearGradient id="${p}-sill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#41597A"/>
      <stop offset="1" stop-color="#2A3B52"/>
    </linearGradient>
    <linearGradient id="${p}-potA" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#60A5FA"/>
      <stop offset="1" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="${p}-potB" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FCD34D"/>
      <stop offset="1" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="${p}-beam" x1="0" y1="1" x2="0" y2="0">
      <stop offset="0" stop-color="#F59E0B" stop-opacity=".7"/>
      <stop offset="1" stop-color="#FDE68A" stop-opacity=".2"/>
    </linearGradient>
    <radialGradient id="${p}-sunglow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FEF3C7" stop-opacity=".85"/>
      <stop offset=".55" stop-color="#FDE68A" stop-opacity=".4"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}-halo" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#F59E0B" stop-opacity=".22"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="${p}-pane">
      <rect x="46" y="28" width="308" height="220" rx="14"/>
    </clipPath>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · جدار الغرفة -->
  <rect width="400" height="300" fill="url(#${p}-wall)"/>
  <g stroke="#F8FAFC" stroke-width="1" opacity=".045">
    <path d="M0 56 H400"/><path d="M0 232 H400"/>
    <path d="M18 0 V300"/><path d="M382 0 V300"/>
  </g>

  <!-- هالة النافذة على الجدار -->
  <ellipse class="u12-halo" cx="200" cy="140" rx="190" ry="150" fill="url(#${p}-halo)"/>

  <!-- L1 · النافذة -->
  <g class="u12-window">
    <rect x="38" y="20" width="324" height="228" rx="18" fill="#334155"/>
    <rect x="38" y="20" width="324" height="228" rx="18" fill="none" stroke="#4B6382" stroke-width="1.4"/>

    <g clip-path="url(#${p}-pane)">
      <rect x="46" y="28" width="308" height="220" fill="url(#${p}-sky)"/>

      <!-- نجمان خفيفان -->
      <g fill="#F8FAFC">
        <circle class="u12-star1" cx="146" cy="54" r="1.7" opacity=".5"/>
        <circle class="u12-star2" cx="296" cy="42" r="1.3" opacity=".4"/>
        <circle cx="238" cy="66" r="1" opacity=".3"/>
      </g>

      <!-- الشمس عند الغروب -->
      <g class="u12-sun">
        <circle class="u12-sunglow" cx="92" cy="206" r="56" fill="url(#${p}-sunglow)" opacity=".6"/>
        <g class="u12-rays" stroke="#FDE68A" stroke-width="2.2" stroke-linecap="round" opacity=".7">
          <line x1="92" y1="176" x2="92" y2="168"/>
          <line x1="113" y1="185" x2="119" y2="179"/>
          <line x1="122" y1="206" x2="130" y2="206"/>
          <line x1="113" y1="227" x2="119" y2="233"/>
          <line x1="71" y1="185" x2="65" y2="179"/>
          <line x1="62" y1="206" x2="54" y2="206"/>
          <line x1="71" y1="227" x2="65" y2="233"/>
        </g>
        <circle cx="92" cy="206" r="18" fill="#FDE68A"/>
        <circle cx="92" cy="206" r="13" fill="#FEF3C7"/>
      </g>

      <!-- سحاب بسرعتين (parallax) -->
      <g class="u12-cloudA" fill="#F8FAFC" opacity=".42">
        <ellipse cx="112" cy="94" rx="14" ry="8"/>
        <ellipse cx="128" cy="88" rx="18" ry="11"/>
        <ellipse cx="146" cy="95" rx="12" ry="7"/>
        <rect x="100" y="95" width="56" height="9" rx="4.5"/>
      </g>
      <g class="u12-cloudB" fill="#FDE68A" opacity=".3">
        <ellipse cx="276" cy="72" rx="11" ry="6"/>
        <ellipse cx="289" cy="67" rx="14" ry="9"/>
        <ellipse cx="303" cy="73" rx="9" ry="5"/>
        <rect x="266" y="73" width="45" height="7" rx="3.5"/>
      </g>

      <!-- ذرّات الضوء -->
      <g class="u12-moteA" data-particles>
        ${MOTES.slice(0, 4)
          .map((m) => `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="#FEF3C7" opacity=".55"/>`)
          .join("")}
      </g>
      <g class="u12-moteB" data-particles>
        ${MOTES.slice(4)
          .map((m) => `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="#FDE68A" opacity=".45"/>`)
          .join("")}
      </g>

      <!-- الضوء المسكوب على الحافة (يملأ بمورف) -->
      <path class="u12-patch" d="M104 248 L296 248 L318 260 L82 260 Z" fill="#FDE68A" opacity="0" style="clip-path: polygon(0% 0%, 16% 0%, 16% 100%, 0% 100%)"/>

      <!-- خطّا القياس -->
      <path class="u12-guideA" d="M150 172 H334" fill="none" stroke="#FCD34D" stroke-width="1.2" stroke-dasharray="3 3" opacity="0"/>
      <path class="u12-guideB" d="M258 134 H334" fill="none" stroke="#FCD34D" stroke-width="1.2" stroke-dasharray="3 3" opacity="0"/>

      <!-- المسطرة + قضيب القياس المضيء -->
      <g class="u12-ruler">
        <rect x="332" y="104" width="11" height="144" rx="2.5" fill="#F8FAFC"/>
        <rect x="332" y="104" width="11" height="144" rx="2.5" fill="none" stroke="#94A3B8" stroke-width="1"/>
        ${TICKS}
      </g>
      <g class="u12-beam" style="clip-path: polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)">
        <rect x="332" y="104" width="11" height="144" rx="2.5" fill="url(#${p}-beam)"/>
      </g>
      <path d="M333 134 l6 -4 v8 z" fill="#F59E0B"/>
      <path d="M333 172 l6 -4 v8 z" fill="#F59E0B"/>

      <!-- العمود الفاصل -->
      <rect x="199" y="28" width="8" height="220" fill="#334155"/>
      <rect x="199" y="28" width="2" height="220" fill="#5B7391"/>
    </g>
  </g>

  <!-- L2 · حافة النافذة -->
  <g class="u12-sill">
    <rect x="24" y="246" width="352" height="15" rx="4" fill="url(#${p}-sill)"/>
    <rect x="24" y="246" width="352" height="2" fill="#FCD34D" opacity=".38"/>
    <rect x="24" y="259" width="352" height="9" fill="#22314A"/>
    <rect x="24" y="266" width="352" height="2" fill="#0B1220" opacity=".55"/>
  </g>

  <!-- L3 · أصيصان -->
  <g class="u12-potA">
    <ellipse cx="150" cy="248" rx="21" ry="3.4" fill="#0B1220" opacity=".38"/>
    <path d="M132 216 H168 L164 246 H136 Z" fill="url(#${p}-potA)"/>
    <rect x="130" y="212" width="40" height="7" rx="3" fill="#60A5FA"/>
    <ellipse cx="150" cy="216" rx="15" ry="3.6" fill="#2A2118"/>
    <path d="M136 246 H164" stroke="#1D4ED8" stroke-width="1.2" opacity=".45"/>
  </g>
  <g class="u12-potB">
    <ellipse cx="258" cy="248" rx="21" ry="3.4" fill="#0B1220" opacity=".38"/>
    <path d="M240 216 H276 L272 246 H244 Z" fill="url(#${p}-potB)"/>
    <rect x="238" y="212" width="40" height="7" rx="3" fill="#FCD34D"/>
    <ellipse cx="258" cy="216" rx="15" ry="3.6" fill="#2A2118"/>
    <path d="M244 246 H272" stroke="#B45309" stroke-width="1.2" opacity=".45"/>
  </g>
  <ellipse class="u12-potGlow" cx="258" cy="244" rx="34" ry="8" fill="url(#${p}-halo)" opacity="0"/>

  <!-- L4 · الساقان تنموان -->
  <g class="u12-stemA">
    <g transform="translate(150,214)">
      <path d="M0 0 C-3 -12 2 -26 0 -42" fill="none" stroke="#34D399" stroke-width="3" stroke-linecap="round"/>
    </g>
  </g>
  <g class="u12-stemB">
    <g transform="translate(258,214)">
      <path d="M0 0 C4 -18 -3 -52 1 -80" fill="none" stroke="#10B981" stroke-width="3.4" stroke-linecap="round"/>
    </g>
  </g>

  <!-- L5 · الأوراق تتفتّح بإزاحة -->
  ${LEAVES_A.map((leaf) => leafMarkup(leaf, "#34D399")).join("")}
  ${LEAVES_B.map((leaf) => leafMarkup(leaf, "#10B981")).join("")}

  <!-- L6 · قوس taller than -->
  <g class="u12-bracket">
    <path d="M322 134 V172" stroke="#FCD34D" stroke-width="2" stroke-linecap="round"/>
    <path d="M317 134 H327" stroke="#FCD34D" stroke-width="2" stroke-linecap="round"/>
    <path d="M317 172 H327" stroke="#FCD34D" stroke-width="2" stroke-linecap="round"/>
  </g>
  <path class="u12-arrowTop" d="M322 128 l4.6 6.6 h-9.2 z" fill="#FCD34D"/>
  <g class="u12-label">
    <rect x="276" y="112" width="54" height="16" rx="8" fill="#1E293B" opacity=".88"/>
    <text x="303" y="120.4" text-anchor="middle" dominant-baseline="middle" font-family="Inter, sans-serif" font-size="7.4" font-weight="800" letter-spacing=".2" fill="#FDE68A">taller than</text>
  </g>

  <!-- L7 · نحلة -->
  <g class="u12-bee">
    <g transform="translate(300,198)">
      <ellipse class="u12-wingL" cx="-2" cy="-6.4" rx="4.4" ry="2.4" fill="#F8FAFC" opacity=".8" transform="rotate(-24 -2 -6.4)"/>
      <ellipse class="u12-wingR" cx="3" cy="-6.4" rx="4.4" ry="2.4" fill="#F8FAFC" opacity=".8" transform="rotate(24 3 -6.4)"/>
      <ellipse cx="0" cy="0" rx="7" ry="4.6" fill="#F59E0B"/>
      <path d="M-2.4 -4.4 q.6 4.4 0 8.8 M1.4 -4.8 q.6 4.8 0 9.6" stroke="#1E293B" stroke-width="1.5" fill="none" opacity=".8"/>
      <circle cx="6.6" cy="-.4" r="3" fill="#1E293B"/>
      <circle cx="8" cy="-1.4" r=".9" fill="#F8FAFC"/>
      <path d="M9.2 -3 l3 -2.4" stroke="#1E293B" stroke-width=".9" stroke-linecap="round"/>
    </g>
  </g>

  <!-- شرارتان عند اكتمال النمو -->
  <circle class="u12-spark1" cx="150" cy="212" r="2.2" fill="#FEF3C7" opacity="0"/>
  <circle class="u12-spark2" cx="258" cy="212" r="2.2" fill="#FEF3C7" opacity="0"/>`;
}

const steps = [
  /* -------------------- parallax -------------------- */
  { at: 0, target: ".u12-moteA", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-18px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u12-moteB", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(22px)" }], options: { duration: 5, easing: "linear" } },

  /* -------------------- ضوء النافذة -------------------- */
  {
    at: 0,
    target: ".u12-halo",
    keyframes: [{ opacity: 0.4 }, { opacity: 0.8 }],
    options: { duration: 1.4, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0,
    target: ".u12-sunglow",
    keyframes: [{ opacity: 0.45 }, { opacity: 0.85 }],
    options: { duration: 1.2, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0,
    target: ".u12-rays",
    keyframes: [{ transform: "rotate(-6deg)" }, { transform: "rotate(26deg)" }],
    options: { duration: 5, easing: "linear" },
  },

  /* -------------------- سحاب بسرعتين -------------------- */
  { at: 0, target: ".u12-cloudA", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-26px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u12-cloudB", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(34px)" }], options: { duration: 5, easing: "linear" } },

  /* -------------------- نجوم تتلألأ -------------------- */
  {
    at: 0.4,
    target: ".u12-star1",
    keyframes: [{ opacity: 0.18 }, { opacity: 0.72 }],
    options: { duration: 1.3, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.6,
    target: ".u12-star2",
    keyframes: [{ opacity: 0.14 }, { opacity: 0.6 }],
    options: { duration: 1.5, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },

  /* -------------------- النافذة والحافة -------------------- */
  {
    at: 0,
    target: ".u12-window",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.96)" },
      { offset: 0.6, opacity: 1, transform: "scale(1.01)", easing: SPRING_EASING },
      { offset: 1, opacity: 1, transform: "scale(1)" },
    ],
    options: { duration: 0.6 },
  },
  {
    at: 0.1,
    target: ".u12-sill",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(10px)" },
      { offset: 1, opacity: 1, transform: "translateY(0)" },
    ],
    options: { duration: 0.55, easing: SPRING_EASING },
  },

  /* -------------------- الأصيصان بإزاحة 150ms -------------------- */
  ...[0, 1].map((i) => ({
    at: 0.3 + i * 0.15,
    target: [".u12-potA", ".u12-potB"][i],
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(8px) scale(.94)" },
      { offset: 1, opacity: 1, transform: "translateY(0) scale(1)" },
    ],
    options: { duration: 0.55, easing: SPRING_EASING },
  })),

  /* -------------------- الساقان تنموان -------------------- */
  {
    at: 0.6,
    target: ".u12-stemA",
    keyframes: [
      { offset: 0, transform: "scaleY(0)" },
      { offset: 0.72, transform: "scaleY(1.05)", easing: SPRING_EASING },
      { offset: 1, transform: "scaleY(1)" },
    ],
    options: { duration: 0.9 },
  },
  {
    at: 0.75,
    target: ".u12-stemB",
    keyframes: [
      { offset: 0, transform: "scaleY(0)" },
      { offset: 0.72, transform: "scaleY(1.05)", easing: SPRING_EASING },
      { offset: 1, transform: "scaleY(1)" },
    ],
    options: { duration: 0.9 },
  },

  /* -------------------- الأوراق: إزاحة 100ms داخل النبتة و150ms بينهما -------------------- */
  ...LEAVES_A.map((leaf, i) => ({
    at: 1 + i * 0.1,
    target: `.u12-leaf${leaf.cls}`,
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.2)" },
      { offset: 0.62, opacity: 1, transform: "scale(1.12)", easing: SPRING_EASING },
      { offset: 1, opacity: 1, transform: "scale(1)" },
    ],
    options: { duration: 0.45 },
  })),
  ...LEAVES_B.map((leaf, i) => ({
    at: 1.15 + i * 0.1,
    target: `.u12-leaf${leaf.cls}`,
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.2)" },
      { offset: 0.62, opacity: 1, transform: "scale(1.12)", easing: SPRING_EASING },
      { offset: 1, opacity: 1, transform: "scale(1)" },
    ],
    options: { duration: 0.45 },
  })),

  /* -------------------- شرارات النمو -------------------- */
  ...[".u12-spark1", ".u12-spark2"].map((target, i) => ({
    at: 1.32 + i * 0.05,
    target,
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(0) scale(.4)" },
      { offset: 0.35, opacity: 1, transform: "translateY(-6px) scale(1)" },
      { offset: 1, opacity: 0, transform: "translateY(-13px) scale(.5)" },
    ],
    options: { duration: 0.65, easing: BASE_EASING },
  })),

  /* -------------------- المسطرة والخطوط -------------------- */
  {
    at: 1.7,
    target: ".u12-ruler",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(8px)" },
      { offset: 1, opacity: 1, transform: "translateY(0)" },
    ],
    options: { duration: 0.5, easing: SPRING_EASING },
  },
  {
    at: 1.85,
    target: ".u12-guideA",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scaleX(0)" },
      { offset: 1, opacity: 0.8, transform: "scaleX(1)" },
    ],
    options: { duration: 0.45, easing: BASE_EASING },
  },
  {
    at: 2,
    target: ".u12-guideB",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scaleX(0)" },
      { offset: 1, opacity: 0.8, transform: "scaleX(1)" },
    ],
    options: { duration: 0.45, easing: BASE_EASING },
  },
  {
    at: 1.9,
    target: ".u12-beam",
    keyframes: [
      { offset: 0, opacity: 0, clipPath: "polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)" },
      { offset: 0.55, opacity: 0.55, clipPath: "polygon(0% 21%, 100% 21%, 100% 100%, 0% 100%)", easing: BASE_EASING },
      { offset: 0.8, opacity: 0.32, clipPath: "polygon(0% 21%, 100% 21%, 100% 100%, 0% 100%)" },
      { offset: 1, opacity: 0.32, clipPath: "polygon(0% 21%, 100% 21%, 100% 100%, 0% 100%)" },
    ],
    options: { duration: 0.9 },
  },
  {
    at: 1.8,
    target: ".u12-patch",
    keyframes: [
      { offset: 0, opacity: 0, clipPath: "polygon(0% 0%, 16% 0%, 16% 100%, 0% 100%)" },
      { offset: 0.6, opacity: 0.5, clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", easing: BASE_EASING },
      { offset: 1, opacity: 0.38, clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
    ],
    options: { duration: 0.85 },
  },

  /* -------------------- قوس taller than -------------------- */
  {
    at: 2.05,
    target: ".u12-bracket",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scaleY(0)" },
      { offset: 0.7, opacity: 1, transform: "scaleY(1.04)", easing: SPRING_EASING },
      { offset: 1, opacity: 1, transform: "scaleY(1)" },
    ],
    options: { duration: 0.55 },
  },
  {
    at: 2.2,
    target: ".u12-arrowTop",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.3)" },
      { offset: 0.7, opacity: 1, transform: "scale(1.14)", easing: SPRING_EASING },
      { offset: 1, opacity: 1, transform: "scale(1)" },
    ],
    options: { duration: 0.4 },
  },
  {
    at: 2.28,
    target: ".u12-label",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(4px)" },
      { offset: 1, opacity: 1, transform: "translateY(0)" },
    ],
    options: { duration: 0.42, easing: BASE_EASING },
  },

  /* -------------------- نحلة hovering -------------------- */
  {
    at: 2.45,
    target: ".u12-bee",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translate(66px,-28px)" },
      { offset: 0.18, opacity: 1, transform: "translate(0,0)", easing: SPRING_EASING },
      { offset: 0.36, transform: "translate(-7px,-5px)" },
      { offset: 0.52, transform: "translate(5px,-9px)" },
      { offset: 0.68, transform: "translate(-3px,1px)" },
      { offset: 0.84, opacity: 1, transform: "translate(0,-2px)" },
      { offset: 1, opacity: 0, transform: "translate(24px,-18px)" },
    ],
    options: { duration: 1.75 },
  },
  {
    at: 2.5,
    target: ".u12-wingL",
    keyframes: [{ transform: "rotate(-20deg)" }, { transform: "rotate(16deg)" }],
    options: { duration: 0.09, iterations: 9, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 2.5,
    target: ".u12-wingR",
    keyframes: [{ transform: "rotate(20deg)" }, { transform: "rotate(-16deg)" }],
    options: { duration: 0.09, iterations: 9, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 2.5,
    target: ".u12-potGlow",
    keyframes: [
      { offset: 0, opacity: 0 },
      { offset: 0.4, opacity: 0.7 },
      { offset: 1, opacity: 0.4 },
    ],
    options: { duration: 1.4, easing: BASE_EASING },
  },
];

export const scene = {
  id: "comparatives",
  kicker: "Comparatives · taller than",
  titleAr: "نبتتان على النافذة: أيّهما أطول؟",
  sentence: "This plant is taller than that one.",
  translationAr: "كلتاهما نبتة، لكن اليمنى أطول: نضيف -er إلى tall فتصبح taller، ثم نربطها بـ than.",
  badge: "tall → taller · short → shorter + than",
  duration: 5,
  captionAt: 1.1,
  wordStep: 0.35,
  glosses: ["هذه", "نبتة", "تكون", "أطول", "من", "تلك", "نبتة"],
  hotspots: [
    { target: ".u12-stemB", gloss: "taller = أطول", speak: "taller" },
    { target: ".u12-ruler", gloss: "measure = قياس", speak: "measure" },
    { target: ".u12-label", gloss: "taller than = أطول من", speak: "taller than" },
  ],
  cues: [{ at: 2.28, type: "flash" }],
  render,
  steps,
};

export default scene;
