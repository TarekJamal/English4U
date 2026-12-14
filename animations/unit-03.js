/* ==========================================================================
   Unit 03 — Past Simple · الماضي البسيط
   الفكرة البصرية: زيارة انتهت — الخطوات باقية على الطريق والباب انفتح.
   المشهد: غروب + بيت الخالة + طريق ترابي + شخص يمشي ويطرق الباب.
   اللمسات: مشية متناوبة، ارتداد عند التوقف (squash)، أثر أقدام يظهر بـ stagger،
   تقويم يقلب إلى YESTERDAY، وورقة تسقط بمورف ضوئي عند الباب.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CYCLE_A = "cubic-bezier(.45,0,.55,1)";

const CSS = `
  .u3-cloud, .u3-tree, .u3-walker, .u3-bob, .u3-lean, .u3-squash,
  .u3-leg, .u3-arm, .u3-arm-swing, .u3-shadow, .u3-print,
  .u3-door, .u3-beam, .u3-aunt, .u3-card, .u3-leaf, .u3-bird { transform-box: fill-box; }
  .u3-leg, .u3-arm, .u3-arm-swing { transform-origin: 50% 0%; }
  .u3-bob, .u3-lean, .u3-squash { transform-origin: 50% 100%; }
  .u3-shadow { transform-origin: 0% 50%; }
  .u3-door { transform-origin: 0% 50%; }
  .u3-card { transform-origin: 50% 0%; }
  .u3-tree { transform-origin: 50% 100%; }
  .u3-print, .u3-leaf, .u3-aunt { transform-origin: 50% 50%; }
`;

const PRINTS = [
  { x: 136, y: 295 },
  { x: 162, y: 289 },
  { x: 188, y: 283 },
  { x: 214, y: 277 },
  { x: 240, y: 271 },
  { x: 266, y: 265 },
];

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#7DD3FC"/>
      <stop offset=".55" stop-color="#BFDBFE"/>
      <stop offset=".8" stop-color="#FDE68A"/>
      <stop offset="1" stop-color="#FEF3C7"/>
    </linearGradient>
    <linearGradient id="${p}-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#10B981"/>
      <stop offset="1" stop-color="#047857"/>
    </linearGradient>
    <linearGradient id="${p}-hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#34D399"/>
      <stop offset="1" stop-color="#0F766E"/>
    </linearGradient>
    <radialGradient id="${p}-sun" cx=".4" cy=".38" r=".7">
      <stop offset="0" stop-color="#FEF3C7"/>
      <stop offset="1" stop-color="#F59E0B"/>
    </radialGradient>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · سماء الغروب -->
  <rect width="400" height="300" fill="url(#${p}-sky)"/>
  <circle cx="68" cy="196" r="52" fill="#FCD34D" opacity=".28"/>
  <circle cx="68" cy="196" r="25" fill="url(#${p}-sun)"/>

  <!-- سحاب رقيق -->
  <g transform="translate(196,54)" opacity=".75">
    <g class="u3-cloud" fill="#FFFFFF">
      <ellipse cx="0" cy="5" rx="20" ry="6"/>
      <ellipse cx="24" cy="2" rx="24" ry="7"/>
      <ellipse cx="52" cy="5" rx="16" ry="5"/>
    </g>
  </g>
  <g transform="translate(292,86)" opacity=".55">
    <g class="u3-cloud" fill="#FFFFFF">
      <ellipse cx="0" cy="4" rx="13" ry="4.4"/>
      <ellipse cx="16" cy="1" rx="16" ry="5.4"/>
      <ellipse cx="34" cy="4" rx="11" ry="3.8"/>
    </g>
  </g>

  <!-- طائرتان -->
  <g transform="translate(150,74)">
    <g class="u3-bird">
      <path d="M0 0q5-5 10 0q5-5 10 0" fill="none" stroke="#1E293B" stroke-width="2" stroke-linecap="round" opacity=".55"/>
    </g>
  </g>
  <g transform="translate(184,92)">
    <g class="u3-bird">
      <path d="M0 0q4-4 8 0q4-4 8 0" fill="none" stroke="#1E293B" stroke-width="1.7" stroke-linecap="round" opacity=".42"/>
    </g>
  </g>

  <!-- L1 · تلال خلفية -->
  <path d="M0 226 C 46 204 104 204 150 222 C 196 240 244 240 288 224 L288 300 L0 300 Z" fill="url(#${p}-hill)" opacity=".85"/>

  <!-- L2 · الأرض والطريق -->
  <rect y="246" width="400" height="54" fill="url(#${p}-ground)"/>
  <path d="M28 300 L150 300 L344 256 L300 248 Z" fill="#E7D3A8"/>
  <path d="M150 300 L344 256" fill="none" stroke="#C9AE7E" stroke-width="2" opacity=".55"/>

  <!-- L2 · بيت الخالة -->
  <g>
    <ellipse cx="338" cy="254" rx="56" ry="7" fill="#065F46" opacity=".22"/>
    <rect x="298" y="194" width="80" height="58" rx="5" fill="#F8FAFC"/>
    <rect x="298" y="194" width="80" height="58" rx="5" fill="none" stroke="#E2E8F0"/>
    <path d="M292 197 L338 160 L384 197 Z" fill="#EF4444"/>
    <path d="M292 197 L338 160 L384 197" fill="none" stroke="#DC2626" stroke-width="2" stroke-linejoin="round"/>
    <rect x="350" y="204" width="17" height="15" rx="2" fill="#FDE68A" stroke="#FFFFFF" stroke-width="2"/>
    <rect class="u3-window-glow" x="350" y="204" width="17" height="15" rx="2" fill="#FBBF24" opacity="0"/>
    <rect x="316" y="214" width="22" height="38" rx="2.5" fill="#0F172A"/>
    <g class="u3-aunt" opacity="0">
      <circle cx="327" cy="230" r="5.4" fill="#1E293B"/>
      <path d="M318 252v-12c0-5 18-5 18 0v12z" fill="#1E293B"/>
    </g>
    <rect class="u3-door" x="316" y="214" width="22" height="38" rx="2.5" fill="#1E293B"/>
    <circle cx="334" cy="234" r="1.3" fill="#F59E0B"/>
    <path class="u3-beam" d="M316 252 L338 252 L380 300 L272 300 Z" fill="#FDE68A" opacity="0"/>
  </g>

  <!-- L2 · شجرة -->
  <g transform="translate(248,280)">
    <g class="u3-tree">
      <rect x="-3" y="-26" width="6" height="26" rx="3" fill="#7C4A21"/>
      <circle cx="0" cy="-40" r="16" fill="#10B981"/>
      <circle cx="-13" cy="-32" r="11" fill="#059669"/>
      <circle cx="13" cy="-33" r="11" fill="#059669"/>
      <circle cx="-4" cy="-50" r="10" fill="#34D399"/>
    </g>
    <ellipse class="u3-leaf" cx="-14" cy="-44" rx="4" ry="2.4" fill="#F59E0B" opacity="0"/>
  </g>

  <!-- L3 · أثر الأقدام (يبقى بعد انتهاء الفعل) -->
  <g fill="#B08968">
    ${PRINTS.map(
      (print, i) =>
        `<ellipse class="u3-print u3-print-${i + 1}" cx="${print.x}" cy="${print.y}" rx="4.4" ry="2.2" opacity="0"/>`
    ).join("")}
  </g>

  <!-- L3 · الشخص -->
  <g transform="translate(100,290)">
    <g class="u3-walker">
      <ellipse class="u3-shadow" cx="0" cy="2" rx="18" ry="3.8" fill="#065F46" opacity=".28"/>
      <g class="u3-bob">
        <g class="u3-lean">
          <g class="u3-squash">
            <g class="u3-arm u3-arm-far">
              <g class="u3-arm-swing">
                <rect x="1" y="-53" width="5" height="22" rx="2.5" fill="#1D4ED8"/>
              </g>
            </g>
            <g class="u3-leg u3-leg-a">
              <rect x="-6" y="-29" width="6" height="29" rx="3" fill="#334155"/>
            </g>
            <g class="u3-leg u3-leg-b">
              <rect x="1" y="-29" width="6" height="29" rx="3" fill="#1E293B"/>
            </g>
            <rect x="-7" y="-56" width="14" height="30" rx="7" fill="#2563EB"/>
            <circle cx="0" cy="-64" r="10" fill="#F5C39B"/>
            <path d="M-10-64a10 10 0 0 1 20 0c-3-6-17-6-20 0z" fill="#1E293B"/>
            <g class="u3-arm">
              <g class="u3-arm-swing">
                <rect x="-3" y="-53" width="5" height="23" rx="2.5" fill="#2563EB"/>
              </g>
            </g>
          </g>
        </g>
      </g>
    </g>
  </g>

  <!-- L3 · تقويم يقلب إلى الأمس -->
  <g transform="translate(22,20)">
    <g class="u3-card">
      <rect width="100" height="68" rx="11" fill="#F8FAFC" opacity=".97"/>
      <path d="M0 11A11 11 0 0 1 11 0h78a11 11 0 0 1 11 11v8H0z" fill="#EF4444"/>
      <text x="11" y="13.5" font-size="8" font-weight="800" fill="#FFFFFF" letter-spacing="1.3" font-family="Inter, sans-serif">CALENDAR</text>
      <g class="u3-today">
        <text x="11" y="34" font-size="8" font-weight="700" fill="#64748B" letter-spacing="1.1" font-family="Inter, sans-serif">TODAY</text>
        <text x="11" y="55" font-size="18" font-weight="800" fill="#1E293B" font-family="Inter, sans-serif">MON 12</text>
      </g>
      <g class="u3-yesterday" opacity="0">
        <text x="11" y="34" font-size="8" font-weight="700" fill="#64748B" letter-spacing=".7" font-family="Inter, sans-serif">YESTERDAY</text>
        <text x="11" y="55" font-size="18" font-weight="800" fill="#1E293B" font-family="Inter, sans-serif">SUN 11</text>
      </g>
    </g>
  </g>

  <!-- غلالة غروب -->
  <rect class="u3-dusk" width="400" height="300" fill="#1E293B" opacity="0"/>`;
}

const printSteps = PRINTS.map((_, i) => ({
  at: 2.9 + i * 0.12,
  target: `.u3-print-${i + 1}`,
  keyframes: [
    { offset: 0, opacity: 0, transform: "translateY(4px) scale(.6)" },
    { offset: 1, opacity: 0.65, transform: "translateY(0) scale(1)" },
  ],
  options: { duration: 0.45, easing: SPRING_EASING },
}));

const steps = [
  /* سحاب بطيء */
  { at: 0, target: ".u3-cloud", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-20px)" }], options: { duration: 5, easing: "linear" } },

  /* الشجرة تتمايل */
  {
    at: 0,
    target: ".u3-tree",
    keyframes: [{ transform: "rotate(-1.6deg)" }, { transform: "rotate(1.6deg)" }],
    options: { duration: 1.7, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },

  /* anticipation: ميل خفيف قبل المشي */
  {
    at: 0.05,
    target: ".u3-lean",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)", easing: BASE_EASING },
      { offset: 0.42, transform: "rotate(-4deg)", easing: SPRING_EASING },
      { offset: 1, transform: "rotate(0deg)" },
    ],
    options: { duration: 0.5 },
  },

  /* المشي إلى الباب */
  {
    at: 0.35,
    target: ".u3-walker",
    keyframes: [
      { offset: 0, transform: "translate(0,0)", easing: BASE_EASING },
      { offset: 0.6, transform: "translate(126px,-20px)", easing: BASE_EASING },
      { offset: 1, transform: "translate(206px,-34px)" },
    ],
    options: { duration: 1.55 },
  },

  /* دورة المشي — الساقان متعاكستان وتنتهيان في وقفة طبيعية */
  {
    at: 0.35,
    target: ".u3-leg-a",
    keyframes: [{ transform: "rotate(-22deg)" }, { transform: "rotate(22deg)" }],
    options: { duration: 0.38, iterations: 4, direction: "alternate", easing: CYCLE_A },
  },
  {
    at: 0.35,
    target: ".u3-leg-b",
    keyframes: [{ transform: "rotate(22deg)" }, { transform: "rotate(-22deg)" }],
    options: { duration: 0.38, iterations: 4, direction: "alternate", easing: CYCLE_A },
  },

  /* الذراعان تتأرجحان (overlapping) */
  {
    at: 0.35,
    target: ".u3-arm-swing",
    keyframes: [{ transform: "rotate(18deg)" }, { transform: "rotate(-16deg)" }],
    options: { duration: 0.38, iterations: 4, direction: "alternate", easing: CYCLE_A },
  },

  /* ارتفاع الجسم مع الخطوة */
  {
    at: 0.36,
    target: ".u3-bob",
    keyframes: [{ transform: "translateY(0)" }, { transform: "translateY(-3px)" }],
    options: { duration: 0.38, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },

  /* squash عند التوقف (follow-through) */
  {
    at: 1.9,
    target: ".u3-squash",
    keyframes: [
      { offset: 0, transform: "scale(1,1)" },
      { offset: 0.32, transform: "scale(1.06,.93)", easing: SPRING_EASING },
      { offset: 1, transform: "scale(1,1)" },
    ],
    options: { duration: 0.45 },
  },

  /* الطرق مرتين */
  {
    at: 1.98,
    target: ".u3-arm",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)", easing: BASE_EASING },
      { offset: 0.22, transform: "rotate(-104deg)", easing: BASE_EASING },
      { offset: 0.38, transform: "rotate(-74deg)", easing: BASE_EASING },
      { offset: 0.55, transform: "rotate(-104deg)", easing: BASE_EASING },
      { offset: 0.72, transform: "rotate(-74deg)", easing: SPRING_EASING },
      { offset: 1, transform: "rotate(0deg)" },
    ],
    options: { duration: 1 },
  },

  /* الباب ينفتح للداخل */
  { at: 2.55, target: ".u3-door", keyframes: [{ transform: "scaleX(1)" }, { transform: "scaleX(.18)" }], options: { duration: 0.5, easing: SPRING_EASING } },

  /* ضوء يتدفق — مورف بالمضلع */
  {
    at: 2.6,
    target: ".u3-beam",
    keyframes: [
      { clipPath: "polygon(40% 0%, 60% 0%, 64% 100%, 36% 100%)", opacity: 0 },
      { clipPath: "polygon(-4% 0%, 104% 0%, 134% 100%, -34% 100%)", opacity: 0.5 },
    ],
    options: { duration: 0.65, easing: BASE_EASING },
  },

  /* نور النافذة */
  { at: 2.6, target: ".u3-window-glow", keyframes: [{ opacity: 0 }, { opacity: 0.85 }], options: { duration: 0.4 } },

  /* الخالة تظهر في الباب */
  {
    at: 2.68,
    target: ".u3-aunt",
    keyframes: [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }],
    options: { duration: 0.7, easing: SPRING_EASING },
  },

  /* أثر الأقدام يظهر بـ stagger */
  ...printSteps,

  /* التقويم يقلب إلى الأمس */
  {
    at: 3.35,
    target: ".u3-card",
    keyframes: [
      { offset: 0, transform: "scaleY(1)" },
      { offset: 0.45, transform: "scaleY(.08)", easing: BASE_EASING },
      { offset: 1, transform: "scaleY(1)" },
    ],
    options: { duration: 0.6, easing: SPRING_EASING },
  },
  { at: 3.45, target: ".u3-today", keyframes: [{ opacity: 1 }, { opacity: 0 }], options: { duration: 0.2 } },
  { at: 3.62, target: ".u3-yesterday", keyframes: [{ opacity: 0 }, { opacity: 1 }], options: { duration: 0.3 } },

  /* ورقة تسقط */
  {
    at: 3.55,
    target: ".u3-leaf",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translate(0,0) rotate(0deg)" },
      { offset: 0.15, opacity: 1, transform: "translate(2px,4px) rotate(20deg)" },
      { offset: 0.45, opacity: 1, transform: "translate(10px,20px) rotate(130deg)" },
      { offset: 0.72, opacity: 1, transform: "translate(-4px,36px) rotate(240deg)" },
      { offset: 1, opacity: 0, transform: "translate(14px,52px) rotate(350deg)" },
    ],
    options: { duration: 1.4, easing: BASE_EASING },
  },

  /* الظل يطول مع غروب الشمس */
  {
    at: 3.8,
    target: ".u3-shadow",
    keyframes: [
      { transform: "scaleX(1)", opacity: 0.28 },
      { transform: "scaleX(1.7)", opacity: 0.2 },
    ],
    options: { duration: 1.2 },
  },

  /* غلالة الغروب */
  { at: 3.95, target: ".u3-dusk", keyframes: [{ opacity: 0 }, { opacity: 0.14 }], options: { duration: 1 } },
];

export const scene = {
  id: "past-simple",
  kicker: "Past Simple · الماضي البسيط",
  titleAr: "زارت خالتها أمس",
  sentence: "She visited her aunt yesterday.",
  translationAr: "زارت خالتها أمس — فعل انتهى وبقي أثره.",
  badge: "yesterday = أمس",
  duration: 5,
  captionAt: 1.1,
  wordStep: 0.35,
  glosses: ["هي", "زارت", "لها", "العمة", "أمس"],
  hotspots: [
    { target: ".u3-aunt", gloss: "aunt = العمة", speak: "aunt" },
    { target: ".u3-door", gloss: "door = الباب", speak: "door" },
    { target: ".u3-yesterday", gloss: "yesterday = أمس", speak: "yesterday" },
  ],
  cues: [{ at: 2.6, type: "flash" }],
  render,
  steps,
};

export default scene;
