/* ==========================================================================
   Unit 08 — Passive Voice · المبني للمجهول
   الفكرة البصرية: الصندوق هو البطل، لكنه لا يتحرك: مكبس آلي ينزل عليه
   ويختمه. الفاعل البشري غائب (سترة معلّقة بلا عامل)، والبطاقة المعلّقة
   تقول by a machine. الشيء يحدث للموضوع، لا بفعله.
   اللمسات: إطار المكبس يهبط أولاً، المكبس يتردد ثم يضرب، انضغاط الصندوق،
   موجة صدمة، ختم V3 يظهر بمورف clip-path، وبطاقة تتأرجح.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CSS = `
  .u8-frame, .u8-ram, .u8-parcel, .u8-mark, .u8-markclip, .u8-focus,
  .u8-tag, .u8-tag-in, .u8-puff, .u8-spark, .u8-flash, .u8-ring,
  .u8-cable, .u8-pendant, .u8-vest, .u8-haze { transform-box: fill-box; }
  .u8-parcel, .u8-ram { transform-origin: 50% 100%; }
  .u8-mark, .u8-focus, .u8-puff, .u8-spark, .u8-flash, .u8-ring,
  .u8-haze { transform-origin: 50% 50%; }
  .u8-tag, .u8-cable, .u8-pendant, .u8-vest { transform-origin: 50% 0%; }
  .u8-tag-in { transform-origin: 50% 50%; }
`;

/* غبار قاعدة الصندوق عند الضربة (إزاحة 80ms) */
const PUFFS = [
  { i: 1, x: 150, y: 226, at: 1.86 },
  { i: 2, x: 250, y: 224, at: 1.94 },
  { i: 3, x: 236, y: 236, at: 2.02 },
  { i: 4, x: 160, y: 238, at: 2.1 },
];

const SPARKS = [
  { i: 1, dx: -26, dy: -14 },
  { i: 2, dx: -14, dy: -26 },
  { i: 3, dx: 4, dy: -30 },
  { i: 4, dx: 20, dy: -20 },
  { i: 5, dx: 28, dy: -6 },
];

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#26364A"/>
      <stop offset=".7" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#16202F"/>
    </linearGradient>
    <linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#111C2E"/>
      <stop offset="1" stop-color="#0B1220"/>
    </linearGradient>
    <linearGradient id="${p}-metal" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#64748B"/>
      <stop offset=".45" stop-color="#475569"/>
      <stop offset="1" stop-color="#334155"/>
    </linearGradient>
    <linearGradient id="${p}-metal2" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#334155"/>
      <stop offset=".35" stop-color="#64748B"/>
      <stop offset="1" stop-color="#334155"/>
    </linearGradient>
    <linearGradient id="${p}-parcel" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#D9A96B"/>
      <stop offset="1" stop-color="#B0783F"/>
    </linearGradient>
    <linearGradient id="${p}-cone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FCD34D" stop-opacity=".3"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </linearGradient>
    <radialGradient id="${p}-flash" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FEF3C7" stop-opacity=".95"/>
      <stop offset=".45" stop-color="#F59E0B" stop-opacity=".45"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}-haze" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#F8FAFC" stop-opacity=".14"/>
      <stop offset="1" stop-color="#F8FAFC" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="${p}-seal"><rect x="187" y="192" width="26" height="23" rx="3"/></clipPath>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · الجدار -->
  <rect width="400" height="300" fill="url(#${p}-wall)"/>
  <g stroke="#F8FAFC" stroke-width="1" opacity=".05">
    <path d="M0 84 H400"/>
    <path d="M0 156 H400"/>
    <path d="M64 0 V232"/>
    <path d="M336 0 V232"/>
  </g>

  <!-- ضباب الآلة (parallax) -->
  <ellipse class="u8-hazeA" cx="150" cy="70" rx="150" ry="46" fill="url(#${p}-haze)"/>
  <ellipse class="u8-hazeB" cx="300" cy="128" rx="130" ry="40" fill="url(#${p}-haze)"/>

  <!-- أنابيب الجدار -->
  <g stroke="#475569" stroke-width="5" stroke-linecap="round" opacity=".5">
    <path d="M14 0 V214"/>
    <path d="M386 0 V214"/>
  </g>
  <g fill="none" stroke="#64748B" stroke-width="2" opacity=".5">
    <circle cx="14" cy="142" r="7"/>
    <circle cx="386" cy="176" r="7"/>
  </g>
  <g fill="#64748B" opacity=".6">
    <circle cx="14" cy="112" r="2.6"/>
    <circle cx="386" cy="106" r="2.6"/>
  </g>

  <!-- سترة عامل معلّقة: الفاعل غائب -->
  <g transform="translate(44,96)">
    <path d="M0 0 v-9 q0 -4 4.4 -4" fill="none" stroke="#94A3B8" stroke-width="2" stroke-linecap="round" opacity=".7"/>
    <g class="u8-vest">
      <path d="M-12 7 l6 -3 6 7 6 -7 6 3 -3.4 27 -5.6 4 -6 0 -5.6 -4 z" fill="#F59E0B" opacity=".82"/>
      <path d="M-9 18 h18 M-9 25 h18" stroke="#F8FAFC" stroke-width="2" opacity=".75"/>
      <path d="M-12 7 l6 -3 6 7" fill="none" stroke="#B45309" stroke-width="1" opacity=".5"/>
    </g>
  </g>

  <!-- مصباح صناعي + مخروط ضوء -->
  <path class="u8-cone" d="M336 44 L352 44 L392 232 L296 232 Z" fill="url(#${p}-cone)" opacity=".55"/>
  <g class="u8-pendant">
    <path d="M344 0 V28" stroke="#64748B" stroke-width="2"/>
    <path d="M329 40 L359 40 L352.6 28 L335.4 28 Z" fill="#334155"/>
    <path d="M329 40 L359 40" stroke="#475569" stroke-width="2"/>
    <circle cx="344" cy="42" r="3.6" fill="#FCD34D"/>
    <ellipse cx="344" cy="42" r="15" fill="#FDE68A" opacity=".14"/>
  </g>

  <!-- L1 · الأرض وشريط التحذير -->
  <rect y="232" width="400" height="68" fill="url(#${p}-floor)"/>
  <rect y="232" width="400" height="1.6" fill="#F8FAFC" opacity=".14"/>
  <g fill="#F59E0B" opacity=".5">
    ${Array.from({ length: 11 })
      .map((_, i) => `<path d="M${i * 38 - 6} 300 l14 -18 h12 l-14 18 z"/>`)
      .join("")}
  </g>
  <ellipse cx="200" cy="236" rx="92" ry="7" fill="#000" opacity=".32"/>

  <!-- L2 · إطار المكبس (خلف الصندوق) -->
  <g class="u8-frame">
    <g class="u8-cable">
      <path d="M166 46 V0 M234 46 V0" stroke="#475569" stroke-width="2.4"/>
    </g>
    <rect x="140" y="46" width="120" height="16" rx="5" fill="url(#${p}-metal)"/>
    <g fill="#F59E0B" opacity=".85">
      <path d="M148 50 l4 8 h4 l-4 -8 z"/>
      <path d="M162 50 l4 8 h4 l-4 -8 z"/>
      <path d="M232 50 l4 8 h4 l-4 -8 z"/>
      <path d="M246 50 l4 8 h4 l-4 -8 z"/>
    </g>
    <circle class="u8-pilot" cx="152" cy="54" r="3" fill="#EF4444"/>
    <circle class="u8-ready" cx="248" cy="54" r="3" fill="#10B981" opacity="0"/>

    <rect x="150" y="58" width="12" height="174" rx="4" fill="url(#${p}-metal2)"/>
    <rect x="238" y="58" width="12" height="174" rx="4" fill="url(#${p}-metal2)"/>
    <g fill="#0B1220" opacity=".35">
      <circle cx="156" cy="74" r="2"/>
      <circle cx="244" cy="74" r="2"/>
      <circle cx="156" cy="214" r="2"/>
      <circle cx="244" cy="214" r="2"/>
    </g>
    <path d="M164.5 62 V210 M235.5 62 V210" stroke="#64748B" stroke-width="2.6" stroke-linecap="round"/>
    <path d="M174 62 v40 M226 62 v40" stroke="#94A3B8" stroke-width="1.2" opacity=".35"/>
  </g>

  <!-- L3 · الصندوق: الموضوع الذي لا يتحرك -->
  <g class="u8-parcel">
    <rect x="160" y="226" width="80" height="7" rx="2" fill="#7C5A34"/>
    <rect x="162" y="233" width="6" height="5" rx="1" fill="#5F4527"/>
    <rect x="232" y="233" width="6" height="5" rx="1" fill="#5F4527"/>
    <rect x="168" y="176" width="64" height="50" rx="4" fill="url(#${p}-parcel)"/>
    <rect x="168" y="176" width="64" height="8" rx="4" fill="#D9A96B"/>
    <path d="M168 184 h64" stroke="#A16207" stroke-width="1" opacity=".45"/>
    <rect x="174" y="190" width="18" height="11" rx="1.6" fill="#F8FAFC" opacity=".92"/>
    <path d="M176.5 193.4 h12 M176.5 196.6 h8" stroke="#CBD5E1" stroke-width="1.4" stroke-linecap="round"/>
    <path d="M168 176 v50 M232 176 v50" stroke="#0B1220" stroke-width="2" opacity=".12"/>
    <g class="u8-markclip" clip-path="url(#${p}-seal)">
      <g class="u8-mark">
        <rect x="188" y="194" width="24" height="21" rx="3" fill="#EF4444" opacity=".96"/>
        <path d="M194.4 200.2 l2.6 2.6 5.4 -6" fill="none" stroke="#F8FAFC" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="200" y="211.4" text-anchor="middle" font-family="Inter, sans-serif" font-size="5.6" font-weight="800" letter-spacing=".4" fill="#F8FAFC">V3</text>
      </g>
    </g>
  </g>

  <!-- L4 · المكبس (أمام الصندوق) -->
  <g class="u8-ram">
    <rect x="172" y="94" width="56" height="34" rx="5" fill="url(#${p}-metal2)"/>
    <rect x="178" y="100" width="44" height="7" rx="2" fill="#0B1220" opacity=".25"/>
    <path d="M182 112 h4 v5 h-4 z M192 112 h4 v5 h-4 z M202 112 h4 v5 h-4 z M212 112 h4 v5 h-4 z" fill="#F59E0B" opacity=".55"/>
    <rect x="180" y="128" width="40" height="7" rx="2" fill="#64748B"/>
    <rect x="182" y="134" width="36" height="6" rx="2" fill="#EF4444"/>
    <rect x="186" y="139" width="28" height="1.4" fill="#FCA5A5" opacity=".7"/>
  </g>

  <!-- إطار تركيز على الموضوع -->
  <rect class="u8-focus" x="156" y="164" width="88" height="70" rx="10" fill="none" stroke="#2563EB" stroke-width="2" opacity="0"/>

  <!-- L5 · بطاقة by a machine -->
  <g class="u8-tag" opacity="0">
    <path d="M254 58 L288 86" stroke="#94A3B8" stroke-width="1.6" stroke-linecap="round"/>
    <g transform="translate(288,86)">
      <g class="u8-tag-in">
        <g transform="rotate(-6)">
          <rect x="0" y="0" width="70" height="21" rx="6" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="1"/>
          <circle cx="4" cy="4" r="1.8" fill="#94A3B8"/>
          <text x="35" y="13.6" text-anchor="middle" font-family="Inter, sans-serif" font-size="6.6" font-weight="800" letter-spacing=".1" fill="#1E293B">by a machine</text>
        </g>
      </g>
    </g>
  </g>

  <!-- L6 · بخار وصدمة -->
  ${PUFFS.map(
    (f) => `<ellipse class="u8-puff u8-puff-${f.i}" cx="${f.x}" cy="${f.y}" rx="9" ry="5.6" fill="#F8FAFC" opacity="0"/>`
  ).join("")}
  <circle class="u8-ring" cx="200" cy="182" r="30" fill="none" stroke="#F8FAFC" stroke-width="2.2" opacity="0"/>
  <circle class="u8-flash" cx="200" cy="184" r="46" fill="url(#${p}-flash)" opacity="0"/>
  <g fill="#FDE68A">
    ${SPARKS.map(
      (s) => `<circle class="u8-spark u8-spark-${s.i}" cx="200" cy="184" r="2" opacity="0"/>`
    ).join("")}
  </g>`;
}

const steps = [
  /* -------------------- parallax وحركة الخلفية -------------------- */
  { at: 0, target: ".u8-hazeA", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-34px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u8-hazeB", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(28px)" }], options: { duration: 5, easing: "linear" } },
  {
    at: 0.1,
    target: ".u8-cone",
    keyframes: [{ opacity: 0.4 }, { opacity: 0.66 }],
    options: { duration: 1.1, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.1,
    target: ".u8-pendant",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(1.8deg)" }],
    options: { duration: 1.8, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.15,
    target: ".u8-vest",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(1.6deg)" }],
    options: { duration: 1.9, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.2,
    target: ".u8-cable",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(1deg)" }],
    options: { duration: 2.4, iterations: 2, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0,
    target: ".u8-pilot",
    keyframes: [{ opacity: 0.3 }, { opacity: 1 }],
    options: { duration: 0.55, iterations: 6, direction: "alternate", easing: BASE_EASING },
  },

  /* -------------------- دخول الآلة والصندوق بإزاحة 200ms -------------------- */
  {
    at: 0.05,
    target: ".u8-frame",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(-12px)" },
      { offset: 1, opacity: 1, transform: "translateY(0)" },
    ],
    options: { duration: 0.6, easing: SPRING_EASING },
  },
  {
    at: 0.25,
    target: ".u8-parcel",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(9px)" },
      { offset: 1, opacity: 1, transform: "translateY(0)" },
    ],
    options: { duration: 0.55, easing: SPRING_EASING },
  },

  {
    at: 0.1,
    target: ".u8-ram",
    keyframes: [{ opacity: 0 }, { opacity: 1 }],
    options: { duration: 0.45, easing: BASE_EASING },
  },

  /* -------------------- غبار القاعدة عند الضربة (إزاحة 80ms) -------------------- */
  ...PUFFS.map((f) => ({
    at: f.at,
    target: `.u8-puff-${f.i}`,
    keyframes: [
      { offset: 0, opacity: 0, transform: "translate(0,0) scale(.6)" },
      { offset: 0.35, opacity: 0.26, transform: "translate(-3px,-12px) scale(.95)" },
      { offset: 1, opacity: 0, transform: "translate(4px,-30px) scale(1.3)" },
    ],
    options: { duration: 1.7, easing: BASE_EASING },
  })),

  /* -------------------- المكبس: تردد ثم ضربة ثم ارتفاع (حركة واحدة) -------------------- */
  // حركة واحدة مقصودة: حركتان منفصلتان على transform تتعارضان بملء both فتُلغى النزلة
  {
    at: 0.95,
    target: ".u8-ram",
    keyframes: [
      { offset: 0, transform: "translateY(0)" },
      { offset: 0.08, transform: "translateY(-5px)", easing: BASE_EASING },
      { offset: 0.45, transform: "translateY(40px)" },
      { offset: 0.68, transform: "translateY(40px)", easing: SPRING_EASING },
      { offset: 1, transform: "translateY(0)" },
    ],
    options: { duration: 2.0 },
  },

  /* -------------------- لحظة الضربة -------------------- */
  {
    at: 1.85,
    target: ".u8-flash",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.45)" },
      { offset: 0.35, opacity: 0.9, transform: "scale(1)" },
      { offset: 1, opacity: 0, transform: "scale(1.3)" },
    ],
    options: { duration: 0.6, easing: BASE_EASING },
  },
  {
    at: 1.85,
    target: ".u8-ring",
    keyframes: [
      { offset: 0, opacity: 0.85, transform: "scale(.32)" },
      { offset: 1, opacity: 0, transform: "scale(1.55)" },
    ],
    options: { duration: 0.62, easing: BASE_EASING, fill: "forwards" },
  },
  {
    at: 1.86,
    target: ".u8-parcel",
    keyframes: [
      { offset: 0, transform: "scale(1,1)" },
      { offset: 0.32, transform: "scale(1.04,.93)", easing: BASE_EASING },
      { offset: 0.7, transform: "scale(.99,1.02)", easing: SPRING_EASING },
      { offset: 1, transform: "scale(1,1)" },
    ],
    // forwards فقط: لا تفرض إطارها الأول على حركة دخول الصندوق قبل الضربة
    options: { duration: 0.6, fill: "forwards" },
  },
  ...SPARKS.map((s, i) => ({
    at: 1.86 + i * 0.05,
    target: `.u8-spark-${s.i}`,
    keyframes: [
      { offset: 0, opacity: 0.95, transform: "translate(0,0) scale(1)" },
      { offset: 1, opacity: 0, transform: `translate(${s.dx}px, ${s.dy}px) scale(.4)` },
    ],
    options: { duration: 0.7, easing: BASE_EASING, fill: "forwards" },
  })),

  /* -------------------- الختم يظهر بمورف -------------------- */
  {
    at: 1.98,
    target: ".u8-markclip",
    keyframes: [
      // عرض صفري مخفي تماماً قبل الظهور (لا شريحة حمراء مبكرة)
      { clipPath: "polygon(0% 0%, 0% 0%, 0% 100%, 0% 100%)", opacity: 0 },
      { clipPath: "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)", opacity: 1 },
    ],
    options: { duration: 0.5, easing: SPRING_EASING },
  },
  {
    at: 1.98,
    target: ".u8-mark",
    keyframes: [
      { offset: 0, transform: "scale(.68) rotate(-5deg)" },
      { offset: 0.7, transform: "scale(1.08) rotate(2deg)", easing: SPRING_EASING },
      { offset: 1, transform: "scale(1) rotate(0deg)" },
    ],
    options: { duration: 0.55 },
  },

  /* الارتفاع مدمج في حركة المكبس الواحدة أعلاه */

  /* -------------------- البطاقة: الفاعل آلة -------------------- */
  {
    at: 2.3,
    target: ".u8-tag",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(-9px)" },
      { offset: 0.7, opacity: 1, transform: "translateY(1px)", easing: SPRING_EASING },
      { offset: 1, opacity: 1, transform: "translateY(0)" },
    ],
    options: { duration: 0.55 },
  },
  {
    at: 2.85,
    target: ".u8-tag-in",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(2.6deg)" }],
    options: { duration: 0.85, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },

  /* -------------------- تركيز على الموضوع -------------------- */
  {
    at: 2.45,
    target: ".u8-focus",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.94)" },
      { offset: 0.3, opacity: 0.9, transform: "scale(1.02)" },
      { offset: 0.7, opacity: 0.4, transform: "scale(1)" },
      { offset: 1, opacity: 0, transform: "scale(1.03)" },
    ],
    options: { duration: 1.05, iterations: 2, easing: BASE_EASING },
  },
  {
    at: 2.9,
    target: ".u8-ready",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.4)" },
      { offset: 0.6, opacity: 1, transform: "scale(1.2)", easing: SPRING_EASING },
      { offset: 1, opacity: 1, transform: "scale(1)" },
    ],
    options: { duration: 0.5 },
  },
];

export const scene = {
  id: "passive-voice",
  kicker: "Passive Voice · المبني للمجهول",
  titleAr: "خُتم الطرد بواسطة آلة",
  sentence: "The parcel was stamped by a machine.",
  translationAr: "خُتم الطرد بواسطة آلة — الحدث يقع على الطرد، والفاعل الحقيقي هامشي أو غائب.",
  badge: "was + V3",
  duration: 5,
  captionAt: 1.05,
  wordStep: 0.35,
  glosses: ["الـ", "طرد", "كان", "خُتم", "بواسطة", "أداة", "آلة"],
  hotspots: [
    { target: ".u8-parcel", gloss: "parcel = طرد", speak: "parcel" },
    { target: ".u8-ram", gloss: "stamp = ختم", speak: "stamp" },
    { target: ".u8-tag", gloss: "stamped = مختوم", speak: "stamped" },
  ],
  cues: [
    { at: 1.85, type: "flash" },
    { at: 1.85, type: "shake" },
  ],
  render,
  steps,
};

export default scene;
