/* دفعة الوحدات التاسعة (ب2): conjunctions x11 + phrasal x16 (u121-u147) — تُكمل النطاقات الأصلية */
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
  U("u121", 121, "conjunctions", {
    title_ar: "روابط مزدوجة: both وeither وneither", title_en: "Correlatives: Both, Either, Neither",
    subtitle_ar: "إما هذا أو ذاك", subtitle_en: "Either this or that",
    level: "B1", minutes: 9, animation_id: "correlatives",
    tags: ["correlatives", "both and", "either or", "neither nor"],
    explanation_ar: "الروابط المزدوجة تأتي في زوجين متطابقين: both...and للجمع، وeither...or للاختيار واحداً من احتمالين، وneither...nor للنفي المزدوج.\n\nانتبه لاتفاق الفعل مع الأقرب في الجملة عند either/neither. راجع الأمثلة بالأسفل للأزواج الثلاثة.",
    explanation_en: "Correlative conjunctions come in matching pairs: both...and for addition, either...or for choosing one of two, and neither...nor for double negation.\n\nWatch verb agreement with the nearer subject in either/neither. See the examples below for the three pairs.",
    examples: [
      ex("Both tea and coffee are hot.", "الشاي والقهوة كلاهما ساخن.", "both...and للجمع.", "both...and for addition."),
      ex("Either walk or drive.", "إما امشِ أو قد.", "either...or للاختيار.", "either...or for choice."),
      ex("Neither pen works.", "لا هذا القلم ولا ذاك يعمل.", "neither...nor للنفي المزدوج.", "neither...nor for double negation."),
      ex("She likes both reading and writing.", "تحب القراءة والكتابة معاً.", "both مع -ing.", "both with -ing forms."),
    ],
    key_points: [
      kp("both...and للجمع الإيجابي.", "both...and for positive addition."),
      kp("either...or للاختيار من احتمالين.", "either...or for choosing between two."),
      kp("neither...nor للنفي عن الاثنين معاً.", "neither...nor negates both together."),
    ],
    exercises: [
      mcq("u121e1", "أكمل بالجمع: ___ tea and coffee are hot.", "Complete addition: ___ tea and coffee are hot.", ["Both", "Either", "Neither", "Boths"], 0, E2("جمع اثنين ← Both...and.", "Pairs together take Both...and.")),
      mcq("u121e2", "أكمل بالاختيار: ___ walk or drive?", "Complete choice: ___ walk or drive?", ["Either", "Both", "Neither", "Boths walk"], 0, E2("اختيار ← Either...or.", "Choices take Either...or.")),
      fill("u121e3", "أكمل بالنفي المزدوج: ___ pen works.", "Complete double negation: ___ pen works.", ["Neither"], E2("لا هذا ولا ذاك ← Neither.", "Neither of the two takes Neither.")),
      fill("u121e4", "أكمل بالجمع: She likes both reading ___ writing.", "Complete addition: She likes both reading ___ writing.", ["and"], E2("الثانية من الزوج ← and.", "The second pair part takes and.")),
      mcq("u121e5", "اختر الصحيح للنفي المزدوج:", "Choose the correct double negation:", ["Neither this nor that", "Neither this or that", "Neither this neither that", "This neither nor that"], 0, E2("الوحيدة: Neither...nor.", "Only: Neither...nor.")),
      drag("u121e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Either", "walk", "or", "drive."], E2("either...or زوج كامل.", "either...or full pair.")),
    ],
  }),
  U("u122", 122, "conjunctions", {
    title_ar: "so وsuch...that", title_en: "So and Such...That",
    subtitle_ar: "متعب جداً لدرجة أن...", subtitle_en: "So tired that...",
    level: "B1", minutes: 9, animation_id: "so-such",
    tags: ["so that", "such that", "results", "degree"],
    explanation_ar: "so + صفة + that للنتيجة بدرجة الصفة: متعب جداً لدرجة أنه نام فوراً. وsuch + اسم + that لدرجة الاسم نفسه: مشهد جميل جداً.\n\nوالفرق: so قبل الصفة، وsuch قبل الاسم. راجع الأمثلة بالأسفل للتركيبين المتعاكسين.",
    explanation_en: "so + adjective + that gives a result by adjective degree: so tired that he slept at once. And such + noun + that gives one by noun degree: such a beautiful scene.\n\nThe difference: so precedes adjectives, such precedes nouns. See the examples below for the two opposite frames.",
    examples: [
      ex("He was so tired that he slept at once.", "كان متعباً جداً فنام فوراً.", "so + صفة + that.", "so + adjective + that."),
      ex("It was such a beautiful scene that we stayed.", "كان مشهداً جميلاً جداً فبقينا.", "such + اسم + that.", "such + noun + that."),
      ex("She speaks so quickly that I can't follow.", "تتحدث بسرعة لا أتبعها.", "so + ظرف بسرعة.", "so + adverb quickly."),
      ex("It was such good weather that we went out.", "كان الطقس جيداً جداً فخرجنا.", "such + جيد + that.", "such + good + that."),
    ],
    key_points: [
      kp("so قبل الصفة أو الظرف.", "so before adjectives or adverbs."),
      kp("such قبل الاسم مباشرة.", "such directly before nouns."),
      kp("that للنتيجة الدرجة العالية.", "that introduces the high-degree result."),
    ],
    exercises: [
      mcq("u122e1", "أكمل بالصفة: He was ___ tired that he slept.", "Complete adjective: He was ___ tired that he slept.", ["so", "such", "so much tireds", "such tired is"], 0, E2("قبل صفة ← so tired.", "Before adjectives: so tired.")),
      mcq("u122e2", "أكمل بالاسم: It was ___ a beautiful scene that we stayed.", "Complete noun: It was ___ a beautiful scene that we stayed.", ["such", "so", "suches", "so a"], 0, E2("قبل اسم ← such a beautiful.", "Before nouns: such a beautiful.")),
      fill("u122e3", "أكمل بالظرف: She speaks so ___ that I can't follow.", "Complete adverb: She speaks so ___ that I can't follow.", ["quickly"], E2("ظرف سريع ← so quickly that.", "Fast adverbs take so quickly that.")),
      fill("u122e4", "أكمل بجيد: It was such ___ weather that we went out.", "Complete good: It was such ___ weather that we went out.", ["good"], E2("اسم الطقس ← such good weather.", "Weather noun takes such good weather.")),
      mcq("u122e5", "اختر الصحيح للأسماء:", "Choose the correct for nouns:", ["such a good book", "so a good book", "such good book that is", "so good a book is"], 0, E2("الوحيدة: such a good book.", "Only: such a good book.")),
      drag("u122e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "was", "so", "tired", "that", "he", "slept."], E2("so tired that تركيب كامل.", "so tired that full frame.")),
    ],
  }),
  U("u123", 123, "conjunctions", {
    title_ar: "عندما وبينما: سرد متقاطع", title_en: "When and While: Interwoven Narration",
    subtitle_ar: "بينما كنت أغادر اتصلت", subtitle_en: "While I was leaving, she called",
    level: "B1", minutes: 9, animation_id: "when-while-narration",
    tags: ["when while", "narration", "continuous background"],
    explanation_ar: "للسرد المتقاطع قاعدة ذهبية: while للخلفية المستمرة الطويلة بالماضي المستمر، وwhen للحدث القصير المقاطع بالماضي البسيط.\n\nوالترتيب حر بشرط بقاء الزمنين كما هما. راجع الأمثلة بالأسفل للتقاطع السردي الكلاسيكي.",
    explanation_en: "Interwoven narration has a golden rule: while for the long continuous background in the past continuous, and when for the short interrupting simple-past event.\n\nEither order works as long as the two tenses stay. See the examples below for the classic narrative crossing.",
    examples: [
      ex("While I was leaving, she called.", "بينما كنت أغادر اتصلت.", "while + مستمر خلفية.", "while + continuous background."),
      ex("She called while I was leaving.", "اتصلت بينما كنت أغادر.", "العكس بنفس المعنى.", "Reverse order, same meaning."),
      ex("When the phone rang, I was cooking.", "عندما رنّ الهاتف كنت أطبخ.", "when قصير ثم مستمر.", "when short, then continuous."),
      ex("The sun set while we walked home.", "غربت الشمس بينما مشينا إلى البيت.", "تزامن سردي كامل.", "Full narrative simultaneity."),
    ],
    key_points: [
      kp("while للخلفية المستمرة الطويلة.", "while for the long continuous background."),
      kp("when للحدث القصير المقاطع البسيط.", "when for the short simple interruption."),
      kp("الترتيب حر والزمنان ثابتان.", "Order is free; tenses stay fixed."),
    ],
    exercises: [
      mcq("u123e1", "أكمل بالخلفية: ___ I was leaving, she called.", "Complete background: ___ I was leaving, she called.", ["While", "When", "Until", "Before leave"], 0, E2("خلفية مستمرة ← While.", "Continuous background takes While.")),
      mcq("u123e2", "أكمل بالمقاطعة: ___ the phone rang, I was cooking.", "Complete interruption: ___ the phone rang, I was cooking.", ["When", "While", "Until arriving", "Since cooking"], 0, E2("مقاطعة قصيرة ← When.", "Short interruptions take When.")),
      fill("u123e3", "أكمل بالمستمر: While I was ___, the phone rang.", "Complete continuous: While I was ___, the phone rang.", ["cooking"], E2("بعد was ← cooking.", "After was: cooking.")),
      fill("u123e4", "أكمل بالعكس: She called while I was ___.", "Complete reverse: She called while I was ___.", ["leaving"], E2("الخلفية بعد while ← leaving.", "Background after while: leaving.")),
      mcq("u123e5", "اختر التقاطع الصحيح:", "Choose the correct crossing:", ["While I was cooking, the phone rang", "While I cooked, ringed phone yesterday", "When I was cook, phone rings yesterday", "While cooking I, rang phone"], 0, E2("الوحيدة: While I was cooking...", "Only: While I was cooking...")),
      drag("u123e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["While", "I", "was", "cooking,", "she", "called."], E2("while + مستمر ثم حدث قصير.", "while + continuous, then short event.")),
    ],
  }),
  U("u124", 124, "conjunctions", {
    title_ar: "بحلول الوقت: by the time", title_en: "By the Time: Deadlines in the Past",
    subtitle_ar: "بدأ الفيلم قبل وصولنا", subtitle_en: "Film had started before we arrived",
    level: "B1", minutes: 9, animation_id: "by-the-time",
    tags: ["by the time", "past perfect", "sequence", "deadlines"],
    explanation_ar: "by the time تعني «بحلول» لحظة معينة يكون قبلها حدث قد اكتمل: بحلول وصولنا كان الفيلم قد بدأ.\n\nوتركيبها: by the time + ماضٍ بسيط في جملة الزمان، وماضٍ تام في الجملة الرئيسية للأسبق زمنياً.\n\nراجع الأمثلة بالأسفل لترتيب الأحداث المزدوجة.",
    explanation_en: "by the time means 'by the moment when' a deadline at which an earlier event is already complete: By the time we arrived, the film had started.\n\nIts frame is by the time + simple past in the time clause, and past perfect in the main clause for the earlier event.\n\nSee the examples below for double-event ordering.",
    examples: [
      ex("By the time we arrived, the film had started.", "بحلول وصولنا كان الفيلم قد بدأ.", "ماضٍ تام للأسبق.", "Past perfect for the earlier event."),
      ex("She had left by the time I called.", "كانت قد غادرت بحلول اتصالي.", "had left قبل المكالمة.", "had left before the call."),
      ex("By the time he finished, it was dark.", "بحلول إنهائه حل الظلام.", "إنهاء ثم ظلام.", "Finishing, then darkness."),
      ex("The train had gone by the time we reached the station.", "كان القطار قد غادر بحلول وصولنا المحطة.", "ترتيب كامل واضح.", "Clear full ordering."),
    ],
    key_points: [
      kp("by the time + ماضٍ بسيط للموعد.", "by the time + simple past for the deadline."),
      kp("الماضي التام للحدث الأسبق.", "Past perfect for the earlier event."),
      kp("الأسبق دائماً بالتّام.", "The earlier event always takes perfect."),
    ],
    exercises: [
      mcq("u124e1", "أكمل بالأسبق: By the time we arrived, the film ___.", "Complete earlier: By the time we arrived, the film ___.", ["had started", "starts yesterday", "starting now", "start tomorrow"], 0, E2("أسبق من الوصول ← had started.", "Earlier than arrival takes had started.")),
      mcq("u124e2", "أكمل بالمكالمة: She had left by the time I ___.", "Complete the call: She had left by the time I ___.", ["called", "call yesterday", "calling now", "calls"], 0, E2("موعد المكالمة ماضٍ بسيط called.", "The call deadline takes called.")),
      fill("u124e3", "أكمل بالظلام: By the time he finished, it ___ dark.", "Complete darkness: By the time he finished, it ___ dark.", ["was"], E2("بعد إنهائه ← was dark.", "After finishing: was dark.")),
      fill("u124e4", "أكمل بالمغادرة التامة: The train had gone by the time we ___ the station.", "Complete perfect departure: The train had gone by the time we ___ the station.", ["reached"], E2("وصولنا بسيط والقطار تام.", "Our arrival simple, train perfect: reached.")),
      mcq("u124e5", "اختر ترتيب الأحداث الصحيح:", "Choose the correct event order:", ["By the time we arrived, the film had started", "By the time we arrive, the film starts yesterday", "By we arrived time, film had start", "By the time film had started we arrived now"], 0, E2("الوحيدة: By the time we arrived...", "Only: By the time we arrived...")),
      drag("u124e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["By", "the", "time", "we", "arrived,", "it", "started."], E2("by the time افتتاحية ثابتة.", "by the time fixed opener.")),
    ],
  }),
  U("u125", 125, "conjunctions", {
    title_ar: "ما لم وبشرط: unless", title_en: "Unless and Provided",
    subtitle_ar: "ما لم تدرس فلن تنجح", subtitle_en: "Unless you study, you won't pass",
    level: "B1", minutes: 9, animation_id: "unless-provided",
    tags: ["unless", "provided", "conditions", "if not"],
    explanation_ar: "unless تعني «ما لم» وهي if not مدمجة في كلمة واحدة: ما لم تدرس فلن تنجح.\n\nوprovided/provided that تعنيان «بشرط أن» لشروط رسمية. وكلاهما يتبعهما جملة كاملة بمضارع للمستقبل الحقيقي.\n\nراجع الأمثلة بالأسفل لشرطي النفي والشرط الرسمي.",
    explanation_en: "unless means 'if not' packed into a single word: Unless you study, you will not pass.\n\nAnd provided/provided that mean 'on condition that' for formal conditions. Both are followed by a full clause, present for a real future.\n\nSee the examples below for the negative condition and the formal condition.",
    examples: [
      ex("Unless you study, you will not pass.", "ما لم تدرس فلن تنجح.", "unless = if not.", "unless equals if not."),
      ex("Provided that it is sunny, we will go out.", "بشرط أن تكون الشمس مشرقة سنخرج.", "provided that رسمية.", "provided that is formal."),
      ex("You will not succeed unless you try.", "لن تنجح ما لم تحاول.", "unless في المنتصف أيضاً.", "unless mid-sentence too."),
      ex("As long as you are honest, we will trust you.", "طالما أنت صادق سنثق بك.", "as long as شرط مدة.", "as long as duration condition."),
    ],
    key_points: [
      kp("unless تساوي if not تماماً.", "unless exactly equals if not."),
      kp("provided/provided that رسمية شرطية.", "provided/provided that are formal conditions."),
      kp("as long as لشرط المدة المستمر.", "as long as for duration conditions."),
    ],
    exercises: [
      mcq("u125e1", "أكمل بما لم: ___ you study, you will not pass.", "Complete unless: ___ you study, you will not pass.", ["Unless", "Unless that you", "If not you study yesterday", "Unless you studies"], 0, E2("ما لم ← Unless you study.", "If not takes Unless you study.")),
      mcq("u125e2", "أكمل بالشرط الرسمي: ___ that it is sunny, we will go out.", "Complete formal condition: ___ that it is sunny, we will go out.", ["Provided", "Provide yesterday", "Providing that is", "Provide that it"], 0, E2("رسمية ← Provided that.", "Formal takes Provided that.")),
      fill("u125e3", "أكمل بمنتصف الجملة: You will not succeed ___ you try.", "Complete mid-sentence: You will not succeed ___ you try.", ["unless"], E2("في المنتصف أيضاً ← unless.", "Mid-sentence also takes unless.")),
      fill("u125e4", "أكمل بشرط المدة: As long ___ you are honest, we will trust you.", "Complete duration condition: As long ___ you are honest, we will trust you.", ["as"], E2("as long as تركيب ثابت.", "as long as is a fixed frame.")),
      mcq("u125e5", "اختر الصحيح لـ unless:", "Choose the correct unless form:", ["Unless you hurry, you will miss it", "Unless hurry you, miss it will", "Unless you hurries, you miss it yesterday", "Unless you hurry yesterday, miss"], 0, E2("الوحيدة: Unless you hurry...", "Only: Unless you hurry...")),
      drag("u125e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Unless", "you", "hurry,", "you", "will", "miss", "it."], E2("unless في المقدمة للنفي الشرطي.", "unless up front for negative conditions.")),
    ],
  }),
  U("u126", 126, "conjunctions", {
    title_ar: "جمل مفتوحة: participial openers", title_en: "Participle Openers: Walking Home, I Saw...",
    subtitle_ar: "أثناء المشي رأيت...", subtitle_en: "Walking home, I saw...",
    level: "B1", minutes: 10, animation_id: "participle-openers",
    tags: ["participle clauses", "walking home", "openers", "simultaneous actions"],
    explanation_ar: "الجملة المفتوحة بفعل -ing تختصر جملة زمانية كاملة: أثناء المشي إلى البيت رأيت قوس قزح، وتعني بينما كنت أمشي.\n\nولا فاعل مكرر داخلها؛ الفاعل هو فاعل الجملة الرئيسية نفسه حصراً. راجع الأمثلة بالأسفل للافتتاحيات المقتضبة الشائعة.",
    explanation_en: "An -ing opener shortens a full time clause: Walking home, I saw a rainbow, meaning while I was walking.\n\nThere is no repeated subject inside it; the subject is always that of the main clause. See the examples below for common short openers.",
    examples: [
      ex("Walking home, I saw a rainbow.", "أثناء المشي إلى البيت رأيت قوس قزح.", "walking = بينما كنت أمشي.", "walking means while I was walking."),
      ex("Opening the door, she smiled.", "عند فتح الباب ابتسمت.", "opening تزامن فوري.", "opening is instant simultaneity."),
      ex("Smiling shyly, he said hello.", "بابتسامة خجولة قال مرحباً.", "حالة مرافقة للحدث.", "A manner state with the event."),
      ex("Having finished, we went home.", "بعد أن أنهينا ذهبنا إلى البيت.", "having + ثالث لترتيب سابق.", "having + participle for earlier order."),
    ],
    key_points: [
      kp("افتتاحية -ing تختصر جملة زمانية.", "-Ing openers shorten time clauses."),
      kp("الفاعل هو فاعل الجملة الرئيسية نفسه.", "The subject is the main clause's own subject."),
      kp("having + ثالث لترتيب سابق.", "having + participle for earlier order."),
    ],
    exercises: [
      mcq("u126e1", "أكمل بالافتتاحية: ___ home, I saw a rainbow.", "Complete opener: ___ home, I saw a rainbow.", ["Walking", "Walked", "I walk", "To walk home I"], 0, E2("بينما أمشي ← Walking home.", "While walking takes Walking home.")),
      mcq("u126e2", "أكمل بالابتسامة: ___ shyly, he said hello.", "Complete smiling: ___ shyly, he said hello.", ["Smiling", "Smiled", "Smiles yesterday", "To smile shyly he"], 0, E2("مفتاح الحالة ← Smiling shyly.", "Manner opener takes Smiling shyly.")),
      fill("u126e3", "أكمل بالترتيب السابق: ___ finished, we went home.", "Complete earlier order: ___ finished, we went home.", ["Having"], E2("سابق منتهٍ ← Having finished.", "Earlier completion takes Having finished.")),
      fill("u126e4", "أكمل بالتزامن: Opening the door, she ___.", "Complete simultaneity: Opening the door, she ___.", ["smiled"], E2("فتح ثم ابتسامة متزامنة ← smiled.", "Simultaneous smile takes smiled.")),
      mcq("u126e5", "اختر الافتتاحية الصحيحة:", "Choose the correct opener:", ["Walking home, I saw a rainbow", "Walk home I, saw a rainbow", "Walked home, I seeing a rainbow", "Home walking, rainbow a saw I"], 0, E2("الوحيدة: Walking home, I saw...", "Only: Walking home, I saw...")),
      drag("u126e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Walking", "home,", "I", "saw", "a", "rainbow."], E2("افتتاحية ثم جملة رئيسية كاملة.", "Opener, then the full main clause.")),
    ],
  }),
  U("u127", 127, "conjunctions", {
    title_ar: "حروف جر الحركة", title_en: "Prepositions of Movement",
    subtitle_ar: "إلى الداخل وعبر النفق", subtitle_en: "Into the room, through the tunnel",
    level: "B1", minutes: 9, animation_id: "movement-preps",
    tags: ["movement prepositions", "into across through", "direction"],
    explanation_ar: "حروف جر الحركة تحدد الاتجاه: إلى الداخل، وعلى السطح صعوداً، وعبر من جهة لأخرى، وخلال من الداخل لخارج.\n\nوتختلف عن حروف المكان الثابت التي درسناها في وحدة الأقسام. راجع الأمثلة بالأسفل لاتجاهات الحركة الأربعة.",
    explanation_en: "Movement prepositions pin down direction: into, onto, across, and through.\n\nThey differ from the static place prepositions studied earlier. See the examples below for the four movement directions.",
    examples: [
      ex("She went into the room.", "دخلت الغرفة.", "into دخول لداخل.", "into for entering inside."),
      ex("He jumped onto the table.", "قفزت على الطاولة.", "onto صعوداً على سطح.", "onto for onto a surface."),
      ex("We walked across the bridge.", "مشينا عبر الجسر.", "across من جهة لأخرى.", "across side to side."),
      ex("Light comes through the window.", "يأتي الضوء عبر النافذة.", "through مروراً بالداخل.", "through passing inside."),
    ],
    key_points: [
      kp("into للداخل وonto للسطح صعوداً.", "into for inside, onto up onto surfaces."),
      kp("across من جهة لأخرى على السطح.", "across side to side on a surface."),
      kp("through مروراً بالداخل نفسه.", "through passing through the inside itself."),
    ],
    exercises: [
      mcq("u127e1", "أكمل بالدخول: She went ___ the room.", "Complete entering: She went ___ the room.", ["into", "onto room in", "across room is", "through room yesterday"], 0, E2("دخول لداخل ← into.", "Entering takes into.")),
      mcq("u127e2", "أكمل بالصعود: He jumped ___ the table.", "Complete mounting: He jumped ___ the table.", ["onto", "into table is", "across table yesterday", "ontoes"], 0, E2("صعوداً على سطح ← onto.", "Onto surfaces takes onto.")),
      fill("u127e3", "أكمل بالعبور السطحي: We walked ___ the bridge.", "Complete surface crossing: We walked ___ the bridge.", ["across"], E2("من جهة لأخرى ← across.", "Side to side takes across.")),
      fill("u127e4", "أكمل بالمرور الداخلي: Light comes ___ the window.", "Complete inside passing: Light comes ___ the window.", ["through"], E2("مروراً بالداخل ← through.", "Through the inside takes through.")),
      mcq("u127e5", "اختر الصحيح للاتجاه:", "Choose the correct direction:", ["went into the room", "went into room yesterday the", "going into room is", "went room into the"], 0, E2("الوحيدة: went into the room.", "Only: went into the room.")),
      drag("u127e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["She", "went", "into", "the", "room."], E2("into قبل الغرفة للدخول.", "into before the room for entering.")),
    ],
  }),
  U("u128", 128, "conjunctions", {
    title_ar: "by وuntil الفرق الدقيق", title_en: "By Versus Until: The Fine Difference",
    subtitle_ar: "بحلول الجمعة مقابل حتى الجمعة", subtitle_en: "By Friday, until Friday",
    level: "B1", minutes: 9, animation_id: "by-until",
    tags: ["by until", "deadline duration", "time prepositions"],
    explanation_ar: "by تعني «في موعد أقصاه» حدثاً منجزاً قبله: أنهِ بحلول الجمعة. وuntil تعني الاستمرار حتى نقطة: انتظر حتى الجمعة.\n\nالفرق: by لحدث يكتمل قبل الموعد، وuntil لاستمرارية تنتهي عنده. راجع الأمثلة بالأسفل للموعد النهائي مقابل الاستمرار.",
    explanation_en: "by means 'no later than' a deadline by which an event is completed: finish by Friday. And until means continuing up to a point: wait until Friday.\n\nThe difference: by for completion before the deadline, until for continuation ending at it. See the examples below for deadline versus continuation.",
    examples: [
      ex("Finish it by Friday.", "أنهِه بحلول الجمعة.", "إنجاز قبل الموعد ← by.", "Completion before takes by."),
      ex("Wait until Friday.", "انتظر حتى الجمعة.", "استمرار حتى نقطة ← until.", "Continuation takes until."),
      ex("She will be back by six.", "ستعود بحلول السادسة.", "عودة قبل السادسة ← by six.", "Return before six takes by six."),
      ex("We stayed until late.", "بقينا حتى متأخراً.", "بقاء ممتد ← until late.", "Staying late takes until late."),
    ],
    key_points: [
      kp("by لموعد أقصى وإنجاز قبله.", "by for latest deadlines and completion."),
      kp("until لاستمرارية تنتهي عنده.", "until for continuation ending at it."),
      kp("اسأل: إنجاز أم انتظار؟", "Ask: completing or waiting?"),
    ],
    exercises: [
      mcq("u128e1", "أكمل بالموعد الأقصى: Finish it ___ Friday.", "Complete latest: Finish it ___ Friday.", ["by", "until Friday is", "by Friday is", "at Friday yesterday"], 0, E2("إنجاز قبل الموعد ← by Friday.", "Completion before takes by Friday.")),
      mcq("u128e2", "أكمل بالاستمرار: Wait ___ Friday.", "Complete continuation: Wait ___ Friday.", ["until", "by Friday finish", "untils", "by Friday waiting"], 0, E2("انتظار ممتد ← until Friday.", "Extended waiting takes until Friday.")),
      fill("u128e3", "أكمل بالعودة القبلية: She will be back ___ six.", "Complete earlier return: She will be back ___ six.", ["by"], E2("عودة قبل السادسة ← by six.", "Return before six takes by six.")),
      fill("u128e4", "أكمل بالبقاء الممتد: We stayed ___ late.", "Complete extended stay: We stayed ___ late.", ["until"], E2("بقاء حتى متأخر ← until late.", "Staying late takes until late.")),
      mcq("u128e5", "اختر الصحيح للإنجاز:", "Choose the correct for completion:", ["Finish by Friday", "Finish until Friday waiting", "Finish by Friday is yesterday", "Finishing by Friday yesterday"], 0, E2("الوحيدة: Finish by Friday.", "Only: Finish by Friday.")),
      drag("u128e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Wait", "here", "until", "Friday."], E2("until للاستمرار حتى الجمعة.", "until for continuing to Friday.")),
    ],
  }),
  U("u129", 129, "conjunctions", {
    title_ar: "ورشة دمج الجمل", title_en: "Sentence Combining Workshop",
    subtitle_ar: "اجمع الجملتين في واحدة رشيقة", subtitle_en: "Join two sentences into one elegant sentence",
    level: "B1", minutes: 10, animation_id: "combining",
    tags: ["combining sentences", "because so but although", "workshop"],
    explanation_ar: "ورشة الدمج تجمع جملتين قصيرتين في جملة رشيقة واحدة بأداة ربط مناسبة لعلاقتهما: سبب أو نتيجة أو تعاكس أو تزامن.\n\nاختيار الأداة الخاطئة يقلب العلاقة المنطقية كلها. راجع الأمثلة بالأسفل لأربع علاقات مدمجة نموذجية.",
    explanation_en: "The combining workshop joins two short sentences into one elegant sentence with a linker matching their relationship: reason, result, contrast or simultaneity.\n\nChoosing the wrong linker flips the whole logical relation. See the examples below for four model combined relations.",
    examples: [
      ex("It rained. We stayed home because it rained.", "أمطرت. بقينا في البيت لأنها أمطرت.", "سبب بـ because في الثانية.", "Reason with because second."),
      ex("She was tired, so she rested.", "كانت متعبة فاستراحت.", "نتيجة بـ so.", "Result with so."),
      ex("Although it rained, we went out.", "رغم المطر خرجنا.", "تعاكس بـ although.", "Contrast with although."),
      ex("While I was cooking, the phone rang.", "بينما كنت أطبخ رنّ الهاتف.", "تزامن بـ while.", "Simultaneity with while."),
    ],
    key_points: [
      kp("العلاقة تختار الأداة لا العادة.", "The relation chooses the linker, not habit."),
      kp("سبب because ونتيجة so وتعاكس although.", "Reason because, result so, contrast although."),
      kp("تزامن while للمستمر الطويل.", "Simultaneity while for the long continuous."),
    ],
    exercises: [
      mcq("u129e1", "اجمع بنتيجة: It rained. We stayed home. ← It rained, ___ we stayed home.", "Combine result: It rained, ___ we stayed home.", ["so", "because rain", "although rain is", "while raining"], 0, E2("نتيجة ← so.", "Results take so.")),
      mcq("u129e2", "اجمع بسبب: We stayed home ___ it rained.", "Combine reason: We stayed home ___ it rained.", ["because", "so it", "although it", "while it is"], 0, E2("سبب ثانٍ ← because.", "Second-position reason takes because.")),
      fill("u129e3", "اجمع بتعاكس: ___ it rained, we went out.", "Combine contrast: ___ it rained, we went out.", ["Although"], E2("تعاكس مقدم ← Although.", "Fronted contrast takes Although.")),
      fill("u129e4", "اجمع بتزامن: While I was cooking, the phone ___.", "Combine simultaneity: While I was cooking, the phone ___.", ["rang"], E2("حدث قصير ← rang.", "Short event takes rang.")),
      mcq("u129e5", "اختر الدمج الرشيق الصحيح:", "Choose the correct elegant combination:", ["Although it rained, we went out", "Although rained it, we out went", "It rained although we went out yesterday", "Although went we out, it rained"], 0, E2("الوحيدة: Although it rained...", "Only: Although it rained...")),
      drag("u129e6", "رتّب الكلمات لتكوين جملة مدمجة صحيحة.", "Put the words in order to make a correct combined sentence.", ["Although", "it", "rained,", "we", "went", "out."], E2("تعاكس كامل بترتيب سليم.", "Full contrast in correct order.")),
    ],
  }),
  U("u130", 130, "conjunctions", {
    title_ar: "كأن: as if وas though", title_en: "As If and As Though",
    subtitle_ar: "يبدو وكأنها تمطر", subtitle_en: "Looks as if it will rain",
    level: "B1", minutes: 9, animation_id: "as-if",
    tags: ["as if", "as though", "unreal comparisons", "appearances"],
    explanation_ar: "as if وas though تعنيان «وكأن» للمقارنات غير الحقيقية أو الظنية: يبدو وكأنها ستمطر.\n\nمع الحاضر نستعمل الماضي غالباً للانطباع الخيالي، ومع الماضي نستعمل الماضي التام. راجع الأمثلة بالأسفل للانطباعات الظنية.",
    explanation_en: "as if and as though mean 'as if it were' for unreal or seeming comparisons: It looks as if it will rain.\n\nWith the present we often use the past for the imaginary impression, and with the past the past perfect. See the examples below for seeming impressions.",
    examples: [
      ex("It looks as if it will rain.", "يبدو وكأنها ستمطر.", "انطباع حاضر بـ as if.", "Present impression with as if."),
      ex("He talks as if he knew everything.", "يتحدث وكأنه يعرف كل شيء.", "ظن خيالي بماضٍ.", "Imaginary impression with past tense."),
      ex("She looked as though she had seen a ghost.", "بدت وكأنها رأت شبحاً.", "ماضٍ تام لانطباع سابق.", "Past perfect for a prior impression."),
      ex("It sounds as though it is broken.", "يبدو من صوته وكأنه مكسور.", "سمعي بـ as though.", "Auditory with as though."),
    ],
    key_points: [
      kp("as if وas though بمعنى وكأن.", "as if and as though mean as if it were."),
      kp("للحاضر ماضٍ غالباً في جملة الانطباع.", "Present impressions often take past forms."),
      kp("للماضي ماضٍ تام في الانطباع.", "Past impressions take past perfect."),
    ],
    exercises: [
      mcq("u130e1", "أكمل بالانطباع: It looks ___ it will rain.", "Complete impression: It looks ___ it will rain.", ["as if", "as if it rains yesterday", "like if raining is", "as thoughs"], 0, E2("انطباع مطر ← as if it will rain.", "Rain impression takes as if it will rain.")),
      mcq("u130e2", "أكمل بالخيال: He talks as if he ___ everything.", "Complete imagination: He talks as if he ___ everything.", ["knew", "knows today yesterday", "know everything is", "knewed"], 0, E2("خيالي حاضر ← knew ماضياً.", "Imaginary present takes knew.")),
      fill("u130e3", "أكمل بالماضي التام: She looked as though she had ___ a ghost.", "Complete past perfect: She looked as though she had ___ a ghost.", ["seen"], E2("انطباع ماضٍ ← had seen.", "Past impressions take had seen.")),
      fill("u130e4", "أكمل بالسمعي: It sounds as ___ it is broken.", "Complete auditory: It sounds as ___ it is broken.", ["though"], E2("سمعياً ← as though.", "Auditory takes as though.")),
      mcq("u130e5", "اختر الانطباع الصحيح:", "Choose the correct impression:", ["It looks as if it will rain", "It looks as if raining it will", "It looks like if rain wills", "Looks as if it rains yesterday"], 0, E2("الوحيدة: looks as if it will rain.", "Only: looks as if it will rain.")),
      drag("u130e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["It", "looks", "as", "if", "it", "will", "rain."], E2("as if في منتصف الجملة.", "as if mid-sentence.")),
    ],
  }),
  U("u131", 131, "conjunctions", {
    title_ar: "جمل الوصل التعريفية", title_en: "Defining Relative Clauses",
    subtitle_ar: "الكتاب الذي قرأته أمس", subtitle_en: "The book that I read yesterday",
    level: "B1", minutes: 10, animation_id: "relative-clauses",
    tags: ["relative clauses", "who which that", "defining"],
    explanation_ar: "جملة الوصل التعريفية تحدد أي شيء نقصده بالضبط: الكتاب الذي قرأته أمس (ليس أي كتاب).\n\nضمائرها: who للأشخاص، وwhich للأشياء، وthat للاثنين معاً في الجمل التعريفية.\n\nراجع الأمثلة بالأسفل لاختيار الضمير بحسب طبيعة الاسم السابق.",
    explanation_en: "A defining relative clause pins down exactly which thing we mean: the book that I read yesterday (not just any book).\n\nIts pronouns are who for people, which for things, and that for both in defining clauses.\n\nSee the examples below for choosing by the preceding noun's nature.",
    examples: [
      ex("The man who called you is my brother.", "الرجل الذي اتصل بك هو أخي.", "who للأشخاص فاعلاً.", "who for people as subjects."),
      ex("The book that I read was interesting.", "الكتاب الذي قرأته كان ممتعاً.", "that للاثنين تعريفياً.", "that for both, definingly."),
      ex("The car which broke down was old.", "السيارة التي تعطلت كانت قديمة.", "which للأشياء.", "which for things."),
      ex("The students who passed celebrated.", "الطلاب الذين نجحوا احتفلوا.", "who جمعاً للأشخاص.", "who plural for people."),
    ],
    key_points: [
      kp("who للأشخاص وwhich للأشياء.", "who for people, which for things."),
      kp("that للاثنين في التعريفي.", "that for both in defining clauses."),
      kp("تحدد أي شيء نقصده بالضبط.", "It pins down exactly which thing we mean."),
    ],
    exercises: [
      mcq("u131e1", "أكمل لفاعل شخص: The man ___ called you is my brother.", "Complete person subject: The man ___ called you is my brother.", ["who", "which", "that man called", "whose calling"], 0, E2("فاعل شخص ← who.", "Person subjects take who.")),
      mcq("u131e2", "أكمل لشيء: The book ___ I read was interesting.", "Complete thing: The book ___ I read was interesting.", ["that", "who", "whom person", "whose book read"], 0, E2("شيء تعريفي ← that.", "Defining things take that.")),
      fill("u131e3", "أكمل لشيء بـ which: The car ___ broke down was old.", "Complete thing which: The car ___ broke down was old.", ["which"], E2("شيء فاعل ← which.", "Thing subjects take which.")),
      fill("u131e4", "أكمل لأشخاص جمع: The students ___ passed celebrated.", "Complete plural people: The students ___ passed celebrated.", ["who"], E2("أشخاص جمع ← who.", "Plural people take who.")),
      mcq("u131e5", "اختر التعريفي الصحيح:", "Choose the correct defining form:", ["The book that I read was interesting", "The book who I read it was", "The book which I read it yesterday is", "Book the that read I was"], 0, E2("الوحيدة: The book that I read...", "Only: The book that I read...")),
      drag("u131e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["The", "man", "who", "called", "you", "is", "my", "brother."], E2("who بعد الاسم الشخصي مباشرة.", "who right after the person noun.")),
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
