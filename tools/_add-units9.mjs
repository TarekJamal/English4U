/* دفعة الوحدات السابعة (ب): u82-u95 بنفس قالب الوحدات الحالية */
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
  U("u82", 82, "ing-to", {
    title_ar: "المصدر للغرض: to للسبب", title_en: "Infinitive of Purpose: To for Reasons",
    subtitle_ar: "خرجت لأشتري الحليب", subtitle_en: "Went out to buy milk",
    level: "B1", minutes: 9, animation_id: "purpose-infinitive",
    tags: ["purpose", "in order to", "to infinitive", "reasons"],
    explanation_ar: "المصدر المسبوق بـ to يأتي كثيراً للغرض والسبب: ذهبت لأشتري الحليب. وهو جواب سؤال لماذا؟\n\nوصيغة in order to أرسم وأوضح، وso as to أقل استعمالاً في الكلام اليومي. راجع الأمثلة بالأسفل لصيغ الغرض الثلاث.",
    explanation_en: "The to-infinitive often expresses purpose and reason: I went out to buy milk. It answers the question why?\n\nAnd in order to is more formal and explicit, while so as to is rarer in daily speech. See the examples below for the three purpose forms.",
    examples: [
      ex("I went out to buy milk.", "خرجت لأشتري الحليب.", "to للغرض مباشرة.", "to directly for purpose."),
      ex("She studies hard in order to pass.", "تذاكر بجدية لتنجح.", "in order to رسمية أوضح.", "in order to is more formal."),
      ex("We ran to catch the bus.", "ركضنا لنلحق بالحافلة.", "غرض السرعة.", "A speed purpose."),
      ex("He works to support his family.", "يعمل ليعيل عائلته.", "to مع عمل يومي.", "to with daily work."),
    ],
    key_points: [
      kp("to + فعل للغرض والسبب.", "to + verb for purpose and reason."),
      kp("in order to رسمية أوضح.", "in order to is more formal and explicit."),
      kp("so as to أقل استعمالاً يومياً.", "so as to is rarer in daily speech."),
    ],
    exercises: [
      mcq("u82e1", "أكمل بالغرض: I went out ___ buy milk.", "Complete purpose: I went out ___ buy milk.", ["to", "for buy", "buying", "buy yesterday"], 0, E2("الغرض ← to buy.", "Purpose takes to buy.")),
      mcq("u82e2", "أكمل بالرسمية: She studies hard ___ to pass.", "Complete formal: She studies hard ___ to pass.", ["in order", "for order", "order to yesterday", "in orders"], 0, E2("رسمية أوضح ← in order to.", "Formal clarity takes in order to.")),
      fill("u82e3", "أكمل: We ran ___ catch the bus.", "Complete: We ran ___ catch the bus.", ["to"], E2("ركض لغرض ← to catch.", "Running for a purpose takes to catch.")),
      fill("u82e4", "أكمل: I went out to ___ milk. (شراء)", "Complete: I went out to ___ milk. (buy)", ["buy"], E2("بعد to الفعل الأصلي buy.", "After to comes the base verb buy.")),
      mcq("u82e5", "اختر جواب لماذا الصحيح:", "Choose the correct why-answer:", ["To buy milk", "For buy milk yesterday", "Buy milk to going", "Milk buy to out"], 0, E2("الغرض يبدأ بـ to buy.", "Purposes start with to buy.")),
      drag("u82e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "went", "out", "to", "buy", "milk."], E2("to buy في النهاية للغرض.", "to buy at the end for purpose.")),
    ],
  }),
  U("u83", 83, "ing-to", {
    title_ar: "بدء واستمرار: start بلا نهاية", title_en: "Start, Begin and Continue",
    subtitle_ar: "بدأت تمطر في الظهر", subtitle_en: "Started raining at noon",
    level: "A2", minutes: 8, animation_id: "start-forms",
    tags: ["start", "begin", "continue", "ing preferring"],
    explanation_ar: "أفعال البدء والاستمرار (start, begin, continue) تفضل صيغة -ing بعدها غالباً، خاصة مع أفعال الحركة والطقس.\n\nوتقبل to أيضاً بمعنى متقارب في معظم السياقات. راجع الأمثلة بالأسفل للتفضيل العملي.",
    explanation_en: "Start, begin and continue usually prefer the -ing form after them, especially with movement and weather verbs.\n\nThey also accept to with a similar meaning in most contexts. See the examples below for the practical preference.",
    examples: [
      ex("It started raining at noon.", "بدأ المطر في الظهر.", "start + -ing مفضلة.", "start + ing preferred."),
      ex("She began working at nine.", "بدأت العمل في التاسعة.", "begin + -ing.", "begin + ing."),
      ex("They continued walking all day.", "واصلوا المشي طوال اليوم.", "continue + -ing.", "continue + ing."),
      ex("He started to cry suddenly.", "بدأ يبكي فجأة.", "to مقبولة أيضاً هنا.", "to also works here."),
    ],
    key_points: [
      kp("start/begin/continue تفضل -ing غالباً.", "start/begin/continue usually prefer -ing."),
      kp("to مقبولة بمعنى متقارب غالباً.", "to usually accepts with a similar meaning."),
      kp("مع أفعال الطقس -ing هي الغالبة.", "With weather verbs -ing dominates."),
    ],
    exercises: [
      mcq("u83e1", "أكمل بالمفضلة: It started ___ at noon.", "Complete the preferred: It started ___ at noon.", ["raining", "to raining", "rains yesterday", "rain yesterday noon"], 0, E2("مفضلة ← raining.", "Preferred: raining.")),
      mcq("u83e2", "أكمل: She began ___ at nine.", "Complete: She began ___ at nine.", ["working", "to working", "work yesterday", "works"], 0, E2("begin + ing: working.", "begin + ing: working.")),
      fill("u83e3", "أكمل: They continued ___ all day. (مشي)", "Complete: They continued ___ all day. (walking)", ["walking"], E2("continue + -ing: walking.", "continue + ing: walking.")),
      fill("u83e4", "أكمل بالمقبولة أيضاً: He started ___ cry suddenly.", "Complete with also-accepted: He started ___ cry suddenly.", ["to"], E2("to مقبولة بعد start هنا.", "to is accepted after start here.")),
      mcq("u83e5", "اختر الغالبة مع الطقس:", "Choose the usual with weather:", ["started raining", "started to raining", "started rains", "start rain yesterday"], 0, E2("الغالبة: started raining.", "Usual: started raining.")),
      drag("u83e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["It", "started", "raining", "at", "noon."], E2("start + raining تركيب كامل.", "start + raining is the full form.")),
    ],
  }),
  U("u84", 84, "articles-nouns", {
    title_ar: "أدوات المهن والجنسيات", title_en: "Articles with Jobs and Nationalities",
    subtitle_ar: "أصبحت طبيبة ومعلمة", subtitle_en: "Became a doctor, is a teacher",
    level: "A2", minutes: 8, animation_id: "job-articles",
    tags: ["professions", "a an jobs", "nationalities", "the french"],
    explanation_ar: "بعد أفعال الكينونة والتحول (be, become) نضع a/an قبل المهن دائماً: هي طبيبة، وأصبح معلماً.\n\nوالجنسيات كأسماء مجموعات تأخذ the: الفرنسيون، واليابانيون. أما اللغات فبلا أداة كما تعلمنا سابقاً.\n\nراجع الأمثلة بالأسفل لأدوات المهن والجنسيات معاً.",
    explanation_en: "After be and become we always put a/an before jobs: She is a doctor, He became a teacher.\n\nNationality groups take the: the French, the Japanese. Languages, as learned before, take no article.\n\nSee the examples below for job and nationality articles together.",
    examples: [
      ex("She became a doctor.", "أصبحت طبيبة.", "مهنة بعد become بـ a.", "A job after become takes a."),
      ex("He is a teacher.", "هو معلم.", "مهنة بعد be بـ a.", "A job after be takes a."),
      ex("She is an engineer.", "هي مهندسة.", "an قبل صوت متحرك.", "an before a vowel sound."),
      ex("The French are friendly.", "الفرنسيون ودودون.", "جنسية مجموعة بـ the.", "Nationality groups take the."),
    ],
    key_points: [
      kp("المهن بعد be/become تأخذ a/an دائماً.", "Jobs after be/become always take a/an."),
      kp("الجنسيات المجموعية تأخذ the.", "Nationality groups take the."),
      kp("اللغات كأسماء بلا أداة.", "Languages as nouns take no article."),
    ],
    exercises: [
      mcq("u84e1", "أكمل بمهنة: She became ___ doctor.", "Complete with a job: She became ___ doctor.", ["a", "the", "(لا شيء)", "an doctor is"], 0, E2("مهنة مفردة ← a doctor.", "Singular job takes a doctor.")),
      mcq("u84e2", "أكمل بصوت متحرك: He is ___ engineer.", "Complete with vowel sound: He is ___ engineer.", ["an", "a", "the engineer is", "(لا شيء)"], 0, E2("صوت متحرك ← an engineer.", "Vowel sounds take an engineer.")),
      fill("u84e3", "أكمل بجنسية مجموعة: ___ French are friendly.", "Complete with nationality group: ___ French are friendly.", ["The"], E2("مجموعة جنسية ← The French.", "Nationality groups take The.")),
      fill("u84e4", "أكمل بالمهنة: She is ___ teacher.", "Complete the job: She is ___ teacher.", ["a"], E2("مهنة معروضة ← a teacher.", "Presented job takes a teacher.")),
      mcq("u84e5", "اختر الصحيح للمهنة:", "Choose the correct job form:", ["become a teacher", "become teacher a yesterday", "becomes teacher a", "become an teacher is"], 0, E2("become a teacher كاملة.", "become a teacher complete.")),
      drag("u84e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["She", "became", "a", "doctor."], E2("a قبل المهنة doctor.", "a before the job doctor.")),
    ],
  }),
  U("u85", 85, "articles-nouns", {
    title_ar: "تعميمات بلا أداة", title_en: "Generalisations with No Article",
    subtitle_ar: "الكتب مفيدة عموماً", subtitle_en: "Books are useful in general",
    level: "B1", minutes: 9, animation_id: "plural-generals",
    tags: ["generalisations", "zero article plurals", "general truths"],
    explanation_ar: "الجمع العام بلا أداة يصف النوع كله: الكتب مفيدة عموماً. أما الجمع المحدد المعروف فيأخذ the: الكتب هنا جديدة.\n\nوالفرق بينهما هو التعميم مقابل التعيين؛ نفس القاعدة تحكم غير القابل للعد في الوحدة السابقة.\n\nراجع الأمثلة بالأسفل للفرق بين العام والمحدد في الجمع.",
    explanation_en: "A general plural with no article describes the whole kind: Books are useful. A specific known plural takes the: The books here are new.\n\nThe difference is generalisation versus specification; the same rule governed uncountables in the previous unit.\n\nSee the examples below for the general-versus-specific plural split.",
    examples: [
      ex("Books are useful.", "الكتب مفيدة (عموماً).", "جمع عام بلا أداة.", "A general plural, no article."),
      ex("The books here are new.", "الكتب هنا جديدة.", "جمع محدد معروف ← the.", "A specific known plural takes the."),
      ex("Teachers help us.", "المعلمون يساعدوننا (عموماً).", "نوع كامل بلا أداة.", "The whole kind, no article."),
      ex("The teachers in our school are kind.", "المعلمون في مدرستنا لطفاء.", "مجموعة محددة ← the teachers.", "A specific group takes the teachers."),
    ],
    key_points: [
      kp("الجمع العام بلا أداة للنوع كله.", "General plurals take no article for whole kinds."),
      kp("الجمع المحدد المعروف بـ the.", "Specific known plurals take the."),
      kp("نفس قاعدة غير القابل للعد العام.", "Same rule as general uncountables."),
    ],
    exercises: [
      mcq("u85e1", "أكمل بالعام: ___ are useful.", "Complete the general: ___ are useful.", ["Books", "The books here", "A books", "Book is"], 0, E2("النوع كله ← Books بلا أداة.", "Whole kinds take Books, no article.")),
      mcq("u85e2", "أكمل بالمحدد: ___ books here are new.", "Complete the specific: ___ books here are new.", ["The", "A", "An", "(لا شيء) here"], 0, E2("محددة هنا ← The books.", "Specific here takes The books.")),
      fill("u85e3", "أكمل بالنوع العام: ___ help us every day. (المعلمون عموماً)", "Complete the general kind: ___ help us every day. (Teachers)", ["Teachers"], E2("النوع العام: Teachers بلا أداة.", "General kind: Teachers, no article.")),
      fill("u85e4", "أكمل بالمجموعة المحددة: The teachers in our ___ are kind.", "Complete the specific group: The teachers in our ___ are kind.", ["school"], E2("مدرستنا محددة ← school بلا إضافة أداة ثانية.", "Our school completes the specific group.")),
      mcq("u85e5", "اختر الصحيح للتعميم:", "Choose the correct generalisation:", ["Books are useful", "The books are useful here now yesterday", "A books are useful", "Books is useful general"], 0, E2("تعميم صحيح: Books are useful.", "Correct generalisation: Books are useful.")),
      drag("u85e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Books", "are", "useful."], E2("جمع عام بلا أداة في المقدمة.", "General plural with no article up front.")),
    ],
  }),
  U("u86", 86, "pronouns", {
    title_ar: "انعكاس التأكيد", title_en: "Reflexive Emphasis",
    subtitle_ar: "فعلته بنفسي وبكل تأكيد", subtitle_en: "Did it by myself",
    level: "B1", minutes: 8, animation_id: "reflexive-emphasis",
    tags: ["reflexive emphasis", "by myself", "all by herself"],
    explanation_ar: "الضمائر الانعكاسية تُستعمل للتأكيد بمعنى «بنفسي تماماً» أو «وحيداً» بعد الضمير العادي: فعلته بنفسي، وحضر وحده.\n\nوهي ليست مفعولاً هنا بل تأكيد إضافي على الذات. راجع الأمثلة بالأسفل لاستعمالي التأكيد والوحدة.",
    explanation_en: "Reflexive pronouns are used for emphasis meaning 'personally' or 'alone' after the normal pronoun: I did it myself, He came by himself.\n\nHere they are not objects but extra emphasis on the self. See the examples below for emphasis and alone uses.",
    examples: [
      ex("I did it by myself.", "فعلته بنفسي.", "تأكيد: بنفسي تماماً.", "Emphasis: personally."),
      ex("She did it all by herself.", "فعلته وحدها تماماً.", "وحيدة كلياً.", "Completely alone."),
      ex("Did you enjoy yourself?", "هل استمتعت؟", "انعكاسي مع enjoy (مراجعة).", "Reflexive with enjoy (review)."),
      ex("We painted the room ourselves.", "دهنا الغرفة بأنفسنا.", "جمع متعاون بالتأكيد.", "Joint emphasis with ourselves."),
    ],
    key_points: [
      kp("للتأكيد الشخصي: by myself.", "For personal emphasis: by myself."),
      kp("للوحدة الكاملة: all by herself.", "For complete aloneness: all by herself."),
      kp("ليست مفعولاً بل تأكيداً إضافياً.", "Emphasis, not an object here."),
    ],
    exercises: [
      mcq("u86e1", "أكمل بالتأكيد: I did it by ___.", "Complete emphasis: I did it by ___.", ["myself", "me", "mine", "my self"], 0, E2("تأكيد شخصي ← myself.", "Personal emphasis takes myself.")),
      mcq("u86e2", "أكمل بالوحدة: She did it all by ___.", "Complete aloneness: She did it all by ___.", ["herself", "her", "hers", "she self"], 0, E2("وحدة كاملة ← herself.", "Complete aloneness takes herself.")),
      fill("u86e3", "أكمل بالاستمتاع: Did you enjoy ___?", "Complete enjoyment: Did you enjoy ___?", ["yourself"], E2("enjoy yourself تركيب ثابت.", "enjoy yourself is fixed.")),
      fill("u86e4", "أكمل بالجمع المؤكد: We painted the room ___.", "Complete joint emphasis: We painted the room ___.", ["ourselves"], E2("جمع مؤكد ← ourselves.", "Joint emphasis takes ourselves.")),
      mcq("u86e5", "اختر التأكيد الصحيح:", "Choose the correct emphasis:", ["I did it by myself", "I did it myself by", "I by myself did it yesterday", "I did myself it by"], 0, E2("by myself في النهاية صحيحة.", "by myself at the end is correct.")),
      drag("u86e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "did", "it", "by", "myself."], E2("by myself تأكيد في النهاية.", "by myself emphasises at the end.")),
    ],
  }),
  U("u87", 87, "pronouns", {
    title_ar: "كل وواحد: each وevery", title_en: "Each, Every, Both and Neither",
    subtitle_ar: "كل طالب وكلاهما ولا هذا ولا ذاك", subtitle_en: "Each, every, both, neither",
    level: "B1", minutes: 9, animation_id: "determiners",
    tags: ["each every", "both neither", "determiners", "singular verbs"],
    explanation_ar: "each وevery يأخذان مفرداً دائماً وفعلاً مفرداً: كل طالب لديه كتاب. والفرق أن each يركز على الأفراد منفردين، وevery على المجموعة كاملة.\n\nوboth للاثنين معاً بفعل جمع، وneither للنفي بين اثنين. راجع الأمثلة بالأسفل للفروق الأربعة.",
    explanation_en: "each and every always take a singular noun and singular verb: Each student has a book. The difference is that each focuses on individuals separately, while every focuses on the whole group.\n\nAnd both means the two together with a plural verb, while neither negates between two. See the examples below for the four differences.",
    examples: [
      ex("Each student has a book.", "لدى كل طالب كتاب.", "each مفرد وفعل مفرد.", "each with singular noun and verb."),
      ex("Every student was ready.", "كان كل طالب جاهزاً.", "every للمجموعة كاملة.", "every for the whole group."),
      ex("Both pens work.", "كل من القلمين يعمل.", "both لاثنين بفعل جمع.", "both for two with a plural verb."),
      ex("Neither pen works.", "لا هذا القلم ولا ذاك يعمل.", "neither للنفي بين اثنين.", "neither negates between two."),
    ],
    key_points: [
      kp("each وevery مع مفرد وفعل مفرد.", "each and every with singular nouns and verbs."),
      kp("each للأفراد وevery للمجموعة.", "each for individuals, every for the group."),
      kp("both للاثنين وneither لنفيهما معاً.", "both for two, neither negates both."),
    ],
    exercises: [
      mcq("u87e1", "أكمل بالمفرد: Each student ___ a book.", "Complete singular: Each student ___ a book.", ["has", "have", "are having", "haves"], 0, E2("each مفرد ← has.", "each singular takes has.")),
      mcq("u87e2", "أكمل بالمجموعة: Every student ___ ready yesterday.", "Complete group: Every student ___ ready yesterday.", ["was", "were", "are", "have"], 0, E2("every مفرد ← was.", "every singular takes was.")),
      fill("u87e3", "أكمل بالاثنين: ___ pens work well.", "Complete the pair: ___ pens work well.", ["Both"], E2("الاثنان معاً ← Both.", "Both together takes Both.")),
      fill("u87e4", "أكمل بالنفي الثنائي: ___ pen works.", "Complete dual negation: ___ pen works.", ["Neither"], E2("لا هذا ولا ذاك ← Neither.", "Neither negates both.")),
      mcq("u87e5", "اختر الصحيح للأفراد منفردين:", "Choose correct for individuals:", ["Each student has a book", "Each students have a book", "Every student have books", "Each student are ready"], 0, E2("each + مفرد + فعل مفرد.", "each + singular + singular verb.")),
      drag("u87e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Each", "student", "has", "a", "book."], E2("each في المقدمة وفعل has.", "each first, has as verb.")),
    ],
  }),
  U("u88", 88, "adjectives-adverbs", {
    title_ar: "أقل: fewer مقابل less", title_en: "Fewer Versus Less",
    subtitle_ar: "كتب أقل وماء أقل", subtitle_en: "Fewer books, less water",
    level: "B1", minutes: 8, animation_id: "fewer-less",
    tags: ["fewer", "less", "countable uncountable", "quantities"],
    explanation_ar: "fewer للأشياء القابلة للعد: كتب أقل. وless لغير القابلة للعد: ماء أقل. وهما وجهان لعملة الكمية نفسها بمقياسين مختلفين.\n\nوفي الاستعمال اليومي يُسمح بـ less مع الأعداد والمال والزمن. راجع الأمثلة بالأسفل للتقسيم العملي.",
    explanation_en: "fewer is for countable things: fewer books. And less is for uncountables: less water. They are two faces of quantity with two different measures.\n\nIn everyday use less is allowed with numbers, money and time. See the examples below for the practical split.",
    examples: [
      ex("I have fewer books than you.", "لديّ كتب أقل منك.", "قابل للعد ← fewer.", "Countable takes fewer."),
      ex("Please drink less coffee.", "اشرب قهوة أقل من فضلك.", "غير قابل للعد ← less.", "Uncountable takes less."),
      ex("There is less time now.", "الوقت أقل الآن.", "less مع الزمن مقبول يومياً.", "less with time is fine daily."),
      ex("Students have fewer problems now.", "الطلاب لديهم مشاكل أقل الآن.", "مشاكل قابلة للعد ← fewer.", "Problems are countable: fewer."),
    ],
    key_points: [
      kp("fewer للقابل للعد حصراً.", "fewer only for countables."),
      kp("less لغير القابل للعد.", "less for uncountables."),
      kp("less تُقبل مع الأعداد والمال والزمن يومياً.", "less is accepted with numbers, money and time."),
    ],
    exercises: [
      mcq("u88e1", "أكمل بالقابل للعد: I have ___ books than you.", "Complete countable: I have ___ books than you.", ["fewer", "less", "least books", "fewest coffee"], 0, E2("كتب قابلة للعد ← fewer.", "Countable books take fewer.")),
      mcq("u88e2", "أكمل بغير القابل للعد: Drink ___ coffee, please.", "Complete uncountable: Drink ___ coffee, please.", ["less", "fewer", "few", "lessest"], 0, E2("قهوة غير قابلة ← less.", "Coffee uncountable takes less.")),
      fill("u88e3", "أكمل بالزمن: There is ___ time now.", "Complete time: There is ___ time now.", ["less"], E2("زمن يومياً ← less time.", "Daily time takes less time.")),
      fill("u88e4", "أكمل بالمشاكل المعدودة: Students have ___ problems now.", "Complete countable problems: Students have ___ problems now.", ["fewer"], E2("مشاكل معدودة ← fewer.", "Countable problems take fewer.")),
      mcq("u88e5", "اختر الصحيح للمال:", "Choose correct for money:", ["less money", "fewer money", "few money", "lessen money"], 0, E2("مال غير قابل ← less money.", "Money uncountable takes less money.")),
      drag("u88e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "have", "fewer", "books", "than", "you."], E2("fewer books تركيب كامل.", "fewer books is the full form.")),
    ],
  }),
  U("u89", 89, "adjectives-adverbs", {
    title_ar: "ترتيب الصفات", title_en: "Adjective Order",
    subtitle_ar: "طاولة مستديرة قديمة جميلة", subtitle_en: "Beautiful old round table",
    level: "B1", minutes: 9, animation_id: "adjective-order",
    tags: ["adjective order", "opinion size age", "multiple adjectives"],
    explanation_ar: "عندما تتعدد الصفات قبل الاسم تتبع ترتيباً ثابتاً: رأي، ثم حجم، ثم عمر، ثم شكل، ثم لون، ثم أصل، ثم مادة، ثم غرض.\n\nمثال: طاولة مستديرة قديمة جميلة. عكس الترتيب يبدو غريباً فورياً للأذن الإنجليزية حتى لو كان المعنى واضحاً.\n\nراجع الأمثلة بالأسفل لترتيب الصفات المتعددة.",
    explanation_en: "With several adjectives before a noun, a fixed order applies: opinion, size, age, shape, colour, origin, material, purpose.\n\nFor example: a beautiful old round table. Reversing the order sounds immediately strange to English ears even if meaning is clear.\n\nSee the examples below for multiple-adjective ordering.",
    examples: [
      ex("She bought a beautiful old round table.", "اشترت طاولة مستديرة قديمة جميلة.", "رأي ثم عمر ثم شكل.", "Opinion, age, then shape."),
      ex("It is a big old house.", "إنه بيت كبير قديم.", "حجم ثم عمر.", "Size before age."),
      ex("He drives a fast red car.", "يقود سيارة حمراء سريعة.", "سرعة (رأي) ثم لون.", "Speed-opinion before colour."),
      ex("We need a long wooden spoon.", "نحتاج ملعقة خشبية طويلة.", "طول ثم مادة.", "Length before material."),
    ],
    key_points: [
      kp("الترتيب: رأي حجم عمر شكل لون أصل مادة غرض.", "Order: opinion size age shape colour origin material purpose."),
      kp("العكس يبدو غريباً فوراً للأذن.", "Reversing it sounds instantly strange."),
      kp("الغرض الأقرب للاسم دائماً آخراً.", "Purpose adjective sits closest to the noun."),
    ],
    exercises: [
      mcq("u89e1", "اختر الترتيب الصحيح:", "Choose the correct order:", ["a beautiful old round table", "a round old beautiful table", "an old beautiful round table yesterday", "a table round old beautiful"], 0, E2("رأي ثم عمر ثم شكل.", "Opinion, age, shape.")),
      mcq("u89e2", "أكمل بالحجم قبل العمر: It is a ___ old house.", "Complete size before age: It is a ___ old house.", ["big", "old big", "bigly old", "oldest big"], 0, E2("حجم قبل عمر: big old.", "Size before age: big old.")),
      fill("u89e3", "أكمل باللون بعد الشكل: a round ___ table", "Complete colour after shape: a round ___ table", ["red"], E2("شكل ثم لون: round red.", "Shape then colour: round red.")),
      fill("u89e4", "أكمل بالمادة قبل الغرض: a wooden ___ spoon (للأكل)", "Complete material before purpose: a wooden ___ spoon (eating)", ["eating"], E2("مادة ثم غرض: wooden eating spoon.", "Material then purpose: wooden eating spoon.")),
      mcq("u89e5", "اختر الترتيب الصحيح:", "Choose the correct order:", ["a long wooden spoon", "a wooden long spoon", "a spoon wooden long", "long spoon wooden a"], 0, E2("طول ثم مادة: long wooden.", "Length then material: long wooden.")),
      drag("u89e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["It", "is", "a", "big", "old", "house."], E2("حجم ثم عمر قبل الاسم.", "Size then age before the noun.")),
    ],
  }),
  U("u90", 90, "conjunctions", {
    title_ar: "السبب: since وas", title_en: "Reason: Since and As",
    subtitle_ar: "بما أن المطر نزل بقينا", subtitle_en: "Since it rained, we stayed",
    level: "B1", minutes: 8, animation_id: "reason-connectors",
    tags: ["since", "as", "because", "reasons"],
    explanation_ar: "للسسبب ثلاث أدوات حسب الرسمية: because الأكثر استعمالاً، وsince وas للأسلوب الأرسم في بداية الجملة غالباً.\n\nوالنتيجة بـ so تأتي بعد السبب بعده. راجع الأمثلة بالأسفل لأدوات السبب الثلاث مع النتيجة.",
    explanation_en: "Three tools express reason by formality: because is most common, while since and as are more formal and usually open the sentence.\n\nThe result with so follows the reason. See the examples below for the three reason tools with results.",
    examples: [
      ex("Since it rained, we stayed home.", "بما أنها أمطرت بقينا في البيت.", "since في البداية رسمياً.", "since opens formally."),
      ex("As it was cold, we stayed in.", "وحيث كان بارداً بقينا بالداخل.", "as سببية رسمية.", "causal as, formal."),
      ex("Because it rained, we stayed home.", "لأنها أمطرت بقينا في البيت.", "because الأشيع يومياً.", "because is most common daily."),
      ex("It rained, so we stayed home.", "أمطرت فبقينا في البيت.", "so للنتيجة بعد السبب.", "so for the result after the cause."),
    ],
    key_points: [
      kp("because الأشيع وsince/as للأرسم.", "because most common; since/as more formal."),
      kp("since وas تفتتحان الجملة غالباً.", "since and as usually open sentences."),
      kp("so للنتيجة بعد جملة السبب.", "so gives the result after the cause clause."),
    ],
    exercises: [
      mcq("u90e1", "أكمل بالسبب الرسمي الأول: ___ it rained, we stayed home.", "Complete formal reason first: ___ it rained, we stayed home.", ["Since", "So", "Because of rain is", "Therefore"], 0, E2("في البداية رسمياً ← Since.", "Opening formally takes Since.")),
      mcq("u90e2", "أكمل: As it was cold, we ___ in.", "Complete: As it was cold, we ___ in.", ["stayed", "stay yesterday", "stays", "stayed in cold"], 0, E2("بعد as جملة ماضية stayed.", "After as comes stayed.")),
      fill("u90e3", "أكمل بالنتيجة: It rained, ___ we stayed home.", "Complete the result: It rained, ___ we stayed home.", ["so"], E2("نتيجة بعد السبب ← so.", "Results take so.")),
      fill("u90e4", "أكمل بالأشيع: ___ it rained, we stayed home. (لأنها)", "Complete most common: ___ it rained, we stayed home. (because)", ["Because"], E2("الأشيع يومياً ← Because.", "Most common daily takes Because.")),
      mcq("u90e5", "اختر ترتيب السبب الصحيح:", "Choose the correct causal order:", ["Since it rained, we stayed home", "So it rained, since we stayed home", "It rained since, we stayed home", "Since stayed we home it rained"], 0, E2("since + سبب ثم نتيجة.", "since + cause, then result.")),
      drag("u90e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Since", "it", "rained,", "we", "stayed", "home."], E2("سبب since أولاً ثم النتيجة.", "since-cause first, then the result.")),
    ],
  }),
  U("u91", 91, "conjunctions", {
    title_ar: "عندما حتى: as soon as وuntil", title_en: "As Soon As and Until",
    subtitle_ar: "فور وصولك اتصل وحتى أعود", subtitle_en: "As soon as you arrive, call me",
    level: "B1", minutes: 9, animation_id: "as-soon-as",
    tags: ["as soon as", "until", "before after", "time clauses"],
    explanation_ar: "as soon as تعني «فور» حدثاً يليه آخر مباشرة بلا فجوة: فور وصولك اتصل بي.\n\nوuntil تعني الاستمرار حتى نقطة: انتظر حتى أعود. والفرق بينهما فوري مقابل ممتد.\n\nراجع الأمثلة بالأسفل للفوري والممتد معاً.",
    explanation_en: "as soon as means 'the moment' one event directly follows another with no gap: call me as soon as you arrive.\n\nAnd until means continuing up to a point: wait until I come back. The contrast is instant versus extended.\n\nSee the examples below for instant and extended together.",
    examples: [
      ex("Call me as soon as you arrive.", "اتصل بي فور وصولك.", "فوري بلا فجوة.", "Instant, no gap."),
      ex("Wait here until I come back.", "انتظر هنا حتى أعود.", "ممتد حتى نهاية.", "Extended until an endpoint."),
      ex("As soon as he saw me, he waved.", "فور رؤيتي لوّح بيده.", "تلازم فوري.", "Instant sequence."),
      ex("Stay until six, please.", "ابق حتى السادسة من فضلك.", "حتى السادسة ممتداً.", "Staying until six, extended."),
    ],
    key_points: [
      kp("as soon as فوري بلا فجوة.", "as soon as is instant, no gap."),
      kp("until ممتد حتى نقطة نهاية.", "until extends to an endpoint."),
      kp("كلاهما يفتتح جملة الزمان غالباً.", "Both usually open time clauses."),
    ],
    exercises: [
      mcq("u91e1", "أكمل بالفوري: Call me ___ you arrive.", "Complete instant: Call me ___ you arrive.", ["as soon as", "until arriving", "before arrive yesterday", "since arrive"], 0, E2("فور الوصول ← as soon as.", "On arrival takes as soon as.")),
      mcq("u91e2", "أكمل بالممتد: Wait here ___ I come back.", "Complete extended: Wait here ___ I come back.", ["until", "as soon", "before arriving here", "since arriving"], 0, E2("حتى العودة ← until.", "Until the return takes until.")),
      fill("u91e3", "أكمل بالتلازم الفوري: As soon as he saw me, he ___.", "Complete instant sequence: As soon as he saw me, he ___.", ["waved"], E2("لوّح فوراً ← waved.", "Waved instantly takes waved.")),
      fill("u91e4", "أكمل بالممتد: Stay ___ six, please.", "Complete extended: Stay ___ six, please.", ["until"], E2("حتى السادسة ← until.", "Until six takes until.")),
      mcq("u91e5", "اختر الفوري الصحيح:", "Choose the correct instant form:", ["As soon as you arrive, call me", "As soon you arrive call me yesterday", "Soon as you arrives call me", "As soon as arrive you, me call"], 0, E2("as soon as you arrive كاملة.", "as soon as you arrive complete.")),
      drag("u91e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Wait", "here", "until", "I", "come", "back."], E2("until قبل جملة العودة.", "until before the return clause.")),
    ],
  }),
  U("u92", 92, "conjunctions", {
    title_ar: "أيضاً: also وtoo وeither", title_en: "Also, Too and Either",
    subtitle_ar: "أنا أيضاً وأنا لا أيضاً", subtitle_en: "Me too, me neither",
    level: "A2", minutes: 8, animation_id: "also-too-either",
    tags: ["also", "too", "either", "agreement"],
    explanation_ar: "للموافقة المثبتة نستخدم too في النهاية أو also قبل الفعل: أحب الشاي أيضاً.\n\nوللموافقة المنفية نستخدم either في نهاية الجملة المنفية فقط: لا أحب القهوة أيضاً (بمعنى لا أحبها كذلك).\n\nراجع الأمثلة بالأسفل لمواضع الثلاثة.",
    explanation_en: "For affirmative agreement we use too at the end or also before the verb: I like tea too.\n\nFor negative agreement we use either only at the end of a negative sentence: I don't like coffee either.\n\nSee the examples below for the three positions.",
    examples: [
      ex("I like tea too.", "أحب الشاي أيضاً.", "too في النهاية للإثبات.", "too at the end for affirmatives."),
      ex("I also like tea.", "أنا أيضاً أحب الشاي.", "also قبل الفعل.", "also before the verb."),
      ex("I don't like coffee either.", "لا أحب القهوة أيضاً.", "either في نهاية المنفي فقط.", "either only ends negatives."),
      ex("She can swim too.", "هي تستطيع السباحة أيضاً.", "too بعد الفعل كاملاً.", "too after the full verb phrase."),
    ],
    key_points: [
      kp("too نهاية المثبت وeither نهاية المنفي.", "too ends affirmatives, either ends negatives."),
      kp("also قبل الفعل الأساسي مباشرة.", "also directly before the main verb."),
      kp("لا either في المثبت أبداً.", "Never either in affirmatives."),
    ],
    exercises: [
      mcq("u92e1", "أكمل بالموافقة المثبتة: I like tea ___.", "Complete affirmative agreement: I like tea ___.", ["too", "either", "also tea", "neither"], 0, E2("إثبات في النهاية ← too.", "Affirmative endings take too.")),
      mcq("u92e2", "أكمل بالموافقة المنفية: I don't like coffee ___.", "Complete negative agreement: I don't like coffee ___.", ["either", "too", "also coffee", "neither coffee"], 0, E2("نفي في النهاية ← either.", "Negative endings take either.")),
      fill("u92e3", "أكمل قبل الفعل: I ___ like tea.", "Complete before the verb: I ___ like tea.", ["also"], E2("قبل الفعل مباشرة ← also.", "Right before the verb takes also.")),
      fill("u92e4", "أكمل بموافقة مثبتة: She can swim ___.", "Complete affirmative agreement: She can swim ___.", ["too"], E2("بعد الفعل كاملاً ← too.", "After the full verb: too.")),
      mcq("u92e5", "اختر الصحيح للمنفي:", "Choose the correct negative:", ["I don't like coffee either", "I don't like coffee too also", "I either don't like coffee", "I not like coffee either is"], 0, E2("either في نهاية المنفي فقط.", "either only ends negatives.")),
      drag("u92e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "like", "tea", "too."], E2("too في النهاية دائماً للإثبات.", "too always ends affirmatives.")),
    ],
  }),
  U("u93", 93, "phrasal-verbs", {
    title_ar: "أفعال المشاعر والحالة", title_en: "Phrasal Verbs of Feeling and State",
    subtitle_ar: "اهدأ وتفاءل وأسرع", subtitle_en: "Calm down, cheer up, hurry up",
    level: "B1", minutes: 9, animation_id: "feeling-phrasals",
    tags: ["calm down", "cheer up", "hurry up", "slow down"],
    explanation_ar: "أفعال مركبة تصف تغير الحالة والمشاعر بحروف اتجاه مجازية: يهدأ نزولاً، ويتفاءل صعوداً، ويستعجل سرعةً.\n\nوهي كلمات الحوار اليومي الأولى للمشاعر. راجع الأمثلة بالأسفل لأفعال الحالة الأربعة الشائعة.",
    explanation_en: "Phrasal verbs describe changing feelings and states with metaphorical direction particles: calm down (settle down), cheer up (lift up), hurry up (speed up).\n\nThey are the first everyday words for feelings. See the examples below for the four common state verbs.",
    examples: [
      ex("Calm down, please.", "اهدأ من فضلك.", "نزولاً للهدوء.", "Down for settling."),
      ex("Cheer up! It will be fine.", "تفاءل! سيكون الأمر بخير.", "صعوداً للتفاؤل.", "Up for lifting spirits."),
      ex("Hurry up, we are late!", "أسرع، تأخرنا!", "سرعة للاستعجال.", "Up for speed urgency."),
      ex("Slow down and breathe.", "تمهل وتنفس.", "تباطؤ للهدوء.", "Down for slowing."),
    ],
    key_points: [
      kp("down للهدوء والتباطؤ.", "down for settling and slowing."),
      kp("up للتفاؤل والاستعجال معاً.", "up for optimism and urgency together."),
      kp("كلمات مشاعر يومية أولى.", "First everyday feeling words."),
    ],
    exercises: [
      mcq("u93e1", "أكمل بالهدوء: ___ down, please.", "Complete calm: ___ down, please.", ["Calm", "Cheer", "Hurry", "Slow you"], 0, E2("هدوء ← calm down.", "Calm takes calm down.")),
      mcq("u93e2", "أكمل بالتفاؤل: ___ up! It will be fine.", "Complete optimism: ___ up! It will be fine.", ["Cheer", "Calm", "Hurry", "Slow"], 0, E2("تفاؤل ← cheer up.", "Optimism takes cheer up.")),
      fill("u93e3", "أكمل بالاستعجال: ___ up, we are late!", "Complete urgency: ___ up, we are late!", ["Hurry"], E2("استعجال ← hurry up.", "Urgency takes hurry up.")),
      fill("u93e4", "أكمل بالتمهل: ___ down and breathe.", "Complete slowing: ___ down and breathe.", ["Slow"], E2("تباطؤ ← slow down.", "Slowing takes slow down.")),
      mcq("u93e5", "اختر الصحيح للمشاعر:", "Choose the correct feeling form:", ["Calm down, please", "Calm downing, please", "Calming down please now", "Down calm please"], 0, E2("calm down تركيب كامل.", "calm down is the full form.")),
      drag("u93e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Calm", "down", "and", "cheer", "up."], E2("فعلان بحرفيهما كاملين.", "Both verbs with their particles complete.")),
    ],
  }),
  U("u94", 94, "phrasal-verbs", {
    title_ar: "أفعال الحركة والاتجاه", title_en: "Phrasal Verbs of Movement",
    subtitle_ar: "ادخل واخرج واصعد واسرع", subtitle_en: "Come in, go out, get on, rush off",
    level: "B1", minutes: 10, animation_id: "movement-two",
    tags: ["come in", "go out", "get on off", "movement direction"],
    explanation_ar: "أفعال حركة مركبة تحدد الاتجاه بدقة: يدخل، ويخرج، ويركب، وينزل، ويمر عبر.\n\nوهي مكملة لأفعال الحركة السابقة في وحدة الأفعال المركبة للحركة، وتُستعمل يومياً في الطلبات والتوجيهات.\n\nراجع الأمثلة بالأسفل لاتجاهات الدخول والخروج والركوب.",
    explanation_en: "Movement phrasals pin down direction precisely: come in, go out, get on, get off, go through.\n\nThey complement the earlier movement unit and are used daily in requests and directions.\n\nSee the examples below for entry, exit and boarding directions.",
    examples: [
      ex("Please come in.", "تفضل بالدخول.", "دخول إلى الداخل.", "Entering inside."),
      ex("We go out every Friday.", "نخرج كل جمعة.", "خروج للترفيه (مراجعة).", "Leisure exit (review)."),
      ex("Get on the bus, please.", "اصعد الحافلة من فضلك.", "ركوب وسيلة نقل.", "Boarding a vehicle."),
      ex("Get off at the next station.", "انزل في المحطة التالية.", "نزول من وسيلة.", "Alighting a vehicle."),
    ],
    key_points: [
      kp("come in دخول وgo out خروج.", "come in enters, go out exits for leisure."),
      kp("get on ركوب وget off نزول.", "get on boards, get off alights."),
      kp("الحرف يحدد الاتجاه بدقة.", "The particle pins the direction precisely."),
    ],
    exercises: [
      mcq("u94e1", "أكمل بالدخول: Please come ___ rough.", "Complete entering: Please come ___ rough.", ["in", "out", "off", "away"], 0, E2("دخول ← come in.", "Entering takes come in.")),
      mcq("u94e2", "أكمل بالخروج الترفيهي: We go ___ every Friday.", "Complete leisure exit: We go ___ every Friday.", ["out", "in", "back", "through"], 0, E2("خروج ترفيهي ← go out.", "Leisure exit takes go out.")),
      fill("u94e3", "أكمل بالركوب: Get ___ the bus, please.", "Complete boarding: Get ___ the bus, please.", ["on"], E2("ركوب ← get on.", "Boarding takes get on.")),
      fill("u94e4", "أكمل بالنزول: Get ___ at the next station.", "Complete alighting: Get ___ at the next station.", ["off"], E2("نزول ← get off.", "Alighting takes get off.")),
      mcq("u94e5", "اختر الصحيح للاتجاه:", "Choose the correct direction:", ["Come in, please", "Come in yesterday please", "Coming in please is", "Come ins please"], 0, E2("come in طلب دخول صحيح.", "come in as entry request correct.")),
      drag("u94e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Get", "on", "the", "bus," , "please."], E2("get on تركيب ركوب كامل.", "get on is the full boarding form.")),
    ],
  }),
  U("u95", 95, "phrasal-verbs", {
    title_ar: "اصطلاحيات متقدمة", title_en: "Advanced Idiomatic Phrasals",
    subtitle_ar: "تعطل وصادف وحقق", subtitle_en: "Break down, come across, look into",
    level: "B1", minutes: 10, animation_id: "advanced-idioms",
    tags: ["break down", "come across", "look into", "run into"],
    explanation_ar: "أفعال مركبة اصطلاحية متقدمة شائعة في الأخبار والعمل: يتعطل، ويصادف بالصدفة، ويحقق في، ويصطدم بـ.\n\nمعناها لا يُستنتج من أجزائها أبداً ويجب حفظها كوحدات. راجع الأمثلة بالأسفل للاصطلاحات الأربعة العملية.",
    explanation_en: "Advanced idiomatic phrasals common in news and work: break down, come across, look into, and run into.\n\nTheir meaning can never be guessed from the parts and must be learned as units. See the examples below for the four practical idioms.",
    examples: [
      ex("The car broke down yesterday.", "تعطلت السيارة أمس.", "break down تعطل كامل.", "break down means complete failure."),
      ex("I came across an old photo.", "صادفت صورة قديمة بالصدفة.", "come across صدفة.", "come across means meet by chance."),
      ex("We must look into the problem.", "يجب أن نحقق في المشكلة.", "look into تحقيق.", "look into means investigate."),
      ex("He ran into an old friend.", "صادف صديقاً قديماً (وجهاً لوجه).", "run into لقاء عابر.", "run into means meet unexpectedly."),
    ],
    key_points: [
      kp("break down تعطل كامل للآلة.", "break down is complete machine failure."),
      kp("come across مصادفة غير مخططة.", "come across is unplanned encounter."),
      kp("look into تحقيق رسمي.", "look into is official investigation."),
    ],
    exercises: [
      mcq("u95e1", "أكمل بالتعطل: The car broke ___ yesterday.", "Complete breakdown: The car broke ___ yesterday.", ["down", "up", "out", "off"], 0, E2("تعطل كامل ← broke down.", "Complete failure takes broke down.")),
      mcq("u95e2", "أكمل بالمصادفة: I came ___ an old photo.", "Complete chance: I came ___ an old photo.", ["across", "up", "out", "back"], 0, E2("مصادفة ← came across.", "Chance encounter takes came across.")),
      fill("u95e3", "أكمل بالتحقيق: We must look ___ the problem.", "Complete investigation: We must look ___ the problem.", ["into"], E2("تحقيق ← look into.", "Investigation takes look into.")),
      fill("u95e4", "أكمل باللقاء العابر: He ran ___ an old friend.", "Complete chance meeting: He ran ___ an old friend.", ["into"], E2("لقاء عابر ← ran into.", "Chance meetings take ran into.")),
      mcq("u95e5", "اختر معنى look into:", "Choose the meaning of look into:", ["يحقق في", "ينظر داخل الصندوق", "يبحث بعينيه فقط", "يغلق الباب"], 0, E2("look into = يحقق في.", "look into means investigate.")),
      drag("u95e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["The", "car", "broke", "down", "yesterday."], E2("broke down تركيب تعطل كامل.", "broke down is the full breakdown form.")),
    ],
  }),
];

const existing = new Map(data.units.map((u) => [u.id, u]));
for (const unit of NEW_UNITS) {
  if (existing.has(unit.id)) console.log(`${unit.id} موجودة — تخطي`);
  else { data.units.push(unit); console.log(`${unit.id} أُضيفت`); }
}
data.units.sort((a, b) => a.order - b.order);

// تحديث نطاقات الأقسام للأرقام الفعلية بعد الإضافة
const sectionsDoc = JSON.parse(readFileSync(SECTIONS_PATH, "utf8"));
for (const s of sectionsDoc.sections || []) {
  const orders = data.units.filter((u) => u.section === s.id).map((u) => u.order);
  if (orders.length) {
    const min = Math.min(...orders), max = Math.max(...orders);
    s.range = min === max ? String(min) : `${min}–${max}`;
    s.available = true;
  }
}
writeFileSync(PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
writeFileSync(SECTIONS_PATH, JSON.stringify(sectionsDoc, null, 2) + "\n", "utf8");
console.log("units total:", data.units.length);
