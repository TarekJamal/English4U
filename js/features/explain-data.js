/* ==========================================================================
   Lingua — Structured Explanations
   شرح مُقسّم إلى خطوات قصيرة، بمحتوى ثنائي اللغة، جداول، وتنبيهات.
   الوحدات الاثنتا عشرة تستخدم هذا التنسيق، ويمكن إضافة وحدات جديدة لاحقاً.
   ========================================================================== */

export const EXPLAIN_STEPS = {
  u01: [
    {
      kicker: { ar: "الفكرة", en: "The idea" },
      title: { ar: "زمن العادة والحقيقة", en: "Habits, facts and routines" },
      body: {
        ar: "نستخدم المضارع البسيط لما يحدث **بانتظام** أو يكون **صحيحاً دائماً** — لا لما يحدث أمامك الآن.\n• عادة: I drink tea every morning.\n• حقيقة: Water boils at 100°C.\n• جدول: The train leaves at 6.",
        en: "Use the present simple for what happens **regularly** or is **always true** — not for what is happening right now.\n• Habit: I drink tea every morning.\n• Fact: Water boils at 100°C.\n• Timetable: The train leaves at 6.",
      },
      callout: {
        tone: "tip",
        title: { ar: "اختبار سريع", en: "Quick test" },
        text: {
          ar: "لو استطعت إضافة now أو at the moment فالأرجح أنك تحتاج المضارع المستمر.",
          en: "If you can add now or at the moment, you probably need the present continuous.",
        },
      },
    },
    {
      kicker: { ar: "الصيغة", en: "Form" },
      title: { ar: "الفعل كما هو… و s للغائب", en: "Base verb, plus -s for he / she / it" },
      body: {
        ar: "الفعل يبقى في شكله الأساسي مع I / you / we / they، ونضيف **-s** مع he / she / it فقط.\n• I work — you work — we work — they work\n• He works — she works — it works",
        en: "The verb stays in its base form with I / you / we / they, and takes **-s** with he / she / it only.\n• I work — you work — we work — they work\n• He works — she works — it works",
      },
      formula: [
        { text: "work", tone: "base" },
        { text: "→", tone: "arrow" },
        { text: "works", tone: "blue" },
      ],
      formulaSpeak: "he works",
      table: {
        head: { ar: ["الفاعل", "الشكل", "مثال"], en: ["Subject", "Form", "Example"] },
        rows: [
          ["I / you / we / they", "base verb", "They work."],
          ["he / she / it", "base verb + s", "She works."],
        ],
        caption: {
          ar: "الـ s تتعلق بالفاعل، وليس بجنس المتكلم.",
          en: "The -s follows the subject; it has nothing to do with the speaker's gender.",
        },
      },
      examples: [
        { en: "She works from home on Mondays.", ar: "تعمل من المنزل أيام الاثنين." },
        { en: "They live near the station.", ar: "يسكنون قرب المحطة." },
      ],
    },
    {
      kicker: { ar: "النفي", en: "Negative" },
      title: { ar: "don't و doesn't", en: "don't and doesn't" },
      body: {
        ar: "النفي يحتاج فعلاً مساعداً: **don't** مع I / you / we / they، و**doesn't** مع he / she / it، ثم يعود الفعل إلى أصله.\n• I don't work late.\n• She doesn't work on Fridays.",
        en: "Negatives need an auxiliary: **don't** with I / you / we / they, and **doesn't** with he / she / it. The main verb returns to its base form.\n• I don't work late.\n• She doesn't work on Fridays.",
      },
      formula: [
        { text: "subject", tone: "base" },
        { text: "don't / doesn't", tone: "amber" },
        { text: "base verb", tone: "blue" },
      ],
      formulaSpeak: "She doesn't work",
      examples: [
        { en: "I don't drink coffee after five.", ar: "لا أشرب القهوة بعد الخامسة." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "خطأ شائع", en: "Common mistake" },
        text: {
          ar: "She doesn't works ✗ — الصواب She doesn't work ✓",
          en: "She doesn't works ✗ — the correct form is She doesn't work ✓",
        },
      },
    },
    {
      kicker: { ar: "السؤال", en: "Question" },
      title: { ar: "Do و Does في البداية", en: "Do and Does come first" },
      body: {
        ar: "قدّم **do / does** قبل الفاعل، وأعد الفعل إلى أصله.\n• Do you work here?\n• Does she work here?",
        en: "Move **do / does** in front of the subject, and put the main verb back in its base form.\n• Do you work here?\n• Does she work here?",
      },
      formula: [
        { text: "Do / Does", tone: "amber" },
        { text: "subject", tone: "base" },
        { text: "base verb", tone: "blue" },
        { text: "?", tone: "arrow" },
      ],
      formulaSpeak: "Does she work here",
      examples: [
        { en: "Do they live near the station?", ar: "هل يسكنون قرب المحطة؟" },
      ],
      callout: {
        tone: "tip",
        title: { ar: "إجابة قصيرة", en: "Short answer" },
        text: {
          ar: "Yes, I do. / No, she doesn't.",
          en: "Yes, I do. / No, she doesn't.",
        },
      },
    },
    {
      kicker: { ar: "الكلمات الدالة", en: "Markers" },
      title: { ar: "إشارات تختار المضارع البسيط", en: "Signals that select the present simple" },
      body: {
        ar: "• always, usually, often, sometimes, never\n• every day, every week, once a month\n• on Mondays, at weekends",
        en: "• always, usually, often, sometimes, never\n• every day, every week, once a month\n• on Mondays, at weekends",
      },
      examples: [
        { en: "The sun rises in the east.", ar: "تشرق الشمس من الشرق." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "لا تخلط اللحظة بالعادة", en: "Don't mix now with habit" },
        text: {
          ar: "لحدث يجري الآن قل I am working now، وليس I work now.",
          en: "For something happening now, say I am working now, not I work now.",
        },
      },
    },
  ],

  u02: [
    {
      kicker: { ar: "الآن", en: "Now" },
      title: { ar: "فعل في منتصف الحدوث", en: "An action in progress" },
      body: {
        ar: "نستخدم المضارع المستمر لشيء يحدث **الآن** أو حول هذه الفترة، ولم ينتهِ بعد.\n• I am working.\n• She is reading.\n• They are playing.",
        en: "Use the present continuous for something happening **now** or around this period, and not finished yet.\n• I am working.\n• She is reading.\n• They are playing.",
      },
      formula: [
        { text: "am / is / are", tone: "amber" },
        { text: "verb", tone: "base" },
        { text: "+ ing", tone: "blue" },
      ],
      formulaSpeak: "She is reading",
      examples: [
        { en: "She is running in the park right now.", ar: "هي تجري في الحديقة الآن." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "التركيز", en: "Focus" },
        text: {
          ar: "المستمر يركز على العملية الجارية، لا على النتيجة.",
          en: "The continuous focuses on the action in progress, not on the result.",
        },
      },
    },
    {
      kicker: { ar: "الفرق", en: "Contrast" },
      title: { ar: "دائم أم مؤقت؟", en: "Permanent or temporary?" },
      body: {
        ar: "البسيط يصف ما هو ثابت أو متكرر، والمستمر يصف ما هو مؤقت أو جارٍ الآن.",
        en: "The simple describes what is permanent or repeated; the continuous describes what is temporary or happening now.",
      },
      table: {
        head: { ar: ["المضارع البسيط", "المضارع المستمر"], en: ["Present simple", "Present continuous"] },
        rows: [
          ["I work in a bank.", "I am working on a report."],
          ["She works at a bank.", "She is working on a new project."],
          ["The film starts at 9.", "I'm meeting Sara at six."],
        ],
        caption: {
          ar: "البسيط للثابت والمتكرر، والمستمر للآن أو المؤقت.",
          en: "Simple for permanent and repeated; continuous for now or temporary.",
        },
      },
      examples: [
        { en: "I usually drink coffee, but today I'm drinking tea.", ar: "عادةً أشرب القهوة، لكنني اليوم أشرب الشاي." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "الكلمة تحدد الزمن", en: "The marker chooses the tense" },
        text: {
          ar: "now → مستمر، و every day → بسيط.",
          en: "now points to the continuous; every day points to the simple.",
        },
      },
    },
    {
      kicker: { ar: "النفي والسؤال", en: "Negative & question" },
      title: { ar: "not بعد be، و be في البداية", en: "not after be, be at the front" },
      body: {
        ar: "أضف **not** بعد am / is / are للنفي، وقدّمها للسؤال.\n• He isn't listening.\n• Are you listening?",
        en: "Put **not** after am / is / are for negatives, and move them to the front for questions.\n• He isn't listening.\n• Are you listening?",
      },
      formula: [
        { text: "am / is / are", tone: "amber" },
        { text: "not", tone: "violet" },
        { text: "verb + ing", tone: "blue" },
      ],
      formulaSpeak: "He isn't listening",
      examples: [
        { en: "It isn't raining anymore.", ar: "لم تعد تمطر." },
      ],
    },
    {
      kicker: { ar: "المؤقت والترتيبات", en: "Temporary & arrangements" },
      title: { ar: "موقف مؤقت أو موعد مؤكد", en: "A temporary situation or a fixed arrangement" },
      body: {
        ar: "يغطي المستمر أيضاً المواقف المؤقتة، والترتيبات المستقبلية المؤكدة.\n• She is staying with us this week.\n• I'm meeting Sara at six.",
        en: "The continuous also covers temporary situations and fixed future arrangements.\n• She is staying with us this week.\n• I'm meeting Sara at six.",
      },
      examples: [
        { en: "They are staying with us this week.", ar: "يقيمون معنا هذا الأسبوع." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "ترتيب مؤكد", en: "A real arrangement" },
        text: {
          ar: "الترتيب المؤكد يعني اتفاقاً فعلياً مع شخص وموعد، وليس مجرد نية.",
          en: "A fixed arrangement means an actual agreement with a person and a time, not just an intention.",
        },
      },
    },
    {
      kicker: { ar: "أفعال الحالة", en: "Stative verbs" },
      title: { ar: "أفعال لا تحب ing", en: "Verbs that avoid -ing" },
      body: {
        ar: "أفعال مثل **know, like, want, need, believe, understand** تبقى في البسيط.\n• I know the answer.\n• She wants a coffee.",
        en: "Verbs such as **know, like, want, need, believe, understand** normally stay in the simple form.\n• I know the answer.\n• She wants a coffee.",
      },
      examples: [
        { en: "I know the answer.", ar: "أعرف الإجابة." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "خطأ شائع", en: "Common mistake" },
        text: {
          ar: "I am knowing ✗ — I know ✓ / She is wanting ✗ — She wants ✓",
          en: "I am knowing ✗ — I know ✓ / She is wanting ✗ — She wants ✓",
        },
      },
    },
    {
      kicker: { ar: "الإملاء", en: "Spelling" },
      title: { ar: "كيف نضيف ing؟", en: "How to add -ing" },
      body: {
        ar: "• run ← running (نضاعف الحرف الأخير)\n• sit ← sitting\n• make ← making (نحذف e)\n• lie ← lying",
        en: "• run → running (double the final consonant)\n• sit → sitting\n• make → making (drop the e)\n• lie → lying",
      },
      callout: {
        tone: "warn",
        title: { ar: "لا تكتب", en: "Don't write" },
        text: {
          ar: "makeing ✗ — making ✓، و runing ✗ — running ✓",
          en: "makeing ✗ — making ✓, and runing ✗ — running ✓",
        },
      },
    },
  ],

  u03: [
    {
      kicker: { ar: "زاويتان", en: "Two angles" },
      title: { ar: "لا يتنافسان، بل يكملان", en: "Not rivals — two views" },
      body: {
        ar: "البسيط يصف ما يحدث بانتظام أو بشكل دائم، والمستمر يصف ما يحدث الآن أو في فترة مؤقتة.\n• I usually walk to work.\n• Today I'm taking a taxi.",
        en: "The simple describes what happens regularly or permanently; the continuous describes what is happening now or for a temporary period.\n• I usually walk to work.\n• Today I'm taking a taxi.",
      },
      examples: [
        { en: "She works at a bank.", ar: "تعمل في بنك." },
        { en: "She is working on a new project this month.", ar: "تعمل على مشروع جديد هذا الشهر." },
      ],
    },
    {
      kicker: { ar: "كيف تختار؟", en: "How to choose" },
      title: { ar: "اسأل: عادة أم لحظة؟", en: "Ask: habit or moment?" },
      body: {
        ar: "الكلمات الدالة تكشف الزمن غالباً قبل أن تفكر في القاعدة.",
        en: "Time markers often reveal the tense before you even think about the rule.",
      },
      table: {
        head: { ar: ["السؤال", "الزمن", "مثال"], en: ["Question", "Tense", "Example"] },
        rows: [
          ["Every day?", "present simple", "I walk to work."],
          ["Right now?", "present continuous", "I'm taking a taxi."],
          ["This week only?", "present continuous", "She's working on a project."],
          ["A timetable?", "present simple", "The film starts at 9."],
        ],
        caption: {
          ar: "usually و every day يختاران البسيط، و now و today يختاران المستمر.",
          en: "usually and every day select the simple; now and today select the continuous.",
        },
      },
    },
    {
      kicker: { ar: "في جملة واحدة", en: "In one sentence" },
      title: { ar: "الاثنان معاً في نفس الجملة", en: "Both tenses together" },
      body: {
        ar: "من الطبيعي أن يجتمع الزمنان في جملة واحدة: خلفية دائمة، ثم استثناء في اللحظة.\n• I usually drink coffee, but today I'm drinking tea.",
        en: "It is natural to use both tenses in one sentence: a permanent background, then an exception right now.\n• I usually drink coffee, but today I'm drinking tea.",
      },
      examples: [
        { en: "I usually walk to work, but today I'm taking a taxi.", ar: "عادةً أمشي إلى العمل، لكنني اليوم أستقل سيارة أجرة." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "لاحظ", en: "Notice" },
        text: {
          ar: "usually مع البسيط، و today مع المستمر — نفس الجملة، زمنان.",
          en: "usually with the simple, today with the continuous — one sentence, two tenses.",
        },
      },
    },
    {
      kicker: { ar: "لمسة متقدمة", en: "A finer point" },
      title: { ar: "always + المستمر = انزعاج", en: "always + continuous = annoyance" },
      body: {
        ar: "always مع المستمر لا تعني «دائماً» فقط، بل تعبّر عن انزعاج من عادة متكررة.\n• He's always losing his keys!",
        en: "always with the continuous does not simply mean always; it expresses annoyance about a repeated habit.\n• He's always losing his keys!",
      },
      examples: [
        { en: "He's always losing his keys!", ar: "إنه يفقد مفاتيحه دائماً!" },
      ],
      callout: {
        tone: "tip",
        title: { ar: "قارن", en: "Compare" },
        text: {
          ar: "He always loses his keys. (حقيقة) / He's always losing his keys! (انزعاج)",
          en: "He always loses his keys. (a fact) / He's always losing his keys! (annoyance)",
        },
      },
    },
    {
      kicker: { ar: "القاعدة الذهبية", en: "Golden rule" },
      title: { ar: "أفعال الحالة تبقى بسيطة", en: "State verbs stay simple" },
      body: {
        ar: "إذا كان الفعل «حالة» مثل **know, like, want, need, believe** فالأرجح أنه مضارع بسيط، حتى لو كان الكلام عن اللحظة.\n• I know the answer.\n• She wants a coffee.",
        en: "If the verb describes a state — **know, like, want, need, believe** — it usually stays in the simple form, even about right now.\n• I know the answer.\n• She wants a coffee.",
      },
      callout: {
        tone: "warn",
        title: { ar: "تحذير", en: "Warning" },
        text: {
          ar: "I am knowing ✗ / I am wanting ✗ — استخدم البسيط.",
          en: "I am knowing ✗ / I am wanting ✗ — use the simple form.",
        },
      },
    },
  ],

  u04: [
    {
      kicker: { ar: "الفكرة", en: "The idea" },
      title: { ar: "فعل بدأ وانتهى", en: "Started and finished" },
      body: {
        ar: "الماضي البسيط يصف فعلاً بدأ وانتهى في الماضي، وغالباً نعرف متى حدث.\n• I visited my grandmother yesterday.\n• They moved here in 2022.",
        en: "The past simple describes an action that started and finished in the past, usually at a known time.\n• I visited my grandmother yesterday.\n• They moved here in 2022.",
      },
      examples: [
        { en: "I visited my grandmother yesterday.", ar: "زرت جدتي أمس." },
      ],
    },
    {
      kicker: { ar: "الأفعال المنتظمة", en: "Regular verbs" },
      title: { ar: "أضف ed… مع قواعد إملاء", en: "Add -ed… with spelling rules" },
      body: {
        ar: "مع الأفعال المنتظمة نضيف **-ed** إلى الفعل.\n• work ← worked — visit ← visited — play ← played\n• stop ← stopped (نضاعف الحرف)\n• study ← studied (y تصبح i)\n• live ← lived (نحذف e)",
        en: "Regular verbs take **-ed**.\n• work → worked — visit → visited — play → played\n• stop → stopped (double the consonant)\n• study → studied (y becomes i)\n• live → lived (drop the e)",
      },
      formula: [
        { text: "work", tone: "base" },
        { text: "+ ed", tone: "blue" },
        { text: "→", tone: "arrow" },
        { text: "worked", tone: "blue" },
      ],
      formulaSpeak: "worked",
      examples: [
        { en: "She visited her aunt last weekend.", ar: "زارت عمتها نهاية الأسبوع الماضي." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "إملاء", en: "Spelling" },
        text: {
          ar: "stop ← stopped، وليس stoped.",
          en: "stop → stopped, never stoped.",
        },
      },
    },
    {
      kicker: { ar: "الأفعال الشاذة", en: "Irregular verbs" },
      title: { ar: "احفظ الشكل الثاني", en: "Learn the second form" },
      body: {
        ar: "بعض الأفعال لا تأخذ ed، ولها شكل خاص يجب حفظه.",
        en: "Some verbs do not take -ed; they have their own past form to memorise.",
      },
      table: {
        head: { ar: ["الأصل", "الماضي", "مثال"], en: ["Base", "Past", "Example"] },
        rows: [
          ["go", "went", "We went home."],
          ["buy", "bought", "She bought a phone."],
          ["see", "saw", "I saw him."],
          ["have", "had", "They had lunch."],
          ["make", "made", "He made a cake."],
        ],
        caption: {
          ar: "الشكل الثاني هو الماضي، ويُحفظ بالتكرار والاستماع.",
          en: "The second form is the past; learn it through repetition and listening.",
        },
      },
      examples: [
        { en: "She bought a new phone last week.", ar: "اشترت هاتفاً جديداً الأسبوع الماضي." },
      ],
    },
    {
      kicker: { ar: "النفي", en: "Negative" },
      title: { ar: "didn't + الفعل الأصلي", en: "didn't + base verb" },
      body: {
        ar: "النفي يستخدم **didn't** ثم الفعل الأصلي، بغض النظر عن نوع الفعل.\n• I didn't see him.\n• We didn't watch the match.",
        en: "Negatives use **didn't** followed by the base verb, whatever the verb type.\n• I didn't see him.\n• We didn't watch the match.",
      },
      formula: [
        { text: "didn't", tone: "violet" },
        { text: "base verb", tone: "blue" },
      ],
      formulaSpeak: "I didn't see him",
      examples: [
        { en: "We didn't watch the match.", ar: "لم نشاهد المباراة." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "خطأ شائع", en: "Common mistake" },
        text: {
          ar: "I didn't saw ✗ — I didn't see ✓",
          en: "I didn't saw ✗ — I didn't see ✓",
        },
      },
    },
    {
      kicker: { ar: "السؤال والكلمات", en: "Questions & markers" },
      title: { ar: "Did + فاعل + فعل أصلي", en: "Did + subject + base verb" },
      body: {
        ar: "السؤال يبدأ بـ **Did** ثم الفاعل ثم الفعل الأصلي.\n• Did you call your mother?\n• Did they finish the report?",
        en: "Questions start with **Did**, then the subject, then the base verb.\n• Did you call your mother?\n• Did they finish the report?",
      },
      formula: [
        { text: "Did", tone: "violet" },
        { text: "subject", tone: "base" },
        { text: "base verb", tone: "blue" },
        { text: "?", tone: "arrow" },
      ],
      formulaSpeak: "Did you call your mother",
      examples: [
        { en: "Did you finish the report?", ar: "هل أنهيت التقرير؟" },
      ],
      callout: {
        tone: "tip",
        title: { ar: "كلمات دالة", en: "Time markers" },
        text: {
          ar: "yesterday, last night, last week, two days ago, in 2019.",
          en: "yesterday, last night, last week, two days ago, in 2019.",
        },
      },
    },
  ],

  u05: [
    {
      kicker: { ar: "الفكرة", en: "The idea" },
      title: { ar: "كان في منتصف الحدوث", en: "In the middle of happening" },
      body: {
        ar: "الماضي المستمر يصف فعلاً كان في منتصف الحدوث في لحظة معينة من الماضي.\n• At 8 p.m. I was cooking dinner.\n• They were playing football at noon.",
        en: "The past continuous describes an action that was in the middle of happening at a particular past moment.\n• At 8 p.m. I was cooking dinner.\n• They were playing football at noon.",
      },
      formula: [
        { text: "was / were", tone: "amber" },
        { text: "verb", tone: "base" },
        { text: "+ ing", tone: "blue" },
      ],
      formulaSpeak: "I was cooking dinner",
      examples: [
        { en: "At 8 p.m. I was cooking dinner.", ar: "في الثامنة مساءً كنت أطبخ العشاء." },
      ],
    },
    {
      kicker: { ar: "الخلفية والمقاطعة", en: "Background & interruption" },
      title: { ar: "while للطويل، when للقصير", en: "while for the long, when for the short" },
      body: {
        ar: "أهم استخدام: حدث طويل كان يجري، ثم قاطعه حدث قصير في الماضي البسيط.\n• She was walking home when it started to rain.\n• While I was cooking, the phone rang.",
        en: "Its most useful job: a longer action in progress is interrupted by a shorter action in the past simple.\n• She was walking home when it started to rain.\n• While I was cooking, the phone rang.",
      },
      table: {
        head: { ar: ["الرابط", "الزمن", "الدور"], en: ["Link", "Tense", "Role"] },
        rows: [
          ["while", "past continuous", "the long background"],
          ["when", "past simple", "the short interruption"],
        ],
        caption: {
          ar: "الخلفية الطويلة تأخذ while + المستمر، والمقاطعة القصيرة تأخذ when + البسيط.",
          en: "The long background takes while + continuous; the short interruption takes when + simple.",
        },
      },
      formula: [
        { text: "while", tone: "violet" },
        { text: "past continuous", tone: "amber" },
        { text: "when", tone: "violet" },
        { text: "past simple", tone: "blue" },
      ],
      examples: [
        { en: "She was walking home when it started to rain.", ar: "كانت تمشي إلى المنزل عندما بدأت تمطر." },
      ],
    },
    {
      kicker: { ar: "النفي والسؤال", en: "Negative & question" },
      title: { ar: "was / were تحمل النفي والسؤال", en: "was / were carry the negative and question" },
      body: {
        ar: "النفي: أضف **not** بعد was / were. السؤال: قدّم was / were.\n• They weren't listening during the meeting.\n• What were you doing at noon?",
        en: "Negative: add **not** after was / were. Question: move was / were to the front.\n• They weren't listening during the meeting.\n• What were you doing at noon?",
      },
      examples: [
        { en: "They weren't listening during the meeting.", ar: "لم يكونوا يستمعون خلال الاجتماع." },
        { en: "What were you doing at noon?", ar: "ماذا كنت تفعل عند الظهر؟" },
      ],
    },
    {
      kicker: { ar: "مشهد أم قائمة؟", en: "Scene or list?" },
      title: { ar: "المستمر يرسم، والبسيط يسرد", en: "Continuous paints, simple lists" },
      body: {
        ar: "الماضي البسيط يسرد أحداثاً متتابعة، أما المستمر فيرسم الخلفية أو المشهد.\n• I opened the door, walked in and sat down.\n• The music was playing and people were talking.",
        en: "The past simple lists events in order; the continuous sets the scene or paints the background.\n• I opened the door, walked in and sat down.\n• The music was playing and people were talking.",
      },
      examples: [
        { en: "The music was playing and people were talking.", ar: "كانت الموسيقى تُعزف والناس يتحدثون." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "أفعال الحالة", en: "Stative verbs" },
        text: {
          ar: "know, want, believe, belong لا تُستخدم عادةً في المستمر.",
          en: "know, want, believe and belong usually avoid the continuous.",
        },
      },
    },
  ],

  u06: [
    {
      kicker: { ar: "الفكرة", en: "The idea" },
      title: { ar: "جسر بين الماضي والحاضر", en: "A bridge from past to present" },
      body: {
        ar: "المضارع التام يربط الماضي بالحاضر: الحدث وقع في الماضي، لكن نتيجته أو خبرته ما زالت معك الآن.\n• I have finished my homework. ← الآن أنا حر.\n• She has lost her keys. ← لا تستطيع الدخول.",
        en: "The present perfect links the past to now: the action happened before, but its result or experience is still relevant.\n• I have finished my homework. (so now I am free)\n• She has lost her keys. (so she cannot get in)",
      },
      formula: [
        { text: "have / has", tone: "amber" },
        { text: "past participle", tone: "violet" },
      ],
      formulaSpeak: "I have finished my homework",
      examples: [
        { en: "I have finished my homework.", ar: "أنهيت واجبي." },
      ],
    },
    {
      kicker: { ar: "الاستخدامات", en: "Uses" },
      title: { ar: "ثلاثة استخدامات أساسية", en: "Three core uses" },
      body: {
        ar: "• خبرة في الحياة: Have you ever tried sushi?\n• شيء بدأ في الماضي ومستمر: She has lived here since 2018.\n• حدث قريب وأثره واضح: I've just finished. / We haven't eaten yet.",
        en: "• Life experience: Have you ever tried sushi?\n• Started in the past and continues: She has lived here since 2018.\n• Recent action with a visible result: I've just finished. We haven't eaten yet.",
      },
      examples: [
        { en: "Have you ever tried sushi?", ar: "هل جرّبت السوشي من قبل؟" },
        { en: "He has just arrived.", ar: "لقد وصل للتو." },
      ],
    },
    {
      kicker: { ar: "for و since", en: "for and since" },
      title: { ar: "مدة أم نقطة بداية؟", en: "A duration or a starting point?" },
      body: {
        ar: "**for** تأخذ مدة، و**since** تأخذ نقطة بداية في الزمن.",
        en: "**for** takes a length of time; **since** takes a starting point in time.",
      },
      table: {
        head: { ar: ["for + مدة", "since + نقطة بداية"], en: ["for + duration", "since + starting point"] },
        rows: [
          ["ten years", "2018"],
          ["two hours", "Monday"],
          ["a long time", "I was a child"],
        ],
        caption: {
          ar: "She has lived here for ten years. / She has lived here since 2018.",
          en: "She has lived here for ten years. / She has lived here since 2018.",
        },
      },
      examples: [
        { en: "She has lived here since 2018.", ar: "تسكن هنا منذ 2018." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "تذكّر", en: "Remember" },
        text: {
          ar: "لا تقل since ten years — الصواب for ten years.",
          en: "Do not say since ten years — say for ten years.",
        },
      },
    },
    {
      kicker: { ar: "been و gone", en: "been and gone" },
      title: { ar: "فرق دقيق", en: "A fine distinction" },
      body: {
        ar: "**been** تعني ذهب وعاد، و**gone** تعني ذهب وما زال هناك.",
        en: "**been** means went and came back; **gone** means went and is still there.",
      },
      table: {
        head: { ar: ["الصيغة", "المعنى"], en: ["Form", "Meaning"] },
        rows: [
          ["He has been to Paris.", "visited it and came back"],
          ["He has gone to Paris.", "went there and is still there"],
        ],
      },
      examples: [
        { en: "He has been to Paris.", ar: "زار باريس وعاد." },
        { en: "He has gone to Paris.", ar: "ذهب إلى باريس وما زال هناك." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "انتبه", en: "Careful" },
        text: {
          ar: "الفرق يغيّر المعنى تماماً، وليس مجرد صيغة.",
          en: "The difference changes the meaning completely, not just the form.",
        },
      },
    },
    {
      kicker: { ar: "لا وقت محدد", en: "No specific time" },
      title: { ar: "لا تستخدمه مع yesterday", en: "Never use it with yesterday" },
      body: {
        ar: "لا نستخدم المضارع التام مع زمن ماضٍ محدد. لا نقول I have seen him yesterday، بل I saw him yesterday.\n• We haven't seen that film yet.",
        en: "Do not use the present perfect with a specific finished past time. Say I saw him yesterday, not I have seen him yesterday.\n• We haven't seen that film yet.",
      },
      examples: [
        { en: "We haven't seen that film yet.", ar: "لم نشاهد ذلك الفيلم بعد." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "كلمات دالة", en: "Markers" },
        text: {
          ar: "ever, never, just, already, yet, since, for, so far, recently.",
          en: "ever, never, just, already, yet, since, for, so far, recently.",
        },
      },
    },
  ],

  u07: [
    {
      kicker: { ar: "السؤال الحاسم", en: "The decisive question" },
      title: { ar: "هل ذكرت وقتاً محدداً؟", en: "Did you mention a specific time?" },
      body: {
        ar: "إذا ذكرت وقتاً ماضياً محدداً فاستخدم الماضي البسيط. إذا كان الزمن مفتوحاً أو غير مذكور فاستخدم المضارع التام.\n• I saw him yesterday.\n• I have seen him today.",
        en: "If you mention a specific past time, use the past simple. If the time is open or unmentioned, use the present perfect.\n• I saw him yesterday.\n• I have seen him today.",
      },
      examples: [
        { en: "I saw him yesterday.", ar: "رأيته أمس." },
        { en: "I have seen him today.", ar: "رأيته اليوم." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "لماذا؟", en: "Why?" },
        text: {
          ar: "yesterday انتهى، أما today فلم ينتهِ بعد.",
          en: "yesterday is over; today is not over yet.",
        },
      },
    },
    {
      kicker: { ar: "الباب المغلق والمفتوح", en: "Closed or open" },
      title: { ar: "الماضي يُغلق، والتام يترك الباب مفتوحاً", en: "The past closes; the perfect leaves it open" },
      body: {
        ar: "الماضي البسيط يُغلق الحدث في الماضي. المضارع التام يترك الباب مفتوحاً: النتيجة أو الخبرة ما زالت حاضرة.",
        en: "The past simple closes the event in the past. The present perfect leaves the door open: the result or the experience is still relevant.",
      },
      examples: [
        { en: "She wrote three books in 2015.", ar: "كتبت ثلاثة كتب في 2015." },
        { en: "She has written three books.", ar: "كتبت ثلاثة كتب حتى الآن." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "المعنى يتغيّر", en: "The meaning shifts" },
        text: {
          ar: "المثال الأول يخص سنة محددة، والثاني يخص حصيلة حتى الآن.",
          en: "The first points to a specific year; the second describes the total up to now.",
        },
      },
    },
    {
      kicker: { ar: "الكلمات تحدد", en: "Markers decide" },
      title: { ar: "لكل زمن كلماته", en: "Each tense has its markers" },
      body: {
        ar: "الكلمات الدالة تختار الزمن قبل أن تكمل الجملة.",
        en: "The time markers choose the tense before you finish the sentence.",
      },
      table: {
        head: { ar: ["المضارع التام", "الماضي البسيط"], en: ["Present perfect", "Past simple"] },
        rows: [
          ["ever, never, just, already, yet", "yesterday, last night, ago"],
          ["since, for, so far, recently", "in 2019, when I was young"],
        ],
      },
      examples: [
        { en: "Have you eaten?", ar: "هل أكلت؟" },
        { en: "Did you eat?", ar: "هل أكلت؟" },
      ],
      callout: {
        tone: "warn",
        title: { ar: "دقة المعنى", en: "A fine difference" },
        text: {
          ar: "Have you eaten? تسأل عن حالتك الآن. Did you eat? تسأل عن حدث في وقت معروف سابقاً.",
          en: "Have you eaten? asks about your state now. Did you eat? asks about an event at a known earlier time.",
        },
      },
    },
    {
      kicker: { ar: "قاعدة عملية", en: "Practical rule" },
      title: { ar: "إذا أمكن سؤالك When?", en: "If someone can ask When?" },
      body: {
        ar: "إذا كان بإمكان أحدهم أن يسألك When? وتجيب بتاريخ أو وقت محدد، فاستخدم الماضي البسيط.\n• She wrote three books in 2015.",
        en: "If someone could ask When? and you would answer with a date or a time, use the past simple.\n• She wrote three books in 2015.",
      },
      examples: [
        { en: "She wrote three books in 2015.", ar: "كتبت ثلاثة كتب في 2015." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "الخلاصة", en: "Summary" },
        text: {
          ar: "وقت محدد = ماضٍ بسيط. نتيجة أو خبرة حاضرة = مضارع تام.",
          en: "A specific time means past simple. A present result or experience means present perfect.",
        },
      },
    },
  ],

  u08: [
    {
      kicker: { ar: "will", en: "will" },
      title: { ar: "قرار في اللحظة أو وعد", en: "An instant decision or a promise" },
      body: {
        ar: "**will + فعل أصلي** لقرار لحظي، وعد، عرض، أو توقع.\n• I'll help you with that. (قرار في اللحظة)\n• I promise I'll call. (وعد)",
        en: "**will + base verb** for an instant decision, a promise, an offer, or a prediction.\n• I'll help you with that. (decided right now)\n• I promise I'll call. (a promise)",
      },
      formula: [
        { text: "will", tone: "amber" },
        { text: "base verb", tone: "blue" },
      ],
      formulaSpeak: "I will help you",
      examples: [
        { en: "I'll help you with that.", ar: "سأساعدك في ذلك." },
      ],
    },
    {
      kicker: { ar: "going to", en: "going to" },
      title: { ar: "نية مسبقة أو دليل مرئي", en: "A prior intention or visible evidence" },
      body: {
        ar: "**going to + فعل** لنية موجودة قبل الكلام، أو دليل تراه أمامك.\n• We're going to visit my aunt next weekend.\n• Look at those clouds! It's going to rain.",
        en: "**going to + verb** for an intention that already existed, or evidence you can see.\n• We're going to visit my aunt next weekend.\n• Look at those clouds! It's going to rain.",
      },
      formula: [
        { text: "am / is / are", tone: "amber" },
        { text: "going to", tone: "violet" },
        { text: "base verb", tone: "blue" },
      ],
      formulaSpeak: "We are going to visit my aunt",
      examples: [
        { en: "Look at those clouds! It's going to rain.", ar: "انظر إلى تلك الغيوم! ستمطر." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "الفرق", en: "The difference" },
        text: {
          ar: "will قرار في اللحظة، و going to خطة أو دليل موجود مسبقاً.",
          en: "will is decided in the moment; going to is a plan or evidence that already exists.",
        },
      },
    },
    {
      kicker: { ar: "المضارع المستمر", en: "Present continuous" },
      title: { ar: "ترتيب مؤكد مع شخص وموعد", en: "A fixed arrangement with a person and a time" },
      body: {
        ar: "المضارع المستمر يعبّر عن ترتيب مؤكد، أي اتفاق فعلي وليس مجرد نية.\n• I'm meeting Sara at seven. (اتفقنا فعلاً)",
        en: "The present continuous expresses a fixed arrangement — an actual agreement, not just an intention.\n• I'm meeting Sara at seven. (it is agreed)",
      },
      examples: [
        { en: "I'm meeting the dentist at four.", ar: "سأقابل طبيب الأسنان في الرابعة." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "لا تخلط", en: "Don't mix" },
        text: {
          ar: "I'm meeting Sara at seven (اتفاق محدد) ≠ I'll meet Sara one day (نية عامة).",
          en: "I'm meeting Sara at seven (a real arrangement) ≠ I'll meet Sara one day (a general intention).",
        },
      },
    },
    {
      kicker: { ar: "المضارع البسيط", en: "Present simple" },
      title: { ar: "الجداول الرسمية", en: "Official timetables" },
      body: {
        ar: "للمواعيد الرسمية والجداول نستخدم المضارع البسيط.\n• The train leaves at 6:40.",
        en: "For official times and timetables, use the present simple.\n• The train leaves at 6:40.",
      },
      examples: [
        { en: "The train leaves at 6:40.", ar: "يغادر القطار السادسة وأربعين دقيقة." },
      ],
    },
    {
      kicker: { ar: "ملخص", en: "Summary" },
      title: { ar: "أربع طرق للمستقبل", en: "Four ways to talk about the future" },
      body: {
        ar: "الاختيار يعتمد على نيتك، لا على قاعدة واحدة.",
        en: "The choice depends on your intention, not on a single rule.",
      },
      table: {
        head: { ar: ["الصيغة", "الاستخدام", "مثال"], en: ["Form", "Use", "Example"] },
        rows: [
          ["will + base", "instant decision, promise", "I'll call you."],
          ["going to + base", "plan or evidence", "It's going to rain."],
          ["present continuous", "fixed arrangement", "I'm meeting Sara at six."],
          ["present simple", "timetable", "The train leaves at 6:40."],
        ],
      },
      examples: [
        { en: "I'll text you when I get home.", ar: "سأراسلك عندما أصل إلى المنزل." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "قاعدة مهمة", en: "Important rule" },
        text: {
          ar: "بعد when / if / as soon as نستخدم المضارع وليس will: when I get home، وليس when I will get.",
          en: "After when / if / as soon as, use a present form, not will: when I get home, not when I will get.",
        },
      },
    },
  ],

  u09: [
    {
      kicker: { ar: "القاعدة الذهبية", en: "Golden rule" },
      title: { ar: "modal + فعل أصلي", en: "modal + base verb" },
      body: {
        ar: "الأفعال الناقصة كلمات صغيرة تغيّر نبرة الجملة كلها. بعدها فعل أصلي بلا to وبلا s.\n• She can swim. (وليس can swims)\n• You must wear a seatbelt.",
        en: "Modals are small words that change the whole tone of a sentence. They are followed by a base verb, with no to and no -s.\n• She can swim. (not can swims)\n• You must wear a seatbelt.",
      },
      formula: [
        { text: "modal", tone: "amber" },
        { text: "base verb", tone: "blue" },
      ],
      formulaSpeak: "She can swim",
      examples: [
        { en: "She can speak three languages.", ar: "تستطيع التحدث بثلاث لغات." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "بلا to", en: "No to" },
        text: {
          ar: "نقول She can swim، وليس She can to swim.",
          en: "Say She can swim, not She can to swim.",
        },
      },
    },
    {
      kicker: { ar: "القدرة", en: "Ability" },
      title: { ar: "can و could", en: "can and could" },
      body: {
        ar: "**can** للقدرة الآن، و**could** للقدرة في الماضي أو للطلب المهذب.\n• I can drive.\n• When I was five, I could swim.",
        en: "**can** for present ability, **could** for past ability or a polite request.\n• I can drive.\n• When I was five, I could swim.",
      },
      examples: [
        { en: "When I was five, I could swim.", ar: "عندما كان عمري خمس سنوات، كنت أستطيع السباحة." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "النفي", en: "Negative" },
        text: {
          ar: "can't = لا يستطيع، و couldn't = لم يستطع في الماضي.",
          en: "can't = cannot now; couldn't = could not in the past.",
        },
      },
    },
    {
      kicker: { ar: "الإلزام", en: "Obligation" },
      title: { ar: "must و have to", en: "must and have to" },
      body: {
        ar: "**must** لقانون أو إلزام داخلي، و**have to** لالتزام خارجي.\n• You must wear a seatbelt. (قانون)\n• I have to finish this today. (التزام خارجي)",
        en: "**must** for a rule or inner obligation; **have to** for an external duty.\n• You must wear a seatbelt. (a rule)\n• I have to finish this today. (external duty)",
      },
      examples: [
        { en: "You must wear a seatbelt.", ar: "يجب أن تربط حزام الأمان." },
      ],
    },
    {
      kicker: { ar: "فرق خطير", en: "Crucial difference" },
      title: { ar: "mustn't ليست don't have to", en: "mustn't is not don't have to" },
      body: {
        ar: "**mustn't** تعني ممنوع تماماً، و**don't have to** تعني غير ضروري لكنه مسموح.",
        en: "**mustn't** means forbidden; **don't have to** means not necessary but allowed.",
      },
      table: {
        head: { ar: ["الصيغة", "المعنى"], en: ["Form", "Meaning"] },
        rows: [
          ["You mustn't smoke here.", "it is forbidden"],
          ["You don't have to come early.", "it is not necessary"],
        ],
      },
      examples: [
        { en: "You mustn't smoke here.", ar: "يُمنع التدخين هنا." },
        { en: "You don't have to come early.", ar: "لست مضطراً للحضور مبكراً." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "لا تعكس المعنى", en: "Don't reverse the meaning" },
        text: {
          ar: "mustn't = ممنوع، don't have to = حر في الاختيار.",
          en: "mustn't = forbidden; don't have to = free to choose.",
        },
      },
    },
    {
      kicker: { ar: "النصيحة والاحتمال", en: "Advice & possibility" },
      title: { ar: "should و may / must للاستنتاج", en: "should, may, and must for deduction" },
      body: {
        ar: "• النصيحة: should / ought to — You should see a doctor.\n• الاحتمال: may / might / could — It might rain later.\n• الاستنتاج: must (متأكد) / can't (مستحيل) — He must be home. / He can't be home.",
        en: "• Advice: should / ought to — You should see a doctor.\n• Possibility: may / might / could — It might rain later.\n• Deduction: must (certain) / can't (impossible) — He must be home. / He can't be home.",
      },
      examples: [
        { en: "You should see a doctor.", ar: "ينبغي أن ترى طبيباً." },
        { en: "He must be at home; the lights are on.", ar: "لا بد أنه في المنزل؛ الأنوار مضاءة." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "must ليست دائماً إلزاماً", en: "must is not always obligation" },
        text: {
          ar: "في الاستنتاج تعني «لا بد أنه»، وليس «يجب عليه».",
          en: "In deduction it means 'I am certain', not 'he is obliged'.",
        },
      },
    },
  ],

  u10: [
    {
      kicker: { ar: "لماذا؟", en: "Why?" },
      title: { ar: "الحدث أهم من الفاعل", en: "The event matters more than the doer" },
      body: {
        ar: "في المبني للمجهول نُقدّم المفعول ونؤخر الفاعل، لأن النتيجة أو الحدث أهم من الذي فعله.\n• The road was closed. (لا نعرف من أغلقه، أو لا يهم)",
        en: "In the passive, the object moves to the front and the doer moves back, because the result or the event matters more than who did it.\n• The road was closed. (we don't know or care who closed it)",
      },
      examples: [
        { en: "The road was closed.", ar: "أُغلق الطريق." },
      ],
    },
    {
      kicker: { ar: "التركيب", en: "Form" },
      title: { ar: "be + التصريف الثالث", en: "be + past participle" },
      body: {
        ar: "التركيب: **be** في زمن الجملة + **التصريف الثالث** للفعل الرئيسي.\n• English is spoken all over the world.",
        en: "Form: **be** in the tense of the sentence + the **past participle** of the main verb.\n• English is spoken all over the world.",
      },
      formula: [
        { text: "be", tone: "amber" },
        { text: "past participle", tone: "violet" },
      ],
      formulaSpeak: "English is spoken all over the world",
      examples: [
        { en: "English is spoken all over the world.", ar: "تُتحدث الإنجليزية في كل أنحاء العالم." },
      ],
    },
    {
      kicker: { ar: "الأزمنة", en: "Tenses" },
      title: { ar: "الزمن يتحدد من be", en: "The tense lives in be" },
      body: {
        ar: "زمن الجملة يتحدد من **be**، والفعل الرئيسي يبقى في التصريف الثالث دائماً.",
        en: "The tense lives in **be**; the main verb always stays as a past participle.",
      },
      table: {
        head: { ar: ["الزمن", "المجهول", "مثال"], en: ["Tense", "Passive", "Example"] },
        rows: [
          ["present simple", "is / are + V3", "English is spoken."],
          ["past simple", "was / were + V3", "The bridge was built in 1932."],
          ["future", "will be + V3", "The report will be sent."],
          ["continuous", "is being + V3", "My car is being repaired."],
          ["perfect", "has been + V3", "The room has been cleaned."],
        ],
      },
      examples: [
        { en: "This bridge was built in 1932.", ar: "بُني هذا الجسر عام 1932." },
        { en: "My car is being repaired.", ar: "سيارتي قيد الإصلاح." },
      ],
    },
    {
      kicker: { ar: "by + الفاعل", en: "by + agent" },
      title: { ar: "اذكر الفاعل عند الأهمية فقط", en: "Mention the doer only when it matters" },
      body: {
        ar: "الفاعل يُذكر بـ **by** فقط إذا كان مهماً.\n• This song was written by Mozart.\n• The road was closed.",
        en: "Mention the agent with **by** only when it is important.\n• This song was written by Mozart.\n• The road was closed.",
      },
      examples: [
        { en: "This song was written by Mozart.", ar: "كتب هذه الأغنية موتسارت." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "أسلوب طبيعي", en: "Natural style" },
        text: {
          ar: "إذا كان الفاعل مجهولاً أو بديهياً، فحذفه أفضل من كتابة by someone.",
          en: "If the doer is unknown or obvious, leave it out instead of writing by someone.",
        },
      },
    },
    {
      kicker: { ar: "أفعال لازمة", en: "Intransitive verbs" },
      title: { ar: "أفعال لا تُبنى للمجهول", en: "Verbs with no passive" },
      body: {
        ar: "لا تُبنى الأفعال اللازمة مثل **happen, arrive, sleep, die** للمجهول، لأنها لا تأخذ مفعولاً.\n• The accident happened last night.",
        en: "Intransitive verbs such as **happen, arrive, sleep, die** cannot be passive, because they take no object.\n• The accident happened last night.",
      },
      examples: [
        { en: "The accident happened last night.", ar: "وقع الحادث الليلة الماضية." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "خطأ شائع", en: "Common mistake" },
        text: {
          ar: "The accident was happened ✗ — The accident happened ✓",
          en: "The accident was happened ✗ — The accident happened ✓",
        },
      },
    },
  ],

  u11: [
    {
      kicker: { ar: "المقارنة", en: "Comparative" },
      title: { ar: "قارن بين شيئين: صفة قصيرة", en: "Compare two things: short adjectives" },
      body: {
        ar: "نضيف **-er** إلى الصفة القصيرة، ثم نستخدم **than**.\n• fast ← faster than\n• tall ← taller than\n• old ← older than",
        en: "Add **-er** to a short adjective, then use **than**.\n• fast → faster than\n• tall → taller than\n• old → older than",
      },
      formula: [
        { text: "tall", tone: "base" },
        { text: "→", tone: "arrow" },
        { text: "taller", tone: "blue" },
        { text: "than", tone: "green" },
      ],
      formulaSpeak: "taller than",
      examples: [
        { en: "She is taller than her sister.", ar: "هي أطول من أختها." },
        { en: "My car is faster than yours.", ar: "سيارتي أسرع من سيارتك." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "تذكّر", en: "Remember" },
        text: {
          ar: "الصفة القصيرة غالباً مقطع واحد، مثل tall و fast.",
          en: "A short adjective usually has one syllable, like tall and fast.",
        },
      },
    },
    {
      kicker: { ar: "الصفات الطويلة", en: "Long adjectives" },
      title: { ar: "الصفات الطويلة: more", en: "Long adjectives: more" },
      body: {
        ar: "الصفات الطويلة (مقطعان أو أكثر) لا تأخذ **-er**؛ نستخدم **more + الصفة + than**.\n• more expensive than\n• more interesting than\n• more comfortable than",
        en: "Long adjectives (two syllables or more) do not take **-er**; use **more + adjective + than**.\n• more expensive than\n• more interesting than\n• more comfortable than",
      },
      formula: [
        { text: "more", tone: "amber" },
        { text: "expensive", tone: "base" },
        { text: "than", tone: "green" },
      ],
      formulaSpeak: "more expensive than",
      examples: [
        { en: "This phone is more expensive than mine.", ar: "هذا الهاتف أغلى من هاتفي." },
        { en: "The book is more interesting than the film.", ar: "الكتاب أكثر تشويقاً من الفيلم." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "خطأ شائع", en: "Common mistake" },
        text: {
          ar: "لا تقل more easier — الصيغتان لا تجتمعان.",
          en: "Never say more easier — the two forms never combine.",
        },
      },
    },
    {
      kicker: { ar: "التفضيل", en: "Superlative" },
      title: { ar: "التفضيل: الأفضل بين مجموعة", en: "Superlative: the best of all" },
      body: {
        ar: "للمقارنة بين **أكثر من شيئين** نستخدم **the + -est** للصفات القصيرة، أو **the most + الصفة** للطويلة.",
        en: "To compare **more than two things**, use **the + -est** for short adjectives, or **the most + adjective** for long ones.",
      },
      formula: [
        { text: "the tallest", tone: "blue" },
        { text: "the most beautiful", tone: "amber" },
      ],
      table: {
        head: { ar: ["الصفة", "المقارنة", "التفضيل"], en: ["Adjective", "Comparative", "Superlative"] },
        rows: [
          ["tall", "taller (than)", "the tallest"],
          ["big", "bigger (than)", "the biggest"],
          ["easy", "easier (than)", "the easiest"],
          ["expensive", "more expensive (than)", "the most expensive"],
        ],
        caption: {
          ar: "الصفة القصيرة تأخذ -est، والطويلة تأخذ the most.",
          en: "Short adjectives take -est; long ones take the most.",
        },
      },
      examples: [
        { en: "She is the tallest student in class.", ar: "هي أطول طالبة في الصف." },
        { en: "This is the most beautiful place here.", ar: "هذا أجمل مكان هنا." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "لا تنسَ", en: "Don't forget" },
        text: {
          ar: "نضع the قبل التفضيل: the fastest، the most famous.",
          en: "Use the before a superlative: the fastest, the most famous.",
        },
      },
    },
    {
      kicker: { ar: "المساواة", en: "Equality" },
      title: { ar: "المساواة: as ... as", en: "Equality: as ... as" },
      body: {
        ar: "للمقارنة بالتساوي نستخدم **as + صفة + as**.\n• My phone is as fast as yours.\nالنفي: **not as ... as** تعني «أقل من».",
        en: "To say two things are equal, use **as + adjective + as**.\n• My phone is as fast as yours.\nNegative: **not as ... as** means less than.",
      },
      formula: [
        { text: "as", tone: "green" },
        { text: "fast", tone: "base" },
        { text: "as", tone: "green" },
      ],
      formulaSpeak: "as fast as",
      examples: [
        { en: "My phone is as fast as yours.", ar: "هاتفي سريع مثل هاتفك." },
        { en: "This test isn't as hard as the last one.", ar: "هذا الاختبار ليس بصعوبة الأخير." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "فرق مهم", en: "Key difference" },
        text: {
          ar: "لا نستخدم than مع as ... as؛ الصيغة كاملة بحد ذاتها.",
          en: "Do not use than with as ... as; the pattern is complete on its own.",
        },
      },
    },
    {
      kicker: { ar: "استثناءات", en: "Irregulars" },
      title: { ar: "استثناءات هامة", en: "Important exceptions" },
      body: {
        ar: "بعض الصفات لا تتبع القاعدة، وتتغير كلياً:",
        en: "Some adjectives do not follow the rule and change completely:",
      },
      table: {
        head: { ar: ["الصفة", "المقارنة", "التفضيل"], en: ["Adjective", "Comparative", "Superlative"] },
        rows: [
          ["good", "better (than)", "the best"],
          ["bad", "worse (than)", "the worst"],
          ["far", "farther / further", "the farthest / furthest"],
        ],
      },
      examples: [
        { en: "This is the best coffee in town.", ar: "هذه أفضل قهوة في المدينة." },
        { en: "The weather is worse than yesterday.", ar: "الطقس أسوأ من أمس." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "تحذير", en: "Warning" },
        text: {
          ar: "احفظها كما هي: good ← better ← best، وليس gooder.",
          en: "Memorise them as they are: good → better → best, never gooder.",
        },
      },
    },
    {
      kicker: { ar: "الكتابة", en: "Spelling" },
      title: { ar: "إملاء وأخطاء شائعة", en: "Spelling and common mistakes" },
      body: {
        ar: "• big ← bigger (نضاعف الحرف الأخير)\n• happy ← happier (y تصبح i)\n• large ← larger (نحذف e)\n• hot ← hotter",
        en: "• big → bigger (double the final consonant)\n• happy → happier (y becomes i)\n• large → larger (drop the e)\n• hot → hotter",
      },
      examples: [{ en: "Today is hotter than yesterday.", ar: "اليوم أشد حرارة من أمس." }],
      callout: {
        tone: "warn",
        title: { ar: "لا تجمع الصيغتين", en: "Never combine forms" },
        text: {
          ar: "more easier ✗ — easier ✓",
          en: "more easier ✗ — easier ✓",
        },
      },
    },
  ],

  u12: [
    {
      kicker: { ar: "a / an", en: "a / an" },
      title: { ar: "شيء واحد غير محدد", en: "One unspecified thing" },
      body: {
        ar: "**a / an** تعني شيئاً واحداً غير محدد، يُذكر لأول مرة.\n• I saw a dog. The dog was friendly.\n• She's an engineer.",
        en: "**a / an** means one unspecified thing, mentioned for the first time.\n• I saw a dog. The dog was friendly.\n• She's an engineer.",
      },
      formula: [
        { text: "a / an", tone: "amber" },
        { text: "singular noun", tone: "blue" },
      ],
      formulaSpeak: "I saw a dog",
      examples: [
        { en: "I saw a dog.", ar: "رأيت كلباً." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "أول ذكر", en: "First mention" },
        text: {
          ar: "أول مرة نذكر الشيء نستخدم a/an، وبعدها the لأنه أصبح معروفاً.",
          en: "Use a/an the first time; after that use the because the listener now knows it.",
        },
      },
    },
    {
      kicker: { ar: "الصوت لا الحرف", en: "Sound, not spelling" },
      title: { ar: "an hour لكن a university", en: "an hour but a university" },
      body: {
        ar: "القاعدة صوتية: **a** قبل الصوت الساكن، و**an** قبل صوت العلة.\n• an hour (الـ h صامتة)\n• a university (تبدأ بصوت /juː/)\n• an engineer",
        en: "The rule is about sound: **a** before a consonant sound, **an** before a vowel sound.\n• an hour (silent h)\n• a university (starts with /juː/)\n• an engineer",
      },
      table: {
        head: { ar: ["الصوت", "الأداة", "مثال"], en: ["Sound", "Article", "Example"] },
        rows: [
          ["vowel sound", "an", "an hour, an engineer"],
          ["consonant sound", "a", "a university, a European city"],
        ],
        caption: {
          ar: "انظر إلى الصوت المسموع، لا إلى أول حرف مكتوب.",
          en: "Look at the sound you hear, not the first written letter.",
        },
      },
      callout: {
        tone: "warn",
        title: { ar: "خطأ شائع", en: "Common mistake" },
        text: {
          ar: "a hour ✗ — an hour ✓ / an university ✗ — a university ✓",
          en: "a hour ✗ — an hour ✓ / an university ✗ — a university ✓",
        },
      },
    },
    {
      kicker: { ar: "the", en: "the" },
      title: { ar: "شيء يعرفه المستمع أو فريد", en: "Known to the listener, or unique" },
      body: {
        ar: "**the** لشيء محدد يعرفه المستمع، أو شيء فريد من نوعه.\n• Close the door. (الباب الذي بيننا)\n• The sun is shining. (وحيدة)\n• The best café in town.",
        en: "**the** for a specific thing the listener knows, or something unique.\n• Close the door. (the one between us)\n• The sun is shining. (there is only one)\n• The best café in town.",
      },
      examples: [
        { en: "The sun is shining.", ar: "الشمس مشرقة." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "اسأل نفسك", en: "Ask yourself" },
        text: {
          ar: "هل يعرف المستمع أي واحد أقصد؟ إذا كانت الإجابة نعم، فاستخدم the.",
          en: "Does my listener know which one I mean? If yes, use the.",
        },
      },
    },
    {
      kicker: { ar: "بدون أداة", en: "Zero article" },
      title: { ar: "حالات لا تحتاج أداة", en: "When no article is needed" },
      body: {
        ar: "• جمع عام: I love books.\n• اسم غير معدود عام: Water is essential.\n• أسماء الأعلام والمدن والدول: I live in Cairo.\n• الوجبات والأيام: We have lunch at noon.",
        en: "• general plurals: I love books.\n• general uncountables: Water is essential.\n• names of people, cities and countries: I live in Cairo.\n• meals and days: We have lunch at noon.",
      },
      examples: [
        { en: "I love music.", ar: "أحب الموسيقى." },
      ],
      callout: {
        tone: "warn",
        title: { ar: "لا تضع the", en: "Don't add the" },
        text: {
          ar: "I love music ✓ — I love the music ✗ (إذا كنت تتحدث عن الموسيقى عموماً).",
          en: "I love music ✓ — I love the music ✗ (when speaking about music in general).",
        },
      },
    },
    {
      kicker: { ar: "ملاحظات", en: "Details" },
      title: { ar: "الآلات الموسيقية والأماكن", en: "Instruments and places" },
      body: {
        ar: "• الآلات الموسيقية تأخذ the: He plays the piano.\n• الأماكن العامة الشائعة: go to the cinema, the bank, the doctor.\n• لكن: go to school / go to work (بمعنى النشاط نفسه).",
        en: "• Musical instruments take the: He plays the piano.\n• Common public places: go to the cinema, the bank, the doctor.\n• But: go to school / go to work (the activity itself).",
      },
      examples: [
        { en: "He plays the piano very well.", ar: "يعزف البيانو جيداً." },
      ],
      callout: {
        tone: "tip",
        title: { ar: "الخلاصة", en: "Summary" },
        text: {
          ar: "a/an = واحد غير محدد، the = محدد أو فريد، ولا أداة = حديث عام.",
          en: "a/an = one unspecified thing; the = specific or unique; no article = general.",
        },
      },
    },
  ],
};
