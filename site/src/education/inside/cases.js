import { numeric, refs, token } from "./model.js";
export const cases = [
  {
    id: "format",
    kind: "lab",
    group: "Research",
    access: "Free",
    title: [
      "Reconstruct a measurement capture",
      "إعادة بناء لقطة قياسات"
    ],
    objective: [
      "Establish the physical extent of a capture and reconstruct the committed channel state.",
      "اثبت النطاق الفعلي للّقطة واستعد الحالة المعتمدة للقنوات."
    ],
    prerequisites: [
      "wire"
    ],
    packs: [
      "field"
    ],
    references: [
      refs.struct
    ],
    concept: [
      "A recorder emits corrections after the initial measurement. A capture may have a valid structural header while some records remain provisional. The format grants authority to the last committed record for each channel. A report must distinguish the bytes observed from the state inferred.",
      "يسجّل الجهاز تصحيحات بعد القياس الأول. قد تصح الترويسة وتبقى بعض السجلات مؤقتة. بحسب المواصفة تسود آخر قراءة معتمدة لكل قناة. افصل في التقرير بين البايتات المرصودة والحالة المستنتجة."
    ],
    method: [
      "Annotate the header, compute the exclusive end, and enumerate records as (offset, channel, signed reading, committed). Build a map in file order. Compare the channel sum with and without the commit filter. Cite the excluded record’s offset in your report.",
      "علّق حقول الترويسة واحسب نهاية النطاق الحصرية ثم دوّن لكل سجل إزاحته وقناته وقراءته بإشارة وحالة اعتماده. كوّن خريطة بترتيب الملف وقارن مجموع القنوات مع مرشح الاعتماد وبدونه. اذكر إزاحة السجل المستبعد في تقريرك."
    ],
    observation: [
      "An uncommitted sample can be the final physical record. Its value contributes no replacement to the committed snapshot.",
      "قد يكون آخر سجل مادي غير معتمد، فلا تستبدل قيمته القراءة المعتمدة."
    ],
    caution: [
      "A structurally valid file can contain inconsistent application-level claims. The experiment checks framing and commit semantics separately.",
      "يمكن لملف صحيح بنيوياً أن يحوي ادعاءات تطبيقية متعارضة. تفحص التجربة التأطير ودلالة الاعتماد على حدة."
    ],
    hints: [
      [
        "Header offsets 6–7 hold count. Offsets 8–11 hold payload bytes.",
        "البايتان 6 و7 للعدد ومن 8 إلى 11 لطول الحمولة."
      ],
      [
        "The base of record i is 12 + 6i. Read flags at base + 5.",
        "بداية السجل i هي 12 + 6i وراياته عند البداية + 5."
      ],
      [
        "Keep a map keyed by channel. Assign only when flags & 1 is set.",
        "احتفظ بخريطة مفتاحها القناة وحدّثها فقط إذا ضُبط البت flags & 1."
      ]
    ],
    fields: [
      numeric("Exclusive end offset", "إزاحة النهاية الحصرية"),
      numeric("Last provisional record offset", "إزاحة آخر سجل مؤقت"),
      numeric("Sum of final committed channel readings", "مجموع قراءات القنوات المعتمدة النهائية")
    ],
    related: [
      "relay-case",
      "layout"
    ]
  },
  {
    id: "ownership",
    kind: "lab",
    group: "Research",
    access: "Free",
    title: [
      "Audit a buffer-lifetime repair",
      "تدقيق إصلاح لعمر مخزن"
    ],
    objective: [
      "Isolate two refusal causes and test the repaired decision rule against controls.",
      "اعزل سببين للرفض واختبر قاعدة القرار المصححة بحالات ضابطة."
    ],
    prerequisites: [
      "lifetime"
    ],
    packs: [
      "ledger"
    ],
    references: [
      refs.c,
      refs.asan
    ],
    concept: [
      "The ledger contains authored scenarios. Compare a capacity-only policy with itb_permits in reader.c, which checks generation and extent using scalar metadata. The fixture’s main function exercises a separate bounded key reader. Competing explanations are an expired view and a request larger than the current span.",
      "تسجّل الصفوف سيناريوهات تعليمية مؤلّفة. قارن سياسة تكتفي بالسعة بالدالة itb_permits في reader.c التي تفحص الجيل والنطاق باستخدام قيم وصفية عددية. تختبر الدالة main قارئ مفاتيح مستقلاً محدود النطاق. التفسيران المحتملان هما انتهاء صلاحية العرض وتجاوز الطلب للنطاق."
    ],
    method: [
      "Apply the capacity-only rule to every ledger event, then add generation equality. Find the event whose verdict changes. For the extent-only refusal calculate the number of missing bytes. Total the requested records in the accepted controls. Document the distinguishing comparison and one lifetime limitation.",
      "طبّق قاعدة السعة وحدها على كل حدث ثم أضف تطابق الجيل. حدّد الحدث الذي تغيّر حكمه واحسب البايتات الناقصة في حالة الرفض للحجم وحده. اجمع عدد السجلات المطلوبة في الحالات المقبولة وسجّل المقارنة الفاصلة وأحد قيود التحقق من العمر."
    ],
    observation: [
      "An exact fit with a live generation is a positive control. A stale view can pass the extent predicate. The repaired rule preserves the successful controls.",
      "التطابق التام مع جيل حي حالة ضابطة موجبة. قد يحقق عرض قديم شرط الحجم. تُبقي القاعدة المصححة الحالات الضابطة الناجحة مقبولة."
    ],
    caution: [
      "The ledger establishes a missing policy check. It cannot establish that a historical process actually read invalid memory.",
      "يثبت السجل غياب شرط في السياسة. ولا يكفي لإثبات أن عملية تاريخية قرأت ذاكرة غير صالحة."
    ],
    hints: [
      [
        "Track lifetime and extent in separate columns.",
        "ضع العمر والحجم في عمودين مستقلين."
      ],
      [
        "Required bytes are six times requested records in this bounded ledger.",
        "في هذا السجل المحدود يساوي الحجم المطلوب ستة أضعاف عدد السجلات."
      ],
      [
        "Compare only events accepted by the capacity-only rule when locating the changed verdict.",
        "عند تحديد الحكم المتغير افحص الأحداث التي قبلتها قاعدة السعة وحدها."
      ]
    ],
    fields: [
      numeric("Event rejected only after the repair", "الحدث الذي رُفض فقط بعد الإصلاح"),
      numeric("Missing bytes in the extent-only refusal", "البايتات الناقصة في الرفض للحجم وحده"),
      numeric("Accepted record total", "مجموع السجلات المقبولة")
    ],
    related: [
      "handoff-case",
      "campaign-review"
    ]
  },
  {
    id: "campaign-review",
    kind: "lab",
    group: "Research",
    access: "Free",
    title: [
      "Triage a boundary campaign and verify a patch",
      "فرز حملة حدود والتحقق من تصحيح"
    ],
    objective: [
      "Compare a bounded differential test with an independent oracle and classify a separate set of synthetic diagnostics.",
      "قارن اختباراً تفاضلياً محدوداً بمرجع مستقل وصنّف مجموعة مستقلة من التقارير التشخيصية الاصطناعية."
    ],
    prerequisites: [
      "triage",
      "lifetime"
    ],
    packs: [
      "campaign"
    ],
    references: [
      refs.afl,
      refs.asan,
      refs.counter
    ],
    concept: [
      "The original generator mutates bounded record counts at the lower neighbour, exact capacity and upper neighbour of five fixed spans; zero is also a control. Twelve seeded mutations add partial spans. Before and after are admission decisions. The separate reports are synthetic crash summaries with stable frame labels. No causal mapping between reports and campaign cases is supplied.",
      "يغيّر المولّد عدد السجلات عند جار السعة الأدنى وعند السعة وعند الجار الأعلى لخمسة نطاقات ثابتة، ويضيف الصفر كحالة ضابطة. تضيف اثنتا عشرة طفرة ببذرة ثابتة نطاقات جزئية. تمثل before وafter قرارات القبول. التقارير المنفصلة ملخصات أعطال اصطناعية بإطارات مسماة ولا تتضمن علاقة سببية مع حالات الحملة."
    ],
    method: [
      "Derive a test oracle by comparing bytes required with bytes available. Count before-version false refusals and after-version disagreements. Recompute the results from study.py or inspect every CSV row. Group reports by build, category and frame. Describe the tested domain and one missing input class in the exported report.",
      "اشتق مرجعاً بمقارنة البايتات المطلوبة والمتاحة. احسب الرفض الخاطئ قبل التصحيح والاختلافات بعده. أعد الحساب من study.py أو افحص صفوف CSV. جمّع التقارير حسب الإصدار والفئة والإطار واذكر نطاق الاختبار وفئة مدخلات لم تُختبر في التقرير."
    ],
    observation: [
      "Exact-capacity cases distinguish the two policies. Equal verdicts at empty and oversized requests provide controls. The diagnostic distribution is evidence about a separate archive.",
      "تميّز حالات السعة التامة السياستين وتشكّل الطلبات الفارغة والزائدة حالات ضابطة. يصف توزيع التشخيصات أرشيفاً منفصلاً."
    ],
    caution: [
      "Passing a bounded corpus is evidence only for that corpus. Archived crash bucket counts alone cannot verify a memory-safety fix.",
      "نجاح مجموعة محدودة دليل عليها وحدها. لا يكفي تعداد مجموعات الأعطال لإثبات إصلاح سلامة الذاكرة."
    ],
    hints: [
      [
        "Build the predicate using multiplication rather than the implementation’s division.",
        "ابنِ شرط المرجع بالضرب عوضاً عن القسمة المستخدمة في التنفيذ."
      ],
      [
        "Count before=0 only when requested_records × 6 ≤ span_bytes.",
        "عُدّ before=0 حين يكون عدد السجلات × 6 أصغر من النطاق أو مساوياً له."
      ],
      [
        "Use the entire diagnostic triple. Keep the build in the key.",
        "استخدم الثلاثية التشخيصية كاملة واحتفظ بالإصدار ضمن المفتاح."
      ]
    ],
    fields: [
      numeric("False refusals before", "الرفض الخاطئ قبل التصحيح"),
      numeric("After-version disagreements", "الاختلافات بعد التصحيح"),
      numeric("Distinct diagnostic triples", "عدد الثلاثيات التشخيصية")
    ],
    related: [
      "release-case"
    ]
  },
  {
    id: "relay-case",
    kind: "challenge",
    group: "Easy",
    access: "Free",
    title: [
      "Recover the relay snapshot",
      "استرداد لقطة المرحّل"
    ],
    objective: [
      "Resolve conflicting recorder updates with a reproducible offset trail.",
      "افصل بين التحديثات المتعارضة مع توثيق الإزاحات بصورة قابلة للتكرار."
    ],
    prerequisites: [
      "format"
    ],
    packs: [
      "relay"
    ],
    references: [
      refs.struct
    ],
    concept: [
      "The relay retained six physical updates but the display requires a single committed measurement per channel. Some later updates are provisional. You have the raw capture and the protocol contract.",
      "احتفظ المرحّل بستة تحديثات فعلية بينما تعرض الشاشة قراءة معتمدة واحدة لكل قناة. بعض التحديثات اللاحقة مؤقتة. لديك اللقطة الخام ومواصفة البروتوكول."
    ],
    method: [
      "Decode each record. Reconstruct the final committed sum, find the key of the winning record for channel 9, and locate the last discarded record by its absolute file offset. Cite one discarded sample that would change the result under a naïve last-write policy.",
      "فكّ السجلات واستنتج المجموع النهائي المعتمد ومفتاح القراءة الفائزة للقناة 9 وإزاحة آخر سجل مستبعد من بداية الملف. حدّد مثالاً لعينة مستبعدة كانت ستغير النتيجة بسياسة آخر كتابة دون ترشيح."
    ],
    observation: [
      "The highest file offset need not hold the winning measurement.",
      "لا يلزم أن تكون القراءة المعتمدة عند أعلى إزاحة."
    ],
    caution: [
      "Keep the signed reading separate from the unsigned key.",
      "ميّز القراءة بإشارة عن المفتاح بلا إشارة."
    ],
    hints: [
      [
        "Protect the original offsets before grouping.",
        "احتفظ بالإزاحات الأصلية قبل التجميع."
      ],
      [
        "A provisional update leaves the previous committed value in place.",
        "يبقي التحديث المؤقت القيمة المعتمدة السابقة."
      ],
      [
        "For each channel retain (key, signed reading, offset) at the last commit.",
        "احفظ لكل قناة المفتاح والقراءة بإشارة والإزاحة عند آخر اعتماد."
      ]
    ],
    fields: [
      numeric("Final committed sum", "المجموع المعتمد النهائي"),
      numeric("Winning key for channel 9", "المفتاح المعتمد للقناة 9"),
      numeric("Last discarded offset", "إزاحة آخر سجل مستبعد")
    ],
    related: [
      "format"
    ]
  },
  {
    id: "handoff-case",
    kind: "challenge",
    group: "Easy",
    access: "Free",
    title: [
      "Reconcile the allocation handoff",
      "مطابقة تسليم الحجز"
    ],
    objective: [
      "Separate coincident policy failures and quantify the surviving work.",
      "افصل بين إخفاقات متزامنة في السياسة وقِس العمل المقبول."
    ],
    prerequisites: [
      "ownership"
    ],
    packs: [
      "handoff"
    ],
    references: [
      refs.c
    ],
    concept: [
      "Five requests cross two allocation handoffs. A reviewer attributed every refusal to generation changes. Test that hypothesis against an independent extent predicate.",
      "تعبر خمسة طلبات عمليتي تسليم للحجز. عزا المراجع كل رفض إلى تغيّر الجيل. اختبر الفرضية بشرط مستقل للحجم."
    ],
    method: [
      "Construct a two-axis truth table. Report the event that fails both tests, the byte remainder after fitting complete records at event 12, and the total requested work accepted by both checks. Explain the counterexample to the reviewer’s hypothesis.",
      "أنشئ جدول صدق بمحورين. حدّد الحدث الراسب في الشرطين وباقي البايتات بعد استيعاب السجلات الكاملة في الحدث 12 ومجموع العمل المطلوب المقبول بالشرطين. اشرح الحالة التي تدحض فرضية المراجع."
    ],
    observation: [
      "At least one refusal persists even when the view is current.",
      "تظل إحدى حالات الرفض قائمة حتى عندما يكون العرض حديثاً."
    ],
    caution: [
      "An event may belong to both failure sets. Count each accepted request once.",
      "قد ينتمي حدث إلى مجموعتي الرفض. احسب كل طلب مقبول مرة واحدة."
    ],
    hints: [
      [
        "Compare the two generation columns before computing capacity.",
        "قارن عمودي الجيل قبل حساب السعة."
      ],
      [
        "Remainder means bytes left after complete six-byte slots.",
        "الباقي هو ما يتبقى بعد احتساب فتحات كاملة من ستة بايتات."
      ],
      [
        "Only intersect the two pass sets when summing requested work.",
        "اجمع العمل المطلوب لتقاطع مجموعتي النجاح فقط."
      ]
    ],
    fields: [
      numeric("Dual-failure event ID", "معرّف الحدث مزدوج الرفض"),
      numeric("Remainder at event 12", "الباقي في الحدث 12"),
      numeric("Total accepted records", "مجموع السجلات المقبولة")
    ],
    related: [
      "ownership"
    ]
  },
  {
    id: "release-case",
    kind: "challenge",
    group: "Medium",
    access: "Free",
    title: [
      "Choose a release from conflicting evidence",
      "اختيار إصدار من أدلة متعارضة"
    ],
    objective: [
      "Make a release recommendation that an independent reviewer can falsify.",
      "صُغ توصية إصدار يمكن لمراجع مستقل اختبارها ودحضها."
    ],
    prerequisites: [
      "campaign-review"
    ],
    packs: [
      "release"
    ],
    references: [
      refs.afl,
      refs.counter
    ],
    concept: [
      "Two modeled admission policies produce the candidate columns in matrix.csv. Their names carry no ranking. The five reports in reports.csv are synthetic and were authored independently of these decisions. Judge both candidates using complete-record capacity, then separately describe the archive.",
      "يمثّل عمودا المرشحين في matrix.csv قرارات سياستين حسابيتين للقبول ولا يدل الاسم على الأفضلية. التقارير الخمسة في reports.csv اصطناعية وأُلّفت بصورة مستقلة عن هذه القرارات. قيّم المرشحين بسعة السجلات الكاملة ثم صف الأرشيف بصورة مستقلة."
    ],
    method: [
      "Select the candidate agreeing with the contract on every row. Count false admissions in the other candidate, identify the smallest failing span in bytes, and count reports sharing p5’s full signature. In your report cite the row that would invalidate a claim of equivalence.",
      "اختر المرشح المتفق مع العقد في كل صف واحسب القبول الخاطئ للآخر وأصغر نطاق يفشل فيه وعدد التقارير المشتركة مع p5 في التوقيع كاملاً. استشهد بالصف الذي يدحض ادعاء التكافؤ."
    ],
    observation: [
      "Both candidates agree on several aligned and empty cases. Those agreements alone do not select a release.",
      "يتفق المرشحان في حالات محاذاة وفراغ متعددة. ولا يكفي ذلك وحده لاختيار إصدار."
    ],
    caution: [
      "The matrix reports policy decisions and does not connect a particular candidate to a historical crash.",
      "تعرض المصفوفة قرارات السياسة ولا تربط مرشحاً بعطل تاريخي معين."
    ],
    hints: [
      [
        "Construct your oracle before looking at candidate names.",
        "اكتب مرجعك قبل النظر إلى الاسمين."
      ],
      [
        "Check partial final slots as well as exact boundaries.",
        "اختبر الفتحات الجزئية والحدود التامة."
      ],
      [
        "Group p5 using build, category and frame; retain every member ID, including reports with the same signature.",
        "جمّع p5 بالإصدار والفئة والإطار واحتفظ بمعرّف كل تقرير حتى عند تطابق التوقيع."
      ]
    ],
    fields: [
      token("Candidate matching every supplied row", "المرشح المطابق لجميع الصفوف المعطاة"),
      numeric("Other candidate false admissions", "القبول الخاطئ للمرشح الآخر"),
      numeric("Smallest failing span", "أصغر نطاق فاشل"),
      numeric("Reports in p5’s bucket", "عدد التقارير في مجموعة p5")
    ],
    related: [
      "campaign-review"
    ]
  }
];
