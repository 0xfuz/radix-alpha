// Diagrams describe the fixture's coordinates or data flow in reading order.
export const chapters = {
  wire: {
    mechanism: [
      "Separate framing from interpretation. First establish a half-open interval for the payload. A record at index i occupies [12 + 6i, 18 + 6i). Its flags belong to the final byte of that interval. Only after verifying the interval against the actual file length can a decoder interpret the fields. Explicit little-endian standard sizes make the Python result independent of the host ABI.",
      "افصل تعيين الحدود عن تفسير الحقول. حدّد أولاً نطاق الحمولة بنهاية غير مشمولة. يشغل السجل ذو الفهرس i النطاق ⁦[12 + 6i, 18 + 6i)⁩ وتنتمي الرايات إلى بايته الأخير. تحقّق من وقوع النطاق داخل طول الملف الفعلي قبل تفسير حقوله. يضمن تحديد النهاية الصغرى والأحجام القياسية صراحةً استقلال ناتج بايثون عن اتفاقية المضيف."
    ],
    interpretation: [
      "For the bytes FE FF, unsigned little-endian decoding gives 65534. The signed 16-bit interpretation subtracts 65536 and yields −2. Neither choice changes the evidence bytes. In a research report include the offset, width, byte order and signedness so another reader can reproduce the number. Compare the same offset under both interpretations in the inspector.",
      "يعطي تفسير FE FF بلا إشارة وبالنهاية الصغرى 65534. عند تفسير القيمة بإشارة على 16 بت نطرح 65536 فنحصل على ‎−2. تبقى بايتات الدليل نفسها. دوّن الإزاحة والعرض وترتيب البايتات والإشارة كي يتمكن باحث آخر من استعادة العدد. قارن التفسيرين عند الإزاحة نفسها في الفاحص."
    ],
    diagram: [
      "file  [ header: 12 B ][ record 0: 6 B ][ record 1: 6 B ]\nrecord    +0 key:u16   +2 reading:i16   +4 channel   +5 flags",
      "الملف  [ ترويسة: 12 بايت ][ سجل 0: 6 ][ سجل 1: 6 ]\nداخل السجل   +0 مفتاح   +2 قراءة بإشارة   +4 قناة   +5 رايات"
    ],
    annotation: [
      "HEADER.size skips precisely the header. Adding RECORD.size selects index 1. unpack_from starts there, while records[1] provides a cross-check against sequential iteration.",
      "تتجاوز HEADER.size الترويسة بالضبط وتختار إضافة RECORD.size الفهرس 1. تبدأ unpack_from عند تلك الإزاحة، وتتيح records[1] المقارنة مع الاجتياز التسلسلي."
    ]
  },
  triage: {
    mechanism: [
      "A diagnostic record identifies one observation. A grouping function discards some distinctions by design. A raw PC identifies an address in a particular process image. Relocation can give the same instruction different addresses, and another build can place different instructions at the same address. Pair build identity with the diagnostic class and a normalized frame, then retain the original members.",
      "يعرّف سجل التشخيص ملاحظة واحدة. تتجاهل قاعدة التجميع بعض الفروق بقصد. يمثّل PC عنواناً داخل صورة عملية بعينها؛ قد تغيّر إعادة التموضع عنوان التعليمة وقد يضع بناء آخر تعليمة مختلفة في العنوان نفسه. اجمع هوية البناء وفئة التشخيص والإطار الموحّد ثم احتفظ بالأعضاء الأصليين."
    ],
    interpretation: [
      "Test both directions of the hypothesis. Find a PC shared by two different signatures, then one signature spanning several PCs. The first is evidence of a false merge under the PC rule, the second of a split. Neither establishes the number of root causes. With a real report you would also need the build identity, symbolization provenance and the earliest relevant observation. Here the five rows are authored examples.",
      "اختبر الفرضية في الاتجاهين. ابحث عن PC مشترك بين توقيعين، ثم عن توقيع واحد يشمل عناوين عدة. يبيّن الأول دمجاً خاطئاً بقاعدة العنوان، والثاني تجزئة. لا يحدد أي منهما عدد الأسباب الجذرية. يحتاج التقرير الفعلي أيضاً إلى هوية البناء ومصدر مطابقة الرموز وأقدم ملاحظة ذات صلة. الصفوف الخمسة هنا أمثلة مؤلّفة."
    ],
    diagram: [
      "report ID → (build, category, frame) → list of IDs → count\nraw PC ────── alternative grouping ──────┘",
      "معرّف التقرير ← يُحفظ مع (البناء، الفئة، الإطار) ← قائمة الأعضاء وعددهم\nللمقارنة: أعد تكوين القوائم باستخدام العنوان وحده"
    ],
    annotation: [
      "The tuple is immutable and usable as a dictionary key. append retains duplicates in the observation stream. Counting a set of PCs instead would discard their multiplicity.",
      "تصلح الصفوف الثابتة مفاتيح للقاموس. تحفظ append تكرار الملاحظات في التدفق، بينما يفقد عدّ مجموعة عناوين فريدة عدد مرات الورود."
    ]
  },
  layout: {
    mechanism: [
      "The compiler chooses an offset satisfying each member’s alignment in declaration order. A one-byte channel occupies displacement zero. The two-byte key needs an even address in this build, leaving one padding byte before it. The final flags byte ends at displacement seven (exclusive). Rounding the total extent to a multiple of the structure alignment lets the next array element start aligned.",
      "يختار المترجم إزاحة تحقق محاذاة كل حقل حسب ترتيب التصريح. تشغل القناة بايتاً عند الإزاحة صفر. يحتاج المفتاح الثنائي إلى عنوان زوجي في هذا البناء فيسبقه بايت حشو. ينتهي حقل الرايات عند الإزاحة سبعة غير المشمولة. يجعل تقريب الحجم إلى مضاعف محاذاة البنية بداية العنصر التالي في المصفوفة محاذاة أيضاً."
    ],
    interpretation: [
      "sizeof measures the extent of an object including padding. offsetof measures a member relative to its containing object. The ITB1 contract instead defines offsets from a record in the file. A bytewise comparison of two native structures can include padding that carries no field value. For evidence, extract the fields separately and cite the compiler measurements and wire version.",
      "تقيس sizeof امتداد الكائن بما فيه الحشو، وتقيس offsetof موضع الحقل نسبة إلى الكائن الحاوي. أما ITB1 فيحدد الإزاحات من بداية سجل في الملف. قد تقارن مطابقة بنيتين بايتاً ببايت حشواً لا يمثّل قيمة أي حقل. استخرج الحقول منفردة واستشهد بقياسات المترجم وإصدار صيغة الملف."
    ],
    diagram: [
      "native  0 ch | 1 pad | 2–3 key | 4–5 reading | 6 flags | 7 pad\nwire    0–1 key | 2–3 reading | 4 ch | 5 flags",
      "البنية   0 قناة | 1 حشو | 2–3 مفتاح | 4–5 قراءة | 6 رايات | 7 حشو\nالملف    0–1 مفتاح | 2–3 قراءة | 4 قناة | 5 رايات"
    ],
    annotation: [
      "Read itb_layout from the ELF and predict the flags displacement for two different indices before opening the comparison. Agreement at one index would not establish equal strides.",
      "اقرأ itb_layout من ELF وتنبأ بإزاحة الرايات لفهرسين مختلفين قبل فتح المقارنة. التطابق عند فهرس واحد لا يثبت تساوي طول الخطوة."
    ]
  },
  lifetime: {
    mechanism: [
      "Separate the lifetime of the descriptor from that of its backing allocation. Returning from a function can end the descriptor’s automatic lifetime. Releasing the backing allocation ends the lifetime of its objects even while a copied descriptor exists. A numeric address can be reused. An ownership protocol must invalidate prior views before the replacement becomes available.",
      "ميّز عمر الواصف عن عمر الحجز الذي تشير إليه بياناته. قد تنهي العودة من دالة عمر واصف تلقائي. وينهي تحرير الحجز عمر كائناته حتى مع بقاء نسخة من الواصف. يمكن إعادة استعمال العنوان العددي نفسه، لذلك يجب أن يبطل بروتوكول الملكية العروض السابقة قبل إتاحة الحجز البديل."
    ],
    interpretation: [
      "Derive two independent controls. Hold the span fixed and change only the generation. Then hold the generation fixed and request one record beyond the complete slots. The first comparison isolates ownership policy, the second isolates extent. Using records <= bytes / 6 avoids overflow in a fixed-width multiplication. The ledger assumes a trusted live generation and serialized access; it contains no trace of a dereference.",
      "اشتق حالتين ضابطتين مستقلتين. ثبّت النطاق وغيّر الجيل وحده، ثم ثبّت الجيل واطلب سجلاً يزيد على عدد الفتحات الكاملة. تعزل المقارنة الأولى سياسة الملكية وتعزل الثانية النطاق. يتجنب الشرط records <= bytes / 6 فيض ضرب ذي عرض ثابت. يفترض السجل جيلاً حياً موثوقاً ووصولاً متسلسلاً ولا يتضمن تتبعاً لفك مرجع."
    ],
    diagram: [
      "owner generation g → allocation [0, span)\nview(saved g, count) → generation check → complete slots → decision",
      "المالك والجيل g ← حجز بنطاق [0، الطول)\nالعرض يحمل الجيل والعدد؛ افحص الجيل ثم الفتحات الكاملة ثم سجّل القرار"
    ],
    annotation: [
      "The logical AND expresses two necessary conditions. Use the two rejected control rows to explain why deleting either condition changes the contract.",
      "يمثّل الاقتران المنطقي شرطين ضروريين. استخدم صفي الرفض الضابطين لتفسير كيف يغيّر حذف أي شرط عقد الواجهة."
    ]
  },
  "effective-address": {
    mechanism: [
      "Read the ABI first. The low 32 bits of the first two integer argument registers contain this function’s uint32_t inputs. In the supplied Intel-syntax listing LEA computes an effective address using the base register, a scaled index and a constant. No memory operand is fetched. Only the low 32 bits reach EAX. Even if the high halves of the incoming registers differ, their contributions vanish after that truncation.",
      "اقرأ اتفاقية الاستدعاء أولاً. تحمل البتات الـ32 الدنيا من سجلي الوسيطين الأولين مدخلي uint32_t لهذه الدالة. تحسب LEA في القائمة بصيغة Intel عنواناً فعالاً من الأساس والفهرس المضروب وثابت، من دون جلب قيمة من الذاكرة. تصل البتات الدنيا فقط إلى EAX، ولذلك تزول مساهمة الأنصاف العليا للمدخلات بعد الاقتصاص."
    ],
    interpretation: [
      "Use two controls when interpreting optimized code: a small input with no wrap and an input whose mathematical sum crosses 2³². Check both against the C expression modulo 2³². A disassembler establishes instruction boundaries; a decompiler proposes an expression. Agreement on these test inputs supports the interpretation, while the decoded operands establish the general width and scale.",
      "استخدم حالة صغيرة بلا التفاف وحالة يعبر فيها المجموع الرياضي 2³² عند قراءة الكود المحسّن. قارن الحالتين بتعبير C بترديد 2³². يحدد مفكك التعليمات الحدود ويقترح مفكك الترجمة تعبيراً. يدعم التطابق في الحالتين التفسير، وتحدد المعاملات المفكوكة العرض والمقياس في الحالة العامة."
    ],
    diagram: [
      "RDI + RSI × 4 + 3 → low 32 bits → EAX → zero-extended RAX\nflags before LEA = flags after LEA",
      "RDI + RSI × 4 + 3 ← نأخذ 32 بت الدنيا وتكتب إلى EAX ويصفّر أعلى RAX\nرايات ما قبل LEA تساوي رايات ما بعدها"
    ],
    annotation: [
      "The unsigned constants in the C expression are important. Compare the actual GCC and Clang listings by result width and data flow even when their instruction counts differ.",
      "تؤثر الثوابت بلا إشارة في دلالة تعبير C. قارن خرجي GCC وClang بعرض النتيجة وتدفق البيانات وإن اختلف عدد التعليمات."
    ]
  },
  predicate: {
    mechanism: [
      "CMP sets flags for a subtraction and discards the arithmetic result. In this Intel-syntax listing the left operand is the minuend. For 0 minus 1 the unsigned subtraction needs a borrow. For equal inputs there is no borrow and ZF is set. SETB copies the unsigned-below condition to AL. It writes only eight bits; the preceding XOR matters because the C caller expects an int result.",
      "تضبط CMP الرايات وفق عملية طرح وتهمل الناتج الحسابي. المعامل الأيسر في صيغة Intel هو المطروح منه. يحتاج طرح 1 من صفر إلى استعارة بلا إشارة. لا تحدث استعارة عند التساوي وتُضبط ZF. تنقل SETB شرط الأصغر بلا إشارة إلى AL فقط، لذا يهم تصفير XOR السابق لأن مستدعي C يتوقع ناتج int."
    ],
    interpretation: [
      "Separate data flow from control flow in the report. The comparison chooses a byte value; RET transfers control using the return address placed by CALL. A compiler may implement the same source predicate using a branch in another build. Treat the frame-pointer register and a particular sequence of opcodes as observations about this specimen. State the assumed caller inputs whenever you predict flags.",
      "افصل تدفق البيانات عن تدفق التحكم في التقرير. تحدد المقارنة قيمة بايت وتنقل RET التحكم باستعمال عنوان العودة الذي وضعته CALL. قد يختار مترجم آخر قفزة لتنفيذ الشرط نفسه. تعامل مع استعمال مؤشر الإطار وتسلسل الرموز كخصائص للعينة. حدّد مدخلات المستدعي المفترضة عند التنبؤ بالرايات."
    ],
    diagram: [
      "EDI, ESI → CMP → CF → SETB → AL\nstack[RSP] → RET → caller instruction",
      "EDI وESI يدخلان CMP؛ تنقل SETB قيمة شرط CF إلى AL\nتقرأ RET عنوان العودة عند RSP وتتابع تعليمة المستدعي"
    ],
    annotation: [
      "Trace equality as a third input. A zero result alone cannot tell equality from unsigned greater-than; ZF distinguishes them after CMP.",
      "تتبّع حالة التساوي كمدخل ثالث. لا تميّز النتيجة الصفرية وحدها بين التساوي والأكبر بلا إشارة؛ تميّزهما ZF بعد CMP."
    ]
  }
};
chapters["campaign-review"] = {
  mechanism: [
    "Separate three operations in a fuzzing experiment: generate a case, observe a decision, and compare it with a specification. A coverage signal measures which instrumented paths were reached. An oracle tells you whether the observable decision was correct. Sampling more cases can increase coverage while leaving a wrong boundary condition undetected if the oracle repeats the implementation’s arithmetic.",
    "افصل في تجربة التشويش بين توليد الحالة ورصد القرار ومقارنته بالمواصفة. تقيس إشارة التغطية المسارات المجهّزة التي بُلِغت، ويحدّد المرجع صحة القرار المرصود. قد تزيد كثرة الحالات التغطية ويبقى خطأ الحد مخفياً إذا كرر المرجع حساب التنفيذ نفسه."
  ],
  interpretation: [
    "In parser-control.csv compare the two observed runs of the reviewed Python parser. The short input preserves the declaration but loses the final payload byte. The parser raises a controlled ValueError before record iteration. The SHA-256 and length identify each exact input. The five diagnostic summaries in reports.csv are a separate synthetic dataset. A controlled rejection, a policy disagreement and a process crash support different claims. Cite which one you actually have.",
    "قارن في parser-control.csv نتيجتي تشغيل محلّل بايثون المراجع. يحتفظ المدخل القصير بالإعلان ويفقد آخر بايت من الحمولة. يرفع المحلّل استثناء ValueError مضبوطاً قبل اجتياز السجلات. تعيّن البصمة والطول المدخل الدقيق. أما التشخيصات الخمسة في reports.csv فمجموعة اصطناعية مستقلة. يدعم الرفض المضبوط واختلاف السياسة وانهيار العملية ادعاءات مختلفة؛ استشهد بنوع الدليل المتاح."
  ],
  diagram: [
    "fixed input bytes → checked parser → value or ValueError\n(span, count) → policy → verdict ↔ independent byte requirement",
    "بايتات المدخل الثابتة ← يفحصها المحلّل ← قيمة أو ValueError\nالنطاق والعدد ← سياسة القبول ← قرار يُقارن بعدد البايتات المطلوبة"
  ],
  annotation: [
    "Recompute requested_records × 6 using unbounded Python integers. Partition disagreements into false admissions and false refusals before summing. Keep repeated trials when the denominator is the number of trials.",
    "احسب requested_records × 6 بأعداد بايثون غير محدودة العرض. قسّم الاختلافات إلى قبول خاطئ ورفض خاطئ قبل الجمع. احتفظ بالتكرارات إذا كان المقام عدد التجارب."
  ]
};
chapters["binding-review"] = {
  mechanism: [
    "Program headers define the loader’s view of an ELF. PT_LOAD describes bytes to map, an in-memory extent and requested permissions. PT_GNU_RELRO identifies a range the dynamic loader may make read-only after relocations. Immediate binding moves function relocation work to startup. A static header can request this behavior; only a measurement of a running process can establish its effective mappings.",
    "تصف ترويسات البرنامج منظور المحمّل لملف ELF. يحدد PT_LOAD بايتات الربط ونطاق الذاكرة والصلاحيات المطلوبة. يعيّن PT_GNU_RELRO نطاقاً يمكن للمحمّل الديناميكي جعله للقراءة فقط بعد إعادة التموضع. ينقل الربط الفوري معالجة مراجع الدوال إلى بدء التشغيل. تصف الترويسة طلب السلوك، ويتطلب إثبات الربط الفعلي قياس عملية قيد التشغيل."
  ],
  interpretation: [
    "Use a negative control for every mitigation claim. GNU_STACK without the executable bit describes a requested stack permission. A position-independent executable permits placement at a variable base. A stack protector adds checks to selected compiled functions. Each acts on a different property; none establishes that a C buffer access obeys its bounds. In this experiment the shared object file holds the source-level operations fixed.",
    "اختر حالة ضابطة سالبة لكل ادعاء حماية. يصف GNU_STACK بلا بت تنفيذ صلاحية المكدس المطلوبة، ويسمح الملف التنفيذي المستقل الموضع بتغيير عنوان الأساس. تضيف حماية المكدس فحوصاً لبعض الدوال عند الترجمة. تختص كل آلية بخاصية مختلفة ولا تثبت التزام الوصول لبايتات مخزن C بحدوده. يثبّت ملف الكائن المشترك عمليات المصدر في هذه التجربة."
  ],
  diagram: [
    "station.c → station.o ┬→ link profile A → program headers + tags\n                      └→ link profile B → program headers + tags",
    "station.c ينتج station.o مرة واحدة\nملف الكائن نفسه ← سياستا ربط ← مجموعتان من الترويسات والوسوم للمقارنة"
  ],
  annotation: [
    "-l selects program headers. -d selects the dynamic section. Match a claim about binding to the dynamic tag and a claim about a protected range to the corresponding program header.",
    "تعرض ‎-l ترويسات البرنامج وتعرض ‎-d القسم الديناميكي. اربط ادعاء توقيت الربط بالوسم الديناميكي وادعاء النطاق المحمي بترويس البرنامج المناسب."
  ]
};
export const wireFields = [
  {
    start: 0,
    width: 2,
    name: [
      "Key",
      "مفتاح"
    ]
  },
  {
    start: 2,
    width: 2,
    name: [
      "Reading",
      "قراءة"
    ]
  },
  {
    start: 4,
    width: 1,
    name: [
      "Ch.",
      "قناة"
    ]
  },
  {
    start: 5,
    width: 1,
    name: [
      "Flags",
      "رايات"
    ]
  }
];
export const nativeFields = [
  {
    start: 0,
    width: 1,
    name: [
      "Ch.",
      "قناة"
    ]
  },
  {
    start: 1,
    width: 1,
    name: [
      "Pad",
      "حشو"
    ]
  },
  {
    start: 2,
    width: 2,
    name: [
      "Key",
      "مفتاح"
    ]
  },
  {
    start: 4,
    width: 2,
    name: [
      "Reading",
      "قراءة"
    ]
  },
  {
    start: 6,
    width: 1,
    name: [
      "Flags",
      "رايات"
    ]
  },
  {
    start: 7,
    width: 1,
    name: [
      "Pad",
      "حشو"
    ]
  }
];
