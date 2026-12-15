/* دفعة الوحدات السابعة (أ): u69-u81 */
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

const NEW_UNITS = [
  U("u69", 69, "present-perfect-past", {
    title_ar: "التام البسيط للمدد الثابتة", title_en: "Perfect Simple for States",
    subtitle_ar: "أعيش هنا منذ 2020", subtitle_en: "Have lived here since 2020",
    level: "B1", minutes: 9, animation_id: "perfect-states",
    tags: ["have lived", "stative verbs", "since for", "duration"],
    explanation_ar: "مع الأفعال الثابتة التي لا تُستعمل في المستمر (يعيش، يعرف، يعمل، يملك) نستخدم المضارع التام البسيط للمدد الطويلة المستمرة حتى الآن.\n\nراجع الأمثلة بالأسفل لأفعال الحال مع since وfor.",
    explanation_en: "With stative verbs that do not take the continuous form (live, know, work, own) we use the present perfect simple for long durations continuing to now.\n\nSee the examples below for state verbs with since and for.",
    examples: [
      ex("I have lived here since 2020.", "أعيش هنا منذ 2020.", "يعيش ← تام بسيط للمدة.", "live takes perfect simple for duration."),
      ex("She has known him for years.", "تعرفه منذ سنوات.", "يعرف ← تام بسيط.", "know takes perfect simple."),
      ex("We have worked here for a long time.", "نعمل هنا منذ وقت طويل.", "مدة طويلة بتام بسيط.", "Long duration in perfect simple."),
      ex("He has owned this car since 2019.", "يملك هذه السيارة منذ 2019.", "يملك ← تام بسيط.", "own takes perfect simple."),
    ],
    key_points: [
      kp("أفعال الحال تأخذ التام البسيط للمدد.", "Stative verbs take perfect simple for durations."),
      kp("live وknow وwork وown أمثلة ثابتة.", "live, know, work and own are stative examples."),
      kp("since للنقطة وfor للمدة كالمعتاد.", "since for points, for for durations as usual."),
    ],
    exercises: [
      mcq("u69e1", "أكمل: I have ___ here since 2020.", "Complete: I have ___ here since 2020.", ["lived", "been living here", "live", "lives"], 0, "يعيش حال ثابتة ← lived بسيط.", "live is stative, so lived."),
      mcq("u69e2", "أكمل: She has ___ him for years.", "Complete: She has ___ him for years.", ["known", "knowing", "knows", "know"], 0, "يعرف ← known في التام.", "know takes known in the perfect."),
      fill("u69e3", "أكمل: We have worked here ___ a long time.", "Complete: We have worked here ___ a long time.", ["for"], "مدة طويلة ← for.", "Long duration takes for."),
      fill("u69e4", "أكمل: He has owned this car ___ 2019.", "Complete: He has owned this car ___ 2019.", ["since"], "نقطة بداية ← since.", "A start point takes since."),
      mcq("u69e5", "اختر الصحيح لحال ثابتة:", "Choose the correct for a state:", ["I have lived here since 2020", "I have been living here since 2020 yesterday", "I live here since 2020 have", "I have live here since"], 0, "تام بسيط للحال المستمرة.", "Perfect simple for continuing states."),
      drag("u69e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "have", "lived", "here", "since", "2020."], "have lived here since تركيب كامل.", "have lived here since is the full form."),
    ],
  }),
  U("u70", 70, "present-perfect-past", {
    title_ar: "أسئلة التام وأجوبة مختصرة", title_en: "Perfect Questions and Short Answers",
    subtitle_ar: "هل أنهيت؟ نعم فعلت", subtitle_en: "Have you finished? Yes, I have",
    level: "A2", minutes: 8, animation_id: "perfect-qa",
    tags: ["have you", "short answers", "yes i have"],
    explanation_ar: "أسئلة المضارع التام تبدأ بـ have/has ثم الفاعل، وأجوبتها المختصرة تعيد have/has فقط بلا الفعل الرئيسي.\n\nراجع الأمثلة بالأسفل لصيغتي السؤال والجواب القصير.",
    explanation_en: "Present perfect questions start with have/has then the subject, and their short answers repeat only have/has without the main verb.\n\nSee the examples below for both the question and short answer forms.",
    examples: [
      ex("Have you finished yet?", "هل أنهيت بعد؟", "سؤال بـ have في المقدمة.", "A question with have first."),
      ex("Yes, I have finished.", "نعم، أنهيت.", "جواب مختصر بـ have.", "A short answer with have."),
      ex("Has she arrived?", "هل وصلت؟", "has مع she.", "has with she."),
      ex("No, she hasn't arrived yet.", "لا، لم تصل بعد.", "نفي مختصر hasn't.", "A negative short form hasn't."),
    ],
    key_points: [
      kp("السؤال: have/has قبل الفاعل.", "Questions: have/has before the subject."),
      kp("الجواب المختصر يعيد المساعد فقط.", "Short answers repeat only the auxiliary."),
      kp("النفي المختصر hasn't/haven't.", "Negative shorts: hasn't/haven't."),
    ],
    exercises: [
      mcq("u70e1", "أكمل السؤال: ___ you finished yet?", "Complete the question: ___ you finished yet?", ["Have", "Has", "Do", "Did"], 0, "مع you ← Have.", "With you: Have."),
      mcq("u70e2", "أكمل الجواب المختصر: Yes, I ___.", "Complete the short answer: Yes, I ___.", ["have", "finished", "has", "do"], 0, "المختصر يعيد have فقط.", "Short answers repeat have only."),
      fill("u70e3", "أكمل: Has she ___? — No, she hasn't.", "Complete: Has she ___? — No, she hasn't.", ["arrived"], "بعد has يأتي التصريف الثالث arrived.", "The participle follows has: arrived."),
      fill("u70e4", "أكمل بالنفي المختصر: No, I ___.", "Complete the negative short: No, I ___.", ["haven't"], "النفي المختصر مع I ← haven't.", "Negative short with I: haven't."),
      mcq("u70e5", "اختر الصحيح لshe:", "Choose the correct for she:", ["Has she arrived?", "Have she arrived?", "She has arrived?", "Arrived has she?"], 0, "مع she ← Has she.", "With she: Has she."),
      drag("u70e6", "رتّب الكلمات لتكوين سؤال صحيح.", "Put the words in order to make a correct question.", ["Have", "you", "finished", "yet?"], "have في المقدمة ثم الفاعل.", "have first, then the subject."),
    ],
  }),
  U("u71", 71, "present-perfect-past", {
    title_ar: "been مقابل gone", title_en: "Been Versus Gone",
    subtitle_ar: "عاد أم ما زال ذاهباً؟", subtitle_en: "Returned or still away?",
    level: "B1", minutes: 9, animation_id: "been-gone",
    tags: ["been to", "gone to", "visiting", "still away"],
    explanation_ar: "been تعني ذهب وعاد (أو ذهب من قبل ورجع)، بينما gone تعني ذهب وما زال هناك حتى الآن ولم يعد.\n\nالفرق الوحيد هو العودة من عدمها. راجع الأمثلة بالأسفل للتمييز بين الذهاب العائد والذهاب المكوث.",
    explanation_en: "been means went and came back (or was there before and returned), while gone means went and is still there now and has not returned.\n\nThe only difference is returning or not. See the examples below to tell a returned visit from a still-away one.",
    examples: [
      ex("He has been to Cairo twice.", "ذهب إلى القاهرة مرتين (وعاد).", "been عودة أو تكرار.", "been for returns or repeats."),
      ex("She has gone to Cairo.", "ذهبت إلى القاهرة (وما زالت هناك).", "gone مكوث حتى الآن.", "gone for still being there."),
      ex("Have you ever been to London?", "هل ذهبت إلى لندن من قبل؟", "خبرة عائدة بـ been.", "Experience with been."),
      ex("He is not here; he has gone home.", "ليس هنا؛ ذهب إلى البيت.", "gone لعدم الحضور الآن.", "gone for current absence."),
    ],
    key_points: [
      kp("been عاد أو زار من قبل.", "been returned or visited before."),
      kp("gone ذهب وما زال هناك.", "gone went and is still there."),
      kp("الفرق الوحيد: العودة من عدمها.", "The only difference: returning or not."),
    ],
    exercises: [
      mcq("u71e1", "أكمل (زار وعاد): He has ___ to Cairo twice.", "Complete (visited and returned): He has ___ to Cairo twice.", ["been", "gone", "went", "goes"], 0, "زيارة عائدة ← been.", "A returned visit takes been."),
      mcq("u71e2", "أكمل (ما زال هناك): She has ___ home.", "Complete (still there): She has ___ home.", ["gone", "been", "went", "go"], 0, "مكوث حتى الآن ← gone.", "Still there takes gone."),
      fill("u71e3", "أكمل بالخبرة: Have you ever ___ to London?", "Complete experience: Have you ever ___ to London?", ["been"], "خبرة عائدة ← been.", "Returned experience takes been."),
      fill("u71e4", "أكمل بالغياب الحالي: He has ___ home early.", "Complete current absence: He has ___ home early.", ["gone"], "غياب حالي ← gone.", "Current absence takes gone."),
      mcq("u71e5", "اختر العائد الصحيح:", "Choose the correct returned form:", ["He has been to Cairo and back", "He has gone to Cairo and back", "He has been gone to Cairo", "He has gone been to Cairo"], 0, "been للعائد من الرحلة.", "been for one who returned."),
      drag("u71e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "has", "been", "to", "Cairo."], "been to للزيارة العائدة.", "been to for the returned visit."),
    ],
  }),
  U("u72", 72, "present-perfect-past", {
    title_ar: "أفضل ما رأيت من قبل", title_en: "The Best I Have Ever Seen",
    subtitle_ar: "تفضيل مع ever", subtitle_en: "Superlatives with ever",
    level: "B1", minutes: 9, animation_id: "ever-superlative",
    tags: ["superlative ever", "the best ever", "experiences"],
    explanation_ar: "صيغة التفضيل العليا مع ever وperfect تصف الذروة الشخصية في الخبرة كلها: هذا أفضل فيلم رأيته من قبل.\n\nتركيبها: the + تفضيل + اسم + ever + perfect. راجع الأمثلة بالأسفل للذروة الشخصية.",
    explanation_en: "A superlative with ever and the perfect describes your personal peak experience: This is the best film I have ever seen.\n\nIts pattern is the + superlative + noun + ever + perfect. See the examples below for personal peaks.",
    examples: [
      ex("This is the best film I have ever seen.", "هذا أفضل فيلم رأيته من قبل.", "the best + ever + perfect.", "the best + ever + perfect."),
      ex("She is the happiest person I have ever met.", "هي أسعد شخص قابلته من قبل.", "الأToy... أسعد شخص في الخبرة.", "The happiest person ever met."),
      ex("It was the hardest exam I have ever taken.", "كان أصعب امتحان خضته من قبل.", "ذروة شخصية بالإنجليزية.", "A personal peak exam."),
      ex("That was the first time I had flown.", "تلك كانت أول مرة أطير فيها.", "الأولى مع ماضٍ تام.", "The first time with past perfect."),
    ],
    key_points: [
      kp("تركيب: the + تفضيل + ever + perfect.", "Pattern: the + superlative + ever + perfect."),
      kp("للذروة الشخصية في الخبرة كلها.", "For personal peak experiences."),
      kp("الترجمة: الأفضل الذي رأيته من قبل.", "Best I have ever... pattern."),
    ],
    exercises: [
      mcq("u72e1", "أكمل بالذروة: This is the ___ film I have ever seen.", "Complete the peak: This is the ___ film I have ever seen.", ["best", "better", "goodest", "more good"], 0, "ذروة ← the best.", "Peaks take the best."),
      fill("u72e2", "أكمل: She is the happiest person I have ___ met.", "Complete: She is the happiest person I have ___ met.", ["ever"], "خبرة كلها ← ever.", "All experience takes ever."),
      mcq("u72e3", "أكمل بالأصعب: It was the ___ exam I have ever taken.", "Complete with hardest: It was the ___ exam I have ever taken.", ["hardest", "harder", "hard", "more hard"], 0, "ذروة صعوبة ← the hardest.", "Peak difficulty takes the hardest."),
      fill("u72e4", "أكمل بالأولى: That was the ___ time I had flown.", "Complete the first: That was the ___ time I had flown.", ["first"], "أول مرة ← the first time.", "First time takes the first."),
      mcq("u72e5", "اختر تركيب الذروة الكامل:", "Choose the full peak pattern:", ["The best film I have ever seen", "The best film I ever have seen yesterday", "Best film ever I see", "The film best I have ever seen"], 0, "التركيب الكامل: the best film I have ever seen.", "The full pattern: the best film I have ever seen."),
      drag("u72e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["This", "is", "the", "best", "film", "ever."], "the best قبل الاسم مباشرة.", "the best right before the noun."),
    ],
  }),
  U("u73", 73, "present-perfect-past", {
    title_ar: "تام بسيط أم مستمر؟", title_en: "Perfect Simple or Continuous?",
    subtitle_ar: "النتيجة أم المدة؟", subtitle_en: "Result or duration?",
    level: "B1", minutes: 10, animation_id: "perfect-contrast",
    tags: ["perfect contrast", "result duration", "review"],
    explanation_ar: "المقارنة الحاسمة: التام البسيط يركز على النتيجة والعدد المنجز، والمستمر يركز على المدة والاستمرارية.\n\nاسأل نفسك: أعددت أم مددت؟ العدد والنتيجة بسيط، والمدة والاستمرار مستمر. راجع الأمثلة بالأسفل للفرق العملي.",
    explanation_en: "The decisive contrast: the perfect simple focuses on the result and completed amount, while the continuous focuses on duration and continuation.\n\nAsk yourself: counted or clocked? Amounts and results take simple; durations and flow take continuous. See the examples below for the practical split.",
    examples: [
      ex("I have written three pages.", "كتبت ثلاث صفحات.", "عدد منجز ← بسيط.", "A completed amount takes simple."),
      ex("I have been writing all day.", "أكتب طوال اليوم.", "مدة مستمرة ← مستمر.", "A continuing duration takes continuous."),
      ex("She has read the whole book.", "قرأت الكتاب كاملاً.", "إنهاء كامل ← بسيط.", "Complete finishing takes simple."),
      ex("She has been reading since morning.", "تقرأ منذ الصباح.", "استمرار بلا نهاية محددة ← مستمر.", "Open-ended continuation takes continuous."),
    ],
    key_points: [
      kp("النتيجة والعدد ← تام بسيط.", "Results and amounts take perfect simple."),
      kp("المدة والاستمرارية ← تام مستمر.", "Durations and flow take perfect continuous."),
      kp("اسأل: عددت أم مددت؟", "Ask: counted or clocked?"),
    ],
    exercises: [
      mcq("u73e1", "أكمل (عدد منجز): I have ___ three pages.", "Complete (completed amount): I have ___ three pages.", ["written", "been writing", "writes", "write"], 0, "ثلاث صفحات عدد ← written بسيط.", "Three pages is an amount: written."),
      mcq("u73e2", "أكمل (مدة): I have been ___ all day.", "Complete (duration): I have been ___ all day.", ["writing", "written", "writes", "write"], 0, "طوال اليوم مدة ← writing مستمر.", "All day is duration: writing."),
      fill("u73e3", "أكمل بالإنهاء الكامل: She has ___ the whole book.", "Complete full finishing: She has ___ the whole book.", ["read"], "كتاب كامل ← read بسيط.", "A whole book takes read."),
      fill("u73e4", "أكمل بالاستمرار: She has been ___ since morning.", "Complete continuation: She has been ___ since morning.", ["reading"], "منذ الصباح استمرار ← reading.", "Since morning takes reading."),
      mcq("u73e5", "اختر صيغة العدد المنجز:", "Choose the completed-amount form:", ["I have written three pages", "I have been written three pages", "I have writing three pages", "I write three pages have"], 0, "عدد صفحات ← have written.", "Page count takes have written."),
      drag("u73e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "have", "written", "three", "pages."], "عدد منجز بـ have written.", "Completed amount with have written."),
    ],
  }),
  U("u74", 74, "present-perfect-past", {
    title_ar: "أوقات منتهية: ago وأخواتها", title_en: "Finished Times: Ago and Friends",
    subtitle_ar: "أمس والليلة الماضية ومنذ", subtitle_en: "Yesterday, last night, ago",
    level: "A2", minutes: 8, animation_id: "finished-time",
    tags: ["yesterday", "ago", "last night", "finished time"],
    explanation_ar: "الأوقات المنتهية المحددة (أمس، الليلة الماضية، قبل ساعتين) تلزم الماضي البسيط ولا تقترب من التام أبداً.\n\nوالقاعدة العملية: إذا ذكرت متى بالضبط فالماضي البسيط، وإلا فالتام. راجع الأمثلة بالأسفل لظروف الزمن المنتهية.",
    explanation_en: "Finished specific times (yesterday, last night, two hours ago) demand the past simple and never the perfect.\n\nThe practical rule: if you say exactly when, use past simple; otherwise, perfect. See the examples below for finished-time expressions.",
    examples: [
      ex("I saw him yesterday.", "رأيته أمس.", "وقت محدد ← ماضٍ بسيط.", "A specific time takes past simple."),
      ex("She left two days ago.", "غادرت قبل يومين.", "ago بعد المدة.", "ago after a duration."),
      ex("We watched a film last night.", "شاهدنا فيلماً الليلة الماضية.", "last night منتهية.", "last night is finished."),
      ex("He bought a car last year.", "اشترى سيارة العام الماضي.", "last year ماضية محددة.", "last year is specific past."),
    ],
    key_points: [
      kp("وقت محدد منتهٍ ← ماضٍ بسيط حصراً.", "Finished specific times take past simple only."),
      kp("ago بعد المدة مباشرة.", "ago right after the duration."),
      kp("لا تام مع yesterday أبداً.", "Never perfect with yesterday."),
    ],
    exercises: [
      mcq("u74e1", "أكمل بوقت منتهٍ: I ___ him yesterday.", "Complete with finished time: I ___ him yesterday.", ["saw", "have seen", "seen", "see yesterday"], 0, "أمس منتهية ← saw ماضٍ بسيط.", "Yesterday finished takes saw."),
      mcq("u74e2", "أكمل بـ ago: She left two days ___.", "Complete with ago: She left two days ___.", ["ago", "since", "for", "before yesterday"], 0, "بعد المدة ← ago.", "After a duration comes ago."),
      fill("u74e3", "أكمل: We watched a film last ___.", "Complete: We watched a film last ___.", ["night"], "الليلة الماضية ← night.", "Last night takes night."),
      fill("u74e4", "أكمل: He bought a car last ___.", "Complete: He bought a car last ___.", ["year"], "العام الماضي ← year.", "Last year takes year."),
      mcq("u74e5", "اختر الصحيح مع yesterday:", "Choose correct with yesterday:", ["I saw him yesterday", "I have seen him yesterday", "I seen him yesterday", "I see him yesterday ago"], 0, "yesterday مع saw فقط.", "yesterday only with saw."),
      drag("u74e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["She", "left", "two", "days", "ago."], "ago في نهاية الجملة دائماً.", "ago always ends the sentence."),
    ],
  }),
  U("u75", 75, "future", {
    title_ar: "will للقرارات اللحظية", title_en: "Will for Instant Decisions",
    subtitle_ar: "سأساعدك الآن", subtitle_en: "I will help you now",
    level: "A2", minutes: 8, animation_id: "will-decisions",
    tags: ["will", "instant decisions", "offers", "promises"],
    explanation_ar: "will تُستعمل للقرار المتخذ لحظة الكلام: تقع الحقيبة فتقول سأمسكها، وللعروض والوعود الفورية أيضاً.\n\nوتأتي معها صيغ مهذبة في الطلبات: هل س...؟ وهي عكس صيغة الخطط المدروسة تماماً. راجع الأمثلة بالأسفل لقرارات اللحظة.",
    explanation_en: "will is used for decisions made at the moment of speaking: a bag falls and you say I will catch it, and also for instant offers and promises.\n\nPolite request forms come with it too: Will you...? It is the exact opposite of pre-planned forms. See the examples below for moment decisions.",
    examples: [
      ex("I will help you now.", "سأساعدك الآن.", "عرض فوري مساعد.", "An instant offer to help."),
      ex("Watch out! I will catch it.", "احذر! سأمسكه.", "قرار لحظي أثناء الحدث.", "A decision during the event."),
      ex("I promise I will call you back.", "أعدك أن أتصل بك.", "وعد فوري.", "An instant promise."),
      ex("Will you join us tonight?", "هل ستنضم إلينا الليلة؟", "دعوة بـ will you.", "An invitation with will you."),
    ],
    key_points: [
      kp("قرار لحظة النطق بـ will.", "Moment-of-speaking decisions take will."),
      kp("للعروض والوعود الفورية.", "For instant offers and promises."),
      kp("عكس الخطط المدروسة تماماً.", "The opposite of pre-planned forms."),
    ],
    exercises: [
      mcq("u75e1", "أكمل بعرض فوري: I ___ help you now.", "Complete the instant offer: I ___ help you now.", ["will", "am going to yesterday", "helps", "helping now"], 0, "عرض لحظي ← will.", "Instant offers take will."),
      mcq("u75e2", "أكمل بالقرار الفوري: Watch out! I ___ catch it.", "Complete the instant decision: Watch out! I ___ catch it.", ["will", "am catch", "catches", "caught yesterday"], 0, "قرار أثناء الحدث ← will.", "Mid-event decisions take will."),
      fill("u75e3", "أكمل بالوعد: I promise I ___ call you back.", "Complete the promise: I promise I ___ call you back.", ["will"], "وعد فوري ← will.", "Promises take will."),
      fill("u75e4", "أكمل بالدعوة: ___ you join us tonight?", "Complete the invitation: ___ you join us tonight?", ["Will"], "دعوة بـ Will you.", "Invitations start with Will you."),
      mcq("u75e5", "اختر قرار اللحظة الصحيح:", "Choose the correct moment decision:", ["I will help you now", "I help you yesterday now", "I am help you now", "I helps you now"], 0, "قرار الآن ← will help.", "Deciding now takes will help."),
      drag("u75e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "will", "help", "you", "now."], "will + فعل أصلي للقرار الفوري.", "will + base verb for instant decisions."),
    ],
  }),
  U("u76", 76, "future", {
    title_ar: "مراجعة صيغ المستقبل", title_en: "Future Forms Review",
    subtitle_ar: "أي صيغة لأي موقف؟", subtitle_en: "Which form for which situation?",
    level: "B1", minutes: 10, animation_id: "future-review",
    tags: ["future review", "will going to present continuous", "choice"],
    explanation_ar: "مراجعة جامعة: will للقرارات اللحظية والوعود والتوقعات العامة، وgoing to للخطط السابقة والتوقعات بدليل، والمضارع المستمر للترتيبات المؤكدة بموعد.\n\nوالاختيار بينها مهارة تمييز السياق لا حفظ صيغ. راجع الأمثلة بالأسفل لاختيار الصيغة المناسبة لكل موقف.",
    explanation_en: "A full review: will for instant decisions, promises and general predictions; going to for earlier plans and evidence-based predictions; present continuous for confirmed appointments.\n\nChoosing between them is a context skill, not memorized forms. See the examples below for picking the right form per situation.",
    examples: [
      ex("The train leaves at seven tomorrow.", "يغادر القطار في السابعة غداً.", "جدول بمواعيد ثابتة بالمضارع البسيط.", "A timetable with the present simple."),
      ex("We are going to travel next summer.", "سنسافر الصيف القادم (خطة).", "خطة مدروسة بـ going to.", "A planned trip with going to."),
      ex("I will help you now.", "سأساعدك الآن.", "قرار لحظي بـ will.", "An instant decision with will."),
      ex("We are meeting at five tomorrow.", "نلتقي في الخامسة غداً.", "ترتيب مؤكد بالمستمر.", "A confirmed arrangement, continuous."),
    ],
    key_points: [
      kp("will: لحظي ووعد وتوقع عام.", "will: instant, promise, general prediction."),
      kp("going to: خطة سابقة ودليل حاضر.", "going to: earlier plan, present evidence."),
      kp("مستمر: ترتيب مؤكد بموعد.", "Continuous: confirmed appointment."),
    ],
    exercises: [
      mcq("u76e1", "اختر للجدول الثابت: The train ___ at seven tomorrow.", "Choose for the timetable: The train ___ at seven tomorrow.", ["leaves", "is leave", "will leaves", "leave yesterday"], 0, "جداول ثابتة بالمضارع البسيط leaves.", "Timetables take present simple leaves."),
      mcq("u76e2", "اختر للخطة المدروسة:", "Choose for the planned trip:", ["We are going to travel next summer", "We will travel yesterday summer", "We travels next summer", "We are travel next summer"], 0, "خطة مدروسة ← are going to travel.", "Planned trips take are going to travel."),
      fill("u76e3", "أكمل بالقرار اللحظي: I ___ help you now.", "Complete the instant decision: I ___ help you now.", ["will"], "قرار الآن ← will.", "Deciding now takes will."),
      fill("u76e4", "أكمل بالترتيب المؤكد: We are ___ at five tomorrow.", "Complete the confirmed arrangement: We are ___ at five tomorrow.", ["meeting"], "موعد ثابت ← are meeting.", "A fixed meeting takes are meeting."),
      mcq("u76e5", "اختر التوقع بدليل (سحاب):", "Choose the evidence prediction:", ["It is going to rain", "It rains yesterday", "It rain tomorrow will", "It going to rains"], 0, "دليل سحاب ← is going to rain.", "Cloud evidence takes is going to rain."),
      drag("u76e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["The", "train", "leaves", "at", "seven."], "جدول ثابت بالمضارع البسيط.", "Timetables use the present simple."),
    ],
  }),
  U("u77", 77, "modals", {
    title_ar: "طلبات مهذبة", title_en: "Polite Requests",
    subtitle_ar: "هل يمكنك تمرير الملح؟", subtitle_en: "Could you pass the salt?",
    level: "A2", minutes: 8, animation_id: "polite-requests",
    tags: ["polite requests", "could you", "may i", "can"],
    explanation_ar: "الطلب المهذب يتدرج: can محايد، وcould ألطف، وmay I للأذن الرسمي. وكلها يتبعها الفعل الأصلي بلا to.\n\nوwill you أسلوب طلب مباشر ودود. راجع الأمثلة بالأسفل لتدرج التهذيب الثلاثي.",
    explanation_en: "Polite requests climb a ladder: can is neutral, could is softer, and may I is formal permission. All take the base verb with no to.\n\nAnd will you is a friendly direct request style. See the examples below for the three-step politeness ladder.",
    examples: [
      ex("Can you pass the salt?", "هل يمكنك تمرير الملح؟", "طلب محايد بـ can.", "A neutral request with can."),
      ex("Could you help me, please?", "هل يمكنك مساعدتي من فضلك؟", "ألطف بـ could.", "Softer with could."),
      ex("May I go now?", "هل يمكنني الذهاب الآن؟", "إذن رسمي بـ may.", "Formal permission with may."),
      ex("Will you join us tonight?", "هل ستنضم إلينا الليلة؟", "دعوة ودودة بـ will you.", "A friendly invitation with will you."),
    ],
    key_points: [
      kp("can محايد وcould ألطف وmay رسمي.", "can neutral, could softer, may formal."),
      kp("يتبعها الفعل الأصلي بلا to.", "The base verb follows, no to."),
      kp("will you للدعوات الودودة.", "will you for friendly invitations."),
    ],
    exercises: [
      mcq("u77e1", "أكمل بطلب مهذب: ___ you pass the salt, please?", "Complete the polite request: ___ you pass the salt, please?", ["Could", "Must", "Should to", "May you to"], 0, "طلب لطيف ← Could you.", "Polite requests take Could you."),
      mcq("u77e2", "أكمل بإذن رسمي: ___ I go now, teacher?", "Complete formal permission: ___ I go now, teacher?", ["May", "Must", "Should to", "Will"], 0, "إذن رسمي ← May I.", "Formal permission takes May I."),
      fill("u77e3", "أكمل بالمحايد: ___ you help me, please?", "Complete neutral: ___ you help me, please?", ["Can"], "طلب محايد ← Can you.", "Neutral requests take Can you."),
      fill("u77e4", "أكمل بالودودة: ___ you join us tonight?", "Complete friendly: ___ you join us tonight?", ["Will"], "دعوة ودودة ← Will you.", "Friendly invitations take Will you."),
      mcq("u77e5", "اختر الألطف:", "Choose the softest:", ["Could you help me, please?", "Help me now!", "You help me now", "Helping me you please"], 0, "الألطف ← Could you... please.", "Softest: Could you... please."),
      drag("u77e6", "رتّب الكلمات لتكوين سؤال صحيح.", "Put the words in order to make a correct question.", ["Could", "you", "pass", "the", "salt?"], "could you + فعل أصلي pass.", "could you + base verb pass."),
    ],
  }),
  U("u78", 78, "modals", {
    title_ar: "نصيحة: should وhad better", title_en: "Advice: Should and Had Better",
    subtitle_ar: "ينبغي أن تستريح", subtitle_en: "You should rest",
    level: "A2", minutes: 8, animation_id: "advice-modals",
    tags: ["should", "ought to", "had better", "advice"],
    explanation_ar: "should وought to للنصيحة العامة المهذبة، وhad better لنصيحة قوية بتحذير من عاقبة سيئة إن لم تُتبع.\n\nوكلها يتبعها الفعل الأصلي: should rest، وought to rest (هذه الوحيدة بـ to إلزامية)، وhad better rest.\n\nراجع الأمثلة بالأسفل لقوة كل صيغة.",
    explanation_en: "should and ought to give general polite advice, while had better is stronger advice with a warning about bad consequences if ignored.\n\nAll take the base verb: should rest, ought to rest (the only one obligatorily with to), and had better rest.\n\nSee the examples below for each form's strength.",
    examples: [
      ex("You should rest now.", "ينبغي أن تستريح الآن.", "نصيحة عامة مهذبة.", "Gentle general advice."),
      ex("You ought to see a doctor.", "ينبغي أن ترى طبيباً.", "ought to بـ to إلزامية.", "ought to obligatorily with to."),
      ex("You had better hurry, or you'll miss the bus.", "الأفضل أن تسرع وإلا فاتتك الحافلة.", "تحذير بعاقبة سيئة.", "A warning of bad consequences."),
      ex("We shouldn't stay up late.", "لا ينبغي أن نسهر متأخراً.", "نفي النصيحة بـ shouldn't.", "Negated advice with shouldn't."),
    ],
    key_points: [
      kp("should وought to للنصيحة العامة.", "should and ought to for general advice."),
      kp("had better أقوى مع تحذير.", "had better is stronger, with a warning."),
      kp("ought to وحدها بـ to إلزامية.", "ought to alone obligatorily takes to."),
    ],
    exercises: [
      mcq("u78e1", "أكمل بالنصح المهذب: You ___ rest now.", "Complete polite advice: You ___ rest now.", ["should", "must to", "shoulds", "to should"], 0, "نصيحة عامة ← should.", "General advice takes should."),
      mcq("u78e2", "أكمل بـ ought: You ___ to see a doctor.", "Complete with ought: You ___ to see a doctor.", ["ought", "should", "musts", "oughts"], 0, "ought to تركيب ثابت.", "ought to is a fixed frame."),
      fill("u78e3", "أكمل بالتحذير: You had ___ hurry, or you'll miss the bus.", "Complete the warning: You had ___ hurry, or you'll miss the bus.", ["better"], "تحذير قوي ← had better.", "Strong warnings take had better."),
      fill("u78e4", "أكمل بالنفي: We shouldn't ___ up late.", "Complete the negative: We shouldn't ___ up late.", ["stay"], "بعد shouldn't الفعل الأصلي stay.", "After shouldn't comes stay."),
      mcq("u78e5", "اختر الأقوى تحذيراً:", "Choose the strongest warning:", ["You had better stop now", "You should stop now maybe", "Stop now you should", "You shoulds stop"], 0, "الأقوى ← had better stop.", "Strongest: had better stop."),
      drag("u78e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["You", "should", "rest", "now."], "should + فعل أصلي rest.", "should + base verb rest."),
    ],
  }),
  U("u79", 79, "modals", {
    title_ar: "ممنوع أم لا ضرورة؟", title_en: "Mustn't Versus Don't Have To",
    subtitle_ar: "الفرق الذي يغير المعنى", subtitle_en: "The difference that flips meaning",
    level: "B1", minutes: 9, animation_id: "mustnt-contrast",
    tags: ["mustnt", "dont have to", "prohibition", "no necessity"],
    explanation_ar: "الفرق الحاسم: mustn't تعني المنع التام (ممنوع التدخين هنا)، وdon't have to تعني عدم الضرورة والاختيار (لا يجب أن تأتي مبكراً — تستطيع التأخر).\n\nالخلط بينهما يقلب المعنى تماماً. راجع الأمثلة بالأسفل لتمييز المنع من الاختيار.",
    explanation_en: "The crucial difference: mustn't means total prohibition (You mustn't smoke here), while don't have to means no necessity and choice (You don't have to come early — you may be late).\n\nMixing them flips the meaning completely. See the examples below to tell prohibition from choice.",
    examples: [
      ex("You mustn't smoke here.", "ممنوع التدخين هنا.", "منع تام بقانون.", "Total prohibition by rule."),
      ex("You don't have to come early.", "لا يجب أن تأتي مبكراً (اختياري).", "لا ضرورة والاختيار لك.", "No necessity, your choice."),
      ex("You mustn't be late again.", "ممنوع أن تتأخر مجدداً.", "تحذير بمنع.", "A prohibition warning."),
      ex("You don't have to hurry.", "لا يجب أن تستعجل.", "حرية كاملة بلا ضرورة.", "Full freedom, no need."),
    ],
    key_points: [
      kp("mustn't منع تام ومحظور.", "mustn't is total prohibition."),
      kp("don't have to لا ضرورة واختياري.", "don't have to is optional, no need."),
      kp("الخلط يقلب المعنى تماماً.", "Mixing them flips the meaning."),
    ],
    exercises: [
      mcq("u79e1", "أكمل بالمنع: You ___ smoke here.", "Complete the prohibition: You ___ smoke here.", ["mustn't", "don't have to", "not have to", "mustn't to"], 0, "منع تام ← mustn't.", "Total prohibition takes mustn't."),
      mcq("u79e2", "أكمل بعدم الضرورة: You ___ come early.", "Complete no-necessity: You ___ come early.", ["don't have to", "mustn't", "must not to", "not must"], 0, "اختياري ← don't have to.", "Optional takes don't have to."),
      fill("u79e3", "أكمل بالمنع: You mustn't be ___ again.", "Complete the prohibition: You mustn't be ___ again.", ["late"], explainFix2("المنع من التأخر: be late.", "Prohibition of lateness: be late.")),
      fill("u79e4", "أكمل بعدم الضرورة: You don't have to ___.", "Complete no-necessity: You don't have to ___.", ["hurry"], explainFix2("لا ضرورة للاستعجال: hurry.", "No need to hurry: hurry.")),
      mcq("u79e5", "اختر معنى don't have to come early:", "Choose the meaning of don't have to come early:", ["ممنوع أن تأتي مبكراً", "لا ضرورة أن تأتي مبكراً", "يجب أن تأتي مبكراً", "تأتي مبكراً دائماً"], 1, explainFix2("don't have to = لا ضرورة.", "don't have to means no necessity.")),
      drag("u79e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["You", "don't", "have", "to", "come", "early."], explainFix2("لا ضرورة: don't have to come.", "No necessity: don't have to come.")),
    ],
  }),
  U("u80", 80, "passive", {
    title_ar: "المجهول بحروف جر الفاعل", title_en: "Passive with Agent Prepositions",
    subtitle_ar: "كُتب بواسطة... وصُنع في...", title_en: "Written by, made in",
    level: "B1", minutes: 9, animation_id: "passive-agents",
    tags: ["passive agents", "by with in", "made in", "written by"],
    explanation_ar: "الفاعل الحقيقي في المجهول يأتي بحرفين مختلفين بحسب الدور: by للفاعل العاقل الفاعل للحدث، وwith للأداة المستعملة.\n\nوفي الصناعة والمكان يستعمل in للمكان وat للجهة. راجع الأمثلة بالأسفل لحروف جر الفاعل والأداة والمكان.",
    explanation_en: "The real doer in the passive takes two different prepositions by role: by for the animate doer of the event, and with for the instrument used.\n\nFor manufacture and place, in marks origin and at marks the institution. See the examples below for agent, instrument and place prepositions.",
    examples: [
      ex("The letter was written by Sara.", "كُتبت الرسالة بواسطة سارة.", "by للفاعل العاقل.", "by for the animate doer."),
      ex("The window was broken with a stone.", "كُسرت النافذة بحجر.", "with للأداة.", "with for the instrument."),
      ex("Cars are made in Japan.", "تُصنع السيارات في اليابان.", "in لمكان الصنع.", "in for place of manufacture."),
      ex("He was taken to hospital by ambulance.", "نُقل إلى المستشفى بسيارة إسعاف.", "to للوجهة وby لوسيلة النقل.", "to for destination, by for transport."),
    ],
    key_points: [
      kp("by للفاعل العاقل دائماً.", "by for animate doers always."),
      kp("with للأداة المستعملة.", "with for instruments used."),
      kp("in لمكان الصنع وto للوجهة.", "in for origin place, to for destination."),
    ],
    exercises: [
      mcq("u80e1", "أكمل بالفاعل: The letter was written ___ Sara.", "Complete with the doer: The letter was written ___ Sara.", ["by", "with", "in", "at"], 0, explainFix2("فاعل عاقل ← by Sara.", "An animate doer takes by Sara.")),
      mcq("u80e2", "أكمل بالأداة: The window was broken ___ a stone.", "Complete with the instrument: The window was broken ___ a stone.", ["with", "by stone is", "in", "at"], 0, explainFix2("أداة الكسر ← with a stone.", "The breaking tool takes with a stone.")),
      fill("u80e3", "أكمل بمكان الصنع: Cars are made ___ Japan.", "Complete place of manufacture: Cars are made ___ Japan.", ["in"], explainFix2("مكان الصنع ← in Japan.", "Place of manufacture takes in Japan.")),
      fill("u80e4", "أكمل بالوجهة: He was taken ___ hospital.", "Complete destination: He was taken ___ hospital.", ["to"], explainFix2("الوجهة ← to hospital.", "Destination takes to hospital.")),
      mcq("u80e5", "اختر الصحيح للأداة:", "Choose the correct instrument form:", ["cut with a knife", "cut by a knife yesterday", "cut in a knife", "cut at knife begin"], 0, explainFix2("أداة القطع ← with a knife.", "The cutting tool takes with a knife.")),
      drag("u80e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Cars", "are", "made", "in", "Japan."], explainFix2("in لمكان الصنع في النهاية.", "in for place of manufacture at the end.")),
    ],
  }),
  U("u81", 81, "ing-to", {
    title_ar: "توقف واذكر: معنيان خطيران", title_en: "Stop and Remember: Two Meanings",
    subtitle_ar: "توقف عن التدخين أم توقف ليَدخن؟", subtitle_en: "Stop smoking or stop to smoke?",
    level: "B1", minutes: 10, animation_id: "stop-remember",
    tags: ["stop ing to", "remember ing to", "meaning change", "forget"],
    explanation_ar: "بعض الأفعال يتغير معناها كلياً بين -ing وto: توقف عن التدخين يعني أنهى العادة، أما توقف ليدخن فيعني توقف من أجل فعل آخر.\n\nوكذلك تذكر: تذكر أنه قفل الباب (ماضٍ) مقابل لا تنس أن تقفل (مستقبل). راجع الأمثلة بالأسفل للانقلابين الكاملين.",
    explanation_en: "Some verbs change meaning completely between -ing and to: stop smoking means quit the habit, while stop to smoke means pause in order to do something else.\n\nLikewise remember: remember locking means recalling a past action, versus remember to lock for a future duty. See the examples below for both complete flips.",
    examples: [
      ex("He stopped smoking last year.", "توقف عن التدخين العام الماضي.", "أنهى العادة تماماً.", "Quit the habit entirely."),
      ex("We stopped to buy water.", "توقفنا لشراء الماء.", "توقف من أجل غرض.", "Paused for a purpose."),
      ex("I remember locking the door.", "أتذكر أنني قفلت الباب.", "حدث ماضٍ متذكر.", "A remembered past event."),
      ex("Remember to lock the door.", "لا تنس قفل الباب.", "واجب مستقبلي مطلوب.", "A future duty to do."),
    ],
    key_points: [
      kp("stop + ing إنهاء، وstop + to غرض.", "stop + ing quits; stop + to shows purpose."),
      kp("remember + ing ماضٍ متذكر.", "remember + ing recalls the past."),
      kp("remember + to واجب مستقبلي.", "remember + to is a future duty."),
    ],
    exercises: [
      mcq("u81e1", "أكمل بمعنى الإنهاء: He stopped ___ last year.", "Complete meaning quit: He stopped ___ last year.", ["smoking", "to smoke", "smokes", "smoke yesterday"], 0, explainFix2("إنهاء العادة ← stopped smoking.", "Quitting takes stopped smoking.")),
      mcq("u81e2", "أكمل بمعنى الغرض: We stopped ___ buy water.", "Complete meaning purpose: We stopped ___ buy water.", ["to", "for buy", "buying water buy", "buy"], 0, explainFix2("غرض الشراء ← stopped to buy.", "Purpose takes stopped to buy.")),
      fill("u81e3", "أكمل بتذكر الماضٍ: I remember ___ the door. (قفلت)", "Complete remembering: I remember ___ the door. (locked)", ["locking"], explainFix2("تذكر ماضٍ ← locking.", "Remembered past takes locking.")),
      fill("u81e4", "أكمل بالواجب: Remember ___ the door. (اقفل)", "Complete the duty: Remember ___ the door. (lock)", ["to lock"], explainFix2("واجب مستقبلي ← to lock.", "Future duty takes to lock.")),
      mcq("u81e5", "اختر معنى forget to lock:", "Choose the meaning of forget to lock:", ["نسيت أن أقفل (واجب لم يُفعل)", "نسيت أنني قفلت (ماضٍ)", "توقفت عن القفل", "قفلت ونسيت"], 0, explainFix2("forget to = واجب يُنسى.", "forget to means a forgotten duty.")),
      drag("u81e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["Remember", "to", "lock", "the", "door."], explainFix2("واجب مستقبلي: remember to lock.", "Future duty: remember to lock.")),
    ],
  }),
];

function explainFix2(ar, en) { return [ar, en]; }
function note_fix(s) { return s; }
function arFix(s) { return s; }

const existing = new Map(data.units.map((u) => [u.id, u]));
for (const unit of NEW_UNITS) {
  if (existing.has(unit.id)) console.log(`${unit.id} موجودة — تخطي`);
  else { data.units.push(unit); console.log(`${unit.id} أُضيفت`); }
}
data.units.sort((a, b) => a.order - b.order);
writeFileSync(PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("units total:", data.units.length);
