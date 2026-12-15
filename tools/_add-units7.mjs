/* دفعة الوحدات السادسة (ب): u58-u68 بنفس قالب الوحدات الحالية */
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
const explainFix2 = (ar, en) => [ar, en];
const note_fix = (s) => s;
const arFix = (s) => s;
const fill = (id, prompt_ar, prompt_en, answers, explain_ar, explain_en) =>
  ({ id, type: "fill", prompt_ar, prompt_en, answers, explain_ar, explain_en });
const drag = (id, prompt_ar, prompt_en, tokens, explain_ar, explain_en) =>
  ({ id, type: "drag", prompt_ar, prompt_en, tokens, explain_ar, explain_en });

const NEW_UNITS = [
  U("u58", 58, "phrasal-verbs", {
    title_ar: "أفعال يومية: put on وtake off", title_en: "Daily Phrasals: Put On, Take Off",
    subtitle_ar: "ارتدِ معطفك واخلعه", subtitle_en: "Put on your coat, take it off",
    level: "B1", minutes: 9, animation_id: "daily-phrasals",
    tags: ["put on", "take off", "turn on", "daily actions"],
    explanation_ar: "أفعال يومية مركبة قابلة للفصل تدور حول اللبس والتشغيل: يرتدي، ويخلع، ويشغل، ويطفئ.\n\nمع الضمائر يأتي الضمير في المنتصف إجبارياً كما تعلمنا. راجع الأمثلة بالأسفل لأفعال اليوم الأربعة.",
    explanation_en: "Separable daily phrasals revolve around dressing and switching: put on, take off, turn on, turn off.\n\nWith pronouns the pronoun always sits in the middle as learned. See the examples below for the four daily verbs.",
    examples: [
      ex("Put on your coat, please.", "ارتدِ معطفك من فضلك.", "اسم كامل بين الفعل والحرف.", "A full noun between verb and particle."),
      ex("Take it off.", "اخلعه.", "ضمير في المنتصف إجبارياً.", "The pronoun must sit in the middle."),
      ex("Turn on the light.", "شغّل النور.", "turn on للتشغيل.", "turn on for switching on."),
      ex("She puts her bag down.", "تضع حقيبتها أرضاً.", "put down يضع أرضاً.", "put down means put on the ground."),
    ],
    key_points: [
      kp("put on يرتدي وtake off يخلع.", "put on wears, take off removes."),
      kp("turn on يشغل وturn off يطفئ.", "turn on switches on, turn off switches off."),
      kp("الضمير في المنتصف دائماً: take it off.", "The pronoun always in the middle: take it off."),
    ],
    exercises: [
      mcq("u58e1", "أكمل: Put ___ your coat, please.", "Complete: Put ___ your coat, please.", ["on", "off", "up", "after"], 0, "الارتداء ← put on.", "Wearing takes put on."),
      fill("u58e2", "أكمل بالضمير: Take ___ off.", "Complete with the pronoun: Take ___ off.", ["it"], "خلع الضمير ← take it off.", "Removing it takes take it off."),
      mcq("u58e3", "أكمل بالتشغيل: Turn ___ the light.", "Complete with switching on: Turn ___ the light.", ["on", "off", "up", "down"], 0, "التشغيل ← turn on.", "Switching on takes turn on."),
      fill("u58e4", "أكمل بالإطفاء: Turn ___ the TV.", "Complete with switching off: Turn ___ the TV.", ["off"], "الإطفاء ← turn off.", "Switching off takes turn off."),
      mcq("u58e5", "اختر الصحيح مع الضمير:", "Choose the correct with a pronoun:", ["Take off it", "Take it off", "Take off them", "Taking it off now"], 1, "الضمير في المنتصف: take it off.", "The pronoun in the middle: take it off."),
      drag("u58e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Put", "on", "your", "coat."], "put on قبل المفعول كاملاً.", "put on before the full object."),
    ],
  }),
  U("u59", 59, "articles-nouns", {
    title_ar: "الأدوات مع الأعلام الجغرافية", title_en: "Articles with Geographical Names",
    subtitle_ar: "المملكة المتحدة وجبل إفرست", subtitle_en: "The UK and Mount Everest",
    level: "B1", minutes: 9, animation_id: "geo-articles",
    tags: ["geography", "the nile", "mountains", "countries"],
    explanation_ar: "أداة التعريف مع الجغرافيا لها قواعد واضحة: الأنهار والبحار والمحيطات والصحاري والسلاسل الجبلية تأخذها، بينما معظم الدول والمدن والجبال المفردة والقارات بلا أداة.\n\nوالمجموعات السياسية كالمملكة المتحدة والولايات المتحدة تأخذها لأنها أسماء مركبة بالجمع. راجع الأمثلة بالأسفل.",
    explanation_en: "The definite article has clear geography rules: rivers, seas, oceans, deserts and mountain ranges take it, while most countries, cities, single mountains and continents take none.\n\nPolitical groupings like the UK and the United States take it because they are plural compounds. See the examples below.",
    examples: [
      ex("The Nile is the longest river.", "النيل أطول نهر.", "الأنهار تأخذ the.", "Rivers take the."),
      ex("Mount Everest is in the Himalayas.", "جبل إفرست في الهيمالايا.", "الجبل المفرد بلا أداة والسلسلة بـ the.", "Single peak none, range takes the."),
      ex("She lives in the United Kingdom.", "تعيش في المملكة المتحدة.", "الدول المركبة بالجمع تأخذ the.", "Plural compound countries take the."),
      ex("We visited the Sahara desert.", "زرنا صحراء الصحراء الكبرى.", "الصحراء تأخذ the.", "Deserts take the."),
    ],
    key_points: [
      kp("الأنهار والبحار والصحاري بـ the.", "Rivers, seas and deserts take the."),
      kp("الدول والمدن المفردة بلا أداة غالباً.", "Single countries and cities usually none."),
      kp("المركبات بالجمع تأخذ the دائماً.", "Plural compounds always take the."),
    ],
    exercises: [
      mcq("u59e1", "أكمل: ___ Nile is a long river.", "Complete: ___ Nile is a long river.", ["The", "A", "An", "(لا شيء)"], 0, "النهر ← the Nile.", "Rivers take the: the Nile."),
      mcq("u59e2", "أكمل: ___ Everest is very high.", "Complete: ___ Everest is very high.", ["Mount", "The Mount", "A Mount", "An Mount"], 0, "الجبل المفرد: Mount Everest بلا the.", "Single peaks: Mount Everest, no the."),
      fill("u59e3", "أكمل: She lives in ___ United Kingdom.", "Complete: She lives in ___ United Kingdom.", ["the"], "مركبة بالجمع ← the.", "Plural compounds take the."),
      fill("u59e4", "أكمل: We crossed ___ Sahara desert.", "Complete: We crossed ___ Sahara desert.", ["the"], "الصحراء ← the.", "Deserts take the."),
      mcq("u59e5", "اختر الصحيح:", "Choose the correct one:", ["in France", "in the France", "in a France", "in France the"], 0, "فرنسا دولة مفردة بلا أداة.", "France takes no article."),
      drag("u59e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["The", "Nile", "is", "long."], "الأنهار بـ the في المقدمة.", "Rivers take the up front."),
    ],
  }),
  U("u60", 60, "articles-nouns", {
    title_ar: "وحدات القياس الجزئية", title_en: "Partitives: A Piece Of",
    subtitle_ar: "قطعة نصيحة وقطعة خبز", subtitle_en: "A piece of advice, a loaf of bread",
    level: "B1", minutes: 9, animation_id: "partitives",
    tags: ["partitives", "piece of", "loaf of", "uncountable measures"],
    explanation_ar: "الأسماء غير القابلة للعد لا تجمع ولا تأخذ a مباشرة، فنعدها بوحدات حاوية: قطعة خبز، وقطعة نصيحة، ورشفة ماء.\n\nالوحدة تحدد الشكل: قطعة للأشياء المسطحة والصلبة، ورغيف للخبز، وكوب للسوائل. راجع الأمثلة بالأسفل لوحدات القياس الشائعة.",
    explanation_en: "Uncountable nouns neither pluralize nor take a directly, so we count them with container units: a piece of bread, a piece of advice, a sip of water.\n\nThe unit sets the shape: piece for flat solid things, loaf for bread, cup for liquids. See the examples below for common measure units.",
    examples: [
      ex("I need a piece of advice.", "أحتاج قطعة نصيحة (نصيحة واحدة).", "piece لـ advice.", "piece for advice."),
      ex("She bought a loaf of bread.", "اشترت رغيف خبز.", "loaf للخبز.", "loaf for bread."),
      ex("Can I have a glass of water?", "هل يمكنني كوب ماء؟", "glass للسوائل.", "glass for liquids."),
      ex("He gave me a piece of paper.", "أعطاني ورقة واحدة.", "piece للورق.", "piece for paper."),
    ],
    key_points: [
      kp("غير القابل للعد يحتاج وحدة حاوية.", "Uncountables need a container unit."),
      kp("piece للنصيحة والخبز والورق.", "piece for advice, bread and paper."),
      kp("loaf للخبز وglass للسوائل.", "loaf for bread, glass for liquids."),
    ],
    exercises: [
      mcq("u60e1", "أكمل بوحدة النصيحة: I need a ___ of advice.", "Complete with the advice unit: I need a ___ of advice.", ["piece", "loaf", "glass", "cup"], 0, "النصيحة بوحدة piece.", "Advice uses piece."),
      mcq("u60e2", "أكمل بوحدة الخبز: She bought a ___ of bread.", "Complete with the bread unit: She bought a ___ of bread.", ["loaf", "piece", "glass", "bottle"], 0, "الخبز بوحدة loaf.", "Bread uses loaf."),
      fill("u60e3", "أكمل بوحدة الماء: Can I have a ___ of water?", "Complete with the water unit: Can I have a ___ of water?", ["glass"], "الماء بكوب ← cup/glass حسب السياق: glass.", "Water here takes glass."),
      fill("u60e4", "أكمل بوحدة الورق: He gave me a ___ of paper.", "Complete with the paper unit: He gave me a ___ of paper.", ["piece"], "الورق بوحدة piece.", "Paper uses piece."),
      mcq("u60e5", "اختر الصحيح لغير القابل للعد:", "Choose the correct for uncountables:", ["a piece of information", "an information", "informations", "a informations"], 0, "information بوحدة piece حصراً.", "information only with piece."),
      drag("u60e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "need", "a", "piece", "of", "advice."], "وحدة piece بين الأداة والاسم.", "piece sits between article and noun.".replace('"', '"')),
    ],
  }),
  U("u61", 61, "pronouns", {
    title_ar: "هذا وذاك: this وthat", title_en: "This, That, These and Those",
    subtitle_ar: "القريب والبعيد مفرداً وجمعاً", subtitle_en: "Near and far, singular and plural",
    level: "A2", minutes: 8, animation_id: "demonstratives",
    tags: ["this that", "these those", "demonstratives", "one ones"],
    explanation_ar: "أسماء الإشارة تشير للمسافة والعدد معاً: this للمفرد القريب، وthat للمفرد البعيد، وthese للجمع القريب، وthose للجمع البعيد.\n\nوبعدها في الحديث السريع نستخدم one للمفرد وones للجمع بدل تكرار الاسم: هذا الكتاب لي وذاك لك. راجع الأمثلة بالأسفل للأربع حالات.",
    explanation_en: "Demonstratives point by distance and number together: this for a near singular, that for a far singular, these for a near plural, and those for a far plural.\n\nIn fast speech we then use one for singular and ones for plural instead of repeating the noun: this book is mine and that one is yours. See the examples below for all four cases.",
    examples: [
      ex("This book is mine.", "هذا الكتاب لي.", "this مفرد قريب.", "this near singular."),
      ex("That pen is yours.", "ذاك القلم لك.", "that مفرد بعيد.", "that far singular."),
      ex("These shoes are ours.", "هذه الأحذية لنا.", "these جمع قريب.", "these near plural."),
      ex("Those pens are theirs.", "تلك الأقلام لهم.", "those جمع بعيد.", "those far plural."),
    ],
    key_points: [
      kp("this/that للمفرد القريب والبعيد.", "this/that for near/far singular."),
      kp("these/those للجمع القريب والبعيد.", "these/those for near/far plural."),
      kp("one وones بدل تكرار الاسم.", "one and ones replace repeated nouns."),
    ],
    exercises: [
      mcq("u61e1", "أكمل للقريب المفرد: ___ book is mine.", "Complete near singular: ___ book is mine.", ["This", "That", "These", "Those"], 0, "قريب مفرد ← This.", "Near singular takes This."),
      mcq("u61e2", "أكمل للبعيد المفرد: ___ pen is yours.", "Complete far singular: ___ pen is yours.", ["This", "That", "These", "Those"], 1, "بعيد مفرد ← That.", "Far singular takes That."),
      fill("u61e3", "أكمل للجمع القريب: ___ shoes are ours.", "Complete near plural: ___ shoes are ours.", ["These"], "جمع قريب ← These.", "Near plural takes These."),
      fill("u61e4", "أكمل للجمع البعيد: ___ pens are theirs.", "Complete far plural: ___ pens are theirs.", ["Those"], "جمع بعيد ← Those.", "Far plural takes Those."),
      mcq("u61e5", "اختر بديل الاسم المفرد:", "Choose the singular noun replacement:", ["this one", "these ones", "that books", "this books"], 0, "للمفرد نستخدم one: this one.", "Singulars use one: this one."),
      drag("u61e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["This", "book", "is", "mine."], "this قبل الاسم المفرد القريب.", "this before the near singular noun."),
    ],
  }),
  U("u62", 62, "pronouns", {
    title_ar: "ضمائر غير محددة", title_en: "Indefinite Pronouns",
    subtitle_ar: "أحد ما وكل شيء ولا شيء", subtitle_en: "Someone, everything, nothing",
    level: "B1", minutes: 9, animation_id: "indefinite-pronouns",
    tags: ["someone", "anyone", "everything", "nothing", "indefinite"],
    explanation_ar: "الضمائر غير المحددة تحل محل أشخاص أو أشياء غير معروفة: someone وanyone وeveryone وno one للأشخاص، وsomething وanything وeverything وnothing للأشياء.\n\nقاعدتها العملية: some للإثبات، وany للسؤال والنفي، وevery للجميع، وno للنفي الكامل. راجع الأمثلة بالأسفل للعائلتين.",
    explanation_en: "Indefinite pronouns replace unknown people or things: someone, anyone, everyone and no one for people; something, anything, everything and nothing for things.\n\nThe practical rule: some for affirmatives, any for questions and negatives, every for all, and no for complete negation. See the examples below for both families.",
    examples: [
      ex("Someone is at the door.", "أحدهم عند الباب.", "شخص غير معروف بالإثبات.", "An unknown person, affirmative."),
      ex("Did anyone call?", "هل اتصل أحد؟", "anyone في السؤال.", "anyone in questions."),
      ex("Everyone was happy.", "كان الجميع سعداء.", "everyone للجميع.", "everyone for everybody."),
      ex("There is nothing in the box.", "لا شيء في الصندوق.", "nothing للنفي الكامل.", "nothing for full negation."),
    ],
    key_points: [
      kp("some للإثبات وany للسؤال والنفي.", "some for affirmatives, any for questions and negatives."),
      kp("everyone للجميع وno one لعدم أحد.", "everyone for all, no one for none."),
      kp("thing للأشياء وone للأشخاص.", "thing for things, one for people."),
    ],
    exercises: [
      mcq("u62e1", "أكمل بالإثبات: ___ is at the door.", "Complete affirmative: ___ is at the door.", ["Someone", "Anyone", "No one call", "Everyone is doors"], 0, "إثبات ← Someone.", "Affirmative takes Someone."),
      mcq("u62e2", "أكمل بالسؤال: Did ___ call yesterday?", "Complete the question: Did ___ call yesterday?", ["anyone", "someone", "everyone goes", "no one calls"], 0, "سؤال ← anyone.", "Questions take anyone."),
      fill("u62e3", "أكمل للجميع: ___ was happy at the party.", "Complete for everybody: ___ was happy at the party.", ["Everyone"], "الجميع ← Everyone.", "Everybody takes Everyone."),
      fill("u62e4", "أكمل بنفي كامل: There is ___ in the box.", "Complete full negation: There is ___ in the box.", ["nothing"], "لا شيء ← nothing.", "Nothing for full negation."),
      mcq("u62e5", "اختر الصحيح للأشياء بالإثبات:", "Choose the correct affirmative for things:", ["something", "anything in question", "nothing is", "everything call"], 0, "شيء ما بالإثبات ← something.", "Affirmative things take something."),
      drag("u62e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Someone", "is", "at", "the", "door."], "someone فاعل في البداية.", "someone leads as the subject."),
    ],
  }),
  U("u63", 63, "adjectives-adverbs", {
    title_ar: "كلما... ازداد", title_en: "The More, The Better",
    subtitle_ar: "كلما تدربت تحسنت", subtitle_en: "The more you practice, the better you get",
    level: "B1", minutes: 9, animation_id: "double-comparative",
    tags: ["double comparative", "the more the", "correlation"],
    explanation_ar: "البنية المزدوجة the more... the... تربط تغيرين متزامنين: كلما زاد التدريب تحسنت النتيجة.\n\nوتأتي المقارنة في الطرفين معاً: أكثر هنا وأفضل هناك. وهي نفس بنية كلما الشرطية الزمنية في العربية.\n\nراجع الأمثلة بالأسفل لأزواج الصفات المتزامنة.",
    explanation_en: "The double comparative links two simultaneous changes: the more you practice, the better you get.\n\nA comparative appears in both parts: more here and better there. It mirrors the Arabic 'kullama' conditional structure.\n\nSee the examples below for synchronized adjective pairs.",
    examples: [
      ex("The more you practice, the better you get.", "كلما تدربت أكثر تحسنت أكثر.", "تزامن زيادتين معاً.", "Two increases moving together."),
      ex("The harder you work, the luckier you get.", "كلما عملت بجدية ازداد حظك.", "مقارنة في الطرفين.", "A comparative in both parts."),
      ex("The more books you read, the smarter you become.", "كلما قرأت كتباً أكثر صرت أذكى.", "قراءة أكثر ← ذكاء أكثر.", "More reading, more intelligence."),
      ex("The less you sleep, the worse you feel.", "كلما قل نومك شعرت بسوء أكبر.", "نقص يقابله سوء.", "Less sleep, worse feeling."),
    ],
    key_points: [
      kp("The + مقارنة ... the + مقارنة.", "The + comparative ... the + comparative."),
      kp("تغيران متزامنان لا منفصلان.", "Two synchronized changes, not separate ones."),
      kp("الصفة المقارنة في الطرفين معاً.", "Comparatives in both parts together."),
    ],
    exercises: [
      mcq("u63e1", "أكمل بالمزدوج: ___ more you practice, ___ better you get.", "Complete the double: ___ more you practice, ___ better you get.", ["The...the", "More...more", "As...as", "Than...than"], 0, explainFix2("المزدوج يبدأ بـ the في الطرفين.", "Doubles start with the in both parts.")),
      fill("u63e2", "أكمل: The harder you work, the ___ you get.", "Complete: The harder you work, the ___ you get.", ["luckier"], explainFix2("حظ أكثر ← luckier مقارنة ثانية.", "More luck takes the comparative luckier.")),
      mcq("u63e3", "أكمل: The less you sleep, the ___ you feel.", "Complete: The less you sleep, the ___ you feel.", ["worse", "worst", "bad", "badly feel"], 0, explainFix2("نوم أقل ← شعور أسوأ worse.", "Less sleep takes worse feeling.")),
      fill("u63e4", "أكمل: The more books you read, the ___ you become.", "Complete: The more books you read, the ___ you become.", ["smarter"], explainFix2("قراءة أكثر ← أذكى smarter.", "More reading takes smarter.")),
      mcq("u63e5", "اختر الصحيح للمزدوج:", "Choose the correct double form:", ["The more you practice, the better you get", "More you practice, better you get", "The more practice, the get better", "You practice more, you get better the"], 0, explainFix2("the more... the better كاملة.", "the more... the better complete.")),
      drag("u63e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["The", "more", "you", "practice,", "the", "better."], explainFix2("the more ثم جملة ثم the better.", "the more, clause, then the better.")),
    ],
  }),
  U("u64", 64, "adjectives-adverbs", {
    title_ar: "صفة أم ظرف بعد الفعل", title_en: "Adjective or Adverb After Verbs",
    subtitle_ar: "يبدو متعباً لا متعباً بسرعة", subtitle_en: "Looks tired, not tiredly",
    level: "B1", minutes: 9, animation_id: "adj-adv",
    tags: ["adjective adverb", "look feel seem", "hard hardly"],
    explanation_ar: "بعد أفعال الإحساس والظهور (look, feel, seem, sound) نستخدم الصفة لا الظرف لأنها تصف الفاعل نفسه: يبدو متعباً.\n\nومع بقية الأفعال نستخدم الظرف لوصف كيفية الحدث: عمل بجدية. واحذر الأزواج الخادعة: hard بجدية مقابل hardly بالكاد، وlate متأخراً مقابل lately مؤخراً.\n\nراجع الأمثلة بالأسفل للفرق العملي.",
    explanation_en: "After linking verbs (look, feel, seem, sound) we use the adjective, not the adverb, because it describes the subject itself: He looks tired.\n\nWith other verbs we use the adverb to describe how the action happens: He worked hard. Beware tricky pairs: hard (with effort) versus hardly (barely), and late (tardy) versus lately (recently).\n\nSee the examples below for the practical difference.",
    examples: [
      ex("He looks tired today.", "يبدو متعباً اليوم.", "صفة بعد look تصف الفاعل.", "An adjective after look describes the subject."),
      ex("She feels cold.", "تشعر بالبرد.", "feel + صفة.", "feel + adjective."),
      ex("He works hard every day.", "يعمل بجدية كل يوم.", "ظرف بعد فعل حقيقي.", "An adverb after a real verb."),
      ex("I can hardly hear you.", "بالكاد أسمعك.", "hardly تعني بالكاد لا بجدية.", "hardly means barely, not hard."),
    ],
    key_points: [
      kp("بعد أفعال الإحساس صفة لا ظرف.", "After linking verbs: adjective, not adverb."),
      kp("مع الأفعال الحقيقية ظرف للكيفية.", "With real verbs: adverb for manner."),
      kp("hard بجدية وhardly بالكاد.", "hard is effort, hardly is barely."),
    ],
    exercises: [
      mcq("u64e1", "أكمل بعد look: He looks ___.", "Complete after look: He looks ___.", ["tired", "tiredly", "tiringly", "tire"], 0, explainFix2("بعد look صفة: tired.", "After look: the adjective tired.")),
      mcq("u64e2", "أكمل بعد feel: She feels ___.", "Complete after feel: She feels ___.", ["cold", "coldly", "coldness", "colds"], 0, explainFix2("feel + صفة: cold.", "feel + adjective: cold.")),
      fill("u64e3", "أكمل بالظرف: He works ___ every day.", "Complete with the adverb: He works ___ every day.", ["hard"], explainFix2("كيفية العمل ← hard ظرف.", "Manner of working takes hard.")),
      fill("u64e4", "أكمل بمعنى بالكاد: I can ___ hear you.", "Complete meaning barely: I can ___ hear you.", ["hardly"], explainFix2("بالكاد ← hardly.", "Barely takes hardly.")),
      mcq("u64e5", "اختر الصحيح بعد seem:", "Choose the correct after seem:", ["She seems happy", "She seems happily", "She seems happiness", "She seem happy"], 0, explainFix2("seem + صفة: happy.", "seem + adjective: happy.")),
      drag("u64e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "looks", "tired", "today."], explainFix2("looks ثم صفة tired دائماً.", "looks then the adjective tired always.")),
    ],
  }),
  U("u65", 65, "conjunctions", {
    title_ar: "رغم ذلك: although وhowever", title_en: "Although, However, Despite",
    subtitle_ar: "رغم المطر خرجنا", subtitle_en: "Although it rained, we went out",
    level: "B1", minutes: 9, animation_id: "contrast-connectors",
    tags: ["although", "however", "despite", "contrast"],
    explanation_ar: "أدوات التعاكس تربط حقائق متضادة: although وthough تأتيان قبل جملة كاملة، وdespite وin spite of تأتيان قبل اسم أو -ing مباشرة بلا جملة.\n\nوhowever أسلوب رسمي يبدأ جملة جديدة مستقلة بفاصلة قبلها ونقطة بعدها. راجع الأمثلة بالأسفل للفروق البنيوية الثلاثة.",
    explanation_en: "Contrast connectors link opposing facts: although and though come before a full clause, while despite and in spite of come directly before a noun or -ing with no clause.\n\nAnd however is a formal style starting a new independent sentence with a comma before it. See the examples below for the three structural differences.",
    examples: [
      ex("Although it rained, we went out.", "رغم المطر خرجنا.", "although + جملة كاملة.", "although + full clause."),
      ex("Despite the rain, we went out.", "رغم المطر خرجنا.", "despite + اسم مباشرة.", "despite + noun directly."),
      ex("It rained. However, we went out.", "أمطرت. ومع ذلك خرجنا.", "however جملة جديدة مستقلة.", "however starts a new sentence."),
      ex("Though he was tired, he finished.", "رغم تعبه أنهى العمل.", "though مثل although هنا.", "though works like although here."),
    ],
    key_points: [
      kp("although/though قبل جملة كاملة.", "although/though before full clauses."),
      kp("despite قبل اسم أو -ing مباشرة.", "despite before nouns or -ing directly."),
      kp("however تبدأ جملة جديدة مستقلة.", "however starts a new independent sentence."),
    ],
    exercises: [
      mcq("u65e1", "أكمل بجملة كاملة بعدها: ___ it rained, we went out.", "Complete with a full clause: ___ it rained, we went out.", ["Although", "Despite", "In spite of rain", "However"], 0, explainFix2("جملة كاملة ← Although.", "A full clause takes Although.")),
      mcq("u65e2", "أكمل باسم بعدها: ___ the rain, we went out.", "Complete with a noun: ___ the rain, we went out.", ["Despite", "Although it", "Because", "However to"], 0, explainFix2("اسم مباشر ← Despite.", "A direct noun takes Despite.")),
      fill("u65e3", "أكمل بجملة جديدة: It rained. ___, we went out.", "Complete the new sentence: It rained. ___, we went out.", ["However"], explainFix2("جملة مستقلة ← However.", "A new sentence takes However.")),
      fill("u65e4", "أكمل بـ -ing: Despite ___ tired, he finished.", "Complete with -ing: Despite ___ tired, he finished.", ["being"], explainFix2("despite + being + صفة.", "despite + being + adjective.")),
      mcq("u65e5", "اختر الصحيح بنيوياً:", "Choose the structurally correct one:", ["Despite the rain, we went out", "Despite it rained, we went out", "Although the rain, we went out", "However the rain, we went out"], 0, explainFix2("despite + اسم صحيحة الوحيدة.", "despite + noun is the only correct form.")),
      drag("u65e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Although", "it", "rained,", "we", "went", "out."], explainFix2("although + جملة كاملة أولاً.", "although + full clause first.")),
    ],
  }),
  U("u66", 66, "conjunctions", {
    title_ar: "too وenough", title_en: "Too and Enough",
    subtitle_ar: "متعب جداً لدرجة... وكافٍ تماماً", subtitle_en: "Too tired to go, enough money to buy",
    level: "B1", minutes: 9, animation_id: "too-enough",
    tags: ["too", "enough", "too to", "enough to"],
    explanation_ar: "too تعني «أكثر من اللازم» وتعوق النتيجة: متعب جداً لدرجة لا يستطيع الذهاب، ويتبعها to + فعل.\n\nوenough تعني «كافٍ» وتأتي بعد الصفة وقبل الاسم: سريع كفاية، ومال كافٍ للشراء. ولاحظ أنها وحيدة في عائلتها تأتي بعد الصفة لا قبلها أبداً.\n\nراجع الأمثلة بالأسفل لموضعي too وenough المتعاكسين.",
    explanation_en: "too means 'more than necessary' and blocks the result: too tired to go, followed by to + verb.\n\nAnd enough means 'sufficient' and comes after adjectives and before nouns: fast enough, enough money to buy. Note it is alone in its family coming after adjectives, never before.\n\nSee the examples below for the opposite positions of too and enough.",
    examples: [
      ex("He is too tired to go out.", "هو متعب جداً لا يستطيع الخروج.", "too + صفة + to.", "too + adjective + to."),
      ex("She is old enough to drive.", "هي كبيرة كفاية للقيادة.", "صفة + enough.", "adjective + enough."),
      ex("We have enough money to buy a car.", "لدينا مال كافٍ لشراء سيارة.", "enough قبل الاسم.", "enough before nouns."),
      ex("The box is too heavy to lift.", "الصندوق ثقيل جداً لا يُرفع.", "too يعوق النتيجة.", "too blocks the result."),
    ],
    key_points: [
      kp("too قبل الصفة وتعوق بـ to.", "too before adjectives, blocks with to."),
      kp("enough بعد الصفة وقبل الاسم.", "enough after adjectives, before nouns."),
      kp("enough وحيدة في موضعها بعد الصفة.", "enough alone sits after adjectives."),
    ],
    exercises: [
      mcq("u66e1", "أكمل بالزيادة المعطلة: He is ___ tired to go out.", "Complete with the blocking excess: He is ___ tired to go out.", ["too", "enough", "very enough", "to"], 0, explainFix2("تعطيل النتيجة ← too tired to.", "Blocked result takes too tired to.")),
      mcq("u66e2", "أكمل بالكفاية بعد الصفة: She is old ___ to drive.", "Complete with sufficiency after the adjective: She is old ___ to drive.", ["enough", "too", "very", "much"], 0, explainFix2("بعد الصفة ← enough.", "After adjectives comes enough.")),
      fill("u66e3", "أكمل قبل الاسم: We have ___ money to buy a car.", "Complete before the noun: We have ___ money to buy a car.", ["enough"], explainFix2("قبل الاسم ← enough money.", "Before nouns: enough money.")),
      fill("u66e4", "أكمل بالثقل المعطل: The box is too ___ to lift.", "Complete with blocking heaviness: The box is too ___ to lift.", ["heavy"], explainFix2("too heavy to lift تركيب كامل.", "too heavy to lift is the full form.")),
      mcq("u66e5", "اختر الصحيح لموضع enough:", "Choose the correct enough position:", ["fast enough", "enough fast", "enoughly fast", "fast too enough"], 0, explainFix2("بعد fast ← fast enough.", "After fast: fast enough.")),
      drag("u66e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "is", "too", "tired", "to", "go."], explainFix2("too قبل الصفة ثم to.", "too before the adjective, then to.")),
    ],
  }),
  U("u67", 67, "phrasal-verbs", {
    title_ar: "أفعال مركبة اصطلاحية", title_en: "Idiomatic Phrasal Verbs",
    subtitle_ar: "تخلى ويكتشف ويبحث", subtitle_en: "Give up, find out, look for",
    level: "B1", minutes: 10, animation_id: "idiomatic-phrasals",
    tags: ["idiomatic phrasals", "give up", "find out", "look for"],
    explanation_ar: "بعض الأفعال المركبة اصطلاحية تماماً: معناها لا يُستنتج من أجزائها أبداً. يتخلى عن (give up)، ويكتشف (find out)، ويبحث عن (look for).\n\nوهي الأكثر استعمالاً في الحديث اليومي والحقيقي أكثر من مرادفاتها المفردة. راجع الأمثلة بالأسفل للمعاني الاصطلاحية الخمسة الشائعة.",
    explanation_en: "Some phrasal verbs are fully idiomatic: their meaning can never be guessed from the parts. Give up, find out, and look for are prime examples.\n\nThey are also far more common in real daily talk than their single-word synonyms. See the examples below for the five common idiomatic meanings.",
    examples: [
      ex("He gave up smoking.", "تخلى عن التدخين.", "give up = يتخلى.", "give up means quit."),
      ex("I found out the truth.", "اكتشفت الحقيقة.", "find out = يكتشف.", "find out means discover."),
      ex("She is looking for a job.", "تبحث عن عمل.", "look for = يبحث عن.", "look for means search for."),
      ex("We ran out of milk.", "نفد الحليب منا.", "run out of = ينفد.", "run out of means exhausted."),
      ex("He came up with a good idea.", "توصل إلى فكرة جيدة.", "come up with = يتوصل إلى.", "come up with means invent or propose."),
    ],
    key_points: [
      kp("المعنى الاصطلاحي لا يُستنتج من الأجزاء.", "Idiomatic meaning cannot be guessed from parts."),
      kp("give up يتخلى وfind out يكتشف.", "give up quits, find out discovers."),
      kp("look for يبحث وrun out of ينفد.", "look for searches, run out of depletes."),
    ],
    exercises: [
      mcq("u67e1", "أكمل بالتخلي: He gave ___ smoking.", "Complete with quitting: He gave ___ smoking.", ["up", "out", "off", "away"], 0, explainFix2("التخلي ← gave up.", "Quitting takes gave up.")),
      mcq("u67e2", "أكمل بالاكتشاف: I found ___ the truth.", "Complete with discovery: I found ___ the truth.", ["out", "up", "off", "after"], 0, explainFix2("الاكتشاف ← find out.", "Discovery takes find out.")),
      fill("u67e3", "أكمل بالبحث: She is looking ___ a job.", "Complete with searching: She is looking ___ a job.", ["for"], explainFix2("البحث عن ← look for.", "Searching takes look for.")),
      fill("u67e4", "أكمل بالنفاد: We ran ___ of milk.", "Complete with depletion: We ran ___ of milk.", ["out"], explainFix2("نفاد ← ran out of.", "Depletion takes ran out of.")),
      mcq("u67e5", "اختر معنى come up with:", "Choose the meaning of come up with:", ["توصل إلى/اقترح", "صعد مع", "جاء مع صديقه", "وافق على"], 0, explainFix2("come up with = يتوصل إلى فكرة.", "come up with means invent an idea.")),
      drag("u67e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "gave", "up", "smoking."], explainFix2("gave up smoking تركيب كامل.", "gave up smoking is the full form.")),
    ],
  }),
  U("u68", 68, "phrasal-verbs", {
    title_ar: "أفعال مركبة ثلاثية", title_en: "Three-Word Phrasal Verbs",
    subtitle_ar: "يتطلع إلى ويعتاد على", subtitle_en: "Look forward to, get used to",
    level: "B1", minutes: 10, animation_id: "three-word-phrasals",
    tags: ["three word phrasals", "look forward to", "get used to", "come up with"],
    explanation_ar: "أفعال مركبة ثلاثية: فعل + حرف جر + حرف الجر نفسه مثل يتطلع إلى وينسجم مع ويتوصل إلى. الجزء الثالث ثابت لا يتغير.\n\nوبعد to الأخيرة اعتدنا صيغة -ing في معظمها لأنها حرف جر في الأصل. راجع الأمثلة بالأسفل للتراكيب الثلاثية الشائعة.",
    explanation_en: "Three-word phrasals stack verb + preposition + fixed particle: look forward to, get used to, and come up with. The third part never changes.\n\nAfter the final to we usually use the -ing form because it is originally a preposition. See the examples below for common three-word frames.",
    examples: [
      ex("I look forward to seeing you.", "أتطلع إلى رؤيتك.", "look forward to + -ing.", "look forward to + -ing."),
      ex("She got used to waking early.", "اعتادت الاستيقاظ مبكراً.", "get used to + -ing.", "get used to + -ing."),
      ex("He came up with a good plan.", "توصل إلى خطة جيدة.", "come up with + اسم.", "come up with + noun."),
      ex("We must put up with the noise.", "يجب أن نتحمل الضجيج.", "put up with = يتحمل.", "put up with means tolerate."),
    ],
    key_points: [
      kp("ثلاثة أجزاء ثابتة الترتيب.", "Three fixed parts in fixed order."),
      kp("to الأخيرة حرف جر يتبعها -ing.", "Final to is a preposition taking -ing."),
      kp("look forward to تطلع للمستقبل.", "look forward to anticipates the future."),
    ],
    exercises: [
      mcq("u68e1", "أكمل بالتطلع: I look forward ___ seeing you.", "Complete with anticipation: I look forward ___ seeing you.", ["to", "for", "at", "with"], 0, explainFix2("التركيب الثلاثي: forward to.", "The frame is forward to.")),
      fill("u68e2", "أكمل بالاعتياد: She got used ___ waking early.", "Complete with habit: She got used ___ waking early.", ["to"], explainFix2("الاعتياد ← used to + -ing.", "Habit takes used to + -ing.")),
      mcq("u68e3", "أكمل بالتوصل: He came ___ with a good plan.", "Complete with invention: He came ___ with a good plan.", ["up", "out", "off", "down"], 0, explainFix2("التوصل إلى فكرة ← came up with.", "Inventing takes came up with.")),
      fill("u68e4", "أكمل بالتحمل: We must put ___ with the noise.", "Complete with tolerance: We must put ___ with the noise.", ["up"], explainFix2("التحمل ← put up with.", "Tolerating takes put up with.")),
      mcq("u68e5", "اختر الصحيح بعد to الأخيرة:", "Choose the correct after final to:", ["seeing", "to see", "see", "sees"], 0, explainFix2("حرف جر ← -ing: seeing.", "A preposition takes -ing: seeing.")),
      drag("u68e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "look", "forward", "to", "it."], explainFix2("look forward to تركيب ثلاثي كامل.", "look forward to is the full three-word frame.")),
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
