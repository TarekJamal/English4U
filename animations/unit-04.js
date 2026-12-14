/* ==========================================================================
   Unit 04 — Present Perfect · المضارع التام
   الفكرة البصرية: فعل ماضٍ انتهى، وأثره ما زال يحدث الآن (نافذة فُتحت).
   المشهد: جدار دافئ + نافذة منزلقة + ستارة + مكتب وأوراق + شخص يفتح النافذة،
   وشريط زمني PAST → NOW يثبت أن الأثر يخصّ اللحظة الحالية.
   اللمسات: انزلاق اللوح، شعاع ضوء يتمدد، ستارة/أوراق/أوراق نبات تبقى تتحرك
   حتى نهاية المشهد = النتيجة مستمرة الآن.
   ========================================================================== */

import { BASE_EASING, SPRING_EASING } from "./runtime.js";

const CSS = `
  .u4-fill, .u4-dot, .u4-dot-halo, .u4-arm, .u4-pane, .u4-beam,
  .u4-patch, .u4-curtain, .u4-paper, .u4-leaf, .u4-mote, .u4-glow,
  .u4-hair, .u4-breathe, .u4-sky-glow, .u4-label { transform-box: fill-box; }
  .u4-fill { transform-origin: 0% 50%; }
  .u4-dot-halo, .u4-glow, .u4-patch { transform-origin: 50% 50%; }
  .u4-arm { transform-origin: 2.5px 2.5px; }
  .u4-beam { transform-origin: 50% 0%; }
  .u4-curtain { transform-origin: 50% 0%; }
  .u4-leaf { transform-origin: 50% 100%; }
  .u4-hair { transform-origin: 50% 94%; }
  .u4-breathe { transform-origin: 50% 100%; }
`;

function render(p) {
  return `
  <defs>
    <linearGradient id="${p}-wall" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#F8FAFC"/>
      <stop offset="1" stop-color="#FEF3C7"/>
    </linearGradient>
    <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#93C5FD"/>
      <stop offset=".68" stop-color="#DBEAFE"/>
      <stop offset="1" stop-color="#FEF3C7"/>
    </linearGradient>
    <radialGradient id="${p}-sun" cx=".4" cy=".36" r=".7">
      <stop offset="0" stop-color="#FEF3C7"/>
      <stop offset="1" stop-color="#F59E0B"/>
    </radialGradient>
    <clipPath id="${p}-window">
      <rect x="56" y="86" width="148" height="106"/>
    </clipPath>
    <style>${CSS}</style>
  </defs>

  <!-- L0 · الجدار والأرض -->
  <rect width="400" height="300" fill="url(#${p}-wall)"/>
  <rect y="244" width="400" height="56" fill="#E7D3A8"/>
  <rect y="238" width="400" height="6" fill="#F1E4C8"/>
  <g stroke="#C9AE7E" stroke-width="1.4" opacity=".45">
    <line x1="0" y1="266" x2="400" y2="266"/>
    <line x1="0" y1="288" x2="400" y2="288"/>
  </g>

  <!-- شريط زمني: الماضي ← الآن -->
  <line x1="40" y1="30" x2="340" y2="30" stroke="#CBD5E1" stroke-width="2" stroke-linecap="round"/>
  <rect class="u4-fill" x="40" y="28.6" width="300" height="2.8" rx="1.4" fill="#2563EB"/>
  <g class="u4-dot">
    <circle class="u4-dot-halo" cx="40" cy="30" r="9" fill="#2563EB" opacity=".2"/>
    <circle cx="40" cy="30" r="4.6" fill="#2563EB"/>
    <circle cx="40" cy="30" r="1.8" fill="#F8FAFC"/>
  </g>
  <g class="u4-label" opacity="0">
    <text x="36" y="16" text-anchor="end" font-size="7.5" font-weight="700" fill="#475569" letter-spacing="1.1" font-family="Inter, sans-serif">PAST</text>
    <text x="344" y="16" font-size="7.5" font-weight="700" fill="#1D4ED8" letter-spacing="1.1" font-family="Inter, sans-serif">NOW</text>
  </g>

  <!-- L1 · النافذة -->
  <g>
    <g clip-path="url(#${p}-window)">
      <rect x="56" y="86" width="148" height="106" fill="url(#${p}-sky)"/>
      <circle cx="182" cy="112" r="12" fill="url(#${p}-sun)"/>
      <g class="u4-cloud-a">
        <ellipse cx="108" cy="112" rx="15" ry="6" fill="#FFFFFF" opacity=".85"/>
        <ellipse cx="124" cy="109" rx="10" ry="4.6" fill="#FFFFFF" opacity=".7"/>
      </g>
      <g class="u4-cloud-b">
        <ellipse cx="92" cy="102" rx="11" ry="5" fill="#FFFFFF" opacity=".5"/>
      </g>
      <path d="M56 172 q 38 -18 78 0 t 70 0 v20 h-148z" fill="#34D399" opacity=".65"/>
      <rect class="u4-sky-glow" x="56" y="86" width="148" height="106" fill="#FEF3C7" opacity="0"/>
    </g>

    <!-- اللوح المتحرك (يمين) — يُرسم أولاً ليمرّ خلف الثابت عند الفتح -->
    <g class="u4-pane">
      <rect x="130" y="86" width="74" height="106" fill="#BFDBFE" opacity=".3"/>
      <rect x="130" y="86" width="74" height="106" fill="none" stroke="#F8FAFC" stroke-width="4"/>
      <line x1="130" y1="139" x2="204" y2="139" stroke="#F8FAFC" stroke-width="3"/>
      <rect x="194" y="164" width="5" height="18" rx="2.5" fill="#1E293B"/>
    </g>

    <!-- اللوح الثابت (يسار) -->
    <g>
      <rect x="56" y="86" width="74" height="106" fill="#BFDBFE" opacity=".34"/>
      <rect x="56" y="86" width="74" height="106" fill="none" stroke="#F8FAFC" stroke-width="4"/>
      <line x1="56" y1="139" x2="130" y2="139" stroke="#F8FAFC" stroke-width="3"/>
    </g>

    <!-- إطار + عتبة -->
    <rect x="50" y="80" width="160" height="118" rx="6" fill="none" stroke="#F8FAFC" stroke-width="8"/>
    <rect x="46" y="188" width="168" height="8" rx="4" fill="#F1F5F9"/>
  </g>

  <!-- هالة النتيجة حول النافذة -->
  <circle class="u4-glow" cx="130" cy="140" r="76" fill="none" stroke="#F59E0B" stroke-width="2.5" opacity="0"/>

  <!-- شعاع الضوء + بقعة الأرض -->
  <path class="u4-beam" d="M138 192 L204 192 L316 300 L88 300 Z" fill="#FDE68A" opacity="0"/>
  <ellipse class="u4-patch" cx="206" cy="286" rx="96" ry="20" fill="#FCD34D" opacity="0"/>

  <!-- ستارة يسار -->
  <g transform="translate(0,0)">
    <g class="u4-curtain">
      <path d="M42 86 h24 v152 q-12 -14 -24 0z" fill="#EF4444" opacity=".82"/>
      <path d="M42 86 h24 v24 q-12 -8 -24 0z" fill="#DC2626" opacity=".5"/>
    </g>
  </g>

  <!-- نبات -->
  <g transform="translate(34,266)">
    <g class="u4-leaf">
      <path d="M0 -2 q-12 -16 -4 -30 q12 10 4 30z" fill="#10B981"/>
    </g>
    <g class="u4-leaf">
      <path d="M2 -2 q12 -14 22 -16 q-2 14 -22 16z" fill="#059669"/>
    </g>
    <g class="u4-leaf">
      <path d="M-1 -3 q-2 -18 6 -28 q7 12 -6 28z" fill="#34D399"/>
    </g>
    <path d="M-9 -2 h18 l-3 20 h-12z" fill="#B08968"/>
  </g>

  <!-- مكتب وأوراق -->
  <g>
    <rect x="292" y="206" width="104" height="8" rx="4" fill="#C9A67C"/>
    <rect x="300" y="214" width="6" height="50" fill="#B08968"/>
    <rect x="382" y="214" width="6" height="50" fill="#B08968"/>
    <circle cx="368" cy="199" r="7" fill="#EF4444"/>
    <path d="M362 199 h12 M368 193 v4" stroke="#F8FAFC" stroke-width="1.6"/>
    <rect class="u4-paper" x="306" y="196" width="36" height="10" rx="2" fill="#F8FAFC"/>
    <rect class="u4-paper" x="314" y="188" width="32" height="9" rx="2" fill="#E2E8F0"/>
    <rect class="u4-paper" x="322" y="180" width="28" height="8" rx="2" fill="#F8FAFC"/>
  </g>

  <!-- ذرات غبار في الضوء -->
  <g fill="#FFFFFF" opacity=".9">
    <circle class="u4-mote u4-mote-1" cx="168" cy="228" r="2"/>
    <circle class="u4-mote u4-mote-2" cx="196" cy="250" r="1.6"/>
    <circle class="u4-mote u4-mote-3" cx="232" cy="232" r="1.8"/>
    <circle class="u4-mote u4-mote-4" cx="252" cy="266" r="1.5"/>
  </g>

  <!-- L3 · الشخص يفتح النافذة -->
  <g transform="translate(222,264) scale(1.36)">
    <ellipse cx="0" cy="2" rx="17" ry="3.6" fill="#065F46" opacity=".22"/>
    <g class="u4-breathe">
      <rect x="-6" y="-28" width="6" height="28" rx="3" fill="#1E293B"/>
      <rect x="1" y="-28" width="6" height="28" rx="3" fill="#334155"/>
      <rect x="-8" y="-56" width="16" height="30" rx="8" fill="#2563EB"/>
      <g class="u4-arm">
        <rect x="-2.5" y="-54" width="5" height="26" rx="2.5" fill="#2563EB"/>
      </g>
      <circle cx="0" cy="-64" r="10" fill="#F5C39B"/>
      <path class="u4-hair" d="M-10-64a10 10 0 0 1 20 0c-3-6-17-6-20 0z" fill="#1E293B"/>
    </g>
  </g>`;
}

const steps = [
  /* parallax خفيف: سحاب خارج النافذة يمرّ بسرعتين */
  { at: 0, target: ".u4-cloud-a", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-14px)" }], options: { duration: 5, easing: "linear" } },
  { at: 0, target: ".u4-cloud-b", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-24px)" }], options: { duration: 5, easing: "linear" } },

  /* الشريط الزمني: الحشو والقرص يتحركان من PAST إلى NOW */
  { at: 0.25, target: ".u4-fill", keyframes: [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], options: { duration: 2, easing: BASE_EASING } },
  { at: 0.25, target: ".u4-dot", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(300px)" }], options: { duration: 2, easing: BASE_EASING } },
  { at: 0.2, target: ".u4-label", keyframes: [{ opacity: 0 }, { opacity: 1 }], options: { duration: 0.5 } },
  {
    at: 2.3,
    target: ".u4-dot-halo",
    keyframes: [{ transform: "scale(1)", opacity: 0.2 }, { transform: "scale(1.9)", opacity: 0.5 }, { transform: "scale(1)", opacity: 0.24 }],
    options: { duration: 0.6, iterations: 3, easing: BASE_EASING },
  },

  /* الذراع: توقّع ثم سحب اللوح ثم إفلات وإعادة */
  {
    at: 0.1,
    target: ".u4-arm",
    keyframes: [
      { offset: 0, transform: "rotate(0deg)", easing: BASE_EASING },
      { offset: 0.07, transform: "rotate(14deg)", easing: SPRING_EASING },
      { offset: 0.27, transform: "rotate(126deg)", easing: BASE_EASING },
      { offset: 0.36, transform: "rotate(116deg)", easing: SPRING_EASING },
      { offset: 0.43, transform: "rotate(120deg)", easing: BASE_EASING },
      { offset: 0.6, transform: "rotate(120deg)", easing: BASE_EASING },
      { offset: 0.74, transform: "rotate(6deg)", easing: BASE_EASING },
      { offset: 0.85, transform: "rotate(-4deg)", easing: SPRING_EASING },
      { offset: 1, transform: "rotate(0deg)" },
    ],
    options: { duration: 2.4 },
  },

  /* فتح النافذة */
  { at: 0.7, target: ".u4-pane", keyframes: [{ transform: "translateX(0)" }, { transform: "translateX(-64px)" }], options: { duration: 0.8, easing: SPRING_EASING } },

  /* ضوء يدخل */
  { at: 0.85, target: ".u4-sky-glow", keyframes: [{ opacity: 0 }, { opacity: 0.6 }], options: { duration: 0.7 } },
  { at: 0.95, target: ".u4-beam", keyframes: [{ opacity: 0, transform: "scaleY(.55)" }, { opacity: 0.34, transform: "scaleY(1)" }], options: { duration: 1.1, easing: BASE_EASING } },
  { at: 1.1, target: ".u4-patch", keyframes: [{ opacity: 0, transform: "scale(.7)" }, { opacity: 0.42, transform: "scale(1)" }], options: { duration: 1.2, easing: BASE_EASING } },

  /* النتيجة المستمرة: ستارة/أوراق/نبات/شعر تبقى تتحرك حتى 5s */
  {
    at: 1,
    target: ".u4-curtain",
    keyframes: [{ transform: "rotate(-1.6deg)" }, { transform: "rotate(2deg)" }],
    options: { duration: 1.05, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 1.25,
    target: ".u4-paper",
    keyframes: [{ transform: "translateY(0) rotate(0deg)" }, { transform: "translateY(-3px) rotate(-4deg)" }],
    options: { duration: 0.9, iterations: 4, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 1.35,
    target: ".u4-leaf",
    keyframes: [{ transform: "rotate(-3deg)" }, { transform: "rotate(4deg)" }],
    options: { duration: 1.1, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 1.1,
    target: ".u4-hair",
    keyframes: [{ transform: "rotate(0deg)" }, { transform: "rotate(-5deg)" }, { transform: "rotate(2deg)" }],
    options: { duration: 1.4, iterations: 2, direction: "alternate", easing: BASE_EASING },
  },
  {
    at: 0.2,
    target: ".u4-breathe",
    keyframes: [{ transform: "scaleY(1)" }, { transform: "scaleY(1.012)" }],
    options: { duration: 1.6, iterations: 3, direction: "alternate", easing: BASE_EASING },
  },

  /* غبار يدخل مع الضوء — إزاحة 150ms */
  ...[1, 2, 3, 4].map((n) => ({
    at: 1.5 + (n - 1) * 0.15,
    target: `.u4-mote-${n}`,
    keyframes: [
      { offset: 0, opacity: 0, transform: "translate(0,0)" },
      { offset: 0.35, opacity: 0.55, transform: "translate(6px,-10px)" },
      { offset: 1, opacity: 0, transform: "translate(16px,-26px)" },
    ],
    options: { duration: 2.2, iterations: 2, easing: BASE_EASING },
  })),

  /* هالة نتيجة حول النافذة */
  {
    at: 2.1,
    target: ".u4-glow",
    keyframes: [
      { offset: 0, opacity: 0, transform: "scale(.82)" },
      { offset: 0.5, opacity: 0.42, transform: "scale(1.04)" },
      { offset: 1, opacity: 0.24, transform: "scale(1)" },
    ],
    options: { duration: 1.4, iterations: 2, easing: BASE_EASING },
  },
];

export const scene = {
  id: "present-perfect",
  kicker: "Present Perfect · المضارع التام",
  titleAr: "فتحت النافذة والهواء ما زال يدخل",
  sentence: "She has opened the window.",
  translationAr: "فتحت النافذة — والهواء يدخل الآن. الفعل انتهى وأثره مستمر.",
  badge: "past → now",
  duration: 5,
  captionAt: 1.1,
  wordStep: 0.35,
  glosses: ["هي", "لقد (has)", "فتحت", "الـ", "النافذة"],
  hotspots: [
    { target: ".u4-pane", gloss: "window = نافذة", speak: "window" },
    { target: ".u4-curtain", gloss: "curtain = ستارة", speak: "curtain" },
    { target: ".u4-beam", gloss: "light = ضوء", speak: "light" },
  ],
  cues: [{ at: 1.35, type: "flash" }],
  render,
  steps,
};

export default scene;
