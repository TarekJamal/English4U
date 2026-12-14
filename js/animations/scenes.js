/* ==========================================================================
   Lingua — Animation Library (SVG scenes)
   كل مشهد مرسوم يدوياً بـ SVG، وحركته موصوفة كخطوات زمنية تُنفّذ عبر
   Web Animations API داخل player.js. لا توجد أي مكتبات خارجية.
   ========================================================================== */

/** اختصار: خطوة حركة */
const step = (at, target, keyframes, options = {}) => ({ at, target, keyframes, options });

export const SCENES = {
  /* ----------------------------------------------------------------------
     1) المضارع البسيط — شروق الشمس وغروبها
     الفكرة: حدث يتكرر كل يوم، وليس حدثاً يقع الآن.
     ---------------------------------------------------------------------- */
  "present-simple": {
    title: { ar: "الشمس تشرق كل يوم", en: "The sun rises every day" },
    sentence: "The sun rises in the east.",
    translation: "تشرق الشمس من الشرق.",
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
};

/** أسماء الأنيميشنات المتاحة (للتشخيص) */
export const SCENE_IDS = Object.keys(SCENES);

/** إرجاع مشهد مع بديل آمن */
export function getScene(id) {
  return SCENES[id] || SCENES["present-simple"];
}
