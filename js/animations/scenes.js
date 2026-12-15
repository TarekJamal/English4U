/* ==========================================================================
   Lingua — Animation Library (SVG scenes)
   كل مشهد مرسوم يدوياً بـ SVG، وحركته موصوفة كخطوات زمنية تُنفّذ عبر
   Web Animations API داخل player.js. لا توجد أي مكتبات خارجية.
   ========================================================================== */

/* مشهدا المكتبة (400×300) يُعاد استعمالهما هنا بتغليف على لوحة 640×360 */
import reportedLib from "../../animations/unit-10.js";
import conditionalsLib from "../../animations/unit-09.js";

/** اختصار: خطوة حركة */
const step = (at, target, keyframes, options = {}) => ({ at, target, keyframes, options });

/* قوالب مشاهد البطاقات الموحدة (تُبنى منها مشاهد الوحدات الأحدث بنفس لغة المشاهد الحالية) */
function cardsScene(o) {
  const n = o.cards.length, gap = 16, total = 544, w = Math.floor((total - (n - 1) * gap) / n);
  return {
    title: { ar: o.titleAr, en: o.titleEn },
    sentence: o.sentence,
    translation: o.translation,
    glosses: o.glosses,
    duration: o.duration || 7.8,
    captionAt: o.captionAt || 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${o.bg[0]}"/><stop offset="1" stop-color="${o.bg[1]}"/>
        </linearGradient>
        <filter id="${p}-sh" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">${o.eyebrow}</text>
      ${o.cards.map((c, i) => {
        const x = 48 + i * (w + gap), cx = x + w / 2;
        return `<g class="${o.cls}-c${i + 1}" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"><rect x="${x}" y="104" width="${w}" height="150" rx="16" fill="#FFFFFF" stroke="${c.color}" stroke-width="2.4" filter="url(#${p}-sh)"/><text x="${cx}" y="164" text-anchor="middle" font-family="Inter,sans-serif" font-size="${c.word.length <= 7 ? 21 : c.word.length <= 10 ? 19 : c.word.length <= 13 ? 16 : c.word.length <= 16 ? 13 : 10}" font-weight="900" fill="${c.color}">${c.word}</text><text x="${cx}" y="198" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#64748B">${c.sub}</text><circle cx="${cx - 20}" cy="224" r="6" fill="${c.color}" opacity=".35"/><circle cx="${cx}" cy="224" r="6" fill="${c.color}" opacity=".35"/><circle cx="${cx + 20}" cy="224" r="6" fill="${c.color}" opacity=".35"/></g>`;
      }).join("")}
      ${o.strip ? `<text class="${o.cls}-strip" x="320" y="302" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="800" fill="#1E293B" opacity="0" style="direction:ltr">${o.strip}</text>` : ""}
    `,
    steps: [
      ...o.cards.map((c, i) =>
        step(0.35 + i * 0.22, `.${o.cls}-c${i + 1}`, [{ opacity: 0, transform: "translateY(16px) scale(.92)" }, { opacity: 1, transform: "translateY(0) scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" })
      ),
      ...(o.strip ? [step(1.9, `.${o.cls}-strip`, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" })] : []),
    ],
  };
}

function twoPanelScene(o) {
  const row = (cls, x, y, color, text) =>
    `<g class="${cls}" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"><rect x="${x}" y="${y}" width="200" height="42" rx="12" fill="#FFFFFF" stroke="${color}" stroke-width="2"/><text x="${x + 100}" y="${y + 27}" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#1E293B">${text}</text></g>`;
  return {
    title: { ar: o.titleAr, en: o.titleEn },
    sentence: o.sentence,
    translation: o.translation,
    glosses: o.glosses,
    duration: o.duration || 8.0,
    captionAt: o.captionAt || 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${o.bg[0]}"/><stop offset="1" stop-color="${o.bg[1]}"/>
        </linearGradient>
        <filter id="${p}-sh" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">${o.eyebrow}</text>
      <g class="${o.cls}-L" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="48" y="84" width="256" height="196" rx="20" fill="#FFFFFF" stroke="${o.left.color}" stroke-width="2.2" filter="url(#${p}-sh)"/>
        <text x="176" y="124" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="900" fill="${o.left.color}">${o.left.title}</text>
      </g>
      <g class="${o.cls}-R" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="336" y="84" width="256" height="196" rx="20" fill="#FFFFFF" stroke="${o.right.color}" stroke-width="2.2" filter="url(#${p}-sh)"/>
        <text x="464" y="124" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="900" fill="${o.right.color}">${o.right.title}</text>
      </g>
      ${row(`${o.cls}-l1`, 76, 144, o.left.color, o.left.rows[0])}
      ${row(`${o.cls}-l2`, 76, 200, o.left.color, o.left.rows[1])}
      ${row(`${o.cls}-r1`, 364, 144, o.right.color, o.right.rows[0])}
      ${row(`${o.cls}-r2`, 364, 200, o.right.color, o.right.rows[1])}
      <g class="${o.cls}-badge" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <circle cx="320" cy="182" r="24" fill="#F59E0B"/>
        <text x="320" y="191" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#FFFFFF">${o.badge || "+"}</text>
      </g>
    `,
    steps: [
      step(0.25, `.${o.cls}-L`, [{ opacity: 0, transform: "translateX(-16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.45, `.${o.cls}-R`, [{ opacity: 0, transform: "translateX(16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.85, `.${o.cls}-l1`, [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.05, `.${o.cls}-l2`, [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.25, `.${o.cls}-r1`, [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.45, `.${o.cls}-r2`, [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.9, `.${o.cls}-badge`, [{ opacity: 0, transform: "scale(.4) rotate(-30deg)" }, { opacity: 1, transform: "scale(1) rotate(0deg)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  };
}

function barsScene(o) {
  return {
    title: { ar: o.titleAr, en: o.titleEn },
    sentence: o.sentence,
    translation: o.translation,
    glosses: o.glosses,
    duration: o.duration || 7.8,
    captionAt: o.captionAt || 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="${o.bg[0]}"/><stop offset="1" stop-color="${o.bg[1]}"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">${o.eyebrow}</text>
      ${o.rows.map((r, i) => `<g class="${o.cls}-r${i + 1}" style="opacity:0;transform-box:fill-box;transform-origin:0% 50%"><text x="64" y="${118 + i * 52}" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="${r.color}" style="direction:ltr">${r.label}</text><rect x="210" y="${100 + i * 52}" width="${Math.round(340 * r.pct / 100)}" height="22" rx="11" fill="${r.color}"/></g>`).join("")}
      <text class="${o.cls}-note" x="320" y="306" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#1E293B" opacity="0" style="direction:ltr">${o.note}</text>
    `,
    steps: [
      ...o.rows.map((r, i) => step(0.35 + i * 0.25, `.${o.cls}-r${i + 1}`, [{ opacity: 0, transform: "scaleX(.15)" }, { opacity: 1, transform: "scaleX(1)" }], { duration: 0.7, easing: "cubic-bezier(.22,1,.36,1)" })),
      step(1.9, `.${o.cls}-note`, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  };
}

export const SCENES = {
  /* ----------------------------------------------------------------------
     1) المضارع البسيط — شروق الشمس وغروبها
     الفكرة: حدث يتكرر كل يوم، وليس حدثاً يقع الآن.
     ---------------------------------------------------------------------- */
  "present-simple": {
    title: { ar: "الشمس تشرق كل يوم", en: "The sun rises every day" },
    sentence: "The sun rises in the east.",
    translation: "تشرق الشمس من الشرق.",
    glosses: ["الـ", "شمس", "يشرق", "في", "الـ", "الشرق"],
    duration: 8.4,
    captionAt: 1.25,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#bfdbfe"/><stop offset=".55" stop-color="#dbeafe"/><stop offset="1" stop-color="#fef3c7"/>
        </linearGradient>
        <linearGradient id="${p}-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#86efac"/><stop offset="1" stop-color="#22c55e"/>
        </linearGradient>
        <radialGradient id="${p}-glow">
          <stop offset="0" stop-color="#fbbf24" stop-opacity=".55"/><stop offset="1" stop-color="#fbbf24" stop-opacity="0"/>
        </radialGradient>
        <filter id="${p}-soft"><feGaussianBlur stdDeviation="7"/></filter>
      </defs>

      <rect width="640" height="360" rx="24" fill="url(#${p}-sky)"/>
      <rect class="ps-night" width="640" height="360" rx="24" fill="#0b1425" opacity="0"/>

      <g class="ps-stars" fill="#fef3c7" opacity="0">
        <circle cx="86" cy="58" r="2.2"/><circle cx="168" cy="34" r="1.7"/><circle cx="258" cy="66" r="2.4"/>
        <circle cx="388" cy="40" r="1.8"/><circle cx="506" cy="72" r="2.1"/><circle cx="574" cy="36" r="1.6"/>
        <path d="M470 108l2 5.2 5.2 2-5.2 2-2 5.2-2-5.2-5.2-2 5.2-2z" opacity=".8"/>
      </g>

      <circle class="ps-glow" cx="320" cy="208" r="118" fill="url(#${p}-glow)" opacity="0"/>
      <g class="ps-rays" stroke="#fbbf24" stroke-width="3.4" stroke-linecap="round" opacity="0"
         style="transform-box:view-box;transform-origin:320px 208px">
        <path d="M320 132v-24M320 308v-8M244 208h-24M420 208h-24"/>
        <path d="M266 154l-17-17M374 262l17 17M374 154l17-17M266 262l-17 17" opacity=".7"/>
      </g>
      <g class="ps-sun" style="opacity:0;transform-box:view-box;transform:translateY(150px)">
        <circle cx="320" cy="208" r="46" fill="#fbbf24"/>
        <circle cx="320" cy="208" r="46" fill="none" stroke="#fde68a" stroke-width="5"/>
        <circle cx="306" cy="194" r="9" fill="#fef3c7" opacity=".55"/>
      </g>

      <path d="M0 258C110 208 210 226 320 252S528 286 640 238V360H0Z" fill="#a7f3d0" opacity=".7"/>
      <path d="M0 292C150 244 270 280 390 296S548 306 640 282V360H0Z" fill="url(#${p}-hill)"/>
      <path d="M0 330C170 296 330 326 470 330s130-6 170-12V360H0Z" fill="#16a34a" opacity=".55"/>

      <g class="ps-house" opacity=".95">
        <rect x="468" y="246" width="102" height="70" rx="7" fill="#fef3c7"/>
        <path d="M458 248l61-46 61 46z" fill="#f97316"/>
        <rect x="492" y="278" width="24" height="38" rx="4" fill="#b45309"/>
        <rect class="ps-window" x="530" y="268" width="22" height="20" rx="4" fill="#93c5fd"/>
        <path d="M541 268v20M530 278h22" stroke="#fef3c7" stroke-width="2"/>
        <path d="M598 316V238" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>
        <circle cx="598" cy="222" r="28" fill="#22c55e"/><circle cx="580" cy="210" r="16" fill="#4ade80"/>
      </g>

      <g class="ps-birds" stroke="#1e3a8a" stroke-width="2.4" fill="none" stroke-linecap="round" opacity="0">
        <path d="M104 116c7-8 13-8 20 0 7-8 13-8 20 0"/>
        <path d="M160 88c5-6 9-6 14 0 5-6 9-6 14 0" opacity=".65"/>
      </g>

      <g class="ps-clock" style="opacity:0;transform-box:view-box;transform-origin:86px 86px">
        <rect x="42" y="48" width="88" height="76" rx="18" fill="#ffffff" opacity=".94"/>
        <circle cx="86" cy="82" r="24" fill="none" stroke="#2563eb" stroke-width="3"/>
        <path d="M86 82V66M86 82l12 7" stroke="#2563eb" stroke-width="3" stroke-linecap="round"/>
        <text x="86" y="119" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#2563eb" letter-spacing="1.6">EVERY DAY</text>
      </g>
    `,
    steps: [
      step(0.1, ".ps-sun", [
        { transform: "translateY(150px)", opacity: 0 },
        { transform: "translateY(-58px)", opacity: 1, offset: 0.42 },
        { transform: "translateY(-58px)", opacity: 1, offset: 0.7 },
        { transform: "translateY(118px)", opacity: 0.15 },
      ], { duration: 7.4, easing: "cubic-bezier(.4,0,.4,1)" }),
      step(0.2, ".ps-rays", [
        { opacity: 0, transform: "rotate(0deg) scale(.6)" },
        { opacity: 0.9, transform: "rotate(28deg) scale(1)", offset: 0.35 },
        { opacity: 0.55, transform: "rotate(70deg) scale(1.06)" },
      ], { duration: 6.6, easing: "ease-in-out" }),
      step(0.3, ".ps-glow", [
        { opacity: 0 }, { opacity: 1, offset: 0.35 }, { opacity: 0.25 },
      ], { duration: 7.2, easing: "ease-in-out" }),
      step(0.7, ".ps-clock", [
        { opacity: 0, transform: "scale(.7) rotate(-8deg)" },
        { opacity: 1, transform: "scale(1) rotate(0deg)" },
      ], { duration: 0.65, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.4, ".ps-birds", [
        { opacity: 0, transform: "translate(-20px, 8px)" },
        { opacity: 1, transform: "translate(30px, -6px)" },
      ], { duration: 3.8, easing: "ease-out" }),
      step(4.9, ".ps-night", [{ opacity: 0 }, { opacity: 0.58 }], { duration: 2.6, easing: "ease-in" }),
      step(5.1, ".ps-stars", [{ opacity: 0 }, { opacity: 1 }], { duration: 1.6, easing: "ease-out" }),
      step(4.7, ".ps-window", [
        { fill: "#93c5fd" }, { fill: "#fde68a" },
      ], { duration: 1.2, easing: "ease-in-out", fill: "forwards" }),
    ],
  },

  /* ----------------------------------------------------------------------
     2) المضارع المستمر — شخصية تجري الآن
     الفكرة: الحركة تحدث في هذه اللحظة (NOW).
     ---------------------------------------------------------------------- */
  "present-continuous": {
    title: { ar: "هي تجري الآن", en: "She is running now" },
    sentence: "She is running in the park.",
    translation: "هي تركض في الحديقة الآن.",
    glosses: ["هي", "تكون", "تركض", "في", "الـ", "الحديقة"],
    duration: 7.6,
    captionAt: 1.15,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#dbeafe"/><stop offset=".7" stop-color="#eff6ff"/><stop offset="1" stop-color="#f0fdf4"/>
        </linearGradient>
        <linearGradient id="${p}-track" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#94a3b8"/><stop offset="1" stop-color="#475569"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-sky)"/>
      <circle cx="530" cy="74" r="34" fill="#fbbf24" opacity=".9"/>
      <circle cx="530" cy="74" r="48" fill="#fde68a" opacity=".25"/>

      <g fill="#ffffff" opacity=".78">
        <ellipse cx="116" cy="72" rx="44" ry="19"/><ellipse cx="150" cy="62" rx="28" ry="15"/>
        <ellipse cx="404" cy="118" rx="38" ry="15"/><ellipse cx="430" cy="110" rx="23" ry="12"/>
      </g>

      <path d="M0 256C120 232 210 248 320 252s210-18 320 4V360H0Z" fill="#bbf7d0"/>
      <path d="M0 288h640v72H0Z" fill="url(#${p}-track)" opacity=".22"/>
      <path d="M0 288h640" stroke="#ffffff" stroke-width="4" stroke-dasharray="34 26" opacity=".7"/>
      <g class="pc-dashes" stroke="#ffffff" stroke-width="3" stroke-linecap="round" opacity=".65">
        <path d="M34 330h44M130 330h26M214 330h58M340 330h30M436 330h50M552 330h40"/>
      </g>

      <g class="pc-speed" stroke="#2563eb" stroke-width="4" stroke-linecap="round" opacity="0">
        <path d="M18 178h46M40 198h30M6 218h42"/>
      </g>

      <!-- الشخصية -->
      <g class="pc-runner" style="transform-box:view-box;transform:translate(-176px,0)">
        <ellipse cx="92" cy="286" rx="42" ry="8" fill="#0f172a" opacity=".13"/>
        <g class="pc-bob">
          <!-- أرجل -->
          <g class="pc-leg-back" style="transform-box:view-box;transform-origin:92px 218px">
            <path d="M92 218l-20 34 6 22" stroke="#1e3a8a" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M72 276h24" stroke="#f97316" stroke-width="11" stroke-linecap="round"/>
          </g>
          <g class="pc-leg-front" style="transform-box:view-box;transform-origin:92px 218px">
            <path d="M92 218l22 30-4 25" stroke="#2563eb" stroke-width="13" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
            <path d="M108 274h25" stroke="#f97316" stroke-width="11" stroke-linecap="round"/>
          </g>
          <!-- الجسم -->
          <path d="M78 158c18-10 36 0 34 22l-5 40c-19 7-38 2-45-9l5-33c2-9 5-15 11-20z" fill="#2563eb"/>
          <path d="M83 178c8 8 16 12 26 12" stroke="#93c5fd" stroke-width="4" stroke-linecap="round" opacity=".8"/>
          <!-- ذراعان -->
          <g class="pc-arm-back" style="transform-box:view-box;transform-origin:80px 172px">
            <path d="M80 172l-26 22-14 2" stroke="#fbbf24" stroke-width="10" fill="none" stroke-linecap="round"/>
          </g>
          <g class="pc-arm-front" style="transform-box:view-box;transform-origin:104px 172px">
            <path d="M104 172l24 10 16-10" stroke="#fbbf24" stroke-width="10" fill="none" stroke-linecap="round"/>
          </g>
          <!-- رأس وشعر -->
          <circle cx="96" cy="132" r="25" fill="#fcd9b6"/>
          <path d="M71 132c0-24 13-38 29-38 14 0 24 10 24 24 0 5-2 9-4 12-4-15-14-20-27-16-8 3-12 10-14 18z" fill="#1f2937"/>
          <path class="pc-ponytail" d="M118 116c20-4 30 4 26 20-3 12-13 18-24 14" fill="#1f2937"
                style="transform-box:view-box;transform-origin:120px 122px"/>
          <circle cx="106" cy="133" r="2.6" fill="#111827"/>
          <path d="M103 145c6 5 12 4 16-1" stroke="#b45309" stroke-width="2.4" fill="none" stroke-linecap="round"/>
          <path d="M88 128h10" stroke="#1f2937" stroke-width="2.4" stroke-linecap="round"/>
          <!-- رقم على القميص -->
          <circle cx="94" cy="190" r="11" fill="#ffffff" opacity=".94"/>
          <text x="94" y="194" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#2563eb">NOW</text>
        </g>
      </g>

      <g class="pc-now" style="opacity:0;transform-box:view-box;transform-origin:520px 62px">
        <rect x="470" y="46" width="100" height="34" rx="17" fill="#0f172a" opacity=".88"/>
        <circle cx="488" cy="63" r="5" fill="#34d399"/>
        <text x="533" y="68" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#ffffff">NOW</text>
      </g>

      <g opacity=".8">
        <path d="M568 300c-2-30 4-48 20-62" stroke="#15803d" stroke-width="5" fill="none" stroke-linecap="round"/>
        <circle cx="590" cy="232" r="20" fill="#22c55e"/><circle cx="576" cy="220" r="11" fill="#4ade80"/>
        <circle cx="604" cy="220" r="10" fill="#4ade80"/>
      </g>
    `,
    steps: [
      step(0.15, ".pc-runner", [
        { transform: "translate(-176px, 0)", opacity: 0 },
        { transform: "translate(-90px, 0)", opacity: 1, offset: 0.12 },
        { transform: "translate(420px, 0)", opacity: 1, offset: 0.86 },
        { transform: "translate(500px, 0)", opacity: 1 },
      ], { duration: 6.9, easing: "linear" }),
      step(0.35, ".pc-leg-front", [
        { transform: "rotate(-32deg)" }, { transform: "rotate(34deg)" },
      ], { duration: 0.72, iterations: 8, direction: "alternate", easing: "ease-in-out" }),
      step(0.35, ".pc-leg-back", [
        { transform: "rotate(32deg)" }, { transform: "rotate(-34deg)" },
      ], { duration: 0.72, iterations: 8, direction: "alternate", easing: "ease-in-out" }),
      step(0.35, ".pc-arm-front", [
        { transform: "rotate(28deg)" }, { transform: "rotate(-30deg)" },
      ], { duration: 0.72, iterations: 8, direction: "alternate", easing: "ease-in-out" }),
      step(0.35, ".pc-arm-back", [
        { transform: "rotate(-30deg)" }, { transform: "rotate(30deg)" },
      ], { duration: 0.72, iterations: 8, direction: "alternate", easing: "ease-in-out" }),
      step(0.35, ".pc-bob", [
        { transform: "translateY(0)" }, { transform: "translateY(-5px)" },
      ], { duration: 0.36, iterations: 16, direction: "alternate", easing: "ease-in-out" }),
      step(0.35, ".pc-ponytail", [
        { transform: "rotate(-12deg)" }, { transform: "rotate(16deg)" },
      ], { duration: 0.5, iterations: 12, direction: "alternate", easing: "ease-in-out" }),
      step(0.4, ".pc-dashes", [
        { transform: "translateX(0)" }, { transform: "translateX(-70px)" },
      ], { duration: 0.6, iterations: 10, easing: "linear" }),
      step(0.9, ".pc-speed", [
        { opacity: 0, transform: "translateX(0)" },
        { opacity: 1, transform: "translateX(16px)", offset: 0.25 },
        { opacity: 0, transform: "translateX(-18px)" },
      ], { duration: 1.1, iterations: 5, easing: "ease-out" }),
      step(0.65, ".pc-now", [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     3) البسيط مقابل المستمر — القهوة المعتادة مقابل شاي اليوم
     ---------------------------------------------------------------------- */
  "simple-vs-continuous": {
    title: { ar: "أشرب القهوة عادةً، واليوم أشرب الشاي", en: "Usually coffee, today tea" },
    sentence: "I usually drink coffee, but today I'm drinking tea.",
    translation: "عادةً أشرب القهوة، لكنني اليوم أشرب الشاي.",
    glosses: ["أنا", "عادةً", "أشرب", "قهوة", "لكن", "اليوم", "أنا", "أشرب (الآن)", "شاي"],
    duration: 8.0,
    captionAt: 1.3,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-svcBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#F8FAFC"/><stop offset="1" stop-color="#FEF3C7"/>
        </linearGradient>
        <filter id="${p}-svcShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".16"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-svcBg)"/>

      <g class="svc-left" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="36" y="40" width="264" height="232" rx="20" fill="#FFFBEB" stroke="#FDE68A" stroke-width="2" filter="url(#${p}-svcShadow)"/>
      </g>
      <g class="svc-right" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="340" y="40" width="264" height="232" rx="20" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2" filter="url(#${p}-svcShadow)"/>
      </g>
      <g class="svc-divider" style="transform-box:view-box;transform-origin:320px 156px;transform:scaleY(0)">
        <path d="M320 52v208" stroke="#94A3B8" stroke-width="3" stroke-dasharray="2 10" stroke-linecap="round"/>
      </g>

      <g class="svc-usualChip" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="86" y="58" width="164" height="34" rx="17" fill="#2563EB"/>
        <text x="168" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#FFFFFF" letter-spacing="2" style="direction:ltr">USUALLY</text>
      </g>
      <g class="svc-todayChip" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="422" y="58" width="164" height="34" rx="17" fill="#EF4444"/>
        <text x="504" y="80" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#FFFFFF" letter-spacing="2" style="direction:ltr">TODAY</text>
      </g>

      <!-- حلقة الروتين -->
      <g class="svc-ring" style="transform-box:view-box;transform-origin:76px 96px">
        <circle cx="76" cy="96" r="26" fill="none" stroke="#F59E0B" stroke-width="2.4" stroke-dasharray="7 6" stroke-linecap="round"/>
        <path d="M98 84l6-2-1 7" fill="none" stroke="#F59E0B" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
      <circle cx="76" cy="96" r="11" fill="#F59E0B"/>

      <!-- بخار -->
      <g class="svc-steamL" fill="none" stroke="#B45309" stroke-width="4.5" stroke-linecap="round" opacity="0">
        <path d="M150 146c-6-10 6-13 0-23"/>
        <path d="M170 148c-6-12 6-16 0-28"/>
        <path d="M190 146c-6-10 6-13 0-21"/>
      </g>
      <g class="svc-steamR" fill="none" stroke="#2563EB" stroke-width="4.5" stroke-linecap="round" opacity="0">
        <path d="M454 146c-6-10 6-13 0-23"/>
        <path d="M474 148c-6-12 6-16 0-28"/>
        <path d="M494 146c-6-10 6-13 0-21"/>
      </g>

      <!-- كوب القهوة المعتاد -->
      <g class="svc-coffee" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <ellipse cx="168" cy="230" rx="54" ry="8" fill="#0F172A" opacity=".12"/>
        <path d="M126 158h84l-7 64h-70z" fill="#92400E" filter="url(#${p}-svcShadow)"/>
        <path d="M210 172c16 2 24 9 22 20-2 12-12 17-26 15" fill="none" stroke="#92400E" stroke-width="7"/>
        <ellipse cx="168" cy="160" rx="42" ry="7" fill="#451A03"/>
        <path d="M140 178h56" stroke="#FDE68A" stroke-width="3" stroke-linecap="round" opacity=".5"/>
      </g>

      <!-- كوب شاي اليوم -->
      <g class="svc-tea" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <ellipse cx="472" cy="230" rx="54" ry="8" fill="#0F172A" opacity=".12"/>
        <path d="M430 158h84l-7 64h-70z" fill="#059669" filter="url(#${p}-svcShadow)"/>
        <ellipse cx="472" cy="160" rx="42" ry="7" fill="#F59E0B"/>
        <path d="M472 160c-8-9-18-11-25-6 4 8 13 12 25 6z" fill="#10B981"/>
        <path d="M446 180h52" stroke="#A7F3D0" stroke-width="3" stroke-linecap="round" opacity=".65"/>
      </g>

      <!-- انفجار «اللحظة» -->
      <g class="svc-burst" style="opacity:0;transform-box:view-box;transform-origin:556px 112px">
        <path d="M556 88l5 17 17 5-17 5-5 17-5-17-17-5 17-5z" fill="#F59E0B"/>
      </g>
      <g class="svc-now" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <circle cx="542" cy="156" r="19" fill="#EF4444"/>
        <text x="542" y="161" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="900" fill="#FFFFFF" style="direction:ltr">NOW</text>
      </g>

      <!-- نقاط الأسبوع: العادة تتكرر -->
      <g fill="#F59E0B" stroke="#B45309" stroke-width="1.6">
        <circle class="svc-dot1" cx="96" cy="246" r="7" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
        <circle class="svc-dot2" cx="120" cy="246" r="7" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
        <circle class="svc-dot3" cx="144" cy="246" r="7" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
        <circle class="svc-dot4" cx="168" cy="246" r="7" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
        <circle class="svc-dot5" cx="192" cy="246" r="7" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
        <circle class="svc-dot6" cx="216" cy="246" r="7" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
        <circle class="svc-dot7" cx="240" cy="246" r="7" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
      </g>

      <!-- لافتتا الجمل -->
      <g class="svc-usualLabel" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="76" y="288" width="184" height="32" rx="16" fill="#1E293B"/>
        <text x="168" y="309" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#F8FAFC" style="direction:ltr">drink coffee</text>
      </g>
      <g class="svc-todayLabel" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="380" y="288" width="184" height="32" rx="16" fill="#EF4444"/>
        <text x="472" y="309" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#FFFFFF" style="direction:ltr">am drinking tea</text>
      </g>
    `,
    steps: [
      step(0.15, ".svc-left", [
        { opacity: 0, transform: "translateX(-26px)" },
        { opacity: 1, transform: "translateX(0)" },
      ], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.3, ".svc-right", [
        { opacity: 0, transform: "translateX(26px)" },
        { opacity: 1, transform: "translateX(0)" },
      ], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.45, ".svc-divider", [
        { transform: "scaleY(0)" },
        { transform: "scaleY(1)" },
      ], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.55, ".svc-usualChip", [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.7, ".svc-todayChip", [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.8, ".svc-coffee", [
        { opacity: 0, transform: "translateY(16px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.55, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.95, ".svc-tea", [
        { opacity: 0, transform: "translateY(16px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.55, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.85, ".svc-ring", [
        { transform: "rotate(0deg)" },
        { transform: "rotate(360deg)" },
      ], { duration: 5.2, easing: "linear" }),
      step(1.15, ".svc-steamL", [
        { opacity: 0.35, transform: "translateY(4px)" },
        { opacity: 0.75, transform: "translateY(-8px)" },
      ], { duration: 1.2, iterations: 6, direction: "alternate", easing: "ease-in-out" }),
      step(1.3, ".svc-steamR", [
        { opacity: 0.35, transform: "translateY(4px)" },
        { opacity: 0.75, transform: "translateY(-8px)" },
      ], { duration: 1.2, iterations: 6, direction: "alternate", easing: "ease-in-out" }),
      step(1.35, ".svc-dot1", [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.35, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.5, ".svc-dot2", [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.35, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.65, ".svc-dot3", [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.35, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.8, ".svc-dot4", [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.35, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.95, ".svc-dot5", [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.35, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.1, ".svc-dot6", [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.35, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.25, ".svc-dot7", [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.35, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.5, ".svc-burst", [
        { opacity: 0, transform: "scale(.4) rotate(-20deg)" },
        { opacity: 1, transform: "scale(1) rotate(0deg)" },
      ], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.65, ".svc-now", [
        { opacity: 0, transform: "scale(.5)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.8, ".svc-usualLabel", [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.4, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(3.05, ".svc-todayLabel", [
        { opacity: 0, transform: "translateY(8px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.4, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(3.2, ".svc-now", [
        { transform: "scale(1)" },
        { transform: "scale(1.14)" },
      ], { duration: 0.6, iterations: 6, direction: "alternate", easing: "ease-in-out" }),
      step(4.8, ".svc-burst", [
        { opacity: 1, transform: "scale(1) rotate(0deg)" },
        { opacity: 0.55, transform: "scale(1.12) rotate(10deg)" },
      ], { duration: 0.7, iterations: 2, direction: "alternate", easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     4) الماضي البسيط — تقويم يُقلب إلى الأمس
     ---------------------------------------------------------------------- */
  "past-simple": {
    title: { ar: "زرتها أمس", en: "I visited yesterday" },
    sentence: "I visited my grandmother yesterday.",
    translation: "زرت جدّتي أمس.",
    glosses: ["أنا", "زرت", "ـي", "جدتي", "أمس"],
    duration: 7.4,
    captionAt: 1.35,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#fff7ed"/><stop offset="1" stop-color="#fef3c7"/>
        </linearGradient>
        <linearGradient id="${p}-head" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#dc2626"/><stop offset="1" stop-color="#f97316"/>
        </linearGradient>
        <filter id="${p}-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="16" stdDeviation="14" flood-color="#92400e" flood-opacity=".22"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>
      <g fill="#f59e0b" opacity=".2">
        <circle cx="58" cy="58" r="42"/><circle cx="590" cy="80" r="56"/><circle cx="544" cy="316" r="38"/>
      </g>

      <g class="pa-clock" style="opacity:0" transform="translate(514 54)">
        <circle cx="0" cy="0" r="31" fill="#ffffff" opacity=".95"/>
        <path d="M12-9A21 21 0 1 0 19 8" fill="none" stroke="#dc2626" stroke-width="3.6" stroke-linecap="round"/>
        <path d="m5 0 7-7 3 7" fill="none" stroke="#dc2626" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M0 0v-10M0 0l7 4" stroke="#dc2626" stroke-width="2.4" stroke-linecap="round"/>
      </g>

      <g class="pa-cal" filter="url(#${p}-shadow)">
        <rect x="170" y="54" width="300" height="258" rx="24" fill="#ffffff"/>
        <path d="M170 78c0-13 11-24 24-24h252c13 0 24 11 24 24v42H170z" fill="url(#${p}-head)"/>
        <g fill="#ffffff" opacity=".85">
          <rect x="232" y="40" width="12" height="38" rx="6"/><rect x="396" y="40" width="12" height="38" rx="6"/>
        </g>
        <text x="320" y="104" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="800" fill="#ffffff" letter-spacing="4">CALENDAR</text>

        <g class="pa-page" style="transform-box:view-box;transform-origin:320px 132px">
          <text x="320" y="166" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#94a3b8" letter-spacing="3">TODAY</text>
          <text x="320" y="232" text-anchor="middle" font-family="Inter,sans-serif" font-size="74" font-weight="900" fill="#0f172a">14</text>
          <text x="320" y="270" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="700" fill="#64748b">TUESDAY</text>
        </g>

        <g class="pa-next" style="transform-box:view-box;transform-origin:320px 132px;transform:scaleY(0)">
          <text x="320" y="166" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#dc2626" letter-spacing="2.4">YESTERDAY</text>
          <text x="320" y="230" text-anchor="middle" font-family="Inter,sans-serif" font-size="70" font-weight="900" fill="#0f172a">13</text>
          <text x="320" y="267" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="700" fill="#64748b">MONDAY</text>
          <g transform="translate(408 250)">
            <circle cx="0" cy="0" r="17" fill="#dcfce7"/>
            <path class="pa-check" d="M-8 0l6 6 11-12" fill="none" stroke="#16a34a" stroke-width="3.6" stroke-linecap="round" stroke-linejoin="round"
                  pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
          </g>
        </g>
        <path d="M186 284h268" stroke="#e2e8f0" stroke-width="2" stroke-dasharray="4 7"/>
        <text x="320" y="303" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="700" fill="#94a3b8">ONE DAY AGO</text>
      </g>

      <g class="pa-stamp" style="opacity:0;transform-box:view-box;transform-origin:500px 268px">
        <rect x="452" y="240" width="92" height="44" rx="9" fill="#dcfce7" stroke="#16a34a" stroke-width="2.4" transform="rotate(-9 498 262)"/>
        <text x="498" y="268" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="900" fill="#15803d" letter-spacing="1" transform="rotate(-9 498 262)">VISITED</text>
      </g>

      <g class="pa-steps" fill="#b45309" opacity="0">
        <ellipse cx="126" cy="306" rx="9" ry="4"/><ellipse cx="150" cy="294" rx="8" ry="4"/>
        <ellipse cx="176" cy="306" rx="9" ry="4"/><ellipse cx="202" cy="294" rx="8" ry="4"/>
      </g>
    `,
    steps: [
      step(0.2, ".pa-cal", [
        { opacity: 0, transform: "translateY(26px) scale(.94)" },
        { opacity: 1, transform: "translateY(0) scale(1)" },
      ], { duration: 0.75, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.6, ".pa-clock", [{ opacity: 0, transform: "translate(514px,54px) scale(.6)" }, { opacity: 1, transform: "translate(514px,54px) scale(1)" }],
        { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.5, ".pa-page", [
        { transform: "scaleY(1)", opacity: 1 },
        { transform: "scaleY(0)", opacity: 0.25 },
      ], { duration: 0.62, easing: "cubic-bezier(.65,0,.35,1)" }),
      step(1.95, ".pa-next", [
        { transform: "scaleY(0)", opacity: 0 },
        { transform: "scaleY(1)", opacity: 1 },
      ], { duration: 0.66, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.6, ".pa-check", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 0.55, easing: "ease-out" }),
      step(2.9, ".pa-stamp", [
        { opacity: 0, transform: "scale(1.5) rotate(-9deg)" },
        { opacity: 1, transform: "scale(1) rotate(-9deg)" },
      ], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(3.4, ".pa-steps", [
        { opacity: 0, transform: "translateX(0)" },
        { opacity: 0.75, transform: "translateX(34px)" },
      ], { duration: 1.5, easing: "ease-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     5) الماضي المستمر — طبخ طويل يقاطعه رنين قصير
     ---------------------------------------------------------------------- */
  "past-continuous": {
    title: { ar: "كنت أطبخ عندما رنّ الهاتف", en: "I was cooking when it rang" },
    sentence: "I was cooking when the phone rang.",
    translation: "كنت أطبخ عندما رنّ الهاتف.",
    glosses: ["أنا", "كنت", "أطبخ", "عندما", "الـ", "الهاتف", "رنّ"],
    duration: 7.8,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#F8FAFC"/><stop offset=".62" stop-color="#EFF6FF"/><stop offset="1" stop-color="#FEF3C7"/>
        </linearGradient>
        <linearGradient id="${p}-dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1E3A8A"/><stop offset=".55" stop-color="#2563EB"/><stop offset="1" stop-color="#F59E0B"/>
        </linearGradient>
        <linearGradient id="${p}-counter" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#1E293B"/><stop offset="1" stop-color="#0F172A"/>
        </linearGradient>
        <linearGradient id="${p}-pot" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#1E293B"/><stop offset="1" stop-color="#334155"/>
        </linearGradient>
        <filter id="${p}-shadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="12" stdDeviation="12" flood-color="#0F172A" flood-opacity=".2"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>

      <!-- نافذة المساء -->
      <g class="pco-window" style="opacity:0">
        <rect x="48" y="42" width="190" height="132" rx="14" fill="#F8FAFC" filter="url(#${p}-shadow)"/>
        <rect x="57" y="51" width="172" height="114" rx="9" fill="url(#${p}-dusk)"/>
        <circle cx="196" cy="84" r="14" fill="#FEF3C7" opacity=".92"/>
        <circle cx="196" cy="84" r="22" fill="#FDE68A" opacity=".22"/>
        <path d="M57 128c28-14 54 4 86-2s58-10 86 4v35H57z" fill="#1E293B" opacity=".42"/>
        <path d="M143 51v114M57 108h172" stroke="#F8FAFC" stroke-width="4" opacity=".75"/>
      </g>

      <!-- ساعة الحائط -->
      <g class="pco-clock" style="opacity:0;transform-box:view-box;transform-origin:322px 96px">
        <circle cx="322" cy="96" r="31" fill="#F8FAFC" filter="url(#${p}-shadow)"/>
        <circle cx="322" cy="96" r="25" fill="#FFFFFF" stroke="#E2E8F0" stroke-width="2"/>
        <path d="M322 96V78" stroke="#1E293B" stroke-width="4" stroke-linecap="round"/>
        <path d="m322 96 12 7" stroke="#EF4444" stroke-width="3.4" stroke-linecap="round"/>
        <circle cx="322" cy="96" r="3" fill="#1E293B"/>
        <text x="322" y="143" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="800" fill="#64748B" letter-spacing="1.4" style="direction:ltr">8:00 PM</text>
      </g>

      <!-- خلفية المطبخ -->
      <g fill="#2563EB" opacity=".07">
        <circle cx="600" cy="44" r="46"/><circle cx="360" cy="34" r="26"/>
      </g>
      <path d="M0 252h640" stroke="#CBD5E1" stroke-width="2"/>
      <rect y="252" width="640" height="12" fill="#F8FAFC"/>
      <rect y="264" width="640" height="96" fill="url(#${p}-counter)"/>

      <!-- الموقد والقدر -->
      <g class="pco-stove">
        <rect x="196" y="230" width="152" height="26" rx="8" fill="#0F172A"/>
        <path d="M216 242h112" stroke="#F59E0B" stroke-width="3" stroke-linecap="round" opacity=".75"/>
        <circle cx="238" cy="243" r="4" fill="#EF4444"/>
        <circle cx="306" cy="243" r="4" fill="#10B981"/>
      </g>
      <g class="pco-pot" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <ellipse cx="272" cy="234" rx="44" ry="7" fill="#0F172A" opacity=".22"/>
        <path d="M226 196h92l-7 38h-78z" fill="url(#${p}-pot)" filter="url(#${p}-shadow)"/>
        <rect x="220" y="192" width="104" height="12" rx="6" fill="#2563EB"/>
        <path d="M220 200h-10v10h10M324 200h10v10h-10" fill="none" stroke="#2563EB" stroke-width="5" stroke-linecap="round"/>
        <path d="M244 214h56" stroke="#93C5FD" stroke-width="3" stroke-linecap="round" opacity=".55"/>
      </g>
      <g class="pco-steam" fill="none" stroke="#94A3B8" stroke-width="4.5" stroke-linecap="round" opacity="0">
        <path d="M246 184c-7-11 7-15 0-27"/>
        <path d="M270 186c-7-13 7-18 0-32"/>
        <path d="M294 184c-7-11 7-15 0-25"/>
      </g>

      <!-- الشخصية -->
      <g class="pco-person" style="opacity:0;transform-box:view-box;transform-origin:138px 260px">
        <path d="M100 260c0-38 14-64 38-64s38 26 38 64z" fill="#2563EB"/>
        <path d="M116 218h44l-6 42h-32z" fill="#F59E0B" opacity=".92"/>
        <g class="pco-head" style="transform-box:view-box;transform-origin:138px 158px">
          <circle cx="138" cy="158" r="25" fill="#FCD9B6"/>
          <path d="M113 158c0-23 12-36 28-36 13 0 23 9 23 22 0 5-2 8-4 11-4-14-13-19-26-15-8 3-11 9-13 18z" fill="#1F2937"/>
          <circle cx="148" cy="160" r="2.5" fill="#111827"/>
          <path d="M144 171c6 4 11 3 15-2" stroke="#B45309" stroke-width="2.3" fill="none" stroke-linecap="round"/>
          <path d="M164 156c4 1 6 4 5 7" stroke="#E8AE84" stroke-width="2.4" fill="none" stroke-linecap="round"/>
        </g>
        <g class="pco-arm" style="transform-box:view-box;transform-origin:170px 204px">
          <path d="M170 204c18-4 33-2 48 2" stroke="#FCD9B6" stroke-width="11" fill="none" stroke-linecap="round"/>
          <path d="m214 205 14 8" stroke="#B45309" stroke-width="5" stroke-linecap="round"/>
          <ellipse cx="232" cy="216" rx="7" ry="4" fill="#B45309"/>
        </g>
      </g>

      <!-- الهاتف والرنين -->
      <g class="pco-waves" fill="none" stroke="#EF4444" stroke-linecap="round">
        <circle class="pco-wave1" cx="556" cy="148" r="42" stroke-width="2.6" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
        <circle class="pco-wave2" cx="556" cy="148" r="52" stroke-width="2.4" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
        <circle class="pco-wave3" cx="556" cy="148" r="62" stroke-width="2.2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
      </g>
      <g class="pco-phone" style="opacity:0;transform-box:view-box;transform-origin:556px 146px">
        <rect x="524" y="122" width="64" height="54" rx="12" fill="#EF4444" filter="url(#${p}-shadow)"/>
        <rect x="534" y="132" width="44" height="20" rx="6" fill="#B91C1C" opacity=".5"/>
        <g class="pco-handset" style="transform-box:view-box;transform-origin:556px 112px">
          <path d="M530 112h52" stroke="#1E293B" stroke-width="11" stroke-linecap="round"/>
          <rect x="522" y="104" width="14" height="17" rx="6" fill="#1E293B"/>
          <rect x="576" y="104" width="14" height="17" rx="6" fill="#1E293B"/>
        </g>
        <path d="M548 176c2 14 11 20 15 6" stroke="#1E293B" stroke-width="3" fill="none" stroke-linecap="round"/>
      </g>
      <g class="pco-ringLabel" style="opacity:0;transform-box:view-box;transform-origin:492px 76px">
        <rect x="448" y="60" width="88" height="32" rx="16" fill="#EF4444"/>
        <text x="492" y="82" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#FFFFFF" letter-spacing="1" style="direction:ltr">RING!</text>
      </g>

      <!-- شريط الزمن: فعل طويل + مقاطعة قصيرة -->
      <g>
        <rect x="44" y="310" width="552" height="10" rx="5" fill="#334155"/>
        <rect class="pco-long" x="44" y="310" width="552" height="10" rx="5" fill="#2563EB"
              style="transform-box:fill-box;transform-origin:0% 50%;transform:scaleX(0)"/>
        <circle class="pco-flash" cx="386" cy="315" r="24" fill="#EF4444" opacity="0"/>
        <g class="pco-tick" style="transform-box:view-box;transform-origin:386px 315px;transform:scaleY(0)">
          <path d="M386 296v38" stroke="#EF4444" stroke-width="6" stroke-linecap="round"/>
          <circle cx="386" cy="315" r="8" fill="#EF4444"/>
          <circle cx="386" cy="315" r="14" fill="#EF4444" opacity=".18"/>
        </g>
        <text class="pco-longLabel" x="46" y="300" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#F8FAFC" letter-spacing=".4" opacity="0" style="direction:ltr">was cooking</text>
        <text class="pco-rangLabel" x="398" y="300" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#FCA5A5" letter-spacing=".4" opacity="0" style="direction:ltr">rang</text>
      </g>
    `,
    steps: [
      step(0.1, ".pco-window", [
        { opacity: 0, transform: "translateY(-10px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.65, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.28, ".pco-clock", [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.45, ".pco-person", [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.55, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.52, ".pco-pot", [
        { opacity: 0, transform: "scale(.72)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.6, ".pco-phone", [
        { opacity: 0, transform: "translateY(-10px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.72, ".pco-steam", [
        { opacity: 0, transform: "translateY(7px)" },
        { opacity: 0.9, transform: "translateY(-9px)" },
      ], { duration: 1.5, iterations: 5, direction: "alternate", easing: "ease-in-out" }),
      step(0.8, ".pco-arm", [
        { transform: "rotate(-6deg)" },
        { transform: "rotate(7deg)" },
      ], { duration: 0.55, iterations: 9, direction: "alternate", easing: "ease-in-out" }),
      step(1.1, ".pco-long", [
        { transform: "scaleX(0)" },
        { transform: "scaleX(1)" },
      ], { duration: 0.7, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.18, ".pco-longLabel", [
        { opacity: 0, transform: "translateY(4px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.32, easing: "cubic-bezier(.22,1,.36,1)" }),

      /* المقاطعة القصيرة */
      step(2.55, ".pco-phone", [
        { transform: "rotate(0)" },
        { transform: "rotate(-5deg)" },
        { transform: "rotate(5deg)" },
        { transform: "rotate(0)" },
      ], { duration: 0.42, iterations: 3, easing: "ease-in-out" }),
      step(2.6, ".pco-handset", [
        { transform: "rotate(0)" },
        { transform: "rotate(5deg)" },
        { transform: "rotate(-5deg)" },
        { transform: "rotate(0)" },
      ], { duration: 0.3, iterations: 4, easing: "ease-in-out" }),
      step(2.55, ".pco-wave1", [
        { opacity: 0, transform: "scale(.7)" },
        { opacity: 0.85, transform: "scale(1.15)", offset: 0.35 },
        { opacity: 0, transform: "scale(1.7)" },
      ], { duration: 1.15, easing: "ease-out" }),
      step(2.8, ".pco-wave2", [
        { opacity: 0, transform: "scale(.7)" },
        { opacity: 0.7, transform: "scale(1.12)", offset: 0.35 },
        { opacity: 0, transform: "scale(1.6)" },
      ], { duration: 1.15, easing: "ease-out" }),
      step(3.05, ".pco-wave3", [
        { opacity: 0, transform: "scale(.7)" },
        { opacity: 0.55, transform: "scale(1.1)", offset: 0.35 },
        { opacity: 0, transform: "scale(1.5)" },
      ], { duration: 1.15, easing: "ease-out" }),
      step(2.62, ".pco-head", [
        { transform: "rotate(0)" },
        { transform: "rotate(10deg)" },
      ], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.65, ".pco-flash", [
        { opacity: 0.3 },
        { opacity: 0 },
      ], { duration: 0.55, easing: "ease-out" }),
      step(2.7, ".pco-tick", [
        { transform: "scaleY(0)" },
        { transform: "scaleY(1)" },
      ], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.72, ".pco-ringLabel", [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.86, ".pco-rangLabel", [
        { opacity: 0, transform: "translateY(4px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.35, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(4.2, ".pco-ringLabel", [
        { opacity: 1, transform: "scale(1)" },
        { opacity: 0, transform: "scale(.82)" },
      ], { duration: 0.3, easing: "ease-in" }),
      step(4.3, ".pco-head", [
        { transform: "rotate(10deg)" },
        { transform: "rotate(0)" },
      ], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(5.1, ".pco-long", [
        { opacity: 1 },
        { opacity: 0.72 },
        { opacity: 1 },
      ], { duration: 0.8, easing: "ease-in-out" }),
      step(5.3, ".pco-tick", [
        { transform: "scaleY(1)" },
        { transform: "scaleY(1.14)" },
        { transform: "scaleY(1)" },
      ], { duration: 0.55, easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     6) المضارع التام — شريط زمني من الماضي إلى الآن
     ---------------------------------------------------------------------- */
  "present-perfect": {
    title: { ar: "انتهيت للتو", en: "I have just finished" },
    sentence: "I have finished my homework.",
    translation: "لقد أنهيت واجبي (والنتيجة تهمّني الآن).",
    glosses: ["أنا", "لقد", "أنهيت", "واجبي", "المنزلي"],
    duration: 8,
    captionAt: 1.5,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#0b1425"/><stop offset=".55" stop-color="#12203a"/><stop offset="1" stop-color="#0f172a"/>
        </linearGradient>
        <linearGradient id="${p}-trail" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#60a5fa"/><stop offset=".7" stop-color="#22d3ee"/><stop offset="1" stop-color="#34d399"/>
        </linearGradient>
        <radialGradient id="${p}-halo">
          <stop offset="0" stop-color="#34d399" stop-opacity=".55"/><stop offset="1" stop-color="#34d399" stop-opacity="0"/>
        </radialGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>
      <g fill="#93c5fd" opacity=".12">
        <circle cx="54" cy="42" r="1.6"/><circle cx="132" cy="86" r="1.2"/><circle cx="220" cy="42" r="1.8"/>
        <circle cx="320" cy="74" r="1.3"/><circle cx="424" cy="44" r="1.6"/><circle cx="520" cy="88" r="1.2"/><circle cx="598" cy="52" r="1.8"/>
      </g>

      <text x="92" y="88" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#64748b" letter-spacing="3">PAST</text>
      <text x="548" y="88" text-anchor="end" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#34d399" letter-spacing="3">NOW</text>

      <line x1="92" y1="198" x2="548" y2="198" stroke="#24344f" stroke-width="3" stroke-linecap="round"/>
      <line class="pp-trail" x1="92" y1="198" x2="500" y2="198" stroke="url(#${p}-trail)" stroke-width="7" stroke-linecap="round"
            pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>

      <g class="pp-mile" opacity=".4">
        <circle cx="152" cy="198" r="8" fill="#334155" stroke="#60a5fa" stroke-width="2.4"/>
        <text x="152" y="238" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#94a3b8">started</text>
      </g>
      <g class="pp-mile2" opacity=".4">
        <circle cx="300" cy="198" r="8" fill="#334155" stroke="#22d3ee" stroke-width="2.4"/>
        <text x="300" y="238" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#94a3b8">working</text>
      </g>
      <g class="pp-mile3" opacity=".4">
        <circle cx="440" cy="198" r="8" fill="#334155" stroke="#34d399" stroke-width="2.4"/>
        <text x="440" y="238" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#94a3b8">finished</text>
      </g>

      <circle class="pp-halo" cx="500" cy="150" r="98" fill="url(#${p}-halo)" opacity="0"/>
      <g class="pp-marker" style="transform-box:view-box;transform:translateX(0)">
        <circle cx="92" cy="198" r="15" fill="#0b1425" stroke="#60a5fa" stroke-width="3"/>
        <circle cx="92" cy="198" r="5.4" fill="#93c5fd"/>
        <path d="M92 176v-8" stroke="#93c5fd" stroke-width="2.4" stroke-linecap="round"/>
      </g>

      <g class="pp-check" style="opacity:0;transform-box:view-box;transform-origin:500px 132px">
        <circle cx="500" cy="132" r="40" fill="#052e24" stroke="#34d399" stroke-width="3"/>
        <path d="M482 133l12 12 23-26" fill="none" stroke="#34d399" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
      </g>

      <g class="pp-card" style="opacity:0;transform-box:view-box;transform-origin:320px 292px">
        <rect x="196" y="268" width="248" height="58" rx="16" fill="#0f1a2e" stroke="#1e3a5f"/>
        <circle cx="222" cy="297" r="6" fill="#34d399"/>
        <text x="240" y="302" font-family="Inter,sans-serif" font-size="13" font-weight="700" fill="#c8d5e9">result matters now</text>
        <path d="M414 291l4 10 10 4-10 4-4 10-4-10-10-4 10-4z" fill="#fbbf24" opacity=".9"/>
      </g>

      <g class="pp-clock" transform="translate(84 300)" opacity=".8">
        <circle cx="0" cy="0" r="17" fill="none" stroke="#334155" stroke-width="2.4"/>
        <path class="pp-hand" d="M0 0v-9" stroke="#22d3ee" stroke-width="2.6" stroke-linecap="round"
              style="transform-box:view-box;transform-origin:84px 300px"/>
        <path d="M0 0h6" stroke="#22d3ee" stroke-width="2.6" stroke-linecap="round"/>
      </g>
    `,
    steps: [
      step(0.25, ".pp-trail", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 3.1, easing: "ease-in-out" }),
      step(0.25, ".pp-marker", [
        { transform: "translateX(0)" },
        { transform: "translateX(408px)" },
      ], { duration: 3.1, easing: "cubic-bezier(.45,0,.2,1)" }),
      step(0.7, ".pp-mile", [{ opacity: 0.4 }, { opacity: 1 }], { duration: 0.3 }),
      step(1.7, ".pp-mile2", [{ opacity: 0.4 }, { opacity: 1 }], { duration: 0.3 }),
      step(2.7, ".pp-mile3", [{ opacity: 0.4 }, { opacity: 1 }], { duration: 0.3 }),
      step(3.3, ".pp-check", [
        { opacity: 0, transform: "scale(.4)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(3.5, ".pp-halo", [{ opacity: 0 }, { opacity: 1, offset: 0.5 }, { opacity: 0 }], { duration: 2.4, easing: "ease-in-out" }),
      step(3.7, ".pp-card", [
        { opacity: 0, transform: "translateY(18px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.55, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.4, ".pp-hand", [
        { transform: "rotate(0deg)" }, { transform: "rotate(1080deg)" },
      ], { duration: 4.4, easing: "cubic-bezier(.3,0,.3,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     7) التام مقابل الماضي البسيط — باب مغلق أمس وباب مفتوح اليوم
     ---------------------------------------------------------------------- */
  "perfect-vs-past": {
    title: { ar: "رأيته أمس ورأيته اليوم", en: "Saw yesterday, have seen today" },
    sentence: "I saw him yesterday, and I have seen him today.",
    translation: "رأيته أمس (وقت محدد ومغلق)، ورأيته اليوم (اليوم لم ينتهِ بعد).",
    glosses: ["أنا", "رأيت", "ـه", "أمس", "و", "أنا", "لقد", "رأيت", "ـه", "اليوم"],
    duration: 8.0,
    captionAt: 1.35,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-pvpBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#F8FAFC"/><stop offset=".65" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F1F5F9"/>
        </linearGradient>
        <radialGradient id="${p}-pvpGlow" cx=".5" cy=".45" r=".75">
          <stop offset="0" stop-color="#FEF3C7"/><stop offset=".6" stop-color="#FDE68A"/><stop offset="1" stop-color="#F59E0B" stop-opacity="0"/>
        </radialGradient>
        <filter id="${p}-pvpShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".16"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-pvpBg)"/>

      <g fill="#FFFFFF" opacity=".65">
        <ellipse cx="112" cy="56" rx="38" ry="15"/><ellipse cx="138" cy="49" rx="24" ry="12"/>
        <ellipse cx="532" cy="52" rx="34" ry="13"/><ellipse cx="556" cy="45" rx="21" ry="10"/>
      </g>

      <!-- الباب المغلق: أمس -->
      <g class="pvp-doorL" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <rect x="84" y="112" width="96" height="152" rx="10" fill="#334155" filter="url(#${p}-pvpShadow)"/>
        <rect x="94" y="122" width="76" height="142" fill="#B45309"/>
        <circle cx="158" cy="200" r="5" fill="#FDE68A"/>
        <rect x="106" y="134" width="52" height="20" rx="6" fill="#F8FAFC"/>
        <text x="132" y="148" text-anchor="middle" font-family="Inter,sans-serif" font-size="9" font-weight="900" fill="#92400E" letter-spacing="1" style="direction:ltr">CLOSED</text>
      </g>
      <g class="pvp-stampL" style="opacity:0;transform-box:view-box;transform-origin:132px 240px">
        <rect x="92" y="222" width="80" height="36" rx="8" fill="#FEE2E2" stroke="#EF4444" stroke-width="2.4" transform="rotate(-8 132 240)"/>
        <text x="132" y="247" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#DC2626" letter-spacing="2" transform="rotate(-8 132 240)" style="direction:ltr">SAW</text>
      </g>
      <g class="pvp-yesterdayChip" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="74" y="76" width="116" height="30" rx="15" fill="#EF4444"/>
        <text x="132" y="96" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#FFFFFF" letter-spacing="1.4" style="direction:ltr">YESTERDAY</text>
      </g>

      <!-- الباب المفتوح: اليوم -->
      <g class="pvp-doorR" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <rect x="444" y="112" width="96" height="152" rx="10" fill="#334155" filter="url(#${p}-pvpShadow)"/>
        <rect class="pvp-glow" x="454" y="122" width="76" height="142" fill="url(#${p}-pvpGlow)" style="transform-box:fill-box;transform-origin:0% 50%;transform:scaleX(0)"/>
        <rect class="pvp-panelOpen" x="454" y="122" width="76" height="142" fill="#2563EB" style="transform-box:fill-box;transform-origin:0% 50%"/>
        <circle cx="516" cy="200" r="5" fill="#FDE68A"/>
      </g>
      <g class="pvp-todayChip" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="462" y="76" width="116" height="30" rx="15" fill="#10B981"/>
        <text x="520" y="96" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#FFFFFF" letter-spacing="1.4" style="direction:ltr">TODAY</text>
      </g>
      <g class="pvp-spark" fill="#F59E0B" style="opacity:0;transform-box:view-box;transform-origin:492px 150px">
        <path d="M492 118l4 13 13 4-13 4-4 13-4-13-13-4 13-4z"/>
        <path d="M540 168l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
        <path d="M450 196l3 9 9 3-9 3-3 9-3-9-9-3 9-3z"/>
      </g>
      <g class="pvp-haveChip" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="436" y="244" width="168" height="34" rx="17" fill="#065F46"/>
        <text x="520" y="266" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#FFFFFF" letter-spacing="1" style="direction:ltr">HAVE SEEN</text>
      </g>

      <!-- الخط الزمني -->
      <rect y="278" width="640" height="82" fill="#E2E8F0" opacity=".55"/>
      <path d="M64 292h512" stroke="#94A3B8" stroke-width="2.4" stroke-dasharray="4 8" stroke-linecap="round"/>
      <circle class="pvp-pointL" cx="132" cy="292" r="8" fill="#EF4444" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
      <circle class="pvp-pointR" cx="492" cy="292" r="8" fill="#10B981" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%"/>
      <text class="pvp-yLabel" x="132" y="326" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#B91C1C" opacity="0" style="direction:ltr">saw + yesterday</text>
      <text class="pvp-tLabel" x="492" y="326" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#065F46" opacity="0" style="direction:ltr">have seen + today</text>

      <!-- الشخصية تمشي من أمس إلى اليوم -->
      <g class="pvp-char" style="opacity:0;transform-box:view-box;transform-origin:250px 292px">
        <ellipse cx="250" cy="283" rx="27" ry="5" fill="#0F172A" opacity=".16"/>
        <g class="pvp-bob" style="transform-box:view-box;transform-origin:250px 224px">
          <path class="pvp-legL" d="M244 248l-11 28" stroke="#1E293B" stroke-width="9" fill="none" stroke-linecap="round" style="transform-box:view-box;transform-origin:244px 248px"/>
          <path class="pvp-legR" d="M256 248l11 28" stroke="#1E293B" stroke-width="9" fill="none" stroke-linecap="round" style="transform-box:view-box;transform-origin:256px 248px"/>
          <rect x="231" y="194" width="38" height="58" rx="13" fill="#2563EB"/>
          <path class="pvp-arm" d="m266 208 20 16" stroke="#FCD9B6" stroke-width="8" fill="none" stroke-linecap="round" style="transform-box:view-box;transform-origin:266px 208px"/>
          <circle cx="250" cy="174" r="19" fill="#FCD9B6"/>
          <path d="M231 174c0-17 10-27 22-27 10 0 17 7 17 17 0 4-1 7-3 9-3-11-10-15-19-12-7 2-10 8-11 13-2 1-4 1-6 0z" fill="#1F2937"/>
          <circle cx="258" cy="176" r="2.2" fill="#111827"/>
          <path d="M254 186c4 3 8 2 11-1" stroke="#B45309" stroke-width="2" fill="none" stroke-linecap="round"/>
        </g>
      </g>
    `,
    steps: [
      step(0.15, ".pvp-doorL", [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.35, ".pvp-doorR", [
        { opacity: 0, transform: "translateY(14px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.5, ".pvp-pointL", [
        { opacity: 0, transform: "scale(.4)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.65, ".pvp-pointR", [
        { opacity: 0, transform: "scale(.4)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.6, ".pvp-yesterdayChip", [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.75, ".pvp-todayChip", [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.9, ".pvp-char", [
        { opacity: 0, transform: "translateY(12px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.5, ".pvp-stampL", [
        { opacity: 0, transform: "scale(1.6) rotate(-16deg)" },
        { opacity: 1, transform: "scale(1) rotate(-8deg)" },
      ], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.65, ".pvp-yLabel", [
        { opacity: 0, transform: "translateY(5px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.35, easing: "cubic-bezier(.22,1,.36,1)" }),

      /* الانتقال من أمس إلى اليوم */
      step(2.6, ".pvp-char", [
        { transform: "translateX(0)" },
        { transform: "translateX(185px)" },
      ], { duration: 1.3, easing: "ease-in-out" }),
      step(2.6, ".pvp-legL", [
        { transform: "rotate(-20deg)" },
        { transform: "rotate(20deg)" },
      ], { duration: 0.3, iterations: 8, direction: "alternate", easing: "ease-in-out" }),
      step(2.6, ".pvp-legR", [
        { transform: "rotate(20deg)" },
        { transform: "rotate(-20deg)" },
      ], { duration: 0.3, iterations: 8, direction: "alternate", easing: "ease-in-out" }),
      step(2.6, ".pvp-bob", [
        { transform: "translateY(0)" },
        { transform: "translateY(-5px)" },
      ], { duration: 0.3, iterations: 8, direction: "alternate", easing: "ease-in-out" }),
      step(2.6, ".pvp-arm", [
        { transform: "rotate(-16deg)" },
        { transform: "rotate(10deg)" },
      ], { duration: 0.3, iterations: 8, direction: "alternate", easing: "ease-in-out" }),

      /* فتح باب اليوم */
      step(4.05, ".pvp-glow", [
        { transform: "scaleX(0)" },
        { transform: "scaleX(1)" },
      ], { duration: 0.6, easing: "ease-out" }),
      step(4.1, ".pvp-panelOpen", [
        { transform: "scaleX(1)" },
        { transform: "scaleX(0.18)" },
      ], { duration: 0.6, easing: "ease-out" }),
      step(4.3, ".pvp-spark", [
        { opacity: 0, transform: "scale(.5)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(4.4, ".pvp-haveChip", [
        { opacity: 0, transform: "scale(.6)" },
        { opacity: 1, transform: "scale(1)" },
      ], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(4.6, ".pvp-tLabel", [
        { opacity: 0, transform: "translateY(5px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.35, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(5.3, ".pvp-legL", [{ transform: "rotate(0deg)" }], { duration: 0.2, easing: "ease-out" }),
      step(5.3, ".pvp-legR", [{ transform: "rotate(0deg)" }], { duration: 0.2, easing: "ease-out" }),
      step(5.3, ".pvp-bob", [{ transform: "translateY(0)" }], { duration: 0.2, easing: "ease-out" }),
      step(5.3, ".pvp-arm", [{ transform: "rotate(0deg)" }], { duration: 0.2, easing: "ease-out" }),
      step(5.6, ".pvp-spark", [
        { opacity: 1, transform: "scale(1)" },
        { opacity: 0, transform: "scale(1.25)" },
      ], { duration: 0.45, easing: "ease-in" }),
      step(5.8, ".pvp-glow", [
        { transform: "scaleX(1)" },
        { transform: "scaleX(0.9)" },
      ], { duration: 0.8, iterations: 2, direction: "alternate", easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     8) المستقبل — طائرة ورقية تسافر للأمام
     ---------------------------------------------------------------------- */
  future: {
    title: { ar: "سأسافر الصيف القادم", en: "I will travel next summer" },
    sentence: "I will travel next summer.",
    translation: "سأسافر في الصيف القادم.",
    glosses: ["أنا", "سوف", "أسافر", "الصيف", "القادم"],
    duration: 7.8,
    captionAt: 1.2,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#c7d2fe"/><stop offset=".55" stop-color="#dbeafe"/><stop offset="1" stop-color="#fef3c7"/>
        </linearGradient>
        <linearGradient id="${p}-hill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#5eead4"/><stop offset="1" stop-color="#0d9488"/>
        </linearGradient>
        <linearGradient id="${p}-plane" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#dbeafe"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-sky)"/>
      <circle cx="524" cy="286" r="72" fill="#fbbf24" opacity=".55"/>
      <circle cx="524" cy="286" r="54" fill="#f59e0b" opacity=".5"/>

      <g fill="#ffffff" opacity=".8">
        <g class="fu-cloud1"><ellipse cx="128" cy="82" rx="48" ry="18"/><ellipse cx="162" cy="72" rx="30" ry="14"/></g>
        <g class="fu-cloud2" opacity=".7"><ellipse cx="442" cy="132" rx="42" ry="15"/><ellipse cx="468" cy="123" rx="25" ry="11"/></g>
        <g class="fu-cloud3" opacity=".55"><ellipse cx="286" cy="56" rx="34" ry="12"/></g>
      </g>

      <path d="M0 300C96 262 200 276 296 300s224 20 344-16V360H0Z" fill="url(#${p}-hill)"/>
      <path d="M0 330C180 306 350 336 640 310V360H0Z" fill="#0f766e" opacity=".55"/>

      <path class="fu-route" d="M84 292C210 262 214 148 350 128S506 96 558 92" fill="none" stroke="#2563eb"
            stroke-width="4" stroke-linecap="round" stroke-dasharray="2 13" pathLength="1" stroke-dashoffset="1" opacity=".65"/>

      <g class="fu-plane" style="transform-box:view-box;transform-origin:86px 292px">
        <g transform="translate(86 292)">
          <path d="M0 0l58 18-34 14-8 24-8-20-18-6z" fill="url(#${p}-plane)" stroke="#93c5fd" stroke-width="2"/>
          <path d="M0 0l24 32" stroke="#bfdbfe" stroke-width="2"/>
          <path d="M-8 34c-8 2-14 8-16 16 8-2 14-6 18-12" fill="#f59e0b" opacity=".75"/>
        </g>
      </g>

      <g class="fu-flag" style="transform-box:view-box;transform-origin:558px 92px">
        <path d="M558 92v-74" stroke="#1e3a8a" stroke-width="4" stroke-linecap="round"/>
        <path class="fu-flag-cloth" d="M558 20c18 6 30 0 44 8-14 6-26 12-44 8z" fill="#f97316"
              style="transform-box:view-box;transform-origin:558px 28px"/>
        <circle cx="558" cy="18" r="5" fill="#fbbf24"/>
        <text x="530" y="86" text-anchor="end" font-family="Inter,sans-serif" font-size="10" font-weight="800" fill="#1e3a8a" letter-spacing="1.4">DESTINATION</text>
      </g>

      <g class="fu-cal" style="opacity:0;transform-box:view-box;transform-origin:96px 66px">
        <rect x="42" y="34" width="108" height="64" rx="14" fill="#ffffff" opacity=".95"/>
        <rect x="42" y="34" width="108" height="20" rx="10" fill="#2563eb"/>
        <text x="96" y="49" text-anchor="middle" font-family="Inter,sans-serif" font-size="9" font-weight="800" fill="#ffffff" letter-spacing="2">TOMORROW</text>
        <text x="96" y="82" text-anchor="middle" font-family="Inter,sans-serif" font-size="22" font-weight="900" fill="#0f172a">SUN 21</text>
      </g>

      <g class="fu-bag" opacity=".9" transform="translate(356 286)">
        <rect x="0" y="0" width="54" height="42" rx="9" fill="#f59e0b"/>
        <path d="M15 0v-10a12 12 0 0 1 24 0V0" fill="none" stroke="#92400e" stroke-width="4"/>
        <path d="M0 16h60" stroke="#b45309" stroke-width="2" opacity=".5"/>
        <rect x="24" y="12" width="14" height="8" rx="3" fill="#fef3c7"/>
      </g>
    `,
    steps: [
      step(0.2, ".fu-route", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 4.9, easing: "ease-in-out" }),
      step(0.3, ".fu-plane", [
        { transform: "translate(0px,0px) rotate(0deg)", opacity: 0 },
        { transform: "translate(70px,-34px) rotate(-8deg)", opacity: 1, offset: 0.18 },
        { transform: "translate(204px,-122px) rotate(-20deg)", offset: 0.48 },
        { transform: "translate(350px,-172px) rotate(-14deg)", offset: 0.76 },
        { transform: "translate(452px,-200px) rotate(-4deg)", opacity: 1 },
      ], { duration: 5.1, easing: "cubic-bezier(.4,0,.3,1)" }),
      step(0.4, ".fu-cloud1", [{ transform: "translateX(0)" }, { transform: "translateX(52px)" }], { duration: 6.8, easing: "linear" }),
      step(0.4, ".fu-cloud2", [{ transform: "translateX(0)" }, { transform: "translateX(-42px)" }], { duration: 6.8, easing: "linear" }),
      step(0.4, ".fu-cloud3", [{ transform: "translateX(0)" }, { transform: "translateX(30px)" }], { duration: 6.8, easing: "linear" }),
      step(0.7, ".fu-cal", [
        { opacity: 0, transform: "scale(.7) rotate(-8deg)" },
        { opacity: 1, transform: "scale(1) rotate(0deg)" },
      ], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(4.9, ".fu-flag-cloth", [
        { transform: "rotate(0deg) scaleX(1)" }, { transform: "rotate(-9deg) scaleX(.9)" },
      ], { duration: 0.55, iterations: 4, direction: "alternate", easing: "ease-in-out" }),
      step(5.0, ".fu-flag", [
        { transform: "scale(1)" }, { transform: "scale(1.16)" }, { transform: "scale(1)" },
      ], { duration: 0.9, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(5.2, ".fu-bag", [
        { opacity: 0.9, transform: "translate(356px,306px) scale(.8)" },
        { opacity: 1, transform: "translate(356px,286px) scale(1)" },
      ], { duration: 0.6, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     9) المبني للمجهول — ينقل التركيز من الفاعل إلى المفعول
     ---------------------------------------------------------------------- */
  passive: {
    title: { ar: "الرسالة كُتبت", en: "The letter was written" },
    sentence: "The letter was written by Sara.",
    translation: "الرسالة كُتبت بواسطة سارة.",
    glosses: ["الـ", "رسالة", "كانت", "كُتبت", "بواسطة", "سارة"],
    duration: 8.2,
    captionAt: 1.6,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f8fafc"/><stop offset="1" stop-color="#e0e7ff"/>
        </linearGradient>
        <marker id="${p}-arrow" markerWidth="10" markerHeight="10" refX="7" refY="5" orient="auto">
          <path d="M0 0l10 5-10 5z" fill="#2563eb"/>
        </marker>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>
      <g fill="#2563eb" opacity=".06">
        <circle cx="70" cy="52" r="40"/><circle cx="580" cy="310" r="58"/>
      </g>

      <text x="56" y="54" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#94a3b8" letter-spacing="2.6" style="direction:ltr">ACTIVE</text>
      <g class="pv-active" opacity="0">
        <g class="pv-chip-sub">
          <rect x="54" y="72" width="104" height="46" rx="14" fill="#dbeafe" stroke="#60a5fa" stroke-width="2.4"/>
          <text x="106" y="101" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="800" fill="#1d4ed8">Sara</text>
        </g>
        <text x="176" y="102" font-family="Inter,sans-serif" font-size="16" font-weight="700" fill="#64748b" style="direction:ltr">wrote</text>
        <g class="pv-chip-obj">
          <rect x="242" y="72" width="144" height="46" rx="14" fill="#ffffff" stroke="#cbd5e1" stroke-width="2"/>
          <text x="314" y="101" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="700" fill="#0f172a">the letter</text>
        </g>
        <circle cx="399" cy="95" r="3.4" fill="#64748b"/>
        <text x="56" y="142" text-anchor="end" font-family="Cairo,Inter,sans-serif" font-size="12" font-weight="600" fill="#94a3b8">من فعل الشيء؟</text>
      </g>

      <path class="pv-arrow" d="M314 128C340 176 382 196 456 196 500 196 526 214 440 230" fill="none" stroke="#2563eb"
            stroke-width="2.6" stroke-dasharray="6 7" pathLength="1" stroke-dashoffset="1" marker-end="url(#${p}-arrow)"/>
      <g class="pv-eye" style="opacity:0" transform="translate(440 196)">
        <ellipse cx="0" cy="0" rx="19" ry="12" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <circle cx="0" cy="0" r="5" fill="#2563eb"/>
      </g>

      <text x="56" y="206" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#2563eb" letter-spacing="2.6" style="direction:ltr">PASSIVE</text>
      <g class="pv-passive" opacity="0">
        <rect x="54" y="222" width="554" height="86" rx="20" fill="#ffffff" opacity=".55"/>
        <g class="pv-final">
          <rect x="54" y="234" width="144" height="46" rx="14" fill="#dcfce7" stroke="#34d399" stroke-width="2.4"/>
          <text x="126" y="263" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#15803d">The letter</text>
          <text x="214" y="263" font-family="Inter,sans-serif" font-size="16" font-weight="700" fill="#0f172a" style="direction:ltr">was written</text>
          <g class="pv-by" style="opacity:0">
            <text x="330" y="263" font-family="Inter,sans-serif" font-size="16" font-weight="700" fill="#64748b" style="direction:ltr">by</text>
            <rect x="358" y="234" width="88" height="46" rx="14" fill="#fef3c7" stroke="#fbbf24" stroke-width="2.2"/>
            <text x="402" y="263" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#b45309">Sara</text>
          </g>
          <circle cx="466" cy="257" r="3.4" fill="#64748b"/>
        </g>
        <text x="56" y="292" text-anchor="end" font-family="Cairo,Inter,sans-serif" font-size="12" font-weight="600" fill="#94a3b8">ماذا حدث للشيء؟</text>
      </g>

      <!-- نسخة متحركة من المفعول -->
      <g class="pv-mover" style="opacity:0;transform-box:view-box;transform-origin:314px 95px">
        <rect x="242" y="72" width="144" height="46" rx="14" fill="#ffffff" stroke="#34d399" stroke-width="2.4"/>
        <text x="314" y="101" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#15803d">the letter</text>
      </g>

      <g class="pv-stamp" style="opacity:0;transform-box:view-box;transform-origin:540px 112px">
        <rect x="472" y="90" width="136" height="42" rx="10" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <text x="540" y="117" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="900" fill="#2563eb" letter-spacing="1.2">FOCUS SHIFT</text>
      </g>
    `,
    steps: [
      step(0.2, ".pv-active", [
        { opacity: 0, transform: "translateY(-10px)" },
        { opacity: 1, transform: "translateY(0)" },
      ], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.85, ".pv-chip-sub", [
        { transform: "scale(1)" }, { transform: "scale(1.06)" }, { transform: "scale(1)" },
      ], { duration: 0.9, easing: "ease-in-out" }),
      step(1.1, ".pv-chip-obj", [
        { transform: "scale(1)" }, { transform: "scale(1.05)" }, { transform: "scale(1)" },
      ], { duration: 0.8, easing: "ease-in-out" }),
      step(1.25, ".pv-arrow", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1.1, easing: "ease-in-out" }),
      step(2.3, ".pv-passive", [{ opacity: 0 }, { opacity: 1 }], { duration: 0.5, easing: "ease-out" }),
      step(2.45, ".pv-mover", [
        { opacity: 1, transform: "translate(0px,0px) scale(1)" },
        { opacity: 1, transform: "translate(-188px,162px) scale(1)", offset: 0.82 },
        { opacity: 0, transform: "translate(-188px,162px) scale(1)" },
      ], { duration: 1.35, easing: "cubic-bezier(.45,0,.2,1)" }),
      step(3.55, ".pv-by", [{ opacity: 0, transform: "translateX(18px)" }, { opacity: 1, transform: "translateX(0)" }],
        { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(3.7, ".pv-stamp", [
        { opacity: 0, transform: "scale(1.4) rotate(6deg)" },
        { opacity: 1, transform: "scale(1) rotate(0deg)" },
      ], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(3.9, ".pv-eye", [{ opacity: 0, transform: "scale(.5)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.4 }),
    ],
  },

  /* ----------------------------------------------------------------------
     10) المقارنة — قضيبان يتغير طولهما
     ---------------------------------------------------------------------- */
  comparatives: {
    title: { ar: "هذا أكبر من ذاك", en: "This one is bigger" },
    sentence: "This box is bigger than that one.",
    translation: "هذا الصندوق أكبر من ذاك.",
    glosses: ["هذا", "صندوق", "يكون", "أكبر", "من", "ذاك", "صندوق"],
    duration: 7.4,
    captionAt: 1.2,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f0f9ff"/><stop offset="1" stop-color="#fef3c7"/>
        </linearGradient>
        <linearGradient id="${p}-a" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#60a5fa"/><stop offset="1" stop-color="#2563eb"/>
        </linearGradient>
        <linearGradient id="${p}-b" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#fcd34d"/><stop offset="1" stop-color="#f59e0b"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>
      <g stroke="#94a3b8" stroke-width="1.4" opacity=".22">
        <path d="M80 112h500M80 172h500M80 232h500M80 292h500"/>
        <path d="M180 70v250M320 70v250M460 70v250"/>
      </g>
      <text x="56" y="56" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">COMPARE</text>

      <line x1="80" y1="300" x2="580" y2="300" stroke="#334155" stroke-width="4" stroke-linecap="round"/>
      <path d="M80 300l-10 9M80 300l10 9M580 300l-10 9M580 300l10 9" stroke="#334155" stroke-width="3" stroke-linecap="round"/>

      <g class="cp-bar-a" style="transform-box:view-box;transform-origin:220px 300px;transform:scaleY(1)">
        <rect x="170" y="150" width="100" height="150" rx="14" fill="url(#${p}-a)"/>
        <rect x="170" y="150" width="100" height="150" rx="14" fill="none" stroke="#1d4ed8" stroke-width="2" opacity=".35"/>
        <text x="220" y="206" text-anchor="middle" font-family="Inter,sans-serif" font-size="26" font-weight="900" fill="#ffffff">A</text>
        <text x="220" y="278" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#dbeafe">30 cm</text>
      </g>
      <g class="cp-bar-b">
        <rect x="380" y="180" width="100" height="120" rx="14" fill="url(#${p}-b)"/>
        <rect x="380" y="180" width="100" height="120" rx="14" fill="none" stroke="#b45309" stroke-width="2" opacity=".3"/>
        <text x="430" y="230" text-anchor="middle" font-family="Inter,sans-serif" font-size="26" font-weight="900" fill="#ffffff">B</text>
        <text x="430" y="278" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#fef3c7">24 cm</text>
      </g>

      <text x="220" y="326" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#64748b">this box</text>
      <text x="430" y="326" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="700" fill="#64748b">that box</text>

      <g class="cp-ruler" style="opacity:0">
        <path d="M250 150h-18M250 180h-14M250 210h-18M250 240h-14M250 270h-18" stroke="#1d4ed8" stroke-width="2.4" stroke-linecap="round"/>
        <path d="M240 150v120" stroke="#1d4ed8" stroke-width="2" stroke-dasharray="3 5"/>
        <rect x="292" y="176" width="66" height="30" rx="15" fill="#ffffff" stroke="#bfdbfe"/>
        <text x="325" y="196" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="800" fill="#1d4ed8">+6 cm</text>
      </g>

      <g class="cp-badge" style="opacity:0;transform-box:view-box;transform-origin:220px 108px">
        <rect x="132" y="74" width="176" height="58" rx="18" fill="#0f172a" opacity=".94"/>
        <text x="220" y="99" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="900" fill="#ffffff">A &gt; B</text>
        <text x="220" y="119" text-anchor="middle" font-family="Inter,sans-serif" font-size="10" font-weight="700" fill="#93c5fd" letter-spacing="1.2">BIGGER THAN</text>
      </g>

      <g class="cp-spark" fill="#f59e0b" opacity="0">
        <path d="M510 122l4 11 11 4-11 4-4 11-4-11-11-4 11-4z"/>
        <circle cx="560" cy="196" r="4"/><circle cx="496" cy="248" r="3"/>
      </g>
    `,
    steps: [
      step(0.2, ".cp-bar-b", [
        { opacity: 0, transform: "scaleY(.25)" },
        { opacity: 1, transform: "scaleY(1)" },
      ], { duration: 0.7, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.45, ".cp-bar-a", [
        { opacity: 0, transform: "scaleY(.3)" },
        { opacity: 1, transform: "scaleY(1)", offset: 0.6 },
        { opacity: 1, transform: "scaleY(1.42)" },
      ], { duration: 1.15, easing: "cubic-bezier(.34,1.3,.64,1)" }),
      step(1.4, ".cp-ruler", [{ opacity: 0 }, { opacity: 1 }], { duration: 0.45, easing: "ease-out" }),
      step(1.8, ".cp-badge", [
        { opacity: 0, transform: "scale(.6) rotate(-6deg)" },
        { opacity: 1, transform: "scale(1) rotate(0deg)" },
      ], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.2, ".cp-spark", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0.5 }], { duration: 1.6, easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     11) أدوات التعريف — a / an / the على أشياء
     ---------------------------------------------------------------------- */
  articles: {
    title: { ar: "a و an و the", en: "a, an and the" },
    sentence: "An apple, a book, and the sun.",
    translation: "تفّاحة، وكتاب، والشمس.",
    glosses: ["تفاحة (واحدة)", "تفاحة", "كتاب (واحد)", "كتاب", "و", "الـ(المعروفة)", "شمس"],
    duration: 8.4,
    captionAt: 1.1,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#f5f3ff"/><stop offset="1" stop-color="#ecfeff"/>
        </linearGradient>
        <filter id="${p}-drop"><feDropShadow dx="0" dy="10" stdDeviation="8" flood-color="#4c1d95" flood-opacity=".13"/></filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>
      <g fill="#8b5cf6" opacity=".08">
        <circle cx="52" cy="64" r="44"/><circle cx="590" cy="300" r="52"/>
      </g>
      <text x="56" y="52" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#7c3aed" letter-spacing="3" style="direction:ltr">ARTICLES</text>

      <!-- Card 1: an apple -->
      <g class="ar-card ar-card-1" style="transform-box:view-box;transform-origin:120px 200px">
        <rect x="46" y="104" width="148" height="194" rx="24" fill="#ffffff" stroke="#e9d5ff" filter="url(#${p}-drop)"/>
        <g transform="translate(120 170)">
          <circle cx="0" cy="12" r="34" fill="#ef4444"/>
          <circle cx="-12" cy="0" r="13" fill="#f87171" opacity=".55"/>
          <path d="M0-22c0-12 8-19 19-21-1 13-8 20-19 21z" fill="#22c55e"/>
          <path d="M0-21v-7" stroke="#166534" stroke-width="3" stroke-linecap="round"/>
        </g>
        <text x="120" y="236" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="800" fill="#0f172a">apple</text>
        <g class="ar-pill ar-pill-1" style="transform-box:view-box;transform-origin:120px 84px">
          <rect x="86" y="66" width="68" height="36" rx="18" fill="#7c3aed"/>
          <text x="120" y="90" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#ffffff">an</text>
        </g>
        <text x="120" y="270" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="11" font-weight="600" fill="#8b5cf6">حرف متحرك</text>
      </g>

      <!-- Card 2: a book -->
      <g class="ar-card ar-card-2" style="transform-box:view-box;transform-origin:320px 200px">
        <rect x="246" y="104" width="148" height="194" rx="24" fill="#ffffff" stroke="#bfdbfe" filter="url(#${p}-drop)"/>
        <g transform="translate(320 170)">
          <path d="M-34-22h55a13 13 0 0 1 13 13v50h-55a13 13 0 0 1-13-13z" fill="#2563eb"/>
          <path d="M-34-22h55a13 13 0 0 1 13 13v50h-55a13 13 0 0 1-13-13z" fill="none" stroke="#1d4ed8" stroke-width="2"/>
          <path d="M-21-4h35M-21 8h28M-21 20h20" stroke="#dbeafe" stroke-width="4" stroke-linecap="round"/>
          <path d="M21-22v63" stroke="#93c5fd" stroke-width="3"/>
        </g>
        <text x="320" y="236" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="800" fill="#0f172a">book</text>
        <g class="ar-pill ar-pill-2" style="transform-box:view-box;transform-origin:320px 84px">
          <rect x="290" y="66" width="60" height="36" rx="18" fill="#2563eb"/>
          <text x="320" y="90" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#ffffff">a</text>
        </g>
        <text x="320" y="270" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="11" font-weight="600" fill="#2563eb">حرف ساكن</text>
      </g>

      <!-- Card 3: the sun -->
      <g class="ar-card ar-card-3" style="transform-box:view-box;transform-origin:520px 200px">
        <rect x="446" y="104" width="148" height="194" rx="24" fill="#ffffff" stroke="#fde68a" filter="url(#${p}-drop)"/>
        <g transform="translate(520 170)">
          <circle cx="0" cy="8" r="31" fill="#fbbf24"/>
          <g stroke="#f59e0b" stroke-width="4" stroke-linecap="round">
            <path d="M0-32v-12M0 52V40M-38 8h-12M50 8H38M-29-21l-9-9M38 38l9 9M29-21l9-9M-38 38l-9 9"/>
          </g>
          <circle cx="-10" cy="0" r="5" fill="#fef3c7" opacity=".7"/>
        </g>
        <text x="520" y="236" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="800" fill="#0f172a">sun</text>
        <g class="ar-pill ar-pill-3" style="transform-box:view-box;transform-origin:520px 84px">
          <rect x="484" y="66" width="72" height="36" rx="18" fill="#d97706"/>
          <text x="520" y="90" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#ffffff">the</text>
        </g>
        <text x="520" y="270" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="11" font-weight="600" fill="#b45309">شيء واحد فقط</text>
      </g>

      <g class="ar-pointer" style="transform-box:view-box;transform:translate(0px,0px)">
        <g transform="translate(120 320)">
          <path d="M0 0c8-2 16-1 22 3l8 7c3 3 1 7-3 7h-9l-5 9c-2 4-8 3-9-1l-4-18z" fill="#0f172a" opacity=".85"/>
          <rect x="4" y="2" width="11" height="5" rx="2.5" fill="#fbbf24"/>
        </g>
      </g>

      <g class="ar-under" fill="none" stroke="#7c3aed" stroke-width="3" stroke-linecap="round" opacity="0">
        <path d="M84 250c22 6 48 6 72 0"/><path d="M284 250c22 6 48 6 72 0"/><path d="M484 250c22 6 48 6 72 0"/>
      </g>
    `,
    steps: [
      step(0.2, ".ar-card-1", [{ opacity: 0, transform: "translateY(24px) scale(.9)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
        { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.4, ".ar-card-2", [{ opacity: 0, transform: "translateY(24px) scale(.9)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
        { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.6, ".ar-card-3", [{ opacity: 0, transform: "translateY(24px) scale(.9)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
        { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.0, ".ar-pill-1", [{ opacity: 0, transform: "translateY(-18px) scale(.5)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
        { duration: 0.42, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.7, ".ar-pill-2", [{ opacity: 0, transform: "translateY(-18px) scale(.5)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
        { duration: 0.42, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.4, ".ar-pill-3", [{ opacity: 0, transform: "translateY(-18px) scale(.5)" }, { opacity: 1, transform: "translateY(0) scale(1)" }],
        { duration: 0.42, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.2, ".ar-pointer", [
        { transform: "translate(0px,0px)" },
        { transform: "translate(200px,0px)", offset: 0.5 },
        { transform: "translate(400px,0px)" },
      ], { duration: 3.6, easing: "cubic-bezier(.4,0,.3,1)" }),
      step(3.1, ".ar-under", [{ opacity: 0 }, { opacity: 0.9 }], { duration: 0.5 }),
      step(6.2, ".ar-under", [{ opacity: 0.9 }, { opacity: 0.25 }], { duration: 0.6 }),
    ],
  },

  /* ----------------------------------------------------------------------
     12) الأفعال الناقصة — can / must / should
     ---------------------------------------------------------------------- */
  modals: {
    title: { ar: "can / must / should", en: "can, must, should" },
    sentence: "You can learn, you must practise, you should rest.",
    translation: "يمكنك أن تتعلّم، ويجب أن تتدرّب، وينبغي أن ترتاح.",
    glosses: ["أنت", "تستطيع", "تتعلّم", "أنت", "يجب", "تتدرّب", "أنت", "ينبغي", "تستريح"],
    duration: 8.6,
    captionAt: 1.1,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-bg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#eff6ff"/><stop offset="1" stop-color="#f0fdf4"/>
        </linearGradient>
        <filter id="${p}-shadow"><feDropShadow dx="0" dy="12" stdDeviation="10" flood-color="#0f172a" flood-opacity=".12"/></filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-bg)"/>
      <text x="56" y="50" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">MODALS</text>

      <g class="md-card md-can" style="transform-box:view-box;transform-origin:120px 190px">
        <rect x="44" y="88" width="152" height="206" rx="24" fill="#ffffff" stroke="#bbf7d0" filter="url(#${p}-shadow)"/>
        <circle cx="120" cy="150" r="34" fill="#dcfce7"/>
        <path d="M106 150l10 10 20-23" fill="none" stroke="#16a34a" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>
        <text x="120" y="214" text-anchor="middle" font-family="Inter,sans-serif" font-size="24" font-weight="900" fill="#15803d">can</text>
        <text x="120" y="240" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="12" font-weight="700" fill="#166534">قدرة</text>
        <text x="120" y="266" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#86efac">ability</text>
      </g>

      <g class="md-card md-must" style="transform-box:view-box;transform-origin:320px 190px">
        <rect x="244" y="88" width="152" height="206" rx="24" fill="#ffffff" stroke="#fecaca" filter="url(#${p}-shadow)"/>
        <circle cx="320" cy="150" r="34" fill="#fee2e2"/>
        <path d="M320 130l18 32h-36z" fill="#dc2626"/>
        <text x="320" y="164" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="900" fill="#ffffff">!</text>
        <text x="320" y="214" text-anchor="middle" font-family="Inter,sans-serif" font-size="24" font-weight="900" fill="#b91c1c">must</text>
        <text x="320" y="240" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="12" font-weight="700" fill="#991b1b">إلزام</text>
        <text x="320" y="266" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#fca5a5">obligation</text>
      </g>

      <g class="md-card md-should" style="transform-box:view-box;transform-origin:520px 190px">
        <rect x="444" y="88" width="152" height="206" rx="24" fill="#ffffff" stroke="#fde68a" filter="url(#${p}-shadow)"/>
        <circle cx="520" cy="150" r="34" fill="#fef3c7"/>
        <path d="M520 130a16 16 0 0 1 9 29v7h-18v-7a16 16 0 0 1 9-29z" fill="#f59e0b"/>
        <path d="M513 172h14M515 178h10" stroke="#b45309" stroke-width="3" stroke-linecap="round"/>
        <text x="520" y="214" text-anchor="middle" font-family="Inter,sans-serif" font-size="24" font-weight="900" fill="#b45309">should</text>
        <text x="520" y="240" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="12" font-weight="700" fill="#92400e">نصيحة</text>
        <text x="520" y="266" text-anchor="middle" font-family="Inter,sans-serif" font-size="11" font-weight="600" fill="#fcd34d">advice</text>
      </g>

      <g class="md-char" transform="translate(320 322)" opacity=".95">
        <circle cx="0" cy="-18" r="15" fill="#fcd9b6"/>
        <path d="M-15-20c0-13 8-20 17-20 8 0 13 5 13 12 0 4-2 6-3 8-3-8-8-10-15-8-5 2-7 5-8 9z" fill="#1f2937"/>
        <path d="M-16 0h32v22h-32z" fill="#2563eb" rx="6"/>
        <circle cx="-5" cy="-19" r="1.6" fill="#111827"/><circle cx="6" cy="-19" r="1.6" fill="#111827"/>
        <path d="M-4-12c3 3 7 3 10 0" stroke="#b45309" stroke-width="1.8" fill="none" stroke-linecap="round"/>
      </g>

      <g class="md-stars" fill="#f59e0b" opacity="0">
        <path d="M52 64l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
        <path d="M592 58l2.4 6.4 6.4 2.4-6.4 2.4-2.4 6.4-2.4-6.4-6.4-2.4 6.4-2.4z"/>
      </g>
    `,
    steps: [
      step(0.2, ".md-can", [{ opacity: 0, transform: "translateY(26px) rotate(-3deg)" }, { opacity: 1, transform: "translateY(0) rotate(0)" }],
        { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.4, ".md-must", [{ opacity: 0, transform: "translateY(26px)" }, { opacity: 1, transform: "translateY(0)" }],
        { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.6, ".md-should", [{ opacity: 0, transform: "translateY(26px) rotate(3deg)" }, { opacity: 1, transform: "translateY(0) rotate(0)" }],
        { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.15, ".md-can", [{ transform: "translateY(0) scale(1)" }, { transform: "translateY(-8px) scale(1.03)" }],
        { duration: 0.6, iterations: 2, direction: "alternate", easing: "ease-in-out" }),
      step(2.15, ".md-must", [{ transform: "translateY(0) scale(1)" }, { transform: "translateY(-8px) scale(1.03)" }],
        { duration: 0.6, iterations: 2, direction: "alternate", easing: "ease-in-out" }),
      step(3.15, ".md-should", [{ transform: "translateY(0) scale(1)" }, { transform: "translateY(-8px) scale(1.03)" }],
        { duration: 0.6, iterations: 2, direction: "alternate", easing: "ease-in-out" }),
      step(4.4, ".md-stars", [{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], { duration: 1.8, easing: "ease-in-out" }),
      step(5.0, ".md-char", [
        { transform: "translate(320px,338px) scale(.4)", opacity: 0 },
        { transform: "translate(320px,322px) scale(1)", opacity: 1 },
      ], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     13) الكلام المنقول — فقاعة تعبر العدسة (من مكتبة Demo: unit-10)
     ---------------------------------------------------------------------- */
  "reported-speech": {
    title: { ar: "الكلام يعبر العدسة", en: "Reported speech through the lens" },
    sentence: reportedLib.sentence,
    translation: reportedLib.translationAr,
    glosses: reportedLib.glosses,
    duration: reportedLib.duration,
    captionAt: reportedLib.captionAt,
    render: (p) => `<g transform="translate(80,0) scale(1.2)">${reportedLib.render(p)}</g>`,
    steps: reportedLib.steps,
  },

  /* ----------------------------------------------------------------------
     14) الجمل الشرطية — دومينو «إذا» (من مكتبة Demo: unit-09)
     ---------------------------------------------------------------------- */
  conditionals: {
    title: { ar: "إذا دفعتها ستسقط", en: "If you push it, it will fall" },
    sentence: conditionalsLib.sentence,
    translation: conditionalsLib.translationAr,
    glosses: conditionalsLib.glosses,
    duration: conditionalsLib.duration,
    captionAt: conditionalsLib.captionAt,
    render: (p) => `<g transform="translate(80,0) scale(1.2)">${conditionalsLib.render(p)}</g>`,
    steps: conditionalsLib.steps,
  },

  /* ----------------------------------------------------------------------
     15) الأسئلة — كلمات السؤال تتجمع بالترتيب
     ---------------------------------------------------------------------- */
  questions: {
    title: { ar: "أين تعيش؟", en: "Where do you live?" },
    sentence: "Where do you live?",
    translation: "أين تعيش؟",
    glosses: ["أين", "تفعل (مساعدة)", "أنت", "تعيش"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-qzBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
        <filter id="${p}-qzShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-qzBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">QUESTIONS</text>
      <g fill="#2563EB" opacity=".06"><circle cx="580" cy="60" r="44"/><circle cx="70" cy="320" r="52"/></g>

      <g class="qz-w1" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="56" y="150" width="118" height="54" rx="14" fill="#FFFFFF" stroke="#60A5FA" stroke-width="2.4" filter="url(#${p}-qzShadow)"/>
        <text x="115" y="184" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="800" fill="#1D4ED8">Where</text>
      </g>
      <g class="qz-w2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="190" y="150" width="96" height="54" rx="14" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4" filter="url(#${p}-qzShadow)"/>
        <text x="238" y="184" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="800" fill="#2563EB">do</text>
      </g>
      <g class="qz-w3" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="302" y="150" width="110" height="54" rx="14" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4" filter="url(#${p}-qzShadow)"/>
        <text x="357" y="184" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="800" fill="#2563EB">you</text>
      </g>
      <g class="qz-w4" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="428" y="150" width="118" height="54" rx="14" fill="#FFFFFF" stroke="#60A5FA" stroke-width="2.4" filter="url(#${p}-qzShadow)"/>
        <text x="487" y="184" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="800" fill="#1D4ED8" style="direction:ltr">live?</text>
      </g>
      <text class="qz-qmark" x="320" y="122" text-anchor="middle" font-family="Inter,sans-serif" font-size="58" font-weight="900" fill="#F59E0B" opacity="0" style="transform-box:fill-box;transform-origin:50% 50%">?</text>

      <g class="qz-answer" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="175" y="242" width="290" height="54" rx="16" fill="#DCFCE7" stroke="#34D399" stroke-width="2.4"/>
        <text x="320" y="276" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="800" fill="#15803D">I live in Cairo.</text>
      </g>
    `,
    steps: [
      step(0.35, ".qz-w1", [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.6, ".qz-w2", [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.85, ".qz-w3", [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.1, ".qz-w4", [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.7, ".qz-qmark", [{ opacity: 0, transform: "scale(.4) rotate(-12deg)" }, { opacity: 1, transform: "scale(1) rotate(0deg)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.4, ".qz-answer", [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     16) -ing و to — عمودان للصيغتين
     ---------------------------------------------------------------------- */
  "ing-to": {
    title: { ar: "استمتع بالقراءة وأريد أن أتعلم", en: "Enjoy reading, want to learn" },
    sentence: "I enjoy reading and want to learn.",
    translation: "أستمتع بالقراءة وأريد أن أتعلم.",
    glosses: ["أنا", "أستمتع", "بالقراءة", "و", "أريد", "أن (to)", "أتعلّم"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-itBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F8FAFC"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-itShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-itBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">-ING OR TO?</text>

      <g class="it-left" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="48" y="84" width="256" height="196" rx="20" fill="#EFF6FF" stroke="#BFDBFE" stroke-width="2" filter="url(#${p}-itShadow)"/>
      </g>
      <g class="it-right" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="336" y="84" width="256" height="196" rx="20" fill="#F0FDF4" stroke="#BBF7D0" stroke-width="2" filter="url(#${p}-itShadow)"/>
      </g>
      <text x="176" y="124" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="900" fill="#1D4ED8">enjoy + -ing</text>
      <text x="464" y="124" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="900" fill="#15803D">want + to</text>

      <g class="it-r1" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="76" y="144" width="200" height="42" rx="12" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2"/>
        <text x="176" y="171" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#1E293B">enjoy reading</text>
      </g>
      <g class="it-r2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="76" y="200" width="200" height="42" rx="12" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2"/>
        <text x="176" y="227" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#1E293B">finish eating</text>
      </g>
      <g class="it-r3" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="364" y="144" width="200" height="42" rx="12" fill="#FFFFFF" stroke="#6EE7B7" stroke-width="2"/>
        <text x="464" y="171" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#1E293B">want to learn</text>
      </g>
      <g class="it-r4" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="364" y="200" width="200" height="42" rx="12" fill="#FFFFFF" stroke="#6EE7B7" stroke-width="2"/>
        <text x="464" y="227" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#1E293B">decide to stay</text>
      </g>
      <g class="it-plus" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <circle cx="320" cy="182" r="24" fill="#F59E0B"/>
        <text x="320" y="192" text-anchor="middle" font-family="Inter,sans-serif" font-size="24" font-weight="900" fill="#FFFFFF">+</text>
      </g>
    `,
    steps: [
      step(0.2, ".it-left", [{ opacity: 0, transform: "translateX(-16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.35, ".it-right", [{ opacity: 0, transform: "translateX(16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.75, ".it-r1", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.95, ".it-r2", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.15, ".it-r3", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.35, ".it-r4", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.8, ".it-plus", [{ opacity: 0, transform: "scale(.4) rotate(-30deg)" }, { opacity: 1, transform: "scale(1) rotate(0deg)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     17) الضمائر والمحددات — أربع بطاقات للكمية
     ---------------------------------------------------------------------- */
  pronouns: {
    title: { ar: "لديّ بعض المال وكثير من الكتب", en: "Some money, many books" },
    sentence: "I have some money and many books.",
    translation: "لديّ بعض المال وكثير من الكتب.",
    glosses: ["أنا", "لديّ", "بعض", "مال", "و", "كثير من", "كتب"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-prBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F8FAFC"/><stop offset="1" stop-color="#FEF3C7"/>
        </linearGradient>
        <filter id="${p}-prShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-prBg)"/>
      <text x="320" y="62" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3">SOME · ANY · MUCH · MANY</text>

      <g class="pr-c1" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="36" y="104" width="140" height="150" rx="16" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4" filter="url(#${p}-prShadow)"/>
        <text x="106" y="152" text-anchor="middle" font-family="Inter,sans-serif" font-size="23" font-weight="900" fill="#2563EB">SOME</text>
        <text x="106" y="188" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#64748B">some money</text>
        <circle cx="76" cy="222" r="7" fill="#BFDBFE"/><circle cx="106" cy="222" r="7" fill="#BFDBFE"/><circle cx="136" cy="222" r="7" fill="#BFDBFE"/>
      </g>
      <g class="pr-c2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="188" y="104" width="140" height="150" rx="16" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="2.4" filter="url(#${p}-prShadow)"/>
        <text x="258" y="152" text-anchor="middle" font-family="Inter,sans-serif" font-size="23" font-weight="900" fill="#DC2626">ANY</text>
        <text x="258" y="188" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#64748B">any money?</text>
        <circle cx="228" cy="222" r="7" fill="#FEE2E2"/><circle cx="258" cy="222" r="7" fill="#FEE2E2"/><circle cx="288" cy="222" r="7" fill="#FEE2E2"/>
      </g>
      <g class="pr-c3" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="340" y="104" width="140" height="150" rx="16" fill="#FFFFFF" stroke="#FCD34D" stroke-width="2.4" filter="url(#${p}-prShadow)"/>
        <text x="410" y="152" text-anchor="middle" font-family="Inter,sans-serif" font-size="23" font-weight="900" fill="#B45309">MUCH</text>
        <text x="410" y="188" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#64748B">much water</text>
        <circle cx="380" cy="222" r="7" fill="#FDE68A"/><circle cx="410" cy="222" r="7" fill="#FDE68A"/><circle cx="440" cy="222" r="7" fill="#FDE68A"/>
      </g>
      <g class="pr-c4" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="492" y="104" width="140" height="150" rx="16" fill="#FFFFFF" stroke="#6EE7B7" stroke-width="2.4" filter="url(#${p}-prShadow)"/>
        <text x="562" y="152" text-anchor="middle" font-family="Inter,sans-serif" font-size="23" font-weight="900" fill="#059669">MANY</text>
        <text x="562" y="188" text-anchor="middle" font-family="Inter,sans-serif" font-size="14" font-weight="700" fill="#64748B">many books</text>
        <circle cx="532" cy="222" r="7" fill="#A7F3D0"/><circle cx="562" cy="222" r="7" fill="#A7F3D0"/><circle cx="592" cy="222" r="7" fill="#A7F3D0"/>
      </g>
      <text class="pr-strip" x="320" y="302" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="800" fill="#1E293B" opacity="0">I have some money and many books.</text>
    `,
    steps: [
      step(0.35, ".pr-c1", [{ opacity: 0, transform: "translateY(18px) scale(.92)" }, { opacity: 1, transform: "translateY(0) scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.57, ".pr-c2", [{ opacity: 0, transform: "translateY(18px) scale(.92)" }, { opacity: 1, transform: "translateY(0) scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.79, ".pr-c3", [{ opacity: 0, transform: "translateY(18px) scale(.92)" }, { opacity: 1, transform: "translateY(0) scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.01, ".pr-c4", [{ opacity: 0, transform: "translateY(18px) scale(.92)" }, { opacity: 1, transform: "translateY(0) scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.8, ".pr-strip", [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     18) حروف الربط — جسر بين جملتين
     ---------------------------------------------------------------------- */
  conjunctions: {
    title: { ar: "أمطرت فبقينا في البيت", en: "It rained, so we stayed home" },
    sentence: "It rained, so we stayed home.",
    translation: "أمطرت، فبقينا في البيت.",
    glosses: ["إنها", "مطرت", "لذلك", "نحن", "بقينا", "في البيت"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-cjBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#FDF2F8"/>
        </linearGradient>
        <filter id="${p}-cjShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-cjBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">CONJUNCTIONS</text>

      <g class="cj-left" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="44" y="128" width="214" height="104" rx="18" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4" filter="url(#${p}-cjShadow)"/>
        <g fill="#60A5FA"><path d="M96 152l-4 12M116 152l-4 12M136 152l-4 12" stroke="#60A5FA" stroke-width="3" stroke-linecap="round"/></g>
        <text x="151" y="205" text-anchor="middle" font-family="Inter,sans-serif" font-size="21" font-weight="800" fill="#1D4ED8" style="direction:ltr">It rained.</text>
      </g>
      <path class="cj-bridge" d="M262 180 C 290 158 350 158 378 180" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <g class="cj-link" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <circle cx="320" cy="168" r="31" fill="#F59E0B"/>
        <text x="320" y="177" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="900" fill="#FFFFFF">so</text>
      </g>
      <g class="cj-right" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="382" y="128" width="214" height="104" rx="18" fill="#FFFFFF" stroke="#6EE7B7" stroke-width="2.4" filter="url(#${p}-cjShadow)"/>
        <path d="M454 166l10 8v26h-26v-26l-6-5h18z" fill="#F59E0B" opacity=".85"/>
        <text x="489" y="205" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="800" fill="#15803D" style="direction:ltr">We stayed home.</text>
      </g>
      <g class="cj-alt1" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="96" y="276" width="120" height="38" rx="19" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <text x="156" y="300" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#64748B">because</text>
      </g>
      <g class="cj-alt2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="260" y="276" width="120" height="38" rx="19" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <text x="320" y="300" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#64748B">but</text>
      </g>
      <g class="cj-alt3" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="424" y="276" width="120" height="38" rx="19" fill="#FFFFFF" stroke="#FCD34D" stroke-width="2"/>
        <text x="484" y="300" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#B45309">so</text>
      </g>
    `,
    steps: [
      step(0.3, ".cj-left", [{ opacity: 0, transform: "translateX(-18px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.1, ".cj-bridge", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 0.9, easing: "ease-in-out" }),
      step(1.85, ".cj-link", [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.1, ".cj-right", [{ opacity: 0, transform: "translateX(18px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(2.7, ".cj-alt1", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.45, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(2.9, ".cj-alt2", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.45, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(3.1, ".cj-alt3", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.45, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     19) الأفعال المركبة — فعل + حرف = معنى جديد
     ---------------------------------------------------------------------- */
  "phrasal-verbs": {
    title: { ar: "اعتنِ بالبيت", en: "Look after the house" },
    sentence: "Please look after the house.",
    translation: "اعتنِ بالبيت من فضلك.",
    glosses: ["من فضلك", "اعتنِ", "بـ", "الـ", "البيت"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-pvBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F0FDF4"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-pvShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-pvBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">PHRASAL VERBS</text>

      <g class="pv-ex1" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="52" y="104" width="140" height="42" rx="21" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2"/>
        <text x="122" y="131" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#2563EB">get up</text>
      </g>
      <g class="pv-ex2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="448" y="104" width="140" height="42" rx="21" fill="#FFFFFF" stroke="#FDE68A" stroke-width="2"/>
        <text x="518" y="131" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#B45309">turn off</text>
      </g>

      <g class="pv-verb" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="196" y="168" width="118" height="56" rx="16" fill="#2563EB" filter="url(#${p}-pvShadow)"/>
        <text x="255" y="204" text-anchor="middle" font-family="Inter,sans-serif" font-size="24" font-weight="900" fill="#FFFFFF">look</text>
      </g>
      <g class="pv-part" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="330" y="168" width="118" height="56" rx="16" fill="#F59E0B" filter="url(#${p}-pvShadow)"/>
        <text x="389" y="204" text-anchor="middle" font-family="Inter,sans-serif" font-size="24" font-weight="900" fill="#FFFFFF">after</text>
      </g>
      <text x="322" y="206" text-anchor="middle" font-family="Inter,sans-serif" font-size="30" font-weight="900" fill="#94A3B8">+</text>

      <g class="pv-phrase" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="165" y="258" width="310" height="56" rx="16" fill="#DCFCE7" stroke="#34D399" stroke-width="2.4"/>
        <text x="320" y="294" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="800" fill="#15803D">look after = take care of</text>
      </g>
    `,
    steps: [
      step(0.3, ".pv-verb", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.8, ".pv-part", [{ opacity: 0, transform: "translate(56px,-16px) scale(.8)" }, { opacity: 1, transform: "translate(0,0) scale(1)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.55, ".pv-phrase", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.2, ".pv-ex1", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.45, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(2.4, ".pv-ex2", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.45, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     20) المضارع التام المستمر — شريط زمني يمتلئ منذ الصباح
     ---------------------------------------------------------------------- */
  "perfect-continuous": {
    title: { ar: "تعمل منذ الصباح", en: "Working since morning" },
    sentence: "She has been working since morning.",
    translation: "هي تعمل منذ الصباح.",
    glosses: ["هي", "لقد", "كانت", "تعمل", "منذ", "الصباح"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-pcBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
        <filter id="${p}-pcShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-pcBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">SINCE MORNING</text>

      <g class="pc-worker" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <circle cx="320" cy="128" r="22" fill="#FCD9B6"/>
        <path d="M298 126c0-18 10-28 24-28 12 0 20 8 20 19 0 5-2 8-3 10-3-12-10-17-20-14-7 2-11 8-12 13z" fill="#1F2937"/>
        <rect x="296" y="150" width="48" height="56" rx="14" fill="#2563EB"/>
        <path d="m306 212 8 30M334 212l8 30" stroke="#1E293B" stroke-width="9" stroke-linecap="round" fill="none"/>
        <path d="m342 166 22 14" stroke="#FCD9B6" stroke-width="9" stroke-linecap="round" fill="none"/>
      </g>
      <g class="pc-clock" style="opacity:0;transform-box:view-box;transform-origin:104px 112px">
        <circle cx="104" cy="112" r="34" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="3" filter="url(#${p}-pcShadow)"/>
        <g class="pc-hands" style="transform-box:view-box;transform-origin:104px 112px">
          <path d="M104 112V90M104 112l16 10" stroke="#1E293B" stroke-width="4" stroke-linecap="round" fill="none"/>
        </g>
        <circle cx="104" cy="112" r="4" fill="#2563EB"/>
      </g>

      <rect x="60" y="254" width="520" height="14" rx="7" fill="#E2E8F0"/>
      <rect class="pc-fill" x="60" y="254" width="520" height="14" rx="7" fill="#2563EB" style="transform-box:fill-box;transform-origin:0% 50%;transform:scaleX(0)"/>
      <text x="60" y="244" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#64748B" style="direction:ltr">8:00</text>
      <text x="580" y="244" text-anchor="end" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#64748B" style="direction:ltr">now</text>
      <g class="pc-since" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="224" y="286" width="192" height="38" rx="19" fill="#DCFCE7" stroke="#34D399" stroke-width="2.2"/>
        <text x="320" y="311" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#15803D">since morning</text>
      </g>
    `,
    steps: [
      step(0.3, ".pc-worker", [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.45, ".pc-clock", [{ opacity: 0, transform: "scale(.6)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.5, ".pc-fill", [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 2.2, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.6, ".pc-hands", [{ transform: "rotate(0deg)" }, { transform: "rotate(180deg)" }], { duration: 2.2, easing: "linear" }),
      step(2.3, ".pc-since", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     21) going to — مسار مخطط له
     ---------------------------------------------------------------------- */
  "going-to": {
    title: { ar: "سنذهب إلى أن نسافر", en: "Going to travel" },
    sentence: "We are going to travel next summer.",
    translation: "سنسافر الصيف القادم (خطة).",
    glosses: ["نحن", "سوف", "نذهب", "إلى أن", "نسافر", "القادم", "الصيف"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-gtBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#FEF3C7"/>
        </linearGradient>
        <filter id="${p}-gtShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-gtBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">GOING TO</text>

      <circle cx="548" cy="84" r="26" fill="#FCD34D" opacity=".85"/>
      <path class="gt-path" d="M84 252 C 220 168 340 268 556 158" fill="none" stroke="#2563EB" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2 12" pathLength="1" stroke-dashoffset="0" opacity=".75"/>
      <g class="gt-plane" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <path d="M0 0 L44 10 L8 24 L12 10 Z" fill="#FFFFFF" stroke="#93C5FD" stroke-width="1.6"/>
        <path d="M0 0 L12 10 L8 24" fill="#DBEAFE"/>
      </g>
      <circle cx="84" cy="252" r="9" fill="#2563EB"/>
      <circle cx="556" cy="158" r="9" fill="#F59E0B"/>

      <g class="gt-badge" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="216" y="262" width="208" height="46" rx="23" fill="#2563EB" filter="url(#${p}-gtShadow)"/>
        <text x="320" y="292" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">going to travel</text>
      </g>
      <g class="gt-when" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="452" y="286" width="150" height="36" rx="18" fill="#DCFCE7" stroke="#34D399" stroke-width="2"/>
        <text x="527" y="310" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#15803D">next summer</text>
      </g>
    `,
    steps: [
      step(0.7, ".gt-plane", [
        { opacity: 0, transform: "translate(70px,238px) rotate(8deg) scale(.8)" },
        { opacity: 1, transform: "translate(150px,206px) rotate(-14deg) scale(.95)", offset: 0.3 },
        { opacity: 1, transform: "translate(330px,196px) rotate(10deg) scale(1.05)", offset: 0.65 },
        { opacity: 1, transform: "translate(500px,140px) rotate(-6deg) scale(1)" },
      ], { duration: 2.4, easing: "ease-in-out" }),
      step(2.6, ".gt-badge", [{ opacity: 0, transform: "scale(.75)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(3.0, ".gt-when", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     22) have to — ممنوع مقابل لا ضرورة
     ---------------------------------------------------------------------- */
  "have-to": {
    title: { ar: "لا يجب أن تأتي مبكراً", en: "Don't have to come early" },
    sentence: "You don't have to come early.",
    translation: "لا يجب أن تأتي مبكراً (اختياري).",
    glosses: ["أنت", "لا", "يجب", "أن", "تأتي", "مبكراً"],
    duration: 7.8,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-htBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FEF2F2"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
        <filter id="${p}-htShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-htBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">HAVE TO?</text>

      <g class="ht-must" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="48" y="96" width="256" height="180" rx="20" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="2.4" filter="url(#${p}-htShadow)"/>
        <path d="M150 176a26 26 0 0 1 52 0" fill="none" stroke="#475569" stroke-width="7"/>
        <rect x="142" y="172" width="68" height="52" rx="10" fill="#475569"/>
        <circle cx="176" cy="194" r="6" fill="#F8FAFC"/><path d="M176 198v10" stroke="#F8FAFC" stroke-width="5" stroke-linecap="round"/>
        <text x="176" y="256" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="900" fill="#DC2626">mustn't</text>
      </g>
      <g class="ht-free" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="336" y="96" width="256" height="180" rx="20" fill="#FFFFFF" stroke="#6EE7B7" stroke-width="2.4" filter="url(#${p}-htShadow)"/>
        <path d="M430 150h52v74h-52z" fill="none" stroke="#059669" stroke-width="5"/>
        <path d="M482 150l26 12v62h-26" fill="none" stroke="#059669" stroke-width="5"/>
        <circle cx="472" cy="190" r="4.5" fill="#059669"/>
        <text x="464" y="256" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="900" fill="#059669">don't have to</text>
      </g>
      <g class="ht-labels" style="opacity:0">
        <text x="176" y="268" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#94A3B8">ممنوع</text>
        <text x="464" y="268" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#94A3B8">لا ضرورة</text>
      </g>
    `,
    steps: [
      step(0.3, ".ht-must", [{ opacity: 0, transform: "translateX(-16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.55, ".ht-free", [{ opacity: 0, transform: "translateX(16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.4, ".ht-labels", [{ opacity: 0 }, { opacity: 1 }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.9, ".ht-free", [{ transform: "scale(1)" }, { transform: "scale(1.04)" }, { transform: "scale(1)" }], { duration: 0.7, easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     23) المبني للمجهول: الأزمنة — ثلاث صيغ
     ---------------------------------------------------------------------- */
  "passive-tenses": {
    title: { ar: "سيُرسل التقرير غداً", en: "The report will be sent" },
    sentence: "The report will be sent tomorrow.",
    translation: "سيُرسل التقرير غداً.",
    glosses: ["الـ", "تقرير", "سوف", "يكون", "أُرسل", "غداً"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-ptBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F8FAFC"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-ptShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-ptBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">PASSIVE TENSES</text>

      <g class="pt-t1" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="44" y="110" width="172" height="120" rx="18" fill="#FFFFFF" stroke="#BFDBFE" stroke-width="2.2" filter="url(#${p}-ptShadow)"/>
        <text x="130" y="152" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#2563EB">is spoken</text>
        <text x="130" y="182" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#64748B">مضارع</text>
        <rect x="76" y="198" width="108" height="8" rx="4" fill="#BFDBFE"/>
      </g>
      <g class="pt-t2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="234" y="110" width="172" height="120" rx="18" fill="#FFFFFF" stroke="#FDE68A" stroke-width="2.2" filter="url(#${p}-ptShadow)"/>
        <text x="320" y="152" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#B45309">was written</text>
        <text x="320" y="182" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#64748B">ماضٍ</text>
        <rect x="266" y="198" width="108" height="8" rx="4" fill="#FDE68A"/>
      </g>
      <g class="pt-t3" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="424" y="110" width="172" height="120" rx="18" fill="#FFFFFF" stroke="#6EE7B7" stroke-width="2.4" filter="url(#${p}-ptShadow)"/>
        <text x="510" y="152" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#059669">will be sent</text>
        <text x="510" y="182" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#64748B">مستقبل</text>
        <rect x="456" y="198" width="108" height="8" rx="4" fill="#A7F3D0"/>
      </g>
      <g class="pt-agent" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="212" y="264" width="216" height="44" rx="22" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.2"/>
        <text x="320" y="293" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#92400E">by Sara</text>
      </g>
    `,
    steps: [
      step(0.35, ".pt-t1", [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.6, ".pt-t2", [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.85, ".pt-t3", [{ opacity: 0, transform: "translateY(16px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.7, ".pt-agent", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.3, ".pt-t3", [{ transform: "scale(1)" }, { transform: "scale(1.05)" }, { transform: "scale(1)" }], { duration: 0.7, easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     24) صيغة التفضيل العليا — أطول مبنى
     ---------------------------------------------------------------------- */
  superlatives: {
    title: { ar: "أطول مبنى في المدينة", en: "The tallest building" },
    sentence: "This is the tallest building in the city.",
    translation: "هذا أطول مبنى في المدينة.",
    glosses: ["هذا", "يكون", "الـ", "الأطول", "مبنى", "في", "الـ", "المدينة"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-spBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-spBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">SUPERLATIVES</text>
      <circle cx="560" cy="74" r="24" fill="#FCD34D" opacity=".8"/>

      <rect x="40" y="282" width="560" height="6" rx="3" fill="#CBD5E1"/>
      <g class="sp-b1" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <rect x="96" y="198" width="90" height="84" rx="8" fill="#93C5FD"/>
        <path d="M96 198h90" stroke="#2563EB" stroke-width="6"/>
      </g>
      <g class="sp-b2" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <rect x="240" y="158" width="100" height="124" rx="8" fill="#60A5FA"/>
        <path d="M240 158h100" stroke="#2563EB" stroke-width="6"/>
      </g>
      <g class="sp-b3" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <rect x="400" y="98" width="110" height="184" rx="8" fill="#2563EB"/>
        <path d="M400 98h110" stroke="#F59E0B" stroke-width="7"/>
      </g>
      <g class="sp-star" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <path d="M455 52l6 14 15 2-11 10 3 15-13-7-13 7 3-15-11-10 15-2z" fill="#F59E0B"/>
      </g>
      <g class="sp-badge" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="356" y="298" width="198" height="40" rx="20" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.2"/>
        <text x="455" y="324" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#92400E">the tallest</text>
      </g>
    `,
    steps: [
      step(0.3, ".sp-b1", [{ opacity: 0, transform: "scaleY(.2)" }, { opacity: 1, transform: "scaleY(1)" }], { duration: 0.7, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.55, ".sp-b2", [{ opacity: 0, transform: "scaleY(.2)" }, { opacity: 1, transform: "scaleY(1)" }], { duration: 0.7, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.8, ".sp-b3", [{ opacity: 0, transform: "scaleY(.2)" }, { opacity: 1, transform: "scaleY(1)" }], { duration: 0.8, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.7, ".sp-star", [{ opacity: 0, transform: "scale(.4) rotate(-20deg)" }, { opacity: 1, transform: "scale(1) rotate(0deg)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.1, ".sp-badge", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     25) الأداة الصفرية — موسيقى عموماً بلا أداة
     ---------------------------------------------------------------------- */
  "zero-article": {
    title: { ar: "أحب الموسيقى", en: "I like music" },
    sentence: "I like music.",
    translation: "أحب الموسيقى (عموماً).",
    glosses: ["أنا", "أحب", "الموسيقى"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-zaBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FDF2F8"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-zaShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-zaBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">ZERO ARTICLE</text>

      <g class="za-n1" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <ellipse cx="150" cy="188" rx="17" ry="12" fill="#2563EB" transform="rotate(-18 150 188)"/>
        <path d="M165 182V132M165 132l26 8v46" fill="none" stroke="#2563EB" stroke-width="6" stroke-linecap="round"/>
        <ellipse cx="196" cy="181" rx="15" ry="11" fill="#2563EB" transform="rotate(-18 196 181)"/>
      </g>
      <g class="za-n2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <ellipse cx="250" cy="228" rx="15" ry="11" fill="#F59E0B" transform="rotate(-18 250 228)"/>
        <path d="M263 222v-44l24 7" fill="none" stroke="#F59E0B" stroke-width="5.4" stroke-linecap="round"/>
      </g>
      <g class="za-badge" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="92" y="262" width="230" height="46" rx="23" fill="#FFFFFF" stroke="#94A3B8" stroke-width="2.2" filter="url(#${p}-zaShadow)"/>
        <text x="207" y="292" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#475569">no article</text>
        <path d="M104 282 L310 282" stroke="#EF4444" stroke-width="4" stroke-linecap="round" opacity=".65"/>
      </g>
      <g class="za-specific" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="392" y="140" width="204" height="120" rx="18" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4" filter="url(#${p}-zaShadow)"/>
        <ellipse cx="440" cy="196" rx="13" ry="9" fill="#60A5FA" transform="rotate(-18 440 196)"/>
        <path d="M452 191v-36l20 6" fill="none" stroke="#60A5FA" stroke-width="4.6" stroke-linecap="round"/>
        <text x="500" y="232" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#2563EB">the music</text>
        <text x="494" y="252" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="12" font-weight="700" fill="#64748B">محددة سمعناها</text>
      </g>
    `,
    steps: [
      step(0.35, ".za-n1", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.6, ".za-n2", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.15, ".za-badge", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.9, ".za-specific", [{ opacity: 0, transform: "translateX(16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     26) أسئلة منقولة — السؤال يصبح جملة
     ---------------------------------------------------------------------- */
  "reported-questions": {
    title: { ar: "سألت أين أعيش", en: "She asked where I lived" },
    sentence: "She asked where I lived.",
    translation: "سألت أين أعيش.",
    glosses: ["هي", "سألت", "أين", "أنا", "عشت"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-rqBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F5F3FF"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-rqShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-rqBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">REPORTED QUESTIONS</text>

      <g class="rq-q" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="48" y="120" width="220" height="84" rx="20" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="2.4" filter="url(#${p}-rqShadow)"/>
        <path d="M96 204l-4 22 30-22" fill="#FFFFFF"/>
        <text x="158" y="156" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="800" fill="#7C3AED" style="direction:ltr">Where do you live?</text>
        <text x="158" y="184" text-anchor="middle" font-size="24" font-weight="900" fill="#F59E0B">?</text>
      </g>
      <path class="rq-arrow" d="M272 162 C 300 138 340 138 368 162" fill="none" stroke="#7C3AED" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9" pathLength="1" stroke-dashoffset="0"/>
      <g class="rq-asked" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="272" y="196" width="96" height="36" rx="18" fill="#7C3AED"/>
        <text x="320" y="220" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#FFFFFF">asked</text>
      </g>
      <g class="rq-a" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="372" y="120" width="220" height="84" rx="20" fill="#FFFFFF" stroke="#34D399" stroke-width="2.4" filter="url(#${p}-rqShadow)"/>
        <path d="M420 204l-4 22 30-22" fill="#FFFFFF"/>
        <text x="482" y="156" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="800" fill="#059669" style="direction:ltr">where I lived.</text>
        <text x="482" y="184" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#64748B">statement order</text>
      </g>
    `,
    steps: [
      step(0.3, ".rq-q", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.0, ".rq-asked", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.5, ".rq-a", [{ opacity: 0, transform: "translateX(16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(2.3, ".rq-q", [{ opacity: 0.45 }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     27) الأمنيات — فقاعة حلم بنجمة
     ---------------------------------------------------------------------- */
  wishes: {
    title: { ar: "ليتني أعرف الإجابة", en: "I wish I knew the answer" },
    sentence: "I wish I knew the answer.",
    translation: "ليتني أعرف الإجابة.",
    glosses: ["أنا", "أتمنى", "أنا", "أعرف", "الـ", "الإجابة"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-wshBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#E0E7FF"/><stop offset="1" stop-color="#FDF2F8"/>
        </linearGradient>
        <filter id="${p}-wshShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".16"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-wshBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">WISHES</text>
      <g fill="#FFFFFF" opacity=".7"><ellipse cx="120" cy="84" rx="34" ry="13"/><ellipse cx="540" cy="70" rx="40" ry="15"/></g>

      <g class="wsh-real" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="48" y="150" width="216" height="96" rx="18" fill="#FFFFFF" opacity=".75" stroke="#CBD5E1" stroke-width="2.2"/>
        <text x="156" y="192" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="700" fill="#64748B">I don't know.</text>
        <text x="156" y="220" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#94A3B8">الواقع</text>
      </g>
      <g class="wsh-star" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <path d="M320 128l10 24 26 3-19 17 5 26-22-13-22 13 5-26-19-17 26-3z" fill="#F59E0B"/>
      </g>
      <g class="wsh-dream" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="360" y="138" width="232" height="108" rx="52" fill="#FFFFFF" stroke="#F59E0B" stroke-width="2.6" filter="url(#${p}-wshShadow)"/>
        <text x="476" y="182" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="800" fill="#92400E">I wish I knew</text>
        <text x="476" y="208" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="800" fill="#92400E">the answer.</text>
      </g>
    `,
    steps: [
      step(0.3, ".wsh-real", [{ opacity: 0, transform: "translateX(-16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.0, ".wsh-star", [{ opacity: 0, transform: "scale(.4) rotate(-20deg)" }, { opacity: 1, transform: "scale(1) rotate(0deg)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.7, ".wsh-dream", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.6, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.5, ".wsh-star", [{ transform: "scale(1)" }, { transform: "scale(1.18) rotate(8deg)" }], { duration: 0.7, iterations: 3, direction: "alternate", easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     28) أوامر منقولة — بطاقة الأمر تتحول إلى لوحة told me to
     ---------------------------------------------------------------------- */
  "reported-commands": {
    title: { ar: "قال لي أن أنتظر", en: "He told me to wait" },
    sentence: "He told me to wait.",
    translation: "قال لي أن أنتظر.",
    glosses: ["هو", "قال", "لي", "أن", "أنتظر"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-rcBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
        <filter id="${p}-rcShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-rcBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">REPORTED COMMANDS</text>

      <g class="rc-bubble" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="52" y="140" width="150" height="70" rx="20" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4" filter="url(#${p}-rcShadow)"/>
        <text x="127" y="183" text-anchor="middle" font-family="Inter,sans-serif" font-size="24" font-weight="900" fill="#2563EB">Wait!</text>
        <path d="M96 210l-6 20 26-20" fill="#FFFFFF"/>
      </g>
      <path class="rc-arrow" d="M208 175 C 260 150 300 150 346 172" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round" stroke-dasharray="1 9" pathLength="1" stroke-dashoffset="0"/>
      <g class="rc-board" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="352" y="118" width="240" height="124" rx="18" fill="#FFFFFF" stroke="#6EE7B7" stroke-width="2.4" filter="url(#${p}-rcShadow)"/>
      </g>
      <g class="rc-c1" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="366" y="136" width="62" height="40" rx="12" fill="#EFF6FF" stroke="#93C5FD" stroke-width="2"/>
        <text x="397" y="162" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#2563EB">told</text>
      </g>
      <g class="rc-c2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="436" y="136" width="52" height="40" rx="12" fill="#FEF3C7" stroke="#FCD34D" stroke-width="2"/>
        <text x="462" y="162" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#92400E">me</text>
      </g>
      <g class="rc-c3" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="496" y="136" width="44" height="40" rx="12" fill="#FDF2F8" stroke="#F9A8D4" stroke-width="2"/>
        <text x="518" y="162" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#9D174D">to</text>
      </g>
      <g class="rc-c4" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="416" y="190" width="104" height="40" rx="12" fill="#F0FDF4" stroke="#6EE7B7" stroke-width="2.2"/>
        <text x="468" y="216" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#15803D">wait</text>
      </g>
    `,
    steps: [
      step(0.3, ".rc-bubble", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.0, ".rc-board", [{ opacity: 0, transform: "translateX(16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.3, ".rc-c1", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.5, ".rc-c2", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.7, ".rc-c3", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.9, ".rc-c4", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     29) أسئلة ذيلية — بطاقة تلتصق بالجملة
     ---------------------------------------------------------------------- */
  "question-tags": {
    title: { ar: "تحب القهوة، أليس كذلك؟", en: "You like coffee, don't you?" },
    sentence: "You like coffee, don't you?",
    translation: "أنت تحب القهوة، أليس كذلك؟",
    glosses: ["أنت", "تحب", "قهوة", "أليس كذلك؟", "أنت"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-qtBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F5F3FF"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-qtShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-qtBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">QUESTION TAGS</text>

      <g class="qt-main" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="84" y="140" width="300" height="72" rx="18" fill="#FFFFFF" stroke="#A78BFA" stroke-width="2.4" filter="url(#${p}-qtShadow)"/>
        <text x="234" y="185" text-anchor="middle" font-family="Inter,sans-serif" font-size="23" font-weight="800" fill="#6D28D9">You like coffee.</text>
      </g>
      <path class="qt-link" d="M384 176 C 410 176 424 176 448 176" fill="none" stroke="#7C3AED" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9" pathLength="1" stroke-dashoffset="0"/>
      <g class="qt-tag" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="452" y="142" width="140" height="68" rx="34" fill="#7C3AED" filter="url(#${p}-qtShadow)"/>
        <text x="522" y="185" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="900" fill="#FFFFFF">don't you?</text>
      </g>
      <g class="qt-check" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <circle cx="234" cy="256" r="21" fill="#DCFCE7" stroke="#34D399" stroke-width="2.4"/>
        <path d="m224 256 7 7 13-14" fill="none" stroke="#059669" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    `,
    steps: [
      step(0.3, ".qt-main", [{ opacity: 0, transform: "translateX(-16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.1, ".qt-tag", [{ opacity: 0, transform: "translateX(30px) scale(.8)" }, { opacity: 1, transform: "translateX(0) scale(1)" }], { duration: 0.6, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.7, ".qt-check", [{ opacity: 0, transform: "scale(.5)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.4, ".qt-tag", [{ transform: "scale(1)" }, { transform: "scale(1.07)" }, { transform: "scale(1)" }], { duration: 0.7, easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     30) أنماط الأفعال — مفعول بشري مقابل حرف جر
     ---------------------------------------------------------------------- */
  "verb-patterns": {
    title: { ar: "طلبت مني أن أبقى", en: "Asked me to stay" },
    sentence: "She asked me to stay.",
    translation: "طلبت مني أن أبقى.",
    glosses: ["هي", "طلبت", "مني", "أن", "أبقى"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-vpBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F8FAFC"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
        <filter id="${p}-vpShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-vpBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">VERB PATTERNS</text>

      <g class="vp-a" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="48" y="96" width="256" height="168" rx="20" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4" filter="url(#${p}-vpShadow)"/>
        <text x="176" y="134" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#2563EB">verb + object + to</text>
        <text x="176" y="182" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="800" fill="#1E293B">asked me to stay</text>
        <text x="176" y="214" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#64748B">المفعول إجباري</text>
      </g>
      <g class="vp-b" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="336" y="96" width="256" height="168" rx="20" fill="#FFFFFF" stroke="#6EE7B7" stroke-width="2.4" filter="url(#${p}-vpShadow)"/>
        <text x="464" y="134" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#059669">preposition + -ing</text>
        <text x="464" y="182" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="800" fill="#1E293B">interested in learning</text>
        <text x="464" y="214" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#64748B">-ing بعد الجر دائماً</text>
      </g>
      <g class="vp-strip" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="196" y="286" width="248" height="38" rx="19" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.2"/>
        <text x="320" y="311" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#92400E">She asked me to stay.</text>
      </g>
    `,
    steps: [
      step(0.3, ".vp-a", [{ opacity: 0, transform: "translateX(-16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.55, ".vp-b", [{ opacity: 0, transform: "translateX(16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.4, ".vp-strip", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.55, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     31) ملكية — كتابان: هذا لي وذاك لك
     ---------------------------------------------------------------------- */
  possessives: {
    title: { ar: "هذا الكتاب لي", en: "This book is mine" },
    sentence: "This book is mine, that one is yours.",
    translation: "هذا الكتاب لي، وذاك لك.",
    glosses: ["هذا", "كتاب", "يكون", "لي", "ذاك", "واحد", "يكون", "لك"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-psBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#FDF2F8"/>
        </linearGradient>
        <filter id="${p}-psShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-psBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">POSSESSIVES</text>

      <path d="M120 258 H520" stroke="#CBD5E1" stroke-width="2.4" stroke-dasharray="3 9" stroke-linecap="round"/>
      <g class="ps-near" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <rect x="120" y="150" width="130" height="104" rx="10" fill="#2563EB" filter="url(#${p}-psShadow)"/>
        <rect x="136" y="168" width="98" height="10" rx="5" fill="#BFDBFE"/>
        <rect x="136" y="190" width="74" height="10" rx="5" fill="#BFDBFE" opacity=".75"/>
        <rect x="136" y="218" width="86" height="24" rx="12" fill="#FFFFFF"/>
        <text x="179" y="235" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#2563EB">mine</text>
      </g>
      <g class="ps-far" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <rect x="430" y="184" width="96" height="74" rx="9" fill="#F59E0B" filter="url(#${p}-psShadow)"/>
        <rect x="444" y="198" width="68" height="8" rx="4" fill="#FDE68A"/>
        <rect x="444" y="214" width="52" height="8" rx="4" fill="#FDE68A" opacity=".8"/>
        <rect x="440" y="234" width="76" height="22" rx="11" fill="#FFFFFF"/>
        <text x="478" y="249" text-anchor="middle" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#92400E">yours</text>
      </g>
      <text class="ps-near-label" x="185" y="288" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#2563EB" opacity="0">this book</text>
      <text class="ps-far-label" x="478" y="288" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#B45309" opacity="0">that one</text>
    `,
    steps: [
      step(0.35, ".ps-near", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.8, ".ps-far", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.4, ".ps-near-label", [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.45, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.6, ".ps-far-label", [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.45, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     32) حروف جر المكان — القطة تحت الطاولة
     ---------------------------------------------------------------------- */
  "prepositions-place": {
    title: { ar: "القطة تحت الطاولة", en: "The cat is under the table" },
    sentence: "The cat is under the table.",
    translation: "القطة تحت الطاولة.",
    glosses: ["الـ", "قطة", "تكون", "تحت", "الـ", "طاولة"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-ppBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
        <filter id="${p}-ppShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-ppBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">WHERE IS IT?</text>

      <rect x="48" y="272" width="544" height="6" rx="3" fill="#CBD5E1"/>
      <g class="pp-table" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <rect x="216" y="150" width="208" height="20" rx="8" fill="#92400E" filter="url(#${p}-ppShadow)"/>
        <rect x="232" y="170" width="16" height="102" rx="5" fill="#78350F"/>
        <rect x="392" y="170" width="16" height="102" rx="5" fill="#78350F"/>
      </g>
      <g class="pp-cat" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <ellipse cx="320" cy="252" rx="34" ry="20" fill="#F59E0B"/>
        <circle cx="352" cy="238" r="16" fill="#F59E0B"/>
        <path d="M340 226l4-12 8 9M358 222l9-9 2 13" fill="#F59E0B"/>
        <path d="M290 246c-16 2-24 10-26 22" fill="none" stroke="#F59E0B" stroke-width="7" stroke-linecap="round"/>
        <circle cx="347" cy="236" r="2.4" fill="#1E293B"/>
      </g>
      <g class="pp-chip" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="230" y="292" width="180" height="40" rx="20" fill="#2563EB"/>
        <text x="320" y="318" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#FFFFFF">under the table</text>
      </g>
      <g class="pp-side" style="opacity:0" font-family="Inter,sans-serif" font-size="13" font-weight="800" fill="#94A3B8">
        <text x="84" y="150">in the room</text>
        <text x="452" y="150">on the table</text>
        <text x="88" y="258">behind</text>
      </g>
    `,
    steps: [
      step(0.3, ".pp-table", [{ opacity: 0, transform: "translateY(-14px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.85, ".pp-cat", [{ opacity: 0, transform: "translateX(44px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.8, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.7, ".pp-chip", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(2.0, ".pp-side", [{ opacity: 0 }, { opacity: 1 }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     33) أفعال مركبة قابلة للفصل — الضمير في المنتصف
     ---------------------------------------------------------------------- */
  "separable-phrasal": {
    title: { ar: "أطفئه", en: "Turn it off" },
    sentence: "Please turn it off.",
    translation: "أطفئه من فضلك.",
    glosses: ["من فضلك", "أطفئ", "ـه", "إطفاء"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-spBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FDF2F8"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-spShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-spBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">SEPARABLE VERBS</text>

      <g class="sp-tv" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="392" y="104" width="196" height="120" rx="14" fill="#1E293B" filter="url(#${p}-spShadow)"/>
        <rect class="sp-screen" x="404" y="116" width="172" height="84" rx="8" fill="#38BDF8"/>
        <rect class="sp-dark" x="404" y="116" width="172" height="84" rx="8" fill="#0F172A" opacity="0"/>
        <path d="M490 224v16M458 246h64" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g class="sp-c1" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="84" y="270" width="110" height="46" rx="14" fill="#2563EB"/>
        <text x="139" y="300" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">turn</text>
      </g>
      <g class="sp-c2" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="206" y="270" width="80" height="46" rx="14" fill="#DCFCE7" stroke="#34D399" stroke-width="2.4"/>
        <text x="246" y="300" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="900" fill="#059669">it</text>
      </g>
      <g class="sp-c3" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="298" y="270" width="90" height="46" rx="14" fill="#F59E0B"/>
        <text x="343" y="300" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="900" fill="#FFFFFF">off</text>
      </g>
      <text class="sp-hint" x="490" y="262" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="14" font-weight="700" fill="#64748B" opacity="0">الضمير هنا</text>
    `,
    steps: [
      step(0.3, ".sp-tv", [{ opacity: 0, transform: "translateX(16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.8, ".sp-c1", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.05, ".sp-c2", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.3, ".sp-c3", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.9, ".sp-dark", [{ opacity: 0 }, { opacity: 0.92 }], { duration: 0.6, easing: "ease-in-out" }),
      step(2.0, ".sp-hint", [{ opacity: 0 }, { opacity: 1 }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     34) ظروف التكرار — أشرطة التردد الأربعة
     ---------------------------------------------------------------------- */
  frequency: {
    title: { ar: "أشرب الشاي دائماً", en: "I always drink tea" },
    sentence: "I always drink tea in the morning.",
    translation: "أشرب الشاي دائماً في الصباح.",
    glosses: ["أنا", "دائماً", "أشرب", "شاي", "في", "الـ", "الصباح"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-fqBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-fqBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">HOW OFTEN?</text>

      <g class="fq-r1" style="opacity:0;transform-box:fill-box;transform-origin:0% 50%">
        <text x="64" y="112" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#1D4ED8" style="direction:ltr">always</text>
        <rect x="170" y="94" width="360" height="22" rx="11" fill="#2563EB"/>
      </g>
      <g class="fq-r2" style="opacity:0;transform-box:fill-box;transform-origin:0% 50%">
        <text x="64" y="158" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#15803D" style="direction:ltr">usually</text>
        <rect x="170" y="140" width="270" height="22" rx="11" fill="#10B981"/>
      </g>
      <g class="fq-r3" style="opacity:0;transform-box:fill-box;transform-origin:0% 50%">
        <text x="64" y="204" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#B45309" style="direction:ltr">sometimes</text>
        <rect x="170" y="186" width="170" height="22" rx="11" fill="#F59E0B"/>
      </g>
      <g class="fq-r4" style="opacity:0;transform-box:fill-box;transform-origin:0% 50%">
        <text x="64" y="250" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#64748B" style="direction:ltr">never</text>
        <rect x="170" y="232" width="14" height="22" rx="7" fill="#94A3B8"/>
      </g>
      <text class="fq-note" x="320" y="306" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="14" font-weight="700" fill="#64748B" opacity="0">الظرف قبل الفعل الأساسي</text>
    `,
    steps: [
      step(0.35, ".fq-r1", [{ opacity: 0, transform: "scaleX(.15)" }, { opacity: 1, transform: "scaleX(1)" }], { duration: 0.7, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.6, ".fq-r2", [{ opacity: 0, transform: "scaleX(.15)" }, { opacity: 1, transform: "scaleX(1)" }], { duration: 0.7, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.85, ".fq-r3", [{ opacity: 0, transform: "scaleX(.15)" }, { opacity: 1, transform: "scaleX(1)" }], { duration: 0.7, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.1, ".fq-r4", [{ opacity: 0, transform: "scaleX(.4)" }, { opacity: 1, transform: "scaleX(1)" }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.8, ".fq-note", [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     35) خبرات — أختام جواز السفر
     ---------------------------------------------------------------------- */
  experiences: {
    title: { ar: "هل جرّبت السوشي؟", en: "Have you ever tried sushi?" },
    sentence: "Have you ever tried sushi?",
    translation: "هل جرّبت السوشي من قبل؟",
    glosses: ["هل", "أنت", "من قبل", "جرّبت", "سوشي"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-exBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F5F3FF"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-exShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-exBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">EVER?</text>

      <g class="ex-pass" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="120" y="96" width="400" height="180" rx="18" fill="#FFFFFF" stroke="#C4B5FD" stroke-width="2.4" filter="url(#${p}-exShadow)"/>
        <text x="320" y="140" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#6D28D9">Have you ever tried sushi?</text>
        <circle cx="200" cy="200" r="26" fill="none" stroke="#A78BFA" stroke-width="2.4" stroke-dasharray="5 5"/>
        <circle cx="320" cy="200" r="26" fill="none" stroke="#A78BFA" stroke-width="2.4" stroke-dasharray="5 5"/>
        <circle cx="440" cy="200" r="26" fill="none" stroke="#A78BFA" stroke-width="2.4" stroke-dasharray="5 5"/>
      </g>
      <g class="ex-stamp1" style="opacity:0;transform-box:view-box;transform-origin:200px 200px">
        <circle cx="200" cy="200" r="27" fill="none" stroke="#DC2626" stroke-width="3"/>
        <text x="200" y="207" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#DC2626">NEVER</text>
      </g>
      <g class="ex-stamp2" style="opacity:0;transform-box:view-box;transform-origin:440px 200px">
        <circle cx="440" cy="200" r="27" fill="none" stroke="#059669" stroke-width="3"/>
        <text x="440" y="207" text-anchor="middle" font-family="Inter,sans-serif" font-size="13" font-weight="900" fill="#059669">ALREADY</text>
      </g>
    `,
    steps: [
      step(0.3, ".ex-pass", [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.0, ".ex-stamp1", [{ opacity: 0, transform: "scale(1.5) rotate(-10deg)" }, { opacity: 1, transform: "scale(1) rotate(-8deg)" }], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.7, ".ex-stamp2", [{ opacity: 0, transform: "scale(1.5) rotate(10deg)" }, { opacity: 1, transform: "scale(1) rotate(8deg)" }], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     36) المستقبل المستمر — لحظة التاسعة على الخط الزمني
     ---------------------------------------------------------------------- */
  "future-continuous": {
    title: { ar: "سأكون أعمل في التاسعة غداً", en: "I will be working at nine" },
    sentence: "At nine tomorrow, I will be working.",
    translation: "في التاسعة غداً، سأكون أعمل.",
    glosses: ["في", "التاسعة", "غداً", "أنا", "سوف", "أكون", "أعمل"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-fcBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F0FDF4"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-fcBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">TOMORROW AT NINE</text>

      <rect x="60" y="216" width="520" height="12" rx="6" fill="#E2E8F0"/>
      <rect class="fc-fill" x="60" y="216" width="520" height="12" rx="6" fill="#10B981" style="transform-box:fill-box;transform-origin:0% 50%;transform:scaleX(0)"/>
      <circle class="fc-dot" cx="320" cy="222" r="13" fill="#F59E0B" stroke="#FFFFFF" stroke-width="4" opacity="0"/>
      <text class="fc-nine" x="320" y="202" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#92400E" opacity="0">9:00</text>

      <g class="fc-worker" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <circle cx="320" cy="120" r="20" fill="#FCD9B6"/>
        <rect x="300" y="140" width="40" height="46" rx="12" fill="#059669"/>
        <path d="m336 156 20 10" stroke="#FCD9B6" stroke-width="8" stroke-linecap="round" fill="none"/>
      </g>
      <g class="fc-badge" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="200" y="262" width="240" height="42" rx="21" fill="#DCFCE7" stroke="#34D399" stroke-width="2.2"/>
        <text x="320" y="290" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#15803D">will be working</text>
      </g>
    `,
    steps: [
      step(0.3, ".fc-worker", [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.5, ".fc-fill", [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 2.2, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.6, ".fc-dot", [{ opacity: 0, transform: "scale(.4)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.7, ".fc-nine", [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.45, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(2.2, ".fc-badge", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     37) الماضي الناقص — ختم الندم
     ---------------------------------------------------------------------- */
  "modal-perfect": {
    title: { ar: "كان يجب أن تذاكر", en: "Should have studied" },
    sentence: "You should have studied harder.",
    translation: "كان يجب أن تذاكر بجدية أكبر.",
    glosses: ["أنت", "كان يجب", "أن", "ذاكرت", "بجدية أكبر"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-mpBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FEF2F2"/><stop offset="1" stop-color="#FFFBEB"/>
        </linearGradient>
        <filter id="${p}-mpShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".16"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-mpBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">SHOULD HAVE</text>

      <g class="mp-cal" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="150" y="104" width="340" height="150" rx="18" fill="#FFFFFF" stroke="#FECACA" stroke-width="2.4" filter="url(#${p}-mpShadow)"/>
        <path d="M150 130c0-10 8-18 18-18h304c10 0 18 8 18 18v28H150z" fill="#FEE2E2"/>
        <text x="320" y="142" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#991B1B" letter-spacing="2">YESTERDAY</text>
        <path class="mp-cross1" d="M196 176 L444 240" stroke="#DC2626" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
        <path class="mp-cross2" d="M444 176 L196 240" stroke="#DC2626" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      </g>
      <g class="mp-stamp" style="opacity:0;transform-box:view-box;transform-origin:320px 208px">
        <rect x="226" y="182" width="188" height="52" rx="12" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.6" transform="rotate(-6 320 208)"/>
        <text x="320" y="216" text-anchor="middle" font-family="Inter,sans-serif" font-size="19" font-weight="900" fill="#92400E" transform="rotate(-6 320 208)">should have</text>
      </g>
    `,
    steps: [
      step(0.3, ".mp-cal", [{ opacity: 0, transform: "translateY(14px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.1, ".mp-cross1", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 0.5, easing: "ease-out" }),
      step(1.35, ".mp-cross2", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 0.5, easing: "ease-out" }),
      step(1.9, ".mp-stamp", [{ opacity: 0, transform: "scale(1.5) rotate(-14deg)" }, { opacity: 1, transform: "scale(1) rotate(-6deg)" }], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     38) الشرط الثالث — مساران: واقع متوقف وحلم مستمر
     ---------------------------------------------------------------------- */
  "third-conditional": {
    title: { ar: "لو ذاكرت لنجحت", en: "If I had studied, I would have passed" },
    sentence: "If I had studied, I would have passed.",
    translation: "لو ذاكرت لنجحت.",
    glosses: ["لو", "أنا", "ذاكرت", "مسبقاً", "لنجحت", "أنا", "كنتُ", "نجحتُ"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-tcBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F5F3FF"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-tcBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">IF ONLY... (PAST)</text>

      <path class="tc-past" d="M70 150 H300" fill="none" stroke="#94A3B8" stroke-width="4" stroke-linecap="round" stroke-dasharray="2 10"/>
      <circle cx="70" cy="150" r="10" fill="#94A3B8"/>
      <path class="tc-xmark" d="M292 134l28 32M320 134l-28 32" stroke="#DC2626" stroke-width="6" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path class="tc-dream" d="M70 230 C 200 190 320 258 470 206 C 520 190 552 204 570 196" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <circle cx="570" cy="196" r="11" fill="#F59E0B"/>
      <g class="tc-badge" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="196" y="268" width="248" height="44" rx="22" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.4"/>
        <text x="320" y="297" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#92400E">would have passed</text>
      </g>
      <text class="tc-past-label" x="70" y="132" font-family="Inter,sans-serif" font-size="14" font-weight="800" fill="#64748B" opacity="0" style="direction:ltr">didn't happen</text>
    `,
    steps: [
      step(0.4, ".tc-past", [{ opacity: 0 }, { opacity: 1 }], { duration: 0.6, easing: "ease-out" }),
      step(1.1, ".tc-xmark", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 0.5, easing: "ease-out" }),
      step(1.3, ".tc-past-label", [{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.45, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.7, ".tc-dream", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1.4, easing: "ease-in-out" }),
      step(2.8, ".tc-badge", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     39) المبني للمجهول بمفعولين — هدية تنتقل
     ---------------------------------------------------------------------- */
  "passive-gift": {
    title: { ar: "أُعطيت هدية", en: "I was given a gift" },
    sentence: "I was given a gift.",
    translation: "أُعطيت هدية.",
    glosses: ["أنا", "أُعطيت", "(مبني للمجهول)", "الـ", "هدية"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-pgBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FDF2F8"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-pgShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".16"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-pgBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">TWO OBJECTS</text>

      <g class="pg-sara" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <circle cx="120" cy="150" r="20" fill="#FCD9B6"/>
        <path d="M100 148c0-16 9-24 21-24 10 0 17 7 17 17 0 4-1 7-3 9-3-11-9-15-18-12-6 2-9 7-10 10z" fill="#1F2937"/>
        <rect x="99" y="170" width="42" height="48" rx="12" fill="#DB2777"/>
        <text x="120" y="244" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#9D174D">Sara</text>
      </g>
      <g class="pg-gift" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="288" y="168" width="64" height="52" rx="8" fill="#F59E0B" filter="url(#${p}-pgShadow)"/>
        <path d="M288 186h64" stroke="#92400E" stroke-width="4"/>
        <path d="M320 168c-14-16-34-8-30 4 3 9 18 8 30-4zm0 0c14-16 34-8 30 4-3 9-18 8-30-4z" fill="#EF4444"/>
      </g>
      <g class="pg-me" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <circle cx="520" cy="150" r="20" fill="#FCD9B6"/>
        <path d="M500 148c0-16 9-24 21-24 10 0 17 7 17 17 0 4-1 7-3 9-3-11-9-15-18-12-6 2-9 7-10 10z" fill="#1F2937"/>
        <rect x="499" y="170" width="42" height="48" rx="12" fill="#2563EB"/>
        <text x="520" y="244" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#1D4ED8">I</text>
      </g>
      <path class="pg-arrow1" d="M148 176 C 200 150 240 158 282 182" fill="none" stroke="#DB2777" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <path class="pg-arrow2" d="M356 192 C 410 218 450 210 490 188" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>
      <g class="pg-badge" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="216" y="262" width="208" height="42" rx="21" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.2"/>
        <text x="320" y="290" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#92400E">was given</text>
      </g>
    `,
    steps: [
      step(0.3, ".pg-sara", [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.55, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.7, ".pg-gift", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.1, ".pg-me", [{ opacity: 0, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.55, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.3, ".pg-arrow1", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 0.6, easing: "ease-in-out" }),
      step(1.7, ".pg-arrow2", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 0.6, easing: "ease-in-out" }),
      step(2.4, ".pg-badge", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     40) أسئلة غير مباشرة — فقاعة السؤال تصبح جملة
     ---------------------------------------------------------------------- */
  "indirect-questions": {
    title: { ar: "هل يمكنك إخباري أين المحطة؟", en: "Could you tell me where...?" },
    sentence: "Could you tell me where the station is?",
    translation: "هل يمكنك إخباري أين المحطة؟",
    glosses: ["هل يمكنك", "أنت", "إخباري", "لي", "أين", "الـ", "المحطة", "تكون"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-iqBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F5F3FF"/>
        </linearGradient>
        <filter id="${p}-iqShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".16"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-iqBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">POLITE QUESTIONS</text>

      <g class="iq-ask" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="48" y="124" width="230" height="96" rx="20" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4" filter="url(#${p}-iqShadow)"/>
        <text x="163" y="164" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="800" fill="#64748B">Where is</text>
        <text x="163" y="192" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="800" fill="#64748B">the station?</text>
      </g>
      <path class="iq-arrow" d="M282 172 C 306 156 330 156 354 172" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round" stroke-dasharray="2 9" pathLength="1" stroke-dashoffset="0"/>
      <g class="iq-soft" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="360" y="110" width="232" height="124" rx="20" fill="#FFFFFF" stroke="#34D399" stroke-width="2.4" filter="url(#${p}-iqShadow)"/>
        <text x="476" y="150" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="800" fill="#059669">Could you tell me</text>
        <text x="476" y="184" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="800" fill="#059669">where the station is.</text>
        <path d="M420 208l10 10 20-22" fill="none" stroke="#059669" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
      </g>
    `,
    steps: [
      step(0.3, ".iq-ask", [{ opacity: 0, transform: "scale(.9)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.55, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.2, ".iq-soft", [{ opacity: 0, transform: "translateX(20px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.65, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(2.1, ".iq-ask", [{ opacity: 0.45 }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     41) like وwould like — بطاقتا تفضيل
     ---------------------------------------------------------------------- */
  "like-forms": {
    title: { ar: "أود أن أسبح", en: "I would like to swim" },
    sentence: "I would like to swim.",
    translation: "أود أن أسبح.",
    glosses: ["أنا", "أودّ", "(would like)", "أن", "أسبح"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-lfBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
        <filter id="${p}-lfShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-lfBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">LIKE + TO / -ING</text>

      <g class="lf-like" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="56" y="104" width="250" height="150" rx="20" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4" filter="url(#${p}-lfShadow)"/>
        <text x="181" y="148" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="900" fill="#2563EB">like swimming</text>
        <text x="181" y="182" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="800" fill="#64748B">like to swim</text>
        <text x="181" y="222" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#64748B">الصيغتان مقبولتان</text>
      </g>
      <g class="lf-would" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="334" y="104" width="250" height="150" rx="20" fill="#FFFFFF" stroke="#FCD34D" stroke-width="2.4" filter="url(#${p}-lfShadow)"/>
        <text x="459" y="148" text-anchor="middle" font-family="Inter,sans-serif" font-size="18" font-weight="900" fill="#B45309">would like to swim</text>
        <path d="M396 186l14 14M410 186l-14 14" stroke="#DC2626" stroke-width="5" stroke-linecap="round"/>
        <text x="459" y="222" text-anchor="middle" font-family="Cairo,Inter,sans-serif" font-size="13" font-weight="700" fill="#64748B">مع to فقط</text>
      </g>
    `,
    steps: [
      step(0.3, ".lf-like", [{ opacity: 0, transform: "translateX(-16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.55, ".lf-would", [{ opacity: 0, transform: "translateX(16px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.5, ".lf-would", [{ transform: "scale(1)" }, { transform: "scale(1.04)" }, { transform: "scale(1)" }], { duration: 0.7, easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     42) مؤسسات — بلا أداة مع الغرض
     ---------------------------------------------------------------------- */
  institutions: {
    title: { ar: "يذهبون إلى المدرسة كل يوم", en: "Children go to school" },
    sentence: "Children go to school every day.",
    translation: "يذهب الأطفال إلى المدرسة كل يوم.",
    glosses: ["الأطفال", "يذهبون", "إلى", "المدرسة", "كل", "يوم"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-inBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#FFFBEB"/>
        </linearGradient>
        <filter id="${p}-inShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".16"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-inBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">SCHOOL / WORK / HOSPITAL</text>

      <g class="in-building" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <path d="M170 150 L320 92 L470 150 Z" fill="#F59E0B"/>
        <rect x="190" y="150" width="260" height="110" rx="10" fill="#FFFFFF" stroke="#FCD34D" stroke-width="2.4" filter="url(#${p}-inShadow)"/>
        <rect x="298" y="196" width="44" height="64" rx="6" fill="#92400E"/>
        <rect x="216" y="176" width="44" height="34" rx="6" fill="#BFDBFE"/>
        <rect x="380" y="176" width="44" height="34" rx="6" fill="#BFDBFE"/>
        <circle cx="320" cy="140" r="13" fill="#FFFBEB" stroke="#F59E0B" stroke-width="3"/>
      </g>
      <g class="in-badge" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="196" y="278" width="248" height="42" rx="21" fill="#2563EB"/>
        <text x="320" y="306" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#FFFFFF">go to school</text>
      </g>
      <g class="in-cross" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <circle cx="492" cy="128" r="21" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.4"/>
        <path d="m482 118 20 20M502 118l-20 20" stroke="#DC2626" stroke-width="4.4" stroke-linecap="round" fill="none"/>
      </g>
    `,
    steps: [
      step(0.3, ".in-building", [{ opacity: 0, transform: "translateY(18px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.65, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.1, ".in-badge", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.6, ".in-cross", [{ opacity: 0, transform: "scale(.5)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.45, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     43) ضمائر مفعولية — فقاعات ضمير
     ---------------------------------------------------------------------- */
  "object-pronouns": {
    title: { ar: "رأيتها أمس", en: "I saw her yesterday" },
    sentence: "I saw her yesterday.",
    translation: "رأيتها أمس.",
    glosses: ["أنا", "رأيت", "ها", "أمس"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-opBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#FDF2F8"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
        <filter id="${p}-opShadow" x="-30%" y="-30%" width="160%" height="180%">
          <feDropShadow dx="0" dy="10" stdDeviation="10" flood-color="#0F172A" flood-opacity=".14"/>
        </filter>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-opBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">OBJECT PRONOUNS</text>

      <g class="op-i" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="84" y="150" width="120" height="56" rx="28" fill="#2563EB"/>
        <text x="144" y="186" text-anchor="middle" font-family="Inter,sans-serif" font-size="22" font-weight="900" fill="#FFFFFF">I</text>
      </g>
      <g class="op-saw" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="220" y="150" width="140" height="56" rx="28" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.4"/>
        <text x="290" y="186" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="800" fill="#1D4ED8">saw</text>
      </g>
      <g class="op-her" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="376" y="150" width="120" height="56" rx="28" fill="#DB2777"/>
        <text x="436" y="186" text-anchor="middle" font-family="Inter,sans-serif" font-size="20" font-weight="900" fill="#FFFFFF">her</text>
      </g>
      <path class="op-plus" d="M212 178h4M368 178h4" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
      <g class="op-note" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="196" y="246" width="248" height="40" rx="20" fill="#FDF2F8" stroke="#F9A8D4" stroke-width="2.2"/>
        <text x="320" y="272" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="800" fill="#9D174D">saw + her = object</text>
      </g>
    `,
    steps: [
      step(0.3, ".op-i", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.55, ".op-saw", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(0.8, ".op-her", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.5, ".op-note", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.5, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(2.2, ".op-her", [{ transform: "scale(1)" }, { transform: "scale(1.1)" }, { transform: "scale(1)" }], { duration: 0.6, easing: "ease-in-out" }),
    ],
  },

  /* ----------------------------------------------------------------------
     44) المساواة — ميزان مستوٍ
     ---------------------------------------------------------------------- */
  "as-as": {
    title: { ar: "طويل مثلك تماماً", en: "As tall as you" },
    sentence: "He is as tall as you.",
    translation: "هو طويل مثلك تماماً.",
    glosses: ["هو", "يكون", "مثل", "طويل", "مثل", "أنت"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-aaBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#F0FDF4"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-aaBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">AS ... AS</text>

      <rect x="80" y="282" width="480" height="6" rx="3" fill="#CBD5E1"/>
      <g class="aa-beam" style="opacity:0;transform-box:view-box;transform-origin:320px 150px">
        <path d="M120 150 H520" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
        <circle cx="320" cy="150" r="11" fill="#475569"/>
        <path d="M320 150v104" stroke="#475569" stroke-width="6" stroke-linecap="round"/>
      </g>
      <g class="aa-l" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <circle cx="170" cy="178" r="17" fill="#FCD9B6"/>
        <rect x="152" y="195" width="36" height="62" rx="11" fill="#2563EB"/>
      </g>
      <g class="aa-r" style="opacity:0;transform-box:fill-box;transform-origin:50% 100%">
        <circle cx="470" cy="178" r="17" fill="#FCD9B6"/>
        <rect x="452" y="195" width="36" height="62" rx="11" fill="#059669"/>
      </g>
      <g class="aa-eq" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="256" y="104" width="128" height="40" rx="20" fill="#FEF3C7" stroke="#F59E0B" stroke-width="2.4"/>
        <text x="320" y="131" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#92400E">as tall as</text>
      </g>
    `,
    steps: [
      step(0.3, ".aa-l", [{ opacity: 0, transform: "scaleY(.4)" }, { opacity: 1, transform: "scaleY(1)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.55, ".aa-r", [{ opacity: 0, transform: "scaleY(.4)" }, { opacity: 1, transform: "scaleY(1)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.1, ".aa-beam", [{ opacity: 0, transform: "rotate(0deg)" }, { opacity: 1, transform: "rotate(2.5deg)" }, { opacity: 1, transform: "rotate(0deg)" }], { duration: 1.0, easing: "ease-in-out" }),
      step(1.8, ".aa-eq", [{ opacity: 0, transform: "scale(.8)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     45) حروف ربط الزمان — حدث داخل حدث
     ---------------------------------------------------------------------- */
  "time-conjunctions": {
    title: { ar: "بينما كنت أطبخ رنّ الهاتف", en: "While I was cooking, the phone rang" },
    sentence: "While I was cooking, the phone rang.",
    translation: "بينما كنت أطبخ، رنّ الهاتف.",
    glosses: ["بينما", "أنا", "كنت", "أطبخ", "الـ", "الهاتف", "رنّ"],
    duration: 8.0,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-tcBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#EFF6FF"/><stop offset="1" stop-color="#FDF2F8"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-tcBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">WHEN / WHILE</text>

      <text x="88" y="128" font-family="Inter,sans-serif" font-size="14" font-weight="800" fill="#64748B" style="direction:ltr">cooking...</text>
      <rect class="tc-long" x="88" y="142" width="464" height="34" rx="17" fill="#BFDBFE" style="transform-box:fill-box;transform-origin:0% 50%;transform:scaleX(0)"/>
      <rect class="tc-short" x="296" y="134" width="92" height="50" rx="14" fill="#EF4444" opacity="0"/>
      <text class="tc-short-t" x="342" y="166" text-anchor="middle" font-family="Inter,sans-serif" font-size="15" font-weight="900" fill="#FFFFFF" opacity="0">rang!</text>
      <path class="tc-ring" d="M342 140 a34 34 0 0 1 34 34" fill="none" stroke="#F59E0B" stroke-width="4" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>

      <g class="tc-chips" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="150" y="232" width="110" height="40" rx="20" fill="#FFFFFF" stroke="#93C5FD" stroke-width="2.2"/>
        <text x="205" y="258" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#2563EB">while</text>
        <rect x="272" y="232" width="96" height="40" rx="20" fill="#FFFFFF" stroke="#FCA5A5" stroke-width="2.2"/>
        <text x="320" y="258" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#DC2626">when</text>
        <rect x="380" y="232" width="110" height="40" rx="20" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2.2"/>
        <text x="435" y="258" text-anchor="middle" font-family="Inter,sans-serif" font-size="16" font-weight="900" fill="#64748B">until</text>
      </g>
    `,
    steps: [
      step(0.3, ".tc-long", [{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: 1.8, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(1.4, ".tc-short", [{ opacity: 0, transform: "scale(.7)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.4, easing: "cubic-bezier(.34,1.56,.64,1)" }),
      step(1.5, ".tc-short-t", [{ opacity: 0 }, { opacity: 1 }], { duration: 0.35, easing: "ease-out" }),
      step(1.55, ".tc-ring", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 0.5, easing: "ease-out" }),
      step(2.2, ".tc-chips", [{ opacity: 0, transform: "translateY(10px)" }, { opacity: 1, transform: "translateY(0)" }], { duration: 0.55, easing: "cubic-bezier(.22,1,.36,1)" }),
    ],
  },

  /* ----------------------------------------------------------------------
     46) أفعال مركبة للحركة — مسار يخرج ويعود
     ---------------------------------------------------------------------- */
  "movement-phrasals": {
    title: { ar: "عُد قريباً", en: "Please come back soon" },
    sentence: "Please come back soon.",
    translation: "عُد قريباً من فضلك.",
    glosses: ["من فضلك", "عُد", "إلى هنا", "قريباً"],
    duration: 7.6,
    captionAt: 1.4,
    render: (p) => `
      <defs>
        <linearGradient id="${p}-mvBg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stop-color="#F0FDF4"/><stop offset="1" stop-color="#EFF6FF"/>
        </linearGradient>
      </defs>
      <rect width="640" height="360" rx="24" fill="url(#${p}-mvBg)"/>
      <text x="56" y="54" font-family="Inter,sans-serif" font-size="12" font-weight="900" fill="#64748b" letter-spacing="3" style="direction:ltr">COME BACK</text>

      <g class="mv-door" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="84" y="128" width="86" height="124" rx="10" fill="#92400E"/>
        <rect x="98" y="142" width="58" height="96" rx="8" fill="#B45309"/>
        <circle cx="146" cy="196" r="5" fill="#FDE68A"/>
      </g>
      <path class="mv-path" d="M170 190 C 260 120 380 120 430 176 C 460 210 420 246 340 242 C 280 240 240 224 214 204" fill="none" stroke="#2563EB" stroke-width="3.4" stroke-linecap="round" stroke-dasharray="2 11" pathLength="1" stroke-dashoffset="1"/>
      <circle class="mv-dot" cx="214" cy="204" r="10" fill="#F59E0B" stroke="#FFFFFF" stroke-width="3" opacity="0"/>
      <g class="mv-badge" style="opacity:0;transform-box:fill-box;transform-origin:50% 50%">
        <rect x="212" y="272" width="216" height="44" rx="22" fill="#2563EB"/>
        <text x="320" y="301" text-anchor="middle" font-family="Inter,sans-serif" font-size="17" font-weight="900" fill="#FFFFFF">come back soon</text>
      </g>
    `,
    steps: [
      step(0.3, ".mv-door", [{ opacity: 0, transform: "translateX(-14px)" }, { opacity: 1, transform: "translateX(0)" }], { duration: 0.6, easing: "cubic-bezier(.22,1,.36,1)" }),
      step(0.8, ".mv-path", [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 1.6, easing: "ease-in-out" }),
      step(2.0, ".mv-dot", [{ opacity: 0, transform: "translate(0,0)" }, { opacity: 1, transform: "translate(0,0)", offset: 0.15 }, { opacity: 1, transform: "translate(190px,-52px)", offset: 0.55 }, { opacity: 1, transform: "translate(6px,0px)" }], { duration: 1.6, easing: "ease-in-out" }),
      step(2.8, ".mv-badge", [{ opacity: 0, transform: "scale(.85)" }, { opacity: 1, transform: "scale(1)" }], { duration: 0.5, easing: "cubic-bezier(.34,1.56,.64,1)" }),
    ],
  },

  /* 58) أفعال يومية */
  "daily-phrasals": cardsScene({
    cls: "dp", eyebrow: "DAILY PHRASALS", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "ارتدِ معطفك", titleEn: "Put on your coat",
    sentence: "Put on your coat, please.", translation: "ارتدِ معطفك من فضلك.",
    glosses: ["ارتدِ", "على", "ـك", "المعطف", "من فضلك"],
    strip: "Put on your coat, please.",
    cards: [
      { word: "put on", sub: "يرتدي", color: "#2563EB" },
      { word: "take off", sub: "يخلع", color: "#F59E0B" },
      { word: "turn on", sub: "يشغّل", color: "#059669" },
      { word: "turn off", sub: "يطفئ", color: "#DC2626" },
    ],
  }),

  /* 59) أدوات الجغرافيا */
  "geo-articles": cardsScene({
    cls: "ga", eyebrow: "GEOGRAPHY", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "النيل أطول نهر", titleEn: "The Nile is the longest river",
    sentence: "The Nile is the longest river.", translation: "النيل أطول نهر.",
    glosses: ["الـ", "النيل", "يكون", "الـ", "الأطول", "نهر"],
    strip: "The Nile is the longest river.",
    cards: [
      { word: "the Nile", sub: "نهر", color: "#2563EB" },
      { word: "Mount Everest", sub: "قمة مفردة", color: "#059669" },
      { word: "the UK", sub: "دولة مركبة", color: "#B45309" },
      { word: "the Sahara", sub: "صحراء", color: "#DC2626" },
    ],
  }),

  /* 60) القطع الجزئية */
  partitives: twoPanelScene({
    cls: "pt", eyebrow: "A PIECE OF...", bg: ["#FDF2F8", "#EFF6FF"], badge: "of",
    titleAr: "قطعة نصيحة", titleEn: "A piece of advice",
    sentence: "I need a piece of advice.", translation: "أحتاج نصيحة.",
    glosses: ["أنا", "أحتاج", "(أداة)", "قطعة", "من", "نصيحة"],
    left: { title: "piece of", color: "#2563EB", rows: ["a piece of advice", "a piece of paper"] },
    right: { title: "glass / loaf", color: "#059669", rows: ["a glass of water", "a loaf of bread"] },
  }),

  /* 61) إشارة: هذا وذاك */
  demonstratives: cardsScene({
    cls: "dm", eyebrow: "THIS / THAT", bg: ["#EFF6FF", "#FDF2F8"],
    titleAr: "هذا الكتاب لي", titleEn: "This book is mine",
    sentence: "This book is mine, that one is yours.", translation: "هذا الكتاب لي، وذاك لك.",
    glosses: ["هذا", "كتاب", "يكون", "لي", "ذاك", "واحد", "يكون", "لك"],
    strip: "This book is mine, that one is yours.",
    cards: [
      { word: "this", sub: "قريب مفرد", color: "#2563EB" },
      { word: "that", sub: "بعيد مفرد", color: "#F59E0B" },
      { word: "these", sub: "قريب جمع", color: "#059669" },
      { word: "those", sub: "بعيد جمع", color: "#DB2777" },
    ],
  }),

  /* 62) ضمائر غير محددة */
  "indefinite-pronouns": cardsScene({
    cls: "ip", eyebrow: "INDEFINITE PRONOUNS", bg: ["#F5F3FF", "#EFF6FF"],
    titleAr: "أحدهم عند الباب", titleEn: "Someone is at the door",
    sentence: "Someone is at the door.", translation: "أحدهم عند الباب.",
    glosses: ["أحدهم", "يكون", "عند", "الـ", "الباب"],
    strip: "Someone is at the door.",
    cards: [
      { word: "someone", sub: "أحدهم", color: "#2563EB" },
      { word: "anyone", sub: "أحد في سؤال", color: "#F59E0B" },
      { word: "everyone", sub: "الجميع", color: "#059669" },
      { word: "nothing", sub: "لا شيء", color: "#DB2777" },
    ],
  }),

  /* 63) المقارنة المزدوجة */
  "double-comparative": barsScene({
    cls: "dc", eyebrow: "THE MORE... THE...", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "كلما تدربت تحسنت", titleEn: "The more you practice, the better you get",
    sentence: "The more you practice, the better you get.", translation: "كلما تدربت أكثر تحسنت أكثر.",
    glosses: ["كلما", "أكثر", "أنت", "تتدرب", "أصبحت", "أنت", "أفضل", "تتحسن"],
    note: "The more you practice, the better you get.",
    rows: [
      { label: "more practice", pct: 85, color: "#2563EB" },
      { label: "better English", pct: 85, color: "#059669" },
    ],
  }),

  /* 64) صفة أم ظرف */
  "adj-adv": cardsScene({
    cls: "av", eyebrow: "ADJECTIVE OR ADVERB", bg: ["#EFF6FF", "#FDF2F8"],
    titleAr: "يبدو متعباً", titleEn: "He looks tired",
    sentence: "He looks tired today.", translation: "يبدو متعباً اليوم.",
    glosses: ["هو", "يبدو", "متعباً", "اليوم"],
    strip: "He looks tired today.",
    cards: [
      { word: "look tired", sub: "يبدو متعباً", color: "#2563EB" },
      { word: "feel cold", sub: "يشعر بالبرد", color: "#059669" },
      { word: "work hard", sub: "يعمل بجدية", color: "#F59E0B" },
      { word: "hardly hear", sub: "بالكاد يسمع", color: "#DB2777" },
    ],
  }),

  /* 65) تعاكس البنية */
  "contrast-connectors": twoPanelScene({
    cls: "ct", eyebrow: "CONTRAST", bg: ["#F5F3FF", "#FDF2F8"], badge: "!",
    titleAr: "رغم المطر خرجنا", titleEn: "Despite the rain, we went out",
    sentence: "Despite the rain, we went out.", translation: "رغم المطر، خرجنا.",
    glosses: ["رغم", "الـ", "المطر", "نحن", "خرجنا", "إلى الخارج"],
    left: { title: "although + clause", color: "#7C3AED", rows: ["although it rained", "we went out"] },
    right: { title: "despite + noun", color: "#DB2777", rows: ["despite the rain", "we went out"] },
  }),

  /* 66) too وenough */
  "too-enough": twoPanelScene({
    cls: "te", eyebrow: "TOO / ENOUGH", bg: ["#FEF2F2", "#F0FDF4"], badge: "✓",
    titleAr: "متعب جداً لدرجة", titleEn: "Too tired to go",
    sentence: "He is too tired to go out.", translation: "هو متعب جداً لا يستطيع الخروج.",
    glosses: ["هو", "يكون", "جداً", "متعب", "لـ", "يخرج", "إلى الخارج"],
    left: { title: "too + adjective", color: "#DC2626", rows: ["too tired to go", "too heavy to lift"] },
    right: { title: "enough", color: "#059669", rows: ["old enough to drive", "enough money to buy"] },
  }),

  /* 67) اصطلاحيات */
  "idiomatic-phrasals": cardsScene({
    cls: "id", eyebrow: "IDIOMS", bg: ["#FEF2F2", "#EFF6FF"],
    titleAr: "تخلى عن التدخين", titleEn: "He gave up smoking",
    sentence: "He gave up smoking.", translation: "تخلى عن التدخين.",
    glosses: ["هو", "تخلى", "عن", "التدخين"],
    strip: "He gave up smoking.",
    cards: [
      { word: "give up", sub: "يتخلى", color: "#DC2626" },
      { word: "find out", sub: "يكتشف", color: "#2563EB" },
      { word: "look for", sub: "يبحث عن", color: "#059669" },
      { word: "run out of", sub: "ينفد", color: "#B45309" },
    ],
  }),

  /* 68) ثلاثية */
  "three-word-phrasals": cardsScene({
    cls: "tw", eyebrow: "THREE-WORD VERBS", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "أتطلع لرؤيتك", titleEn: "I look forward to seeing you",
    sentence: "I look forward to seeing you.", translation: "أتطلع إلى رؤيتك.",
    glosses: ["أنا", "أتطلع", "إلى الأمام", "إلى", "رؤيتك", "أنت"],
    strip: "I look forward to seeing you.",
    cards: [
      { word: "look forward to", sub: "يتطلع إلى", color: "#2563EB" },
      { word: "get used to", sub: "يعتاد على", color: "#059669" },
      { word: "come up with", sub: "يتوصل إلى", color: "#F59E0B" },
      { word: "put up with", sub: "يتحمل", color: "#DB2777" },
    ],
  }),

  /* 48) أسئلة المدة */
  "how-long": barsScene({
    cls: "hl", eyebrow: "HOW LONG...?", bg: ["#EFF6FF", "#FDF2F8"],
    titleAr: "منذ متى وأنت تنتظر؟", titleEn: "How long have you been waiting?",
    sentence: "How long have you been waiting?", translation: "منذ متى وأنت تنتظر؟",
    glosses: ["كم", "طويلاً", "لقد", "أنت", "تكون", "تنتظر"],
    note: "How long have you been waiting?",
    rows: [
      { label: "since nine", pct: 70, color: "#2563EB" },
      { label: "for two hours", pct: 55, color: "#059669" },
    ],
  }),

  /* 49) ترتيبات ثابتة */
  arrangements: twoPanelScene({
    cls: "arr", eyebrow: "FIXED PLANS", bg: ["#EFF6FF", "#F0FDF4"], badge: "✓",
    titleAr: "نلتقي في الخامسة غداً", titleEn: "We are meeting at five tomorrow",
    sentence: "We are meeting at five tomorrow.", translation: "نلتقي في الخامسة غداً.",
    glosses: ["نحن", "نكون", "نلتقي", "في", "الخامسة", "غداً"],
    left: { title: "fixed arrangement", color: "#2563EB", rows: ["meeting at five", "flying on Friday"] },
    right: { title: "not fixed", color: "#94A3B8", rows: ["maybe tomorrow", "someday soon"] },
  }),

  /* 50) على وشك */
  "about-to": cardsScene({
    cls: "abt", eyebrow: "ABOUT TO", bg: ["#FFFBEB", "#EFF6FF"],
    titleAr: "الحافلة على وشك الوصول", titleEn: "The bus is about to arrive",
    sentence: "The bus is about to arrive.", translation: "الحافلة على وشك الوصول.",
    glosses: ["الـ", "حافلة", "تكون", "على وشك", "أن", "تصل"],
    strip: "The bus is about to arrive.",
    cards: [
      { word: "about to", sub: "على وشك", color: "#F59E0B" },
      { word: "is to", sub: "مقرر رسمياً", color: "#2563EB" },
      { word: "will", sub: "مستقبل عام", color: "#059669" },
    ],
  }),

  /* 51) may وmight */
  "may-might": cardsScene({
    cls: "mm", eyebrow: "MAY / MIGHT", bg: ["#EFF6FF", "#FDF2F8"],
    titleAr: "ربما تمطر غداً", titleEn: "It might rain tomorrow",
    sentence: "It might rain tomorrow.", translation: "ربما تمطر غداً.",
    glosses: ["إنها", "ربما", "تمطر", "غداً"],
    strip: "It might rain tomorrow.",
    cards: [
      { word: "may", sub: "احتمال أكبر", color: "#2563EB" },
      { word: "might", sub: "احتمال أقل", color: "#F59E0B" },
      { word: "maybe", sub: "ربما", color: "#059669" },
    ],
  }),

  /* 52) استنتاجات */
  deductions: twoPanelScene({
    cls: "dd", eyebrow: "DEDUCTIONS", bg: ["#EFF6FF", "#FEF2F2"], badge: "!",
    titleAr: "لا بد أنه متعب", titleEn: "He must be tired",
    sentence: "He must be tired.", translation: "لا بد أنه متعب.",
    glosses: ["هو", "لا بد", "يكون", "متعباً"],
    left: { title: "must be", color: "#2563EB", rows: ["must be tired", "must have forgotten"] },
    right: { title: "can't be", color: "#DC2626", rows: ["can't be right", "can't have forgotten"] },
  }),

  /* 53) شرط مختلط */
  "mixed-conditional": twoPanelScene({
    cls: "mx", eyebrow: "MIXED CONDITIONAL", bg: ["#F5F3FF", "#EFF6FF"], badge: "→",
    titleAr: "لو ذاكرت لكنت طبيباً الآن", titleEn: "If I had studied, I would be a doctor now",
    sentence: "If I had studied, I would be a doctor now.", translation: "لو ذاكرت لكنت طبيباً الآن.",
    glosses: ["لو", "أنا", "ذاكرت", "مسبقاً", "لأصبحت", "أنا", "سأكون", "الـ", "طبيباً", "الآن"],
    left: { title: "had + V3 (past)", color: "#7C3AED", rows: ["had studied", "past condition"] },
    right: { title: "would be (now)", color: "#059669", rows: ["would be a doctor", "present result"] },
  }),

  /* 54) مجهول get */
  "get-passive": cardsScene({
    cls: "gp", eyebrow: "GET PASSIVE", bg: ["#F0FDF4", "#EFF6FF"],
    titleAr: "تُرقّي أمس", titleEn: "He got promoted yesterday",
    sentence: "He got promoted yesterday.", translation: "تُرقّي أمس.",
    glosses: ["هو", "تُرقّي", "(مبني للمجهول)", "أمس"],
    strip: "He got promoted yesterday.",
    cards: [
      { word: "got promoted", sub: "تُرقّي", color: "#059669" },
      { word: "got fired", sub: "فُصل", color: "#DC2626" },
      { word: "got invited", sub: "دُعي", color: "#2563EB" },
      { word: "got broken", sub: "كُسر", color: "#F59E0B" },
    ],
  }),

  /* 55) أفعال تقرير */
  "reporting-verbs": cardsScene({
    cls: "rv", eyebrow: "REPORTING VERBS", bg: ["#FDF2F8", "#EFF6FF"],
    titleAr: "اعترف بأنه متأخر", titleEn: "He admitted that he was late",
    sentence: "He admitted that he was late.", translation: "اعترف بأنه كان متأخراً.",
    glosses: ["هو", "اعترف", "بأن", "هو", "كان", "متأخراً"],
    strip: "He admitted that he was late.",
    cards: [
      { word: "admitted", sub: "اعترف", color: "#DC2626" },
      { word: "claimed", sub: "ادعى", color: "#F59E0B" },
      { word: "suggested", sub: "اقترح", color: "#2563EB" },
      { word: "agreed", sub: "وافق", color: "#059669" },
    ],
  }),

  /* 56) أسئلة اختيار */
  "choice-questions": twoPanelScene({
    cls: "cq", eyebrow: "CHOICE QUESTIONS", bg: ["#EFF6FF", "#F0FDF4"], badge: "or",
    titleAr: "شاي أم قهوة؟", titleEn: "Tea or coffee?",
    sentence: "Do you want tea or coffee?", translation: "هل تريد الشاي أم القهوة؟",
    glosses: ["هل", "أنت", "تريد", "شاي", "أم", "قهوة؟"],
    left: { title: "tea", color: "#059669", rows: ["Do you want tea?", "Tea, please (answer)"] },
    right: { title: "coffee", color: "#B45309", rows: ["or coffee?", "Coffee, please (answer)"] },
  }),

  /* 57) أفعال -ing */
  "ing-verbs": cardsScene({
    cls: "iv", eyebrow: "VERBS + -ING", bg: ["#F0FDF4", "#EFF6FF"],
    titleAr: "أقترح ركوب سيارة أجرة", titleEn: "I suggest taking a taxi",
    sentence: "I suggest taking a taxi.", translation: "أقترح ركوب سيارة أجرة.",
    glosses: ["أنا", "أقترح", "ركوب", "الـ", "سيارة أجرة"],
    strip: "I suggest taking a taxi.",
    cards: [
      { word: "suggest taking", sub: "يقترح", color: "#2563EB" },
      { word: "mind closing", sub: "يمانع", color: "#F59E0B" },
      { word: "consider moving", sub: "يفكر في", color: "#059669" },
      { word: "avoid answering", sub: "يتجنب", color: "#DB2777" },
    ],
  }),

  /* 69) ظروف التام */
  "perfect-adverbs": cardsScene({
    cls: "pa2", eyebrow: "ALREADY / YET / JUST", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "هل أنهيت بعد؟", titleEn: "Have you finished yet?",
    sentence: "Have you finished yet?", translation: "هل أنهيت بعد؟",
    glosses: ["هل", "أنت", "أنهيت", "بعد"],
    strip: "Have you finished yet?",
    cards: [
      { word: "already", sub: "بالفعل", color: "#059669" },
      { word: "yet", sub: "حتى الآن", color: "#F59E0B" },
      { word: "just", sub: "للتو", color: "#2563EB" },
      { word: "ever", sub: "من قبل", color: "#7C3AED" },
    ],
  }),

  /* 82) غرض المصدر */
  "purpose-infinitive": cardsScene({
    cls: "pu", eyebrow: "PURPOSE: TO...", bg: ["#EFF6FF", "#FDF2F8"],
    titleAr: "خرجت لأشتري الحليب", titleEn: "Went out to buy milk",
    sentence: "I went out to buy milk.", translation: "خرجت لأشتري الحليب.",
    glosses: ["أنا", "خرجت", "إلى الخارج", "لـ", "أشتري", "حليباً"],
    strip: "I went out to buy milk.",
    cards: [
      { word: "to buy milk", sub: "للشراء", color: "#2563EB" },
      { word: "in order to learn", sub: "لأجل التعلم", color: "#059669" },
      { word: "so as to help", sub: "للمساعدة", color: "#F59E0B" },
    ],
  }),

  /* 83) بدء واستمرار */
  "start-forms": twoPanelScene({
    cls: "sf", eyebrow: "START / BEGIN", bg: ["#EFF6FF", "#F0FDF4"], badge: "≈",
    titleAr: "بدأت تمطر في الظهر", titleEn: "It started raining at noon",
    sentence: "It started raining at noon.", translation: "بدأت تمطر في الظهر.",
    glosses: ["إنها", "بدأت", "تمطر", "في", "الظهر"],
    left: { title: "start + -ing", color: "#2563EB", rows: ["started raining", "began working"] },
    right: { title: "start + to", color: "#059669", rows: ["started to cry", "began to work"] },
  }),

  /* 84) أدوات المهن */
  "job-articles": cardsScene({
    cls: "ja", eyebrow: "JOBS & NATIONALITIES", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "أصبحت طبيبة", titleEn: "She became a doctor",
    sentence: "She became a doctor.", translation: "أصبحت طبيبة.",
    glosses: ["هي", "أصبحت", "(أداة)", "طبيبة"],
    strip: "She became a doctor.",
    cards: [
      { word: "a doctor", sub: "طبيب", color: "#2563EB" },
      { word: "a teacher", sub: "معلم", color: "#059669" },
      { word: "an engineer", sub: "مهندس", color: "#F59E0B" },
      { word: "the French", sub: "الفرنسيون", color: "#DB2777" },
    ],
  }),

  /* 85) تعميمات الجمع */
  "plural-generals": twoPanelScene({
    cls: "pg2", eyebrow: "GENERAL OR SPECIFIC?", bg: ["#F0FDF4", "#EFF6FF"], badge: "the",
    titleAr: "الكتب مفيدة عموماً", titleEn: "Books are useful",
    sentence: "Books are useful.", translation: "الكتب مفيدة (عموماً).",
    glosses: ["الكتب", "تكون", "مفيدة"],
    left: { title: "general (no article)", color: "#2563EB", rows: ["Books are useful", "Teachers help us"] },
    right: { title: "specific (the)", color: "#059669", rows: ["The books here", "The teachers in our school"] },
  }),

  /* 86) انعكاس التأكيد */
  "reflexive-emphasis": cardsScene({
    cls: "re", eyebrow: "BY MYSELF", bg: ["#EFF6FF", "#FDF2F8"],
    titleAr: "فعلته بنفسي", titleEn: "I did it by myself",
    sentence: "I did it by myself.", translation: "فعلته بنفسي.",
    glosses: ["أنا", "فعلت", "ذلك", "بنفسي", "وحيداً"],
    strip: "I did it by myself.",
    cards: [
      { word: "by myself", sub: "بنفسي", color: "#2563EB" },
      { word: "all by herself", sub: "وحدها تماماً", color: "#059669" },
      { word: "enjoy yourself", sub: "استمتع", color: "#F59E0B" },
    ],
  }),

  /* 87) محددات: كل وكلاهما */
  determiners: cardsScene({
    cls: "dt", eyebrow: "EACH / EVERY / BOTH", bg: ["#F5F3FF", "#EFF6FF"],
    titleAr: "كل طالب لديه كتاب", titleEn: "Each student has a book",
    sentence: "Each student has a book.", translation: "لدى كل طالب كتاب.",
    glosses: ["كل", "طالب", "لديه", "الـ", "كتاب"],
    strip: "Each student has a book.",
    cards: [
      { word: "each", sub: "كل واحد", color: "#2563EB" },
      { word: "every", sub: "الكل", color: "#059669" },
      { word: "both", sub: "كلاهما", color: "#F59E0B" },
      { word: "neither", sub: "لا هذا ولا ذاك", color: "#DB2777" },
    ],
  }),

  /* 88) أقل: fewer وless */
  "fewer-less": twoPanelScene({
    cls: "fl", eyebrow: "FEWER OR LESS?", bg: ["#EFF6FF", "#F0FDF4"], badge: "≠",
    titleAr: "كتب أقل ومال أقل", titleEn: "Fewer books, less money",
    sentence: "I have fewer books than you.", translation: "لديّ كتب أقل منك.",
    glosses: ["أنا", "لديّ", "أقل", "كتب", "من", "أنت"],
    left: { title: "fewer (countable)", color: "#2563EB", rows: ["fewer books", "fewer people"] },
    right: { title: "less (uncountable)", color: "#059669", rows: ["less water", "less money"] },
  }),

  /* 89) ترتيب الصفات */
  "adjective-order": barsScene({
    cls: "ao", eyebrow: "ADJECTIVE ORDER", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "طاولة مستديرة قديمة جميلة", titleEn: "A beautiful old round table",
    sentence: "She bought a beautiful old round table.", translation: "اشترت طاولة مستديرة قديمة جميلة.",
    glosses: ["هي", "اشترت", "(أداة)", "جميلة", "قديمة", "مستديرة", "طاولة"],
    note: "Opinion, size, age, shape, colour, material",
    rows: [
      { label: "opinion", pct: 100, color: "#2563EB" },
      { label: "size", pct: 88, color: "#059669" },
      { label: "age", pct: 76, color: "#F59E0B" },
      { label: "shape", pct: 64, color: "#DB2777" },
      { label: "colour", pct: 52, color: "#7C3AED" },
      { label: "material", pct: 40, color: "#64748B" },
    ],
  }),

  /* 90) أدوات السبب */
  "reason-connectors": cardsScene({
    cls: "rs", eyebrow: "REASONS", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "بما أنها أمطرت بقينا", titleEn: "Since it rained, we stayed home",
    sentence: "Since it rained, we stayed home.", translation: "بما أنها أمطرت، بقينا في البيت.",
    glosses: ["بما أن", "إنها", "مطرت", "نحن", "بقينا", "في البيت"],
    strip: "Since it rained, we stayed home.",
    cards: [
      { word: "because", sub: "لأن", color: "#2563EB" },
      { word: "since", sub: "بما أن", color: "#059669" },
      { word: "as", sub: "حيث إن", color: "#F59E0B" },
      { word: "therefore", sub: "لذلك", color: "#DB2777" },
    ],
  }),

  /* 91) فور وحتى */
  "as-soon-as": twoPanelScene({
    cls: "as2", eyebrow: "AS SOON AS / UNTIL", bg: ["#FFFBEB", "#EFF6FF"], badge: "time",
    titleAr: "انتظر حتى أعود", titleEn: "Wait until I come back",
    sentence: "Wait here until I come back.", translation: "انتظر هنا حتى أعود.",
    glosses: ["انتظر", "هنا", "حتى", "أنا", "أعود", "إلى هنا"],
    left: { title: "as soon as (instant)", color: "#2563EB", rows: ["as soon as you arrive", "call me now"] },
    right: { title: "until (extended)", color: "#F59E0B", rows: ["wait until I return", "stay until six"] },
  }),

  /* 92) أيضاً */
  "also-too-either": cardsScene({
    cls: "at2", eyebrow: "ALSO / TOO / EITHER", bg: ["#F0FDF4", "#EFF6FF"],
    titleAr: "أحب الشاي أيضاً", titleEn: "I like tea too",
    sentence: "I like tea too.", translation: "أحب الشاي أيضاً.",
    glosses: ["أنا", "أحب", "شاي", "أيضاً"],
    strip: "I like tea too.",
    cards: [
      { word: "also", sub: "قبل الفعل", color: "#2563EB" },
      { word: "too", sub: "في النهاية (إثبات)", color: "#059669" },
      { word: "either", sub: "في النهاية (نفي)", color: "#DC2626" },
    ],
  }),

  /* 93) أفعال المشاعر */
  "feeling-phrasals": cardsScene({
    cls: "fp", eyebrow: "FEELINGS", bg: ["#FDF2F8", "#EFF6FF"],
    titleAr: "اهدأ وتفاءل", titleEn: "Calm down and cheer up",
    sentence: "Calm down and cheer up.", translation: "اهدأ وتفاءل.",
    glosses: ["اهدأ", "إلى أسفل", "و", "تفاءل", "إلى أعلى"],
    strip: "Calm down and cheer up.",
    cards: [
      { word: "calm down", sub: "اهدأ", color: "#059669" },
      { word: "cheer up", sub: "تفاءل", color: "#F59E0B" },
      { word: "hurry up", sub: "أسرع", color: "#DC2626" },
      { word: "slow down", sub: "تمهل", color: "#2563EB" },
    ],
  }),

  /* 94) أفعال حركة ثانية */
  "movement-two": cardsScene({
    cls: "mv2", eyebrow: "GET ON / GET OFF", bg: ["#F0FDF4", "#FFFBEB"],
    titleAr: "اصعد الحافلة", titleEn: "Get on the bus",
    sentence: "Get on the bus, please.", translation: "اصعد الحافلة من فضلك.",
    glosses: ["اصعد", "على", "الـ", "حافلة", "من فضلك"],
    strip: "Get on the bus, please.",
    cards: [
      { word: "come in", sub: "ادخل", color: "#2563EB" },
      { word: "go out", sub: "اخرج", color: "#F59E0B" },
      { word: "get on", sub: "اركب", color: "#059669" },
      { word: "get off", sub: "انزل", color: "#DB2777" },
    ],
  }),

  /* 95) اصطلاحيات متقدمة */
  "advanced-idioms": cardsScene({
    cls: "ai", eyebrow: "ADVANCED IDIOMS", bg: ["#FEF2F2", "#EFF6FF"],
    titleAr: "تعطلت السيارة أمس", titleEn: "The car broke down yesterday",
    sentence: "The car broke down yesterday.", translation: "تعطلت السيارة أمس.",
    glosses: ["الـ", "سيارة", "تعطلت", "بالكامل", "أمس"],
    strip: "The car broke down yesterday.",
    cards: [
      { word: "break down", sub: "تعطل كامل", color: "#DC2626" },
      { word: "come across", sub: "صادف صدفة", color: "#2563EB" },
      { word: "look into", sub: "يحقق في", color: "#059669" },
      { word: "run into", sub: "اصطدم بـ", color: "#F59E0B" },
    ],
  }),

  /* 69) مدد ثابتة بالتّام البسيط */
  "perfect-states": barsScene({
    cls: "pst", eyebrow: "SINCE / FOR + STATE", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "أعيش هنا منذ 2020", titleEn: "Have lived here since 2020",
    sentence: "I have lived here since 2020.", translation: "أعيش هنا منذ 2020.",
    glosses: ["أنا", "لقد", "عشت", "هنا", "منذ", "2020"],
    note: "I have lived here since 2020.",
    rows: [
      { label: "lived here", pct: 85, color: "#2563EB" },
      { label: "known him", pct: 70, color: "#059669" },
    ],
  }),

  /* 70) أسئلة التام */
  "perfect-qa": cardsScene({
    cls: "pq2", eyebrow: "HAVE YOU...?", bg: ["#F5F3FF", "#EFF6FF"],
    titleAr: "هل أنهيت؟", titleEn: "Have you finished yet?",
    sentence: "Have you finished yet?", translation: "هل أنهيت بعد؟",
    glosses: ["هل", "أنت", "أنهيت", "بعد"],
    strip: "Yes, I have. / No, I haven't.",
    cards: [
      { word: "Have you...?", sub: "سؤال بـ have", color: "#2563EB" },
      { word: "Yes, I have", sub: "جواب مختصر", color: "#059669" },
      { word: "hasn't", sub: "نفي مختصر", color: "#DC2626" },
    ],
  }),

  /* 71) been مقابل gone */
  "been-gone": twoPanelScene({
    cls: "bg3", eyebrow: "BEEN VS GONE", bg: ["#EFF6FF", "#FDF2F8"], badge: "≠",
    titleAr: "ذهب وعاد أم ما زال هناك؟", titleEn: "Been to Cairo, gone home",
    sentence: "He has been to Cairo, but she has gone home.", translation: "ذهب إلى القاهرة (وعاد)، لكنها ذهبت إلى البيت.",
    glosses: ["هو", "لقد", "ذهب", "إلى", "القاهرة", "لكن", "هي", "لقد", "ذهبت", "إلى البيت"],
    left: { title: "has been to", color: "#2563EB", rows: ["been to Cairo", "returned already"] },
    right: { title: "has gone to", color: "#DB2777", rows: ["gone to Cairo", "still there now"] },
  }),

  /* 72) ذروة الخبرة */
  "ever-superlative": cardsScene({
    cls: "es2", eyebrow: "THE BEST EVER", bg: ["#FFFBEB", "#EFF6FF"],
    titleAr: "أفضل فيلم رأيته من قبل", titleEn: "The best film I have ever seen",
    sentence: "This is the best film I have ever seen.", translation: "هذا أفضل فيلم رأيته من قبل.",
    glosses: ["هذا", "يكون", "الـ", "الأفضل", "فيلم", "أنا", "لقد", "من قبل", "رأيت"],
    strip: "The best film I have ever seen.",
    cards: [
      { word: "the best ever", sub: "الأفضل من قبل", color: "#B45309" },
      { word: "the happiest ever", sub: "الأسعد من قبل", color: "#059669" },
      { word: "the first ever", sub: "الأول من قبل", color: "#2563EB" },
    ],
  }),

  /* 73) تام بسيط أم مستمر */
  "perfect-contrast": twoPanelScene({
    cls: "pc3", eyebrow: "RESULT OR DURATION?", bg: ["#EFF6FF", "#F0FDF4"], badge: "؟",
    titleAr: "كتبت ثلاث صفحات وأكتب طوال اليوم", titleEn: "Written three pages, been writing all day",
    sentence: "I have written three pages, but I have been writing all day.", translation: "كتبت ثلاث صفحات، لكني أكتب طوال اليوم.",
    glosses: ["أنا", "لقد", "كتبت", "ثلاث", "صفحات", "لكن", "أنا", "لقد", "كنت", "أكتب", "طوال", "اليوم"],
    left: { title: "have written", color: "#2563EB", rows: ["three pages (result)", "finished amount"] },
    right: { title: "have been writing", color: "#059669", rows: ["all day (duration)", "still writing"] },
  }),

  /* 74) أوقات منتهية */
  "finished-time": cardsScene({
    cls: "ft2", eyebrow: "FINISHED TIMES", bg: ["#F5F3FF", "#EFF6FF"],
    titleAr: "رأيته أمس", titleEn: "I saw him yesterday",
    sentence: "I saw him yesterday.", translation: "رأيته أمس.",
    glosses: ["أنا", "رأيت", "ـه", "أمس"],
    strip: "I saw him yesterday.",
    cards: [
      { word: "yesterday", sub: "أمس", color: "#2563EB" },
      { word: "ago", sub: "قبل مدة", color: "#F59E0B" },
      { word: "last night", sub: "الليلة الماضية", color: "#059669" },
      { word: "last week", sub: "الأسبوع الماضي", color: "#7C3AED" },
    ],
  }),

  /* 75) قرارات لحظية */
  "will-decisions": cardsScene({
    cls: "wd2", eyebrow: "INSTANT DECISIONS", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "سأساعدك الآن", titleEn: "I will help you now",
    sentence: "I will help you now.", translation: "سأساعدك الآن.",
    glosses: ["أنا", "سوف", "أساعد", "أنت", "الآن"],
    strip: "I will help you now.",
    cards: [
      { word: "I'll help you", sub: "عرض فوري", color: "#2563EB" },
      { word: "I'll catch it", sub: "قرار أثناء الحدث", color: "#F59E0B" },
      { word: "I promise", sub: "وعد فوري", color: "#059669" },
    ],
  }),

  /* 76) مراجعة صيغ المستقبل */
  "future-review": barsScene({
    cls: "fr3", eyebrow: "WHICH FUTURE?", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "يغادر القطار في السابعة غداً", titleEn: "The train leaves at seven tomorrow",
    sentence: "The train leaves at seven tomorrow.", translation: "يغادر القطار في السابعة غداً.",
    glosses: ["الـ", "قطار", "يغادر", "في", "السابعة", "غداً"],
    note: "The train leaves at seven tomorrow.",
    rows: [
      { label: "will (instant)", pct: 40, color: "#F59E0B" },
      { label: "going to (plan)", pct: 80, color: "#2563EB" },
      { label: "present cont. (booked)", pct: 100, color: "#059669" },
    ],
  }),

  /* 77) طلبات مهذبة */
  "polite-requests": cardsScene({
    cls: "pr3", eyebrow: "POLITE REQUESTS", bg: ["#F0FDF4", "#EFF6FF"],
    titleAr: "هل يمكنك تمرير الملح؟", titleEn: "Could you pass the salt?",
    sentence: "Could you pass the salt, please?", translation: "هل يمكنك تمرير الملح من فضلك؟",
    glosses: ["هل يمكنك", "أنت", "تمرير", "الـ", "ملح", "من فضلك"],
    strip: "Could you pass the salt, please?",
    cards: [
      { word: "Can you...?", sub: "محايد", color: "#2563EB" },
      { word: "Could you...?", sub: "ألطف", color: "#059669" },
      { word: "May I...?", sub: "رسمي", color: "#7C3AED" },
    ],
  }),

  /* 78) نصيحة */
  "advice-modals": cardsScene({
    cls: "ad2", eyebrow: "ADVICE", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "ينبغي أن تستريح", titleEn: "You should rest now",
    sentence: "You should rest now.", translation: "ينبغي أن تستريح الآن.",
    glosses: ["أنت", "ينبغي", "تستريح", "الآن"],
    strip: "You should rest now.",
    cards: [
      { word: "should rest", sub: "نصيحة عامة", color: "#2563EB" },
      { word: "ought to rest", sub: "نصيحة رسمية", color: "#059669" },
      { word: "had better hurry", sub: "تحذير قوي", color: "#DC2626" },
    ],
  }),

  /* 79) ممنوع أم لا ضرورة */
  "mustnt-contrast": twoPanelScene({
    cls: "mc2", eyebrow: "MUSTN'T OR DON'T HAVE TO?", bg: ["#FEF2F2", "#F0FDF4"], badge: "≠",
    titleAr: "ممنوع التدخين هنا", titleEn: "You mustn't smoke here",
    sentence: "You mustn't smoke here.", translation: "ممنوع التدخين هنا.",
    glosses: ["أنت", "ممنوع", "تدخن", "هنا"],
    left: { title: "mustn't (forbidden)", color: "#DC2626", rows: ["mustn't smoke", "total prohibition"] },
    right: { title: "don't have to", color: "#059669", rows: ["don't have to come", "optional, your choice"] },
  }),

  /* 80) فاعل بحروف جر */
  "passive-agents": cardsScene({
    cls: "pa4", eyebrow: "BY / WITH / IN", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "بُني بواسطة الرومان", titleEn: "Built by the Romans",
    sentence: "The bridge was built by the Romans.", translation: "بُني الجسر بواسطة الرومان.",
    glosses: ["الـ", "جسر", "كان", "بُني", "بواسطة", "الـ", "الرومان"],
    strip: "The bridge was built by the Romans.",
    cards: [
      { word: "written by", sub: "فاعل عاقل", color: "#2563EB" },
      { word: "broken with", sub: "أداة", color: "#F59E0B" },
      { word: "made in", sub: "مكان الصنع", color: "#059669" },
      { word: "taken to", sub: "وجهة", color: "#DB2777" },
    ],
  }),

  /* 81) توقف واذكر */
  "stop-remember": twoPanelScene({
    cls: "sr2", eyebrow: "STOP / REMEMBER + ING OR TO?", bg: ["#FDF2F8", "#EFF6FF"], badge: "≠",
    titleAr: "توقف عن التدخين ليشتري ماءً", titleEn: "Stopped smoking, stopped to buy",
    sentence: "He stopped smoking last year.", translation: "توقف عن التدخين العام الماضي.",
    glosses: ["هو", "توقف", "التدخين", "العام", "الماضي"],
    left: { title: "stop + -ing (quit)", color: "#DC2626", rows: ["stopped smoking", "quit forever"] },
    right: { title: "stop + to (purpose)", color: "#059669", rows: ["stopped to buy", "paused for water"] },
  }),

  /* 96) عروض واقتراحات */
  "offers-suggestions": cardsScene({
    cls: "osq", eyebrow: "SHALL I...? SHALL WE...?", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "هل أفتح النافذة؟", titleEn: "Shall I open the window?",
    sentence: "Shall I open the window?", translation: "هل أفتح النافذة؟",
    glosses: ["هل", "أنا", "أفتح", "الـ", "نافذة"],
    strip: "Shall I open the window?",
    cards: [
      { word: "Shall I", sub: "عرض مساعدة", color: "#2563EB" },
      { word: "Shall we", sub: "اقتراح مشترك", color: "#F59E0B" },
      { word: "Why don't we", sub: "اقتراح مهذب", color: "#059669" },
      { word: "Let's", sub: "لنفعل", color: "#DB2777" },
    ],
  }),

  /* 97) القدرة في الماضي */
  "past-ability": twoPanelScene({
    cls: "pab", eyebrow: "COULD vs WAS ABLE TO", bg: ["#EFF6FF", "#FDF2F8"], badge: "≠",
    titleAr: "كان يستطيع السباحة في الخامسة", titleEn: "He could swim at five",
    sentence: "He could swim at five.", translation: "كان يستطيع السباحة في الخامسة.",
    glosses: ["هو", "كان يستطيع", "يسبح", "في", "الخامسة"],
    left: { title: "general: could", color: "#2563EB", rows: ["could swim at five", "could read at six"] },
    right: { title: "one time: able to", color: "#059669", rows: ["was able to escape", "managed to finish"] },
  }),

  /* 98) سلّم الالتزام */
  "obligation-ladder": barsScene({
    cls: "obl", eyebrow: "MUST → SHOULD", bg: ["#FEF2F2", "#FFFBEB"],
    titleAr: "يجب أن تتوقف الآن", titleEn: "You must stop now",
    sentence: "You must stop now.", translation: "يجب أن تتوقف الآن.",
    glosses: ["أنت", "يجب", "تتوقف", "الآن"],
    note: "You must stop now.",
    rows: [
      { label: "must — danger", pct: 100, color: "#DC2626" },
      { label: "have to — rules", pct: 75, color: "#F59E0B" },
      { label: "need to — basic", pct: 55, color: "#2563EB" },
      { label: "should — advice", pct: 35, color: "#059669" },
    ],
  }),

  /* 99) درجات الاحتمال */
  speculation: barsScene({
    cls: "spc", eyebrow: "WILL / MAY / MIGHT", bg: ["#EFF6FF", "#F5F3FF"],
    titleAr: "سيكون في البيت غالباً", titleEn: "He will be at home now",
    sentence: "He will be at home now.", translation: "سيكون في البيت الآن غالباً.",
    glosses: ["هو", "سيكون", "في", "الـ", "بيت", "الآن"],
    note: "He will be at home now.",
    rows: [
      { label: "will be — sure", pct: 95, color: "#2563EB" },
      { label: "may be — open", pct: 60, color: "#F59E0B" },
      { label: "might be — far", pct: 35, color: "#DB2777" },
    ],
  }),

  /* 100) صفة وحرف جر و-ing */
  "prep-ing": cardsScene({
    cls: "pri", eyebrow: "ADJECTIVE + PREPOSITION + -ING", bg: ["#EFF6FF", "#FDF2F8"],
    titleAr: "بارعة في السباحة", titleEn: "Good at swimming",
    sentence: "She is good at swimming.", translation: "هي بارعة في السباحة.",
    glosses: ["هي", "تكون", "بارعة", "في", "السباحة"],
    strip: "She is good at swimming.",
    cards: [
      { word: "good at", sub: "بارع في", color: "#2563EB" },
      { word: "afraid of", sub: "خائف من", color: "#DC2626" },
      { word: "interested in", sub: "مهتم بـ", color: "#059669" },
      { word: "thank you for", sub: "شكراً لـ", color: "#F59E0B" },
    ],
  }),

  /* 101) let وmake وhelp بلا to */
  "bare-infinitive": cardsScene({
    cls: "bar", eyebrow: "LET / MAKE / HELP + VERB", bg: ["#FFFBEB", "#EFF6FF"],
    titleAr: "دعني أذهب الآن", titleEn: "Let me go now",
    sentence: "Let me go now.", translation: "دعني أذهب الآن.",
    glosses: ["دعني", "أنا", "أذهب", "الآن"],
    strip: "Let me go now.",
    cards: [
      { word: "let me go", sub: "دعني أذهب", color: "#2563EB" },
      { word: "made me stay", sub: "جعلني أبقى", color: "#F59E0B" },
      { word: "help me carry", sub: "ساعدني على الحمل", color: "#059669" },
      { word: "let out", sub: "يسمح بالخروج", color: "#DB2777" },
    ],
  }),

  /* 102) صعب وسهل أن تفعل */
  "easy-to-do": cardsScene({
    cls: "esy", eyebrow: "EASY / HARD TO DO", bg: ["#F0FDF4", "#EFF6FF"],
    titleAr: "من السهل تعلم الإنجليزية", titleEn: "It is easy to learn English",
    sentence: "It is easy to learn English.", translation: "من السهل تعلم الإنجليزية.",
    glosses: ["إن", "من", "السهل", "تعلم", "الـ", "إنجليزية"],
    strip: "It is easy to learn English.",
    cards: [
      { word: "easy to", sub: "سهل أن", color: "#059669" },
      { word: "hard to", sub: "صعب أن", color: "#DC2626" },
      { word: "difficult to", sub: "صعب أن", color: "#F59E0B" },
      { word: "easy to talk to", sub: "سهل الحديث معه", color: "#2563EB" },
    ],
  }),

  /* 103) used to للعادة الماضية */
  "used-to": cardsScene({
    cls: "uto", eyebrow: "USED TO + VERB", bg: ["#FDF2F8", "#EFF6FF"],
    titleAr: "كنت ألعب كل يوم", titleEn: "I used to play every day",
    sentence: "I used to play football every day.", translation: "كنت ألعب كرة القدم كل يوم.",
    glosses: ["أنا", "كنت", "ألعب", "كرة", "قدم", "كل", "يوم"],
    strip: "I used to play football every day.",
    cards: [
      { word: "used to play", sub: "كنت ألعب", color: "#2563EB" },
      { word: "used to live", sub: "كنت أعيش", color: "#F59E0B" },
      { word: "did not use to", sub: "لم أعد أفعل", color: "#DC2626" },
      { word: "did you use to", sub: "هل كنت...؟", color: "#059669" },
    ],
  }),

  /* 104) معتاد على */
  "be-used-to": twoPanelScene({
    cls: "btu", eyebrow: "BE USED TO + -ING", bg: ["#F0FDF4", "#EFF6FF"], badge: "✓",
    titleAr: "معتادة العمل متأخراً", titleEn: "She is used to working late",
    sentence: "She is used to working late.", translation: "هي معتادة العمل متأخراً.",
    glosses: ["هي", "تكون", "معتادة", "على", "العمل", "متأخراً"],
    left: { title: "used to + -ing", color: "#059669", rows: ["used to waking", "used to working"] },
    right: { title: "get used to", color: "#2563EB", rows: ["got used to cold", "not used to left"] },
  }),

  /* 105) اذهب للسباحة */
  "go-ing": cardsScene({
    cls: "goi", eyebrow: "GO + -ING", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "نذهب للسباحة كل جمعة", titleEn: "We go swimming every Friday",
    sentence: "We go swimming every Friday.", translation: "نذهب للسباحة كل جمعة.",
    glosses: ["نحن", "نذهب", "للسباحة", "كل", "جمعة"],
    strip: "We go swimming every Friday.",
    cards: [
      { word: "go swimming", sub: "يذهب للسباحة", color: "#2563EB" },
      { word: "go shopping", sub: "يذهب للتسوق", color: "#F59E0B" },
      { word: "go fishing", sub: "يذهب للصيد", color: "#059669" },
      { word: "go camping", sub: "يذهب للتخييم", color: "#DB2777" },
    ],
  }),

  /* 106) صعوبة في */
  "have-trouble": cardsScene({
    cls: "hav", eyebrow: "HAVE TROUBLE + -ING", bg: ["#FEF2F2", "#EFF6FF"],
    titleAr: "أواجه صعوبة في النوم", titleEn: "I have trouble sleeping",
    sentence: "I have trouble sleeping.", translation: "أواجه صعوبة في النوم.",
    glosses: ["أنا", "أواجه", "صعوبة", "النوم"],
    strip: "I have trouble sleeping.",
    cards: [
      { word: "have trouble", sub: "يواجه صعوبة", color: "#DC2626" },
      { word: "has difficulty", sub: "يواجه صعوبة", color: "#F59E0B" },
      { word: "had trouble", sub: "واجه صعوبة", color: "#2563EB" },
      { word: "no trouble", sub: "لا صعوبة", color: "#059669" },
    ],
  }),

  /* 107) a أم an حسب الصوت */
  "a-an-sound": twoPanelScene({
    cls: "aan", eyebrow: "A / AN BY SOUND", bg: ["#EFF6FF", "#FFFBEB"], badge: "♪",
    titleAr: "تدرس في جامعة", titleEn: "She studies at a university",
    sentence: "She studies at a university.", translation: "تدرس في جامعة.",
    glosses: ["هي", "تدرس", "في", "أداة", "جامعة"],
    left: { title: "an + vowel sound", color: "#2563EB", rows: ["an hour", "an apple"] },
    right: { title: "a + consonant sound", color: "#059669", rows: ["a university", "a book"] },
  }),

  /* 108) the مع الوحيد والمعروف */
  "the-unique": cardsScene({
    cls: "uni", eyebrow: "THE + UNIQUE", bg: ["#FFFBEB", "#EFF6FF"],
    titleAr: "الشمس مشرقة اليوم", titleEn: "The sun is shining today",
    sentence: "The sun is shining today.", translation: "الشمس مشرقة اليوم.",
    glosses: ["الـ", "الشمس", "تشرق", "مشرقة", "اليوم"],
    strip: "The sun is shining today.",
    cards: [
      { word: "the sun", sub: "وحيدة في العالم", color: "#F59E0B" },
      { word: "the best", sub: "تفضيل دائماً", color: "#2563EB" },
      { word: "the door", sub: "محدد معروف", color: "#059669" },
      { word: "the sky", sub: "وحيدة", color: "#DB2777" },
    ],
  }),

  /* 109) عبارات ثابتة زمنية */
  "time-phrases": cardsScene({
    cls: "tph", eyebrow: "FIXED TIME PHRASES", bg: ["#EFF6FF", "#FDF2F8"],
    titleAr: "أذاكر في الصباح", titleEn: "I study in the morning",
    sentence: "I study in the morning.", translation: "أذاكر في الصباح.",
    glosses: ["أنا", "أذاكر", "في", "الـ", "صباح"],
    strip: "I study in the morning.",
    cards: [
      { word: "in the morning", sub: "في الصباح", color: "#2563EB" },
      { word: "at night", sub: "بالليل بلا أداة", color: "#F59E0B" },
      { word: "at home", sub: "في البيت بلا أداة", color: "#059669" },
      { word: "at noon", sub: "ظهراً", color: "#DB2777" },
    ],
  }),

  /* 110) قليل من وقليلون */
  "little-few": twoPanelScene({
    cls: "lfw", eyebrow: "A LITTLE / A FEW", bg: ["#F0FDF4", "#FFFBEB"], badge: "+",
    titleAr: "أحتاج قليلاً من الحليب", titleEn: "I need a little milk",
    sentence: "I need a little milk.", translation: "أحتاج قليلاً من الحليب.",
    glosses: ["أنا", "أحتاج", "قليلاً", "من", "الحليب"],
    left: { title: "a little + uncountable", color: "#2563EB", rows: ["a little milk", "a little water"] },
    right: { title: "a few + countable", color: "#059669", rows: ["a few friends", "a few books"] },
  }),

  /* 111) مراجعة الأدوات */
  "articles-review": cardsScene({
    cls: "arx", eyebrow: "FIRST → SECOND MENTION", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "اشتريت كتاباً. الكتاب ممتع", titleEn: "I bought a book. The book is great",
    sentence: "I bought a book.", translation: "اشتريت كتاباً.",
    glosses: ["أنا", "اشتريت", "أداة", "كتاباً"],
    strip: "I bought a book. The book is great.",
    cards: [
      { word: "a book", sub: "أول ذكر جديد", color: "#2563EB" },
      { word: "the book", sub: "ثاني ذكر معروف", color: "#F59E0B" },
      { word: "a teacher", sub: "مهنة مفردة", color: "#059669" },
      { word: "Books", sub: "عام بلا أداة", color: "#DB2777" },
    ],
  }),

  /* 112) فاعل ومفعول */
  "subject-object": twoPanelScene({
    cls: "sbo", eyebrow: "SUBJECTS vs OBJECTS", bg: ["#EFF6FF", "#FDF2F8"], badge: "≠",
    titleAr: "رأيتها أمس", titleEn: "I saw her yesterday",
    sentence: "I saw her yesterday.", translation: "رأيتها أمس.",
    glosses: ["أنا", "رأيت", "ها", "أمس"],
    left: { title: "subjects start", color: "#2563EB", rows: ["she called me", "they helped us"] },
    right: { title: "objects follow", color: "#059669", rows: ["I saw her", "come with me"] },
  }),

  /* 113) ملكيتي وملكيتك */
  "possessive-drill": twoPanelScene({
    cls: "pos", eyebrow: "MY + NOUN / MINE ALONE", bg: ["#FFFBEB", "#EFF6FF"], badge: "=",
    titleAr: "هذا الكتاب لي", titleEn: "This book is mine",
    sentence: "This book is mine.", translation: "هذا الكتاب لي.",
    glosses: ["هذا", "كتاب", "يكون", "لي"],
    left: { title: "my + noun", color: "#2563EB", rows: ["my book", "her bag"] },
    right: { title: "mine alone", color: "#059669", rows: ["book is mine", "bag is hers"] },
  }),

  /* 114) من؟ لمن؟ */
  "who-whom": cardsScene({
    cls: "who", eyebrow: "WHO / WHOM / WHOSE", bg: ["#EFF6FF", "#F5F3FF"],
    titleAr: "من اتصل بك؟", titleEn: "Who called you?",
    sentence: "Who called you?", translation: "من اتصل بك؟",
    glosses: ["من", "اتصل", "بك"],
    strip: "Who called you?",
    cards: [
      { word: "who", sub: "فاعل", color: "#2563EB" },
      { word: "whom", sub: "مفعول رسمي", color: "#F59E0B" },
      { word: "whose", sub: "ملكية", color: "#059669" },
      { word: "who is", sub: "مع be تحديداً", color: "#DB2777" },
    ],
  }),

  /* 115) هذا الواحد وتلك الأزواج */
  "one-ones": cardsScene({
    cls: "one", eyebrow: "THIS ONE / THOSE ONES", bg: ["#FDF2F8", "#EFF6FF"],
    titleAr: "أريد هذا الواحد", titleEn: "I want this one",
    sentence: "I want this one, not that one.", translation: "أريد هذا الواحد لا ذاك.",
    glosses: ["أنا", "أريد", "هذا", "الواحد", "لا", "ذاك", "الواحد"],
    strip: "I want this one, not that one.",
    cards: [
      { word: "this one", sub: "هذا الواحد", color: "#2563EB" },
      { word: "that one", sub: "ذاك الواحد", color: "#F59E0B" },
      { word: "these ones", sub: "هؤلاء الأزواج", color: "#059669" },
      { word: "those ones", sub: "أولئك الأزواج", color: "#DB2777" },
    ],
  }),

  /* 116) كلٌّ منا */
  "each-other": twoPanelScene({
    cls: "eac", eyebrow: "EACH OTHER / ONE ANOTHER", bg: ["#F0FDF4", "#EFF6FF"], badge: "+",
    titleAr: "يساعد كلٌّ منهما الآخر", titleEn: "They help each other",
    sentence: "They help each other.", translation: "يساعد كلٌّ منهما الآخر.",
    glosses: ["هم", "يساعدون", "كلٌّ", "الآخر"],
    left: { title: "each other = two", color: "#2563EB", rows: ["help each other", "love each other"] },
    right: { title: "one another = 3+", color: "#059669", rows: ["students help", "help one another"] },
  }),

  /* 117) it الفاعل الوهمي */
  "dummy-it": cardsScene({
    cls: "dit", eyebrow: "DUMMY IT", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "إنها تمطر اليوم", titleEn: "It rains today",
    sentence: "It rains today.", translation: "إنها تمطر اليوم.",
    glosses: ["إنها", "تمطر", "اليوم"],
    strip: "It rains today.",
    cards: [
      { word: "it rains", sub: "للطقس", color: "#2563EB" },
      { word: "it is five", sub: "للساعة", color: "#F59E0B" },
      { word: "two miles", sub: "للمسافة", color: "#059669" },
      { word: "it is hard to", sub: "فاعل مؤخر", color: "#DB2777" },
    ],
  }),

  /* 118) مقارنة أكثر وأقل */
  "more-less-than": barsScene({
    cls: "mlt", eyebrow: "MORE / LESS THAN", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "أكثر إثارة من ذاك", titleEn: "More interesting than that one",
    sentence: "This book is more interesting than that one.", translation: "هذا الكتاب أكثر إثارة من ذاك.",
    glosses: ["هذا", "كتاب", "يكون", "أكثر", "إثارة", "من", "ذاك", "الواحد"],
    note: "More interesting than that one.",
    rows: [
      { label: "more interesting", pct: 85, color: "#2563EB" },
      { label: "more careful", pct: 70, color: "#F59E0B" },
      { label: "less expensive", pct: 45, color: "#059669" },
    ],
  }),

  /* 119) صفات شديدة ومعدلات */
  "extreme-adjectives": cardsScene({
    cls: "exa", eyebrow: "ABSOLUTELY / REALLY / VERY", bg: ["#FDF2F8", "#EFF6FF"],
    titleAr: "أنا منهك تماماً", titleEn: "I am absolutely exhausted",
    sentence: "I am absolutely exhausted.", translation: "أنا منهك تماماً.",
    glosses: ["أنا", "يكون", "تماماً", "منهك"],
    strip: "I am absolutely exhausted.",
    cards: [
      { word: "absolutely exhausted", sub: "منهك تماماً", color: "#DC2626" },
      { word: "really happy", sub: "سعيد حقاً", color: "#2563EB" },
      { word: "very tired", sub: "متعب جداً", color: "#F59E0B" },
      { word: "absolutely delicious", sub: "لذيذ تماماً", color: "#059669" },
    ],
  }),

  /* 120) تكوين الظروف بـ -ly */
  "adverb-formation": cardsScene({
    cls: "adv", eyebrow: "ADJECTIVE + -LY", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "أجابت بسرعة", titleEn: "She answered quickly",
    sentence: "She answered quickly.", translation: "أجابت بسرعة.",
    glosses: ["هي", "أجابت", "بسرعة"],
    strip: "She answered quickly.",
    cards: [
      { word: "quickly", sub: "بسرعة", color: "#2563EB" },
      { word: "carefully", sub: "بعناية", color: "#059669" },
      { word: "fast", sub: "بسرعة (شاذ)", color: "#F59E0B" },
      { word: "hard", sub: "بجدية (شاذ)", color: "#DB2777" },
    ],
  }),

  /* 121) روابط مزدوجة */
  correlatives: cardsScene({
    cls: "cor", eyebrow: "BOTH / EITHER / NEITHER", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "الشاي والقهوة كلاهما ساخن", titleEn: "Both tea and coffee are hot",
    sentence: "Both tea and coffee are hot.", translation: "الشاي والقهوة كلاهما ساخن.",
    glosses: ["كلاهما", "شاي", "و", "قهوة", "يكونان", "ساخنان"],
    strip: "Both tea and coffee are hot.",
    cards: [
      { word: "both...and", sub: "كلاهما و", color: "#2563EB" },
      { word: "either...or", sub: "إما أو", color: "#F59E0B" },
      { word: "neither...nor", sub: "لا هذا ولا ذاك", color: "#DC2626" },
      { word: "both reading", sub: "القراءة والكتابة", color: "#059669" },
    ],
  }),

  /* 122) so وsuch */
  "so-such": twoPanelScene({
    cls: "sos", eyebrow: "SO...THAT / SUCH...THAT", bg: ["#FDF2F8", "#EFF6FF"], badge: "!",
    titleAr: "متعب جداً فنام فوراً", titleEn: "So tired that he slept",
    sentence: "He was so tired that he slept.", translation: "كان متعباً جداً لدرجة أنه نام.",
    glosses: ["هو", "كان", "جداً", "متعباً", "لدرجة", "أنه", "نام"],
    left: { title: "so + adjective", color: "#2563EB", rows: ["so tired that", "so quickly that"] },
    right: { title: "such + noun", color: "#059669", rows: ["such a scene", "such good weather"] },
  }),

  /* 123) عندما وبينما */
  "when-while-narration": twoPanelScene({
    cls: "wwn", eyebrow: "WHILE / WHEN", bg: ["#EFF6FF", "#F5F3FF"], badge: "+",
    titleAr: "بينما كنت أغادر اتصلت", titleEn: "While I was leaving, she called",
    sentence: "While I was leaving, she called.", translation: "بينما كنت أغادر اتصلت.",
    glosses: ["بينما", "أنا", "أغادر", "هي", "اتصلت", "الآن"],
    left: { title: "while = background", color: "#2563EB", rows: ["while I was leaving", "while I was cooking"] },
    right: { title: "when = short event", color: "#059669", rows: ["when phone rang", "she called"] },
  }),

  /* 124) بحلول الوقت */
  "by-the-time": twoPanelScene({
    cls: "btt", eyebrow: "BY THE TIME...", bg: ["#FFFBEB", "#EFF6FF"], badge: "✓",
    titleAr: "بحلول وصولنا بدأ الفيلم", titleEn: "By the time we arrived, it had started",
    sentence: "By the time we arrived, the film had started.", translation: "بحلول وصولنا كان الفيلم قد بدأ.",
    glosses: ["بحلول", "الـ", "وقت", "نحن", "وصلنا", "الـ", "الفيلم", "قد", "بدأ"],
    left: { title: "by the time + past", color: "#2563EB", rows: ["by the time arrived", "by the time called"] },
    right: { title: "earlier = past perfect", color: "#059669", rows: ["film had started", "she had left"] },
  }),

  /* 125) ما لم وبشرط */
  "unless-provided": twoPanelScene({
    cls: "upr", eyebrow: "UNLESS / PROVIDED", bg: ["#FEF2F2", "#F0FDF4"], badge: "if not",
    titleAr: "ما لم تدرس فلن تنجح", titleEn: "Unless you study, you will not pass",
    sentence: "Unless you study, you will not pass.", translation: "ما لم تدرس فلن تنجح.",
    glosses: ["ما لم", "أنت", "تدرس", "أنت", "سوف", "لن", "تنجح"],
    left: { title: "unless = if not", color: "#DC2626", rows: ["unless you study", "you will not pass"] },
    right: { title: "provided that", color: "#059669", rows: ["provided that sunny", "as long as honest"] },
  }),

  /* 126) جمل مفتوحة */
  "participle-openers": cardsScene({
    cls: "par", eyebrow: "-ING OPENERS", bg: ["#EFF6FF", "#FDF2F8"],
    titleAr: "أثناء المشي رأيت قوس قزح", titleEn: "Walking home, I saw a rainbow",
    sentence: "Walking home, I saw a rainbow.", translation: "أثناء المشي إلى البيت رأيت قوس قزح.",
    glosses: ["أثناء المشي", "إلى البيت", "رأيت", "أنا", "قوس", "قزح"],
    strip: "Walking home, I saw a rainbow.",
    cards: [
      { word: "Walking home", sub: "أثناء المشي", color: "#2563EB" },
      { word: "Opening the door", sub: "عند فتح الباب", color: "#F59E0B" },
      { word: "Smiling shyly", sub: "بابتسامة خجولة", color: "#059669" },
      { word: "Having finished", sub: "بعد الانتهاء", color: "#DB2777" },
    ],
  }),

  /* 127) حروف جر الحركة */
  "movement-preps": cardsScene({
    cls: "mov", eyebrow: "INTO / ONTO / ACROSS / THROUGH", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "دخلت الغرفة", titleEn: "She went into the room",
    sentence: "She went into the room.", translation: "دخلت الغرفة.",
    glosses: ["هي", "دخلت", "إلى", "الـ", "غرفة"],
    strip: "She went into the room.",
    cards: [
      { word: "into", sub: "إلى الداخل", color: "#2563EB" },
      { word: "onto", sub: "على السطح صعوداً", color: "#F59E0B" },
      { word: "across", sub: "عبر السطح", color: "#059669" },
      { word: "through", sub: "خلال الداخل", color: "#DB2777" },
    ],
  }),

  /* 128) by وuntil */
  "by-until": twoPanelScene({
    cls: "byu", eyebrow: "BY vs UNTIL", bg: ["#FFFBEB", "#FEF2F2"], badge: "≠",
    titleAr: "أنهِه بحلول الجمعة", titleEn: "Finish it by Friday",
    sentence: "Finish it by Friday.", translation: "أنهِه بحلول الجمعة.",
    glosses: ["أنهِ", "ه", "بحلول", "الجمعة"],
    left: { title: "by = deadline", color: "#2563EB", rows: ["finish by Friday", "back by six"] },
    right: { title: "until = continues", color: "#059669", rows: ["wait until Friday", "stayed until late"] },
  }),

  /* 129) ورشة دمج الجمل */
  combining: cardsScene({
    cls: "cmb", eyebrow: "JOINING SENTENCES", bg: ["#F5F3FF", "#EFF6FF"],
    titleAr: "رغم المطر خرجنا", titleEn: "Although it rained, we went out",
    sentence: "Although it rained, we went out.", translation: "رغم المطر خرجنا.",
    glosses: ["رغم", "أمطر", "المطر", "نحن", "خرجنا", "إلى الخارج"],
    strip: "Although it rained, we went out.",
    cards: [
      { word: "because", sub: "سبب", color: "#2563EB" },
      { word: "so", sub: "نتيجة", color: "#DC2626" },
      { word: "although", sub: "تعاكس", color: "#F59E0B" },
      { word: "while", sub: "تزامن", color: "#059669" },
    ],
  }),

  /* 130) كأن */
  "as-if": twoPanelScene({
    cls: "asi", eyebrow: "AS IF / AS THOUGH", bg: ["#EFF6FF", "#FDF2F8"], badge: "~",
    titleAr: "تبدو وكأنها ستمطر", titleEn: "It looks as if it will rain",
    sentence: "It looks as if it will rain.", translation: "تبدو وكأنها ستمطر.",
    glosses: ["إنها", "تبدو", "وكأن", "إذا", "إنها", "سوف", "ستمطر"],
    left: { title: "as if", color: "#2563EB", rows: ["looks as if rain", "talks as if knew"] },
    right: { title: "as though", color: "#059669", rows: ["sounds as though", "looked as though"] },
  }),

  /* 131) جمل الوصل التعريفية */
  "relative-clauses": cardsScene({
    cls: "rel", eyebrow: "WHO / WHICH / THAT", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "الرجل الذي اتصل بك أخي", titleEn: "The man who called you is my brother",
    sentence: "The man who called you is my brother.", translation: "الرجل الذي اتصل بك هو أخي.",
    glosses: ["الـ", "الرجل", "الذي", "اتصل", "بك", "يكون", "ـي", "أخي"],
    strip: "The man who called you is my brother.",
    cards: [
      { word: "who", sub: "للأشخاص", color: "#2563EB" },
      { word: "which", sub: "للأشياء", color: "#059669" },
      { word: "that", sub: "للاثنين تعريفياً", color: "#F59E0B" },
      { word: "who passed", sub: "الذين نجحوا", color: "#DB2777" },
    ],
  }),

  /* 132) روتين يومي */
  "routines-two": cardsScene({
    cls: "rou", eyebrow: "DAILY ROUTINE AGAIN", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "أستيقظ في السادسة كل يوم", titleEn: "I wake up at six every day",
    sentence: "I wake up at six every day.", translation: "أستيقظ في السادسة كل يوم.",
    glosses: ["أنا", "أستيقظ", "مبكراً", "في", "السادسة", "كل", "يوم"],
    strip: "I wake up at six every day.",
    cards: [
      { word: "wake up", sub: "يستيقظ", color: "#2563EB" },
      { word: "get up", sub: "ينهض من الفراش", color: "#F59E0B" },
      { word: "dress up", sub: "يرتدي أنيقاً", color: "#059669" },
      { word: "hang up", sub: "ينهي المكالمة", color: "#DB2777" },
    ],
  }),

  /* 133) كلام على الهاتف */
  "communication-phrasals": cardsScene({
    cls: "com", eyebrow: "ON THE PHONE", bg: ["#FFFBEB", "#EFF6FF"],
    titleAr: "سأعاود الاتصال بعد الغداء", titleEn: "I will call back after lunch",
    sentence: "I will call back after lunch.", translation: "سأعاود الاتصال بعد الغداء.",
    glosses: ["أنا", "سأ", "أعاود", "الاتصال", "بعد", "الغداء"],
    strip: "I will call back after lunch.",
    cards: [
      { word: "call back", sub: "يعاود الاتصال", color: "#2563EB" },
      { word: "speak up", sub: "صوت أعلى", color: "#F59E0B" },
      { word: "write down", sub: "يدوّن", color: "#059669" },
      { word: "hang on", sub: "ينتظر هاتفياً", color: "#DB2777" },
    ],
  }),

  /* 134) على الطريق */
  "travel-phrasals": cardsScene({
    cls: "trv", eyebrow: "TRAVEL VERBS", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "انطلقنا مبكراً في الصباح", titleEn: "We set off early in the morning",
    sentence: "We set off early in the morning.", translation: "انطلقنا مبكراً في الصباح.",
    glosses: ["نحن", "انطلقنا", "الآن", "مبكراً", "في", "الـ", "صباح"],
    strip: "We set off early in the morning.",
    cards: [
      { word: "set off", sub: "ينطلق", color: "#2563EB" },
      { word: "get on", sub: "يركب وسيلة نقل", color: "#F59E0B" },
      { word: "get off", sub: "ينزل من الوسيلة", color: "#059669" },
      { word: "check in", sub: "يسجّل الوصول", color: "#DB2777" },
    ],
  }),

  /* 135) في البيت */
  "home-phrasals": cardsScene({
    cls: "hom", eyebrow: "AROUND THE HOUSE", bg: ["#F0FDF4", "#EFF6FF"],
    titleAr: "شغّل النور من فضلك", titleEn: "Please switch on the light",
    sentence: "Please switch on the light.", translation: "شغّل النور من فضلك.",
    glosses: ["من فضلك", "شغّل", "الآن", "الـ", "نور"],
    strip: "Please switch on the light.",
    cards: [
      { word: "switch on", sub: "يشغّل", color: "#2563EB" },
      { word: "clean up", sub: "ينظّف ويرتب", color: "#059669" },
      { word: "tidy up", sub: "يرتب", color: "#F59E0B" },
      { word: "lock up", sub: "يقفل بإحكام", color: "#DB2777" },
    ],
  }),

  /* 136) أفعال العمل */
  "work-phrasals": cardsScene({
    cls: "wrk", eyebrow: "WORKING VERBS", bg: ["#EFF6FF", "#F5F3FF"],
    titleAr: "ينفّذون الخطة بعناية", titleEn: "They carry out the plan carefully",
    sentence: "They carry out the plan carefully.", translation: "ينفّذون الخطة بعناية.",
    glosses: ["هم", "ينفّذون", "الآن", "الـ", "خطة", "بعناية"],
    strip: "They carry out the plan carefully.",
    cards: [
      { word: "carry out", sub: "ينفّذ", color: "#2563EB" },
      { word: "put off", sub: "يؤجّل", color: "#DC2626" },
      { word: "set up", sub: "يجهّز ويؤسس", color: "#059669" },
      { word: "see to", sub: "يتولى", color: "#F59E0B" },
    ],
  }),

  /* 137) صحتك أولاً */
  "health-phrasals": cardsScene({
    cls: "hea", eyebrow: "HEALTH VERBS", bg: ["#F0FDF4", "#FEF2F2"],
    titleAr: "سيتعافى من الإنفلونزا قريباً", titleEn: "He will get over the flu soon",
    sentence: "He will get over the flu soon.", translation: "سيتعافى من الإنفلونزا قريباً.",
    glosses: ["هو", "سيتعافى", "الآن", "من", "الـ", "إنفلونزا", "قريباً"],
    strip: "He will get over the flu soon.",
    cards: [
      { word: "get over", sub: "يتعافى من", color: "#059669" },
      { word: "work out", sub: "يتمرن", color: "#2563EB" },
      { word: "cut down on", sub: "يقلل من", color: "#F59E0B" },
      { word: "look after", sub: "يعتني بـ", color: "#DB2777" },
    ],
  }),

  /* 138) مالك في جيبك */
  "money-phrasals": cardsScene({
    cls: "mon", eyebrow: "MONEY VERBS", bg: ["#FFFBEB", "#F0FDF4"],
    titleAr: "سأردّ المال غداً", titleEn: "I will pay back the money tomorrow",
    sentence: "I will pay back the money tomorrow.", translation: "سأردّ المال غداً.",
    glosses: ["أنا", "سأ", "أدفع", "رداً", "الـ", "مال", "غداً"],
    strip: "I will pay back the money tomorrow.",
    cards: [
      { word: "pay back", sub: "يردّ الدين", color: "#2563EB" },
      { word: "save up", sub: "يدّخر", color: "#059669" },
      { word: "pay off", sub: "يسدد كاملاً", color: "#F59E0B" },
      { word: "take out", sub: "يقترض/يسحب", color: "#DB2777" },
    ],
  }),

  /* 139) بيننا وبينهم */
  "relationship-phrasals": cardsScene({
    cls: "rel2", eyebrow: "RELATIONSHIP VERBS", bg: ["#FDF2F8", "#EFF6FF"],
    titleAr: "يتوافقان جيداً معاً", titleEn: "They get along very well together",
    sentence: "They get along very well together.", translation: "يتوافقان جيداً معاً.",
    glosses: ["هم", "يتوافقان", "توافقاً", "جداً", "جيداً", "معاً"],
    strip: "They get along very well together.",
    cards: [
      { word: "get along", sub: "يتوافق", color: "#059669" },
      { word: "fall out", sub: "يتشاجر", color: "#DC2626" },
      { word: "make up", sub: "يتصالح", color: "#2563EB" },
      { word: "split up", sub: "ينفصل", color: "#F59E0B" },
    ],
  }),

  /* 140) الوقت يمضي */
  "time-phrasals": cardsScene({
    cls: "tim", eyebrow: "TIME VERBS", bg: ["#EFF6FF", "#FFFBEB"],
    titleAr: "ينفد وقتنا كل صباح", titleEn: "We run out of time every morning",
    sentence: "We run out of time every morning.", translation: "ينفد وقتنا كل صباح.",
    glosses: ["نحن", "ينفد", "منا", "الوقت", "كل", "صباح", "اليوم"],
    strip: "We run out of time every morning.",
    cards: [
      { word: "run out of", sub: "ينفد من", color: "#DC2626" },
      { word: "hurry up", sub: "يسرع", color: "#F59E0B" },
      { word: "catch up with", sub: "يلحق بـ", color: "#2563EB" },
      { word: "slow down", sub: "يبطئ", color: "#059669" },
    ],
  }),

  /* 141) سماء متغيرة */
  "weather-phrasals": cardsScene({
    cls: "wea", eyebrow: "WEATHER VERBS", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "ستصفو السماء بعد المطر", titleEn: "The sky will clear up after rain",
    sentence: "The sky will clear up after rain.", translation: "ستصفو السماء بعد المطر.",
    glosses: ["الـ", "السماء", "سوف", "تصفو", "الآن", "بعد", "المطر"],
    strip: "The sky will clear up after rain.",
    cards: [
      { word: "clear up", sub: "تصفو السماء", color: "#2563EB" },
      { word: "calm down", sub: "تهدأ", color: "#059669" },
      { word: "blow over", sub: "تمر العاصفة", color: "#F59E0B" },
      { word: "warm up", sub: "يدفأ الطقس", color: "#DB2777" },
    ],
  }),

  /* 142) في الاجتماعات */
  "business-phrasals": cardsScene({
    cls: "bus", eyebrow: "MEETING VERBS", bg: ["#F5F3FF", "#EFF6FF"],
    titleAr: "اطرح الميزانية اليوم", titleEn: "Please bring up the budget today",
    sentence: "Please bring up the budget today.", translation: "اطرح الميزانية اليوم من فضلك.",
    glosses: ["من فضلك", "اطرح", "الآن", "الـ", "ميزانية", "اليوم"],
    strip: "Please bring up the budget today.",
    cards: [
      { word: "bring up", sub: "يطرح موضوعاً", color: "#2563EB" },
      { word: "expand on", sub: "يتوسع في الشرح", color: "#F59E0B" },
      { word: "come up with", sub: "يتوصل إلى فكرة", color: "#059669" },
      { word: "go over", sub: "يراجع", color: "#DB2777" },
    ],
  }),

  /* 143) مشاعرنا اليومية */
  "emotion-phrasals": cardsScene({
    cls: "emo", eyebrow: "FEELING VERBS", bg: ["#FDF2F8", "#FFFBEB"],
    titleAr: "قصة جيدة ترفع معنويات الجميع", titleEn: "A good story cheers up everyone",
    sentence: "A good story will cheer up everyone.", translation: "قصة جيدة سترفع معنويات الجميع.",
    glosses: ["قصة", "جيدة", "جميلة", "سوف", "ترفع", "معنويات", "الجميع"],
    strip: "A good story will cheer up everyone.",
    cards: [
      { word: "cheer up", sub: "يرفع المعنويات", color: "#F59E0B" },
      { word: "calm down", sub: "يهدأ", color: "#059669" },
      { word: "break down", sub: "ينهار", color: "#DC2626" },
      { word: "light up", sub: "يشرق الوجه", color: "#2563EB" },
    ],
  }),

  /* 144) افصل بينهما */
  "separable-mastery": twoPanelScene({
    cls: "sep", eyebrow: "SPLIT WITH PRONOUNS", bg: ["#EFF6FF", "#FDF2F8"], badge: "it",
    titleAr: "أطفئ النور من فضلك", titleEn: "Please turn off the light",
    sentence: "Please turn off the light.", translation: "أطفئ النور من فضلك.",
    glosses: ["من فضلك", "أطفئ", "الآن", "الـ", "نور"],
    left: { title: "turn it off", color: "#2563EB", rows: ["turn it off", "put it on"] },
    right: { title: "with full nouns", color: "#059669", rows: ["turn off the light", "pick up the book"] },
  }),

  /* 145) تعبيرات اصطلاحية */
  "idioms-two": cardsScene({
    cls: "idi", eyebrow: "IDIOMS AGAIN", bg: ["#FEF2F2", "#EFF6FF"],
    titleAr: "سأذاكر بجد قبل الامتحان", titleEn: "I will hit the books before the exam",
    sentence: "I will hit the books before the exam.", translation: "سأذاكر بجد قبل الامتحان.",
    glosses: ["أنا", "سأذاكر", "بجد", "قبل", "الـ", "امتحان", "اليوم", "غداً"],
    strip: "I will hit the books before the exam.",
    cards: [
      { word: "hit the books", sub: "يذاكر بجد", color: "#2563EB" },
      { word: "break the ice", sub: "يكسر الجليد", color: "#F59E0B" },
      { word: "spill the beans", sub: "يفشي السر", color: "#DC2626" },
      { word: "once in a blue moon", sub: "نادراً ما", color: "#059669" },
    ],
  }),

  /* 146) لنناقش الأمر */
  "discussion-phrasals": cardsScene({
    cls: "dis", eyebrow: "DISCUSSION VERBS", bg: ["#EFF6FF", "#F0FDF4"],
    titleAr: "أشر إلى الخطأ الرئيسي", titleEn: "Please point out the main mistake",
    sentence: "Please point out the main mistake.", translation: "أشر إلى الخطأ الرئيسي من فضلك.",
    glosses: ["من فضلك", "أشر", "إلى", "الـ", "رئيسي", "الخطأ"],
    strip: "Please point out the main mistake.",
    cards: [
      { word: "point out", sub: "يشير إلى", color: "#2563EB" },
      { word: "look into", sub: "يحقق في", color: "#059669" },
      { word: "talk over", sub: "يناقش", color: "#F59E0B" },
      { word: "bring up", sub: "يطرح موضوعاً", color: "#DB2777" },
    ],
  }),

  /* 147) مراجعة الأفعال المركبة */
  "phrasal-review": cardsScene({
    cls: "rev", eyebrow: "PHRASAL REVIEW", bg: ["#F0FDF4", "#FFFBEB"],
    titleAr: "سنكتشف الحقيقة قريباً", titleEn: "We will find out the truth soon",
    sentence: "We will find out the truth soon.", translation: "سنكتشف الحقيقة قريباً.",
    glosses: ["نحن", "سوف", "نكتشف", "الآن", "الـ", "حقيقة", "قريباً"],
    strip: "We will find out the truth soon.",
    cards: [
      { word: "find out", sub: "يكتشف", color: "#2563EB" },
      { word: "run out of", sub: "ينفد من", color: "#DC2626" },
      { word: "look forward to", sub: "يتطلع إلى", color: "#059669" },
      { word: "give up", sub: "يتخلى عن", color: "#F59E0B" },
    ],
  }),
};

/** أسماء الأنيميشنات المتاحة (للتشخيص) */
export const SCENE_IDS = Object.keys(SCENES);

/** إرجاع مشهد مع بديل آمن */
export function getScene(id) {
  return SCENES[id] || SCENES["present-simple"];
}
