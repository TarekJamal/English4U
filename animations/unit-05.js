/* ==========================================================================
   Unit 05 — Past Continuous · الماضي المستمر
   الفكرة البصرية: صورة قديمة على مكتب، لكنها "تُعرض" الآن: المطر لا يتوقف
   داخل الإطار، والرجل واقف بمظلته، والساعة ثبتت عند الثامنة.
   المشهد: شريط فيلم + بولارويد + مطر متواصل + مصباح شارع + ظلال مبانٍ
   + ختم PAST يهبط على الصورة.
   اللمسات: فلاش كاميرا، إطار يهبط بارتداد، مطر بثلاث طبقات سرعة، تموجات
   ماء، اهتزاز إطار عند الختم، ولمعة زجاج تمرّ على الصورة.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CSS = `
  .u5-frame, .u5-jolt, .u5-holes, .u5-ripple, .u5-bob,
  .u5-leg, .u5-scarf, .u5-lamp, .u5-stamp, .u5-dust, .u5-sheen,
  .u5-flash { transform-box: fill-box; }
  .u5-frame, .u5-jolt { transform-origin: 50% 50%; }
  .u5-stamp, .u5-dust, .u5-ripple, .u5-lamp, .u5-flash { transform-origin: 50% 50%; }
  .u5-bob { transform-origin: 50% 100%; }
  .u5-leg { transform-origin: 50% 0%; }
  .u5-scarf { transform-origin: 100% 50%; }
  .u5-umbrella { transform-box: fill-box; transform-origin: 50% 100%; }
  .u5-hand { transform-box: fill-box; transform-origin: 50% 100%; }
`;

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-desk" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#1E293B"/>
      <stop offset=".55" stop-color="#17223A"/>
      <stop offset="1" stop-color="#0B1220"/>
    </linearGradient>
    <radialGradient id="${p}-spot" cx=".5" cy=".38" r=".66">
      <stop offset="0" stop-color="#F59E0B" stop-opacity=".17"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-paper" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FFFFFF"/>
      <stop offset="1" stop-color="#E9EEF5"/>
    </linearGradient>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#64748B"/>
      <stop offset=".55" stop-color="#3B4A63"/>
      <stop offset="1" stop-color="#1E293B"/>
    </linearGradient>
    <linearGradient id="${p}-street" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#111C33"/>
      <stop offset="1" stop-color="#0B1220"/>
    </linearGradient>
    <radialGradient id="${p}-bulb" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FDE68A" stop-opacity=".85"/>
      <stop offset=".45" stop-color="#F59E0B" stop-opacity=".38"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-sheen" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FFFFFF" stop-opacity="0"/>
      <stop offset=".5" stop-color="#FFFFFF" stop-opacity=".5"/>
      <stop offset="1" stop-color="#FFFFFF" stop-opacity="0"/>
    </linearGradient>
    <clipPath id="${p}-photo">
      <rect x="74" y="40" width="252" height="172" rx="2"/>
    </clipPath>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · المكتب -->
  <rect width="400" height="300" fill="url(#${p}-desk)"/>
  <rect width="400" height="300" fill="url(#${p}-spot)"/>

  <!-- شريط الفيلم خلف الإطار -->
  <rect y="266" width="400" height="34" fill="#080F1C"/>
  <rect y="266" width="400" height="1.4" fill="#F59E0B" opacity=".35"/>
  <g class="u5-holes" fill="#2E3A50">
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]
      .map((i) => `<rect x="${-26 + i * 22}" y="271" width="10" height="6" rx="1.4"/>`)
      .join("")}
    ${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21]
      .map((i) => `<rect x="${-26 + i * 22}" y="289" width="10" height="6" rx="1.4"/>`)
      .join("")}
  </g>

  <!-- ظل الإطار على المكتب -->
  <ellipse cx="202" cy="259" rx="148" ry="9" fill="#000000" opacity=".42"/>

  <!-- L2 · الإطار -->
  <g class="u5-frame">
    <g class="u5-jolt">
      <rect x="58" y="24" width="284" height="228" rx="8" fill="url(#${p}-paper)"/>
      <rect x="58" y="24" width="284" height="228" rx="8" fill="none" stroke="#0F172A" stroke-opacity=".08" stroke-width="1.4"/>

      <!-- الصورة -->
      <g clip-path="url(#${p}-photo)">
        <rect x="74" y="40" width="252" height="172" fill="url(#${p}-sky)"/>

        <!-- سحاب عاصف -->
        <g class="u5-cloud">
          <ellipse cx="132" cy="64" rx="42" ry="15" fill="#475569" opacity=".55"/>
          <ellipse cx="158" cy="56" rx="26" ry="11" fill="#586A84" opacity=".45"/>
          <ellipse cx="248" cy="48" rx="48" ry="14" fill="#475569" opacity=".5"/>
        </g>

        <!-- مبانٍ -->
        <g fill="#1E293B" opacity=".78">
          <rect x="74" y="152" width="30" height="48"/>
          <rect x="110" y="134" width="26" height="66"/>
          <rect x="142" y="158" width="22" height="42"/>
          <rect x="170" y="128" width="30" height="72"/>
          <rect x="206" y="150" width="24" height="50"/>
          <rect x="236" y="138" width="30" height="62"/>
          <rect x="272" y="156" width="24" height="44"/>
          <rect x="302" y="142" width="24" height="58"/>
        </g>
        <g fill="#F59E0B" opacity=".8">
          <rect x="116" y="142" width="3" height="4"/>
          <rect x="124" y="152" width="3" height="4"/>
          <rect x="178" y="138" width="3" height="4"/>
          <rect x="188" y="150" width="3" height="4"/>
          <rect x="244" y="148" width="3" height="4"/>
          <rect x="252" y="160" width="3" height="4"/>
          <rect x="308" y="152" width="3" height="4"/>
          <rect x="314" y="168" width="3" height="4"/>
        </g>

        <!-- مصباح الشارع -->
        <path d="M102 122 L62 200 L142 200 Z" fill="#F59E0B" opacity=".1"/>
        <rect x="100.6" y="124" width="2.8" height="76" fill="#0F172A" opacity=".85"/>
        <circle class="u5-lamp" cx="102" cy="120" r="19" fill="url(#${p}-bulb)"/>
        <circle cx="102" cy="120" r="3.4" fill="#FDE68A"/>

        <!-- الشارع المبلل -->
        <rect x="74" y="198" width="252" height="14" fill="url(#${p}-street)"/>
        <ellipse cx="102" cy="204" rx="19" ry="3" fill="#F59E0B" opacity=".26"/>
        <ellipse cx="236" cy="205" rx="17" ry="2.6" fill="#93C5FD" opacity=".18"/>

        <!-- تموجات الماء -->
        <ellipse class="u5-ripple" cx="236" cy="205" rx="11" ry="2.8" fill="none" stroke="#BFDBFE" stroke-width="1.4" opacity="0"/>
        <ellipse class="u5-ripple" cx="152" cy="203" rx="9" ry="2.4" fill="none" stroke="#BFDBFE" stroke-width="1.2" opacity="0"/>

        <!-- الساعة: ثبتت عند الثامنة -->
        <g>
          <circle cx="298" cy="68" r="17" fill="#F8FAFC" opacity=".95"/>
          <circle cx="298" cy="68" r="17" fill="none" stroke="#94A3B8" stroke-width="1.6"/>
          <g stroke="#94A3B8" stroke-width="1.1" stroke-linecap="round">
            <line x1="298" y1="53.5" x2="298" y2="56"/>
            <line x1="298" y1="80" x2="298" y2="82.5"/>
            <line x1="283.5" y1="68" x2="286" y2="68"/>
            <line x1="310" y1="68" x2="312.5" y2="68"/>
          </g>
          <line x1="298" y1="68" x2="298" y2="54" stroke="#1E293B" stroke-width="1.6" stroke-linecap="round"/>
          <g class="u5-hand">
            <g transform="translate(298,68)">
              <line x1="0" y1="0" x2="0" y2="-9" stroke="#1E293B" stroke-width="2.2" stroke-linecap="round"/>
            </g>
          </g>
          <circle cx="298" cy="68" r="1.7" fill="#EF4444"/>
        </g>

        <!-- المطر: الطبقة الخلفية -->
        <g class="u5-rain-1" stroke="#DBEAFE" stroke-width="1.5" stroke-linecap="round" opacity=".6">
          <line x1="88" y1="36" x2="88" y2="50"/>
          <line x1="126" y1="42" x2="126" y2="56"/>
          <line x1="164" y1="34" x2="164" y2="50"/>
          <line x1="202" y1="44" x2="202" y2="58"/>
          <line x1="240" y1="38" x2="240" y2="52"/>
        </g>
        <g class="u5-rain-2" stroke="#DBEAFE" stroke-width="1.9" stroke-linecap="round" opacity=".72">
          <line x1="106" y1="40" x2="106" y2="58"/>
          <line x1="148" y1="48" x2="148" y2="65"/>
          <line x1="188" y1="40" x2="188" y2="58"/>
          <line x1="282" y1="44" x2="282" y2="62"/>
          <line x1="316" y1="38" x2="316" y2="56"/>
        </g>

        <!-- الرجل والمظلة -->
        <g transform="translate(236,206)">
          <ellipse cx="0" cy="1.4" rx="15" ry="3" fill="#0B1220" opacity=".5"/>
          <g class="u5-bob">
            <g class="u5-leg u5-leg-a">
              <rect x="-7" y="-16" width="5.4" height="16" rx="2.7" fill="#1E293B"/>
            </g>
            <g class="u5-leg u5-leg-b">
              <rect x="2" y="-16" width="5.4" height="16" rx="2.7" fill="#334155"/>
            </g>
            <path d="M-8.6 -41 h17.2 v22 q0 3.6 -3.6 3.6 h-10 q-3.6 0 -3.6 -3.6 z" fill="#2563EB"/>
            <path d="M-8.6 -41 q8.6 5 17.2 0" fill="none" stroke="#1D4ED8" stroke-width="1.6"/>
            <rect x="-8.6" y="-40" width="17.2" height="3" fill="#1D4ED8" opacity=".55"/>
            <circle cx="0" cy="-48" r="7.4" fill="#F5C39B"/>
            <path d="M-7.4 -48 a7.4 7.4 0 0 1 14.8 0 q-7.4 -4.6 -14.8 0z" fill="#1E293B"/>
            <path class="u5-scarf" d="M-5 -42.5 q-9 1.6 -14 -2.6 q4 7.4 14 5.8 z" fill="#F59E0B"/>
            <circle cx="9" cy="-39" r="2.6" fill="#F5C39B"/>
            <g class="u5-umbrella">
              <g transform="translate(9,0)">
                <line x1="0" y1="-39" x2="0" y2="-64" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round"/>
                <path d="M-27 -64 Q0 -86 27 -64 Q13.5 -57 0 -64 Q-13.5 -57 -27 -64 Z" fill="#EF4444"/>
                <path d="M-27 -64 Q0 -86 27 -64" fill="none" stroke="#FCA5A5" stroke-width="1.4" opacity=".6"/>
                <path d="M-15 -71 q2.4 -4.6 6.4 -5.6" fill="none" stroke="#F8FAFC" stroke-width="1.4" stroke-linecap="round" opacity=".55"/>
                <path d="M0 -64 q5 2.6 3.2 6.6" fill="none" stroke="#1E293B" stroke-width="1.8" stroke-linecap="round"/>
              </g>
            </g>
          </g>
        </g>

        <!-- المطر: الطبقة الأمامية -->
        <g class="u5-rain-3" stroke="#E0EAFF" stroke-width="2.4" stroke-linecap="round" opacity=".55">
          <line x1="96" y1="52" x2="96" y2="72"/>
          <line x1="222" y1="46" x2="222" y2="68"/>
          <line x1="304" y1="56" x2="304" y2="76"/>
        </g>

        <!-- لمعة الزجاج -->
        <rect class="u5-sheen" x="74" y="40" width="52" height="172" fill="url(#${p}-sheen)" opacity="0"/>

        <!-- ظل داخلي خفيف -->
        <rect x="74" y="40" width="252" height="172" fill="none" stroke="#0B1220" stroke-opacity=".22" stroke-width="2"/>
      </g>

      <!-- حاشية الصورة -->
      <line x1="160" y1="224" x2="240" y2="224" stroke="#CBD5E1" stroke-width="1.4"/>
      <text x="200" y="242" text-anchor="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" letter-spacing="2.2" fill="#1E293B">8:00 PM · RAIN</text>

      <!-- ختم PAST -->
      <g class="u5-stamp" opacity="0">
        <g transform="translate(150,92) rotate(-12)">
          <rect x="-37" y="-13.5" width="74" height="27" rx="5" fill="#EF4444" fill-opacity=".1" stroke="#EF4444" stroke-width="3.4"/>
          <text x="0" y="5" text-anchor="middle" font-family="Inter, sans-serif" font-size="14" font-weight="800" letter-spacing="2.6" fill="#EF4444">PAST</text>
        </g>
      </g>
      <circle class="u5-dust" cx="150" cy="92" r="42" fill="none" stroke="#EF4444" stroke-width="2" opacity="0"/>
    </g>
  </g>

  <!-- فلاش الكاميرا -->
  <rect class="u5-flash" width="400" height="300" fill="#F8FAFC" opacity="0"/>`;
}

const rain = (target, at, duration, iterations) => ({
  at,
  target,
  keyframes: [{ transform: "translateY(0)" }, { transform: "translateY(172px)" }],
  options: { duration, iterations, easing: "linear" },
});

const steps = [
  /* فلاش الكاميرا: الصورة تُلتقط الآن */
  {
    at: 0.02,
    target: ".u5-flash",
    keyframes: [
      { offset: 0, opacity: 0 },
      { offset: 0.16, opacity: 0.88 },
      { offset: 1, opacity: 0 },
    ],
    options: { duration: 0.55, easing: BASE_EASING },
  },

  /* الإطار يهبط على المكتب بارتداد */
  {
    at: 0.06,
    target: ".u5-frame",
    keyframes: [
      { offset: 0, transform: "translateY(-26px) scale(1.045) rotate(-3.2deg)", easing: BASE_EASING },
      { offset: 0.62, transform: "translateY(3px) scale(0.995) rotate(-1deg)", easing: SPRING_EASING },
      { offset: 0.82, transform: "translateY(-1px) scale(1.002) rotate(-1.5deg)", easing: BASE_EASING },
      { offset: 1, transform: "translateY(0) scale(1) rotate(-1.2deg)" },
    ],
    options: { duration: 1 },
  },

  /* شريط الفيلم يتحرك ببطء = لقطات تمرّ */
  { at: 0, target: ".u5-holes", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-22px)" }], options: { duration: 5, easing: "linear" } },

  /* سحاب يمرّ ببطء داخل الصورة (parallax) */
  { at: 0, target: ".u5-cloud", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-14px)" }], options: { duration: 5, easing: "linear" } },

  /* المصباح ينبض */
  {
    at: 0.35,
    target: ".u5-lamp",
    keyframes: [{ transform: "scale(0.96)", opacity: 0.8 }, { transform: "scale(1.06)", opacity: 1 }],
    options: { duration: 1.5, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },

  /* عقرب الساعة يستقر عند الثامنة: الزمن توقف */
  {
    at: 0.38,
    target: ".u5-hand",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(240deg)" }],
    options: { duration: 0.6, easing: SPRING_EASING },
  },

  /* المطر المتواصل — ثلاث طبقات بسرعات مختلفة */
  rain(".u5-rain-1", 0.45, 0.95, 5),
  rain(".u5-rain-2", 0.6, 1.08, 4),
  rain(".u5-rain-3", 0.74, 1.22, 3),

  /* تموجات على الأرض المبللة */
  {
    at: 0.95,
    target: ".u5-ripple",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(0.25)" },
      { offset: 0.35, opacity: 0.5, transform: "scale(1)" },
      { offset: 1, opacity: 0, transform: "scale(1.6)" },
    ],
    options: { duration: 1.15, iterations: 4, easing: BASE_EASING },
  },

  /* الرجل: تنفّس وميل خفيف */
  {
    at: 0.6,
    target: ".u5-bob",
    keyframes: [{ transform: "translateY(0)" }, { transform: "translateY(-1.8px)" }],
    options: { duration: 0.72, iterations: 6, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.6,
    target: ".u5-leg-a",
    keyframes: [{ transform: "rotate(-6deg)" }, { transform: "rotate(7deg)" }],
    options: { duration: 0.78, iterations: 5, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.6,
    target: ".u5-leg-b",
    keyframes: [{ transform: "rotate(7deg)" }, { transform: "rotate(-6deg)" }],
    options: { duration: 0.78, iterations: 5, direction: "alternate", easing: BASE_EASING },
  },

  /* المظلة تتأرجح، والستارة الصغيرة (السيناريو) تهتز */
  {
    at: 0.8,
    target: ".u5-umbrella",
    keyframes: [{ transform: "rotate(-2.6deg)" }, { transform: "rotate(2.4deg)" }],
    options: { duration: 1.5, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.75,
    target: ".u5-scarf",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(-9deg)" }],
    options: { duration: 0.9, iterations: 5, direction: "alternate", easing: BASE_EASING },
  },

  /* الختم: PAST يهبط، الإطار يهتز */
  {
    at: 3.02,
    target: ".u5-stamp",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(2.45)" },
      { offset: 0.62, opacity: 0.95, transform: "scale(0.94)" },
      { offset: 0.82, opacity: 0.92, transform: "scale(1.02)" },
      { offset: 1, opacity: 0.9, transform: "scale(1)" },
    ],
    options: { duration: 0.55, easing: BASE_EASING },
  },
  {
    at: 3.1,
    target: ".u5-jolt",
    keyframes: [
      { offset: 0, transform: "translateY(0) rotate(0deg)" },
      { offset: 0.35, transform: "translateY(2.6px) rotate(0.35deg)" },
      { offset: 1, transform: "translateY(0) rotate(0deg)" },
    ],
    options: { duration: 0.36, easing: BASE_EASING },
  },
  {
    at: 3.12,
    target: ".u5-dust",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(0.55)" },
      { offset: 0.3, opacity: 0.45, transform: "scale(1.05)" },
      { offset: 1, opacity: 0, transform: "scale(1.5)" },
    ],
    options: { duration: 0.8, easing: BASE_EASING },
  },

  /* لمعة تمرّ على الزجاج بعد الختم */
  {
    at: 3.4,
    target: ".u5-sheen",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateX(0)" },
      { offset: 0.4, opacity: 0.22, transform: "translateX(92px)" },
      { offset: 1, opacity: 0, transform: "translateX(210px)" },
    ],
    options: { duration: 1.25, easing: BASE_EASING },
  },
];

export const scene = {
  id: "past-continuous",
  kicker: "Past Continuous · الماضي المستمر",
  titleAr: "كانت تمطر في الثامنة",
  sentence: "It was raining at eight.",
  translationAr: "كانت تمطر في الثامنة — فعل مستمر في لحظة ماضية، والوقت توقّف هناك.",
  badge: "was/were + -ing",
  duration: 5,
  captionAt: 1.15,
  wordStep: 0.35,
  glosses: ["إنها (الطقس)", "كانت", "تمطر", "في", "الثامنة"],
  hotspots: [
    { target: ".u5-umbrella", gloss: "umbrella = مظلة", speak: "umbrella" },
    { target: ".u5-rain-1", gloss: "rain = مطر", speak: "rain" },
    { target: ".u5-lamp", gloss: "lamp = مصباح", speak: "lamp" },
  ],
  cues: [
    { at: 3.05, type: "flash" },
    { at: 3.05, type: "shake" },
  ],
  render,
  steps,
};

export default scene;
