/* دفعة الوحدات الخامسة (أ): u47-u57 بنفس قالب الوحدات الحالية */
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "data/units.json";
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
  U("u47", 47, "present-perfect-past", {
    title_ar: "ظروف التام: already وyet وjust", title_en: "Perfect Adverbs: Already, Yet, Just",
    subtitle_ar: "هل أنهيت بعد؟", subtitle_en: "Have you finished yet?",
    level: "B1", minutes: 9, animation_id: "perfect-adverbs",
    tags: ["already", "yet", "just", "present perfect"],
    explanation_ar: "ثلاثة ظروف صغيرة تغيّر معنى المضارع التام: الأول يعني «بالفعل» ويأتي في المنتصف بالإثبات، والثاني يعني «حتى الآن» ويأتي في نهاية السؤال والنفي، والثالث يعني «للتو».\n\nراجع الأمثلة بالأسفل لموضع كل ظرف ومعناه.",
    explanation_en: "Three small adverbs change the perfect meaning: the first means 'already done' mid-sentence in affirmatives, the second means 'still now' at the end of questions and negatives, and the third means 'a moment ago'.\n\nSee the examples below for each adverb's position and meaning.",
    examples: [
      ex("I have already finished.", "لقد أنهيت بالفعل.", "في المنتصف بالإثبات.", "Mid-sentence in affirmatives."),
      ex("Have you finished yet?", "هل انتهيت بعد؟", "في نهاية السؤال.", "At the end of questions."),
      ex("She hasn't arrived yet.", "هي لم تصل بعد.", "في نهاية النفي.", "At the end of negatives."),
      ex("He has just eaten.", "لقد أكل للتو.", "قبل لحظات.", "Moments ago."),
    ],
    key_points: [
      kp("الأول للإثبات وفي المنتصف.", "First in affirmatives, mid-sentence."),
      kp("الثاني في نهاية السؤال والنفي.", "Second at the end of questions and negatives."),
      kp("الثالث يعني قبل لحظات.", "Third means moments ago."),
    ],
    exercises: [
      mcq("u47e1", "أكمل: I have ___ finished.", "Complete: I have ___ finished.", ["already", "yet", "ever", "just now ago"], 0, "إثبات تام ← already في المنتصف.", "Affirmative perfect takes already mid-sentence."),
      mcq("u47e2", "أكمل السؤال: Have you finished ___?", "Complete the question: Have you finished ___?", ["already", "yet", "ever", "just"], 1, "سؤال تام ← yet في النهاية.", "Perfect questions end with yet."),
      fill("u47e3", "أكمل بالنفي: She hasn't arrived ___.", "Complete the negative: She hasn't arrived ___.", ["yet"], "نفي تام ← yet في النهاية.", "Perfect negatives end with yet."),
      fill("u47e4", "أكمل بمعنى للتو: He has ___ eaten.", "Complete meaning just now: He has ___ eaten.", ["just"], "قبل لحظات ← just.", "Moments ago takes just."),
      mcq("u47e5", "اختر الصحيح:", "Choose the correct one:", ["I have yet finished", "I have already finished", "I already have finish", "I have finish already now"], 1, "already بعد have مباشرة.", "already sits right after have."),
      drag("u47e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["She", "has", "just", "arrived."], "just بين المساعد والفعل الثالث.", "just sits between auxiliary and participle."),
    ],
  }),
  U("u48", 48, "present-perfect-past", {
    title_ar: "أسئلة المدة: How long...?", title_en: "How Long Questions",
    subtitle_ar: "منذ متى وأنت...؟", subtitle_en: "How long have you been...?",
    level: "B1", minutes: 9, animation_id: "how-long",
    tags: ["how long", "since", "for", "duration questions"],
    explanation_ar: "سؤال المدة يبدأ بأداة المدة ويسأل عن отрез ممتد من الماضي حتى الآن.\n\nوالجواب يكون بنقطة بداية مع أداة البداية، أو بمدة كلية مع أداة المدة. راجع الأمثلة بالأسفل لصيغتي الجواب.",
    explanation_en: "A duration question starts with the how-long opener and asks about a stretch from the past until now.\n\nAnswers give either a starting point with its tool, or a full duration with its tool. See the examples below for both answer shapes.",
    examples: [
      ex("How long have you been waiting?", "منذ متى وأنت تنتظر؟", "سؤال مدة بتام مستمر.", "A duration question in the perfect continuous."),
      ex("I have been waiting since nine.", "أنتظر منذ التاسعة.", "نقطة بداية.", "A starting point."),
      ex("She has lived here for ten years.", "تعيش هنا منذ عشر سنوات.", "مدة كلية.", "A full duration."),
      ex("How long has it been raining?", "منذ متى والمطر ينزل؟", "has it been + ing.", "has it been + verb-ing."),
    ],
    key_points: [
      kp("يبدأ السؤال بأداة المدة.", "Duration questions start with the how-long opener."),
      kp("الجواب: نقطة بداية أو مدة كلية.", "Answers: a start point or a full duration."),
      kp("الأداة الأولى للنقاط والثانية للمدد.", "First tool for points, second for durations."),
    ],
    exercises: [
      mcq("u48e1", "أكمل: How long ___ you been waiting?", "Complete: How long ___ you been waiting?", ["have", "has", "do", "does"], 0, "مع you نستخدم have been.", "With you we use have been."),
      mcq("u48e2", "أكمل بنقطة بداية: I have been waiting ___ nine.", "Complete with a start point: I have been waiting ___ nine.", ["since", "for", "from", "until"], 0, "التاسعة نقطة بداية ← since.", "Nine o'clock is a point, so since."),
      fill("u48e3", "أكمل بمدة: She has lived here ___ ten years.", "Complete with a duration: She has lived here ___ ten years.", ["for"], "عشر سنوات مدة ← for.", "Ten years is a duration, so for."),
      fill("u48e4", "أكمل: How long ___ it been raining?", "Complete: How long ___ it been raining?", ["has"], "مع it نستخدم has been.", "With it we use has been."),
      mcq("u48e5", "اختر جواب المدة الصحيح:", "Choose the correct duration answer:", ["Since two hours", "For two hours", "From two hours", "At two hours"], 1, "ساعتان مدة ← for two hours.", "Two hours is a duration: for two hours."),
      drag("u48e6", "رتّب الكلمات لتكوين سؤال صحيح.", "Put the words in order to make a correct question.", ["How", "long", "have", "you", "waited?"], "أداة المدة ثم المساعد ثم الفاعل.", "Duration opener, auxiliary, subject, participle."),
    ],
  }),
  U("u49", 49, "future", {
    title_ar: "المضارع المستمر للخطط", title_en: "Present Continuous for Arrangements",
    subtitle_ar: "لدينا موعد غداً", subtitle_en: "We are meeting tomorrow",
    level: "A2", minutes: 9, animation_id: "arrangements",
    tags: ["arrangements", "present continuous future", "plans"],
    explanation_ar: "المضارع المستمر يصف خططاً ثابتة مرتبة مسبقاً للمستقبل القريب، وهو أقوى تأكيداً من صيغ التخطيط العامة لأنه ترتيب فعلي بالمواعيد.\n\nلا يُستخدم للأمنيات ولا للتوقعات العامة؛ فقط للترتيبات المؤكدة بوقت أو مكان. راجع الأمثلة بالأسفل.",
    explanation_en: "The present continuous describes fixed arrangements made earlier for the near future, firmer than general planning forms because it is a real appointment.\n\nIt is not used for wishes or general predictions; only for confirmed arrangements with a time or place. See the examples below.",
    examples: [
      ex("We are meeting at five tomorrow.", "نلتقي في الخامسة غداً.", "ترتيب ثابت بموعد.", "A fixed arrangement with a time."),
      ex("She is flying to Cairo on Friday.", "هي تسافر إلى القاهرة الجمعة.", "حجز مؤكد بالطائرة.", "A booked flight."),
      ex("They are starting school in September.", "يبدأون المدرسة في سبتمبر.", "بداية مرتبة مجدولة.", "A scheduled start."),
      ex("I am not working tomorrow.", "لا أعمل غداً (دوام مرتب).", "نفي ترتيب مؤكد.", "A negated fixed arrangement."),
    ],
    key_points: [
      kp("ترتيبات مؤكدة بموعد أو مكان.", "Confirmed arrangements with time or place."),
      kp("أقوى تأكيداً من صيغ الخطط العامة.", "Firmer than general planning forms."),
      kp("لا للأمنيات والتوقعات العامة.", "Not for wishes or general predictions."),
    ],
    exercises: [
      mcq("u49e1", "أكمل ترتيباً ثابتاً: We ___ at five tomorrow.", "Complete the fixed arrangement: We ___ at five tomorrow.", ["are meeting", "meet at", "meets", "meeted"], 0, "ترتيب مؤكد ← are meeting.", "A fixed arrangement takes are meeting."),
      fill("u49e2", "أكمل: She is ___ to Cairo on Friday.", "Complete: She is ___ to Cairo on Friday.", ["flying"], "حجز طيران مؤكد ← is flying.", "A booked flight takes is flying."),
      mcq("u49e3", "اختر الأقوى لموعد محدد:", "Choose the firmest for a set appointment:", ["We are meeting at five tomorrow", "We will meet at five maybe", "We meet at five yesterday", "We are meet five"], 0, "المضارع المستمر لموعد ثابت مرتب.", "The present continuous for a fixed appointment."),
      fill("u49e4", "أكمل بالنفي: I am not ___ tomorrow.", "Complete the negative: I am not ___ tomorrow.", ["working"], "نفي الترتيب: am not working.", "Negated arrangement: am not working."),
      mcq("u49e5", "أكمل: They ___ school in September.", "Complete: They ___ school in September.", ["are starting", "starts", "start yesterday", "starting"], 0, "بداية مدرسية مرتبة ← are starting.", "A scheduled start takes are starting."),
      drag("u49e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["We", "are", "meeting", "tomorrow."], "are meeting لترتيب مستقبلي مؤكد.", "are meeting for a confirmed future arrangement."),
    ],
  }),
  U("u50", 50, "future", {
    title_ar: "على وشك: be about to", title_en: "About To: On the Verge",
    subtitle_ar: "الحافلة على وشك الوصول", subtitle_en: "The bus is about to arrive",
    level: "B1", minutes: 9, animation_id: "about-to",
    tags: ["about to", "imminent", "be to"],
    explanation_ar: "صيغة «على وشك» تصف حدثاً وشيكاً جداً في أي لحظة، وصيغة الجدول الرسمي تصف ترتيباً أو واجباً مقرراً من سلطة.\n\nانتبه: صيغة الوشيك للمستقبل القريب جداً فقط ولا تصلح للخطط البعيدة. راجع الأمثلة بالأسفل للصيغتين.",
    explanation_en: "The on-the-verge form describes something very imminent at any moment, while the official-schedule form describes an arrangement or duty set by authority.\n\nNote: the imminent form is only for the very near future and does not suit distant plans. See the examples below for both forms.",
    examples: [
      ex("The bus is about to arrive.", "الحافلة على وشك الوصول.", "وشيك في أي لحظة.", "Imminent at any moment."),
      ex("I am about to leave.", "أوشك على المغادرة.", "مغادرة وشيكة.", "Imminent leaving."),
      ex("The prime minister is to visit the city tomorrow.", "يزور رئيس الوزراء المدينة غداً (جدول رسمي).", "ترتيب رسمي مقرر.", "An official schedule."),
      ex("We are to meet at the airport at six.", "موعدنا في المطار في السادسة (مقرر).", "موعد مقرر رسمياً.", "An officially set meeting."),
    ],
    key_points: [
      kp("للوشيك في أي لحظة.", "For the imminent moment."),
      kp("للرسمي المقرر من سلطة.", "For officially scheduled duties."),
      kp("لا مسافة زمنية مع صيغة الوشيك.", "No time distance with the imminent form."),
    ],
    exercises: [
      mcq("u50e1", "أكمل بالوشيك: The bus ___ about to arrive.", "Complete the imminent: The bus ___ about to arrive.", ["is", "are", "be", "does"], 0, "مع bus مفرد ← is about to.", "Singular bus takes is about to."),
      fill("u50e2", "أكمل: I am ___ to leave now.", "Complete: I am ___ to leave now.", ["about"], "على وشك ← about to.", "On the verge takes about to."),
      mcq("u50e3", "اختر الرسمي المقرر:", "Choose the official schedule:", ["The minister is to visit us tomorrow", "The minister about to visit us tomorrow now", "The minister visits yesterday tomorrow", "The minister is visit tomorrow"], 0, "جدول رسمي ← is to visit.", "An official schedule takes is to visit."),
      fill("u50e4", "أكمل بالمقرر: We are ___ meet at six.", "Complete the scheduled: We are ___ meet at six.", ["to"], "ترتيب مقرر ← are to meet.", "A set arrangement takes are to meet."),
      mcq("u50e5", "أكمل: She ___ about to cry.", "Complete: She ___ about to cry.", ["is", "are", "am", "be"], 0, "مع she ← is about to.", "With she: is about to."),
      drag("u50e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "am", "about", "to", "leave."], "be about to + فعل للمغادرة الوشيكة.", "be about to + verb for imminent leaving."),
    ],
  }),
  U("u51", 51, "modals", {
    title_ar: "may وmight للاحتمال", title_en: "May and Might for Possibility",
    subtitle_ar: "ربما تمطر", subtitle_en: "It might rain",
    level: "A2", minutes: 9, animation_id: "may-might",
    tags: ["may", "might", "possibility", "probability"],
    explanation_ar: "may وmight تعبران عن الاحتمال: الأول احتمال أكبر من الثاني عملياً. وتأتيان قبل الفعل الأصلي مباشرة بلا to.\n\n may be تعني «ربما يكون» في جمل مستقلة. راجع الأمثلة بالأسفل لدرجتي الاحتمال.",
    explanation_en: "may and might express possibility: in practice the first shows a higher chance than the second. They come right before the base verb with no to.\n\nMay be means 'perhaps it is' as a standalone phrase. See the examples below for the two probability levels.",
    examples: [
      ex("It might rain tomorrow.", "ربما تمطر غداً.", "احتمال أقل بـ might.", "A lower chance with might."),
      ex("She may be at home.", "ربما تكون في البيت.", "احتمال أكبر بـ may.", "A higher chance with may."),
      ex("He might not come tonight.", "ربما لا يأتي الليلة.", "احتمال سلبي.", "A negative possibility."),
      ex("Maybe it will snow tonight.", "ربما يثلج الليلة.", "maybe في بداية الجملة.", "maybe at the sentence start."),
    ],
    key_points: [
      kp("may احتمال أكبر عملياً من might.", "may practically shows a higher chance than might."),
      kp("قبل الفعل الأصلي بلا to.", "Before the base verb, no to."),
      kp("maybe في البداية بمعنى ربما.", "maybe at the start means perhaps."),
    ],
    exercises: [
      mcq("u51e1", "أكمل بالاحتمال: It ___ rain tomorrow.", "Complete with possibility: It ___ rain tomorrow.", ["might", "musts", "to might", "mights"], 0, "احتمال ← might + فعل أصلي.", "Possibility takes might + base verb."),
      mcq("u51e2", "أكمل: She ___ be at home now.", "Complete: She ___ be at home now.", ["may", "must to", "can to", "mays"], 0, "احتمال أكبر ← may be.", "A higher chance takes may be."),
      fill("u51e3", "أكمل بالنفي المحتمل: He might not ___ tonight.", "Complete the negative possibility: He might not ___ tonight.", ["come"], "بعد might not يأتي الفعل الأصلي come.", "After might not comes the base verb come."),
      fill("u51e4", "أكمل بأداة الربما في البداية: ___ it will snow tonight.", "Complete with the opener: ___ it will snow tonight.", ["Maybe"], "في البداية ← Maybe.", "At the start we use Maybe."),
      mcq("u51e5", "اختر الأقوى احتمالية:", "Choose the stronger possibility:", ["It may rain", "It might rain", "It must rain yesterday", "It rains maybe now"], 0, explainFix2("may أرجح من might عملياً.", "may is likelier than might in practice.")),
      drag("u51e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["It", "might", "rain", "tomorrow."], "might قبل الفعل rain مباشرة.", "might comes right before rain."),
    ],
  }),
  U("u52", 52, "modals", {
    title_ar: "استنتاجات: must be وcan't be", title_en: "Deductions: Must Be, Can't Be",
    subtitle_ar: "لا بد أنه متعب", subtitle_en: "He must be tired",
    level: "B1", minutes: 9, animation_id: "deductions",
    tags: ["deduction", "must be", "cant be", "conclusions"],
    explanation_ar: "للاستنتاج القوي عن الحاضر نستخدم must be لما نكاد نجزم به، وcan't be لما نستبعده تماماً.\n\nومع الماضي نضيف have: لا بد أنه نسي (must have forgotten) ولا يمكن أن يكون نسي (can't have forgotten). راجع الأمثلة بالأسفل للقوتين المتعاكستين.",
    explanation_en: "For strong present conclusions we use must be for what we are almost sure of, and can't be for what we rule out completely.\n\nFor the past we add have: must have forgotten versus can't have forgotten. See the examples below for the two opposite strengths.",
    examples: [
      ex("He must be tired.", "لا بد أنه متعب.", "استنتاج قوي إيجابي.", "A strong positive conclusion."),
      ex("That can't be right.", "لا يمكن أن يكون ذلك صحيحاً.", "استبعاد كامل.", "Complete exclusion."),
      ex("She must be at home.", "لا بد أنها في البيت.", "نور مفتوح دليل حاضر.", "A light on is present evidence."),
      ex("He must have forgotten his keys.", "لا بد أنه نسي مفاتيحه.", "استنتاج ماضٍ قوي.", "A strong past conclusion."),
    ],
    key_points: [
      kp("must be لليقين شبه التام.", "must be for near-certainty."),
      kp("can't be للاستبعاد الكامل.", "can't be for complete exclusion."),
      kp("الماضي: must/can't have + ثالث.", "Past: must/can't have + participle."),
    ],
    exercises: [
      mcq("u52e1", "أكمل باستنتاج قوي: He ___ be tired after work.", "Complete the strong conclusion: He ___ be tired after work.", ["must", "must to", "musts", "is must"], 0, explainFix2("يقين عالٍ ← must be.", "High certainty takes must be.")),
      mcq("u52e2", "أكمل بالاستبعاد: That ___ be right.", "Complete the exclusion: That ___ be right.", ["can't", "can", "must", "may be not"], 0, explainFix2("استبعاد كامل ← can't be.", "Complete exclusion takes can't be.")),
      fill("u52e3", "أكمل باستنتاج ماضٍ: He must ___ forgotten his keys.", "Complete the past conclusion: He must ___ forgotten his keys.", ["have"], explainFix2("الماضي بعد must ← have.", "Past after must takes have.")),
      fill("u52e4", "أكمل بالنفي المستبعد: It can't ___ true.", "Complete the excluded negative: It can't ___ true.", ["be"], explainFix2("بعد can't يأتي be.", "be follows can't.")),
      mcq("u52e5", "اختر استنتاج الدليل (نور مفتوح):", "Choose the evidence conclusion (light on):", ["She must be at home", "She must to be at home", "She is must at home", "She must home be"], 0, explainFix2("دليل قوي ← must be at home.", "Strong evidence takes must be at home.")),
      drag("u52e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "must", "be", "tired."], explainFix2("must be قبل الصفة مباشرة.", "must be right before the adjective.")),
    ],
  }),
  U("u53", 53, "if-wish", {
    title_ar: "شرط مختلط وندم", title_en: "Mixed Conditionals and Regrets",
    subtitle_ar: "لو ذاكرت لكنت طبيباً الآن", subtitle_en: "If I had studied, I would be a doctor now",
    level: "B1", minutes: 10, animation_id: "mixed-conditional",
    tags: ["mixed conditional", "regrets", "would have", "would be"],
    explanation_ar: "الشرط المختلط يربط ماضياً بحاضر: شرط ماضٍ تام مع نتيجة حاضرية بـ would be. لو ذاكرتَ لكنتَ طبيباً الآن.\n\nأو العكس: حالة حاضرية مع نتيجة ماضية. وهو صديق الأمنية الماضية في التعبير عن الندم. راجع الأمثلة بالأسفل للاتجاهين.",
    explanation_en: "A mixed conditional links past to present: a past-perfect condition with a present would-be result. If I had studied, I would be a doctor now.\n\nOr the reverse: a present condition with a past result. It is the cousin of the past wish for expressing regret. See the examples below for both directions.",
    examples: [
      ex("If I had studied, I would be a doctor now.", "لو ذاكرت لكنت طبيباً الآن.", "ماضٍ ← حاضر: had studied + would be.", "Past condition, present result."),
      ex("If I were rich, I would have bought a house.", "لو كنت غنياً لأشتريت بيتاً.", "حاضر افتراضي ← نتيجة ماضية.", "Present condition, past result."),
      ex("I wish I had studied harder.", "ليتني ذاكرت بجدية أكبر.", "ندم بلا شرط صريح.", "Regret with no explicit condition."),
      ex("She would have passed if she had studied.", "لكانت نجحت لو ذاكرت.", "نتيجة أولاً في الثالث.", "Result first in the third conditional."),
    ],
    key_points: [
      kp("ماضٍ تام في الشرط ونتيجة حاضرة بـ would be.", "Past perfect condition, present would-be result."),
      kp("أو شرط حاضر مع نتيجة ماضية بـ would have.", "Or present condition with a past would-have result."),
      kp("قريب من أمنية الندم بـ wish + ماضٍ تام.", "Close to the past wish with wish + past perfect."),
    ],
    exercises: [
      mcq("u53e1", "أكمل مختلطاً (ماضٍ←حاضر): If I had studied, I ___ a doctor now.", "Complete the mixed (past to present): If I had studied, I ___ a doctor now.", ["would be", "would have be", "will be", "had been"], 0, explainFix2("نتيجة حاضرة ← would be.", "Present result takes would be.")),
      mcq("u53e2", "أكمل عكسياً (حاضر←ماضٍ): If I were rich, I ___ bought a house.", "Complete the reverse (present to past): If I were rich, I ___ bought a house.", ["would have", "will have", "have", "had"], 0, explainFix2("نتيجة ماضية ← would have bought.", "Past result takes would have bought.")),
      fill("u53e3", "أكمل الأمنية: I wish I ___ studied harder.", "Complete the wish: I wish I ___ studied harder.", ["had"], explainFix2("ندم ماضٍ ← wish I had.", "Past regret takes wish I had.")),
      fill("u53e4", "أكمل النتيجة أولاً: She would have passed if she ___ studied.", "Complete result-first: She would have passed if she ___ studied.", ["had"], explainFix2("الشرط الثاني بـ had.", "The condition takes had.")),
      mcq("u53e5", "اختر المختلط الصحيح (ماضٍ←حاضر):", "Choose the correct mixed (past to present):", ["If I had saved money, I would be rich now", "If I had save money, I would have rich now", "If I save money, I would be rich yesterday", "If I had saved money, I will rich now"], 0, explainFix2("had saved ← would be now.", "had saved pairs with would be now.")),
      drag("u53e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["If", "I", "had", "studied,", "I", "would", "have", "passed."], explainFix2("شرط ماضٍ تام ثم نتيجة كاملة.", "Past-perfect condition, then full result.")),
    ],
  }),
  U("u54", 54, "passive", {
    title_ar: "المبني للمجهول: get", title_en: "Get Passive",
    subtitle_ar: "تُرقّي أمس", subtitle_en: "He got promoted",
    level: "B1", minutes: 9, animation_id: "get-passive",
    tags: ["get passive", "got fired", "got promoted", "informal passive"],
    explanation_ar: "المبني للمجهول بـ get شائع في الحديث اليومي ويأتي بدل be غالباً: تلقى ترقية أمس، وفُصل من العمل. وهو أخف وأكثر تفاعلية من be الرسمية.\n\nيصرف get بحسب الزمن كالمعتاد: gets/get/am/is/are مضارعاً، وgot ماضياً، وسيأتي have gotten في الأمريكتين.\n\nانتبه: لا يُستعمل للمجهول العلمي الرسمي؛ be تبقى للأكاديمي. راجع الأمثلة بالأسفل.",
    explanation_en: "The get-passive is common in everyday speech and usually replaces be: He got promoted yesterday, He got fired. It feels lighter and more involved than formal be.\n\nGet conjugates normally by tense: gets/get/am/is/are in the present, got in the past, and have gotten in American English.\n\nNote: it is not used for formal academic passives; be stays for that register. See the examples below.",
    examples: [
      ex("He got promoted yesterday.", "تُرقّي أمس.", "get ماضٍ للمجهول اليومي.", "Past get for the everyday passive."),
      ex("She got fired last week.", "فُصلت من عملها الأسبوع الماضي.", note_fix("get fired تركيب شائع.")),
      ex("I got invited to the party.", arFix("دُعيت إلى الحفلة.")),
      ex("The window got broken.", arFix("كُسرت النافذة.")),
    ],
    key_points: [
      kp("get + تصريف ثالث بدل be يومياً.", "get + participle instead of be in everyday use."),
      kp("يُصرف كالمعتاد: got للماضي.", "Conjugates normally: got for past."),
      kp("أخف من be في الحديث اليومي.", "Lighter than be in daily speech."),
    ],
    exercises: [
      mcq("u54e1", "أكمل: He ___ promoted yesterday.", "Complete: He ___ promoted yesterday.", ["got", "gets", "get", "getting"], 0, explainFix2("ماضٍ يومي ← got promoted.", "Everyday past takes got promoted.")),
      fill("u54e2", "أكمل: She got ___ last week. (فُصلت)", "Complete: She got ___ last week. (fired)", ["fired"], explainFix2("get fired تركيب ثابت.", "get fired is a fixed phrase.")),
      mcq("u54e3", "أكمل مضارعاً: I ___ invited every year.", "Complete in the present: I ___ invited every year.", ["get", "got", "gets yesterday", "gotten yesterday"], 0, explainFix2("مضارع مع I ← get.", "Present with I takes get.")),
      fill("u54e4", "أكمل: The window got ___ yesterday.", "Complete: The window got ___ yesterday.", ["broken"], explainFix2("كُسرت ← got broken.", "Broken takes got broken.")),
      mcq("u54e5", "اختر اليومي الصحيح:", "Choose the correct everyday form:", ["He got promoted", "He got promote yesterday", "He gets promoted yesterday", "He got promotes"], 0, explainFix2("got + تصريف ثالث promoted.", "got + participle promoted.")),
      drag("u54e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "got", "promoted", "yesterday."], explainFix2("got promoted تركيب كامل.", "got promoted is the full form.")),
    ],
  }),
  U("u55", 55, "reported-speech", {
    title_ar: "أفعال تقرير: admit وclaim", title_en: "Reporting Verbs: Admit, Claim, Suggest",
    subtitle_ar: "اعترف وادّعى واقترح", subtitle_en: "Admitted, claimed and suggested",
    level: "B1", minutes: 9, animation_id: "reporting-verbs",
    tags: ["reporting verbs", "admit", "claim", "suggest"],
    explanation_ar: "إلى جانب say وtell توجد أفعال تقرير دقيقة المعنى: admit يعترف، وclaim يدعي، وsuggest يقترح، وagree يوافق.\n\nكلها يتبعها جملة منقولة بـ that غالباً، وطبعاً يحذف في الحديث السريع. النبرة تختلف: claim يشكك، وadmit يعترف بما يدين.\n\nراجع الأمثلة بالأسفل لنبرة كل فعل.",
    explanation_en: "Beyond say and tell there are precise reporting verbs: admit (confess), claim (assert), suggest (propose), and agree (concede).\n\nThey are mostly followed by a that-clause, and that is often dropped in fast speech. The tone differs: claim doubts, admit confesses what incriminates.\n\nSee the examples below for each verb's tone.",
    examples: [
      ex("He admitted that he was late.", arFix("اعترف بأنه متأخر.")),
      ex("She claimed that she was innocent.", arFix("ادعت أنها بريئة.")),
      ex("He suggested that we should leave early.", arFix("اقترح أن نغادر مبكراً.")),
      ex("They agreed that it was a mistake.", arFix("وافقوا على أنه خطأ.")),
    ],
    key_points: [
      kp("admit اعتراف وclaim ادعاء مشكوك.", "admit confesses, claim asserts doubtfully."),
      kp("suggest اقتراح وagree موافقة.", "suggest proposes, agree concedes."),
      kp("غالباً that بعدها وتحذف أحياناً.", "Usually that follows, sometimes dropped."),
    ],
    exercises: [
      mcq("u55e1", "أكمل بالاعتراف: He ___ that he was late.", "Complete with confess: He ___ that he was late.", ["admitted", "claimed", "suggested", "agreed to"], 0, explainFix2("اعتراف متأخر ← admitted.", "Confessing lateness takes admitted.")),
      mcq("u55e2", "أكمل بالادعاء المشكوك: She ___ that she was innocent.", "Complete with the doubtful claim: She ___ that she was innocent.", ["claimed", "admitted", "suggested", "confessed"], 0, explainFix2("ادعاء براءة مشكوك ← claimed.", "A doubtful innocence claim takes claimed.")),
      fill("u55e3", "أكمل بالاقتراح: He suggested that we ___ leave early.", "Complete with the proposal: He suggested that we ___ leave early.", ["should"], explainFix2("اقتراح ← suggest that we should.", "A proposal takes suggest that we should.")),
      fill("u55e4", "أكمل بالموافقة: They agreed ___ it was a mistake.", "Complete with agreement: They agreed ___ it was a mistake.", ["that"], explainFix2("بعد agree تأتي that.", "that follows agree.")),
      mcq("u55e5", "اختر نبرة الاعتراف الصحيحة:", "Choose the correct confession tone:", ["He admitted that he broke it", "He suggested that he broke it", "He claimed that he broke it yesterday", "He agreed to broke it"], 0, explainFix2("اعتراف بكسر ← admitted.", "Confessing a break takes admitted.")),
      drag("u55e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["He", "admitted", "that", "he", "was", "late."], explainFix2("admit ثم that ثم الجملة المنقولة.", "admit, then that, then the reported clause.")),
    ],
  }),
  U("u56", 56, "questions", {
    title_ar: "أسئلة الاختيار", title_en: "Alternative Questions",
    subtitle_ar: "شاي أم قهوة؟", subtitle_en: "Tea or coffee?",
    level: "A2", minutes: 8, animation_id: "choice-questions",
    tags: ["choice questions", "or", "alternatives", "short answers"],
    explanation_ar: "سؤال الاختيار يعرض بديلين بـ or ويطلب اختيار واحد منهما: هل تريد الشاي أم القهوة؟\n\nنبرته صاعدة في البديل الأول وهابطة في الثاني، والجواب يكون باختيار أحد البديلين لا بـ نعم ولا.\n\nانتبه: لا تُستخدم أداة نعم ولا هنا أبداً. راجع الأمثلة بالأسفل.",
    explanation_en: "A choice question offers two alternatives with or and asks for one of them: Do you want tea or coffee?\n\nIts intonation rises on the first alternative and falls on the second, and the answer picks one alternative, never yes or no.\n\nNote: yes/no auxiliaries are never used here. See the examples below.",
    examples: [
      ex("Do you want tea or coffee?", arFix("هل تريد الشاي أم القهوة؟")),
      ex("Is she American or British?", arFix("هل هي أمريكية أم بريطانية؟")),
      ex("Should we stay or go?", arFix("هل نبقى أم نذهب؟")),
      ex("Walk or drive?", arFix("مشياً أم قيادةً؟")),
    ],
    key_points: [
      kp("بديلان بـ or واختيار واحد مطلوب.", "Two alternatives with or, one choice required."),
      kp("الجواب بالبديل لا بنعم ولا.", "Answers pick an alternative, not yes/no."),
      kp("نبرة صاعدة ثم هابطة.", "Rising then falling intonation."),
    ],
    exercises: [
      mcq("u56e1", "أكمل بالاختيار: Do you want tea ___ coffee?", "Complete the choice: Do you want tea ___ coffee?", ["or", "and", "but", "so"], 0, explainFix2("بديلان ← or.", "Alternatives take or.")),
      mcq("u56e2", "أكمل: Is she American ___ British?", "Complete: Is she American ___ British?", ["or", "and", "because", "when"], 0, explainFix2("اختيار جنسية ← or.", "A nationality choice takes or.")),
      fill("u56e3", "أكمل الجواب بالبديل: Tea or coffee? — Coffee, ___.", "Complete with the alternative answer: Tea or coffee? — Coffee, ___.", ["please"], explainFix2("اختيار مهذب ← please.", "A polite choice adds please.")),
      fill("u56e4", "أكمل: Should we stay ___ go?", "Complete: Should we stay ___ go?", ["or"], explainFix2("بقاء أو ذهاب ← or.", "Stay or go takes or.")),
      mcq("u56e5", "اختر جواب الاختيار الصحيح لسؤال tea or coffee?:", "Choose the correct answer to a tea-or-coffee question:", ["Tea, please", "Yes, I do", "No, I don't", "I am tea"], 0, explainFix2("الجواب يختار بديلاً: Tea.", "Choices answer with an alternative: Tea.")),
      drag("u56e6", "رتّب الكلمات لتكوين سؤال صحيح.", "Put the words in order to make a correct question.", ["Do", "you", "want", "tea", "or", "coffee?"], explainFix2("or بين البديلين في النهاية.", "or sits between the two alternatives.")),
    ],
  }),
  U("u57", 57, "ing-to", {
    title_ar: "أفعال مع -ing من قائمة", title_en: "Verbs Followed by -Ing",
    subtitle_ar: "فكّر واقترح ومانع", subtitle_en: "Consider, suggest and mind",
    level: "B1", minutes: 9, animation_id: "ing-verbs",
    tags: ["gerund list", "consider", "suggest", "mind avoid"],
    explanation_ar: "قائمة أفعال لا تقبل إلا -ing بعدها: يفكر في، ويقترح، ويمانع، ويتجنب، وينهي، ويستمر في.\n\nاحفظها كوحدات مع صيغتها: اقترح مغادرة، وفكر في الانتقال. راجع الأمثلة بالأسفل للقائمة العملية.",
    explanation_en: "A list of verbs takes only -ing after them: consider, suggest, mind, avoid, finish, and keep.\n\nLearn them as units with their form: suggest leaving, consider moving. See the examples below for the practical list.",
    examples: [
      ex("I suggest taking a taxi.", arFix("أقترح ركوب سيارة أجرة.")),
      ex("We are considering moving to Cairo.", arFix("نفكر في الانتقال إلى القاهرة.")),
      ex("Do you mind closing the door?", arFix("هل تمانع إغلاق الباب؟")),
      ex("He avoided answering the question.", arFix("تجنب الإجابة عن السؤال.")),
    ],
    key_points: [
      kp("suggest وconsider وmind يتبعها -ing.", "suggest, consider and mind take -ing."),
      kp("avoid وfinish وkeep يتبعها -ing أيضاً.", "avoid, finish and keep also take -ing."),
      kp("بعدها فعل بـ ing مباشرة بلا to.", "Directly verb-ing after them, no to."),
    ],
    exercises: [
      mcq("u57e1", "أكمل: I suggest ___ a taxi.", "Complete: I suggest ___ a taxi.", ["taking", "to take", "take", "takes"], 0, explainFix2("suggest + -ing: taking.", "suggest + ing: taking.")),
      mcq("u57e2", "أكمل: Do you mind ___ the door?", "Complete: Do you mind ___ the door?", ["closing", "to close", "close", "closes"], 0, explainFix2("mind + -ing: closing.", "mind + ing: closing.")),
      fill("u57e3", "أكمل: We are considering ___ to Cairo.", "Complete: We are considering ___ to Cairo.", ["moving"], explainFix2("consider + -ing: moving.", "consider + ing: moving.")),
      fill("u57e4", "أكمل: He avoided ___ the question.", "Complete: He avoided ___ the question.", ["answering"], explainFix2("avoid + -ing: answering.", "avoid + ing: answering.")),
      mcq("u57e5", "اختر الصحيح بعد mind:", "Choose the correct after mind:", ["mind closing", "mind to close", "mind close door", "mind closes"], 0, explainFix2("mind closing هي الصيغة الوحيدة.", "mind closing is the only form.")),
      drag("u57e6", "رتّب الكلمات لتكوين جملة صحيحة.", "Put the words in order to make a correct sentence.", ["I", "suggest", "taking", "a", "taxi."], explainFix2("suggest ثم -ing مباشرة.", "suggest then the -ing form directly.")),
    ],
  }),
];

/** دوال مساعدة للصيغ المختصرة أعلاه */
function explainFix2(ar, en) { return [ar, en]; }
function note_fix(s) { return s; }
function arFix(s) { return s; }

const PATCHED = NEW_UNITS.map((u) => {
  (u.examples || []).forEach((e) => {
    if (e.note_fix) { e.note_ar = e.note_fix; delete e.note_fix; }
    if (e.arFix) { e.ar = e.arFix; delete e.arFix; }
  });
  return u;
});

const existing = new Map(data.units.map((u) => [u.id, u]));
for (const unit of PATCHED) {
  if (existing.has(unit.id)) console.log(`${unit.id} موجودة — تخطي`);
  else { data.units.push(unit); console.log(`${unit.id} أُضيفت`); }
}
data.units.sort((a, b) => a.order - b.order);
writeFileSync(PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("units total:", data.units.length);
