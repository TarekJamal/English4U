/* ==========================================================================
   Unit 11 — Articles · a / an / the
   الفكرة البصرية: تفاحة تنزل على قاعدة عرض تحت ضوء واسع، فتحمل لافتة
   "an apple". ثم يضيق الضوء عليها وحدها، فتختفي التفاحات الشبحية حولها
   وتنقلب اللافتة إلى "the apple" — من «واحدة من كثير» إلى «المعروفة».
   اللمسات: نزول بارتداد + انضغاط، حلقة هبوط، غبار، ضوء يتضيّق بـ clip-path،
   إصبع يشير، حلقة اختيار ذهبية، ولمعان يمرّ على التفاحة.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CSS = `
  .u11-moteA, .u11-moteB, .u11-lamp, .u11-cone, .u11-pedestal, .u11-shelf,
  .u11-cup, .u11-cupTag, .u11-appleDrop, .u11-appleSquash, .u11-appleShadow,
  .u11-ring, .u11-dust, .u11-tagSwing, .u11-tagA, .u11-tagB, .u11-tagGlow,
  .u11-ghost1, .u11-ghost2, .u11-ghost3, .u11-halo, .u11-select, .u11-hand,
  .u11-shine, .u11-sheen { transform-box: fill-box; }
  .u11-moteA, .u11-moteB, .u11-ring, .u11-dust, .u11-tagSwing, .u11-tagA,
  .u11-tagB, .u11-tagGlow, .u11-ghost1, .u11-ghost2, .u11-ghost3, .u11-halo,
  .u11-select, .u11-hand, .u11-shine, .u11-sheen,
  .u11-appleShadow { transform-origin: 50% 50%; }
  .u11-lamp { transform-origin: 50% 0%; }
  .u11-pedestal, .u11-shelf { transform-origin: 50% 100%; }
  .u11-appleSquash { transform-origin: 50% 100%; }
`;

const MOTES = [
  { x: 30, y: 62, r: 1.4 },
  { x: 96, y: 40, r: 1.1 },
  { x: 156, y: 74, r: 1.6 },
  { x: 238, y: 46, r: 1.2 },
  { x: 306, y: 66, r: 1.5 },
  { x: 366, y: 96, r: 1.2 },
  { x: 52, y: 134, r: 1.1 },
  { x: 344, y: 140, r: 1.4 },
];

const DUST = [
  { i: 1, x: 182, y: 250, dx: -13, dy: -8 },
  { i: 2, x: 220, y: 251, dx: 13, dy: -7 },
  { i: 3, x: 200, y: 252, dx: 2, dy: -12 },
];

const APPLE_PATH = `M0 -13 C9 -21 23 -17 24 -2 C25 12 14 22 0 22 C-14 22 -25 12 -24 -2 C-23 -17 -9 -21 0 -13 Z`;

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#141E2C"/>
    </linearGradient>
    <linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#233348"/>
      <stop offset="1" stop-color="#101825"/>
    </linearGradient>
    <linearGradient id="${p}-cone" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#FDE68A" stop-opacity=".32"/>
      <stop offset=".62" stop-color="#F59E0B" stop-opacity=".13"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${p}-stone" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#2B3D55"/>
      <stop offset=".34" stop-color="#3D556F"/>
      <stop offset=".72" stop-color="#2A3B51"/>
      <stop offset="1" stop-color="#1C2A3C"/>
    </linearGradient>
    <linearGradient id="${p}-apple" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#F87171"/>
      <stop offset=".42" stop-color="#EF4444"/>
      <stop offset="1" stop-color="#B91C1C"/>
    </linearGradient>
    <linearGradient id="${p}-cup" x1="0" y1="0" x2="1" y2="0">
      <stop offset="0" stop-color="#F8FAFC"/>
      <stop offset=".62" stop-color="#E2E8F0"/>
      <stop offset="1" stop-color="#CBD5E1"/>
    </linearGradient>
    <radialGradient id="${p}-halo" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#F59E0B" stop-opacity=".34"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}-pool" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FDE68A" stop-opacity=".3"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <clipPath id="${p}-appleClip">
      <path transform="translate(200,230)" d="${APPLE_PATH}"/>
    </clipPath>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · الجدار والرفوف الخلفية -->
  <rect width="400" height="300" fill="url(#${p}-wall)"/>
  <g stroke="#F8FAFC" stroke-width="1" opacity=".05">
    <path d="M0 38 H400"/><path d="M0 168 H400"/>
    <path d="M48 0 V272"/><path d="M352 0 V272"/>
  </g>
  <g stroke="#93C5FD" stroke-width="1" opacity=".07">
    <path d="M0 96 H400"/>
  </g>

  <!-- ذرّات (parallax) -->
  <g class="u11-moteA" data-particles opacity=".32">
    ${MOTES.slice(0, 4)
      .map((m) => `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="#93C5FD"/>`)
      .join("")}
  </g>
  <g class="u11-moteB" data-particles opacity=".28">
    ${MOTES.slice(4)
      .map((m) => `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="#FDE68A"/>`)
      .join("")}
  </g>

  <!-- هالة خلف التفاحة -->
  <ellipse class="u11-halo" cx="200" cy="220" rx="78" ry="70" fill="url(#${p}-halo)" opacity="0"/>

  <!-- L1 · الأرضية -->
  <rect y="272" width="400" height="28" fill="url(#${p}-floor)"/>
  <rect y="272" width="400" height="2" fill="#F59E0B" opacity=".26"/>
  <g stroke="#F8FAFC" stroke-width="1" opacity=".05">
    <path d="M0 284 H400"/>
    <path d="M86 272 V300"/><path d="M214 272 V300"/><path d="M330 272 V300"/>
  </g>

  <!-- L2 · مخروط الضوء -->
  <g class="u11-cone" style="clip-path: polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)" opacity=".5">
    <path d="M182 20 L218 20 L300 272 L100 272 Z" fill="url(#${p}-cone)"/>
  </g>
  <ellipse cx="200" cy="272" rx="72" ry="11" fill="url(#${p}-pool)" opacity=".7"/>

  <!-- المصباح -->
  <g class="u11-lamp">
    <path d="M200 0 V16" stroke="#64748B" stroke-width="2"/>
    <rect x="184" y="14" width="32" height="7" rx="3.4" fill="#334155"/>
    <rect x="188" y="20" width="24" height="3" rx="1.6" fill="#FCD34D" opacity=".9"/>
    <ellipse cx="200" cy="24" rx="13" ry="2.6" fill="#FDE68A" opacity=".45"/>
  </g>

  <!-- L3 · القاعدة الحجرية -->
  <g class="u11-pedestal">
    <ellipse cx="200" cy="278" rx="56" ry="9" fill="#0B1220" opacity=".45"/>
    <path d="M154 252 L154 272 A46 10 0 0 0 246 272 L246 252 Z" fill="url(#${p}-stone)"/>
    <ellipse cx="200" cy="252" rx="46" ry="10" fill="#415A76"/>
    <ellipse cx="200" cy="252" rx="46" ry="10" fill="none" stroke="#93C5FD" stroke-opacity=".32" stroke-width="1"/>
    <ellipse cx="200" cy="252" rx="34" ry="7" fill="#FDE68A" opacity=".08"/>
    <ellipse class="u11-sheen" cx="200" cy="264" rx="30" ry="6" fill="#FDE68A" opacity="0"/>
  </g>

  <!-- L3 · رفّ الكوب -->
  <g class="u11-shelf">
    <rect x="8" y="246" width="110" height="7" rx="3.4" fill="#2A3B52"/>
    <rect x="8" y="246" width="110" height="2" rx="1" fill="#4A637F"/>
    <path d="M24 253 V262" stroke="#22334A" stroke-width="4"/>
    <path d="M102 253 V262" stroke="#22334A" stroke-width="4"/>
  </g>

  <!-- L4 · الكوب: نكرة ثابتة (foil) -->
  <g class="u11-cup">
    <ellipse cx="58" cy="246" rx="17" ry="3.4" fill="#0B1220" opacity=".4"/>
    <path d="M44 210 H72 L68 242 Q58 246 48 242 Z" fill="url(#${p}-cup)"/>
    <path d="M44 216 H72" stroke="#2563EB" stroke-width="3.4" opacity=".85"/>
    <path d="M72 216 C81 216 83 226 74 229" fill="none" stroke="#CBD5E1" stroke-width="3.2" stroke-linecap="round"/>
    <ellipse cx="58" cy="210" rx="14" ry="3.6" fill="#F8FAFC"/>
    <ellipse cx="58" cy="210" rx="14" ry="3.6" fill="none" stroke="#94A3B8" stroke-width="1"/>
  </g>

  <!-- لافتة الكوب -->
  <g class="u11-cupTag">
    <g transform="translate(58,190)">
      <rect x="-25" y="-10" width="50" height="20" rx="6" fill="#0F1D30" fill-opacity=".9" stroke="#60A5FA" stroke-width="1.1"/>
      <text x="0" y=".6" text-anchor="middle" dominant-baseline="middle" font-family="Inter, sans-serif" font-size="8.2" font-weight="800" fill="#BFDBFE">a cup</text>
    </g>
  </g>

  <!-- L5 · التفاحات الشبحية: «واحدة من كثير» -->
  <g class="u11-ghost1" opacity=".55">
    <g transform="translate(118,224) scale(.82)">
      <path d="${APPLE_PATH}" fill="#F8FAFC" fill-opacity=".06" stroke="#93C5FD" stroke-opacity=".3" stroke-width="1.4" stroke-dasharray="3 3"/>
    </g>
  </g>
  <g class="u11-ghost2" opacity=".45">
    <g transform="translate(310,240) scale(.58)">
      <path d="${APPLE_PATH}" fill="#F8FAFC" fill-opacity=".06" stroke="#93C5FD" stroke-opacity=".3" stroke-width="1.6" stroke-dasharray="3 3"/>
    </g>
  </g>
  <g class="u11-ghost3" opacity=".38">
    <g transform="translate(348,206) scale(.46)">
      <path d="${APPLE_PATH}" fill="#F8FAFC" fill-opacity=".06" stroke="#93C5FD" stroke-opacity=".3" stroke-width="1.8" stroke-dasharray="3 3"/>
    </g>
  </g>

  <!-- L6 · التفاحة: هبوط + انضغاط -->
  <ellipse class="u11-appleShadow" cx="200" cy="252" rx="22" ry="5" fill="#0B1220" opacity=".18"/>
  <g class="u11-appleDrop">
    <g class="u11-appleSquash">
      <g transform="translate(200,230)">
        <path d="${APPLE_PATH}" fill="url(#${p}-apple)"/>
        <path d="${APPLE_PATH}" fill="none" stroke="#F87171" stroke-opacity=".5" stroke-width="1.2"/>
        <path d="M0 -14 C1 -21 4 -26 8 -30" fill="none" stroke="#7C4A21" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M9 -29 C14 -34 22 -32 23 -27 C18 -24 12 -25 9 -29 Z" fill="#10B981"/>
        <ellipse cx="-9" cy="-4" rx="5.4" ry="8.4" fill="#F8FAFC" opacity=".26" transform="rotate(22 -9 -4)"/>
        <path d="M-24 -2 C-22 10 -14 18 -2 21" fill="none" stroke="#7F1D1D" stroke-width="1" opacity=".35"/>
      </g>
    </g>
  </g>

  <!-- لمعان يمرّ على التفاحة -->
  <g clip-path="url(#${p}-appleClip)">
    <g transform="rotate(18 200 230)">
      <rect class="u11-shine" x="188" y="198" width="13" height="64" rx="6" fill="#F8FAFC" opacity="0"/>
    </g>
  </g>

  <!-- حلقة الاختيار الذهبية -->
  <ellipse class="u11-select" cx="200" cy="250" rx="36" ry="10" fill="none" stroke="#FCD34D" stroke-width="2" opacity="0"/>

  <!-- L7 · لافتة التفاحة: an apple → the apple -->
  <path d="M228 220 L239 208" stroke="#FCD34D" stroke-width="1.2" stroke-linecap="round" stroke-dasharray="2.5 2.5" opacity=".45"/>
  <g class="u11-tagSwing">
    <g transform="translate(268,196)">
      <ellipse class="u11-tagGlow" cx="0" cy="0" rx="46" ry="22" fill="url(#${p}-halo)" opacity="0"/>
      <g class="u11-tagA">
        <rect x="-31" y="-12" width="62" height="24" rx="7" fill="#0F1D30" fill-opacity=".95" stroke="#60A5FA" stroke-width="1.3"/>
        <text x="0" y=".6" text-anchor="middle" dominant-baseline="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#DBEAFE">an apple</text>
      </g>
      <g class="u11-tagB">
        <rect x="-31" y="-12" width="62" height="24" rx="7" fill="#F59E0B" stroke="#FCD34D" stroke-width="1.3"/>
        <text x="0" y=".6" text-anchor="middle" dominant-baseline="middle" font-family="Inter, sans-serif" font-size="10.5" font-weight="800" fill="#1E293B">the apple</text>
      </g>
    </g>
  </g>

  <!-- L8 · الإصبع يشير إلى التفاحة -->
  <g class="u11-hand" opacity="0">
    <g transform="translate(240,236)">
      <rect x="-4" y="-8" width="34" height="16" rx="8" fill="#2563EB"/>
      <rect x="-10" y="-8" width="12" height="16" rx="4" fill="#1D4ED8"/>
      <circle cx="0" cy="0" r="8.6" fill="#F5C39B"/>
      <rect x="-17" y="-3" width="18" height="6" rx="3" fill="#F5C39B"/>
    </g>
  </g>

  <!-- حلقة الهبوط وغبار -->
  <ellipse class="u11-ring" cx="200" cy="252" rx="26" ry="7" fill="none" stroke="#FDE68A" stroke-width="2" opacity="0"/>
  ${DUST.map(
    (d) => `<circle class="u11-dust u11-dust-${d.i}" cx="${d.x}" cy="${d.y}" r="2.4" fill="#D9A96B" opacity="0"/>`
  ).join("")}`;
}

const steps = [
  /* -------------------- parallax -------------------- */
  { at: 0, target: ".u11-moteA", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-20px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u11-moteB", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(24px)" }], options: { duration: 5, easing: "linear" } },

  /* -------------------- المصباح يتمايل والضوء يتنفس -------------------- */
  {
    at: 0.05,
    target: ".u11-lamp",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(1.2deg)" }],
    options: { duration: 1.6, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0,
    target: ".u11-cone",
    keyframes: [{ opacity: 0.38 }, { opacity: 0.6 }],
    options: { duration: 1.3, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },

  /* -------------------- القاعدة والرفّ بإزاحة 150ms -------------------- */
  ...[0, 1].map((i) => ({
    at: 0.05 + i * 0.15,
    target: [".u11-pedestal", ".u11-shelf"][i],
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(10px)" },
      { offset: 1, opacity: 1, transform: "translateY(0)" },
    ],
    options: { duration: 0.6, easing: SPRING_EASING },
  })),

  /* -------------------- الكوب: يظهر ثم يخفت لأنه ليس موضوع الكلام -------------------- */
  {
    at: 0.35,
    target: ".u11-cup",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(8px)" },
      { offset: 0.08, opacity: 1, transform: "translateY(0)" },
      { offset: 0.84, opacity: 1, transform: "translateY(0)" },
      { offset: 0.94, opacity: 0.55, transform: "translateY(0)" },
      { offset: 1, opacity: 0.55, transform: "translateY(0)" },
    ],
    options: { duration: 2.4, easing: SPRING_EASING },
  },
  {
    at: 0.5,
    target: ".u11-cupTag",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(6px)" },
      { offset: 0.12, opacity: 0.9, transform: "translateY(0)" },
      { offset: 0.8, opacity: 0.9, transform: "translateY(0)" },
      { offset: 0.92, opacity: 0.42, transform: "translateY(0)" },
      { offset: 1, opacity: 0.42, transform: "translateY(0)" },
    ],
    options: { duration: 2.2, easing: BASE_EASING },
  },

  /* -------------------- التفاحة تهبط -------------------- */
  {
    at: 0.42,
    target: ".u11-appleDrop",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(-56px)" },
      { offset: 0.16, opacity: 1, transform: "translateY(-42px)", easing: BASE_EASING },
      { offset: 0.5, transform: "translateY(0)", easing: BASE_EASING },
      { offset: 0.6, transform: "translateY(-11px)", easing: BASE_EASING },
      { offset: 0.7, transform: "translateY(0)", easing: BASE_EASING },
      { offset: 0.78, transform: "translateY(-4px)", easing: BASE_EASING },
      { offset: 0.86, transform: "translateY(0)", easing: BASE_EASING },
      { offset: 1, transform: "translateY(0)" },
    ],
    options: { duration: 0.95 },
  },
  {
    at: 0.86,
    target: ".u11-appleSquash",
    keyframes: [
      { offset: 0, transform: "scale(1,1)" },
      { offset: 0.12, transform: "scale(1.14,.84)", easing: BASE_EASING },
      { offset: 0.32, transform: "scale(.94,1.07)", easing: BASE_EASING },
      { offset: 0.56, transform: "scale(1.02,.99)", easing: BASE_EASING },
      { offset: 0.8, transform: "scale(1,1)", easing: BASE_EASING },
      { offset: 1, transform: "scale(1,1)" },
    ],
    options: { duration: 0.55 },
  },
  {
    at: 0.42,
    target: ".u11-appleShadow",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.6)" },
      { offset: 0.5, opacity: 0.4, transform: "scale(1.08)" },
      { offset: 0.7, opacity: 0.3, transform: "scale(1)" },
      { offset: 1, opacity: 0.3, transform: "scale(1)" },
    ],
    options: { duration: 0.95, easing: BASE_EASING },
  },
  {
    at: 0.94,
    target: ".u11-ring",
    keyframes: [
      { offset: 0, opacity: 0.9, transform: "scale(.5)" },
      { offset: 1, opacity: 0, transform: "scale(1.45)" },
    ],
    options: { duration: 0.6, easing: BASE_EASING },
  },
  ...DUST.map((d, i) => ({
    at: 0.92 + i * 0.04,
    target: `.u11-dust-${d.i}`,
    keyframes: [
      { offset: 0, opacity: 0.8, transform: "translate(0,0) scale(.6)" },
      { offset: 1, opacity: 0, transform: `translate(${d.dx}px, ${d.dy}px) scale(1.25)` },
    ],
    options: { duration: 0.7, easing: BASE_EASING },
  })),

  /* -------------------- لافتة an apple تظهر وتتأرجح -------------------- */
  {
    at: 0.8,
    target: ".u11-tagA",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.66)" },
      { offset: 0.18, opacity: 1, transform: "scale(1)", easing: SPRING_EASING },
      { offset: 0.3, transform: "scale(1)" },
      { offset: 0.88, opacity: 1, transform: "scaleX(1) scaleY(1)" },
      { offset: 1, opacity: 0, transform: "scaleX(.06) scaleY(.92)" },
    ],
    options: { duration: 1.4 },
  },
  {
    at: 0.95,
    target: ".u11-tagSwing",
    keyframes: [{ transform: "rotate(-2.4deg)" }, { transform: "rotate(2.4deg)" }],
    options: { duration: 0.55, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },

  /* -------------------- الضوء يضيق على تفاحة واحدة -------------------- */
  {
    at: 1.85,
    target: ".u11-cone",
    keyframes: [
      { clipPath: "polygon(12% 0%, 88% 0%, 100% 100%, 0% 100%)" },
      { clipPath: "polygon(42% 0%, 58% 0%, 62% 100%, 38% 100%)" },
    ],
    options: { duration: 0.7, easing: BASE_EASING },
  },
  {
    at: 1.95,
    target: ".u11-halo",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.8)" },
      { offset: 0.45, opacity: 0.75, transform: "scale(1.02)" },
      { offset: 1, opacity: 0.5, transform: "scale(1)" },
    ],
    options: { duration: 0.8, easing: BASE_EASING },
  },

  /* -------------------- التفاحات الشبحية تختفي: صار محدداً -------------------- */
  ...[".u11-ghost1", ".u11-ghost2", ".u11-ghost3"].map((target, i) => ({
    at: 2 + i * 0.15,
    target,
    keyframes: [
      { offset: 0, opacity: 0.55, transform: "scale(1)" },
      { offset: 1, opacity: 0, transform: "scale(.78)" },
    ],
    options: { duration: 0.6, easing: BASE_EASING },
  })),

  /* -------------------- اللافتة تنقلب إلى the apple -------------------- */
  {
    at: 2.05,
    target: ".u11-tagB",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scaleX(.08) scaleY(.94)" },
      { offset: 0.55, opacity: 1, transform: "scaleX(1.08) scaleY(1.02)", easing: SPRING_EASING },
      { offset: 0.8, opacity: 1, transform: "scaleX(1) scaleY(1)" },
      { offset: 1, opacity: 1, transform: "scaleX(1) scaleY(1)" },
    ],
    options: { duration: 0.6 },
  },
  {
    at: 2.2,
    target: ".u11-tagGlow",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.82)" },
      { offset: 0.4, opacity: 0.55, transform: "scale(1.04)" },
      { offset: 1, opacity: 0.3, transform: "scale(1)" },
    ],
    options: { duration: 1.5, easing: BASE_EASING },
  },

  /* -------------------- حلقة اختيار مرتين -------------------- */
  {
    at: 2.25,
    target: ".u11-select",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.55)" },
      { offset: 0.26, opacity: 0.95, transform: "scale(1.02)" },
      { offset: 0.48, opacity: 0, transform: "scale(1.2)" },
      { offset: 0.56, opacity: 0, transform: "scale(.6)" },
      { offset: 0.8, opacity: 0.85, transform: "scale(1)" },
      { offset: 1, opacity: 0, transform: "scale(1.16)" },
    ],
    options: { duration: 1.4 },
  },

  /* -------------------- إصبع يشير -------------------- */
  {
    at: 2.3,
    target: ".u11-hand",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateX(72px)" },
      { offset: 0.22, opacity: 1, transform: "translateX(0)", easing: SPRING_EASING },
      { offset: 0.34, transform: "translateX(0)" },
      { offset: 0.5, transform: "translateX(-9px)", easing: BASE_EASING },
      { offset: 0.64, transform: "translateX(0)", easing: BASE_EASING },
      { offset: 0.78, opacity: 1, transform: "translateX(0)" },
      { offset: 0.94, opacity: 0, transform: "translateX(34px)" },
      { offset: 1, opacity: 0 },
    ],
    options: { duration: 1.2 },
  },

  /* -------------------- لمعان يمرّ على التفاحة -------------------- */
  {
    at: 2.45,
    target: ".u11-shine",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateX(-42px)" },
      { offset: 0.35, opacity: 0.55, transform: "translateX(0)", easing: BASE_EASING },
      { offset: 1, opacity: 0, transform: "translateX(44px)", easing: BASE_EASING },
    ],
    options: { duration: 0.9 },
  },

  /* -------------------- وميض القاعدة عند الاستقرار -------------------- */
  {
    at: 3.05,
    target: ".u11-sheen",
    keyframes: [
      { offset: 0, opacity: 0 },
      { offset: 0.45, opacity: 0.45 },
      { offset: 1, opacity: 0 },
    ],
    options: { duration: 1.2, easing: BASE_EASING },
  },
];

export const scene = {
  id: "articles",
  kicker: "Articles · a / an / the",
  titleAr: "تفاحة نكرة تصبح معروفة",
  sentence: "I ate an apple and the apple was sweet.",
  translationAr: "أول مرة نذكر التفاحة نقول an apple لأنها واحدة من كثير، ثم the apple لأنها صارت معروفة بيننا.",
  badge: "a / an = one of many · the = the known one",
  duration: 5,
  captionAt: 1,
  wordStep: 0.35,
  glosses: ["أنا", "أكلت", "تفاحة (واحدة من كثير)", "تفاحة", "و", "الـ(المعروفة)", "تفاحة", "كانت", "حلوة"],
  hotspots: [
    { target: ".u11-appleDrop", gloss: "an apple = تفاحة (نكرة)", speak: "an apple" },
    { target: ".u11-tagB", gloss: "the apple = التفاحة (معروفة)", speak: "the apple" },
    { target: ".u11-cupTag", gloss: "a cup = كوب (نكرة)", speak: "a cup" },
  ],
  cues: [
    { at: 0.92, type: "shake" },
    { at: 2.3, type: "flash" },
  ],
  render,
  steps,
};

export default scene;
