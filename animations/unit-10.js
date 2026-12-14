/* ==========================================================================
   Unit 10 — Reported Speech · نقل الكلام
   الفكرة البصرية: فقاعة "I am tired." تعبر عدسة في منتصف الصالة، فتخرج من
   الجهة الأخرى "She was tired." — نفس الكلام، لكن منظور المتحدث تغيّر.
   اللمسات: العدسة والرجلان بإزاحة 150ms، الفقاعة تنضغط داخل الزجاج، وميض
   + دوران الإطار، فقاعة جديدة ترتد للخارج، ورقاقة say → said تنقلب.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CSS = `
  .u10-moteA, .u10-moteB, .u10-seam, .u10-glow, .u10-sheen, .u10-lens,
  .u10-rim, .u10-shine, .u10-flare, .u10-personA, .u10-personB,
  .u10-arm, .u10-mouthA, .u10-mouthB, .u10-headB,
  .u10-labelA, .u10-labelB, .u10-chipSay, .u10-chipSaid, .u10-ringB,
  .u10-arrow, .u10-bubbleA, .u10-bubbleB, .u10-bobB,
  .u10-q1, .u10-q2, .u10-spark { transform-box: fill-box; }
  .u10-glow, .u10-sheen, .u10-lens, .u10-rim, .u10-flare,
  .u10-labelA, .u10-labelB, .u10-chipSay, .u10-chipSaid, .u10-ringB,
  .u10-arrow, .u10-bubbleA, .u10-bubbleB, .u10-bobB,
  .u10-q1, .u10-q2, .u10-spark { transform-origin: 50% 50%; }
  .u10-seam { transform-origin: 50% 0%; }
  .u10-personA, .u10-personB { transform-origin: 50% 100%; }
  .u10-arm { transform-origin: 50% 0%; }
  .u10-mouthA, .u10-mouthB { transform-origin: 50% 50%; }
  .u10-headB { transform-origin: 50% 100%; }
`;

/* ذرّات معلّقة في طبقتين — parallax */
const MOTES = [
  { x: 22, y: 74, r: 1.5 },
  { x: 88, y: 44, r: 1.1 },
  { x: 152, y: 62, r: 1.7 },
  { x: 210, y: 40, r: 1.2 },
  { x: 268, y: 70, r: 1.4 },
  { x: 322, y: 48, r: 1.6 },
  { x: 372, y: 92, r: 1.2 },
  { x: 44, y: 118, r: 1.1 },
];

/* شرارات لحظة العبور */
const SPARKS = [
  { i: 1, x: 164, y: 84, dx: -15, dy: -11 },
  { i: 2, x: 236, y: 86, dx: 15, dy: -12 },
  { i: 3, x: 244, y: 150, dx: 17, dy: 9 },
  { i: 4, x: 160, y: 146, dx: -17, dy: 10 },
];

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#1E293B"/>
      <stop offset="1" stop-color="#16202F"/>
    </linearGradient>
    <linearGradient id="${p}-left" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#2563EB" stop-opacity=".2"/>
      <stop offset="1" stop-color="#2563EB" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${p}-right" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F59E0B" stop-opacity=".16"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${p}-seam" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F8FAFC" stop-opacity="0"/>
      <stop offset=".45" stop-color="#FDE68A" stop-opacity=".55"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </linearGradient>
    <linearGradient id="${p}-floor" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#25384F"/>
      <stop offset="1" stop-color="#121B28"/>
    </linearGradient>
    <radialGradient id="${p}-glass" cx=".34" cy=".28" r=".82">
      <stop offset="0" stop-color="#F8FAFC" stop-opacity=".26"/>
      <stop offset=".55" stop-color="#93C5FD" stop-opacity=".1"/>
      <stop offset="1" stop-color="#2563EB" stop-opacity=".14"/>
    </radialGradient>
    <linearGradient id="${p}-rim" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FCD34D"/>
      <stop offset=".45" stop-color="#F59E0B"/>
      <stop offset="1" stop-color="#2563EB"/>
    </linearGradient>
    <radialGradient id="${p}-halo" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#F59E0B" stop-opacity=".3"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="${p}-flash" cx=".5" cy=".5" r=".5">
      <stop offset="0" stop-color="#FFFBEB" stop-opacity=".95"/>
      <stop offset=".55" stop-color="#FDE68A" stop-opacity=".5"/>
      <stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="${p}-shirtA" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#60A5FA"/>
      <stop offset="1" stop-color="#2563EB"/>
    </linearGradient>
    <linearGradient id="${p}-shirtB" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FCD34D"/>
      <stop offset="1" stop-color="#F59E0B"/>
    </linearGradient>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · الجدار مقسوم: يسار أزرق (كلام مباشر) ويمين كهرماني (كلام منقول) -->
  <rect width="400" height="300" fill="url(#${p}-wall)"/>
  <rect width="200" height="252" fill="url(#${p}-left)"/>
  <rect x="200" width="200" height="252" fill="url(#${p}-right)"/>
  <g stroke="#F8FAFC" stroke-width="1" opacity=".045">
    <path d="M0 52 H198"/><path d="M202 52 H400"/>
    <path d="M0 208 H198"/><path d="M202 208 H400"/>
    <path d="M56 0 V252"/><path d="M344 0 V252"/>
  </g>

  <!-- هالتا الجانبين -->
  <ellipse cx="64" cy="206" rx="86" ry="80" fill="#2563EB" opacity=".1"/>
  <ellipse cx="336" cy="206" rx="86" ry="80" fill="#F59E0B" opacity=".1"/>

  <!-- ذرّات (parallax) -->
  <g class="u10-moteA" data-particles fill="#F8FAFC" opacity=".3">
    ${MOTES.slice(0, 4)
      .map((m) => `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="#93C5FD"/>`)
      .join("")}
  </g>
  <g class="u10-moteB" data-particles fill="#F8FAFC" opacity=".26">
    ${MOTES.slice(4)
      .map((m) => `<circle cx="${m.x}" cy="${m.y}" r="${m.r}" fill="#FDE68A"/>`)
      .join("")}
  </g>

  <!-- L1 · الأرضية -->
  <rect y="252" width="400" height="48" fill="url(#${p}-floor)"/>
  <rect y="252" width="400" height="2" fill="#F59E0B" opacity=".3"/>
  <g stroke="#F8FAFC" stroke-width="1" opacity=".05">
    <path d="M0 266 H400"/><path d="M0 282 H400"/>
    <path d="M74 252 V300"/><path d="M196 252 V300"/><path d="M318 252 V300"/>
  </g>

  <rect class="u10-seam" x="198.6" y="0" width="2.8" height="252" fill="url(#${p}-seam)"/>
  <ellipse class="u10-glow" cx="200" cy="118" rx="86" ry="78" fill="url(#${p}-halo)"/>
  <ellipse class="u10-sheen" cx="200" cy="252" rx="78" ry="9" fill="#FDE68A" opacity=".16"/>

  <!-- L2 · بطل اليسار: المتحدث -->
  <g class="u10-personA">
    <ellipse cx="64" cy="254" rx="23" ry="4.4" fill="#0B1220" opacity=".42"/>
    <path d="M40 254 C40 226 48 212 64 212 C80 212 88 226 88 254 Z" fill="url(#${p}-shirtA)"/>
    <path d="M55 213 L64 226 L73 213" fill="none" stroke="#1D4ED8" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="59" y="206" width="10" height="14" rx="4.4" fill="#E8AE84"/>
    <circle cx="64" cy="200" r="12" fill="#F5C39B"/>
    <path d="M51.6 200.4 C51.6 184.4 76.4 184.4 76.4 200.4 C74 191.4 69.6 188 64 188 C58.4 188 54 191.4 51.6 200.4 Z" fill="#1E293B"/>
    <circle cx="59.6" cy="198.4" r="1.45" fill="#1E293B"/>
    <circle cx="68.4" cy="198.4" r="1.45" fill="#1E293B"/>
    <path d="M59 194.6 q2 -1.2 4 -.2" fill="none" stroke="#1E293B" stroke-width="1" stroke-linecap="round" opacity=".55"/>
    <path d="M66 194.4 q2 -1 4 .2" fill="none" stroke="#1E293B" stroke-width="1" stroke-linecap="round" opacity=".55"/>
    <ellipse class="u10-mouthA" cx="64" cy="205" rx="3.4" ry="1.7" fill="#B4553A"/>
    <g class="u10-arm">
      <g transform="translate(85,224)">
        <rect x="-3.4" y="0" width="6.8" height="24" rx="3.4" fill="#3B82F6"/>
        <circle cx="0" cy="26" r="4.4" fill="#F5C39B"/>
      </g>
    </g>
  </g>

  <!-- L2 · بطل اليمين: ناقل الكلام -->
  <g class="u10-personB">
    <ellipse cx="336" cy="254" rx="23" ry="4.4" fill="#0B1220" opacity=".42"/>
    <path d="M312 254 C312 226 320 212 336 212 C352 212 360 226 360 254 Z" fill="url(#${p}-shirtB)"/>
    <path d="M327 213 L336 226 L345 213" fill="none" stroke="#B45309" stroke-width="2.2" stroke-linecap="round"/>
    <rect x="331" y="206" width="10" height="14" rx="4.4" fill="#E8AE84"/>
    <g class="u10-headB">
      <circle cx="336" cy="200" r="12" fill="#F5C39B"/>
      <path d="M323.6 200.4 C323.6 184.4 348.4 184.4 348.4 200.4 C346 191.4 341.6 188 336 188 C330.4 188 326 191.4 323.6 200.4 Z" fill="#1E293B"/>
      <circle cx="348.6" cy="190" r="5" fill="#1E293B"/>
      <circle cx="331.6" cy="198.4" r="1.45" fill="#1E293B"/>
      <circle cx="340.4" cy="198.4" r="1.45" fill="#1E293B"/>
      <ellipse class="u10-mouthB" cx="336" cy="205" rx="3.4" ry="1.7" fill="#B4553A"/>
    </g>
  </g>

  <!-- L3 · فقاعة الكلام المباشر -->
  <g class="u10-bubbleA">
    <g transform="translate(84,150)">
      <path d="M-32 19 L-20 36 L-6 19 Z" fill="#F8FAFC" fill-opacity=".14" stroke="#93C5FD" stroke-opacity=".5" stroke-width="1.2"/>
      <rect x="-54" y="-22" width="108" height="44" rx="15" fill="#0F1D30" fill-opacity=".82" stroke="#60A5FA" stroke-width="1.5"/>
      <text x="0" y="1" text-anchor="middle" dominant-baseline="middle" direction="ltr" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" letter-spacing="-.1" fill="#E0F2FE">I am tired.</text>
    </g>
  </g>

  <!-- L3 · فقاعة الكلام المنقول (تبدأ مخفيّة داخل العدسة) -->
  <g class="u10-bubbleB">
    <g class="u10-bobB">
      <g transform="translate(318,150)">
        <path d="M6 19 L18 36 L34 19 Z" fill="#F8FAFC" fill-opacity=".14" stroke="#FCD34D" stroke-opacity=".55" stroke-width="1.2"/>
        <rect x="-64" y="-22" width="128" height="44" rx="15" fill="#1E293B" fill-opacity=".9" stroke="#F59E0B" stroke-width="1.6"/>
        <text x="0" y="1" text-anchor="middle" dominant-baseline="middle" direction="ltr" font-family="Inter, sans-serif" font-size="13.5" font-weight="700" letter-spacing="-.1" fill="#FEF3C7">She was tired.</text>
      </g>
    </g>
  </g>

  <!-- L4 · علامتا التنصيص للكلام المباشر -->
  <text class="u10-q1" x="34" y="128" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#FDE68A" opacity="0">&#8220;</text>
  <text class="u10-q2" x="128" y="186" font-family="Georgia, serif" font-size="24" font-weight="700" fill="#FDE68A" opacity="0">&#8221;</text>

  <!-- L5 · العدسة العابرة -->
  <g class="u10-lens">
    <circle cx="200" cy="118" r="46" fill="url(#${p}-glass)"/>
    <ellipse cx="184" cy="100" rx="15" ry="9" fill="#F8FAFC" opacity=".16" transform="rotate(-32 184 100)"/>
    <path d="M168 138 C176 148 190 153 202 152" fill="none" stroke="#F8FAFC" stroke-width="1.6" stroke-linecap="round" opacity=".22"/>
    <g class="u10-shine" style="clip-path: polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)">
      <circle cx="200" cy="118" r="41" fill="url(#${p}-flash)"/>
    </g>
    <g class="u10-rim">
      <circle cx="200" cy="118" r="46" fill="none" stroke="url(#${p}-rim)" stroke-width="7"/>
      <circle cx="200" cy="118" r="42.4" fill="none" stroke="#F8FAFC" stroke-width="1.2" opacity=".28"/>
      <circle cx="200" cy="118" r="49.2" fill="none" stroke="#F59E0B" stroke-width="1" opacity=".24"/>
      <circle cx="246" cy="118" r="2.2" fill="#1D4ED8"/>
      <circle cx="154" cy="118" r="2.2" fill="#1D4ED8"/>
      <circle cx="200" cy="72" r="2.2" fill="#1D4ED8"/>
      <circle cx="200" cy="164" r="2.2" fill="#1D4ED8"/>
      <circle cx="232.5" cy="85.5" r="1.3" fill="#93C5FD"/>
      <circle cx="167.5" cy="150.5" r="1.3" fill="#93C5FD"/>
      <circle cx="232.5" cy="150.5" r="1.3" fill="#93C5FD"/>
      <circle cx="167.5" cy="85.5" r="1.3" fill="#93C5FD"/>
    </g>
  </g>
  <circle class="u10-flare" cx="200" cy="118" r="70" fill="url(#${p}-flash)" opacity="0"/>

  ${SPARKS.map(
    (s) => `<circle class="u10-spark u10-spark-${s.i}" cx="${s.x}" cy="${s.y}" r="2.2" fill="#FEF3C7" opacity="0"/>`
  ).join("")}

  <!-- L6 · رقاقتا say → said -->
  <g class="u10-chipSay">
    <g transform="translate(156,232)">
      <rect x="-21" y="-10" width="42" height="20" rx="8" fill="#1E3A8A" stroke="#60A5FA" stroke-width="1.2"/>
      <text x="0" y=".6" text-anchor="middle" dominant-baseline="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#DBEAFE">say</text>
    </g>
  </g>
  <path class="u10-arrow" d="M191 232 H207 M203 228 l4 4 -4 4" fill="none" stroke="#F59E0B" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" opacity="0"/>
  <g class="u10-chipSaid">
    <g transform="translate(244,232)">
      <rect x="-23" y="-10" width="46" height="20" rx="8" fill="#F59E0B"/>
      <text x="0" y=".6" text-anchor="middle" dominant-baseline="middle" font-family="Inter, sans-serif" font-size="9" font-weight="800" fill="#1E293B">said</text>
    </g>
  </g>
  <rect class="u10-ringB" x="217" y="217" width="54" height="30" rx="11" fill="none" stroke="#FDE68A" stroke-width="1.8" opacity="0"/>

  <!-- L7 · تسميات صغيرة فوق الفقاعتين -->
  <text class="u10-labelA" x="84" y="121" text-anchor="middle" font-family="Inter, sans-serif" font-size="6.2" font-weight="800" letter-spacing="1.4" fill="#93C5FD" opacity="0">DIRECT</text>
  <text class="u10-labelB" x="318" y="121" text-anchor="middle" font-family="Inter, sans-serif" font-size="6.2" font-weight="800" letter-spacing="1.1" fill="#FCD34D" opacity="0">REPORTED</text>`;
}

const steps = [
  /* -------------------- parallax: ذرّات بسرعتين -------------------- */
  { at: 0, target: ".u10-moteA", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-22px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u10-moteB", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(26px)" }], options: { duration: 5, easing: "linear" } },

  /* -------------------- نبض الهالة وشقّ الجدار -------------------- */
  {
    at: 0,
    target: ".u10-glow",
    keyframes: [{ opacity: 0.3 }, { opacity: 0.62 }],
    options: { duration: 1.15, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.1,
    target: ".u10-seam",
    keyframes: [{ opacity: 0.4 }, { opacity: 0.85 }],
    options: { duration: 1.2, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.5,
    target: ".u10-sheen",
    keyframes: [{ opacity: 0.12 }, { opacity: 0.38 }],
    options: { duration: 1.4, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },

  /* -------------------- دخول العدسة ثم الرجلين بإزاحة 150ms -------------------- */
  {
    at: 0.12,
    target: ".u10-lens",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.7)" },
      { offset: 0.58, opacity: 1, transform: "scale(1.05)", easing: SPRING_EASING },
      { offset: 1, opacity: 1, transform: "scale(1)" },
    ],
    options: { duration: 0.62 },
  },
  ...[0, 1].map((i) => ({
    at: 0.24 + i * 0.15,
    target: [".u10-personA", ".u10-personB"][i],
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(12px) scale(.97)" },
      { offset: 1, opacity: 1, transform: "translateY(0) scale(1)" },
    ],
    options: { duration: 0.55, easing: SPRING_EASING },
  })),
  {
    at: 0.78,
    target: ".u10-labelA",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(4px)" },
      { offset: 1, opacity: 0.85, transform: "translateY(0)" },
    ],
    options: { duration: 0.42, easing: BASE_EASING },
  },

  /* -------------------- الرقاقة الأولى: say -------------------- */
  {
    at: 0.45,
    target: ".u10-chipSay",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.8)" },
      { offset: 0.14, opacity: 1, transform: "scale(1)", easing: SPRING_EASING },
      { offset: 0.84, opacity: 1, transform: "scale(1)" },
      { offset: 0.95, opacity: 0.5, transform: "scale(.9) rotate(-3deg)" },
      { offset: 1, opacity: 0.5, transform: "scale(.9) rotate(-3deg)" },
    ],
    options: { duration: 1.75 },
  },

  /* -------------------- الفقاعة الأولى: ظهور، كلام، ثم عبور العدسة -------------------- */
  {
    at: 0.32,
    target: ".u10-bubbleA",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(10px) scale(.84)" },
      { offset: 0.1, opacity: 1, transform: "translateY(0) scale(1.06)", easing: SPRING_EASING },
      { offset: 0.18, transform: "translateY(0) scale(1)" },
      { offset: 0.26, transform: "scale(1.02)" },
      { offset: 0.34, transform: "scale(1)" },
      { offset: 0.4, transform: "translateX(0) scale(1)" },
      { offset: 0.86, transform: "translateX(112px) scale(.52)", easing: BASE_EASING },
      { offset: 0.92, opacity: 1 },
      { offset: 1, opacity: 0, transform: "translateX(114px) scale(.5)" },
    ],
    options: { duration: 1.68 },
  },

  /* علامتا التنصيص تذوبان مع عبور الكلام */
  {
    at: 0.55,
    target: ".u10-q1",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.4) translateY(4px)" },
      { offset: 0.25, opacity: 0.9, transform: "scale(1) translateY(0)", easing: SPRING_EASING },
      { offset: 0.78, opacity: 0.85, transform: "scale(1)" },
      { offset: 0.95, opacity: 0, transform: "scale(.55) translateX(16px)" },
      { offset: 1, opacity: 0 },
    ],
    options: { duration: 1.3 },
  },
  {
    at: 0.7,
    target: ".u10-q2",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.4) translateY(4px)" },
      { offset: 0.25, opacity: 0.9, transform: "scale(1) translateY(0)", easing: SPRING_EASING },
      { offset: 0.8, opacity: 0.85, transform: "scale(1)" },
      { offset: 0.96, opacity: 0, transform: "scale(.55) translateX(16px)" },
      { offset: 1, opacity: 0 },
    ],
    options: { duration: 1.15 },
  },

  /* الذراع تؤكد الكلام والفم يتكلم */
  {
    at: 0.66,
    target: ".u10-arm",
    keyframes: [{ transform: "rotate(-16deg)" }, { transform: "rotate(-34deg)" }],
    options: { duration: 0.78, iterations: 2, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.6,
    target: ".u10-mouthA",
    keyframes: [{ transform: "scaleY(1)" }, { transform: "scaleY(1.9)" }],
    options: { duration: 0.26, iterations: 6, direction: "alternate", easing: BASE_EASING },
  },

  /* -------------------- لحظة العبور: ضوء يملأ الزجاج + إطار يدور -------------------- */
  {
    at: 1.42,
    target: ".u10-shine",
    keyframes: [
      { offset: 0, opacity: 0.85, clipPath: "polygon(50% 0%, 50% 0%, 50% 100%, 50% 100%)" },
      { offset: 0.34, clipPath: "polygon(-30% 0%, 130% 0%, 130% 100%, -30% 100%)", easing: BASE_EASING },
      { offset: 0.62, opacity: 0.85, clipPath: "polygon(-30% 0%, 130% 0%, 130% 100%, -30% 100%)" },
      { offset: 0.78, opacity: 0, clipPath: "polygon(-30% 0%, 130% 0%, 130% 100%, -30% 100%)" },
      { offset: 1, opacity: 0 },
    ],
    options: { duration: 1.15 },
  },
  {
    at: 1.55,
    target: ".u10-rim",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(320deg)" }],
    options: { duration: 1.1, easing: BASE_EASING },
  },
  {
    at: 1.86,
    target: ".u10-flare",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.5)" },
      { offset: 0.32, opacity: 0.95, transform: "scale(1.06)", easing: BASE_EASING },
      { offset: 1, opacity: 0, transform: "scale(1.34)" },
    ],
    options: { duration: 0.62 },
  },
  ...SPARKS.map((s, i) => ({
    at: 1.92 + i * 0.05,
    target: `.u10-spark-${s.i}`,
    keyframes: [
      { offset: 0, opacity: 1, transform: "translate(0,0) scale(1)" },
      { offset: 1, opacity: 0, transform: `translate(${s.dx}px, ${s.dy}px) scale(.3)` },
    ],
    options: { duration: 0.6, easing: BASE_EASING },
  })),

  /* -------------------- الفقاعة الثانية ترتد من العدسة -------------------- */
  {
    at: 2,
    target: ".u10-bubbleB",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateX(-118px) scale(.48)" },
      { offset: 0.5, opacity: 1, transform: "translateX(0) scale(1.06)", easing: SPRING_EASING },
      { offset: 0.78, opacity: 1, transform: "translateX(0) scale(1)" },
      { offset: 1, opacity: 1, transform: "translateX(0) scale(1)" },
    ],
    options: { duration: 0.62 },
  },
  {
    at: 2.3,
    target: ".u10-labelB",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateY(4px)" },
      { offset: 1, opacity: 0.85, transform: "translateY(0)" },
    ],
    options: { duration: 0.42, easing: BASE_EASING },
  },
  {
    at: 2.12,
    target: ".u10-mouthB",
    keyframes: [{ transform: "scaleY(1)" }, { transform: "scaleY(1.85)" }],
    options: { duration: 0.24, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 2.2,
    target: ".u10-headB",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)" },
      { offset: 0.3, transform: "rotate(-3.4deg)", easing: BASE_EASING },
      { offset: 0.68, transform: "rotate(2.2deg)", easing: BASE_EASING },
      { offset: 1, transform: "rotate(0deg)" },
    ],
    options: { duration: 0.78 },
  },
  {
    at: 2.06,
    target: ".u10-chipSaid",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.35)" },
      { offset: 0.55, opacity: 1, transform: "scale(1.1)", easing: SPRING_EASING },
      { offset: 0.8, opacity: 1, transform: "scale(1)" },
      { offset: 1, opacity: 1, transform: "scale(1)" },
    ],
    options: { duration: 0.55 },
  },
  {
    at: 2.18,
    target: ".u10-ringB",
    keyframes: [
      { offset: 0, opacity: 0.9, transform: "scale(.62)" },
      { offset: 1, opacity: 0, transform: "scale(1.34)" },
    ],
    options: { duration: 0.7, easing: BASE_EASING },
  },
  {
    at: 2.16,
    target: ".u10-arrow",
    keyframes: [
      { offset: 0, opacity: 0, transform: "translateX(-5px)" },
      { offset: 1, opacity: 0.92, transform: "translateX(0)" },
    ],
    options: { duration: 0.4, easing: BASE_EASING },
  },
  {
    at: 2.85,
    target: ".u10-bobB",
    keyframes: [{ transform: "translateY(0)" }, { transform: "translateY(-4px)" }],
    options: { duration: 0.5, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
];

export const scene = {
  id: "reported-speech",
  kicker: "Reported Speech · say → said",
  titleAr: "الكلام يعبر العدسة: say تصبح said",
  sentence: "She said she was tired.",
  translationAr: "فقاعة «I am tired.» تعبر العدسة فتخرج «She was tired.» — نفس المعنى، لكن المتحدث تغيّر وزمن الفعل تراجع خطوة.",
  badge: "say → said · am → was",
  duration: 5,
  captionAt: 1,
  wordStep: 0.35,
  glosses: ["هي", "قالت", "إنها", "كانت", "متعبة"],
  hotspots: [
    { target: ".u10-bubbleA", gloss: "I am tired = أنا متعبة (كلام مباشر)", speak: "I am tired" },
    { target: ".u10-lens", gloss: "lens = عدسة تحوّل الزمن" },
    { target: ".u10-bubbleB", gloss: "she was tired = إنها متعبة (منقولة)", speak: "she was tired" },
  ],
  cues: [
    { at: 1.95, type: "flash" },
    { at: 1.95, type: "shake" },
  ],
  render,
  steps,
};

export default scene;
