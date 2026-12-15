/* دفعة الوحدات الرابعة: وحدة جديدة لكل قسم (34-46) + تحديث نطاقات الأقسام للأرقام الفعلية */
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "data/units.json";
const SECTIONS_PATH = "data/sections.json";
const data = JSON.parse(readFileSync(PATH, "utf8"));

const U = (id, order, section, o) => ({ id, order, section, ...o });

const NEW_UNITS = [
  U("u34", 34, "present-past", {
    title_ar: "ظروف التكرار", title_en: "Adverbs of Frequency",
    subtitle_ar: "always وusually وnever", subtitle_en: "always, usually and never",
    level: "A2", minutes: 8, animation_id: "frequency",
    tags: ["frequency", "always", "usually", "present simple"],
    explanation_ar: "ظروف التكرار تقول كم مرة يحدث الفعل غالباً: دائماً، عادةً، أحياناً، نادراً، أبداً. وتأتي قبل الفعل الأساسي مباشرة: I always drink tea.\n\nانتبه: مع فعل be تأتي الظروف بعد be لا قبله. راجع الأمثلة بالأسفل لموضع كل ظرف.",
    explanation_en: "Frequency adverbs say how often an action usually happens: always, usually, sometimes, rarely, never. They come right before the main verb: I always drink tea.\n\nNote: with the verb be, adverbs come after be, not before. See the examples below for each adverb's position.",
    examples: [
      { en: "I always drink tea in the morning.", ar: "أشرب الشاي دائماً في الصباح.", note_ar: "always قبل الفعل.", note_en: "always before the verb." },
      { en: "She usually walks to work.", ar: "هي تمشي عادةً إلى العمل.", note_ar: "usually قبل walk.", note_en: "usually before walk." },
      { en: "He is never late.", ar: "هو لا يتأخر أبداً.", note_ar: "بعد be وليس قبلها.", note_en: "After be, not before it." },
      { en: "We sometimes play football.", ar: "أحياناً نلعب كرة القدم.", note_ar: "sometimes قبل الفعل.", note_en: "sometimes before the verb." },
    ],
    key_points: [
      { ar: "الظرف قبل الفعل الأساسي: always drink.", en: "The adverb comes before the main verb: always drink." },
      { ar: "بعد be مباشرة: is never late.", en: "Right after be: is never late." },
      { ar: "الترتيب تنازلياً: always←never.", en: "Descending order: always to never." },
    ],
    exercises: [
      { id: "u34e1", type: "mcq", prompt_ar: "أكمل: I ___ drink tea in the morning.", prompt_en: "Complete: I ___ drink tea in the morning.", options: ["always", "am always", "always am", "does always"], answer: 0, explain_ar: "always قبل الفعل drink مباشرة.", explain_en: "always comes right before drink." },
      { id: "u34e2", type: "mcq", prompt_ar: "أكمل: He ___ never late.", prompt_en: "Complete: He ___ never late.", options: ["is", "does", "be", "are"], answer: 0, explain_ar: "الظرف بعد be: is never.", explain_en: "The adverb follows be: is never." },
      { id: "u34e3", type: "fill", prompt_ar: "أكمل بظرف التكرار: We ___ play football on Fridays. (عادةً)", prompt_en: "Complete with a frequency adverb: We ___ play football on Fridays. (usually)", answers: ["usually"], explain_ar: "عادةً ← usually قبل play.", explain_en: "usually comes before play." },
      { id: "u34e4", type: "fill", prompt_ar: "أكمل بالنفي المطلق: She is ___ late. (أبداً)", prompt_en: "Complete with the absolute negative: She is ___ late. (never)", answers: ["never"], explain_ar: "بعد is يأتي never.", explain_en: "never follows is." },
      { id: "u34e5", type: "mcq", prompt_ar: "اختر الصحيح: They always are ready.", prompt_en: "Choose the correct one: They always are ready.", options: ["They are always ready", "They always ready", "They are ready always is", "Always they are ready"], answer: 0, explain_ar: "بعد be: are always ready.", explain_en: "After be: are always ready." },
      { id: "u34e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["I", "always", "drink", "tea."], explain_ar: "always بين الفاعل والفعل.", explain_en: "always sits between subject and verb." },
    ],
  }),
  U("u35", 35, "present-perfect-past", {
    title_ar: "الخبرات: ever وnever", title_en: "Experiences: Ever and Never",
    subtitle_ar: "هل جربت من قبل؟", subtitle_en: "Have you ever tried it?",
    level: "B1", minutes: 9, animation_id: "experiences",
    tags: ["ever", "never", "experiences", "present perfect"],
    explanation_ar: "المضارع التام يحكي عن خبرات حياتية بلا وقت محدد: Have you ever tried sushi? والإجابة المختصرة بنعم أو لا فقط.\n\nكلمة ever تأتي في السؤال، وnever في النفي والإجابة السلبية: I have never flown. وbefore تعني من قبل، وalready للمتوقع الحدوث أصلاً.\n\nلا نذكر وقتاً محدداً مع ever أبداً؛ لو ذُكر وقت صار الماضي البسيط هو الصحيح. راجع الأمثلة بالأسفل.",
    explanation_en: "The present perfect tells life experiences with no specific time: Have you ever tried sushi? The short answer is just yes or no.\n\nEver goes in questions, never in negatives and negative answers: I have never flown. Before means previously, and already means earlier than expected.\n\nNever mention a specific time with ever; if a time is mentioned, the past simple is correct. See the examples below.",
    examples: [
      { en: "Have you ever tried sushi?", ar: "هل جرّبت السوشي من قبل؟", note_ar: "ever في السؤال بلا وقت محدد.", note_en: "ever in a question, no specific time." },
      { en: "I have never flown.", ar: "لم أطف أبداً.", note_ar: "never في النفي.", note_en: "never in the negative." },
      { en: "She has already finished.", ar: "هي أنهت بالفعل.", note_ar: "already للمتوقع أصلاً.", note_en: "already for earlier than expected." },
      { en: "Have you been to Cairo before?", ar: "هل ذهبت إلى القاهرة من قبل؟", note_ar: "before تعني من قبل.", note_en: "before means previously." },
    ],
    key_points: [
      { ar: "ever في الأسئلة عن الخبرات.", en: "ever in experience questions." },
      { ar: "never للنفي الكامل للخبرة.", en: "never for a complete lack of experience." },
      { ar: "لا وقت محدد مع ever أبداً.", en: "Never a specific time with ever." },
      { ar: "already للإنجاز المبكر المتوقع.", en: "already for early completion." },
    ],
    exercises: [
      { id: "u35e1", type: "mcq", prompt_ar: "أكمل سؤال خبرة: Have you ___ tried sushi?", prompt_en: "Complete the experience question: Have you ___ tried sushi?", options: ["ever", "never", "already", "yet"], answer: 0, explain_ar: "في السؤال عن الخبرة ← ever.", explain_en: "Experience questions take ever." },
      { id: "u35e2", type: "mcq", prompt_ar: "أكمل بالنفي: I have ___ flown.", prompt_en: "Complete the negative: I have ___ flown.", options: ["ever", "never", "already", "before"], answer: 1, explain_ar: "نفي الخبرة تماماً ← never.", explain_en: "A total lack of experience takes never." },
      { id: "u35e3", type: "fill", prompt_ar: "أكمل: She has ___ finished her work. (بالفعل)", prompt_en: "Complete: She has ___ finished her work. (already)", answers: ["already"], explain_ar: "إنجاز مبكر متوقع ← already.", explain_en: "Early completion takes already." },
      { id: "u35e4", type: "fill", prompt_ar: "أكمل: Have you been to Cairo ___?", prompt_en: "Complete: Have you been to Cairo ___?", answers: ["before"], explain_ar: "من قبل في السؤال ← before.", explain_en: "Previously in a question takes before." },
      { id: "u35e5", type: "mcq", prompt_ar: "اختر الصحيح لخبرة بلا وقت: I ___ seen this film yesterday.", prompt_en: "Choose for a timeless experience: I ___ seen this film yesterday.", options: ["have saw", "saw", "have seen", "seen"], answer: 2, explain_ar: "مع yesterday نختار الماضي البسيط saw.", explain_en: "With yesterday we choose the past simple saw." },
      { id: "u35e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين سؤال صحيح.", prompt_en: "Put the words in order to make a correct question.", tokens: ["Have", "you", "ever", "tried", "sushi?"], explain_ar: "ever بين المساعد والفعل الثالث.", explain_en: "ever sits between auxiliary and participle." },
    ],
  }),
  U("u36", 36, "future", {
    title_ar: "المستقبل المستمر", title_en: "Future Continuous",
    subtitle_ar: "ماذا ستكون تفعل؟", subtitle_en: "What will you be doing?",
    level: "B1", minutes: 9, animation_id: "future-continuous",
    tags: ["future continuous", "will be doing", "arrangements"],
    explanation_ar: "المستقبل المستمر يصف حدثاً سيكون جارياً في لحظة محددة بالمستقبل: At nine tomorrow, I will be working.\n\nتركيبه: will be + فعل-ing. ويُستعمل أيضاً للخطط المؤكدة بلا قرار لحظي، ولأسئلة مهذبة عن الخطط: Will you be using your car tonight?\n\nانتبه: لا يُستعمل للمستقبل البعيد المجهول التوقيت مثل will البسيطة.",
    explanation_en: "The future continuous describes an action in progress at a specific future moment: At nine tomorrow, I will be working.\n\nIts form is will be + verb-ing. It is also used for firm arrangements without an instant decision, and for polite plan questions: Will you be using your car tonight?\n\nNote: it is not used for vague far-future events like simple will.",
    examples: [
      { en: "At nine tomorrow, I will be working.", ar: "في التاسعة غداً سأكون أعمل.", note_ar: "حدث جارٍ في لحظة محددة.", note_en: "An action in progress at a set moment." },
      { en: "She will be studying tonight.", ar: "ستذاكر الليلة.", note_ar: "خطة مؤكدة.", note_en: "A firm arrangement." },
      { en: "Will you be using your car tonight?", ar: "هل ستستخدم سيارتك الليلة؟", note_ar: "سؤال مهذب عن خطة.", note_en: "A polite plan question." },
      { en: "We will be travelling this time next week.", ar: "سنكون مسافرين مثل هذا الوقت الأسبوع القادم.", note_ar: "استمرار في لحظة مستقبلية.", note_en: "Continuation at a future moment." },
    ],
    key_points: [
      { ar: "التركيب: will be + فعل-ing.", en: "Form: will be + verb-ing." },
      { ar: "لحظة محددة في المستقبل جارٍ فيها الحدث.", en: "In progress at a specific future moment." },
      { ar: "يُستعمل للخطط المؤكدة والأسئلة المهذبة.", en: "Used for firm plans and polite questions." },
    ],
    exercises: [
      { id: "u36e1", type: "mcq", prompt_ar: "أكمل: At nine tomorrow, I ___ working.", prompt_en: "Complete: At nine tomorrow, I ___ working.", options: ["will be", "am be", "will working", "be"], answer: 0, explain_ar: "will be + ing للمستقبل المستمر.", explain_en: "will be + ing for the future continuous." },
      { id: "u36e2", type: "mcq", prompt_ar: "أكمل: She ___ studying tonight.", prompt_en: "Complete: She ___ studying tonight.", options: ["will be", "is be", "will studies", "be"], answer: 0, explain_ar: "خطة جارية غداً ← will be studying.", explain_en: "An ongoing tomorrow plan takes will be studying." },
      { id: "u36e3", type: "fill", prompt_ar: "أكمل: We will ___ travelling next week.", prompt_en: "Complete: We will ___ travelling next week.", answers: ["be"], explain_ar: "بعد will يأتي be قبل -ing.", explain_en: "be follows will before -ing." },
      { id: "u36e4", type: "fill", prompt_ar: "أكمل: Will you ___ using your car tonight?", prompt_en: "Complete: Will you ___ using your car tonight?", answers: ["be"], explain_ar: "في السؤال: will you be using.", explain_en: "In questions: will you be using." },
      { id: "u36e5", type: "mcq", prompt_ar: "اختر الدقيق للاستمرارية: This time tomorrow we ___ on the beach.", prompt_en: "Choose for continuation: This time tomorrow we ___ on the beach.", options: ["will be lying", "lie", "lies", "lied"], answer: 0, explain_ar: "مثل هذا الوقت غداً ← will be lying.", explain_en: "This time tomorrow takes will be lying." },
      { id: "u36e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["I", "will", "be", "working", "tomorrow."], explain_ar: "will be working تركيب كامل.", explain_en: "will be working is the full form." },
    ],
  }),
  U("u37", 37, "modals", {
    title_ar: "الماضي الناقص: كان يجب", title_en: "Modal Perfect: Should Have Done",
    subtitle_ar: "ندم الماضي", subtitle_en: "Past regrets",
    level: "B1", minutes: 9, animation_id: "modal-perfect",
    tags: ["should have", "could have", "modal perfect", "regrets"],
    explanation_ar: "الماضي الناقص = فعل ناقص + have + التصريف الثالث، ويصف إمكانية أو لوماً في الماضي: You should have studied (كان يجب أن تذاكر — ولم تفعل).\n\nأشهر صوره: should have للوم والنصح المتأخر، وcould have للإمكانية الضائعة، وwould have للنتيجة الافتراضية في الشرط الثالث، وmust have للاستنتاج القوي عن الماضي.\n\nانتبه: بعد الناقص يأتي have دائماً ثم التصريف الثالث، لا صيغة أخرى.",
    explanation_en: "The modal perfect is modal + have + past participle, describing a past possibility or blame: You should have studied (you ought to have, but didn't).\n\nIts main forms: should have for late advice and blame, could have for missed possibility, would have for the unreal result in the third conditional, and must have for a strong past conclusion.\n\nNote: have always follows the modal, then the past participle, never another form.",
    examples: [
      { en: "You should have studied harder.", ar: "كان يجب أن تذاكر بجدية أكبر.", note_ar: "لوم على ماضٍ لم يحدث.", note_en: "Blame for a past that did not happen." },
      { en: "We could have won the game.", ar: "كان بوسعنا الفوز بالمباراة.", note_ar: "إمكانية ضائعة.", note_en: "A missed possibility." },
      { en: "She would have passed if she had studied.", ar: "لكانت نجحت لو ذاكرت.", note_ar: "نتيجة افتراضية ماضية.", note_en: "An unreal past result." },
      { en: "He must have forgotten his keys.", ar: "لا بد أنه نسي مفاتيحه.", note_ar: "استنتاج قوي عن الماضي.", note_en: "A strong conclusion about the past." },
    ],
    key_points: [
      { ar: "التركيب: ناقص + have + تصريف ثالث.", en: "Form: modal + have + past participle." },
      { ar: "should have للوم، وcould have للإمكانية.", en: "should have for blame, could have for possibility." },
      { ar: "would have نتيجة الشرط الثالث.", en: "would have is the third conditional result." },
      { ar: "must have استنتاج قوي عن الماضي.", en: "must have is a strong past conclusion." },
    ],
    exercises: [
      { id: "u37e1", type: "mcq", prompt_ar: "أكمل (لوم): You should ___ harder.", prompt_en: "Complete (blame): You should ___ harder.", options: ["have studied", "to study", "studying", "studies"], answer: 0, explain_ar: "بعد should يأتي have + V3.", explain_en: "After should comes have + participle." },
      { id: "u37e2", type: "mcq", prompt_ar: "أكمل (إمكانية ضائعة): We could ___ the game.", prompt_en: "Complete (missed possibility): We could ___ the game.", options: ["have won", "to win", "winning", "win"], answer: 0, explain_ar: "could have للإمكانية الضائعة.", explain_en: "could have for a missed possibility." },
      { id: "u37e3", type: "fill", prompt_ar: "أكمل: She would ___ passed if she had studied.", prompt_en: "Complete: She would ___ passed if she had studied.", answers: ["have"], explain_ar: "would have لبنية الشرط الثالث.", explain_en: "would have for the third conditional." },
      { id: "u37e4", type: "fill", prompt_ar: "أكمل (استنتاج): He must ___ forgotten his keys.", prompt_en: "Complete (conclusion): He must ___ forgotten his keys.", answers: ["have"], explain_ar: "must have للاستنتاج القوي.", explain_en: "must have for a strong conclusion." },
      { id: "u37e5", type: "mcq", prompt_ar: "اختر الصحيح للوم الماضي:", prompt_en: "Choose the correct past-blame form:", options: ["You should have told me", "You should to tell me", "You should telling me", "You should tells me"], answer: 0, explain_ar: "should have told هي الصيغة الوحيدة الصحيحة.", explain_en: "should have told is the only correct form." },
      { id: "u37e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["You", "should", "have", "studied", "harder."], explain_ar: "should have studied تركيب كامل.", explain_en: "should have studied is the full form." },
    ],
  }),
  U("u38", 38, "if-wish", {
    title_ar: "الشرط الثالث والندم", title_en: "Third Conditional and Regrets",
    subtitle_ar: "لو ذاكرت لنجحت", subtitle_en: "If I had studied, I would have passed",
    level: "B1", minutes: 10, animation_id: "third-conditional",
    tags: ["third conditional", "if only", "regrets", "would have"],
    explanation_ar: "الشرط الثالث يصف ماضياً افتراضياً لم يحدث ونتيجته التي لم تحدث أيضاً: لو ذاكرتَ لنجحتَ. صيغته: had + تصريف ثالث في الشرط، وwould have + تصريف ثالث في النتيجة.\n\nوهو ابن عم الأمنية الماضية: ليتني ذاكرت. والفرق أن الشرط الثالث يربط سبباً بنتيجة ماضية محددة.\n\nيمكن عكس الترتيب: لكانت نجحت لو ذاكرت. راجع الأمثلة بالأسفل لترتيب الطرفين.",
    explanation_en: "The third conditional describes an unreal past and its unreal result: If I had studied, I would have passed. Its form is had + past participle in the condition, and would have + past participle in the result.\n\nIt is the cousin of the past wish: I wish I had studied. The difference is that the third conditional links a cause to a specific past result.\n\nThe order can flip: She would have passed if she had studied. See the examples below for both orders.",
    examples: [
      { en: "If I had studied, I would have passed.", ar: "لو ذاكرت لنجحت.", note_ar: "had + V3 ثم would have + V3.", note_en: "had + V3, then would have + V3." },
      { en: "She would have passed if she had studied.", ar: "لكانت نجحت لو ذاكرت.", note_ar: "النتيجة أولاً بلا فاصلة ضرورية.", note_en: "Result first, no comma needed." },
      { en: "If we had left early, we would have caught the train.", ar: "لو غادرنا مبكراً لأدركنا القطار.", note_ar: "ماضٍ افتراضي كامل.", note_en: "A fully unreal past." },
      { en: "I wish I had studied harder.", ar: "ليتني ذاكرت بجدية أكبر.", note_ar: "أمنية ماضية بلا شرط.", note_en: "A past wish with no condition." },
    ],
    key_points: [
      { ar: "الشرط: had + تصريف ثالث.", en: "Condition: had + past participle." },
      { ar: "النتيجة: would have + تصريف ثالث.", en: "Result: would have + past participle." },
      { ar: "لما لم يحدث في الماضي ونتيجته.", en: "For what did not happen and its result." },
      { ar: "قريب من wish + ماضٍ تام للندم.", en: "Close to wish + past perfect for regret." },
    ],
    exercises: [
      { id: "u38e1", type: "mcq", prompt_ar: "أكمل: If I had studied, I ___ passed.", prompt_en: "Complete: If I had studied, I ___ passed.", options: ["would have", "will have", "would", "have"], answer: 0, explain_ar: "نتيجة ثالث ← would have.", explain_en: "A third-conditional result takes would have." },
      { id: "u38e2", type: "mcq", prompt_ar: "أكمل الشرط: If she ___ harder, she would have passed.", prompt_en: "Complete the condition: If she ___ harder, she would have passed.", options: ["had studied", "study", "studies", "studied"], answer: 0, explain_ar: "had + V3 في الشرط الثالث.", explain_en: "had + participle in the third conditional." },
      { id: "u38e3", type: "fill", prompt_ar: "أكمل: If we had left early, we would ___ caught the train.", prompt_en: "Complete: If we had left early, we would ___ caught the train.", answers: ["have"], explain_ar: "بعد would يأتي have دائماً.", explain_en: "have always follows would here." },
      { id: "u38e4", type: "fill", prompt_ar: "أكمل الأمنية: I wish I ___ studied harder.", prompt_en: "Complete the wish: I wish I ___ studied harder.", answers: ["had"], explain_ar: "أمنية ماضية ← wish + had.", explain_en: "A past wish takes wish + had." },
      { id: "u38e5", type: "mcq", prompt_ar: "اختر ترتيب النتيجة أولاً الصحيح:", prompt_en: "Choose the correct result-first order:", options: ["She would have passed if she had studied", "She passes if she studied", "She would pass if she studies", "She had passed if she would study"], answer: 0, explain_ar: "النتيجة بـ would have أولاً صحيحة.", explain_en: "Result first with would have is correct." },
      { id: "u38e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["If", "I", "had", "studied,", "I", "would", "have", "passed."], explain_ar: "شرط ماضٍ تام ثم نتيجة would have.", explain_en: "Past perfect condition, then a would-have result." },
    ],
  }),
  U("u39", 39, "passive", {
    title_ar: "المفعول الثاني في المجهول", title_en: "Two Objects in the Passive",
    subtitle_ar: "أُعطيت هدية", subtitle_en: "I was given a gift",
    level: "B1", minutes: 9, animation_id: "passive-gift",
    tags: ["passive", "two objects", "given", "sent"],
    explanation_ar: "بعض الأفعال تأخذ مفعولين: شخصاً وشيئاً، مثل give وsend وshow وtell. في المبني للمعلوم نقول: أعطيتُ سارةَ هديةً.\n\nوفي المجهول يمكن تصدر أي من المفعولين: الشيء أُعطي لسارة، أو سارة أُعطيت هدية. الصيغة الثانية أ996 شائعة جداً في الكلام اليومي.\n\nلاحظ أن حرف الجر يبقى مع المفعول الثاني: أُعطي لسارة، ولم يختف.",
    explanation_en: "Some verbs take two objects: a person and a thing, like give, send, show and tell. In the active we say: I gave Sara a gift.\n\nIn the passive either object can front the sentence: A gift was given to Sara, or Sara was given a gift. The second form is very common in everyday speech.\n\nNotice the preposition stays with the second object: given to Sara, it does not disappear.",
    examples: [
      { en: "I was given a gift.", ar: "أُعطيت هدية.", note_ar: "الشخص يتصدر في المجهول.", note_en: "The person fronts the passive." },
      { en: "A gift was given to Sara.", ar: "أُعطيت هدية لسارة.", note_ar: "الشيء يتصدر مع to.", note_en: "The thing fronts, with to." },
      { en: "He was sent a letter.", ar: "أُرسلت له رسالة.", note_ar: "مفعولان مع send.", note_en: "Two objects with send." },
      { en: "She was shown the house.", ar: "أُريت البيت.", note_ar: "show بمفعولين.", note_en: "show with two objects." },
      { en: "We were told the truth.", ar: "قيل لنا الحقيقة.", note_ar: "tell بمفعولين.", note_en: "tell with two objects." },
    ],
    key_points: [
      { ar: "أفعال بمفعولين: give وsend وshow وtell.", en: "Two-object verbs: give, send, show, tell." },
      { ar: "الشخص أو الشيء يتصدر المجهول.", en: "Person or thing can front the passive." },
      { ar: "حرف الجر يبقى مع المفعول الثاني.", en: "The preposition stays with the second object." },
      { ar: "was given صيغة شائعة جداً يومياً.", en: "was given is very common in daily speech." },
    ],
    exercises: [
      { id: "u39e1", type: "mcq", prompt_ar: "أكمل: I ___ given a gift.", prompt_en: "Complete: I ___ given a gift.", options: ["was", "were", "did", "does"], answer: 0, explain_ar: "الشخص المفرد في الماضي ← was given.", explain_en: "A singular person in the past takes was given." },
      { id: "u39e2", type: "mcq", prompt_ar: "أكمل: A gift was given ___ Sara.", prompt_en: "Complete: A gift was given ___ Sara.", options: ["to", "for", "by Sara is", "at"], answer: 0, explain_ar: "الشيء يتصدر والمفعول الثاني بـ to.", explain_en: "The thing fronts, second object takes to." },
      { id: "u39e3", type: "fill", prompt_ar: "أكمل: He was ___ a letter.", prompt_en: "Complete: He was ___ a letter.", answers: ["sent"], explain_ar: "send في المجهول: was sent.", explain_en: "send in the passive: was sent." },
      { id: "u39e4", type: "fill", prompt_ar: "أكمل: She was shown ___ house.", prompt_en: "Complete: She was shown ___ house.", answers: ["the"], explain_ar: "البيت المحدد ← the house.", explain_en: "The specific house takes the." },
      { id: "u39e5", type: "mcq", prompt_ar: "اختر الصحيح للشخص أولاً:", prompt_en: "Choose the correct person-first form:", options: ["We were told the truth", "The truth was told us", "Us was told the truth", "We told the truth was"], answer: 0, explain_ar: "الشخص أولاً: We were told.", explain_en: "Person first: We were told." },
      { id: "u39e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["I", "was", "given", "a", "gift."], explain_ar: "الشخص أولاً ثم was given.", explain_en: "Person first, then was given." },
    ],
  }),
  U("u40", 40, "questions", {
    title_ar: "أسئلة غير مباشرة مهذبة", title_en: "Polite Indirect Questions",
    subtitle_ar: "هل يمكنك أن تخبرني أين...؟", subtitle_en: "Could you tell me where...?",
    level: "B1", minutes: 9, animation_id: "indirect-questions",
    tags: ["indirect questions", "polite", "could you tell me"],
    explanation_ar:
      "السؤال غير المباشر أسلوب مهذب يضع السؤال داخل جملة طلب: هل يمكنك أن تخبرني أين المحطة؟ صيغته: عبارات مهذبة + ترتيب خبري بلا إعادة ترتيب السؤال.\n\nلا نستخدم الفعل المساعد do في السؤال المنقول أبداً، ولا علامة استفهام في النهاية. راجع الأمثلة بالأسفل لصيغ الطلب المهذبة.",
    explanation_en:
      "An indirect question is a polite style that embeds the question inside a request sentence: Could you tell me where the station is? Its form is a polite opener plus statement order, with no re-inversion.\n\nWe never use the auxiliary do in the embedded question, and there is no question mark at the end. See the examples below for polite request openers.",
    examples: [
      { en: "Could you tell me where the station is?", ar: "هل يمكنك إخباري أين المحطة؟", note_ar: "ترتيب خبري بعد where.", note_en: "Statement order after where." },
      { en: "Do you know what time it is?", ar: "هل تعرف كم الساعة؟", note_ar: "سؤال داخل سؤال بترتيب خبري.", note_en: "A question inside a question, statement order." },
      { en: "Can you tell me how much it costs?", ar: "هل يمكنك إخباري كم ثمنه؟", note_ar: "how much + جملة خبرية.", note_en: "how much plus a statement clause." },
      { en: "I wonder where she lives.", ar: "أتساءل أين تسكن.", note_ar: "أتساءل + جملة خبرية.", note_en: "I wonder plus a statement clause." },
      { en: "Could I ask when the shop closes?", ar: "هل يمكنني السؤال متى يغلق المحل؟", note_ar: "طلب إذن مهذب.", note_en: "A polite permission request." },
    ],
    key_points: [
      { ar: "صيغة مهذبة + ترتيب خبري دائماً.", en: "Polite opener + statement order always." },
      { ar: "لا do ولا إعادة ترتيب داخل الجملة.", en: "No do and no inversion inside the clause." },
      { ar: "لا علامة استفهام في النهاية.", en: "No question mark at the end." },
      { ar: "كلمة السؤال تبقى في مكانها.", en: "The question word stays in place." },
    ],
    exercises: [
      { id: "u40e1", type: "mcq", prompt_ar: "اختر الصيغة المهذبة الصحيحة:", prompt_en: "Choose the correct polite indirect form:", options: ["Could you tell me where the station is?", "Could you tell me where is the station?", "Could you tell where is station?", "Tell me where is station?"], answer: 0, explain_ar: "ترتيب خبري: where the station is.", explain_en: "Statement order: where the station is." },
      { id: "u40e2", type: "mcq", prompt_ar: "أكمل: Do you know what time it ___?", prompt_en: "Complete: Do you know what time it ___?", options: ["is", "does", "do", "are"], answer: 0, explain_ar: "ترتيب خبري مع is: it is.", explain_en: "Statement order with is: it is." },
      { id: "u40e3", type: "fill", prompt_ar: "أكمل: Can you tell me how ___ it costs?", prompt_en: "Complete: Can you tell me how ___ it costs?", answers: ["much"], explain_ar: "الثمن كمية غير قابلة للعد ← much.", explain_en: "Price is uncountable, so much." },
      { id: "u40e4", type: "fill", prompt_ar: "أكمل: I wonder where she ___ lives.", prompt_en: "Complete: I wonder where she ___ lives.", answers: ["now"], explain_ar: "جملة خبرية كاملة بعد where: she now lives? اختر now.", explain_en: "A full statement clause needs now here." },
      { id: "u40e5", type: "mcq", prompt_ar: "اختر بلا علامة استفهام خاطئة في المنقول:", prompt_en: "Choose with no wrong question mark in the reported form:", options: ["I wonder where she lives.", "I wonder where does she live?", "I wonder where she live?", "I wonder where lives she."], answer: 0, explain_ar: "المنقول جملة خبرية بنقطة في النهاية.", explain_en: "Reported questions end with a full stop." },
      { id: "u40e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين سؤال مهذب صحيح.", prompt_en: "Put the words in order to make a correct polite question.", tokens: ["Could", "you", "tell", "me", "where", "it", "is?"], explain_ar: "افتتاحية مهذبة ثم ترتيب خبري.", explain_en: "A polite opener, then statement order." },
    ],
  }),
  U("u41", 41, "ing-to", {
    title_ar: "أفعال التفضيل والبدء", title_en: "Like, Start and Stop: Ing or To?",
    subtitle_ar: "أحب أن أسبح وأحب السباحة", subtitle_en: "Like to swim and like swimming",
    level: "B1", minutes: 9, animation_id: "like-forms",
    tags: ["like love hate", "start stop", "gerund infinitive meaning"],
    explanation_ar:
      "أفعال مثل like وlove وhate وprefer تقبل الصيغتين غالباً بمعنى متقارب في الحديث اليومي.\n\nلكن start وbegin تفضلا -ing عموماً، وstop خطيرة لأن المعنى ينقلب: توقف عن التدخين (stop doing) مقابل توقف ليدخن (stop to do).\n\nوwould like تختلف: تتبعها to حصراً وتعني رغبة محددة الآن. راجع الأمثلة بالأسفل للفروق الدقيقة.",
    explanation_en:
      "Verbs like like, love, hate and prefer usually accept both forms with a similar meaning in everyday speech.\n\nBut start and begin generally prefer -ing, and stop is dangerous because the meaning flips: stop doing means quit, while stop to do means pause in order to do.\n\nAnd would like is different: it takes to only and means a specific current desire. See the examples below for the fine differences.",
    examples: [
      { en: "I like to swim in the morning.", ar: "أحب أن أسبح صباحاً.", note_ar: "like تقبل الصيغتين.", note_en: "like accepts both forms." },
      { en: "She loves reading novels.", ar: "تحب قراءة الروايات.", note_ar: "love + -ing للمتعة العامة.", note_en: "love + ing for general enjoyment." },
      { en: "He stopped smoking last year.", ar: "توقف عن التدخين العام الماضي.", note_ar: "توقف عن الفعل نفسه.", note_en: "Stopped the action itself." },
      { en: "We stopped to buy water.", ar: "توقفنا لنشتري ماءً.", note_ar: "توقفنا من أجل فعل آخر.", note_en: "Paused in order to do another thing." },
      { en: "I would like a coffee, please.", ar: "أود قهوة من فضلك.", note_ar: "would like + to حصراً.", note_en: "would like takes to only." },
    ],
    key_points: [
      { ar: "like/love/hate تقبل الصيغتين غالباً.", en: "like/love/hate usually accept both forms." },
      { ar: "start/begin تفضل -ing غالباً.", en: "start/begin usually prefer -ing." },
      { ar: "stop doing ينهي الفعل، وstop to do لغرض آخر.", en: "stop doing quits; stop to do pauses for a purpose." },
      { ar: "would like يتبعها to دائماً.", en: "would like always takes to." },
    ],
    exercises: [
      { id: "u41e1", type: "mcq", prompt_ar: "أكمل: I would like ___ a coffee, please.", prompt_en: "Complete: I would like ___ a coffee, please.", options: ["to have", "having", "have", "has"], answer: 0, explain_ar: "would like يتبعها to دائماً.", explain_en: "would like always takes to." },
      { id: "u41e2", type: "mcq", prompt_ar: "أكمل بمعنى التوقف النهائي: He stopped ___.", prompt_en: "Complete meaning quit entirely: He stopped ___.", options: ["smoking", "to smoke", "smoke", "smokes"], answer: 0, explain_ar: "التوقف عن الفعل ← stop + -ing.", explain_en: "Quitting takes stop + -ing." },
      { id: "u41e3", type: "fill", prompt_ar: "أكمل بمعنى التوقف لغرض: We stopped ___ buy water.", prompt_en: "Complete meaning pause for a purpose: We stopped ___ buy water.", answers: ["to"], explain_ar: "التوقف لغرض ← stop to + فعل.", explain_en: "Pausing for a purpose takes stop to + verb." },
      { id: "u41e4", type: "fill", prompt_ar: "أكمل: She loves ___ novels.", prompt_en: "Complete: She loves ___ novels.", answers: ["reading"], explain_ar: "love + -ing للمتعة العامة.", explain_en: "love + ing for general enjoyment." },
      { id: "u41e5", type: "mcq", prompt_ar: "اختر المفضل بعد start:", prompt_en: "Choose the preferred form after start:", options: ["to rain", "raining", "rains", "rained"], answer: 1, explain_ar: "start تفضل -ing غالباً: raining.", explain_en: "start usually prefers -ing: raining." },
      { id: "u41e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["I", "would", "like", "to", "swim."], explain_ar: "would like to + فعل أصلي.", explain_en: "would like to + base verb." },
    ],
  }),
  U("u42", 42, "articles-nouns", {
    title_ar: "أدوات المؤسسات والروتين", title_en: "Articles with Institutions and Routines",
    subtitle_ar: "يذهب إلى المدرسة", subtitle_en: "Goes to school",
    level: "B1", minutes: 9, animation_id: "institutions",
    tags: ["zero article", "institutions", "school work hospital"],
    explanation_ar:
      "مع المؤسسات المقصودة بوظيفتها الأصلية لا نضع أداة: يذهب إلى المدرسة للتعلم، ويذهب إلى العمل للعمل، ويذهب إلى المستشفى للعلاج كمريض.\n\nلكن إذا قصدنا المبنى نفسه بزيارة أو لقاء، تعود الأداة المعرفة: ذهبت إلى المدرسة لزيارة صديق.\n\nانتبه للفرق بين الغرض والمكان: الوظيفة بلا أداة، والمبنى مع الأداة. راجع الأمثلة بالأسفل.",
    explanation_en:
      "With institutions used for their main purpose we use no article: goes to school to learn, goes to work to work, goes to hospital as a patient.\n\nBut when we mean the building itself for a visit or meeting, the definite article returns: went to the school to visit a friend.\n\nWatch purpose versus place: the function takes no article, the building takes one. See the examples below.",
    examples: [
      { en: "Children go to school every day.", ar: "يذهب الأطفال إلى المدرسة كل يوم.", note_ar: "الغرض التعليمي بلا أداة.", note_en: "Educational purpose, no article." },
      { en: "He goes to work by bus.", ar: "يذهب إلى العمل بالحافلة.", note_ar: "الوظيفة بلا أداة.", note_en: "Work with no article." },
      { en: "She is in hospital.", ar: "هي في المستشفى كمريضة.", note_ar: "كمريضة بلا أداة.", note_en: "As a patient, no article." },
      { en: "I went to the school to visit a friend.", ar: "ذهبت إلى المدرسة لزيارة صديق.", note_ar: "المبنى نفسه ← the.", note_en: "The building itself takes the." },
      { en: "They play in the park.", ar: "يلعبون في الحديقة.", note_ar: "المكان المحدد ← the.", note_en: "A specific place takes the." },
    ],
    key_points: [
      { ar: "الغرض الأصلي للمؤسسة بلا أداة.", en: "An institution's main purpose takes no article." },
      { ar: "المبنى كمكان محدد يأخذ the.", en: "The building as a place takes the." },
      { ar: "school/work/hospital كأغراض روتينية.", en: "school/work/hospital as routines." },
      { ar: "اسأل: أزور أم أؤدي الوظيفة؟", en: "Ask: visiting, or doing the job?" },
    ],
    exercises: [
      { id: "u42e1", type: "mcq", prompt_ar: "أكمل بمعنى طالب: Children go to ___ school every day.", prompt_en: "Complete as pupils: Children go to ___ school every day.", options: ["(لا شيء)", "a", "the", "an"], answer: 0, explain_ar: "الطلاب يذهبون للتعلم بلا أداة.", explain_en: "Pupils going to learn take no article." },
      { id: "u42e2", type: "mcq", prompt_ar: "أكمل بمعنى مبنى: I went to ___ school to visit a friend.", prompt_en: "Complete as a building: I went to ___ school to visit a friend.", options: ["a", "the", "(لا شيء)", "an"], answer: 1, explain_ar: "زيارة مبنى محدد ← the school.", explain_en: "Visiting a specific building takes the." },
      { id: "u42e3", type: "fill", prompt_ar: "أكمل: He goes to ___ by bus. (العمل)", prompt_en: "Complete: He goes to ___ by bus. (work)", answers: ["work"], explain_ar: "الروتين الوظيفي: go to work.", explain_en: "The work routine: go to work." },
      { id: "u42e4", type: "fill", prompt_ar: "أكمل كمريضة: She is in ___ hospital.", prompt_en: "Complete as a patient: She is in ___ hospital.", answers: [""], explain_ar: "كمريضة بلا أداة: in hospital.", explain_en: "As a patient: in hospital, no article." },
      { id: "u42e5", type: "mcq", prompt_ar: "اختر الصحيح للغرض:", prompt_en: "Choose the correct purpose form:", options: ["go to school", "go to the school learning", "go school to", "goes the school"], answer: 0, explain_ar: "الغرض التعليمي: go to school.", explain_en: "The learning purpose: go to school." },
      { id: "u42e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["Children", "go", "to", "school."], explain_ar: "بلا أداة قبل school للغرض.", explain_en: "No article before school for purpose." },
    ],
  }),
  U("u43", 43, "pronouns", {
    title_ar: "الضمائر المفعولية والانعكاسية", title_en: "Object and Reflexive Pronouns",
    subtitle_ar: "رأيتها وغسلت يديّ", subtitle_en: "I saw her and washed my hands",
    level: "A2", minutes: 9, animation_id: "object-pronouns",
    tags: ["object pronouns", "reflexive", "myself", "him her them"],
    explanation_ar:
      "الضمائر المفعولية (me, you, him, her, us, them) تأتي بعد الفعل أو حرف الجر: I saw her، وfor us.\n\nوالضمائر الانعكاسية (myself, yourself, himself...) تعود على الفاعل نفسه عندما يكون المفعول هو ذاته: She taught herself English.\n\nانتبه: after حروف الجر نستخدم ضمائر المفعول لا الفاعل: with me وليس with I.",
    explanation_en:
      "Object pronouns (me, you, him, her, us, them) come after a verb or preposition: I saw her, and for us.\n\nReflexive pronouns (myself, yourself, himself...) refer back to the subject when the object is the same person: She taught herself English.\n\nNote: after prepositions we use object pronouns, not subject ones: with me, not with I.",
    examples: [
      { en: "I saw her yesterday.", ar: "رأيتها أمس.", note_ar: "مفعول بعد الفعل: her.", note_en: "Object after the verb: her." },
      { en: "Wait for us, please.", ar: "انتظرنا من فضلك.", note_ar: "بعد حرف الجر: us.", note_en: "After a preposition: us." },
      { en: "She taught herself English.", ar: "علّمت نفسها الإنجليزية.", note_ar: "انعكاسي يعود على الفاعل.", note_en: "Reflexive referring to the subject." },
      { en: "Did you enjoy yourself?", ar: "هل استمتعت؟", note_ar: "نفسك مع enjoy.", note_en: "yourself with enjoy." },
      { en: "Come with me, not with I.", ar: "تعال معي لا معي (أنا).", note_ar: "مع حرف الجر: me لا I.", note_en: "After a preposition: me, not I." },
    ],
    key_points: [
      { ar: "المفعولية بعد الفعل والجر: saw her وwith us.", en: "Objects follow verbs and prepositions: saw her, with us." },
      { ar: "الانعكاسية تعود على الفاعل نفسه.", en: "Reflexives refer back to the subject." },
      { ar: "enjoy yourself تركيب شائع مع الانعكاسي.", en: "enjoy yourself is a common reflexive pattern." },
      { ar: "لا تستخدم ضمير فاعل بعد حرف جر.", en: "Never use a subject pronoun after a preposition." },
    ],
    exercises: [
      { id: "u43e1", type: "mcq", prompt_ar: "أكمل: I saw ___ yesterday. (هي)", prompt_en: "Complete: I saw ___ yesterday. (her)", options: ["her", "she", "herself", "hers"], answer: 0, explain_ar: "مفعول بعد الفعل ← her.", explain_en: "An object after the verb takes her." },
      { id: "u43e2", type: "mcq", prompt_ar: "أكمل: Wait for ___, please. (إيانا)", prompt_en: "Complete: Wait for ___, please. (us)", options: ["we", "us", "ours", "ourselves"], answer: 1, explain_ar: "بعد for ← us.", explain_en: "After for we need us." },
      { id: "u43e3", type: "fill", prompt_ar: "أكمل بالانعكاسي: She taught ___ English.", prompt_en: "Complete with the reflexive: She taught ___ English.", answers: ["herself"], explain_ar: "تعود على الفاعل she ← herself.", explain_en: "It refers back to she, so herself." },
      { id: "u43e4", type: "fill", prompt_ar: "أكمل: Did you enjoy ___?", prompt_en: "Complete: Did you enjoy ___?", answers: ["yourself"], explain_ar: "enjoy yourself تركيب ثابت.", explain_en: "enjoy yourself is a fixed pattern." },
      { id: "u43e5", type: "mcq", prompt_ar: "اختر الصحيح بعد حرف الجر:", prompt_en: "Choose the correct one after a preposition:", options: ["with me", "with I", "with myself I", "with mine I"], answer: 0, explain_ar: "بعد الجر نستخدم me لا I.", explain_en: "After a preposition we use me, not I." },
      { id: "u43e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["I", "saw", "her", "yesterday."], explain_ar: "her مفعول بعد saw مباشرة.", explain_en: "her is the object right after saw." },
    ],
  }),
  U("u44", 44, "adjectives-adverbs", {
    title_ar: "المساواة: as...as", title_en: "Equality: As...As",
    subtitle_ar: "طويل مثلك تماماً", subtitle_en: "As tall as you",
    level: "A2", minutes: 8, animation_id: "as-as",
    tags: ["as as", "equality", "comparisons", "not as"],
    explanation_ar:
      "المساواة تُبنى بـ as + صفة + as: هو طويل مثلك تماماً. وهي الطريقة الوحيدة لقول التساوي التام بين اثنين.\n\nوللنفي نقدم not قبل as الأولى: ليست طويلة مثلك، أو نستعمل الصيغة الأقصر الأقل شيوعاً في الحديث.\n\nانتبه: بعد as الثانية يأتي الاسم أو الضمير وحده بلا فعل زائد. راجع الأمثلة بالأسفل.",
    explanation_en:
      "Equality is built with as + adjective + as: He is as tall as you. It is the only way to state full equality between two things.\n\nFor negatives we put not before the first as: She is not as tall as you, the shorter informal pattern.\n\nNote: after the second as comes the noun or pronoun alone, with no extra verb. See the examples below.",
    examples: [
      { en: "He is as tall as you.", ar: "هو طويل مثلك تماماً.", note_ar: "as + صفة + as للتساوي.", note_en: "as + adjective + as for equality." },
      { en: "This box is as heavy as that one.", ar: "هذا الصندوق ثقيل مثل ذاك.", note_ar: "تساوي الوزن بين صندوقين.", note_en: "Equal weight between two boxes." },
      { en: "She is not as young as her sister.", ar: "ليست صغيرة مثلك أختها (أكبر قليلاً).", note_ar: "النفي قبل as الأولى.", note_en: "Negation before the first as." },
      { en: "My phone is as fast as yours.", ar: "هاتفي سريع مثل هاتفك.", note_ar: "ضمير ملكية بعد as الثانية.", note_en: "A possessive pronoun after as." },
    ],
    key_points: [
      { ar: "البنية: as + صفة + as دائماً.", en: "Pattern: as + adjective + as always." },
      { ar: "النفي: not as قبل الصفة.", en: "Negatives: not as before the adjective." },
      { ar: "بعد as الثانية اسم أو ضمير فقط.", en: "After the second as: a noun or pronoun only." },
      { ar: "تختلف عن المقارنة بـ -er لاختلاف الدرجة.", en: "Unlike -er comparisons, the degree is equal." },
    ],
    exercises: [
      { id: "u44e1", type: "mcq", prompt_ar: "أكمل: He is ___ tall ___ you.", prompt_en: "Complete: He is ___ tall ___ you.", options: ["as...as", "as...than", "more...as", "so...than"], answer: 0, explain_ar: "المساواة ← as...as.", explain_en: "Equality takes as...as." },
      { id: "u44e2", type: "mcq", prompt_ar: "أكمل بالنفي: She is not ___ young ___ her sister.", prompt_en: "Complete the negative: She is not ___ young ___ her sister.", options: ["as...as", "as...than", "so...like", "more...as"], answer: 0, explain_ar: "not as...as للنفي.", explain_en: "not as...as for negatives." },
      { id: "u44e3", type: "fill", prompt_ar: "أكمل: My phone is as fast ___ yours.", prompt_en: "Complete: My phone is as fast ___ yours.", answers: ["as"], explain_ar: "الثانية as قبل الضمير yours.", explain_en: "The second as precedes yours." },
      { id: "u44e4", type: "fill", prompt_ar: "أكمل: This box is as heavy ___ that one.", prompt_en: "Complete: This box is as heavy ___ that one.", answers: ["as"], explain_ar: "تساوي الوزن ← as الثانية.", explain_en: "Equal weight takes the second as." },
      { id: "u44e5", type: "mcq", prompt_ar: "اختر الصحيح للمساواة الكاملة:", prompt_en: "Choose the full-equality form:", options: ["He is as tall as you", "He is taller as you", "He is as tall than you", "He is tall as you"], answer: 0, explain_ar: "as tall as you هي الصيغة الكاملة.", explain_en: "as tall as you is the full form." },
      { id: "u44e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["He", "is", "as", "tall", "as", "you."], explain_ar: "as tall as بين الفاعل والضمير.", explain_en: "as tall as sits between subject and pronoun." },
    ],
  }),
  U("u45", 45, "conjunctions", {
    title_ar: "حروف ربط الزمان", title_en: "Time Conjunctions",
    subtitle_ar: "عندما وبينما وحتى", subtitle_en: "When, while, before and after",
    level: "B1", minutes: 9, animation_id: "time-conjunctions",
    tags: ["when", "while", "before", "after", "until"],
    explanation_ar:
      "حروف ربط الزمان تربط حدثين بترتيب زمني: when للحدث القصير المقاطع، وwhile للحدث الطويل الجاري حوله.\n\nوbefore تعني قبل الحدث، وafter بعده، وuntil تعني استمراراً حتى نقطة محددة. والترتيب قد يبدأ بالجملة الرئيسية أو بجملة الزمان.\n\nانتبه لنمط شائع: عندما يكون الحدث الثاني ماضياً بسيطاً يكون الأول ماضياً مستمراً غالباً. راجع الأمثلة بالأسفل.",
    explanation_en:
      "Time conjunctions link two events in time order: when for the short interrupting event, and while for the long ongoing background.\n\nBefore means earlier than the event, after means later, and until means continuing up to a point. The order can start with either clause.\n\nWatch the common pattern: when the second event is simple past, the first is usually past continuous. See the examples below.",
    examples: [
      { en: "She was walking home when it started to rain.", ar: "كانت تمشي إلى المنزل عندما بدأ المطر.", note_ar: "حدث قصير بعد when يقاطع مستمراً.", note_en: "A short when-event interrupts a continuous one." },
      { en: "While I was cooking, the phone rang.", ar: "بينما كنت أطبخ رنّ الهاتف.", note_ar: "while + مستمر للخلفية الطويلة.", note_en: "while + continuous for the long background." },
      { en: "Wait here until I come back.", ar: "انتظر هنا حتى أعود.", note_ar: "until حتى نقطة نهاية.", note_en: "until up to an endpoint." },
      { en: "Call me before you leave.", ar: "اتصل بي قبل أن تغادر.", note_ar: "before لترتيب زمني.", note_en: "before for time order." },
    ],
    key_points: [
      { ar: "when للحدث القصير المقاطع.", en: "when for the short interrupting event." },
      { ar: "while للمستمر الطويل الخلفي.", en: "while for the long continuous background." },
      { ar: "until حتى نقطة نهاية محددة.", en: "until up to a specific endpoint." },
      { ar: "before/after لترتيب الحدثين.", en: "before/after for event order." },
    ],
    exercises: [
      { id: "u45e1", type: "mcq", prompt_ar: "أكمل بمقاطعة قصيرة: She was walking home ___ it started to rain.", prompt_en: "Complete with the short interruption: She was walking home ___ it started to rain.", options: ["when", "while", "until", "before"], answer: 0, explain_ar: "حدث قصير مقاطع ← when.", explain_en: "A short interruption takes when." },
      { id: "u45e2", type: "mcq", prompt_ar: "أكمل بالخلفية الطويلة: ___ I was cooking, the phone rang.", prompt_en: "Complete with the long background: ___ I was cooking, the phone rang.", options: ["While", "When", "Until", "Before"], answer: 0, explain_ar: "خلفية مستمرة طويلة ← While.", explain_en: "A long continuous background takes While." },
      { id: "u45e3", type: "fill", prompt_ar: "أكمل: Wait here ___ I come back.", prompt_en: "Complete: Wait here ___ I come back.", answers: ["until"], explain_ar: "حتى نقطة العودة ← until.", explain_en: "Up to the return point takes until." },
      { id: "u45e4", type: "fill", prompt_ar: "أكمل بالترتيب: Call me ___ you leave.", prompt_en: "Complete the order: Call me ___ you leave.", answers: ["before"], explain_ar: "المكالمة قبل المغادرة ← before.", explain_en: "The call comes before leaving, so before." },
      { id: "u45e5", type: "mcq", prompt_ar: "اختر الصحيح لحدثين متزامنين طويلين:", prompt_en: "Choose for two long simultaneous events:", options: ["While I studied, she cooked", "When I studied, she cooked yesterday", "Until I studied, she cooks", "Before I studied, she will cook"], answer: 0, explain_ar: "التزامن الطويل ← While + ماضٍ مستمر.", explain_en: "Long simultaneity takes While + past continuous." },
      { id: "u45e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["Wait", "here", "until", "I", "come", "back."], explain_ar: "until قبل جملة العودة.", explain_en: "until precedes the return clause." },
    ],
  }),
  U("u46", 46, "phrasal-verbs", {
    title_ar: "أفعال مركبة للحركة", title_en: "Phrasal Verbs of Movement",
    subtitle_ar: "اخرج وعد واهرب", subtitle_en: "Go out, come back, run away",
    level: "B1", minutes: 9, animation_id: "movement-phrasals",
    tags: ["movement phrasals", "come back", "go out", "run away"],
    explanation_ar:
      "مجموعة أفعال مركبة تصف الحركة باتجاه: يخرج، يعود، يهرب، يصعد، يمر عبر. وهي من أكثر الأفعال استعمالاً في الحوار اليومي لأنها تصف الحركة بحروف دقيقة الاتجاه.\n\nلاحظ أن come back تعني يعود لمكان البداية، وgo out تعني يخرج للترفيه، وrun away هروباً. راجع الأمثلة بالأسفل لاتجاهات كل فعل.",
    explanation_en:
      "A set of phrasal verbs describes movement direction: go out, come back, run away, get on, go through. They are among the most used verbs in daily talk because particles pin down direction precisely.\n\nNote that come back means return to the starting place, go out means go out for leisure, and run away means flee. See the examples below for each verb's direction.",
    examples: [
      { en: "Please come back soon.", ar: "عُد قريباً من فضلك.", note_ar: "come back عودة لمكان البداية.", note_en: "come back returns to the start." },
      { en: "We go out every Friday.", ar: "نخرج كل جمعة.", note_ar: "go out للترفيه.", note_en: "go out for leisure." },
      { en: "The cat ran away.", ar: "هربت القطة.", note_ar: "run away هروباً.", note_en: "run away means flee." },
      { en: "Get on the bus, please.", ar: "اصعد الحافلة من فضلك.", note_ar: "get on للصعود.", note_en: "get on for boarding." },
      { en: "We went through the tunnel.", ar: "مررنا عبر النفق.", note_ar: "go through مروراً.", note_en: "go through means pass through." },
    ],
    key_points: [
      { ar: "come back عودة إلى نقطة البداية.", en: "come back returns to the starting point." },
      { ar: "go out خروج للترفيه والنشاط.", en: "go out is leaving for enjoyment." },
      { ar: "run away هروباً بعيداً.", en: "run away means flee away." },
      { ar: "get on ركوب وسيلة نقل.", en: "get on means board a vehicle." },
    ],
    exercises: [
      { id: "u46e1", type: "mcq", prompt_ar: "أكمل بالعودة: Please come ___ soon.", prompt_en: "Complete with return: Please come ___ soon.", options: ["back", "out", "away", "through"], answer: 0, explain_ar: "العودة لمكان البداية ← back.", explain_en: "Returning to the start takes back." },
      { id: "u46e2", type: "mcq", prompt_ar: "أكمل بالخروج للترفيه: We go ___ every Friday.", prompt_en: "Complete with leisure exit: We go ___ every Friday.", options: ["back", "out", "away", "down"], answer: 1, explain_ar: "الخروج للترفيه ← out.", explain_en: "Leaving for leisure takes out." },
      { id: "u46e3", type: "fill", prompt_ar: "أكمل بالهروب: The cat ran ___.", prompt_en: "Complete with fleeing: The cat ran ___.", answers: ["away"], explain_ar: "الهروب بعيداً ← away.", explain_en: "Fleeing away takes away." },
      { id: "u46e4", type: "fill", prompt_ar: "أكمل بالصعود: Get ___ the bus, please.", prompt_en: "Complete with boarding: Get ___ the bus, please.", answers: ["on"], explain_ar: "ركوب وسيلة نقل ← on.", explain_en: "Boarding a vehicle takes on." },
      { id: "u46e5", type: "mcq", prompt_ar: "اختر المرور عبر:", prompt_en: "Choose pass-through:", options: ["went through", "went back", "went away", "went out"], answer: 0, explain_ar: "المرور عبر النفق ← went through.", explain_en: "Passing a tunnel takes went through." },
      { id: "u46e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["Please", "come", "back", "soon."], explain_ar: "come back تركيب كامل للعودة.", explain_en: "come back is the full return form." },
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

// تحديث نطاقات الأقسام لتعكس أرقام الوحدات الفعلية الحالية
const sectionsDoc = JSON.parse(readFileSync(SECTIONS_PATH, "utf8"));
for (const s of sectionsDoc.sections || []) {
  const orders = data.units.filter((u) => u.section === s.id).map((u) => u.order);
  if (orders.length) {
    const min = Math.min(...orders), max = Math.max(...orders);
    s.range = min === max ? String(min) : `${min}–${max}`;
    s.available = true;
  }
}
writeFileSync(SECTIONS_PATH, JSON.stringify(sectionsDoc, null, 2) + "\n", "utf8");
console.log("units total:", data.units.length);
console.log("sections:", sectionsDoc.sections.map((s) => `${s.id}=${s.range}`).join(" | "));
