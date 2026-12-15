/* دفعة الوحدات التاسعة (ب1): u112-u131 (pronouns x6, adjectives x3, conjunctions x11) */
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
  U("u112", 112, "pronouns", {
    title_ar: "فاعل ومفعول", title_en: "Subject and Object Pronouns",
    subtitle_ar: "أنا وأنت وهو وهم", subtitle_en: "I, you, he, her, them",
    level: "A2", minutes: 8, animation_id: "subject-object",
    tags: ["subject pronouns", "object pronouns", "review"],
    explanation_ar: "ضمائر الفاعل تبدأ الجملة (أنا، أنت، هو، هي، نحن، هم)، وضمائر المفعول تأتي بعد الفعل أو حرف الجر:\n\nرأيتها، ومعنا. والخلط بينهما خطأ كلاسيكي قاتل للمعنى. راجع الأمثلة بالأسفل للزوجين الكاملين.",
    explanation_en: "Subject pronouns start the sentence (I, you, he, she, we, they), while object pronouns follow verbs or prepositions:\n\nI saw her, with us. Mixing them is a classic meaning-killer mistake. See the examples below for the full pairs.",
    examples: [
      ex("I saw her yesterday.", "رأيتها أمس.", "her مفعول بعد saw.", "her is the object after saw."),
      ex("She called me.", "هي اتصلت بي.", "me مفعول بعد called.", "me is the object after called."),
      ex("They helped us.", "ساعدونا.", "us مفعول جمع.", "us is the plural object."),
      ex("Come with me.", "تعالَ معي.", "me بعد حرف الجر with.", "me after the preposition with."),
    ],
    key_points: [
      kp("الفاعل يبدأ الجملة دائماً.", "Subjects always start sentences."),
      kp("المفعول بعد الفعل أو الجر.", "Objects follow verbs or prepositions."),
      kp("لا ضمير فاعل بعد حرف جر أبداً.", "Never a subject pronoun after prepositions."),
    ],
    exercises: [
      mcq("u112e1", "أكمل بالمفعول: I saw ___ yesterday. (هي)", "Complete object: I saw ___ yesterday. (her)", ["her", "she", "herself of", "hers is"], 0, E2("بعد saw ← her مفعول.", "After saw: her object.")),
      mcq("u112e2", "أكمل بالفاعل: ___ called me yesterday. (هو)", "Complete subject: ___ called me yesterday. (he)", ["He", "Him", "His", "Himself called"], 0, E2("في البداية فاعل ← He.", "Sentence start takes He.")),
      fill("u112e3", "أكمل بعد الجر: Come with ___ today. (أنا)", "Complete after preposition: Come with ___ today. (me)", ["me"], E2("بعد with ← ضمير مفعول me.", "After with: object pronoun me.")),
      fill("u112e4", "أكمل بالمفعول الجمع: They helped ___.", "Complete plural object: They helped ___.", ["us"], E2("مفعول جمع بعد helped ← us.", "Plural object after helped: us.")),
      mcq("u112e5", "اختر المفعول الصحيح:", "Choose the correct object:", ["I saw them", "I saw they", "I saw theirselves", "Them saw I yesterday"], 0, E2("them بعد saw صحيح وحيد.", "them after saw is the only correct form.")),
      drag("u112e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "saw", "her", "yesterday."], E2("her مفعول بعد saw مباشرة.", "her is the object right after saw.")),
    ],
  }),
  U("u113", 113, "pronouns", {
    title_ar: "ملكيتي وملكيتك", title_en: "Mine, Yours and Hers",
    subtitle_ar: "كتابي لي وكتابك لك", subtitle_en: "My book is mine, yours is yours",
    level: "A2", minutes: 8, animation_id: "possessive-drill",
    tags: ["possessive adjectives", "possessive pronouns", "mine yours"],
    explanation_ar: "صفات الملكية تأتي قبل الاسم دائماً (كتابي، كتابك)، بينما ضمائر الملكية تقف وحدها بدل الصفة والاسم معاً (لي، لك).\n\nوالفرق الوحيد وجود الاسم من عدمه: بعده صفة، وبدونه ضمير. راجع الأمثلة بالأسفل للزوجين المتجاورين constantly.",
    explanation_en: "Possessive adjectives always precede nouns (my book, your book), while possessive pronouns stand alone replacing adjective plus noun together (mine, yours).\n\nThe only difference is whether a noun follows: with it an adjective, without it a pronoun. See the examples below for adjacent pairs.",
    examples: [
      ex("My book is here.", "كتابي هنا.", "صفة قبل اسم book.", "Adjective before the noun book."),
      ex("This book is mine.", "هذا الكتاب لي.", "ضمير وحده بلا اسم بعده.", "Pronoun alone, no noun after."),
      ex("Her bag is there.", "حقيبتها هناك.", "her صفة قبل bag.", "her adjective before bag."),
      ex("That bag is hers.", "تلك الحقيبة لها.", "hers ضمير وحده.", "hers pronoun alone."),
    ],
    key_points: [
      kp("الصفة قبل الاسم دائماً: my book.", "Adjectives always before nouns: my book."),
      kp("الضمير وحده بلا اسم: mine.", "Pronouns alone with no noun: mine."),
      kp("الفارق الوحيد وجود الاسم من عدمه.", "The only difference is a following noun or not."),
    ],
    exercises: [
      mcq("u113e1", "أكمل قبل الاسم: ___ book is here.", "Complete before noun: ___ book is here.", ["My", "Mine", "Me book", "Myself book"], 0, E2("قبل اسم ← My book.", "Before nouns: My book.")),
      mcq("u113e2", "أكمل وحده: This book is ___.", "Complete alone: This book is ___.", ["mine", "my", "me", "myself is"], 0, E2("وحده في النهاية ← mine.", "Alone at the end takes mine.")),
      fill("u113e3", "أكمل قبل الاسم: ___ bag is there. (خاصتها)", "Complete before noun: ___ bag is there. (her)", ["Her"], E2("قبل bag ← Her bag.", "Before bag: Her bag.")),
      fill("u113e4", "أكمل وحده: That bag is ___.", "Complete alone: That bag is ___.", ["hers"], E2("وحده ← hers.", "Alone takes hers.")),
      mcq("u113e5", "اختر الزوج الصحيح:", "Choose the correct pair:", ["My book is mine", "Mine book is my", "My book is my", "Mine is book mine"], 0, E2("صفة ثم ضمير: My... mine.", "Adjective then pronoun: My... mine.")),
      drag("u113e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["This", "book", "is", "mine."], E2("mine في النهاية وحده.", "mine alone at the end.")),
    ],
  }),
  U("u114", 114, "pronouns", {
    title_ar: "من؟ لمن؟ Whose", title_en: "Who, Whom and Whose",
    subtitle_ar: "من فعل ومن رأيت ولمن الكتاب؟", subtitle_en: "Who did it, whom did you see, whose book?",
    level: "B1", minutes: 9, animation_id: "who-whom",
    tags: ["who", "whom", "whose", "interrogative pronouns"],
    explanation_ar: "who للفاعل (من فعل؟)، وwhom للمفعول الرسمي (من رأيت؟)، وwhose للملكية (لمن هذا الكتاب؟).\n\nوفي الحديث اليومي يحل who محل whom غالباً، لكن whose لا بديل لها. راجع الأمثلة بالأسفل للثلاثة الاستفهامية.",
    explanation_en: "who is for subjects (Who did it?), whom is formal for objects (Whom did you see?), and whose is for possession (Whose book is this?).\n\nIn everyday speech who often replaces whom, but whose has no substitute. See the examples below for the three interrogatives.",
    examples: [
      ex("Who called you?", "من اتصل بك؟", "who فاعل.", "who as subject."),
      ex("Whom did you see?", "من رأيت؟ (رسمي).", "whom مفعول رسمي.", "Formal object whom."),
      ex("Whose book is this?", "لمن هذا الكتاب؟", "whose للملكية.", "whose for possession."),
      ex("Who is she?", "من هي؟", "who مع be تحديداً.", "who with be specifically."),
    ],
    key_points: [
      kp("who للفاعل دائماً.", "who is always the subject."),
      kp("whom للمفعول الرسمي.", "whom is the formal object."),
      kp("whose للملكية بلا بديل.", "whose has no substitute for possession."),
    ],
    exercises: [
      mcq("u114e1", "أكمل بالفاعل: ___ called you?", "Complete subject: ___ called you?", ["Who", "Whom", "Whose", "Who's book"], 0, E2("فاعل ← Who called.", "Subjects take Who called.")),
      mcq("u114e2", "أكمل بالمفعول الرسمي: ___ did you see?", "Complete formal object: ___ did you see?", ["Whom", "Who subject", "Whose saw", "Whom's"], 0, E2("مفعول رسمي ← Whom did.", "Formal objects take Whom did.")),
      fill("u114e3", "أكمل بالملكية: ___ book is this?", "Complete possession: ___ book is this?", ["Whose"], E2("لمن ← Whose book.", "Possession takes Whose book.")),
      fill("u114e4", "أكمل بالفاعل مع be: ___ is she?", "Complete with be: ___ is she?", ["Who"], E2("مع be تحديداً ← Who is.", "With be specifically: Who is.")),
      mcq("u114e5", "اختر الصحيح للملكية:", "Choose the correct possession form:", ["Whose book is this?", "Who book is this?", "Whom book is this?", "Whose is book this?"], 0, E2("الوحيدة: Whose book.", "Only: Whose book.")),
      drag("u114e6", "رتّب الكلمات لتكوين سؤال صحيح.", "Put the words in order to make a correct question.", ["Whose", "book", "is", "this?"], E2("whose قبل الاسم المملوك.", "whose before the possessed noun.")),
    ],
  }),
  U("u115", 115, "pronouns", {
    title_ar: "هذا الواحد وتلك الأزواج", title_en: "This One and Those Ones",
    subtitle_ar: "الكتاب الأحمر أريد هذا الواحد", subtitle_en: "Want this one, not those ones",
    level: "B1", minutes: 8, animation_id: "one-ones",
    tags: ["one ones", "substitutes", "this one", "those ones"],
    explanation_ar: "one وones بديلان عن الاسم المذكور سابقاً مع صفات الإشارة: أريد هذا الواحد لا ذاك.\n\nواستعمالهما يجنب التكرار الممل للاسم نفسه مرتين. راجع الأمثلة بالأسفل لبدائلهما المفردة والجمعية.",
    explanation_en: "one and ones substitute for previously mentioned nouns with demonstratives: I want this one, not that one.\n\nUsing them avoids boringly repeating the same noun twice. See the examples below for singular and plural substitutes.",
    examples: [
      ex("I want this one, not that one.", "أريد هذا الواحد لا ذاك.", "one بديل مفرد.", "one as singular substitute."),
      ex("These ones are mine.", "هذه لي (الأزواج).", "ones بديل جمع قريب.", "ones as near plural substitute."),
      ex("That red one is expensive.", "ذاك الأحمر غالٍ.", "صفة + one للمفرد البعيد.", "Adjective + one for far singular."),
      ex("Those ones are free.", "تلك مجانية.", "ones جمع بعيد.", "ones for far plural."),
    ],
    key_points: [
      kp("one للمفرد وones للجمع بديلاً.", "one singular, ones plural substitutes."),
      kp("تجنب تكرار الاسم مرتين.", "Avoid repeating the same noun twice."),
      kp("الصفة قبلها مباشرة: red one.", "Adjectives sit right before one."),
    ],
    exercises: [
      mcq("u115e1", "أكمل بالمفرد: I want this ___, not that one.", "Complete singular: I want this ___, not that one.", ["one", "ones", "one book is", "ones book"], 0, E2("مفرد ← this one.", "Singular takes this one.")),
      mcq("u115e2", "أكمل بالجمع: These ___ are mine.", "Complete plural: These ___ are mine.", ["ones", "one", "ones book is", "one books"], 0, E2("جمع ← these ones.", "Plurals take these ones.")),
      fill("u115e3", "أكمل بالبديل: That red ___ is expensive.", "Complete substitute: That red ___ is expensive.", ["one"], E2("مفرد بعيد ← one.", "Far singular takes one.")),
      fill("u115e4", "أكمل ببديل الجمع: Those ___ are free.", "Complete plural substitute: Those ___ are free.", ["ones"], E2("جمع بعيد ← ones.", "Far plural takes ones.")),
      mcq("u115e5", "اختر الصحيح بلا تكرار:", "Choose the correct no-repeat form:", ["I want this one", "I want this book book", "I want ones this", "I want this ones book"], 0, E2("this one بلا تكرار صحيحة.", "this one with no repeat is correct.")),
      drag("u115e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "want", "this", "one."], E2("this one بديل الاسم كاملاً.", "this one fully replaces the noun.")),
    ],
  }),
  U("u116", 116, "pronouns", {
    title_ar: "كلٌّ منا: each other", title_en: "Each Other and One Another",
    subtitle_ar: "نساعد بعضنا بعضاً", subtitle_en: "Help each other",
    level: "B1", minutes: 8, animation_id: "each-other",
    tags: ["each other", "one another", "reciprocal", "mutual"],
    explanation_ar: "each other للعلاقة المتبادلة بين شخصين، وone another لثلاثة فأكثر، وكلاهما يعني كلٌّ منا الآخر.\n\nوهما لا تستعملان إلا مع جمع أو اثنين فعليين، ولا مفرد معهما أبداً. راجع الأمثلة بالأسفل للتبادلية الثنائية والجماعية.",
    explanation_en: "each other expresses mutual relations between two people, while one another is for three or more; both mean each person the other(s).\n\nThey are only used with actual plurals or pairs, never with a singular. See the examples below for pair and group mutuality.",
    examples: [
      ex("They help each other.", "يساعد كلٌّ منهما الآخر.", "اثنان متبادلان.", "Two people mutually."),
      ex("The students help one another.", "يساعد الطلاب بعضهم بعضاً.", "مجموعة متبادلة.", "A mutually helping group."),
      ex("We love each other.", "نحب بعضنا بعضاً.", "تبادلية ثنائية حميمة.", "Close pair mutuality."),
      ex("The two sisters talk to each other.", "تتحدث الأختان كلٌّ مع الأخرى.", "اثنتان فعليتان.", "Two actual sisters."),
    ],
    key_points: [
      kp("each other لاثنين وone another لثلاثة فأكثر.", "each other for two, one another for three-plus."),
      kp("التبادلية تحتاج جمعاً حقيقياً دائماً.", "Mutuality always needs a real plural."),
      kp("لا مفرد معهما أبداً أبداً.", "Never singular with either."),
    ],
    exercises: [
      mcq("u116e1", "أكمل لاثنين: They help ___ other.", "Complete for two: They help ___ other.", ["each", "one another's", "each other is", "every other"], 0, E2("اثنان ← each other.", "Two people take each other.")),
      mcq("u116e2", "أكمل لمجموعة: Students help ___ another.", "Complete group: Students help ___ another.", ["one", "each", "every", "boths"], 0, E2("مجموعة ← one another.", "Groups take one another.")),
      fill("u116e3", "أكمل بالحب التبادلي: We love ___ other.", "Complete mutual love: We love ___ other.", ["each"], E2("نحن الاثنان ← each other.", "We two take each other.")),
      fill("u116e4", "أكمل بتبادل الأختين: The sisters talk to ___ other.", "Complete sisters mutual: The sisters talk to ___ other.", ["each"], E2("أختان اثنتان ← each other.", "Two sisters take each other.")),
      mcq("u116e5", "اختر الصحيح لمجموعة طلاب:", "Choose correct for a student group:", ["help one another", "help each one other yesterday", "helps each others", "helping another each"], 0, E2("مجموعة ← help one another.", "Groups take help one another.")),
      drag("u116e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["They", "help", "each", "other."], E2("each other تركيب كامل.", "each other full form.")),
    ],
  }),
  U("u117", 117, "pronouns", {
    title_ar: "it الفاعل الوهمي", title_en: "Dummy It: Weather, Time and Distance",
    subtitle_ar: "تمطر والساعة خمسة", subtitle_en: "It rains, it is five",
    level: "B1", minutes: 9, animation_id: "dummy-it",
    tags: ["dummy it", "weather it", "time it", "formal subject"],
    explanation_ar: "it الوهمية تبدأ جمل الطقس والوقت والمسافة لأن الإنجليزية ترفض جملة بلا فاعل: تمطر، والساعة خمسة، ويبعد ميلين.\n\nوتأتي أيضاً قبل المصادر الطويلة تأخيراً للتركيز: من الصعب تعلم اسمه. راجع الأمثلة بالأسفل لاستعمالات الضمير الوهمي الثلاثة.",
    explanation_en: "Dummy it starts weather, time and distance sentences because English rejects subject-less clauses: It rains, It is five o'clock, It is two miles away.\n\nIt also precedes long infinitives for focus: It is hard to learn his name. See the examples below for the three dummy-it uses.",
    examples: [
      ex("It is raining today.", "تمطر اليوم.", "طقس بـ it وهمية.", "Weather with dummy it."),
      ex("It is five o'clock now.", "الساعة الخامسة الآن.", "وقت بـ it.", "Time with it."),
      ex("It is two miles from here.", "يبعد ميلين من هنا.", "مسافة بـ it.", "Distance with it."),
      ex("It is hard to learn his name.", "من الصعب تعلم اسمه.", "تأخير فاعل طويل.", "Delayed long subject."),
    ],
    key_points: [
      kp("للطقس والوقت والمسافة دائماً.", "For weather, time and distance always."),
      kp("قبل المصادر الطويلة للتأخير والتركيز.", "Before long infinitives for delay and focus."),
      kp("لا جملة إنجليزية بلا فاعل أبداً.", "English clauses never lack a subject."),
    ],
    exercises: [
      mcq("u117e1", "أكمل بالطقس: ___ is raining today.", "Complete weather: ___ is raining today.", ["It", "There raining is", "Rain is", "Weather"], 0, E2("طقس ← It is raining.", "Weather takes It is raining.")),
      mcq("u117e2", "أكمل بالوقت: ___ is five o'clock now.", "Complete time: ___ is five o'clock now.", ["It", "Time is", "Clock", "Hour is"], 0, E2("وقت ← It is five.", "Time takes It is five.")),
      fill("u117e3", "أكمل بالمسافة: It is two ___ from here.", "Complete distance: It is two ___ from here.", ["miles"], E2("مسافة ← miles.", "Distance takes miles.")),
      fill("u117e4", "أكمل بالتأخير: ___ is hard to learn his name.", "Complete delay: ___ is hard to learn his name.", ["It"], E2("فاعل وهمي مؤخر ← It is hard.", "Delayed dummy subject: It is hard.")),
      mcq("u117e5", "اختر الصحيح للطقس:", "Choose the correct weather form:", ["It is raining today", "Raining it is today", "Is raining it today", "Today raining it is"], 0, E2("It is raining صحيحة وحيدة.", "It is raining is the only correct form.")),
      drag("u117e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["It", "is", "raining", "today."], E2("it فاعل وهمي في المقدمة.", "Dummy it leads the sentence.")),
    ],
  }),
  U("u118", 118, "adjectives-adverbs", {
    title_ar: "مقارنة أكثر وأقل", title_en: "More and Less Than",
    subtitle_ar: "أكثر إثارة من وأقل سعراً", subtitle_en: "More interesting, less expensive than",
    level: "A2", minutes: 8, animation_id: "more-less-than",
    tags: ["more than", "less than", "long adjectives", "comparison"],
    explanation_ar: "الصفات الطويلة تُقارن بـ more قبلها ثم than: أكثر إثارة من، وأقل سعراً من للعكس.\n\nوالقصيرة المنتهية بمقطع واحد تأخذ -er كما تعلمنا سابقاً. راجع الأمثلة بالأسفل لمقارنات الصفات الطويلة.",
    explanation_en: "Long adjectives compare with more before them then than: more interesting than, and less expensive than for the reverse.\n\nShort one-syllable adjectives take -er as learned before. See the examples below for long-adjective comparisons.",
    examples: [
      ex("This book is more interesting than that one.", "هذا الكتاب أكثر إثارة من ذاك.", "more + طويلة + than.", "more + long adjective + than."),
      ex("It is less expensive than the other car.", "هي أقل سعراً من السيارة الأخرى.", "less للعكس بالمقارنة.", "less for reverse comparison."),
      ex("She is more careful than her brother.", "هي أكثر حذراً من أخيها.", "more careful تركيب ثابت.", "more careful is fixed."),
      ex("He is less patient than me.", "هو أقل صبراً مني.", "less patient للنقيض.", "less patient for the opposite."),
    ],
    key_points: [
      kp("الطويلة: more/less قبلها ثم than.", "Long adjectives: more/less before, than after."),
      kp("القصيرة: -er ثم than.", "Short ones: -er then than."),
      kp("less للعكس من more تماماً.", "less is the exact reverse of more."),
    ],
    exercises: [
      mcq("u118e1", "أكمل بالأكثر: This book is ___ interesting than that one.", "Complete more: This book is ___ interesting than that one.", ["more", "moreer", "most interesting is", "interestinger"], 0, E2("طويلة ← more interesting.", "Long adjectives take more interesting.")),
      mcq("u118e2", "أكمل بالأقل: It is ___ expensive than the other car.", "Complete less: It is ___ expensive than the other car.", ["less", "lesser expensive", "least expensive than", "lessest"], 0, E2("عكس السعر ← less expensive.", "Reverse price takes less expensive.")),
      fill("u118e3", "أكمل بالأكثر حذراً: She is more ___ than her brother.", "Complete more careful: She is more ___ than her brother.", ["careful"], E2("حذر ← more careful than.", "Careful takes more careful than.")),
      fill("u118e4", "أكمل بالأقل صبراً: He is less ___ than me.", "Complete less patient: He is less ___ than me.", ["patient"], E2("صبر ← less patient than.", "Patience takes less patient than.")),
      mcq("u118e5", "اختر مقارنة الطويلة الصحيحة:", "Choose the correct long comparison:", ["more interesting than", "interesting-er than", "more interestinger than", "interesting than more"], 0, E2("الوحيدة: more interesting than.", "Only: more interesting than.")),
      drag("u118e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["This", "book", "is", "more", "interesting."], E2("more قبل الصفة الطويلة.", "more before the long adjective.")),
    ],
  }),
  U("u119", 119, "adjectives-adverbs", {
    title_ar: "صفات شديدة ومعدلات", title_en: "Extreme Adjectives and Intensifiers",
    subtitle_ar: "متعب جداً ومنهك تماماً", subtitle_en: "Very tired, absolutely exhausted",
    level: "B1", minutes: 9, animation_id: "extreme-adjectives",
    tags: ["extreme adjectives", "very really", "absolutely", "intensifiers"],
    explanation_ar: "الصفات الشديدة مثل منهك وسعيد جداً لا تأخذ very بل absolutely أو really: منهك تماماً لا جداً منهك.\n\nوالصفات العادية تأخذ very وreally وso بحرية. راجع الأمثلة بالأسفل للشديدة والعادية معاً.",
    explanation_en: "Extreme adjectives like exhausted and delighted do not take very, but absolutely or really: absolutely exhausted, not very exhausted.\n\nOrdinary adjectives freely take very, really and so. See the examples below for extreme and ordinary together.",
    examples: [
      ex("I am absolutely exhausted.", "أنا منهك تماماً.", "شديدة ← absolutely.", "Extremes take absolutely."),
      ex("She is really happy today.", "هي سعيدة حقاً اليوم.", "عادية ← really happy.", "Ordinary takes really happy."),
      ex("This soup is absolutely delicious.", "هذه الشوربة لذيذة تماماً.", "delicious شديدة بـ absolutely.", "delicious extreme takes absolutely."),
      ex("He is very tired after work.", "هو متعب جداً بعد العمل.", "عادية ← very tired.", "Ordinary tired takes very tired."),
    ],
    key_points: [
      kp("الشديدة: absolutely/really فقط.", "Extremes: absolutely/really only."),
      kp("العادية: very/really/so بحرية.", "Ordinary: very/really/so freely."),
      kp("لا very مع الشديدة أبداً.", "Never very with extremes."),
    ],
    exercises: [
      mcq("u119e1", "أكمل بالشديدة: I am ___ exhausted.", "Complete extreme: I am ___ exhausted.", ["absolutely", "very exhausted", "so exhausted is", "absolutely tired exhausted"], 0, E2("شديدة ← absolutely exhausted.", "Extremes take absolutely exhausted.")),
      mcq("u119e2", "أكمل بالعادية: She is ___ happy today.", "Complete ordinary: She is ___ happy today.", ["really", "absolutely happy is", "real happy yesterday", "happily really"], 0, E2("عادية ← really happy.", "Ordinary takes really happy.")),
      fill("u119e3", "أكمل بالشديدة الذواقة: This soup is absolutely ___.", "Complete tasty extreme: This soup is absolutely ___.", ["delicious"], E2("لذيذة شديدة ← delicious.", "Delicious extreme takes delicious.")),
      fill("u119e4", "أكمل بالعادية المتعبة: He is very ___ after work.", "Complete ordinary tired: He is very ___ after work.", ["tired"], E2("عادية ← very tired.", "Ordinary takes very tired.")),
      mcq("u119e5", "اختر الصحيح للشديدة:", "Choose the correct extreme form:", ["absolutely exhausted", "very exhausted", "exhausted very is", "absolutely exhausteds"], 0, E2("الوحيدة: absolutely exhausted.", "Only: absolutely exhausted.")),
      drag("u119e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "am", "absolutely", "exhausted."], E2("absolutely قبل الشديدة مباشرة.", "absolutely right before extremes.")),
    ],
  }),
  U("u120", 120, "adjectives-adverbs", {
    title_ar: "تكوين الظروف بـ -ly", title_en: "Making Adverbs with -Ly",
    subtitle_ar: "بسرعة وبعناية وببطء", subtitle_en: "Quickly, carefully, slowly",
    level: "B1", minutes: 9, animation_id: "adverb-formation",
    tags: ["adverbs ly", "quickly carefully", "irregular adverbs"],
    explanation_ar: "أغلب الظروف تُكوَّن بإضافة -ly للصفة: سريع ← بسرعة، وحذر ← بعناية.\n\nوالشواذ تُحفظ: fast سريعاً بلا تغير، وhard بجدية، وlate متأخراً. راجع الأمثلة بالأسفل لقاعدة -ly وشواذها.",
    explanation_en: "Most adverbs are formed by adding -ly to the adjective: quick becomes quickly, careful becomes carefully.\n\nIrregulars must be memorised: fast (fast), hard (hard), late (late). See the examples below for the -ly rule and its irregulars.",
    examples: [
      ex("She answered quickly.", "أجابت بسرعة.", "quick + ly.", "quick + ly."),
      ex("He drove carefully.", "قاد بعناية.", "careful + ly.", "careful + ly."),
      ex("She runs fast every morning.", "تركض بسرعة كل صباح.", "fast شاذ بلا تغير.", "fast irregular, unchanged."),
      ex("He works hard.", "يعمل بجدية.", "hard شاذ بمعنى الجدية.", "hard irregular, meaning effort."),
    ],
    key_points: [
      kp("القاعدة: صفة + ly.", "Rule: adjective + ly."),
      kp("الشواذ: fast وhard وlate بلا تغير.", "Irregulars: fast, hard, late unchanged."),
      kp("الظرف يصف كيفية الفعل دائماً.", "Adverbs always describe how actions happen."),
    ],
    exercises: [
      mcq("u120e1", "أكمل بالظرف: She answered ___ .", "Complete adverb: She answered ___.", ["quickly", "quick", "quickness", "quickly is"], 0, E2("ظرف ← quickly بـ ly.", "Adverbs end in -ly: quickly.")),
      mcq("u120e2", "أكمل بعناية: He drove ___ .", "Complete carefully: He drove ___.", ["carefully", "careful", "carelessness", "careful drove"], 0, E2("careful + ly = carefully.", "careful + ly = carefully.")),
      fill("u120e3", "أكمل بالشاذ السريع: She runs ___ every morning.", "Complete irregular fast: She runs ___ every morning.", ["fast"], E2("fast شاذة بلا ly.", "fast is irregular, no -ly.")),
      fill("u120e4", "أكمل بالجدية الشاذة: He works ___ .", "Complete irregular hard: He works ___.", ["hard"], E2("hard للجدية بلا ly.", "Effort takes hard, no -ly.")),
      mcq("u120e5", "اختر الظرف الصحيح:", "Choose the correct adverb:", ["carefully", "careful ly is", "carefullys", "carefulness drive"], 0, E2("carfully الوحيدة الصحيحة.", "carefully is the only correct form.")),
      drag("u120e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["She", "answered", "quickly."], E2("ظرف بسرعة في نهاية الجملة.", "Adverb quickly ends the sentence.")),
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
