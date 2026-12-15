/* دفعة الوحدات الثامنة (1): modals x4 + ing-to x7 + articles x5 (u96-u111) */
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "data/units.json";
const SECTIONS_PATH = "data/sections.json";
const data = JSON.parse(readFileSync(PATH, "utf8"));
const U = (id, order, section, o) => ({ id, order, section, ...o });
const ex = (en, ar, note_ar, note_en) => ({ en, ar, note_ar, note_en });
const kp = (ar, en) => ({ ar, en });
const mcq = (id, prompt_ar, prompt_en, options, answer, explain_ar, explain_en) => {
  if (Array.isArray(explain_ar)) { explain_en = explain_ar[1]; explain_ar = explain_ar[0]; }
  return { id, type: "mcq", prompt_ar, prompt_en, options, answer, explain_ar, explain_en };
};
const fill = (id, prompt_ar, prompt_en, answers, explain_ar, explain_en) =>
  ({ id, type: "fill", prompt_ar, prompt_en, answers, explain_ar, explain_en });
const drag = (id, prompt_ar, prompt_en, tokens, explain_ar, explain_en) =>
  ({ id, type: "drag", prompt_ar, prompt_en, tokens, explain_ar, explain_en });
const E2 = (ar, en) => [ar, en];

const NEW_UNITS = [
  U("u96", 96, "modals", {
    title_ar: "عروض واقتراحات: Shall وWhy don't we", title_en: "Offers and Suggestions: Shall and Why Don't We",
    subtitle_ar: "هل أفتح النافذة؟", subtitle_en: "Shall I open the window?",
    level: "B1", minutes: 9, animation_id: "offers-suggestions",
    tags: ["shall", "why dont we", "offers", "suggestions"],
    explanation_ar: "Shall I/we تعرض المساعدة أو تقترح خطة مشتركة: هل أفتح النافذة؟ هل نذهب الآن؟\n\nوWhy don't we...? صيغة اقتراح مهذبة لنشاط مشترك، وLet's اختصارها الأشيع يومياً. راجع الأمثلة بالأسفل لصيغتي العرض والاقتراح.",
    explanation_en: "Shall I/we offers help or proposes a joint plan: Shall I open the window? Shall we go now?\n\nAnd Why don't we...? is a polite joint-activity suggestion, with Let's as its everyday shortcut. See the examples below for both forms.",
    examples: [
      ex("Shall I open the window?", "هل أفتح النافذة؟", "عرض مساعدة بـ Shall I.", "An offer with Shall I."),
      ex("Shall we go now?", "هل نذهب الآن؟", "اقتراح مشترك بـ Shall we.", "A joint suggestion with Shall we."),
      ex("Why don't we take a taxi?", "لماذا لا نأخذ سيارة أجرة؟", "اقتراح مهذب مشترك.", "A polite joint suggestion."),
      ex("Let's stay home tonight.", "لنبقَ في البيت الليلة.", "Let's اقتراح مباشر ودود.", "Let's: a direct friendly suggestion."),
    ],
    key_points: [
      kp("Shall I للعرض وShall we للاقتراح المشترك.", "Shall I offers, Shall we suggests jointly."),
      kp("Why don't we...? اقتراح مهذب.", "Why don't we...? is a polite suggestion."),
      kp("Let's اختصار يومي مباشر ودود.", "Let's is the direct friendly shortcut."),
    ],
    exercises: [
      mcq("u96e1", "أكمل بالعرض: ___ I open the window?", "Complete the offer: ___ I open the window?", ["Shall", "Must", "May to", "Shalls"], 0, E2("عرض مساعدة ← Shall I.", "Help offers take Shall I.")),
      mcq("u96e2", "أكمل بالاقتراح المشترك: ___ we go now?", "Complete joint suggestion: ___ we go now?", ["Shall", "Must", "Should to goes", "Do shall"], 0, E2("اقتراح مشترك ← Shall we.", "Joint suggestions take Shall we.")),
      fill("u96e3", "أكمل بالاقتراح المهذب: Why ___ we take a taxi?", "Complete polite suggestion: Why ___ we take a taxi?", ["don't"], E2("الصيغة: Why don't we...?", "The frame: Why don't we...?")),
      fill("u96e4", "أكمل بالاختصار الودود: ___ stay home tonight.", "Complete friendly shortcut: ___ stay home tonight.", ["Let's"], E2("اقتراح مباشر ← Let's stay.", "Direct suggestions take Let's stay.")),
      mcq("u96e5", "اختر صيغة العرض الصحيحة:", "Choose the correct offer form:", ["Shall I help you?", "Shall I helps you?", "Shall I helping you?", "Shall help I you?"], 0, E2("Shall I + فعل أصلي help.", "Shall I + base verb help.")),
      drag("u96e6", "رتّب الكلمات لتكوين سؤال صحيح.", "Put the words in order to make a correct question.", ["Shall", "we", "go", "now?"], E2("Shall we + فعل أصلي go.", "Shall we + base verb go.")),
    ],
  }),
  U("u97", 97, "modals", {
    title_ar: "القدرة في الماضي: could وwas able to", title_en: "Past Ability: Could and Was Able To",
    subtitle_ar: "استطعت في الخامسة", subtitle_en: "Could swim at five",
    level: "B1", minutes: 9, animation_id: "past-ability",
    tags: ["past ability", "could", "was able to", "managed to"],
    explanation_ar: "القدرة العامة في الماضي بـ could: كان يستطيع السباحة طفلاً. أما القدرة في موقف واحد محدد فبـ was/were able to: استطاع الهرب من الحريق.\n\nوالإيجابية الواحدة المنجزة تفضل able to أو managed to. راجع الأمثلة بالأسفل للفرق بين العام والواحد المحدد.",
    explanation_en: "General past ability uses could: He could swim as a child. But ability in one specific situation uses was/were able to: He was able to escape the fire.\n\nA single completed success prefers able to or managed to. See the examples below for general versus specific.",
    examples: [
      ex("He could swim at five.", "كان يستطيع السباحة في الخامسة.", "قدرة عامة ماضية بـ could.", "General past ability with could."),
      ex("She was able to escape.", "استطاعت الهرب (موقف واحد).", "موقف واحد محدد ← was able to.", "One specific situation takes was able to."),
      ex("I managed to finish on time.", "استطعت الإنهاء في الموعد.", "نجاح رغم الصعوبة ← managed to.", "Success despite difficulty takes managed to."),
      ex("They could read at six.", "كانوا يستطيعون القراءة في السادسة.", "قدرة عامة طفولية.", "General childhood ability."),
    ],
    key_points: [
      kp("العام الماضية بـ could دائماً.", "General past ability always uses could."),
      kp("الموقف الواحد المحدد بـ able to.", "One specific situation uses able to."),
      kp("النجاح الصعب بـ managed to.", "Hard-won success takes managed to."),
    ],
    exercises: [
      mcq("u97e1", "أكمل بقدرة عامة: He ___ swim at five.", "Complete general ability: He ___ swim at five.", ["could", "can yesterday", "coulds", "cans"], 0, E2("قدرة عامة ماضية ← could.", "General past ability takes could.")),
      mcq("u97e2", "أكمل بموقف واحد: She ___ escape the fire.", "Complete one situation: She ___ escape the fire.", ["was able to", "coulds to", "can able", "was able escape yesterday"], 0, E2("موقف محدد ناجح ← was able to.", "One successful situation takes was able to.")),
      fill("u97e3", "أكمل بنجاح صعب: I managed ___ finish on time.", "Complete hard success: I managed ___ finish on time.", ["to"], E2("بعد managed تأتي to: managed to finish.", "to follows managed: managed to finish.")),
      fill("u97e4", "أكمل بقدرة عامة: They ___ read at six.", "Complete general ability: They ___ read at six.", ["could"], E2("طفولة عامة ← could read.", "Childhood general takes could read.")),
      mcq("u97e5", "اختر العام الصحيح:", "Choose the correct general form:", ["He could swim as a child", "He was able to swim child yesterday", "He coulds swim child", "He can swim as child ago"], 0, E2("عامة طفولية ← could swim.", "Childhood general: could swim.")),
      drag("u97e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "could", "swim", "at", "five."], E2("could + فعل أصلي swim.", "could + base verb swim.")),
    ],
  }),
  U("u98", 98, "modals", {
    title_ar: "سلّم الالتزام: must حتى should", title_en: "Obligation Ladder: Must to Should",
    subtitle_ar: "من الواجب إلى الأفضل", subtitle_en: "From must down to should",
    level: "B1", minutes: 9, animation_id: "obligation-ladder",
    tags: ["obligation strength", "must should", "need to", "had to"],
    explanation_at_placeholder: "",
    explanation_ar: "درجات الالتزام سلّم واضح: must الأقوى (قانون أو خطر)، ثم have to للخارجي، ثم need to للضرورة العملية، ثم should للنصيحة الثقيلة.\n\nاختيار الدرجة الخاطئة يغير النبرة من تهديد إلى مجرد رأي. راجع الأمثلة بالأسفل للسلّم كاملاً من الأقوى للأخف.",
    explanation_en: "Obligation strength is a clear ladder: must is strongest (law or danger), then have to for external rules, then need to for practical necessity, then should for strong advice.\n\nChoosing the wrong rung changes the tone from threat to mere opinion. See the examples below for the full ladder strongest to lightest.",
    examples: [
      ex("You must stop now.", "يجب أن تتوقف الآن (خطر).", "الأقوى: خطر أو قانون.", "Strongest: danger or law."),
      ex("I have to wear a uniform.", "يجب أن أرتدي زياً (قواعد عمل).", "خارجي ملموس.", "Concrete external rules."),
      ex("We need to leave early.", "نحتاج المغادرة مبكراً.", "ضرورة عملية.", "Practical necessity."),
      ex("You should rest more.", "ينبغي أن تستريح أكثر.", "نصيحة ثقيلة لا إلزام.", "Strong advice, not obligation."),
    ],
    key_points: [
      kp("must الأقوى للخطر والقانون.", "must is strongest for danger and law."),
      kp("have to للخارجي وneed to للعملي.", "have to external, need to practical."),
      kp("should للنصيحة الثقيلة غير الملزمة.", "should is strong advice, not binding."),
    ],
    exercises: [
      mcq("u98e1", "أكمل بالأقوى (خطر): You ___ stop now!", "Complete strongest (danger): You ___ stop now!", ["must", "should maybe", "could maybe", "ought"], 0, E2("خطر فوري ← must.", "Immediate danger takes must.")),
      mcq("u98e2", "أكمل بالخارجي: I ___ wear a uniform at work.", "Complete external: I ___ wear a uniform at work.", ["have to", "must to", "should to yesterday", "haves to"], 0, E2("قواعد عمل ← have to wear.", "Work rules take have to wear.")),
      fill("u98e3", "أكمل بالضرورة العملية: We need ___ leave early.", "Complete practical need: We need ___ leave early.", ["to"], E2("بعد need تأتي to: need to leave.", "to follows need: need to leave.")),
      fill("u98e4", "أكمل بالنصيحة: You ___ rest more.", "Complete advice: You ___ rest more.", ["should"], E2("نصيحة ثقيلة ← should rest.", "Strong advice takes should rest.")),
      mcq("u98e5", "اختر الأقوى:", "Choose the strongest:", ["must stop now", "should stop now maybe", "need stop now maybe", "could stop now"], 0, E2("الأقوى ← must stop.", "Strongest: must stop.")),
      drag("u98e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["You", "must", "stop", "now."], E2("must + فعل أصلي stop.", "must + base verb stop.")),
    ],
  }),
  U("u99", 99, "modals", {
    title_ar: "درجات الاحتمال: will وmay وmight", title_en: "Speculation: Will, May and Might Be",
    subtitle_ar: "سيكون غالباً وربما يكون", subtitle_en: "Will be, may be, might be",
    level: "B1", minutes: 9, animation_id: "speculation",
    tags: ["speculation", "will be", "may be might be", "probability degrees"],
    explanation_ar: "للتخمين عن الحاضر ثلاث درجات: will be لليقين شبه التام، وmay be لاحتمال مفتوح، وmight be لاحتمال أبعد.\n\nومع الماضي نضيف have: لا بد أنه وصل (must have) مقابل ربما وصل (may have). راجع الأمثلة بالأسفل لسلّم الاحتمال الثلاثي.",
    explanation_en: "Present speculation has three degrees: will be for near-certainty, may be for an open possibility, and might be for a remoter chance.\n\nFor the past we add have: must have arrived versus may have arrived. See the examples below for the three-step probability ladder.",
    examples: [
      ex("He will be at home now.", "سيكون في البيت الآن (غالباً).", "يقين شبه تام بـ will.", "Near-certainty with will."),
      ex("She may be late.", "ربما تتأخر.", "احتمال مفتوح بـ may.", "Open possibility with may."),
      ex("It might snow tonight.", "ربما يثلج الليلة.", "احتمال أبعد بـ might.", "A remoter chance with might."),
      ex("He must have arrived by now.", "لا بد أنه وصل الآن.", "استنتاج ماضٍ قوي.", "A strong past conclusion."),
    ],
    key_points: [
      kp("will be يقين شبه تام.", "will be is near-certainty."),
      kp("may be احتمال مفتوح.", "may be is an open possibility."),
      kp("might be احتمال أبعد.", "might be is a remoter chance."),
    ],
    exercises: [
      mcq("u99e1", "أكمل باليقين: He ___ be at home now.", "Complete certainty: He ___ be at home now.", ["will", "might be yesterday", "wills", "will to be"], 0, E2("يقين عالٍ ← will be.", "High certainty takes will be.")),
      mcq("u99e2", "أكمل بالاحتمال المفتوح: She ___ be late.", "Complete open possibility: She ___ be late.", ["may", "musts", "may to be yesterday", "mays"], 0, E2("احتمال مفتوح ← may be.", "Open possibility takes may be.")),
      fill("u99e3", "أكمل بالأبعد: It ___ snow tonight.", "Complete remoter: It ___ snow tonight.", ["might"], E2("احتمال أبعد ← might snow.", "Remoter chance takes might snow.")),
      fill("u99e4", "أكمل باستنتاج ماضٍ: He must ___ arrived by now.", "Complete past conclusion: He must ___ arrived by now.", ["have"], E2("الماضي ← must have arrived.", "Past takes must have arrived.")),
      mcq("u99e5", "اختر الأرجح يقيناً:", "Choose the most certain:", ["He will be at home", "He might be at home", "He may be at home maybe", "He is at home yesterday"], 0, E2("الأرجح ← will be at home.", "Most certain: will be at home.")),
      drag("u99e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "will", "be", "at", "home."], E2("will be + مكان تركيب كامل.", "will be + place is the full form.")),
    ],
  }),
  U("u100", 100, "ing-to", {
    title_ar: "صفة وحرف جر و-ing", title_en: "Adjective + Preposition + Ing",
    subtitle_ar: "جيد في السباحة وخائف من السقوط", subtitle_en: "Good at swimming, afraid of falling",
    level: "B1", minutes: 10, animation_id: "prep-ing",
    tags: ["preposition ing", "good at", "afraid of", "interested in"],
    explanation_ar: "بعد الصفات وحروف الجر يأتي الفعل دائماً بصيغة -ing بلا استثناء: بارع في السباحة، وخائف من السقوط، ومهتم بالتعلم.\n\nلا تأتي to أبداً بعد حرف جر في أي تركيب. راجع الأمثلة بالأسفل لأشهر الصفات مع حروف جرها.",
    explanation_en: "After adjectives and prepositions the verb always takes the -ing form with no exception: good at swimming, afraid of falling, interested in learning.\n\nTo never follows a preposition in any structure. See the examples below for the most common adjective-plus-preposition pairs.",
    examples: [
      ex("She is good at swimming.", "هي بارعة في السباحة.", "at + -ing.", "at + -ing."),
      ex("He is afraid of falling.", "هو خائف من السقوط.", "of + -ing.", "of + -ing."),
      ex("I am interested in learning French.", "أنا مهتم بتعلم الفرنسية.", "in + -ing.", "in + -ing."),
      ex("Thank you for helping me.", "شكراً لمساعدتك لي.", "for + -ing بعد الشكر.", "for + -ing after thanks."),
    ],
    key_points: [
      kp("حرف الجر يتبعه -ing دائماً.", "Prepositions are always followed by -ing."),
      kp("good at وafraid of وinterested in تراكيب ثابتة.", "good at, afraid of, interested in are fixed frames."),
      kp("لا to بعد حرف جر أبداً.", "Never to after a preposition."),
    ],
    exercises: [
      mcq("u100e1", "أكمل: She is good ___ swimming.", "Complete: She is good ___ swimming.", ["at", "to swim at", "for swim", "in to"], 0, E2("بارع في ← good at swimming.", "Skilled at takes good at swimming.")),
      mcq("u100e2", "أكمل بالخوف: He is afraid ___ falling.", "Complete afraid: He is afraid ___ falling.", ["of", "to falling", "for fall", "at fall"], 0, E2("خائف من ← afraid of falling.", "Afraid of takes falling.")),
      fill("u100e3", "أكمل بالاهتمام: I am interested ___ learning French.", "Complete interested: I am interested ___ learning French.", ["in"], E2("مهتم بـ ← interested in learning.", "Interested in takes learning.")),
      fill("u100e4", "أكمل بالشكر: Thank you for ___ me.", "Complete thanks: Thank you for ___ me.", ["helping"], E2("بعد for ← helping.", "After for: helping.")),
      mcq("u100e5", "اختر الصحيح بعد الجر:", "Choose the correct after prepositions:", ["good at swimming", "good at to swim", "good at swim yesterday", "good swimming at"], 0, E2("الوحيدة: good at swimming.", "Only: good at swimming.")),
      drag("u100e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["She", "is", "good", "at", "swimming."], E2("at ثم -ing مباشرة.", "at then -ing directly.")),
    ],
  }),
  U("u101", 101, "ing-to", {
    title_ar: "let وmake وhelp بلا to", title_en: "Let, Make and Help: Bare Infinitive",
    subtitle_ar: "دعني أذهب واجعلني وأعني", subtitle_en: "Let me go, make me stay",
    level: "B1", minutes: 10, animation_id: "bare-infinitive",
    tags: ["bare infinitive", "let someone", "make someone", "help someone"],
    explanation_ar: "أفعال let وmake وhelp يتبعها مفعول ثم الفعل الأصلي بلا to: دعني أذهب، واجعلني أبقى، وساعدني على الحمل.\n\nانتبه: help تقبل to أيضاً أحياناً، أما let وmake فلا تقبلان to أبداً في هذه الصيغة. راجع الأمثلة بالأسفل للثلاثية المجردة.",
    explanation_en: "Let, make and help take an object then the bare verb with no to: let me go, make me stay, help me carry.\n\nNote: help also accepts to sometimes, while let and make never accept to in this pattern. See the examples below for the bare trio.",
    examples: [
      ex("Let me go now.", "دعني أذهب الآن.", "let + مفعول + فعل مجرد.", "let + object + bare verb."),
      ex("She made me stay.", "جعلتني أبقى.", "make + مفعول + فعل مجرد.", "make + object + bare verb."),
      ex("Help me carry this box.", "ساعدني على حمل هذا الصندوق.", "help + مفعول + فعل مجرد.", "help + object + bare verb."),
      ex("He let the dog out.", "أخرج الكلب.", "let out للسماح بالخروج.", "let out to allow out."),
    ],
    key_points: [
      kp("المفعول بين الفعل والفعل الثاني.", "The object sits between the two verbs."),
      kp("لا to بعد let وmake أبداً.", "Never to after let and make."),
      kp("help تقبل to أحياناً إضافية.", "help sometimes also accepts to."),
    ],
    exercises: [
      mcq("u101e1", "أكمل بالفعل المجرد: Let me ___ now.", "Complete bare: Let me ___ now.", ["go", "to go", "going", "goes"], 0, E2("بعد let مفعول فعل مجرد go.", "After let-object: bare go.")),
      mcq("u101e2", "أكمل بـ make: She made me ___.", "Complete with make: She made me ___.", ["stay", "to stay", "staying", "stays"], 0, E2("make + مفعول + stay مجرد.", "make + object + bare stay.")),
      fill("u101e3", "أكمل بـ help: Help me ___ this box.", "Complete with help: Help me ___ this box.", ["carry"], E2("help me carry تركيب مجرد.", "help me carry bare frame.")),
      fill("u101e4", "أكمل بالسماح: He let the dog ___.", "Complete permission: He let the dog ___.", ["out"], E2("let out للسماح بالخروج.", "let out to allow out.")),
      mcq("u101e5", "اختر الصحيح بلا to:", "Choose the correct bare form:", ["make me stay", "make to me stay", "make me to stay", "makes me to stays"], 0, E2("make me stay بلا to صحيحة.", "make me stay with no to is correct.")),
      drag("u101e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Let", "me", "go", "now."], E2("let me go تركيب مجرد كامل.", "let me go bare full form.")),
    ],
  }),
  U("u102", 102, "ing-to", {
    title_ar: "صعب وسهل أن تفعل", title_en: "Easy and Hard to Do",
    subtitle_ar: "سهل وصعب وخط أمير", subtitle_en: "Easy, hard and difficult to do",
    level: "B1", minutes: 9, animation_id: "easy-to-do",
    tags: ["easy to", "difficult to", "adjective infinitive", "it is adjective to"],
    explanation_ar: "صفات مثل easy وhard وdifficult يتبعها to + فعل لوصف إمكانية الفعل: من السهل تعلم الإنجليزية.\n\nوبداية الجملة تأتي بـ It is + صفة + to: من الصعب نطق اسمه.\n\nراجع الأمثلة بالأسفل لتركيب الصفة مع المصدر.",
    explanation_en: "Adjectives like easy, hard and difficult are followed by to + verb to describe how doable an action is: It is easy to learn English.\n\nSentence openers use It is + adjective + to: It is hard to pronounce his name.\n\nSee the examples below for the adjective-plus-infinitive frame.",
    examples: [
      ex("It is easy to learn English.", "من السهل تعلم الإنجليزية.", "It is + easy + to.", "It is + easy + to frame."),
      ex("It is hard to pronounce his name.", "من الصعب نطق اسمه.", "hard لصعوبة النطق.", "hard for pronunciation difficulty."),
      ex("This book is difficult to read.", "هذا الكتاب صعب القراءة.", "صفة قبل to في الجملة نفسها.", "Adjective before to in-clause."),
      ex("She is easy to talk to.", "هي سهلة الحديث معها.", "to في النهاية للشخص.", "Final to for the person."),
    ],
    key_points: [
      kp("It is + صفة + to + فعل أصلي.", "It is + adjective + to + base verb."),
      kp("easy وhard وdifficult أشهر الصفات هنا.", "easy, hard and difficult are the usual adjectives."),
      kp("to النهاية للشخص في easy to talk to.", "Final to for the person in easy to talk to."),
    ],
    exercises: [
      mcq("u102e1", "أكمل بالسهولة: It is ___ to learn English.", "Complete easy: It is ___ to learn English.", ["easy", "easily", "easier yesterday", "easy to learn is"], 0, E2("التركيب: It is easy to.", "Frame: It is easy to.")),
      mcq("u102e2", "أكمل بالصعوبة: It is ___ to pronounce his name.", "Complete difficulty: It is ___ to pronounce his name.", ["hard", "hardly", "hard to yesterday", "hards"], 0, E2("صعوبة نطق ← hard to pronounce.", "Pronunciation difficulty takes hard to pronounce.")),
      fill("u102e3", "أكمل بالصعب القراءة: This book is difficult ___ read.", "Complete hard to read: This book is difficult ___ read.", ["to"], E2("قبل الفعل تأتي to: difficult to read.", "to precedes the verb: difficult to read.")),
      fill("u102e4", "أكمل بسهولة الحديث: She is easy to talk ___.", "Complete easy talk: She is easy to talk ___.", ["to"], E2("في النهاية للشخص ← talk to.", "Final to for the person: talk to.")),
      mcq("u102e5", "اختر تركيب البداية الصحيح:", "Choose the correct opener frame:", ["It is easy to learn English", "It easy is to learn English", "Easy it is learn to English", "Is easy it to learn English"], 0, E2("It is easy to learn كاملة.", "It is easy to learn complete.")),
      drag("u102e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["It", "is", "easy", "to", "learn."], E2("It is easy to تركيب كامل.", "It is easy to full frame.")),
    ],
  }),
  U("u103", 103, "ing-to", {
    title_ar: "used to للعادة الماضية", title_en: "Used To for Past Habits",
    subtitle_ar: "كنت ألعب كرة كل يوم", subtitle_en: "Used to play football every day",
    level: "B1", minutes: 9, animation_id: "used-to",
    tags: ["used to", "past habits", "former states"],
    explanation_ar: "used to + فعل أصلي تعني عادة أو حالة ماضية انتهت الآن: كنت ألعب كل يوم (ولم أعد).\n\nوتختلف عن be used to + -ing التي تعني معتاد على في الحاضر. راجع الأمثلة بالأسفل للفرق بين العادة المنتهية والاعتياد الحالي.",
    explanation_en: "used to + base verb means a finished past habit or state: I used to play every day (and no longer do).\n\nIt differs from be used to + -ing, which means accustomed in the present. See the examples below for finished habit versus present accustoming.",
    examples: [
      ex("I used to play football every day.", "كنت ألعب كرة كل يوم.", "عادة ماضية منتهية.", "A finished past habit."),
      ex("He used to live in Cairo.", "كان يعيش في القاهرة.", "حالة ماضية منتهية.", "A finished past state."),
      ex("She did not use to smoke.", "لم تكن تدخن (انتهت).", "نفي did not use to.", "Negative: did not use to."),
      ex("Did you use to walk to school?", "هل كنت تمشي إلى المدرسة؟", "سؤال بـ did you use to.", "A question with did you use to."),
    ],
    key_points: [
      kp("used to + فعل أصلي لعادة منتهية.", "used to + base verb for finished habits."),
      kp("النفي: did not use to (بلا d).", "Negative: did not use to (no d)."),
      kp("تختلف عن be used to + -ing الحاضرية.", "Different from present be used to + -ing."),
    ],
    exercises: [
      mcq("u103e1", "أكمل بالعادة المنتهية: I ___ play football every day.", "Complete finished habit: I ___ play football every day.", ["used to", "use to yesterday", "am used to play", "used play"], 0, E2("عادة منتهية ← used to play.", "Finished habits take used to play.")),
      mcq("u103e2", "أكمل بالنفي: She did not ___ to smoke.", "Complete negative: She did not ___ to smoke.", ["use", "used", "uses", "using"], 0, E2("بعد did ← use بلا d.", "After did: use with no d.")),
      fill("u103e3", "أكمل بالسؤال: Did you ___ to walk to school?", "Complete question: Did you ___ to walk to school?", ["use"], E2("في السؤال: did you use.", "Questions use did you use.")),
      fill("u103e4", "أكمل بالحالة المنتهية: He used to ___ in Cairo.", "Complete finished state: He used to ___ in Cairo.", ["live"], E2("حالة ماضية ← used to live.", "Past states take used to live.")),
      mcq("u103e5", "اختر النفي الصحيح:", "Choose the correct negative:", ["did not use to smoke", "did not used to smoke", "not use to smoking did", "used not to smokes"], 0, E2("did not use to صحيحة وحيدة.", "did not use to is the only correct form.")),
      drag("u103e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "used", "to", "play", "football."], E2("used to + فعل أصلي play.", "used to + base verb play.")),
    ],
  }),
  U("u104", 104, "ing-to", {
    title_ar: "معتاد على: be used to", title_en: "Be Used To: Accustomed To",
    subtitle_ar: "معتاد على الاستيقاظ مبكراً", subtitle_en: "Used to waking early",
    level: "B1", minutes: 9, animation_id: "be-used-to",
    tags: ["be used to", "accustomed", "get used to", "ing after to"],
    explanation_ar: "be used to + -ing تعني معتاد على شيء في الحاضر الآن: معتاد على الاستيقاظ مبكراً. هنا to حرف جر فيتبعها -ing دائماً.\n\nوتحولها get used to تدريجياً للاعتياد المتزايد. راجع الأمثلة بالأسفل للاعتياد الحالي مقابل العادة المنتهية.",
    explanation_en: "be used to + -ing means accustomed to something in the present now: used to waking up early. Here to is a preposition, so -ing always follows.\n\nAnd get used to shows gradual accustoming. See the examples below for present accustoming versus finished habits.",
    examples: [
      ex("I am used to waking up early.", "أنا معتاد الاستيقاظ مبكراً.", "اعتياد حاضر بـ -ing.", "Present accustoming with -ing."),
      ex("She is used to working late.", "معتادة العمل متأخراً.", "حاضر مستمر الاعتياد.", "Ongoing present accustoming."),
      ex("He got used to the cold weather.", "اعتاد الطقس البارد.", "تدرج نحو الاعتياد get used to.", "Gradual accustoming with get used to."),
      ex("We are not used to driving on the left.", "لسنا معتادين القيادة على اليسار.", "نفي الاعتياد بـ not used to.", "Negated accustoming with not used to."),
    ],
    key_points: [
      kp("be used to + -ing للاعتياد الحاضر.", "be used to + -ing for present accustoming."),
      kp("to هنا حرف جر لا مصدر.", "Here to is a preposition, not an infinitive."),
      kp("get used to للاعتياد التدريجي.", "get used to for gradual accustoming."),
    ],
    exercises: [
      mcq("u104e1", "أكمل بالاعتياد: I am used to ___ early.", "Complete accustoming: I am used to ___ early.", ["waking up", "wake up", "woke up yesterday", "wakes"], 0, E2("بعد to حرف جر ← waking.", "After prepositional to: waking.")),
      mcq("u104e2", "أكمل بالتدرج: He got used ___ the cold.", "Complete gradual: He got used ___ the cold.", ["to", "for cold", "at cold yesterday", "with cold being"], 0, E2("get used to تركيب ثابت.", "get used to is fixed.")),
      fill("u104e3", "أكمل بالنفي: We are not used ___ driving on the left.", "Complete negative: We are not used ___ driving on the left.", ["to"], E2("للنفي أيضاً: not used to + -ing.", "Negatives also: not used to + -ing.")),
      fill("u104e4", "أكمل بالعمل المتأخر: She is used to ___ late.", "Complete late work: She is used to ___ late.", ["working"], E2("عمل متأخر ← working.", "Late work takes working.")),
      mcq("u104e5", "اختر الصحيح للاعتياد:", "Choose the correct accustoming form:", ["I am used to waking early", "I am used to wake early yesterday", "I used to waking early now", "I am use to waking early"], 0, E2("الوحيدة: am used to waking.", "Only: am used to waking.")),
      drag("u104e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "am", "used", "to", "waking", "early."], E2("used to + -ing للاعتياد الحاضر.", "used to + -ing for present accustoming.")),
    ],
  }),
  U("u105", 105, "ing-to", {
    title_ar: "اذهب للسباحة: go + -ing", title_en: "Go Swimming, Go Fishing",
    subtitle_ar: "نذهب للسباحة كل جمعة", subtitle_en: "Go swimming every Friday",
    level: "A2", minutes: 8, animation_id: "go-ing",
    tags: ["go swimming", "go fishing", "activities", "go shopping"],
    explanation_ar: "تركيب go + -ing شائع جداً لأنشطة الحركة والترفيه: يذهب للسباحة، ويذهب للتسوق، ويذهب للصيد.\n\nانتبه أنه تركيب ثابت بلا to أبداً. راجع الأمثلة بالأسفل لأنشطة go الشائعة.",
    explanation_en: "The go + -ing frame is very common for movement and leisure activities: go swimming, go shopping, go fishing.\n\nNote it is a fixed frame with no to. See the examples below for common go activities.",
    examples: [
      ex("We go swimming every Friday.", "نذهب للسباحة كل جمعة.", "go swimming تركيب ثابت.", "go swimming is fixed."),
      ex("She goes shopping on Saturdays.", "تتسوق أيام السبت.", "go shopping للتسوق.", "go shopping for shopping."),
      ex("They go fishing at the weekend.", "يذهبون للصيد في عطلة الأسبوع.", "go fishing نشاط صيد.", "go fishing is the fishing activity."),
      ex("Let's go camping this summer.", "لنذهب للتخييم هذا الصيف.", "go camping تخييم.", "go camping is camping."),
    ],
    key_points: [
      kp("go + -ing تركيب ثابت بلا to.", "go + -ing is fixed, no to."),
      kp("للأنشطة الحركية والترفيهية.", "For movement and leisure activities."),
      kp("الفاعل يصرف go: goes مع المفرد.", "Conjugate go: goes with singulars."),
    ],
    exercises: [
      mcq("u105e1", "أكمل بالنشاط: We go ___ every Friday.", "Complete activity: We go ___ every Friday.", ["swimming", "to swim", "swims yesterday", "swim in water"], 0, E2("تركيب ثابت ← go swimming.", "Fixed frame: go swimming.")),
      mcq("u105e2", "أكمل بالتسوق للمفرد: She goes ___ on Saturdays.", "Complete singular shopping: She goes ___ on Saturdays.", ["shopping", "to shop", "shops yesterday", "shop in"], 0, E2("goes shopping للمفرد.", "Singular takes goes shopping.")),
      fill("u105e3", "أكمل بالصيد: They go ___ at the weekend.", "Complete fishing: They go ___ at the weekend.", ["fishing"], E2("نشاط صيد ← go fishing.", "Fishing activity takes go fishing.")),
      fill("u105e4", "أكمل بالتخييم: Let's go ___ this summer.", "Complete camping: Let's go ___ this summer.", ["camping"], E2("تخييم ← go camping.", "Camping takes go camping.")),
      mcq("u105e5", "اختر التركيب الثابت الصحيح:", "Choose the correct fixed frame:", ["go swimming", "go to swimming", "goes swim yesterday", "going to swim shop"], 0, E2("الوحيد: go swimming بلا to.", "Only: go swimming, no to.")),
      drag("u105e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["We", "go", "swimming", "every", "Friday."], E2("go swimming تركيب كامل.", "go swimming full form.")),
    ],
  }),
  U("u106", 106, "ing-to", {
    title_ar: "صعوبة في: have trouble + -ing", title_en: "Have Trouble Doing Something",
    subtitle_ar: "أواجه صعوبة في النوم", subtitle_en: "Have trouble sleeping",
    level: "B1", minutes: 9, animation_id: "have-trouble",
    tags: ["have trouble", "difficulty", "have difficulty", "hard to sleep"],
    explanation_ar: "have trouble/difficulty + -ing تعني يواجه صعوبة في فعل شيء: أواجه صعوبة في النوم.\n\nوتأتي معها أحياناً صفة صعوبة قبل trouble بقليل من التنويع. راجع الأمثلة بالأسفل لتراكيب الصعوبة الثلاثة.",
    explanation_en: "have trouble/difficulty + -ing means finding something hard to do: I have trouble sleeping.\n\nA slight difficulty adjective sometimes precedes trouble. See the examples below for the three difficulty frames.",
    examples: [
      ex("I have trouble sleeping.", "أواجه صعوبة في النوم.", "trouble + -ing.", "trouble + -ing."),
      ex("She has difficulty breathing.", "تواجه صعوبة في التنفس.", "difficulty + -ing.", "difficulty + -ing."),
      ex("We had trouble finding the house.", "وجدنا صعوبة في إيجاد البيت.", "ماضٍ + -ing.", "Past + -ing."),
      ex("He has no trouble remembering names.", "لا صعوبة لديه في تذكر الأسماء.", "no trouble نفي الصعوبة.", "no trouble negates difficulty."),
    ],
    key_points: [
      kp("trouble/difficulty + -ing للصعوبة.", "trouble/difficulty + -ing for difficulty."),
      kp("no trouble لنفي الصعوبة تماماً.", "no trouble negates difficulty entirely."),
      kp("الفعل بعدها بـ ing دائماً.", "The following verb is always -ing."),
    ],
    exercises: [
      mcq("u106e1", "أكمل بالصعوبة: I have ___ sleeping.", "Complete difficulty: I have ___ sleeping.", ["trouble", "touble trouble", "troubled to", "troubles sleep yesterday"], 0, E2("صعوبة نوم ← have trouble sleeping.", "Sleep difficulty takes have trouble sleeping.")),
      mcq("u106e2", "أكمل بتنفس صعب: She has difficulty ___.", "Complete hard breathing: She has difficulty ___.", ["breathing", "to breathe", "breathes yesterday", "breath"], 0, E2("difficulty + -ing: breathing.", "difficulty + ing: breathing.")),
      fill("u106e3", "أكمل بالماضٍ الصعب: We had ___ finding the house.", "Complete past difficulty: We had ___ finding the house.", ["trouble"], E2("ماضٍ بصعوبة ← had trouble finding.", "Past difficulty takes had trouble finding.")),
      fill("u106e4", "أكمل بنفي الصعوبة: He has no ___ remembering names.", "Complete no difficulty: He has no ___ remembering names.", ["trouble"], E2("لا صعوبة ← no trouble remembering.", "No difficulty takes no trouble remembering.")),
      mcq("u106e5", "اختر تركيب الصعوبة الصحيح:", "Choose the correct difficulty frame:", ["have trouble sleeping", "have trouble to sleep", "have troubles sleep yesterday", "having trouble sleeps"], 0, E2("الوحيد: have trouble sleeping.", "Only: have trouble sleeping.")),
      drag("u106e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "have", "trouble", "sleeping."], E2("trouble + -ing تركيب كامل.", "trouble + ing full form.")),
    ],
  }),
  U("u107", 107, "articles-nouns", {
    title_ar: "a أم an حسب الصوت", title_en: "A or An by Sound",
    subtitle_ar: "ساعة أم جامعة؟", subtitle_en: "An hour, a university",
    level: "A2", minutes: 8, animation_id: "a-an-sound",
    tags: ["a an", "vowel sounds", "an hour", "a university"],
    explanation_ar: "الاختيار بين a وan يعتمد على صوت بداية الكلمة لا حرفها المكتوب: ساعة بصامت فتأخذ an، وجامعة بصوت يو فتأخذ a.\n\nوالأرقام تتبع النطق أيضاً: ثمانية تأخذ an. راجع الأمثلة بالأسفل لخدع الصوت الشائعة.",
    explanation_en: "Choosing a versus an depends on the starting sound of the word, not its written letter: an hour (silent h) takes an, while a university (yu sound) takes a.\n\nNumbers follow pronunciation too: eight takes an. See the examples below for common sound traps.",
    examples: [
      ex("I waited an hour.", "انتظرت ساعة.", "h صامتة ← an hour.", "Silent h takes an hour."),
      ex("She studies at a university.", "تدرس في جامعة.", "صوت يو ← a university.", "Yu sound takes a university."),
      ex("He ate an apple.", "أكل تفاحة.", "صوت متحرك ← an apple.", "Vowel sound takes an apple."),
      ex("I got an A in the test.", "حصلت على أ في الاختبار.", "الحرف وحده بصوت متحرك.", "Single letters follow their sound."),
    ],
    key_points: [
      kp("الصوت يحكم لا الحرف المكتوب.", "Sound rules, not the written letter."),
      kp("h الصامتة تأخذ an دائماً.", "Silent h always takes an."),
      kp("صوت يو يأخذ a رغم حرف متحرك.", "Yu sounds take a despite vowel letters."),
    ],
    exercises: [
      mcq("u107e1", "أكمل بالصامت: I waited ___ hour.", "Complete silent h: I waited ___ hour.", ["an", "a", "the hour is", "one hour"], 0, E2("h صامتة ← an hour.", "Silent h takes an hour.")),
      mcq("u107e2", "أكمل بصوت يو: She studies at ___ university.", "Complete yu sound: She studies at ___ university.", ["a", "an", "the university is", "one university"], 0, E2("يو ← a university.", "Yu takes a university.")),
      fill("u107e3", "أكمل بمتحرك: He ate ___ apple.", "Complete vowel: He ate ___ apple.", ["an"], E2("متحرك ← an apple.", "Vowels take an apple.")),
      fill("u107e4", "أكمل بالعدد: I have ___ coins. (ثمانية)", "Complete with the number: I have ___ coins. (eight)", ["eight"], E2("ثمانية كلمة عدد كاملة.", "Eight is the full number word.")),
      mcq("u107e5", "اختر الصحيح لجامعة:", "Choose correct for university:", ["a university", "an university", "university a", "a university is"], 0, E2("الوحيدة: a university.", "Only: a university.")),
      drag("u107e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "ate", "an", "apple."], E2("an قبل apple المتحرك.", "an before vowel apple.")),
    ],
  }),
  U("u108", 108, "articles-nouns", {
    title_ar: "the مع الوحيد والمعروف", title_en: "The with Unique and Known Things",
    subtitle_ar: "الشمس والقمر والأفضل", subtitle_en: "The sun, the moon, the best",
    level: "B1", minutes: 9, animation_id: "the-unique",
    tags: ["the unique", "sun moon", "superlatives the", "known things"],
    explanation_ar: "the تأتي مع الأشياء الوحيدة في العالم: الشمس والقمر والسماء والعالم، ومع صيغة التفضيل العليا دائماً، ومع الشيء المحدد المعروف للطرفين.\n\nراجع الأمثلة بالأسفل للوحيد والمعروف والتفضيل معاً.",
    explanation_en: "the comes with one-of-a-kind things: the sun, the moon, the sky, the world; always with superlatives; and with specific known things shared by both speakers.\n\nSee the examples below for unique, known and superlative together.",
    examples: [
      ex("The sun is shining today.", "الشمس مشرقة اليوم.", "وحيدة في العالم ← the sun.", "One-of-a-kind takes the sun."),
      ex("He is the best player here.", "هو أفضل لاعب هنا.", "تفضيل عليا بـ the دائماً.", "Superlatives always take the."),
      ex("Close the door, please.", "أغلق الباب من فضلك.", "باب محدد معروف ← the door.", "A specific known door takes the door."),
      ex("The sky is blue today.", "السماء زرقاء اليوم.", "وحيدة ← the sky.", "Unique sky takes the sky."),
    ],
    key_points: [
      kp("الوحيد في العالم يأخذ the.", "One-of-a-kind things take the."),
      kp("التفضيل العليا دائماً بـ the.", "Superlatives always take the."),
      kp("المحدد المعروف للطرفين بـ the.", "Known-to-both specifics take the."),
    ],
    exercises: [
      mcq("u108e1", "أكمل بالوحيد: ___ sun is shining today.", "Complete unique: ___ sun is shining today.", ["The", "A", "An", "(لا شيء) shining"], 0, E2("الشمس وحيدة ← The sun.", "The unique sun takes The.")),
      mcq("u108e2", "أكمل بالتفضيل: He is ___ best player.", "Complete superlative: He is ___ best player.", ["the", "a", "an best", "(لا شيء) best"], 0, E2("تفضيل ← the best.", "Superlatives take the best.")),
      fill("u108e3", "أكمل بالمحدد: Close ___ door, please.", "Complete specific: Close ___ door, please.", ["the"], E2("باب محدد معروف ← the door.", "Known door takes the door.")),
      fill("u108e4", "أكمل بالسماء الوحيدة: ___ sky is blue today.", "Complete unique sky: ___ sky is blue today.", ["The"], E2("السماء وحيدة ← The sky.", "Unique sky takes The sky.")),
      mcq("u108e5", "اختر الصحيح للوحيد:", "Choose the correct unique form:", ["the moon", "a moon every", "moon the is", "an moon tonight"], 0, E2("الوحيدة: the moon.", "Only: the moon.")),
      drag("u108e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["The", "sun", "is", "shining."], E2("the sun في المقدمة للوحيدة.", "the sun up front for the unique.")),
    ],
  }),
  U("u109", 109, "articles-nouns", {
    title_ar: "عبارات ثابتة زمنية", title_en: "Fixed Time Phrases with Articles",
    subtitle_ar: "في الصباح وبالليل", subtitle_en: "In the morning, at night",
    level: "B1", minutes: 9, animation_id: "time-phrases",
    tags: ["in the morning", "at night", "fixed phrases", "time expressions"],
    explanation_ar: "عبارات زمنية ثابتة تُحفظ كما هي: في الصباح وبالليل تأخذان أداة، بينما في البيت والعمل بلا أداة.\n\nوالوجبات اليومية بلا أداة أيضاً. راجع الأمثلة بالأسفل للعبارات الثابتة الزمنية الشائعة.",
    explanation_en: "Fixed time phrases are learned as wholes: in the morning and at night take an article, while at home and at work take none.\n\nDaily meals also take none. See the examples below for common fixed time phrases.",
    examples: [
      ex("I study in the morning.", "أذاكر في الصباح.", "in the morning ثابتة بـ the.", "in the morning is fixed with the."),
      ex("Stars shine at night.", "تلمع النجوم بالليل.", "at night بلا أداة.", "at night takes no article."),
      ex("We have lunch at noon.", "نتناول الغداء ظهراً.", "الوجبة بلا أداة.", "Meals take no article."),
      ex("He is at home now.", "هو في البيت الآن.", "at home بلا أداة ثابتة.", "at home fixed, no article."),
    ],
    key_points: [
      kp("in the morning/afternoon/evening ثابتة.", "in the morning/afternoon/evening are fixed."),
      kp("at night وat home بلا أداة.", "at night and at home take no article."),
      kp("الوجبات الروتينية بلا أداة.", "Routine meals take no article."),
    ],
    exercises: [
      mcq("u109e1", "أكمل بالثابتة: I study ___ the morning.", "Complete fixed: I study ___ the morning.", ["in", "at", "on", "to morning"], 0, E2("in the morning ثابتة.", "in the morning is fixed.")),
      mcq("u109e2", "أكمل بلا أداة: Stars shine ___ night.", "Complete no article: Stars shine ___ night.", ["at night", "at the night", "in night the", "on night"], 0, E2("at night بلا the.", "at night takes no the.")),
      fill("u109e3", "أكمل بالوجبة: We have ___ at noon. (غداء)", "Complete the meal: We have ___ at noon. (lunch)", ["lunch"], E2("وجبة بلا أداة ← lunch.", "Meals take no article: lunch.")),
      fill("u109e4", "أكمل بالبيت: He is ___ home now.", "Complete home: He is ___ home now.", ["at"], E2("at home ثابتة بلا أداة.", "at home fixed, no article.")),
      mcq("u109e5", "اختر العبارة الثابتة الصحيحة:", "Choose the correct fixed phrase:", ["in the evening", "in evening the", "at the evening", "evening in the"], 0, E2("in the evening ثابتة وحيدة.", "in the evening alone is fixed.")),
      drag("u109e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Stars", "shine", "at", "night."], E2("at night بلا أداة في النهاية.", "at night with no article at the end.")),
    ],
  }),
  U("u110", 110, "articles-nouns", {
    title_ar: "قليل من وقليلون", title_en: "A Little and A Few",
    subtitle_ar: "ماء قليل وأصدقاء قليلون", subtitle_en: "A little water, a few friends",
    level: "B1", minutes: 9, animation_id: "little-few",
    tags: ["a little", "a few", "small quantities", "countable split"],
    explanation_ar: "a little لغير القابل للعد بكمية صغيرة موجبة: قليل من الماء يكفي. وa few للقابل للعد بجمعه: أصدقاء قليلون.\n\nوالفرق عن littlefew بلا a هو نبرة النفي؛ بلا a تعني لا شيء تقريباً بشكل سلبي. راجع الأمثلة بالأسفل للكمية الصغيرة الموجبة والسلبية.",
    explanation_en: "a little is for a small positive amount of uncountables: a little water is enough. And a few is for countable plurals: a few friends.\n\nThe difference from little/few without a is negative tone; without a it means almost none, negatively. See the examples below for positive versus negative small quantities.",
    examples: [
      ex("I need a little milk.", "أحتاج قليلاً من الحليب.", "موجبة صغيرة لغير القابل.", "Positive small for uncountables."),
      ex("She has a few friends.", "لديها أصدقاء قليلون.", "جمع قابل بـ a few.", "Countable plural with a few."),
      ex("There is little time left.", "الوقت المتبقي قليل جداً (سلبي).", "بلا a نبرة سلبية.", "Without a, negative tone."),
      ex("Few students passed the exam.", "قلة من الطلاب نجحت.", "few بلا a للندرة السلبية.", "few without a for scarcity."),
    ],
    key_points: [
      kp("a little لغير القابل للعد الموجب.", "a little for positive uncountable amounts."),
      kp("a few للقابل للعد الموجب.", "a few for positive countable amounts."),
      kp("بلا a النبرة سلبية نادرة.", "Without a the tone turns negative and rare."),
      kp("القابلية للعد تحدد الاختيار.", "Countability decides the choice."),
    ],
    exercises: [
      mcq("u110e1", "أكمل بغير القابل الموجب: I need ___ milk.", "Complete positive uncountable: I need ___ milk.", ["a little", "a few", "little milk is", "few milks"], 0, E2("حليب غير قابل موجب ← a little.", "Positive uncountable takes a little.")),
      mcq("u110e2", "أكمل بالقابل الموجب: She has ___ friends.", "Complete positive countable: She has ___ friends.", ["a few", "a little", "few friend", "a fews"], 0, E2("أصدقاء معدودون ← a few.", "Countable friends take a few.")),
      fill("u110e3", "أكمل بالنبرة السلبية: There is ___ time left.", "Complete negative tone: There is ___ time left.", ["little"], E2("وقت شحيح سلبي ← little بلا a.", "Scarce time takes little, no a.")),
      fill("u110e4", "أكمل بندرة سلبية: ___ students passed the exam.", "Complete negative scarcity: ___ students passed the exam.", ["Few"], E2("قلة ناجحة ← Few بلا a.", "Scarce passes take Few, no a.")),
      mcq("u110e5", "اختر الموجب الصغير الصحيح:", "Choose the correct positive small:", ["a little water", "a few water", "little a water", "a little waters"], 0, E2("الوحيدة: a little water.", "Only: a little water.")),
      drag("u110e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "need", "a", "little", "milk."], E2("a little قبل الاسم غير القابل.", "a little before the uncountable noun.")),
    ],
  }),
  U("u111", 111, "articles-nouns", {
    title_ar: "مراجعة الأدوات: أول ذكر وثانيه", title_en: "Articles Review: First and Second Mention",
    subtitle_ar: "اشتريت كتاباً. الكتاب ممتع", subtitle_en: "Bought a book. The book is great",
    level: "B1", minutes: 10, animation_id: "articles-review",
    tags: ["articles review", "first mention", "second mention"],
    explanation_ar: "قاعدة السرد الذهبية: أول ذكر لشيء جديد بـ a/an، وثاني ذكر له بـ the لأنه صار معروفاً للطرفين.\n\nوالأسماء العامة بلا أداة كما تعلمنا في الوحدات السابقة. راجع الأمثلة بالأسفل لسلسلة الذكر الأول والثاني.",
    explanation_en: "The golden storytelling rule: first mention of a new thing takes a/an, second mention takes the because both speakers now know it.\n\nGeneral nouns take no article as learned in earlier units. See the examples below for first-then-second mention chains.",
    examples: [
      ex("I bought a book. The book is interesting.", "اشتريت كتاباً. الكتاب ممتع.", "أولاً a ثم the.", "First a, then the."),
      ex("She saw a bird in the garden. The bird was singing.", "رأت طائراً في الحديقة. كان الطائر يغرد.", "طائر جديد ثم معروف.", "New bird, then known bird."),
      ex("He is a teacher. Teachers help us.", "هو معلم. المعلمون يساعدوننا.", "مهنة مفردة ثم نوع عام.", "A job, then the general kind."),
      ex("Water is useful.", "الماء مفيد (عموماً).", "عام بلا أداة أصلاً.", "General with no article from the start."),
    ],
    key_points: [
      kp("أول ذكر جديد بـ a/an.", "First new mention takes a/an."),
      kp("ثاني ذكر معروف بـ the.", "Second known mention takes the."),
      kp("العام بلا أداة من البداية.", "Generals take no article from the start."),
    ],
    exercises: [
      mcq("u111e1", "أكمل أول ذكر: I bought ___ book.", "Complete first mention: I bought ___ book.", ["a", "the", "an book is", "(لا شيء) book"], 0, E2("أول ذكر ← a book.", "First mention takes a book.")),
      mcq("u111e2", "أكمل ثاني ذكر: The book is ___. (ممتع)", "Complete second mention: The book is ___. (interesting)", ["interesting", "an interesting", "interesting the", "interestings"], 0, E2("ثاني ذكر معروف ← The book.", "Second mention takes The book.")),
      fill("u111e3", "أكمل بسلسلة كاملة: She saw ___ bird. The bird was singing.", "Complete the chain: She saw ___ bird. The bird was singing.", ["a"], E2("طائر جديد أولاً ← a bird.", "New bird first takes a bird.")),
      fill("u111e4", "أكمل بالعام: ___ are useful. (الكتب عموماً)", "Complete general: ___ are useful. (Books)", ["Books"], E2("عام بلا أداة ← Books.", "General takes Books, no article.")),
      mcq("u111e5", "اختر سلسلة الذكر الصحيحة:", "Choose the correct mention chain:", ["I bought a book. The book is great.", "I bought the book. A book is great yesterday.", "I buy a book the great is", "A book I bought the is great"], 0, E2("a ثم the سلسلة صحيحة وحيدة.", "a then the is the only correct chain.")),
      drag("u111e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "bought", "a", "book."], E2("أول ذكر بـ a book.", "First mention with a book.")),
    ],
  }),
];

const existing = new Map(data.units.map((u) => [u.id, u]));
for (const unit of NEW_UNITS) {
  if (existing.has(unit.id)) console.log(`${unit.id} موجودة — تخطي`);
  else { data.units.push(unit); console.log(`${unit.id} أُضيفت`); }
}
data.units.sort((a, b) => a.order - b.order);
writeFileSync(PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("units total:", data.units.length);
