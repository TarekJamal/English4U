/* ==========================================================================
   Unit 06 — Future Simple · المستقبل البسيط
   الفكرة البصرية: قرار اليوم يطير عبر بوابة مضيئة إلى غدٍ مشرق.
   المشهد: فجر يتنفّس، بوابة قوسية تتوهّج بالشمس، شخص يرمي طائرة ورقية،
   مسار متقطّع على الأرض، لافتة TOMORROW، ويراعات تضيء بعد العبور.
   اللمسات: windup ثم إطلاق، طائرة تمرّ خلف إطار البوابة، ذيل نقاط متتابع،
   نبض بوابة عند العبور، ونجوم تنطفئ مع الشروق.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CSS = `
  .u6-rays, .u6-arm, .u6-sign, .u6-board, .u6-plane, .u6-trail,
  .u6-fly, .u6-blade, .u6-scarf, .u6-hair, .u6-breathe, .u6-step,
  .u6-glow, .u6-horizon, .u6-ring { transform-box: fill-box; }
  .u6-glow, .u6-ring, .u6-trail, .u6-fly { transform-origin: 50% 50%; }
  .u6-breathe, .u6-horizon, .u6-blade { transform-origin: 50% 100%; }
  .u6-scarf { transform-origin: 100% 50%; }
  .u6-hair { transform-origin: 50% 94%; }
  .u6-rays { transform-box: view-box; transform-origin: 236px 196px; }
  .u6-arm { transform-origin: 50% 0%; }
  .u6-sign { transform-origin: 50% 100%; }
  .u6-board { transform-origin: 50% 50%; }
  .u6-plane { transform-origin: 50% 50%; }
`;

const TRAILS = [
  { i: 1, x: 132, y: 170, at: 1.1 },
  { i: 2, x: 158, y: 158, at: 1.5 },
  { i: 3, x: 185, y: 154, at: 1.82 },
  { i: 4, x: 214, y: 158, at: 2.14 },
  { i: 5, x: 243, y: 152, at: 2.56 },
  { i: 6, x: 270, y: 140, at: 2.92 },
  { i: 7, x: 298, y: 114, at: 3.38 },
];

const FLIES = [
  { i: "a", x: 300, y: 208, at: 3.2 },
  { i: "b", x: 320, y: 184, at: 3.34 },
  { i: "c", x: 282, y: 174, at: 3.48 },
  { i: "d", x: 330, y: 158, at: 3.62 },
];

const STEPS = [116, 133, 150, 167, 184, 201];

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E293B"/>
      <stop offset=".42" stop-color="#2E4C86"/>
      <stop offset=".72" stop-color="#6C8FC6"/>
      <stop offset=".9" stop-color="#FCD34D"/>
      <stop offset="1" stop-color="#F59E0B"/>
    </linearGradient>
    <linearGradient id="${p}-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#0B1220"/>
    </linearGradient>
    <radialGradient id="${p}-sun" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FEF3C7"/>
      <stop offset=".55" stop-color="#FDE68A"/>
      <stop offset="1" stop-color="#F59E0B"/>
    </radialGradient>
    <radialGradient id="${p}-sun-glow" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FDE68A" stop-opacity=".72"/>
      <stop offset=".6" stop-color="#F59E0B" stop-opacity=".26"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}-inside" cx=".5" cy=".68" r=".7">
      <stop offset="0" stop-color="#FEF3C7" stop-opacity=".85"/>
      <stop offset=".55" stop-color="#FCD34D" stop-opacity=".32"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity=".06"/>
    </radialGradient>
    <linearGradient id="${p}-gate" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FDE68A"/>
      <stop offset=".55" stop-color="#F59E0B"/>
      <stop offset="1" stop-color="#D97706"/>
    </linearGradient>
    <clipPath id="${p}-gate-clip">
      <path d="M184 246 L184 152 A52 52 0 0 1 288 152 L288 246 Z"/>
    </clipPath>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · فجر -->
  <rect width="400" height="300" fill="url(#${p}-sky)"/>

  <!-- سحاب بعيد (parallax) -->
  <g class="u6-cloud-a" fill="#F8FAFC" opacity=".16">
    <ellipse cx="92" cy="82" rx="34" ry="9"/>
    <ellipse cx="118" cy="77" rx="20" ry="7"/>
  </g>
  <g class="u6-cloud-b" fill="#F8FAFC" opacity=".12">
    <ellipse cx="300" cy="118" rx="42" ry="8"/>
    <ellipse cx="270" cy="113" rx="20" ry="6"/>
  </g>

  <!-- نجوم تنطفئ مع الشروق -->
  <g class="u6-stars" data-particles fill="#F8FAFC" opacity=".82">
    <circle cx="34" cy="30" r="2"/>
    <circle cx="82" cy="54" r="1.5"/>
    <circle cx="142" cy="24" r="1.8"/>
    <circle cx="188" cy="46" r="1.4"/>
    <circle cx="296" cy="34" r="1.6"/>
    <circle cx="340" cy="22" r="2.1"/>
    <circle cx="368" cy="56" r="1.5"/>
  </g>

  <!-- L1 · البوابة: شمس وأشعة داخل القوس -->
  <g clip-path="url(#${p}-gate-clip)">
    <rect x="184" y="96" width="104" height="150" fill="url(#${p}-inside)"/>
    <g class="u6-rays" stroke="#FBBF24" stroke-width="3" stroke-linecap="round" opacity=".55">
      <line x1="292" y1="196" x2="308" y2="196"/>
      <line x1="275.6" y1="235.6" x2="286.9" y2="246.9"/>
      <line x1="236" y1="252" x2="236" y2="268"/>
      <line x1="196.4" y1="235.6" x2="185.1" y2="246.9"/>
      <line x1="180" y1="196" x2="164" y2="196"/>
      <line x1="196.4" y1="156.4" x2="185.1" y2="145.1"/>
      <line x1="236" y1="140" x2="236" y2="124"/>
      <line x1="275.6" y1="156.4" x2="286.9" y2="145.1"/>
    </g>
    <circle class="u6-glow" cx="236" cy="196" r="62" fill="url(#${p}-sun-glow)"/>
    <circle cx="236" cy="196" r="36" fill="url(#${p}-sun)"/>
    <circle cx="236" cy="196" r="26" fill="#FEF3C7" opacity=".55"/>
  </g>

  <!-- L1 · توهّج الأفق -->
  <ellipse class="u6-horizon" cx="236" cy="246" rx="150" ry="26" fill="#FCD34D" opacity="0"/>

  <!-- L1 · الأرض -->
  <rect y="246" width="400" height="54" fill="url(#${p}-ground)"/>
  <rect y="246" width="400" height="1.6" fill="#F59E0B" opacity=".45"/>
  <ellipse cx="236" cy="252" rx="54" ry="8" fill="#F59E0B" opacity=".16"/>

  <!-- عشب -->
  <g stroke="#0F172A" stroke-width="2.4" stroke-linecap="round" fill="none" opacity=".9">
    <path class="u6-blade" d="M28 292q-4-11 2-18"/>
    <path class="u6-blade" d="M44 294q3-10 9-15"/>
    <path class="u6-blade" d="M360 292q-3-10 3-16"/>
    <path class="u6-blade" d="M374 294q4-9 9-13"/>
  </g>
  <g stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" fill="none" opacity=".35">
    <path class="u6-blade" d="M20 288q3-7 8-10"/>
    <path class="u6-blade" d="M386 290q-3-7-8-9"/>
  </g>

  <!-- L2 · مسار النقاط على الأرض -->
  ${STEPS.map(
    (x, i) => `<g class="u6-step u6-step-${i + 1}" opacity="0">
      <g transform="translate(${x},262)">
        <path d="M0 -5 L7 0 L0 5" fill="none" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    </g>`
  ).join("")}

  <!-- L2 · لافتة TOMORROW -->
  <ellipse cx="338" cy="247" rx="11" ry="2.6" fill="#000" opacity=".35"/>
  <g class="u6-sign">
    <rect x="336" y="204" width="4" height="42" rx="2" fill="#94A3B8"/>
    <g class="u6-board">
      <path d="M306 186 h46 l12 12 -12 12 h-46 z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1.4"/>
      <text x="331" y="203.8" text-anchor="middle" font-family="Inter, sans-serif" font-size="8" font-weight="800" letter-spacing=".5" fill="#1E293B">TOMORROW</text>
    </g>
  </g>

  <!-- L3 · الشخص يرمي -->
  <g transform="translate(86,246)">
    <ellipse cx="0" cy="2" rx="19" ry="4" fill="#0B1220" opacity=".45"/>
    <g class="u6-breathe">
      <rect x="-7" y="-28" width="5.6" height="28" rx="2.8" fill="#1E293B"/>
      <rect x="1.4" y="-28" width="5.6" height="28" rx="2.8" fill="#334155"/>
      <rect x="-9" y="-58" width="18" height="32" rx="9" fill="#2563EB"/>
      <path d="M-9 -52 q9 5 18 0" fill="none" stroke="#1D4ED8" stroke-width="1.6" opacity=".8"/>
      <g class="u6-arm">
        <rect x="-2.5" y="-56" width="5" height="26" rx="2.5" fill="#2563EB"/>
        <circle cx="0" cy="-30" r="2.8" fill="#F5C39B"/>
      </g>
      <circle cx="0" cy="-68" r="10" fill="#F5C39B"/>
      <path class="u6-hair" d="M-10 -68 a10 10 0 0 1 20 0 c-3-6.4-17-6.4-20 0z" fill="#1E293B"/>
      <path class="u6-scarf" d="M-6 -60 q-11 1 -16 -5 q5 9 16 7 z" fill="#F59E0B"/>
    </g>
  </g>

  <!-- ذيل الطائرة -->
  ${TRAILS.map(
    (t) => `<circle class="u6-trail u6-tr-${t.i}" data-particles cx="${t.x}" cy="${t.y}" r="2.8" fill="#FDE68A" opacity="0"/>`
  ).join("")}

  <!-- أثر شبحي خلف الطائرة: نسختان شفافتان متأخرتان -->
  <g class="u6-ghost1" opacity="0">
    <g transform="translate(109,182)">
      <path d="M0 0 L30 6 L5 14 L7.6 6.2 Z" fill="#DBEAFE"/>
    </g>
  </g>
  <g class="u6-ghost2" opacity="0">
    <g transform="translate(109,182)">
      <path d="M0 0 L30 6 L5 14 L7.6 6.2 Z" fill="#BFDBFE"/>
    </g>
  </g>

  <!-- L4 · الطائرة الورقية -->
  <g class="u6-plane">
    <g transform="translate(109,182)">
      <path d="M0 0 L30 6 L5 14 L7.6 6.2 Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
      <path d="M0 0 L7.6 6.2 L5 14" fill="#DBEAFE" opacity=".9"/>
      <path d="M7.6 6.2 L30 6" fill="none" stroke="#93C5FD" stroke-width="1"/>
    </g>
  </g>

  <!-- إطار البوابة (فوق الطائرة: تعبر خلفه) -->
  <path d="M184 246 L184 152 A52 52 0 0 1 288 152 L288 246 Z" fill="none" stroke="#F59E0B" stroke-width="16" stroke-linejoin="round" opacity=".16"/>
  <path d="M184 246 L184 152 A52 52 0 0 1 288 152 L288 246 Z" fill="none" stroke="url(#${p}-gate)" stroke-width="7.5" stroke-linejoin="round"/>
  <path d="M188 246 L188 152 A48 48 0 0 1 284 152 L284 246" fill="none" stroke="#FEF3C7" stroke-width="1.6" opacity=".5"/>
  <rect x="176" y="243" width="120" height="6" rx="3" fill="#F59E0B" opacity=".4"/>

  <!-- نبضة البوابة عند العبور -->
  <circle class="u6-ring" cx="236" cy="152" r="54" fill="none" stroke="#FDE68A" stroke-width="2.6" opacity="0"/>

  <!-- L5 · يرقات الضوء بعد العبور -->
  ${FLIES.map(
    (f) => `<circle class="u6-fly u6-fly-${f.i}" data-particles cx="${f.x}" cy="${f.y}" r="2.2" fill="#FDE68A" opacity="0"/>`
  ).join("")}`;
}

const trail = (t) => ({
  at: t.at,
  target: `.u6-tr-${t.i}`,
  keyframes: [
    { offset: 0, opacity: 0, transform: "scale(.35)" },
    { offset: 0.3, opacity: 0.7, transform: "scale(1)" },
    { offset: 1, opacity: 0, transform: "scale(1.8)" },
  ],
  options: { duration: 0.8, easing: BASE_EASING },
});

const fly = (f) => ({
  at: f.at,
  target: `.u6-fly-${f.i}`,
  keyframes: [
    { offset: 0, opacity: 0, transform: "translate(0,0) scale(.6)" },
    { offset: 0.3, opacity: 0.9, transform: "translate(-3px,-7px) scale(1)" },
    { offset: 0.68, opacity: 0.55, transform: "translate(2px,-14px) scale(.9)" },
    { offset: 1, opacity: 0, transform: "translate(4px,-22px) scale(.65)" },
  ],
  options: { duration: 1.5, iterations: 2, easing: BASE_EASING },
});

const steps = [
  /* parallax: سحاب بسرعتين */
  { at: 0, target: ".u6-cloud-a", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-26px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u6-cloud-b", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-44px)" }], options: { duration: 5, easing: "linear" } },

  /* النجوم تنطفئ: الفجر يبدأ */
  { at: 0.35, target: ".u6-stars", keyframes: [{ opacity: 0.82 }, { opacity: 0 }], options: { duration: 1.3, easing: BASE_EASING } },

  /* الشمس تنبض خلف القوس */
  {
    at: 0.2,
    target: ".u6-glow",
    keyframes: [{ transform: "scale(0.94)", opacity: 0.85 }, { transform: "scale(1.06)", opacity: 1 }],
    options: { duration: 1.6, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },

  /* أشعة تدور ببطء */
  { at: 0.1, target: ".u6-rays", keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(22deg)" }], options: { duration: 4.9, easing: "linear" } },

  /* توهّج الأفق يتمدد */
  { at: 0.3, target: ".u6-horizon", keyframes: [{ opacity: 0, transform: "scaleX(.55)" }, { opacity: 0.5, transform: "scaleX(1)" }], options: { duration: 1.9, easing: BASE_EASING } },

  /* المسار: علامات تظهر بإزاحة 150ms */
  ...STEPS.map((_, i) => ({
    at: 0.55 + i * 0.15,
    target: `.u6-step-${i + 1}`,
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(4px) scale(.7)" },
      { offset: 0.55, opacity: 0.85, transform: "translateY(0) scale(1)" },
      { offset: 1, opacity: 0.7, transform: "translateY(0) scale(1)" },
    ],
    options: { duration: 0.55, easing: SPRING_EASING },
  })),

  /* الذراع: anticipation ثم إطلاق */
  {
    at: 0.3,
    target: ".u6-arm",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)", easing: BASE_EASING },
      { offset: 0.2, transform: "rotate(148deg)", easing: SPRING_EASING },
      { offset: 0.46, transform: "rotate(250deg)", easing: BASE_EASING },
      { offset: 0.64, transform: "rotate(243deg)", easing: SPRING_EASING },
      { offset: 1, transform: "rotate(238deg)" },
    ],
    options: { duration: 1.15 },
  },

  /* ردّ فعل الجسم: ميل خفيف ثم استقرار */
  {
    at: 0.3,
    target: ".u6-breathe",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)" },
      { offset: 0.3, transform: "rotate(-3deg)", easing: BASE_EASING },
      { offset: 0.55, transform: "rotate(4deg)", easing: SPRING_EASING },
      { offset: 1, transform: "rotate(0deg)" },
    ],
    options: { duration: 1.3 },
  },

  /* الشعر والوشاح يتبعان الحركة */
  {
    at: 0.42,
    target: ".u6-hair",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)" },
      { offset: 0.35, transform: "rotate(-7deg)", easing: BASE_EASING },
      { offset: 1, transform: "rotate(0deg)" },
    ],
    options: { duration: 1.4 },
  },
  {
    at: 0.35,
    target: ".u6-scarf",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(-16deg)" }],
    options: { duration: 0.5, iterations: 6, direction: "alternate", easing: BASE_EASING },
  },

  /* الطائرة: تظهر في اليد عند الإطلاق ثم تعبر البوابة */
  {
    at: 0.8,
    target: ".u6-plane",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translate(0,0) rotate(0deg) scale(.92)", easing: BASE_EASING },
      { offset: 0.04, opacity: 1, transform: "translate(1px,-1px) rotate(-1deg) scale(.93)", easing: BASE_EASING },
      { offset: 0.16, transform: "translate(34px,-26px) rotate(-10deg) scale(.97)", easing: BASE_EASING },
      { offset: 0.42, transform: "translate(114px,-20px) rotate(-4deg) scale(1)", easing: BASE_EASING },
      { offset: 0.68, transform: "translate(174px,-54px) rotate(-16deg) scale(.96)", easing: BASE_EASING },
      { offset: 1, transform: "translate(224px,-102px) rotate(-24deg) scale(.86)" },
    ],
    options: { duration: 3.3 },
  },

  /* الأثر الشبحي يتبع نفس المسار متأخراً (trail) */
  {
    at: 0.98,
    target: ".u6-ghost1",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translate(0,0) rotate(0deg) scale(.92)" },
      { offset: 0.04, opacity: 0.3, transform: "translate(1px,-1px) rotate(-1deg) scale(.93)" },
      { offset: 0.16, opacity: 0.3, transform: "translate(34px,-26px) rotate(-10deg) scale(.97)" },
      { offset: 0.42, opacity: 0.3, transform: "translate(114px,-20px) rotate(-4deg) scale(1)" },
      { offset: 0.68, opacity: 0.3, transform: "translate(174px,-54px) rotate(-16deg) scale(.96)" },
      { offset: 1, opacity: 0.3, transform: "translate(224px,-102px) rotate(-24deg) scale(.86)" },
    ],
    options: { duration: 3.3 },
  },
  {
    at: 1.16,
    target: ".u6-ghost2",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translate(0,0) rotate(0deg) scale(.92)" },
      { offset: 0.04, opacity: 0.16, transform: "translate(1px,-1px) rotate(-1deg) scale(.93)" },
      { offset: 0.16, opacity: 0.16, transform: "translate(34px,-26px) rotate(-10deg) scale(.97)" },
      { offset: 0.42, opacity: 0.16, transform: "translate(114px,-20px) rotate(-4deg) scale(1)" },
      { offset: 0.68, opacity: 0.16, transform: "translate(174px,-54px) rotate(-16deg) scale(.96)" },
      { offset: 1, opacity: 0.16, transform: "translate(224px,-102px) rotate(-24deg) scale(.86)" },
    ],
    options: { duration: 3.3 },
  },

  /* ذيل النقاط */
  ...TRAILS.map(trail),

  /* نبض البوابة عند الدخول والخروج */
  {
    at: 1.7,
    target: ".u6-ring",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.78)" },
      { offset: 0.4, opacity: 0.55, transform: "scale(1.08)" },
      { offset: 1, opacity: 0, transform: "scale(1.34)" },
    ],
    options: { duration: 1.45, iterations: 2, easing: BASE_EASING },
  },

  /* اللافتة تتمايل مع العبور */
  {
    at: 3.15,
    target: ".u6-sign",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)" },
      { offset: 0.35, transform: "rotate(-2.4deg)", easing: SPRING_EASING },
      { offset: 0.7, transform: "rotate(1.4deg)", easing: BASE_EASING },
      { offset: 1, transform: "rotate(0deg)" },
    ],
    options: { duration: 1.2 },
  },
  {
    at: 3.2,
    target: ".u6-board",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(-3deg)" }],
    options: { duration: 0.42, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },

  /* اليراعات تضيء في المستقبل */
  ...FLIES.map(fly),

  /* العشب يتمايل */
  {
    at: 0.2,
    target: ".u6-blade",
    keyframes: [{ transform: "rotate(-2deg)" }, { transform: "rotate(2.4deg)" }],
    options: { duration: 1.5, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
];

export const scene = {
  id: "future-simple",
  kicker: "Future Simple · المستقبل البسيط",
  titleAr: "سأحاول مرة أخرى غداً",
  sentence: "I will try again tomorrow.",
  translationAr: "سأحاول مرة أخرى غداً — قرار للمستقبل، والبوابة مفتوحة.",
  badge: "will + base verb",
  duration: 5,
  captionAt: 1.1,
  wordStep: 0.35,
  glosses: ["أنا", "سـ (للمستقبل)", "أحاول", "مرة أخرى", "غداً"],
  hotspots: [
    { target: ".u6-plane", gloss: "paper plane = طائرة ورقية", speak: "paper plane" },
    { target: ".u6-sign", gloss: "tomorrow = غداً", speak: "tomorrow" },
  ],
  // وميض + اهتزاز خفيف عند عبور الطائرة البوابة
  cues: [
    { at: 2.2, type: "flash" },
    { at: 2.2, type: "shake" },
  ],
  render,
  steps,
};

export default scene;
