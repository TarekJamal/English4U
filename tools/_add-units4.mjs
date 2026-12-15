/* دفعة الوحدات الثالثة: الوحدة الثانية لكل قسم مفعّل حديثاً (أمنيات، أوامر منقولة، أسئلة ذيلية، أنماط أفعال، ملكية، حروف جر المكان، أفعال مركبة قابلة للفصل) */
import { readFileSync, writeFileSync } from "node:fs";

const PATH = "data/units.json";
const data = JSON.parse(readFileSync(PATH, "utf8"));

const NEW_UNITS = [
  {
    id: "u27",
    order: 27,
    section: "if-wish",
    title_ar: "الأمنيات والندم",
    title_en: "Wishes and Regrets",
    subtitle_ar: "ليتني أعرف... ليتها توقفت",
    subtitle_en: "I wish I knew... if only",
    level: "B1",
    minutes: 10,
    animation_id: "wishes",
    tags: ["wish", "if only", "regrets", "unreal past"],
    explanation_ar:
      "نستخدم wish للتعبير عن رغبة مخالفة للواقع الحاضر، ويتبعها الماضي البسيط: أتمنى لو كنت أعرف الإجابة.\n\nومع الأفعال التي نريدها أن تتغير مستقبلاً نستخدم would بعد wish، وللندم على الماضي نستخدم الماضي التام بعد wish. وتعبير if only أسلوب أقوى لنفس الأمنية. راجع الأمثلة بالأسفل للتمييز بين الأنواع الثلاثة.",
    explanation_en:
      "We use wish for a hope against present reality, followed by the past simple: I wish I knew the answer.\n\nFor things we want to change we use would after wish, and for past regrets we use the past perfect after wish. If only is a stronger form of the same wish. See the examples below to tell the three types apart.",
    examples: [
      { en: "I wish I knew the answer.", ar: "ليتني أعرف الإجابة.", note_ar: "wish + ماضٍ لأمنية حالية.", note_en: "wish + past for a present wish." },
      { en: "I wish it would stop raining.", ar: "ليتها توقفت عن المطر.", note_ar: "wish + would لتغيير مستقبلي.", note_en: "wish + would for a future change." },
      { en: "If only I had more time!", ar: "ليتني أملك وقتاً أكثر!", note_ar: "if only أسلوب أقوى.", note_en: "if only is stronger." },
      { en: "She wishes she were taller.", ar: "تتمنى لو كانت أطول.", note_ar: "were مع جميع الأشخاص بعد wish.", note_en: "were with every person after wish." },
      { en: "I wish I had studied harder.", ar: "ليتني ذاكرت بجدية أكبر.", note_ar: "wish + ماضٍ تام لندم سابق.", note_en: "wish + past perfect for a past regret." },
    ],
    key_points: [
      { ar: "أمنية حالية: wish + ماضٍ بسيط.", en: "Present wish: wish + past simple." },
      { ar: "تغيير مستقبلي: wish + would.", en: "Future change: wish + would." },
      { ar: "ندم سابق: wish + ماضٍ تام.", en: "Past regret: wish + past perfect." },
      { ar: "مع I/he نستخدم were في الأمنيات الافتراضية.", en: "Use were with I/he in imaginary wishes." },
    ],
    exercises: [
      { id: "u27e1", type: "mcq", prompt_ar: "أكمل: I wish I ___ the answer.", prompt_en: "Complete: I wish I ___ the answer.", options: ["know", "knew", "knows", "knowing"], answer: 1, explain_ar: "أمنية حالية ← ماضٍ بسيط knew.", explain_en: "A present wish takes the past simple: knew." },
      { id: "u27e2", type: "mcq", prompt_ar: "أكمل: I wish it ___ stop raining.", prompt_en: "Complete: I wish it ___ stop raining.", options: ["would", "will", "can", "does"], answer: 0, explain_ar: "تغيير مستقبلي ← wish + would.", explain_en: "A future change takes wish + would." },
      { id: "u27e3", type: "fill", prompt_ar: "أكمل: She wishes she ___ taller.", prompt_en: "Complete: She wishes she ___ taller.", answers: ["were"], explain_ar: "مع wish الافتراضية نستخدم were.", explain_en: "Imaginary wishes use were." },
      { id: "u27e4", type: "fill", prompt_ar: "أكمل للندم: I wish I ___ studied harder.", prompt_en: "Complete for regret: I wish I ___ studied harder.", answers: ["had"], explain_ar: "ندم سابق ← wish + had.", explain_en: "A past regret takes wish + had." },
      { id: "u27e5", type: "mcq", prompt_ar: "أكمل بأسلوب أقوى: If only I ___ more time!", prompt_en: "Complete with the stronger form: If only I ___ more time!", options: ["have", "had", "has", "having"], answer: 1, explain_ar: "if only + ماضٍ: had.", explain_en: "if only takes the past: had." },
      { id: "u27e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["I", "wish", "I", "knew", "the", "answer."], explain_ar: "wish + فاعل + ماضٍ بسيط knew.", explain_en: "wish + subject + past simple knew." },
    ],
  },
  {
    id: "u28",
    order: 28,
    section: "reported-speech",
    title_ar: "أوامر وطلبات منقولة",
    title_en: "Reported Commands and Requests",
    subtitle_ar: "قال لي أن أنتظر",
    subtitle_en: "He told me to wait",
    level: "B1",
    minutes: 10,
    animation_id: "reported-commands",
    tags: ["reported commands", "told to", "asked to", "requests"],
    explanation_ar:
      "الأمر أو الطلب المنقول لا يُنقل كجملة أمر، بل بصيغة: قال/طلب + مفعول + to + الفعل. ولهذا فعلا القول الأساسيين هنا هما بمعنى أخبر وطلب مع مفعول إلزامي.\n\nوالنفي يأتي بـ not قبل to مباشرة. راجع الأمثلة بالأسفل للصيغتين المثبتة والمنفية.",
    explanation_en:
      "A reported command or request is not reported as an imperative sentence, but as: told/asked + object + to + verb.\n\nThe negative puts not right before to. See the examples below for the affirmative and negative forms.",
    examples: [
      { en: "He told me to wait.", ar: "قال لي أن أنتظر.", note_ar: "أمر منقول: told + مفعول + to.", note_en: "Reported command: told + object + to." },
      { en: "She asked me to sit down.", ar: "طلبت مني أن أجلس.", note_ar: "طلب منقول بـ asked.", note_en: "A reported request with asked." },
      { en: "The teacher told us not to make noise.", ar: "قال المعلم ألا نحدث ضجيجاً.", note_ar: "النفي: not to قبل الفعل.", note_en: "Negative: not to before the verb." },
      { en: "Mum told me to call her.", ar: "قالت أمي أن أتصل بها.", note_ar: "مفعول إلزامي مع told.", note_en: "An object is required with told." },
      { en: "They asked him to stop.", ar: "طلبوا منه أن يتوقف.", note_ar: "asked + مفعول + to.", note_en: "asked + object + to." },
    ],
    key_points: [
      { ar: "أمر منقول: said/told + مفعول + to.", en: "Reported command: told/asked + object + to." },
      { ar: "المفعول إلزامي مع told وasked.", en: "The object is obligatory with told and asked." },
      { ar: "النفي: not to قبل الفعل مباشرة.", en: "Negative: not to right before the verb." },
      { ar: "لا ننقل صيغة الأمر كما هي أبداً.", en: "Never report the imperative form as it is." },
    ],
    exercises: [
      { id: "u28e1", type: "mcq", prompt_ar: "أكمل: He told me ___ wait.", prompt_en: "Complete: He told me ___ wait.", options: ["to", "for", "that", "what"], answer: 0, explain_ar: "الأمر المنقول: told me to + فعل.", explain_en: "A reported command: told me to + verb." },
      { id: "u28e2", type: "mcq", prompt_ar: "أكمل بالنفي: The teacher told us not ___ noise.", prompt_en: "Complete with the negative: The teacher told us not ___ noise.", options: ["to make", "make", "making", "made"], answer: 0, explain_ar: "النفي: not to make.", explain_en: "Negative: not to make." },
      { id: "u28e3", type: "fill", prompt_ar: "أكمل: The teacher told ___ not to make noise.", prompt_en: "Complete: The teacher told ___ not to make noise.", answers: ["us"], explain_ar: "ضمير المفعول us بعد told.", explain_en: "The object pronoun us follows told." },
      { id: "u28e4", type: "fill", prompt_ar: "أكمل: Mum told me ___ call her.", prompt_en: "Complete: Mum told me ___ call her.", answers: ["to"], explain_ar: "قبل فعل الأمر المنقول تأتي to.", explain_en: "To comes before the reported verb." },
      { id: "u28e5", type: "mcq", prompt_ar: "اختر النقل الصحيح: He said me to wait ← ...", prompt_en: "Choose the correct report: He said me to wait becomes ...", options: ["He told me to wait", "He told to wait", "He said me wait", "He tells me wait"], answer: 0, explain_ar: "مع مفعول نستخدم told دائماً.", explain_en: "With an object we always use told." },
      { id: "u28e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["He", "told", "me", "to", "wait."], explain_ar: "told + me + to + wait.", explain_en: "told + me + to + wait." },
    ],
  },
  {
    id: "u29",
    order: 29,
    section: "questions",
    title_ar: "الأسئلة الذيلية",
    title_en: "Question Tags",
    subtitle_ar: "جملة + سؤال صغير مؤكد؟",
    subtitle_en: "Statement + little confirming question?",
    level: "B1",
    minutes: 9,
    animation_id: "question-tags",
    tags: ["question tags", "confirmation", "auxiliary"],
    explanation_ar:
      "السؤال الذيلي ذيل قصير يؤكد معلومة أو يدعو الموافقة، ويتكون من عكس قطبية الجملة الأساسية: الجملة المثبتة يتبعها ذيل منفي، والعكس صحيح.\n\nيُنسخ المساعد من الجملة الأساسية، ويحل الضمير محل الاسم (لا نكرر الاسم أبداً في الذيل). ومع الفعل وحده في الجملة نستخدم do/does/did بحسب الزمن.\n\nحالة خاصة واحدة: مع I am يأتي الذيل بمعكوس خاص. راجع الأمثلة بالأسفل.",
    explanation_en:
      "A question tag is a short tail that confirms information or invites agreement, built with the opposite polarity of the main clause: a positive statement takes a negative tag, and vice versa.\n\nThe auxiliary is copied from the main clause, and a pronoun replaces the subject (we never repeat the noun in the tag). With a lexical verb only, we use do/does/did according to tense.\n\nThere is one special case with I am. See the examples below.",
    examples: [
      { en: "You like coffee, don't you?", ar: "أنت تحب القهوة، أليس كذلك؟", note_ar: "مثبت + ذيل منفي بـ do.", note_en: "Positive + negative tag with do." },
      { en: "She is ready, isn't she?", ar: "هي جاهزة، أليس كذلك؟", note_ar: "المساعد is يُنسخ منفياً.", note_en: "The auxiliary is is copied negated." },
      { en: "They left early, didn't they?", ar: "غادروا مبكراً، أليس كذلك؟", note_ar: "ماضٍ بسيط ← did.", note_en: "Simple past takes did." },
      { en: "He can't swim, can he?", ar: "لا يستطيع السباحة، أليس كذلك؟", note_ar: "منفي + ذيل مثبت can.", note_en: "Negative + positive tag with can." },
      { en: "I'm early, aren't I?", ar: "أنا مبكر، أليس كذلك؟", note_ar: "حالة خاصة مع I am.", note_en: "The special case with I am." },
    ],
    key_points: [
      { ar: "القطبية معكوسة دائماً بين الجملة والذيل.", en: "Polarity is always opposite between clause and tag." },
      { ar: "المساعد يُنسخ من الجملة الأساسية.", en: "The auxiliary is copied from the main clause." },
      { ar: "الضمير يحل محل الاسم في الذيل.", en: "A pronoun replaces the noun in the tag." },
      { ar: "مع I am نستخدم aren't I.", en: "With I am we use aren't I." },
    ],
    exercises: [
      { id: "u29e1", type: "mcq", prompt_ar: "أكمل الذيل: You like tea, ___?", prompt_en: "Complete the tag: You like tea, ___?", options: ["don't you", "do you", "aren't you", "isn't it"], answer: 0, explain_ar: "جملة مثبتة بـ like ← don't you.", explain_en: "A positive clause with like takes don't you." },
      { id: "u29e2", type: "mcq", prompt_ar: "أكمل الذيل: She is ready, ___?", prompt_en: "Complete the tag: She is ready, ___?", options: ["isn't she", "is she", "doesn't she", "aren't they"], answer: 0, explain_ar: "المساعد is منفياً في الذيل.", explain_en: "The auxiliary is, negated in the tag." },
      { id: "u29e3", type: "fill", prompt_ar: "أكمل الذيل: They left early, ___ they?", prompt_en: "Complete the tag: They left early, ___ they?", answers: ["didn't"], explain_ar: "ماضٍ بسيط ← didn't.", explain_en: "Simple past takes didn't." },
      { id: "u29e4", type: "fill", prompt_ar: "أكمل الذيل: He can't swim, ___ he?", prompt_en: "Complete the tag: He can't swim, ___ he?", answers: ["can"], explain_ar: "جملة منفية ← ذيل مثبت can.", explain_en: "A negative clause takes a positive can tag." },
      { id: "u29e5", type: "mcq", prompt_ar: "أكمل الذيل الخاص: I'm early, ___?", prompt_en: "Complete the special tag: I'm early, ___?", options: ["aren't I", "am not I", "don't I", "isn't I"], answer: 0, explain_ar: "حالة I am الخاصة: aren't I.", explain_en: "The special I am case: aren't I." },
      { id: "u29e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["You", "like", "coffee,", "don't", "you?"], explain_ar: "جملة مثبتة ثم ذيل منفي don't you.", explain_en: "A positive clause, then the negative tag don't you." },
    ],
  },
  {
    id: "u30",
    order: 30,
    section: "ing-to",
    title_ar: "أنماط الأفعال: مفعول وجر",
    title_en: "Verb Patterns: Object + To, Preposition + Ing",
    subtitle_ar: "طلبت منه أن يبقى",
    subtitle_en: "Asked him to stay",
    level: "B1",
    minutes: 9,
    animation_id: "verb-patterns",
    tags: ["verb patterns", "object to infinitive", "preposition ing"],
    explanation_ar:
      "نمطان آخران مهمان: أفعال تطلب مفعولاً بشرياً ثم to + فعل، مثل طلب منه أن يبقى وأراد منا أن نساعد. المفعول هنا إجباري ولا يمكن حذفه.\n\nوالنمط الثاني: حرف الجر يتبعه دائماً صيغة -ing بلا استثناء، مثل مهتم بالتعلم وخائف من السقوط وشكراً للمساعدة. لا تأتي to أبداً بعد حرف جر.",
    explanation_en:
      "Two more important patterns: verbs taking a human object then to + verb, like asked him to stay and wants us to help. The object here is obligatory and cannot be dropped.\n\nThe second pattern: a preposition is always followed by the -ing form with no exception, like interested in learning, afraid of falling, and thank you for helping. To never comes after a preposition.",
    examples: [
      { en: "She asked me to stay.", ar: "طلبت مني أن أبقى.", note_ar: "asked + مفعول + to إجباري.", note_en: "asked + object + to is obligatory." },
      { en: "He wants us to help.", ar: "يريد منا أن نساعد.", note_ar: "want + مفعول + to.", note_en: "want + object + to." },
      { en: "I am interested in learning French.", ar: "مهتم بتعلم الفرنسية.", note_ar: "in + -ing دائماً.", note_en: "in is always followed by -ing." },
      { en: "She is afraid of falling.", ar: "هي خائفة من السقوط.", note_ar: "of + -ing.", note_en: "of + -ing." },
      { en: "Thank you for helping me.", ar: "شكراً لمساعدتك لي.", note_ar: "for + -ing بعد الشكر.", note_en: "for + -ing after thanks." },
    ],
    key_points: [
      { ar: "ask/tell/want + مفعول + to: المفعول إجباري.", en: "ask/tell/want + object + to: the object is obligatory." },
      { ar: "حرف الجر يتبعه -ing دائماً بلا استثناء.", en: "A preposition is always followed by -ing." },
      { ar: "لا تأتي to بعد حروف الجر أبداً.", en: "To never comes after prepositions." },
      { ar: "for بعد الشكر يتبعها -ing.", en: "for after thanks takes -ing." },
    ],
    exercises: [
      { id: "u30e1", type: "mcq", prompt_ar: "أكمل: She asked me ___ stay.", prompt_en: "Complete: She asked me ___ stay.", options: ["to", "for", "that", "what"], answer: 0, explain_ar: "asked + مفعول + to.", explain_en: "asked + object + to." },
      { id: "u30e2", type: "fill", prompt_ar: "أكمل: He wants us ___ help.", prompt_en: "Complete: He wants us ___ help.", answers: ["to"], explain_ar: "wants + مفعول + to.", explain_en: "wants + object + to." },
      { id: "u30e3", type: "fill", prompt_ar: "أكمل: She is afraid ___ falling.", prompt_en: "Complete: She is afraid ___ falling.", answers: ["of"], explain_ar: "خائف من ← afraid of + -ing.", explain_en: "afraid of takes -ing." },
      { id: "u30e4", type: "mcq", prompt_ar: "أكمل: Thank you for ___ me.", prompt_en: "Complete: Thank you for ___ me.", options: ["helping", "help", "helps", "helped"], answer: 0, explain_ar: "for يتبعها -ing: helping.", explain_en: "for takes -ing: helping." },
      { id: "u30e5", type: "mcq", prompt_ar: "أكمل: I am interested ___ learning French.", prompt_en: "Complete: I am interested ___ learning French.", options: ["in", "for", "to", "at"], answer: 0, explain_ar: "interested in + -ing.", explain_en: "interested in + -ing." },
      { id: "u30e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["She", "asked", "me", "to", "stay."], explain_ar: "asked + me + to + stay.", explain_en: "asked + me + to + stay." },
    ],
  },
  {
    id: "u31",
    order: 31,
    section: "pronouns",
    title_ar: "الملكية والإشارة",
    title_en: "Possessives and Demonstratives",
    subtitle_ar: "كتابي وكتابك وهذا وذاك",
    subtitle_en: "My book, yours, this and that",
    level: "A2",
    minutes: 9,
    animation_id: "possessives",
    tags: ["possessive adjectives", "possessive pronouns", "demonstratives"],
    explanation_ar:
      "صفات الملكية (my, your, his, her, our, their) تأتي دائماً قبل الاسم ولا تقف وحدها: my book.\n\nأما ضمائر الملكية (mine, yours, his, hers, ours, theirs) فتقف وحدها بدل الصفة والاسم معاً: The book is mine.\n\nوأسماء الإشارة: this للمفرد القريب، وthat للمفرد البعيد، وthese للجمع القريب، وthose للجمع البعيد.",
    explanation_en:
      "Possessive adjectives (my, your, his, her, our, their) always come before a noun and never stand alone: my book.\n\nPossessive pronouns (mine, yours, his, hers, ours, theirs) stand alone in place of adjective + noun: The book is mine.\n\nDemonstratives: this for a near singular, that for a far singular, these for a near plural, and those for a far plural.",
    examples: [
      { en: "This book is mine.", ar: "هذا الكتاب لي.", note_ar: "ضمير ملكية يقف وحده.", note_en: "A possessive pronoun stands alone." },
      { en: "That one is yours.", ar: "ذاك لك.", note_ar: "that للمفرد البعيد + yours.", note_en: "that for a far singular, plus yours." },
      { en: "Her bag is here.", ar: "حقيبتها هنا.", note_ar: "صفة ملكية قبل الاسم.", note_en: "A possessive adjective before the noun." },
      { en: "These shoes are ours.", ar: "هذه الأحذية لنا.", note_ar: "these للجمع القريب.", note_en: "these for a near plural." },
      { en: "Those pens are theirs.", ar: "تلك الأقلام لهم.", note_ar: "those للجمع البعيد.", note_en: "those for a far plural." },
    ],
    key_points: [
      { ar: "صفة الملكية قبل الاسم دائماً: my book.", en: "Possessive adjectives always precede nouns: my book." },
      { ar: "ضمير الملكية يقف وحده: mine.", en: "Possessive pronouns stand alone: mine." },
      { ar: "this/that للمفرد وthese/those للجمع.", en: "this/that for singular, these/those for plural." },
      { ar: "القرب/البعد يحدد this/these مقابل that/those.", en: "Distance chooses this/these versus that/those." },
    ],
    exercises: [
      { id: "u31e1", type: "mcq", prompt_ar: "أكمل: ___ book is mine. (قريب مفرد)", prompt_en: "Complete: ___ book is mine. (near singular)", options: ["This", "These", "Those", "Thats"], answer: 0, explain_ar: "مفرد قريب ← This.", explain_en: "Near singular takes This." },
      { id: "u31e2", type: "mcq", prompt_ar: "أكمل: That one is ___.", prompt_en: "Complete: That one is ___.", options: ["your", "yours", "you", "yours's"], answer: 1, explain_ar: "وحده بلا اسم ← ضمير yours.", explain_en: "Alone without a noun takes the pronoun yours." },
      { id: "u31e3", type: "fill", prompt_ar: "أكمل بصفة الملكية: ___ bag is red. (خاصتها)", prompt_en: "Complete with the possessive adjective: ___ bag is red. (hers)", answers: ["Her"], explain_ar: "قبل الاسم bag ← Her.", explain_en: "Before the noun bag we need Her." },
      { id: "u31e4", type: "fill", prompt_ar: "أكمل بضمير الملكية: These shoes are ___.", prompt_en: "Complete with the possessive pronoun: These shoes are ___.", answers: ["ours"], explain_ar: "بلا اسم بعدها ← ours.", explain_en: "Alone at the end takes ours." },
      { id: "u31e5", type: "mcq", prompt_ar: "أكمل (جمع قريب): ___ books are mine.", prompt_en: "Complete (near plural): ___ books are mine.", options: ["This book", "These books", "This books", "Those book"], answer: 1, explain_ar: "جمع قريب ← These books.", explain_en: "Near plural takes These books." },
      { id: "u31e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["This", "book", "is", "mine."], explain_ar: "this للمفرد القريب وmine وحده في النهاية.", explain_en: "this for the near singular, mine alone at the end." },
    ],
  },
  {
    id: "u32",
    order: 32,
    section: "conjunctions",
    title_ar: "حروف جر المكان",
    title_en: "Prepositions of Place",
    subtitle_ar: "أين القط؟ تحت الطاولة",
    subtitle_en: "Where is the cat? Under the table",
    level: "A2",
    minutes: 9,
    animation_id: "prepositions-place",
    tags: ["prepositions", "place", "under", "next to", "behind"],
    explanation_ar:
      "حروف جر المكان تحدد موضع الشيء: in داخل حيز مغلق، وon على سطح، وunder تحته مباشرة، وbehind خلفه، وnext to بجانبه، وbetween بين شيئين.\n\nانتبه للفرق بين الحركة والمكان: نذهب إلى العمل بحرف حركة، ونكون في العمل بحرف مكان. راجع الأمثلة بالأسفل لرؤية كل علاقة مكانية.",
    explanation_en:
      "Prepositions of place show where something is: in inside an enclosed space, on on a surface, under directly below, behind at the back, next to beside, and between two things.\n\nWatch movement versus place: we go to work with a movement preposition, and we are at work with a place preposition. See the examples below for each spatial relation.",
    examples: [
      { en: "The cat is under the table.", ar: "القطة تحت الطاولة.", note_ar: "under أسفل مباشرة.", note_en: "under means directly below." },
      { en: "The book is on the desk.", ar: "الكتاب على المكتب.", note_ar: "on على سطح.", note_en: "on for surfaces." },
      { en: "She is behind the door.", ar: "هي خلف الباب.", note_ar: "behind في الخلف.", note_en: "behind at the back." },
      { en: "The shop is next to the bank.", ar: "المحل بجانب البنك.", note_ar: "next to بجانب.", note_en: "next to means beside." },
      { en: "He arrived at nine.", ar: "وصل في التاسعة.", note_ar: "at للساعات (مراجعة سريعة).", note_en: "at for clock times (quick review)." },
    ],
    key_points: [
      { ar: "in داخل، وon على سطح، وunder تحت.", en: "in inside, on on a surface, under below." },
      { ar: "behind خلف، وnext to بجانب.", en: "behind at the back, next to beside." },
      { ar: "between بين شيئين محددين.", en: "between between two specific things." },
      { ar: "الحركة بـ to والمكان الثابت بـ at/in/on.", en: "Movement takes to; fixed place takes at/in/on." },
    ],
    exercises: [
      { id: "u32e1", type: "mcq", prompt_ar: "أكمل: The cat is ___ the table.", prompt_en: "Complete: The cat is ___ the table.", options: ["under", "between", "behind", "next to"], answer: 0, explain_ar: "أسفل الطاولة مباشرة ← under.", explain_en: "Directly below the table takes under." },
      { id: "u32e2", type: "mcq", prompt_ar: "أكمل: The book is ___ the desk.", prompt_en: "Complete: The book is ___ the desk.", options: ["in", "on", "under", "behind"], answer: 1, explain_ar: "على سطح المكتب ← on.", explain_en: "On the desk surface takes on." },
      { id: "u32e3", type: "fill", prompt_ar: "أكمل: The shop is ___ the bank.", prompt_en: "Complete: The shop is ___ the bank.", answers: ["next to"], explain_ar: "بجانب مباشرة ← next to.", explain_en: "Directly beside takes next to." },
      { id: "u32e4", type: "fill", prompt_ar: "أكمل: He arrived ___ nine.", prompt_en: "Complete: He arrived ___ nine.", answers: ["at"], explain_ar: "مع الساعة نستخدم at.", explain_en: "With clock times we use at." },
      { id: "u32e5", type: "mcq", prompt_ar: "أكمل: The bank is ___ the shop and the cafe.", prompt_en: "Complete: The bank is ___ the shop and the cafe.", options: ["between", "behind", "under", "next"], answer: 0, explain_ar: "بين شيئين محددين ← between.", explain_en: "Between two specific things takes between." },
      { id: "u32e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["The", "cat", "is", "under", "the", "table."], explain_ar: "under + الطاولة في موضعها الصحيح.", explain_en: "under + the table in the right place." },
    ],
  },
  {
    id: "u33",
    order: 33,
    section: "phrasal-verbs",
    title_ar: "أفعال مركبة قابلة للفصل",
    title_en: "Separable Phrasal Verbs",
    subtitle_ar: "أطفئه! التقطها!",
    subtitle_en: "Turn it off! Pick them up!",
    level: "B1",
    minutes: 10,
    animation_id: "separable-phrasal",
    tags: ["separable phrasals", "pronoun objects", "turn off", "pick up"],
    explanation_ar:
      "الأفعال المركبة القابلة للفصل تقبل دخول المفعول بين الفعل والحرف: turn off the light وتساوي turn the light off.\n\nلكن مع الضمائر القصيرة (it, them) يجب الفصل إجبارياً: turn it off ولا نقول turn off it أبداً.\n\nأما الأفعال غير القابلة للفصل فلا يدخل المفعول بينهما أبداً. راجع الأمثلة بالأسفل للتمييز العملي.",
    explanation_en:
      "Separable phrasal verbs allow the object between verb and particle: turn off the light equals turn the light off.\n\nBut with short pronouns (it, them) separation is obligatory: turn it off, never turn off it.\n\nNon-separable phrasals never split around their object. See the examples below for the practical difference.",
    examples: [
      { en: "Please turn it off.", ar: "أطفئه من فضلك.", note_ar: "الضمير it في المنتصف إجبارياً.", note_en: "The pronoun it must sit in the middle." },
      { en: "Turn off the TV.", ar: "أطفئ التلفزيون.", note_ar: "اسم كامل: لا فصل أيضاً صحيح.", note_en: "A full noun: not splitting also works." },
      { en: "Pick them up.", ar: "التقطها.", note_ar: "them في المنتصف.", note_en: "them in the middle." },
      { en: "She takes after her mother.", ar: "هي تشبه أمها.", note_ar: "غير قابل للفصل أبداً.", note_en: "Never separable." },
      { en: "Look after your sister.", ar: "اعتنِ بأختك.", note_ar: "غير قابل للفصل: بعد الحرف.", note_en: "Not separable: object after the particle." },
    ],
    key_points: [
      { ar: "القابل للفصل: turn the light off.", en: "Separable: turn the light off." },
      { ar: "مع الضمير الفصل إجباري: turn it off.", en: "With pronouns separation is obligatory: turn it off." },
      { ar: "غير القابل للفصل لا ينفصل أبداً.", en: "Non-separables never split." },
      { ar: "اشهر القابلة: turn off وpick up وput on.", en: "Common separables: turn off, pick up, put on." },
    ],
    exercises: [
      { id: "u33e1", type: "mcq", prompt_ar: "أكمل بضمير المفعول: Please turn ___ off.", prompt_en: "Complete with the object pronoun: Please turn ___ off.", options: ["it", "its", "them's", "one"], answer: 0, explain_ar: "الضمير في المنتصف: turn it off.", explain_en: "The pronoun goes in the middle: turn it off." },
      { id: "u33e2", type: "mcq", prompt_ar: "أكمل: Turn ___ the TV, please.", prompt_en: "Complete: Turn ___ the TV, please.", options: ["off", "up", "after", "down"], answer: 0, explain_ar: "إطفاء التلفزيون ← turn off.", explain_en: "Turning off a TV takes turn off." },
      { id: "u33e3", type: "fill", prompt_ar: "أكمل بالضمير: Pick ___ up, please. (الكرات)", prompt_en: "Complete with the pronoun: Pick ___ up, please. (the balls)", answers: ["them"], explain_ar: "ضمير الجمع في المنتصف: them.", explain_en: "The plural pronoun goes in the middle: them." },
      { id: "u33e4", type: "fill", prompt_ar: "أكمل بالحرف المناسب: She looks ___ her sister.", prompt_en: "Complete with the right particle: She looks ___ her sister.", answers: ["after"], explain_ar: "look after غير قابل للفصل.", explain_en: "look after is non-separable." },
      { id: "u33e5", type: "mcq", prompt_ar: "اختر الصواب: Turn off it / Turn it off / Turn off them", prompt_en: "Choose the correct one: Turn off it / Turn it off / Turn off them", options: ["Turn off it", "Turn it off", "Turn off them", "Turn them off it"], answer: 1, explain_ar: "الضمير it في المنتصف إجبارياً.", explain_en: "The pronoun it must sit in the middle." },
      { id: "u33e6", type: "drag", prompt_ar: "رتّب الكلمات لتكوين جملة صحيحة.", prompt_en: "Put the words in order to make a correct sentence.", tokens: ["Please", "turn", "it", "off."], explain_ar: "الضمير it بين الفعل والحرف.", explain_en: "The pronoun it sits between verb and particle." },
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
