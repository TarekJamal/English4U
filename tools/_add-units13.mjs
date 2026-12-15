/* دفعة الوحدات العاشرة: phrasal-verbs x16 (u132-u147) — تُكمل النطاقات الأصلية */
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "data/units.json";
const SECTIONS_PATH = "data/sections.json";
const data = JSON.parse(readFileSync(PATH, "utf8"));

const blank = (sentence, phrase) => {
  const esc = phrase.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return sentence.replace(new RegExp(esc, "i"), "___");
};

/* [anim, titleAr, titleEn, themeAr, themeEn, extraNote?, verbs: [v, ar, s1, s1ar, s2, s2ar][]] */
const THEMES = [
  ["routines-two", "روتينك اليومي", "Your Daily Routine", "الروتين اليومي", "daily routines", "", [
    ["wake up", "يستيقظ", "I wake up at six every day.", "أستيقظ في السادسة كل يوم.", "Please wake up now, it is late.", "استيقظ الآن من فضلك، تأخر الوقت."],
    ["get up", "ينهض من الفراش", "We get up quickly in the morning.", "ننهض بسرعة في الصباح.", "He will get up early tomorrow.", "سينهض مبكراً غداً."],
    ["dress up", "يرتدي ملابس أنيقة", "They dress up for the wedding party.", "يرتدون ملابس أنيقة لحفلة الزفاف.", "Please dress up for the meeting.", "ارتدِ ملابس أنيقة للاجتماع من فضلك."],
    ["hang up", "ينهي المكالمة", "Please hang up the phone now.", "أنهِ المكالمة الآن من فضلك.", "She will hang up after the call.", "ستنهي المكالمة بعد النداء."],
  ]],
  ["communication-phrasals", "كلام على الهاتف", "Talk on the Phone", "التواصل والمكالمات", "communication and calls", "", [
    ["call back", "يعاود الاتصال", "I will call back after lunch.", "سأعاود الاتصال بعد الغداء.", "Please call back tomorrow morning.", "عاود الاتصال غداً صباحاً من فضلك."],
    ["speak up", "يتحدث بصوت أعلى", "Please speak up, I cannot hear you.", "تحدث بصوت أعلى من فضلك، لا أسمعك.", "You must speak up in class.", "يجب أن تتحدث بصوت أعلى في الصف."],
    ["write down", "يدوّن", "I write down the address carefully.", "أدوّن العنوان بعناية.", "We write down every new word.", "ندوّن كل كلمة جديدة."],
    ["hang on", "ينتظر على الهاتف", "Please hang on a moment.", "انتظر لحظة على الهاتف من فضلك.", "Hang on, I am coming now.", "انتظر، آتٍ الآن."],
  ]],
  ["travel-phrasals", "على الطريق", "On the Road", "السفر والتنقل", "travel and movement", "", [
    ["set off", "ينطلق", "We set off early in the morning.", "انطلقنا مبكراً في الصباح.", "They will set off after breakfast.", "سينطلقون بعد الإفطار."],
    ["get on", "يركب وسيلة نقل", "Please get on the bus now.", "اركب الحافلة الآن من فضلك.", "We get on the train at noon.", "نركب القطار ظهراً."],
    ["get off", "ينزل من وسيلة نقل", "We get off at the next station.", "ننزل في المحطة التالية.", "Please get off here, this is our stop.", "انزل هنا من فضلك، هذه محطتنا."],
    ["check in", "يسجّل الوصول", "We check in at the hotel desk.", "نسجّل الوصول عند مكتب الفندق.", "Please check in one hour early.", "سجّل الوصول قبل ساعة من فضلك."],
  ]],
  ["home-phrasals", "في البيت", "Around the House", "أفعال البيت اليومية", "everyday home actions", "", [
    ["switch on", "يشغّل", "Please switch on the light.", "شغّل النور من فضلك.", "I switch on the fan every night.", "أشغّل المروحة كل ليلة."],
    ["clean up", "يرتّب وينظّف", "We clean up the kitchen after dinner.", "ننظّف المطبخ بعد العشاء.", "Please clean up your room now.", "رتّب غرفتك الآن من فضلك."],
    ["tidy up", "يرتّب", "She will tidy up the desk later.", "سترتب المكتب لاحقاً.", "They tidy up every Friday afternoon.", "يرتبون كل جمعة بعد الظهر."],
    ["lock up", "يقفل بإحكام", "Please lock up before you leave.", "أقفل بإحكام قبل أن تغادر من فضلك.", "We lock up the house at night.", "نقفل البيت بإحكام ليلاً."],
  ]],
  ["work-phrasals", "أفعال العمل", "Working Verbs", "أفعال مكان العمل", "workplace actions", "", [
    ["carry out", "ينفّذ", "They carry out the plan carefully.", "ينفّذون الخطة بعناية.", "We will carry out the first step.", "سننفّذ الخطوة الأولى."],
    ["put off", "يؤجّل", "Please do not put off the meeting.", "لا تؤجّل الاجتماع من فضلك.", "We put off the trip until Friday.", "نؤجل الرحلة حتى الجمعة."],
    ["set up", "يجهّز ويؤسس", "They set up a small office here.", "جهّزوا مكتباً صغيراً هنا.", "We set up the computer yesterday.", "جهّزنا الحاسوب أمس."],
    ["see to", "يتولى ويهتم بـ", "I will see to the broken door.", "سأتولى أمر الباب المكسور.", "Please see to the emails today.", "تولَّ أمر البريد اليوم من فضلك."],
  ]],
  ["health-phrasals", "صحتك أولاً", "Health First", "أفعال الصحة والعناية", "health and care actions", "", [
    ["get over", "يتعافى من", "He will get over the flu soon.", "سيتعافى من الإنفلونزا قريباً.", "She cannot get over the cold yet.", "لم تتعافَ من البرد بعد."],
    ["work out", "يتمرن", "I work out at the gym every morning.", "أتمرن في الصالة كل صباح.", "They work out together on Sundays.", "يتمرنان معاً أيام الأحد."],
    ["cut down on", "يقلل من", "Please cut down on sugar every day.", "قلّل من السكر كل يوم من فضلك.", "We cut down on coffee this week.", "قللنا القهوة هذا الأسبوع."],
    ["look after", "يعتني بـ", "They look after their grandmother daily.", "يعتنيان بجدتهما يومياً.", "Please look after the baby carefully.", "اعتنِ بالطفل بعناية من فضلك."],
  ]],
  ["money-phrasals", "مالك في جيبك", "Money Matters", "الأفعال المالية", "money actions", "", [
    ["pay back", "يردّ الدين", "I will pay back the money tomorrow.", "سأردّ المال غداً.", "Please pay back your friend soon.", "ردّ دين صديقك قريباً من فضلك."],
    ["save up", "يدّخر", "We save up for a new car.", "ندّخر لسيارة جديدة.", "They save up every month.", "يدّخرون كل شهر."],
    ["pay off", "يسدد كاملاً", "He will pay off the loan this year.", "سيسدد القرض كاملاً هذا العام.", "We pay off the debt slowly.", "نسدد الدين ببطء."],
    ["take out", "يخرج/يقترض", "She will take out a small loan.", "ستقترض مبلغاً صغيراً.", "Please take out some cash now.", "اسحب بعض النقود الآن من فضلك."],
  ]],
  ["relationship-phrasals", "بيننا وبينهم", "Between Us", "أفعال العلاقات", "relationship actions", "", [
    ["get along", "يتوافق", "They get along very well together.", "يتوافقان جيداً معاً.", "We get along with our neighbors.", "نتوافق مع جيراننا."],
    ["fall out", "يتشاجر", "They fall out over small things often.", "يتشاجران على أمور صغيرة دائماً.", "Please do not fall out with your sister.", "لا تتشاجر مع أختك من فضلك."],
    ["make up", "يتصالح", "They make up after every quarrel.", "يتصالحان بعد كل شجار.", "Please make up with your friend today.", "تصالح مع صديقك اليوم من فضلك."],
    ["split up", "ينفصل", "The band will split up next year.", "ستنفصل الفرقة العام المقبل.", "They split up after three years.", "انفصلوا بعد ثلاث سنوات."],
  ]],
  ["time-phrasals", "الوقت يمضي", "Time Flies", "أفعال الوقت والإسراع", "time and hurrying actions", "", [
    ["run out of", "ينفد من", "We run out of time every morning.", "ينفد وقتنا كل صباح.", "They run out of water today.", "ينفد ماؤهم اليوم."],
    ["hurry up", "يسرع", "Please hurry up, the bus is leaving.", "أسرع من فضلك، الحافلة تغادر.", "We must hurry up now.", "يجب أن نسرع الآن."],
    ["catch up with", "يلحق بـ", "I must catch up with the class notes.", "يجب أن ألحق بملاحظات الصف.", "Please catch up with your homework today.", "الحق بواجبك اليوم من فضلك."],
    ["slow down", "يبطئ", "Please slow down, the road is wet.", "أبطئ من فضلك، الطريق مبلل.", "We slow down near the school.", "نبطئ قرب المدرسة."],
  ]],
  ["weather-phrasals", "سماء متغيرة", "Changing Skies", "أفعال الطقس", "weather actions", "", [
    ["clear up", "تصفو السماء", "The sky will clear up after rain.", "ستصفو السماء بعد المطر.", "It may clear up this afternoon.", "قد تصفو بعد ظهر اليوم."],
    ["calm down", "تهدأ", "The wind will calm down at night.", "ستهدأ الرياح ليلاً.", "The storm may calm down soon.", "قد تهدأ العاصفة قريباً."],
    ["blow over", "تمر وتنتهي", "The storm will blow over by morning.", "ستمر العاصفة بحلول الصباح.", "The rain may blow over quickly.", "قد يمر المطر بسرعة."],
    ["warm up", "يدفأ الطقس", "The weather will warm up tomorrow.", "سيدفأ الطقس غداً.", "It may warm up this weekend.", "قد يدفأ الجو في نهاية الأسبوع."],
  ]],
  ["business-phrasals", "في الاجتماعات", "In Meetings", "أفعال الاجتماعات والأعمال", "meeting and business actions", "", [
    ["bring up", "يطرح موضوعاً", "Please bring up the budget today.", "اطرح موضوع الميزانية اليوم من فضلك.", "We bring up old problems often.", "نطرح المشاكل القديمة دائماً."],
    ["expand on", "يتوسع في الشرح", "Please expand on your first idea.", "توسّع في فكرتك الأولى من فضلك.", "He will expand on the plan later.", "سيتوسع في الخطة لاحقاً."],
    ["come up with", "يتوصل إلى فكرة", "We must come up with a new plan.", "يجب أن نتوصل إلى خطة جديدة.", "They come up with good ideas daily.", "يتوصلون إلى أفكار جيدة يومياً."],
    ["go over", "يراجع", "Please go over the report carefully.", "راجع التقرير بعناية من فضلك.", "We go over the numbers together.", "نراجع الأرقام معاً."],
  ]],
  ["emotion-phrasals", "مشاعرنا اليومية", "Everyday Feelings", "أفعال المشاعر", "feeling actions", "", [
    ["cheer up", "يرفع معنوياته", "A good story will cheer up everyone.", "قصة جيدة سترفع معنويات الجميع.", "Please cheer up after today.", "ارفع معنوياتك بعد اليوم من فضلك."],
    ["calm down", "يهدأ", "Please calm down and breathe slowly.", "اهدأ وتنفس ببطء من فضلك.", "You must calm down before speaking.", "يجب أن تهدأ قبل الكلام."],
    ["break down", "ينهار", "He may break down under pressure.", "قد ينهار تحت الضغط.", "She will break down if she fights alone.", "ستنهار إن قاتلت وحدها."],
    ["light up", "يشرق وجهه", "Her face will light up with joy.", "سيشرق وجهها بالفرح.", "His eyes light up at good news.", "تشرق عيناه عند الخبر السعيد."],
  ]],
  ["separable-mastery", "افصل بينهما", "Split Them Apart", "الأفعال المركبة المنفصلة", "separable phrasal verbs", "مع الضمائر (it/them) ينفصل الفعل المركب دائماً في المنتصف: turn it off.", [
    ["turn off", "يطفئ", "Please turn off the light.", "أطفئ النور من فضلك.", "I turn off the radio every night.", "أطفئ الراديو كل ليلة."],
    ["put on", "يرتدي", "Please put on your coat.", "ارتدِ معطفك من فضلك.", "We put on our shoes quickly.", "نرتدي أحذيتنا بسرعة."],
    ["take off", "يخلع", "Please take off your shoes.", "اخلع حذاءك من فضلك.", "They take off their coats at home.", "يخلعون معاطفهم في البيت."],
    ["pick up", "يلتقط/يأخذ", "Please pick up the book.", "التقط الكتاب من فضلك.", "He will pick up his bag.", "سيلتقط حقيبته."],
  ]],
  ["idioms-two", "تعبيرات اصطلاحية", "Idiomatic Expressions", "التعبيرات الاصطلاحية", "idiomatic expressions", "", [
    ["break the ice", "يكسر الجليد الاجتماعي", "A short game will break the ice today.", "لعبة قصيرة ستكسر الجليد الاجتماعي اليوم.", "They break the ice with a funny story.", "يكسرون الجليد بقصة مضحكة."],
    ["hit the books", "يذاكر بجد", "I will hit the books before the exam.", "سأذاكر بجد قبل الامتحان.", "We hit the books every evening.", "نذاكر بجد كل مساء."],
    ["spill the beans", "يفشي السر", "Please do not spill the beans today.", "لا تفشِ السر اليوم من فضلك.", "He will spill the beans about the surprise.", "سيفشي سر المفاجأة."],
    ["once in a blue moon", "نادراً ما", "We meet once in a blue moon here.", "نلتقي هنا نادراً ما.", "It rains once in a blue moon here.", "تمطر هنا نادراً ما."],
  ]],
  ["discussion-phrasals", "لنناقش الأمر", "Let's Discuss It", "أفعال النقاش", "discussion actions", "", [
    ["point out", "يشير إلى", "Please point out the main mistake.", "أشر إلى الخطأ الرئيسي من فضلك.", "She will point out every detail.", "ستشير إلى كل تفصيلة."],
    ["look into", "يحقق في", "We must look into the problem today.", "يجب أن نحقق في المشكلة اليوم.", "They look into every complaint carefully.", "يحققون في كل شكوى بعناية."],
    ["talk over", "يناقش", "Let us talk over the new plan.", "لنناقش الخطة الجديدة.", "We talk over the results every week.", "نناقش النتائج كل أسبوع."],
    ["bring up", "يطرح موضوعاً", "Please bring up the price question.", "اطرح سؤال السعر من فضلك.", "He will bring up the travel plan.", "سيطرح خطة السفر."],
  ]],
  ["phrasal-review", "مراجعة الأفعال المركبة", "Phrasal Verbs Review", "مراجعة أفعال مركبة", "a phrasal-verbs review", "", [
    ["find out", "يكتشف", "We will find out the truth soon.", "سنكتشف الحقيقة قريباً.", "Please find out the bus time.", "اكتشف موعد الحافلة من فضلك."],
    ["run out of", "ينفد من", "The car may run out of fuel.", "قد ينفد وقود السيارة.", "We run out of bread every week.", "ينفد خبزنا كل أسبوع."],
    ["look forward to", "يتطلع إلى", "I look forward to seeing you soon.", "أتطلع إلى رؤيتك قريباً.", "We look forward to the summer holiday.", "نتطلع إلى عطلة الصيف."],
    ["give up", "يتخلى عن", "He will give up smoking this year.", "سيتخلى عن التدخين هذا العام.", "Please do not give up now.", "لا تستسلم الآن من فضلك."],
  ]],
];

const existing = new Map(data.units.map((u) => [u.id, u]));
THEMES.forEach((t, idx) => {
  const [anim, titleAr, titleEn, themeAr, themeEn, note, verbs] = t;
  const order = 132 + idx;
  const id = `u${order}`;
  if (existing.has(id)) { console.log(`${id} موجودة — تخطي`); return; }
  const [v0, a0, s10, s10ar] = verbs[0];
  const vs = verbs.map((v) => v[0]).join("، ");
  const unit = {
    id, order, section: "phrasal-verbs",
    title_ar: titleAr, title_en: titleEn,
    subtitle_ar: verbs[0][3], subtitle_en: verbs[0][2],
    level: "B1", minutes: 9, animation_id: anim,
    tags: [anim, "phrasal verbs", "phrasal"],
    explanation_ar: `في ${themeAr} أربعة أفعال مركبة شائعة: ${vs}. لاحظ أن الحرف يغير معنى الفعل كاملاً، ولا يُترجم كلمة كلمة.\n\n${note ? note + "\n\n" : ""}راجع الأمثلة بالأسفل وجرّب كل فعل في جملتك الخاصة.`,
    explanation_en: `In ${themeEn} there are four common phrasal verbs: ${verbs.map((v) => v[0]).join(", ")}. The particle changes the whole meaning, so never translate word by word.\n\n${note ? "With pronouns (it/them) the phrasal verb always splits in the middle: turn it off.\n\n" : ""}See the examples below and try each verb in your own sentence.`,
    examples: verbs.map((v) => ({ en: v[2], ar: v[3], note_ar: `${v[0]} = ${v[1]}.`, note_en: `${v[0]} means ${v[1]}.` })),
    key_points: [
      { ar: `${verbs[0][0]} تعني «${verbs[0][1]}».`, en: `${verbs[0][0]} means ${verbs[0][1]}.` },
      { ar: `${verbs[1][0]} تعني «${verbs[1][1]}».`, en: `${verbs[1][0]} means ${verbs[1][1]}.` },
      { ar: "الحرف جزء من المعنى ولا يُترجم وحده.", en: "The particle is part of the meaning, never translated alone." },
    ],
    exercises: [
      { id: `${id}e1`, type: "mcq", prompt_ar: `أكمل بـ ${a0}: ${blank(s10, v0)}`, prompt_en: `Complete with ${a0}: ${blank(s10, v0)}`, options: verbs.map((v) => v[0]), answer: 0, explain_ar: `${v0} تعني «${a0}».`, explain_en: `${v0} means ${a0}.` },
      { id: `${id}e2`, type: "mcq", prompt_ar: `ما معنى «${verbs[1][0]}»؟`, prompt_en: `What does "${verbs[1][0]}" mean?`, options: [verbs[1][1], verbs[0][1], verbs[2][1], verbs[3][1]], answer: 0, explain_ar: `${verbs[1][0]} تعني «${verbs[1][1]}».`, explain_en: `${verbs[1][0]} means ${verbs[1][1]}.` },
      { id: `${id}e3`, type: "fill", prompt_ar: `أكمل بالفعل المركب: ${blank(verbs[1][4], verbs[1][0])}`, prompt_en: `Complete with the phrasal verb: ${blank(verbs[1][4], verbs[1][0])}`, answers: [verbs[1][0]], explain_ar: `${verbs[1][0]} تعني «${verbs[1][1]}».`, explain_en: `${verbs[1][0]} means ${verbs[1][1]}.` },
      { id: `${id}e4`, type: "fill", prompt_ar: `أكمل بالفعل المركب: ${blank(verbs[2][4], verbs[2][0])}`, prompt_en: `Complete with the phrasal verb: ${blank(verbs[2][4], verbs[2][0])}`, answers: [verbs[2][0]], explain_ar: `${verbs[2][0]} تعني «${verbs[2][1]}».`, explain_en: `${verbs[2][0]} means ${verbs[2][1]}.` },
      { id: `${id}e5`, type: "mcq", prompt_ar: `اختر الجملة الصحيحة بـ «${verbs[3][0]}» (${verbs[3][1]}):`, prompt_en: `Choose the correct sentence with "${verbs[3][0]}" (${verbs[3][1]}):`, options: [verbs[3][2], blank(verbs[3][2], verbs[3][0]).replace("___", verbs[0][0]), blank(verbs[3][2], verbs[3][0]).replace("___", verbs[2][0]), verbs[3][2].split(" ").reverse().join(" ")], answer: 0, explain_ar: `الجملة الصحيحة تستعمل ${verbs[3][0]}.`, explain_en: `The correct sentence uses ${verbs[3][0]}.` },
      { id: `${id}e6`, type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: s10.split(/\s+/).filter(Boolean), explain_ar: `${v0} تركيب كامل مع بقية الجملة.`, explain_en: `${v0} fits the full sentence.` },
    ],
  };
  data.units.push(unit);
  console.log(`${id} أُضيفت (${anim})`);
});

data.units.sort((a, b) => a.order - b.order);
writeFileSync(PATH, JSON.stringify(data, null, 2) + "\n", "utf8");
console.log("units total:", data.units.length);

/* إعادة حساب نطاقات الأقسام من الترتيب الفعلي */
const sectionsDoc = JSON.parse(readFileSync(SECTIONS_PATH, "utf8"));
const bySection = new Map();
for (const u of data.units) {
  if (!bySection.has(u.section)) bySection.set(u.section, []);
  bySection.get(u.section).push(u.order);
}
for (const s of sectionsDoc.sections) {
  const orders = bySection.get(s.id) || [];
  if (!orders.length) continue;
  const min = Math.min(...orders), max = Math.max(...orders);
  s.range = min === max ? String(min) : `${min}–${max}`;
}
writeFileSync(SECTIONS_PATH, JSON.stringify(sectionsDoc, null, 2) + "\n", "utf8");
console.log("sections ranges recomputed");
