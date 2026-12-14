/* ==========================================================================
   Unit 01 — Present Simple · المضارع البسيط
   الفكرة البصرية: الشمس تشرق كل صباح = روتين يتكرّر.
   المشهد: سماء فجر + نجوم + شمس تصعد + سحاب parallax + تلة + شخص يرفع يده.
   اللمسات: path morph لسماء النهار، ظل يميل بعيداً عن الشمس، شعر وتنفّس
   كحركة ثانوية (overlapping action)، وطائرتان بـ stagger.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

/* كل الحركات على transform / opacity / clip-path فقط */
const CSS = `
  .u1-sun, .u1-glow, .u1-ray, .u1-cloud-a, .u1-cloud-b,
  .u1-horizon, .u1-arm, .u1-hair, .u1-breathe, .u1-shadow,
  .u1-blade, .u1-bird, .u1-bird2, .u1-moteA, .u1-moteB { transform-box: fill-box; }
  .u1-glow, .u1-ray, .u1-shadow, .u1-horizon { transform-origin: 50% 50%; }
  .u1-arm { transform-origin: 2.5px 2.5px; }
  .u1-hair { transform-origin: 50% 94%; }
  .u1-breathe { transform-origin: 50% 100%; }
  .u1-blade { transform-origin: 50% 100%; }
`;

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-dawn" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FDBA74"/>
      <stop offset=".52" stop-color="#FDE68A"/>
      <stop offset="1" stop-color="#FEF9C3"/>
    </linearGradient>
    <linearGradient id="${p}-day" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#60A5FA"/>
      <stop offset=".7" stop-color="#BFDBFE"/>
      <stop offset="1" stop-color="#E0F2FE"/>
    </linearGradient>
    <radialGradient id="${p}-sun" cx=".38" cy=".34" r=".72">
      <stop offset="0" stop-color="#FEF3C7"/>
      <stop offset=".55" stop-color="#F59E0B"/>
      <stop offset="1" stop-color="#EA8A08"/>
    </radialGradient>
    <radialGradient id="${p}-glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FDE68A" stop-opacity=".75"/>
      <stop offset=".52" stop-color="#FCD34D" stop-opacity=".4"/>
      <stop offset="1" stop-color="#FCD34D" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}-haze" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FEF3C7" stop-opacity=".9"/>
      <stop offset=".55" stop-color="#FDE68A" stop-opacity=".5"/>
      <stop offset="1" stop-color="#FDE68A" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-hill-back" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#34D399"/>
      <stop offset="1" stop-color="#10B981"/>
    </linearGradient>
    <linearGradient id="${p}-hill-front" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#10B981"/>
      <stop offset="1" stop-color="#059669"/>
    </linearGradient>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · خلفية -->
  <rect width="400" height="300" fill="url(#${p}-dawn)"/>
  <rect class="u1-day" width="400" height="300" fill="url(#${p}-day)"/>

  <g fill="#F8FAFC">
    <circle class="u1-star" cx="42" cy="46" r="2.2"/>
    <circle class="u1-star" cx="92" cy="28" r="1.7"/>
    <circle class="u1-star" cx="150" cy="50" r="2"/>
    <circle class="u1-star" cx="330" cy="38" r="1.8"/>
    <circle class="u1-star" cx="368" cy="70" r="1.4"/>
  </g>

  <!-- غبار الفجر الذهبي: طبقتان تنجرفان ببطء (يُخفى في الوضع الخفيف) -->
  <g data-particles fill="#FFFBEB">
    <g class="u1-moteA" opacity="0">
      <circle cx="70" cy="90" r="1.6"/><circle cx="150" cy="140" r="1.3"/>
      <circle cx="230" cy="80" r="1.8"/><circle cx="310" cy="150" r="1.4"/>
      <circle cx="350" cy="100" r="1.2"/>
    </g>
    <g class="u1-moteB" opacity="0">
      <circle cx="105" cy="170" r="1.2"/><circle cx="190" cy="60" r="1.5"/>
      <circle cx="265" cy="120" r="1.3"/><circle cx="330" cy="60" r="1.7"/>
      <circle cx="60" cy="200" r="1.4"/>
    </g>
  </g>

  <!-- L1 · الشمس والأشعة -->
  <g class="u1-sun">
    <circle class="u1-glow" cx="118" cy="112" r="74" fill="url(#${p}-glow)" opacity=".35"/>
    <g class="u1-ray" stroke="#FBBF24" stroke-width="3" stroke-linecap="round" opacity=".85">
      <line x1="118" y1="74" x2="118" y2="64"/>
      <line x1="144.9" y1="84.9" x2="151.9" y2="78.1"/>
      <line x1="156" y1="112" x2="166" y2="112"/>
      <line x1="144.9" y1="139.1" x2="151.9" y2="146.2"/>
      <line x1="118" y1="150" x2="118" y2="160"/>
      <line x1="91.1" y1="139.1" x2="84.1" y2="146.2"/>
      <line x1="80" y1="112" x2="70" y2="112"/>
      <line x1="91.1" y1="84.9" x2="84.1" y2="78.1"/>
    </g>
    <circle cx="118" cy="112" r="30" fill="url(#${p}-sun)"/>
  </g>

  <!-- L1 · سحاب parallax -->
  <g transform="translate(54,58)" opacity=".94">
    <g class="u1-cloud-a" fill="#FFFFFF">
      <ellipse cx="0" cy="8" rx="16" ry="9"/>
      <ellipse cx="16" cy="2" rx="20" ry="13"/>
      <ellipse cx="36" cy="9" rx="14" ry="8"/>
      <rect x="-14" y="9" width="64" height="10" rx="5"/>
    </g>
  </g>
  <g transform="translate(298,46)" opacity=".7">
    <g class="u1-cloud-b" fill="#FFFFFF">
      <ellipse cx="0" cy="6" rx="12" ry="7"/>
      <ellipse cx="13" cy="1" rx="15" ry="10"/>
      <ellipse cx="27" cy="6" rx="10" ry="6"/>
      <rect x="-11" y="7" width="48" height="8" rx="4"/>
    </g>
  </g>

  <!-- طائرتان (stagger) -->
  <g transform="translate(214,86)">
    <g class="u1-bird">
      <path d="M0 0q6-6 12 0q6-6 12 0" fill="none" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round" opacity=".7"/>
    </g>
  </g>
  <g transform="translate(250,104)">
    <g class="u1-bird2">
      <path d="M0 0q5-5 10 0q5-5 10 0" fill="none" stroke="#1E293B" stroke-width="1.9" stroke-linecap="round" opacity=".55"/>
    </g>
  </g>

  <!-- L2 · تلال -->
  <path class="u1-hillA" d="M0 224 C 60 198 118 196 176 216 C 232 236 300 236 400 210 L400 300 L0 300 Z" fill="url(#${p}-hill-back)"/>
  <ellipse class="u1-horizon" cx="118" cy="236" rx="130" ry="26" fill="url(#${p}-haze)" opacity=".6"/>
  <path class="u1-hillB" d="M0 258 C 64 232 128 230 196 248 C 268 268 332 262 400 244 L400 300 L0 300 Z" fill="url(#${p}-hill-front)"/>

  <g fill="#047857" opacity=".5">
    <ellipse cx="86" cy="252" rx="15" ry="8"/>
    <ellipse cx="102" cy="254" rx="9" ry="5"/>
    <ellipse cx="330" cy="258" rx="13" ry="7"/>
  </g>

  <!-- L3 · الشخص (الشمس تشرق = يرفع يده) -->
  <g transform="translate(252,266)">
    <ellipse class="u1-shadow" cx="0" cy="2" rx="18" ry="3.8" fill="#065F46" opacity=".3"/>
    <g class="u1-breathe">
      <rect x="-6" y="-28" width="5" height="28" rx="2.5" fill="#1E293B"/>
      <rect x="1" y="-28" width="5" height="28" rx="2.5" fill="#1E293B"/>
      <rect x="-7" y="-56" width="14" height="30" rx="7" fill="#2563EB"/>
      <g class="u1-arm">
        <rect x="-2" y="-54" width="5" height="23" rx="2.5" fill="#2563EB"/>
      </g>
      <circle cx="0" cy="-64" r="10" fill="#F5C39B"/>
      <path class="u1-hair" d="M-10-64a10 10 0 0 1 20 0c-3-6-17-6-20 0z" fill="#1E293B"/>
    </g>
  </g>

  <!-- L3 · عشب أمامي -->
  <g stroke="#047857" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".65">
    <path class="u1-blade" d="M56 290q-4-10 2-17"/>
    <path class="u1-blade" d="M72 292q3-9 9-14"/>
    <path class="u1-blade" d="M318 292q-3-9 3-15"/>
  </g>`;
}

const steps = [
  /* النجوم تخفت قبل الشروق */
  { at: 0.1, target: ".u1-star", keyframes: [{ opacity: 1 }, { opacity: 0 }], options: { duration: 1.1, easing: BASE_EASING } },

  /* sky morph: شريط النهار يصعد من الأفق (path morph بمضلع) */
  {
    at: 0.25,
    target: ".u1-day",
    keyframes: [
      { clipPath: "polygon(0% 86%, 100% 82%, 100% 100%, 0% 100%)" },
      { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)" },
    ],
    options: { duration: 2.1, easing: BASE_EASING },
  },

  /* الشمس تصعد من خلف التل */
  { at: 0.3, target: ".u1-sun", keyframes: [{ transform: "translateY(150px)" }, { transform: "translateY(0px)" }], options: { duration: 2.2, easing: BASE_EASING } },

  /* هالة الشمس تنبض بعد الوصول */
  {
    at: 0.3,
    target: ".u1-glow",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.82)" },
      { offset: 0.58, opacity: 0.5, transform: "scale(1.04)", easing: BASE_EASING },
      { offset: 0.78, opacity: 0.4, transform: "scale(1)" },
      { offset: 1, opacity: 0.56, transform: "scale(1.06)" },
    ],
    options: { duration: 3.2 },
  },

  /* أشعة تدور ببطء */
  { at: 0.5, target: ".u1-ray", keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(26deg)" }], options: { duration: 3.8, easing: "linear" } },

  /* توهّج الأفق */
  { at: 0.25, target: ".u1-horizon", keyframes: [{ opacity: 0, transform: "scaleX(.42)" }, { opacity: 0.72, transform: "scaleX(1)" }], options: { duration: 1.9 } },

  /* سحاب parallax بسرعات مختلفة */
  { at: 0.15, target: ".u1-cloud-a", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-26px)" }], options: { duration: 4.7, easing: "linear" } },
  { at: 0.15, target: ".u1-cloud-b", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-46px)" }], options: { duration: 4.7, easing: "linear" } },

  /* الذراع: anticipation ← رفع بارتداد ← follow-through */
  {
    at: 1.05,
    target: ".u1-arm",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)", easing: BASE_EASING },
      { offset: 0.16, transform: "rotate(12deg)", easing: SPRING_EASING },
      { offset: 0.58, transform: "rotate(-122deg)", easing: BASE_EASING },
      { offset: 0.82, transform: "rotate(-112deg)", easing: SPRING_EASING },
      { offset: 1, transform: "rotate(-116deg)" },
    ],
    options: { duration: 1.5 },
  },

  /* الشعر يتبع الحركة (overlapping action) */
  {
    at: 1.05,
    target: ".u1-hair",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)" },
      { offset: 0.5, transform: "rotate(10deg)", easing: BASE_EASING },
      { offset: 0.78, transform: "rotate(-4deg)" },
      { offset: 1, transform: "rotate(0deg)" },
    ],
    options: { duration: 1.7 },
  },

  /* الظل يميل بعيداً عن الشمس */
  { at: 1.1, target: ".u1-shadow", keyframes: [{ transform: "translateX(0) scaleX(1)", opacity: 0.3 }, { transform: "translateX(9px) scaleX(1.18)", opacity: 0.24 }], options: { duration: 1.9 } },

  /* تنفّس خفيف */
  {
    at: 0.2,
    target: ".u1-breathe",
    keyframes: [{ transform: "scaleY(1)" }, { transform: "scaleY(1.014)" }],
    options: { duration: 1.6, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },

  /* الطيور تعبر بإزاحة زمنية */
  {
    at: 2.2,
    target: ".u1-bird",
    keyframes: [
      { offset: 0, transform: "translate(0,0)" },
      { offset: 0.5, transform: "translate(-24px,-13px)" },
      { offset: 1, transform: "translate(-52px,-16px)" },
    ],
    options: { duration: 2.4 },
  },
  {
    at: 2.36,
    target: ".u1-bird2",
    keyframes: [
      { offset: 0, transform: "translate(0,0)" },
      { offset: 0.5, transform: "translate(-20px,-9px)" },
      { offset: 1, transform: "translate(-44px,-12px)" },
    ],
    options: { duration: 2.3 },
  },

  /* العشب يتمايل (secondary motion) */
  {
    at: 0.4,
    target: ".u1-blade",
    keyframes: [{ transform: "rotate(-5deg)" }, { transform: "rotate(6deg)" }],
    options: { duration: 1.35, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },

  /* غبار فجر ذهبي، طبقتان بإيقاعين مختلفين */
  {
    at: 0.6,
    target: ".u1-moteA",
    keyframes: [
      { opacity: 0.18, transform: "translate(0,0)" },
      { opacity: 0.55, transform: "translate(-16px,-12px)" },
    ],
    options: { duration: 2.1, iterations: 2, direction: "alternate", easing: "ease-in-out" },
  },
  {
    at: 0.75,
    target: ".u1-moteB",
    keyframes: [
      { opacity: 0.15, transform: "translate(0,0)" },
      { opacity: 0.5, transform: "translate(12px,-9px)" },
    ],
    options: { duration: 1.8, iterations: 2, direction: "alternate", easing: "ease-in-out" },
  },

  /* نبض الهالة بعد اكتمال الشروق */
  {
    at: 3.5,
    target: ".u1-glow",
    keyframes: [
      { opacity: 0.56, transform: "scale(1.06)" },
      { opacity: 0.4, transform: "scale(0.98)" },
      { opacity: 0.58, transform: "scale(1.08)" },
    ],
    options: { duration: 1.5, easing: "ease-in-out" },
  },

  /* تركيز سينمائي: تعتيم وضبابية الخلفية عند ذروة الشروق، ثم عودة */
  {
    at: 2.5,
    target: ".u1-cloud-a, .u1-cloud-b, .u1-hillA, .u1-hillB",
    keyframes: [
      { opacity: 1, filter: "blur(0px)" },
      { opacity: 0.55, filter: "blur(1.4px)" },
    ],
    options: { duration: 0.8, easing: BASE_EASING },
  },
  {
    at: 4.1,
    target: ".u1-cloud-a, .u1-cloud-b, .u1-hillA, .u1-hillB",
    keyframes: [
      { opacity: 0.55, filter: "blur(1.4px)" },
      { opacity: 1, filter: "blur(0px)" },
    ],
    options: { duration: 0.7, easing: BASE_EASING, fill: "forwards" },
  },
];

export const scene = {
  id: "present-simple",
  kicker: "Present Simple · المضارع البسيط",
  titleAr: "الشمس تشرق كل يوم",
  sentence: "The sun rises every day.",
  translationAr: "تشرق الشمس كل يوم — روتين يتكرّر.",
  badge: "every day = روتين",
  duration: 5,
  captionAt: 1.15,
  wordStep: 0.35,
  // ترجمة كلمة بكلمة (تظهر عند النقر على الكلمة)
  glosses: ["ال التعريف", "شمس", "يشرق", "كل", "يوم"],
  // عناصر تفاعلية داخل المشهد: مرور/نقر يعرض الترجمة وينطق عند اللزوم
  hotspots: [
    { target: ".u1-sun", gloss: "sun = شمس", speak: "sun" },
    { target: ".u1-hillB", gloss: "hills = تلال", speak: "hills" },
    { target: ".u1-breathe", gloss: "He raises his hand = يرفع يده" },
  ],
  // إشارات سينمائية: وميض + اهتزاز خفيف عند اكتمال الشروق
  cues: [
    { at: 2.5, type: "flash" },
    { at: 2.5, type: "shake" },
  ],
  render,
  steps,
};

export default scene;
