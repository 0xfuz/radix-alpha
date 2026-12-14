export const resources = [
  {
    id: "review-notebook",
    format: "Markdown",
    title: [
      "Controlled build review",
      "مراجعة بناء بتجربة مضبوطة"
    ],
    description: [
      "Two builds share source code but differ in their final layout. Use the worked example to separate what the compiler produced from what the loader might do. Record the evidence that would change your conclusion.",
      "يشترك بناءان في الشيفرة المصدرية ويختلفان في التخطيط النهائي. اتبع المثال المشروح لتميّز ما أنتجه المترجم عمّا قد يفعله محمّل البرنامج. دوّن الدليل الذي قد يغيّر استنتاجك."
    ],
    action: [
      "Download notebook",
      "نزّل الدفتر"
    ],
    related: "binding-review",
    link: [
      "Investigate the build",
      "افحص البناء"
    ]
  },
  {
    id: "sequence-review",
    format: "ZIP",
    title: [
      "Review a sequence-policy patch",
      "مراجعة تصحيح سياسة التسلسل"
    ],
    description: [
      "A counter rolls over from 65535 to 0. Should the next reading be accepted? Begin with module.md, then compare your reasoning with 35 decisions recorded from GCC and Clang. Explain which cases still need testing.",
      "يلتف العدّاد من 65535 إلى 0. هل ينبغي قبول القراءة التالية؟ ابدأ بملف module.md ثم قارن استدلالك بخمسة وثلاثين قراراً سُجّلت من نواتج GCC وClang. وضّح الحالات التي لا تزال بحاجة إلى اختبار."
    ],
    action: [
      "Download module",
      "نزّل الوحدة"
    ],
    related: "predicate",
    link: [
      "Study unsigned comparisons",
      "ادرس المقارنات بلا إشارة"
    ]
  }
];
export const advisory = {
  title: [
    "When a loop stops making progress",
    "عندما تتوقّف الحلقة عن إحراز تقدّم"
  ],
  evidence: [
    "Published advisory · No local reproduction",
    "نشرة أمنية منشورة · لم نُعِد إنتاج الحالة محلياً"
  ],
  paragraphs: [
    [
      "A loop repeats a step until a condition tells it to stop. Imagine checking a list of readings. After each check, either one fewer reading remains or the program stops with an explanation. The number left gives you a way to argue that the loop will finish.",
      "تكرّر الحلقة خطوة إلى أن يتحقّق شرط التوقّف. تخيّل أنك تفحص قائمة قراءات. بعد كل فحص، إمّا أن ينقص عدد القراءات المتبقّية بواحد، أو يتوقّف البرنامج موضّحاً السبب. هكذا يتيح لك عدد القراءات المتبقّية أن تفسّر لماذا ستنتهي الحلقة."
    ],
    [
      "A CVE identifies a specific reported vulnerability. A CWE describes a recurring kind of weakness. In March 2022, OpenSSL reported that a calculation used while reading some certificates could loop indefinitely (CVE-2022-0778). A certificate is a document that links a public key to an identity. Reading its contents can involve computation before the program has decided to trust it. A process stuck in that calculation may stop serving other users.",
      "يشير معرّف CVE إلى ثغرة محدّدة أُبلغ عنها، بينما يصف CWE نوعاً متكرّراً من نقاط الضعف. في آذار 2022 أوضح مشروع OpenSSL أن عملية حسابية تُستخدم عند قراءة بعض الشهادات قد تدخل في حلقة لا تنتهي (CVE-2022-0778). الشهادة وثيقة تربط مفتاحاً عاماً بهوية. وقد تتطلّب قراءة محتواها حسابات قبل أن يقرّر البرنامج الوثوق بها. إذا علقت العملية في هذا الحساب فقد تتوقّف عن خدمة مستخدمين آخرين."
    ],
    [
      "CWE-835 helps explain the failure. An exit condition exists, but the loop cannot reach it in a particular state. A timeout alone only tells us a deadline passed. A slow task can do that too. For a repair review, distinguish evidence of a bounded finish from evidence of a correct answer. The counter exercise below is an independent teaching example.",
      "يساعد التصنيف CWE-835 في تفسير الخلل. يوجد شرط للخروج لكنّ الحلقة لا تستطيع بلوغه في حالة معيّنة. أمّا انتهاء المهلة فلا يخبرنا إلّا بأن الوقت المحدّد قد انقضى، فقد تكون المهمّة بطيئة فحسب. عند مراجعة إصلاح، ميّز بين الدليل على انتهاء الحساب ضمن حدّ معلوم والدليل على صحّة النتيجة. تمرين العدّاد التالي مثال تعليمي مستقل."
    ]
  ],
  question: [
    "A review log says “stopped after three checks.” What would you ask before accepting the repair?",
    "ورد في سجلّ المراجعة «توقّف بعد ثلاثة فحوص». ما الذي تسأل عنه قبل قبول الإصلاح؟"
  ],
  answer: [
    "Find the original list size and the reason for stopping. With three valid readings, check that all three were handled once. With five, ask whether a documented error ended the work early. Compare the result to an independently counted list. A deadline that discards valid readings would hide the symptom and lose data.",
    "تحقّق من حجم القائمة الأصلية وسبب التوقّف. إذا كانت فيها ثلاث قراءات صحيحة، فتأكّد أن كلّ قراءة عولجت مرّة واحدة. وإذا كانت خمساً، فابحث عن خطأ موثّق يفسّر التوقّف المبكّر. قارن النتيجة بعدّ مستقلّ للقائمة. قد تخفي مهلة تتسبّب في إهمال قراءات صحيحة العَرَض وتؤدّي إلى ضياع البيانات."
  ],
  references: [
    [
      "OpenSSL · CVE-2022-0778",
      "https://openssl-library.org/news/secadv/20220315.txt"
    ],
    [
      "MITRE · CWE-835",
      "https://cwe.mitre.org/data/definitions/835.html"
    ]
  ]
};
