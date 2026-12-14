/* ==========================================================================
   Unit 02 — Present Continuous · المضارع المستمر
   الفكرة البصرية: هي تجري الآن = فعل يحدث في هذه اللحظة.
   المشهد: أرضية تتحرك بعكس الاتجاه + عدّاءة بدورة جري كاملة + غبار متطاير
   + ساعة NOW تدور + حلقات نبض.
   اللمسات: walk cycle متناوب، تأرجح أذرع بـ overlapping، squash & stretch،
   وparallax بثلاث سرعات.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CYCLE_A = "cubic-bezier(.45,0,.55,1)";

const CSS = `
  .u2-cloud-a, .u2-cloud-b, .u2-far, .u2-ground, .u2-runner,
  .u2-lean, .u2-bob, .u2-leg, .u2-arm, .u2-bun, .u2-shadow-in,
  .u2-puff, .u2-ring, .u2-line { transform-box: fill-box; }
  .u2-leg, .u2-arm { transform-origin: 50% 0%; }
  .u2-lean { transform-origin: 50% 100%; }
  .u2-shadow-in, .u2-bun, .u2-puff, .u2-ring { transform-origin: 50% 50%; }
  .u2-hand { transform-box: view-box; transform-origin: 46px 52px; }
`;

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#93C5FD"/>
      <stop offset=".62" stop-color="#DBEAFE"/>
      <stop offset="1" stop-color="#F8FAFC"/>
    </linearGradient>
    <linearGradient id="${p}-hill" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#6EE7B7"/>
      <stop offset="1" stop-color="#34D399"/>
    </linearGradient>
    <linearGradient id="${p}-ground" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#10B981"/>
      <stop offset="1" stop-color="#047857"/>
    </linearGradient>
    <radialGradient id="${p}-sun" cx=".4" cy=".36" r=".7">
      <stop offset="0" stop-color="#FEF3C7"/>
      <stop offset="1" stop-color="#F59E0B"/>
    </radialGradient>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · السماء -->
  <rect width="400" height="300" fill="url(#${p}-sky)"/>

  <circle cx="352" cy="50" r="30" fill="#FDE68A" opacity=".38"/>
  <circle cx="352" cy="50" r="20" fill="url(#${p}-sun)"/>

  <!-- L1 · سحاب parallax -->
  <g transform="translate(122,54)" opacity=".9">
    <g class="u2-cloud-a" fill="#FFFFFF">
      <ellipse cx="0" cy="6" rx="13" ry="8"/>
      <ellipse cx="14" cy="1" rx="17" ry="11"/>
      <ellipse cx="31" cy="7" rx="11" ry="7"/>
      <rect x="-11" y="7" width="53" height="9" rx="4.5"/>
    </g>
  </g>
  <g transform="translate(246,30)" opacity=".7">
    <g class="u2-cloud-b" fill="#FFFFFF">
      <ellipse cx="0" cy="5" rx="10" ry="6"/>
      <ellipse cx="11" cy="1" rx="13" ry="8"/>
      <ellipse cx="24" cy="5" rx="8" ry="5"/>
      <rect x="-8" y="5" width="40" height="7" rx="3.5"/>
    </g>
  </g>

  <!-- L1 · تلال بعيدة (parallax) -->
  <g class="u2-far">
    <path d="M-80 214 C -10 190 60 188 130 208 C 210 232 290 232 360 210 C 400 198 440 200 480 210 L480 300 L-80 300 Z" fill="url(#${p}-hill)"/>
  </g>

  <!-- L2 · الأرض -->
  <rect y="238" width="400" height="62" fill="url(#${p}-ground)"/>
  <rect y="272" width="400" height="12" fill="#A7F3D0" opacity=".35"/>

  <g class="u2-ground">
    <g fill="#065F46" opacity=".22">
      <ellipse cx="-40" cy="258" rx="10" ry="3"/>
      <ellipse cx="10" cy="264" rx="7" ry="2.4"/>
      <ellipse cx="70" cy="256" rx="9" ry="2.8"/>
      <ellipse cx="120" cy="266" rx="6" ry="2.2"/>
      <ellipse cx="176" cy="258" rx="10" ry="3"/>
      <ellipse cx="232" cy="266" rx="7" ry="2.4"/>
      <ellipse cx="290" cy="256" rx="9" ry="2.8"/>
      <ellipse cx="344" cy="265" rx="6" ry="2.2"/>
      <ellipse cx="400" cy="258" rx="10" ry="3"/>
      <ellipse cx="458" cy="266" rx="7" ry="2.4"/>
      <ellipse cx="512" cy="257" rx="9" ry="2.8"/>
    </g>
    <g fill="#F8FAFC" opacity=".45">
      <rect x="-30" y="276" width="22" height="3.4" rx="1.7"/>
      <rect x="48" y="276" width="22" height="3.4" rx="1.7"/>
      <rect x="126" y="276" width="22" height="3.4" rx="1.7"/>
      <rect x="204" y="276" width="22" height="3.4" rx="1.7"/>
      <rect x="282" y="276" width="22" height="3.4" rx="1.7"/>
      <rect x="360" y="276" width="22" height="3.4" rx="1.7"/>
      <rect x="438" y="276" width="22" height="3.4" rx="1.7"/>
    </g>
    <g stroke="#047857" stroke-width="2.2" stroke-linecap="round" fill="none" opacity=".55">
      <path d="M40 292q-3-8 2-13"/>
      <path d="M150 294q3-8 8-11"/>
      <path d="M262 292q-3-8 2-13"/>
      <path d="M372 294q3-8 8-11"/>
    </g>
  </g>

  <!-- L2 · خطوط سرعة خلف العدّاءة -->
  <g class="u2-line" stroke="#93C5FD" stroke-width="2.6" stroke-linecap="round">
    <line x1="252" y1="190" x2="282" y2="190"/>
    <line x1="266" y1="212" x2="300" y2="212"/>
    <line x1="244" y1="228" x2="270" y2="228"/>
  </g>

  <!-- L3 · العدّاءة -->
  <g transform="translate(110,244)">
    <g class="u2-runner">
      <ellipse class="u2-shadow-in" cx="0" cy="2" rx="25" ry="4.8" fill="#065F46" opacity=".26"/>

      <g class="u2-dust" fill="#ECFDF5">
        <circle class="u2-puff u2-puff-a" cx="-14" cy="-2" r="4"/>
        <circle class="u2-puff u2-puff-b" cx="8" cy="0" r="3"/>
        <circle class="u2-puff u2-puff-c" cx="-2" cy="-5" r="5"/>
      </g>

      <g class="u2-lean">
        <g class="u2-bob">
          <g class="u2-arm u2-arm-b">
            <rect x="-2.5" y="-57" width="5" height="25" rx="2.5" fill="#1D4ED8"/>
          </g>

          <g class="u2-leg u2-leg-a">
            <rect x="-4" y="-30" width="8" height="30" rx="4" fill="#1E293B"/>
          </g>
          <g class="u2-leg u2-leg-b">
            <rect x="-4" y="-30" width="8" height="30" rx="4" fill="#334155"/>
          </g>

          <rect x="-9" y="-58" width="18" height="30" rx="9" fill="#2563EB"/>
          <circle cx="0" cy="-68" r="11" fill="#F5C39B"/>
          <circle class="u2-bun" cx="-10" cy="-76" r="5" fill="#1E293B"/>

          <g class="u2-arm u2-arm-a">
            <rect x="-2.5" y="-57" width="5" height="25" rx="2.5" fill="#2563EB"/>
          </g>
        </g>
      </g>

      <circle class="u2-ring" cx="0" cy="-42" r="28" fill="none" stroke="#2563EB" stroke-width="2" opacity="0"/>
    </g>
  </g>

  <!-- L3 · ساعة NOW -->
  <g transform="translate(46,52)">
    <circle r="21" fill="#FFFFFF" opacity=".95"/>
    <circle r="21" fill="none" stroke="#BFDBFE" stroke-width="2.5"/>
    <line x1="-5" y1="1" x2="2" y2="1" stroke="#1E293B" stroke-width="2" stroke-linecap="round" opacity=".35"/>
    <circle r="1.8" fill="#1E293B"/>
    <text y="37" text-anchor="middle" font-size="8" font-weight="700" fill="#1E293B" letter-spacing="1.6" font-family="Inter, sans-serif">NOW</text>
  </g>
  <g class="u2-hand">
    <line x1="46" y1="52" x2="46" y2="38" stroke="#2563EB" stroke-width="2.4" stroke-linecap="round"/>
  </g>`;
}

const puff = (target, at) => ({
  at,
  target,
  keyframes: [
    { offset: 0, opacity: 0, transform: "translate(0,0) scale(.45)" },
    { offset: 0.4, opacity: 0.55, transform: "translate(-7px,-6px) scale(1.05)" },
    { offset: 1, opacity: 0, transform: "translate(-17px,-11px) scale(1.55)" },
  ],
  options: { duration: 0.62, iterations: 7, easing: BASE_EASING },
});

const line = (target, at) => ({
  at,
  target,
  keyframes: [
    { offset: 0, opacity: 0, transform: "translateX(8px)" },
    { offset: 0.35, opacity: 0.75, transform: "translateX(-4px)" },
    { offset: 1, opacity: 0, transform: "translateX(-26px)" },
  ],
  options: { duration: 0.58, iterations: 7, easing: BASE_EASING },
});

const steps = [
  /* ---------- parallax ---------- */
  { at: 0, target: ".u2-cloud-a", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-26px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u2-cloud-b", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-42px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u2-far", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-18px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u2-ground", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-96px)" }], options: { duration: 5, easing: "linear" } },

  /* ---------- تقدم العدّاءة ثم جري في المكان ---------- */
  {
    at: 0,
    target: ".u2-runner",
    keyframes: [
      { offset: 0, transform: "translateX(0)", easing: BASE_EASING },
      { offset: 0.46, transform: "translateX(112px)", easing: BASE_EASING },
      { offset: 1, transform: "translateX(124px)" },
    ],
    options: { duration: 4.9 },
  },

  /* anticipation: ميل خفيف للخلف ثم اندفاع */
  {
    at: 0.02,
    target: ".u2-lean",
    keyframes: [
      { offset: 0, transform: "rotate(-4deg)", easing: SPRING_EASING },
      { offset: 0.16, transform: "rotate(10deg)", easing: BASE_EASING },
      { offset: 1, transform: "rotate(7deg)" },
    ],
    options: { duration: 0.85 },
  },

  /* ---------- walk cycle ---------- */
  {
    at: 0.34,
    target: ".u2-leg-a",
    keyframes: [{ transform: "rotate(-28deg)" }, { transform: "rotate(30deg)" }],
    options: { duration: 0.29, iterations: 15, direction: "alternate", easing: CYCLE_A },
  },
  {
    at: 0.34,
    target: ".u2-leg-b",
    keyframes: [{ transform: "rotate(30deg)" }, { transform: "rotate(-28deg)" }],
    options: { duration: 0.29, iterations: 15, direction: "alternate", easing: CYCLE_A },
  },

  /* الأذرع عكس الأرجل مع إزاحة زمنية (overlapping) */
  {
    at: 0.38,
    target: ".u2-arm-a",
    keyframes: [{ transform: "rotate(34deg)" }, { transform: "rotate(-32deg)" }],
    options: { duration: 0.31, iterations: 14, direction: "alternate", easing: CYCLE_A },
  },
  {
    at: 0.38,
    target: ".u2-arm-b",
    keyframes: [{ transform: "rotate(-30deg)" }, { transform: "rotate(36deg)" }],
    options: { duration: 0.31, iterations: 14, direction: "alternate", easing: CYCLE_A },
  },

  /* squash & stretch للجسم */
  {
    at: 0.3,
    target: ".u2-bob",
    keyframes: [{ transform: "translateY(0)" }, { transform: "translateY(-3.5px)" }],
    options: { duration: 0.29, iterations: 15, direction: "alternate", easing: BASE_EASING },
  },

  /* الظل يصغر كلما ارتفع الجسم */
  {
    at: 0.3,
    target: ".u2-shadow-in",
    keyframes: [{ transform: "scaleX(1)" }, { transform: "scaleX(.86)" }],
    options: { duration: 0.29, iterations: 15, direction: "alternate", easing: BASE_EASING },
  },

  /* الشعر يتبع الرأس */
  {
    at: 0.3,
    target: ".u2-bun",
    keyframes: [{ transform: "translateY(0) rotate(0deg)" }, { transform: "translateY(-2px) rotate(-7deg)" }],
    options: { duration: 0.29, iterations: 15, direction: "alternate", easing: BASE_EASING },
  },

  /* ---------- غبار متطاير (stagger) ---------- */
  puff(".u2-puff-a", 0.3),
  puff(".u2-puff-b", 0.46),
  puff(".u2-puff-c", 0.62),

  /* ---------- خطوط سرعة ---------- */
  line(".u2-line", 0.95),

  /* ---------- حلقات "الآن" ---------- */
  {
    at: 3.3,
    target: ".u2-ring",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.55)" },
      { offset: 0.35, opacity: 0.45, transform: "scale(1.02)" },
      { offset: 1, opacity: 0, transform: "scale(1.6)" },
    ],
    options: { duration: 0.95, iterations: 3, easing: BASE_EASING },
  },

  /* ---------- عقرب الساعة: الوقت يمضي الآن ---------- */
  { at: 0.1, target: ".u2-hand", keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(1440deg)" }], options: { duration: 4.8, easing: "linear" } },
];

export const scene = {
  id: "present-continuous",
  kicker: "Present Continuous · المضارع المستمر",
  titleAr: "هي تجري الآن",
  sentence: "She is running now.",
  translationAr: "هي تجري الآن — الفعل مستمر في هذه اللحظة.",
  badge: "now = الآن",
  duration: 5,
  captionAt: 1.0,
  wordStep: 0.35,
  glosses: ["هي", "يكون (للمضارع المستمر)", "تركض", "الآن"],
  hotspots: [
    { target: ".u2-runner", gloss: "running = تركض", speak: "running" },
    { target: ".u2-line", gloss: "finish line = خط النهاية", speak: "finish line" },
    { target: ".u2-dust", gloss: "dust = الغبار الذي تثيره" },
  ],
  cues: [
    { at: 3.3, type: "flash" },
    { at: 3.3, type: "shake" },
  ],
  render,
  steps,
};

export default scene;
