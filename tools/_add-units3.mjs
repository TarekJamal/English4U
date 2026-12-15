/* دفعة الوحدات الثانية: وحدة إضافية لكل قسم رئيسي (B1) بنفس قالب الوحدات الحالية */
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "data/units.json";
const data = JSON.parse(readFileSync(PATH, "utf8"));

const NEW_UNITS = [
  {
    id: "u20",
    order: 20,
    section: "present-perfect-past",
    title_ar: "المضارع التام المستمر",
    title_en: "Present Perfect Continuous",
    subtitle_ar: "منذ... وحتى الآن",
    subtitle_en: "Since... and still going",
    level: "B1",
    minutes: 10,
    animation_id: "perfect-continuous",
    tags: ["perfect continuous", "since", "for", "duration"],
    explanation_ar:
      "المضارع التام المستمر يصف فعلاً بدأ في الماضي وما زال مستمراً حتى الآن أو توقف للتو: She has been working since morning. التركيب: have/has + been + فعل-ing.\n\nنستخدم since لنقطة البداية (since morning, since 2020) وfor للمدة (for two hours).\n\nالفرق عن التام البسيط: التام البسيط يركز على اكتمال النتيجة (I have written three pages)، أما المستمر فيركز على المدة والاستمرارية (I have been writing all day).",
    explanation_en:
      "The present perfect continuous describes an action that started in the past and is still continuing now or has just stopped: She has been working since morning. The form is have/has + been + verb-ing.\n\nWe use since for the starting point (since morning, since 2020) and for for the duration (for two hours).\n\nThe difference from the simple perfect: the simple perfect focuses on the completed result (I have written three pages), while the continuous focuses on duration and continuation (I have been writing all day).",
    examples: [
      { en: "She has been working since morning.", ar: "هي تعمل منذ الصباح.", note_ar: "since + نقطة بداية.", note_en: "since + starting point." },
      { en: "I have been reading for two hours.", ar: "أقرأ منذ ساعتين.", note_ar: "for + مدة.", note_en: "for + duration." },
      { en: "It has been raining all day.", ar: "إنها تمطر طوال اليوم.", note_ar: "استمرار حتى الآن.", note_en: "Continuation up to now." },
      { en: "They have been playing since noon.", ar: "يلعبون منذ الظهر.", note_ar: "has/have been + ing.", note_en: "have been + verb-ing." },
      { en: "He has been waiting for an hour.", ar: "ينتظر منذ ساعة.", note_ar: "for + ساعة واحدة.", note_en: "for + one hour." },
    ],
    key_points: [
      { ar: "التركيب: have/has + been + فعل-ing.", en: "Form: have/has + been + verb-ing." },
      { ar: "since لنقطة البداية وfor للمدة.", en: "since for the start point, for for the duration." },
      { ar: "يركز على الاستمرار لا النتيجة.", en: "It focuses on continuation, not the result." },
      { ar: "يُستخدم مع أفعال مثل work, rain, wait, study.", en: "Used with verbs like work, rain, wait, study." },
    ],
    exercises: [
      { id: "u20e1", type: "mcq", prompt_ar: "أكمل: She ___ working since morning.", prompt_en: "Complete: She ___ working since morning.", options: ["has been", "have been", "is been", "was been"], answer: 0, explain_ar: "مع she نستخدم has been.", explain_en: "With she we use has been." },
      { id: "u20e2", type: "mcq", prompt_ar: "أكمل: I have been reading ___ two hours.", prompt_en: "Complete: I have been reading ___ two hours.", options: ["since", "for", "from", "at"], answer: 1, explain_ar: "مدة ساعتين ← for.", explain_en: "A duration of two hours takes for." },
      { id: "u20e3", type: "fill", prompt_ar: "أكمل: It has ___ raining all day.", prompt_en: "Complete: It has ___ raining all day.", answers: ["been"], explain_ar: "بعد has يأتي been ثم -ing.", explain_en: "After has comes been, then -ing." },
      { id: "u20e4", type: "fill", prompt_ar: "أكمل: They have been playing ___ noon.", prompt_en: "Complete: They have been playing ___ noon.", answers: ["since"], explain_ar: "نقطة بداية (الظهر) ← since.", explain_en: "A starting point (noon) takes since." },
      { id: "u20e5", type: "mcq", prompt_ar: "أكمل: He has been waiting ___ an hour.", prompt_en: "Complete: He has been waiting ___ an hour.", options: ["since", "for", "from", "until"], answer: 1, explain_ar: "ساعة واحدة مدة ← for.", explain_en: "One hour is a duration, so for." },
      { id: "u20e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["She", "has", "been", "working", "since", "morning."], explain_ar: "has been working تركيب كامل ثم since.", explain_en: "has been working is the full form, then since." },
    ],
  },
  {
    id: "u21",
    order: 21,
    section: "future",
    title_ar: "going to للمستقبل",
    title_en: "Going to for the Future",
    subtitle_ar: "خطط وقرارات سابقة",
    subtitle_en: "Plans and prior decisions",
    level: "A2",
    minutes: 9,
    animation_id: "going-to",
    tags: ["going to", "plans", "intentions", "predictions"],
    explanation_ar:
      "going to تصف خططاً وقرارات اتُّخذت قبل لحظة النطق، وتوقّعات مبنية على دليل حاضر: We are going to travel next summer. وLook at those clouds — it is going to rain.\n\nالتركيب: be + going to + فعل أصلي، وللنفي نضع not بعد be: I am not going to wait.\n\nالفرق عن will: will للقرارات اللحظية والوعود (Watch out, I will help you!)، أما going to فهو للخطط المدروسة مسبقاً.",
    explanation_en:
      "going to describes plans and decisions made before the moment of speaking, and predictions based on present evidence: We are going to travel next summer. And: Look at those clouds — it is going to rain.\n\nThe form is be + going to + base verb, and negatives put not after be: I am not going to wait.\n\nThe difference from will: will is for instant decisions and promises (Watch out, I will help you!), while going to is for plans decided earlier.",
    examples: [
      { en: "We are going to travel next summer.", ar: "سنسافر الصيف القادم (خطة).", note_ar: "خطة مدروسة مسبقاً.", note_en: "A plan decided earlier." },
      { en: "It is going to rain.", ar: "إنها ستمطر.", note_ar: "توقع مبني على دليل (سحاب).", note_en: "A prediction from evidence (clouds)." },
      { en: "I am not going to wait.", ar: "لن أنتظر.", note_ar: "النفي: am not going to.", note_en: "Negative: am not going to." },
      { en: "She is going to study medicine.", ar: "ستدرس الطب.", note_ar: "نية وقرار سابق.", note_en: "An intention decided earlier." },
      { en: "Are you going to come tomorrow?", ar: "هل ستأتي غداً؟", note_ar: "سؤال بـ are going to.", note_en: "A question with are going to." },
    ],
    key_points: [
      { ar: "التركيب: be + going to + فعل أصلي.", en: "Form: be + going to + base verb." },
      { ar: "للخطط السابقة والتوقعات بدليل حاضر.", en: "For earlier plans and evidence-based predictions." },
      { ar: "will للقرارات اللحظية والوعود.", en: "will is for instant decisions and promises." },
      { ar: "النفي: not بعد be (am not going to).", en: "Negatives put not after be (am not going to)." },
    ],
    exercises: [
      { id: "u21e1", type: "mcq", prompt_ar: "أكمل (خطة): We ___ travel next summer.", prompt_en: "Complete (a plan): We ___ travel next summer.", options: ["are going to", "goes to", "going to", "will going"], answer: 0, explain_ar: "خطة مدروسة ← are going to.", explain_en: "A decided plan takes are going to." },
      { id: "u21e2", type: "mcq", prompt_ar: "أكمل (توقع بدليل): Look at the clouds! It ___ rain.", prompt_en: "Complete (evidence-based prediction): Look at the clouds! It ___ rain.", options: ["will going to", "is going to", "goes to", "going"], answer: 1, explain_ar: "السحاب دليل حاضر ← is going to.", explain_en: "The clouds are present evidence, so is going to." },
      { id: "u21e3", type: "fill", prompt_ar: "أكمل النفي: I ___ not going to wait.", prompt_en: "Complete the negative: I ___ not going to wait.", answers: ["am"], explain_ar: "مع I نستخدم am not going to.", explain_en: "With I we use am not going to." },
      { id: "u21e4", type: "fill", prompt_ar: "أكمل: She is going to ___ medicine.", prompt_en: "Complete: She is going to ___ medicine.", answers: ["study"], explain_ar: "بعد going to يأتي الفعل الأصلي study.", explain_en: "After going to comes the base verb study." },
      { id: "u21e5", type: "mcq", prompt_ar: "اختر صيغة الخطة السابقة: I have decided — I ___ move next month.", prompt_en: "Choose the earlier-plan form: I have decided — I ___ move next month.", options: ["going to", "am going to", "goes to", "am go to"], answer: 1, explain_ar: "قرار مدروس ← am going to.", explain_en: "A decided plan takes am going to." },
      { id: "u21e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["We", "are", "going", "to", "travel."], explain_ar: "are going to ثم الفعل travel.", explain_en: "are going to, then the verb travel." },
    ],
  },
  {
    id: "u22",
    order: 22,
    section: "modals",
    title_ar: "have to ولا يجب",
    title_en: "Have to and Don't Have To",
    subtitle_ar: "إلزام خارجي أم لا؟",
    subtitle_en: "External obligation or not?",
    level: "A2",
    minutes: 9,
    animation_id: "have-to",
    tags: ["have to", "must", "dont have to", "mustnt"],
    explanation_ar:
      "have to تعني الاضطرار من مصدر خارجي (قانون، مدير، ظروف): I have to wear a uniform. وهي بديل must في الأزمنة الأخرى all tenses: الماضي had to، والمضارع has to مع المفرد.\n\nانتبه للفرق الحاسم: don't have to تعني «لا ضرورة» (اختياري)، بينما mustn't تعني «ممنوع»: You don't have to come early (تستطيع التأخر) ≠ You mustn't come late (ممنوع التأخر).",
    explanation_en:
      "have to means obligation from an external source (a law, a boss, circumstances): I have to wear a uniform. It replaces must in other tenses: past had to, present has to with singular subjects.\n\nWatch the key difference: don't have to means no necessity (optional), while mustn't means forbidden: You don't have to come early (you may be late) is not You mustn't come late (being late is forbidden).",
    examples: [
      { en: "I have to wear a uniform.", ar: "يجب أن أرتدي زياً رسمياً.", note_ar: "إلزام خارجي (قواعد العمل).", note_en: "External obligation (work rules)." },
      { en: "She has to finish today.", ar: "يجب أن تنهي اليوم.", note_ar: "has to مع المفرد.", note_en: "has to with a singular subject." },
      { en: "You don't have to come early.", ar: "لا يجب أن تأتي مبكراً (اختياري).", note_ar: "لا ضرورة، لا منع.", note_en: "No necessity, not a prohibition." },
      { en: "You mustn't smoke here.", ar: "ممنوع التدخين هنا.", note_ar: "mustn't = ممنوع.", note_en: "mustn't means forbidden." },
      { en: "We had to wait yesterday.", ar: "اضطررنا للانتظار أمس.", note_ar: "had to للماضي.", note_en: "had to for the past." },
    ],
    key_points: [
      { ar: "have to: إلزام خارجي، has to للمفرد، had to للماضي.", en: "have to: external obligation; has to singular, had to past." },
      { ar: "don't have to = لا ضرورة (اختياري).", en: "don't have to means not necessary (optional)." },
      { ar: "mustn't = ممنوع، عكس don't have to.", en: "mustn't means forbidden, unlike don't have to." },
      { ar: "السؤال بـ do: Do you have to work?", en: "Questions use do: Do you have to work?" },
    ],
    exercises: [
      { id: "u22e1", type: "mcq", prompt_ar: "أكمل: She ___ to wear a uniform.", prompt_en: "Complete: She ___ to wear a uniform.", options: ["has", "have", "is", "do"], answer: 0, explain_ar: "مع she نستخدم has to.", explain_en: "With she we use has to." },
      { id: "u22e2", type: "mcq", prompt_ar: "اختر المعنى الصحيح: You don't have to come early. تعني:", prompt_en: "Choose the correct meaning: You don't have to come early. means:", options: ["ممنوع أن تأتي مبكراً", "لا ضرورة أن تأتي مبكراً", "يجب أن تأتي مبكراً", "تستطيع المجيء متأخراً دائماً"], answer: 1, explain_ar: "don't have to تعني لا ضرورة.", explain_en: "don't have to means no necessity." },
      { id: "u22e3", type: "fill", prompt_ar: "أكمل بالماضي: We ___ to wait yesterday.", prompt_en: "Complete in the past: We ___ to wait yesterday.", answers: ["had"], explain_ar: "الماضي من have to هو had to.", explain_en: "The past of have to is had to." },
      { id: "u22e4", type: "fill", prompt_ar: "أكمل بالممنوع: You ___ smoke here.", prompt_en: "Complete with the prohibition: You ___ smoke here.", answers: ["mustn't"], explain_ar: "المنع التام ← mustn't.", explain_en: "A total prohibition takes mustn't." },
      { id: "u22e5", type: "mcq", prompt_ar: "أكمل: ___ you have to work on Fridays?", prompt_en: "Complete: ___ you have to work on Fridays?", options: ["Do", "Does", "Are", "Is"], answer: 0, explain_ar: "السؤال بـ have to يبدأ بـ Do.", explain_en: "Have-to questions start with Do." },
      { id: "u22e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["You", "don't", "have", "to", "come", "early."], explain_ar: "لا ضرورة: don't have to + فعل.", explain_en: "No necessity: don't have to + verb." },
    ],
  },
  {
    id: "u23",
    order: 23,
    section: "passive",
    title_ar: "المبني للمجهول: الأزمنة والفاعل",
    title_en: "Passive: Tenses and Agent",
    subtitle_ar: "was وwill وby",
    subtitle_en: "was, will and by",
    level: "B1",
    minutes: 10,
    animation_id: "passive-tenses",
    tags: ["passive", "agent", "by phrase", "tenses"],
    explanation_ar:
      "المبني للمجهول = be + التصريف الثالث (V3)، ويتغير be بحسب الزمن: is spoken (مضارع)، was written (ماضٍ)، will be sent (مستقبل).\n\nالفاعل الحقيقي يأتي اختيارياً في جملة بـ by: The letter was written by Sara. ونحذفه إذا كان مجهولاً أو غير مهم أو معلوماً من السياق: The road was closed.\n\nنقلب المبني للمعلوم إلى مجهول بنقل المفعول إلى المقدمة: Sara wrote the letter ← The letter was written by Sara.",
    explanation_en:
      "The passive is be + past participle (V3), and be changes with the tense: is spoken (present), was written (past), will be sent (future).\n\nThe real doer optionally appears in a by-phrase: The letter was written by Sara. We drop it when it is unknown, unimportant, or clear from context: The road was closed.\n\nTo passivize, front the object: Sara wrote the letter becomes The letter was written by Sara.",
    examples: [
      { en: "English is spoken here.", ar: "تُتحدث الإنجليزية هنا.", note_ar: "مضارع مجهول بلا فاعل.", note_en: "Present passive with no agent." },
      { en: "The letter was written by Sara.", ar: "كُتبت الرسالة بواسطة سارة.", note_ar: "ماضٍ مجهول مع فاعل بـ by.", note_en: "Past passive with a by-agent." },
      { en: "The report will be sent tomorrow.", ar: "سيُرسل التقرير غداً.", note_ar: "مستقبل: will be + V3.", note_en: "Future: will be + V3." },
      { en: "Cars are made in Japan.", ar: "تُصنع السيارات في اليابان.", note_ar: "مضارع مجهول للصناعة.", note_en: "Present passive for manufacturing." },
      { en: "The road was closed yesterday.", ar: "أُغلق الطريق أمس.", note_ar: "فاعل محذوف لعدم أهميته.", note_en: "Agent dropped as unimportant." },
    ],
    key_points: [
      { ar: "المجهول = be + V3 بزمن الفعل الأصلي.", en: "Passive = be + past participle in the original tense." },
      { ar: "الفاعل بـ by اختياري ويُحذف غالباً.", en: "The by-agent is optional and usually dropped." },
      { ar: "المفعول يتصدر الجملة في المجهول.", en: "The object fronts the sentence in the passive." },
      { ar: "will be sent للمستقبل، was written للماضي.", en: "will be sent for future, was written for past." },
    ],
    exercises: [
      { id: "u23e1", type: "mcq", prompt_ar: "أكمل: English ___ spoken here.", prompt_en: "Complete: English ___ spoken here.", options: ["is", "was", "does", "be"], answer: 0, explain_ar: "مضارع مجهول ← is + V3.", explain_en: "Present passive takes is + V3." },
      { id: "u23e2", type: "mcq", prompt_ar: "أكمل بالمستقبل: The report ___ be sent tomorrow.", prompt_en: "Complete in the future: The report ___ be sent tomorrow.", options: ["will", "does", "is", "was"], answer: 0, explain_ar: "will be + V3 للمستقبل المجهول.", explain_en: "will be + V3 for the future passive." },
      { id: "u23e3", type: "fill", prompt_ar: "أكمل: The letter ___ written by Sara.", prompt_en: "Complete: The letter ___ written by Sara.", answers: ["was"], explain_ar: "ماضٍ مجهول ← was + written.", explain_en: "Past passive takes was + written." },
      { id: "u23e4", type: "fill", prompt_ar: "أكمل بالفاعل: The bridge was built ___ Romans.", prompt_en: "Complete with the agent: The bridge was built ___ Romans.", answers: ["by"], explain_ar: "الفاعل في المجهول يأتي بـ by.", explain_en: "The agent in the passive takes by." },
      { id: "u23e5", type: "mcq", prompt_ar: "حوّل للمعلوم: Cars are made in Japan. الفاعل الأصلي:", prompt_en: "Back to active: Cars are made in Japan. The original doer is:", options: ["Japan", "Cars makers (محذوف)", "In Japan", "is made"], answer: 1, explain_ar: "الفاعل محذوف لأنه غير مهم هنا.", explain_en: "The doer is dropped as unimportant here." },
      { id: "u23e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة مجهولة صحيحة.", prompt_en: "Put the words in order to make a correct passive sentence.", tokens: ["The", "letter", "was", "written", "by", "Sara."], explain_ar: "المفعول أولاً ثم was written ثم by Sara.", explain_en: "Object first, then was written, then by Sara." },
    ],
  },
  {
    id: "u24",
    order: 24,
    section: "adjectives-adverbs",
    title_ar: "صيغة التفضيل العليا",
    title_en: "Superlatives",
    subtitle_ar: "الأكبر والأطول والأسرع",
    subtitle_en: "The biggest, tallest and fastest",
    level: "A2",
    minutes: 9,
    animation_id: "superlatives",
    tags: ["superlative", "the most", "comparatives", "adjectives"],
    explanation_ar:
      "صيغة التفضيل العليا تقارن الشيء بكل مجموعته: This is the tallest building in the city. للصفات القصيرة نضيف -est مع the: tall ← the tallest، big ← the biggest (نضاعف الحرف الأخير).\n\nوللصفات الطويلة نستخدم the most: the most famous, the most interesting. وشواذ تُحفظ: good ← the best، bad ← the worst، far ← the farthest/furthest.\n\nانتبه: المقارنة باثنين بـ -er/as...as، أما التفضيل العليا فلواحد بين كثيرين مع in/of: the tallest building in the city.",
    explanation_en:
      "The superlative compares one thing against its whole set: This is the tallest building in the city. Short adjectives take -est with the: tall becomes the tallest, big becomes the biggest (double the last letter).\n\nLong adjectives take the most: the most famous, the most interesting. Irregulars to learn: good becomes the best, bad becomes the worst, far becomes the farthest/furthest.\n\nNote: comparisons of two use -er/as...as, while superlatives pick one out of many, usually with in/of: the tallest building in the city.",
    examples: [
      { en: "This is the tallest building in the city.", ar: "هذا أطول مبنى في المدينة.", note_ar: "the tallest + in.", note_en: "the tallest + in." },
      { en: "She is the youngest student in the class.", ar: "هي أصغر طالبة في الفصل.", note_ar: "-est للصفات القصيرة.", note_en: "-est for short adjectives." },
      { en: "This is the most famous museum.", ar: "هذا أشهر متحف.", note_ar: "the most للصفات الطويلة.", note_en: "the most for long adjectives." },
      { en: "He is the best player in the team.", ar: "هو أفضل لاعب في الفريق.", note_ar: "good ← the best (شاذ).", note_en: "good becomes the best (irregular)." },
      { en: "Winter is the coldest season.", ar: "الشتاء هو أبرد فصل.", note_ar: "الأفضل... الأبرد: صفة واحدة بين مجموعة.", note_en: "Superlatives pick one out of a set." },
    ],
    key_points: [
      { ar: "القصيرة: the + صفة + est (the tallest).", en: "Short: the + adjective + est (the tallest)." },
      { ar: "الطويلة: the most + صفة (the most famous).", en: "Long: the most + adjective (the most famous)." },
      { ar: "الشواذ: good←best وbad←worst.", en: "Irregulars: good to best, bad to worst." },
      { ar: "يُتبع غالباً بـ in/of لتحديد المجموعة.", en: "Usually followed by in/of to set the group." },
    ],
    exercises: [
      { id: "u24e1", type: "mcq", prompt_ar: "أكمل: This is ___ building in the city.", prompt_en: "Complete: This is ___ building in the city.", options: ["the tallest", "taller", "tallest", "most tall"], answer: 0, explain_ar: "التفضيل العليا تحتاج the: the tallest.", explain_en: "Superlatives need the: the tallest." },
      { id: "u24e2", type: "mcq", prompt_ar: "أكمل: She is ___ student in the class.", prompt_en: "Complete: She is ___ student in the class.", options: ["youngest", "younger", "young", "more young"], answer: 0, explain_ar: "واحدة بين المجموعة ← youngest.", explain_en: "One out of the group takes youngest." },
      { id: "u24e3", type: "fill", prompt_ar: "أكمل: This is the ___ famous museum.", prompt_en: "Complete: This is the ___ famous museum.", answers: ["most"], explain_ar: "صفة طويلة ← the most famous.", explain_en: "A long adjective takes the most famous." },
      { id: "u24e4", type: "fill", prompt_ar: "أكمل بالشاذ: He is the ___ player in the team.", prompt_en: "Complete with the irregular: He is the ___ player in the team.", answers: ["best"], explain_ar: "good في التفضيل ← the best.", explain_en: "good in the superlative is the best." },
      { id: "u24e5", type: "mcq", prompt_ar: "أكمل: Mount Everest is ___ mountain in the world.", prompt_en: "Complete: Mount Everest is ___ mountain in the world.", options: ["the highest", "higher", "highest", "most high"], answer: 0, explain_ar: "الأعلى بين الكل ← the highest.", explain_en: "The highest of all takes the highest." },
      { id: "u24e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["This", "is", "the", "tallest", "building."], explain_ar: "the tallest قبل الاسم مباشرة.", explain_en: "the tallest comes right before the noun." },
    ],
  },
  {
    id: "u25",
    order: 25,
    section: "articles-nouns",
    title_ar: "الأدوات مع الأسماء العامة",
    title_en: "Articles with General Nouns",
    subtitle_ar: "متى نحذف a وthe؟",
    subtitle_en: "When do we drop a and the?",
    level: "B1",
    minutes: 9,
    animation_id: "zero-article",
    tags: ["articles", "zero article", "uncountable", "generalisations"],
    explanation_ar:
      "أحياناً لا نضع أي أداة (zero article):\n\n١) الأسماء غير القابلة للعد بمعنى عام: I like music. وWater is important. (بلا a)\n\n٢) المفاهيم العامة والرياضات واللغات: She plays football. وI speak English.\n\n٣) الوجبات والانتقالات الشائعة: have breakfast, go to school/work. لكن بـ the لشيء محدد معروف: the music was loud (موسيقى معينة سمعناها).",
    explanation_en:
      "Sometimes we use no article at all (zero article):\n\n1) Uncountable nouns in a general sense: I like music. and Water is important. (no a)\n\n2) General concepts, sports and languages: She plays football. and I speak English.\n\n3) Regular meals and transport routines: have breakfast, go to school/work. But use the for a specific known thing: the music was loud (a specific music we heard).",
    examples: [
      { en: "I like music.", ar: "أحب الموسيقى (عموماً).", note_ar: "غير قابل للعد بمعنى عام: بلا أداة.", note_en: "Uncountable in general: no article." },
      { en: "She plays football.", ar: "هي تلعب كرة القدم.", note_ar: "الرياضات بلا the.", note_en: "Sports take no the." },
      { en: "I speak English.", ar: "أتحدث الإنجليزية.", note_ar: "اللغات بلا أداة.", note_en: "Languages take no article." },
      { en: "Water is important.", ar: "الماء مهم.", note_ar: "حقيقة عامة بلا أداة.", note_en: "A general fact with no article." },
      { en: "The music was loud.", ar: "كانت الموسيقى صاخبة (تلك الليلة).", note_ar: "the لشيء محدد معروف.", note_en: "the for a specific known thing." },
    ],
    key_points: [
      { ar: "غير القابل للعد العام: بلا a (music, water).", en: "General uncountables take no a (music, water)." },
      { ar: "الرياضات واللغات بلا the.", en: "Sports and languages take no the." },
      { ar: "الوجبات والروتين: have breakfast بلا أداة.", en: "Meals and routines: have breakfast, no article." },
      { ar: "the لشيء محدد مشترك بين المتحدثين.", en: "the for a specific thing both speakers know." },
    ],
    exercises: [
      { id: "u25e1", type: "mcq", prompt_ar: "أكمل: I like ___ music.", prompt_en: "Complete: I like ___ music.", options: ["(لا شيء)", "a", "the", "an"], answer: 0, explain_ar: "الموسيقى عموماً بلا أداة.", explain_en: "Music in general takes no article." },
      { id: "u25e2", type: "mcq", prompt_ar: "أكمل: She plays ___ football on Fridays.", prompt_en: "Complete: She plays ___ football on Fridays.", options: ["a", "the", "(لا شيء)", "an"], answer: 2, explain_ar: "الرياضات بلا the.", explain_en: "Sports take no the." },
      { id: "u25e3", type: "mcq", prompt_ar: "اختر الصحيح: I speak ___ English.", prompt_en: "Choose the correct one: I speak ___ English.", options: ["English (بلا أداة)", "the English", "an English", "a English"], answer: 0, explain_ar: "اللغات بلا أداة: speak English.", explain_en: "Languages take no article: speak English." },
      { id: "u25e4", type: "fill", prompt_ar: "أكمل: ___ music was loud last night.", prompt_en: "Complete: ___ music was loud last night.", answers: ["The"], explain_ar: "موسيقى محددة سمعناها ← The.", explain_en: "A specific music we heard takes The." },
      { id: "u25e5", type: "mcq", prompt_ar: "أكمل: We have ___ breakfast at seven.", prompt_en: "Complete: We have ___ breakfast at seven.", options: ["a", "the", "(لا شيء)", "an"], answer: 2, explain_ar: "الوجبات الروتينية بلا أداة.", explain_en: "Regular meals take no article." },
      { id: "u25e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["I", "like", "music."], explain_ar: "الموسيقى عموماً بلا أداة: I like music.", explain_en: "Music in general takes no article: I like music." },
    ],
  },
  {
    id: "u26",
    order: 26,
    section: "reported-speech",
    title_ar: "أسئلة منقولة",
    title_en: "Reported Questions",
    subtitle_ar: "السؤال يصبح جملة",
    subtitle_en: "The question becomes a statement",
    level: "B1",
    minutes: 10,
    animation_id: "reported-questions",
    tags: ["reported questions", "asked", "word order", "if whether"],
    explanation_ar:
      "السؤال المنقول يفقد علامة الاستفهام وترتيب السؤال: يصبح ترتيباً خبرياً (فاعل ثم فعل) بعد asked.\n\nمع أسئلة Wh تبقى كلمة السؤال: She asked where I lived. (وليس where did I live).\n\nومع أسئلة Yes/No نستخدم if أو whether: He asked if I was ready. والأزمنة تتراجع خطوة كالمعتاد: do ← did، وis ← was.",
    explanation_en:
      "A reported question loses its question mark and question word order: it becomes statement order (subject then verb) after asked.\n\nWith Wh questions the question word stays: She asked where I lived. (not where did I live).\n\nWith Yes/No questions we use if or whether: He asked if I was ready. And tenses step back as usual: do becomes did, is becomes was.",
    examples: [
      { en: "She asked where I lived.", ar: "سألت أين أعيش.", note_ar: "Wh تبقى والترتيب خبري.", note_en: "The Wh word stays; order becomes statement order." },
      { en: "He asked if I was ready.", ar: "سأل إن كنت جاهزاً.", note_ar: "سؤال نعم/لا ← if.", note_en: "A yes/no question takes if." },
      { en: "They asked why I was late.", ar: "سألوا لماذا تأخرت.", note_ar: "why + فاعل + فعل ماضٍ.", note_en: "why + subject + past verb." },
      { en: "Anna asked whether I liked coffee.", ar: "سألت آنا إن كنت أحب القهوة.", note_ar: "whether بديلة عن if.", note_en: "whether replaces if here." },
      { en: "Mark asked what time it was.", ar: "سأل مارك كم الساعة.", note_ar: "تراجع الزمن: is ← was.", note_en: "Tense shift: is becomes was." },
    ],
    key_points: [
      { ar: "بعد asked ترتيب خبري لا سؤالي.", en: "After asked comes statement order, not question order." },
      { ar: "أسئلة Yes/No تستخدم if/whether.", en: "Yes/No questions use if/whether." },
      { ar: "do←did وis←was عند النقل.", en: "do becomes did and is becomes was when reported." },
      { ar: "لا علامة استفهام في السؤال المنقول.", en: "No question mark in a reported question." },
    ],
    exercises: [
      { id: "u26e1", type: "mcq", prompt_ar: "أكمل: She asked where I ___.", prompt_en: "Complete: She asked where I ___.", options: ["live", "lived", "lives", "am live"], answer: 1, explain_ar: "ترتيب خبري وزمن متراجع: lived.", explain_en: "Statement order with a stepped-back tense: lived." },
      { id: "u26e2", type: "mcq", prompt_ar: "أكمل: He asked ___ I was ready.", prompt_en: "Complete: He asked ___ I was ready.", options: ["if", "whether if", "that", "do"], answer: 0, explain_ar: "سؤال Yes/No منقول ← if.", explain_en: "A reported yes/no question takes if." },
      { id: "u26e3", type: "fill", prompt_ar: "أكمل: They asked why I ___ late.", prompt_en: "Complete: They asked why I ___ late.", answers: ["was"], explain_ar: "is تتراجع إلى was مع why.", explain_en: "is steps back to was after why." },
      { id: "u26e4", type: "fill", prompt_ar: "أكمل: Anna asked ___ I liked coffee.", prompt_en: "Complete: Anna asked ___ I liked coffee.", answers: ["whether"], explain_ar: "whether بديلة صحيحة عن if.", explain_en: "whether is a correct alternative to if." },
      { id: "u26e5", type: "mcq", prompt_ar: "اختر الصيغة المنقولة الصحيحة: Where do you live? ← She asked where ___.", prompt_en: "Choose the correct reported form: Where do you live? becomes She asked where ___.", options: ["do I live", "did I live", "I lived", "I live now"], answer: 2, explain_ar: "ترتيب خبري وزمن ماضٍ: I lived.", explain_en: "Statement order, past tense: I lived." },
      { id: "u26e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين سؤال منقول صحيح.", prompt_en: "Put the words in order to make a correct reported question.", tokens: ["She", "asked", "where", "I", "lived."], explain_ar: "asked ثم where ثم فاعل ثم فعل ماضٍ.", explain_en: "asked, then where, then subject, then past verb." },
    ],
  },
];

const existing = new Map(data.units.map((u) => [u.id, u]));
for (const unit of NEW_UNITS) {
  if (existing.has(unit.id)) console.log(`${unit.id} موجودة — تخطي`);
  else { data.units.push(unit); console.log(`${unit.id} أُضيفت`); }
}
data.units.sort((a, b) => a.order - b.order);
writeFileSync(PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("units total:", data.units.length);
