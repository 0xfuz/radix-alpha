import { refs } from "./model.js";
export const stageNames = [
  [
    "Programming fundamentals",
    "أساسيات البرمجة"
  ],
  [
    "Guided step-by-step coding",
    "كتابة الشيفرة خطوة بخطوة"
  ],
  [
    "Independent coding exercises",
    "تمارين برمجية مستقلة"
  ],
  [
    "Binary and system programming",
    "البرمجة الثنائية وبرمجة الأنظمة"
  ],
  [
    "Security research scripting",
    "كتابة برامج نصية للبحث الأمني"
  ],
  [
    "Professional research tool development",
    "تطوير أدوات بحث احترافية"
  ]
];
export const trackStages = {
  Python: [
    [
      "py-values",
      "py-bytes"
    ],
    [
      "py-decisions",
      "py-loops",
      "py-files",
      "py-cli"
    ],
    [
      "py-report"
    ],
    [
      "wire"
    ],
    [
      "triage"
    ],
    [
      "py-manifest"
    ]
  ],
  C: [
    [
      "c-objects"
    ],
    [
      "c-extent",
      "c-emit"
    ],
    [
      "c-footprint"
    ],
    [
      "layout",
      "lifetime"
    ],
    [
      "c-layout-script"
    ],
    [
      "c-layout-gate"
    ]
  ],
  Assembly: [
    [
      "asm-values"
    ],
    [
      "asm-compare",
      "asm-labels"
    ],
    [
      "asm-span"
    ],
    [
      "effective-address",
      "predicate"
    ],
    [
      "asm-map-script"
    ],
    [
      "asm-map-audit"
    ]
  ]
};
export function lessonPosition(id) {
  for (const [track, stages] of Object.entries(trackStages)){
    const stage = stages.findIndex((group)=>group.includes(id));
    if (stage < 0) continue;
    const path = stages.flat(), index = path.indexOf(id);
    return {
      track,
      stage,
      previous: path[index - 1],
      next: path[index + 1]
    };
  }
}
const objcopy = [
  "GNU objcopy · section extraction",
  "https://sourceware.org/binutils/docs/binutils/objcopy.html"
];
const macros = [
  "GNU assembler · macros",
  "https://sourceware.org/binutils/docs/as/Macro.html"
];
export const workshops = [
  {
    id: "py-manifest",
    title: [
      "Build a capture manifest tool",
      "بناء أداة لتوثيق اللقطات"
    ],
    objective: [
      "Give a reviewer enough information to identify the exact input behind a reported count.",
      "زوّد المراجع بمعلومات تكفي لتعيين المدخل الدقيق الذي استُخرج منه عدد السجلات."
    ],
    mechanism: [
      "Two captures can decode to the same record count while differing at a single byte. A semantic report answers a question about the records. A digest binds that answer to the byte stream you actually read. Read once, validate and hash the same immutable buffer. Reading the path a second time could describe a replacement file.",
      "قد تعطي لقطتان العدد نفسه من السجلات مع اختلاف بايت واحد. يجيب التقرير الدلالي عن سؤال حول السجلات وتربط البصمة الإجابة بتسلسل البايتات المقروء فعلاً. اقرأ مرة واحدة وتحقق من المخزن غير القابل للتعديل واحسب بصمته. إعادة فتح المسار قد تقيس ملفاً استُبدل بين القراءتين."
    ],
    steps: [
      [
        "Design the JSON contract in brief.md before writing the CLI. Give counts and byte size distinct fields. Decide what a downstream consumer should receive when the input ends midway through a record.",
        "صمّم عقد JSON الموضّح في brief.md قبل كتابة واجهة الأوامر. خصّص حقولاً مستقلة للأعداد وللحجم بالبايت وقرّر ما يصل إلى البرنامج المستهلك عندما ينتهي المدخل في وسط سجل."
      ],
      [
        "Write manifest.py in your workspace. Reuse study.parse for the format contract, then derive the committed count and SHA-256 digest. Keep paths, clocks and host-specific details outside the deterministic result.",
        "اكتب manifest.py في مساحة العمل. استخدم study.parse للتحقق من عقد التنسيق ثم اشتق عدد السجلات المعتمدة وبصمة SHA-256. استبعد المسارات والوقت وخصائص المضيف من الناتج الحتمي."
      ],
      [
        "Run the supplied contract tests. Rename a copy, then change only its final flag. Deliver the two reports, an explanation of the changed fields and one claim that the digest cannot support.",
        "شغّل اختبارات العقد. أعد تسمية نسخة ثم عدّل رايتها الأخيرة وحدها. سلّم التقريرين واشرح الحقول المتغيرة واذكر ادعاءً لا تدعمه البصمة."
      ]
    ],
    example: "python3 manifest.py fixtures/capture.itb\npython3 check_project.py ProjectChecks.test_python",
    hints: [
      [
        "Which piece of evidence must change when one byte changes?",
        "أي دليل يجب أن يتغير عند تعديل بايت واحد؟"
      ],
      [
        "The original file has four six-byte records after its header. Mask the low flag bit in each decoded record.",
        "يضم الملف أربعة سجلات طول كل منها ستة بايتات بعد الترويسة. طبّق قناع البت الأدنى على راية كل سجل مفكوك."
      ],
      [
        "Compute the digest from the same bytes passed to parse. Produce JSON only after both operations succeed.",
        "احسب البصمة من البايتات نفسها الممررة إلى parse ولا تصدر JSON إلا بعد نجاح العمليتين."
      ]
    ],
    evidence: [
      "On the provided input the size is 36 and the committed count is 3. Changing the final flag from 0 to 1 raises the count to 4 while the size stays fixed. Truncation must return failure and leave stdout empty. Matching hashes give no evidence about who produced the file.",
      "في المدخل المرفق الحجم 36 والعدد المعتمد 3. تغيير الراية الأخيرة من 0 إلى 1 يرفع العدد إلى 4 ويبقى الحجم ثابتاً. يجب أن يؤدي البتر إلى فشل ومخرج عادي فارغ. تطابق البصمات لا يحدّد هوية منشئ الملف."
    ],
    reference: [
      "Python · hashlib",
      "https://docs.python.org/3/library/hashlib.html"
    ]
  },
  {
    id: "c-emit",
    title: [
      "Measure a C declaration at compile time",
      "قياس تصريح C وقت الترجمة"
    ],
    objective: [
      "Write a three-line data probe and recover its result from an object file.",
      "اكتب مسبار بيانات من ثلاثة أسطر واستخرج نتيجته من ملف كائن."
    ],
    mechanism: [
      "The compiler already needs a size for each complete object type. It can store sizeof as an integer constant without running a program. A named ELF section gives that byte a stable place to inspect even if symbol addresses change between builds.",
      "يحتاج المترجم إلى حجم كل نوع كائن مكتمل ويمكنه تخزين sizeof كثابت صحيح دون تشغيل برنامج. يمنح قسم ELF المسمّى ذلك البايت موضعاً ثابتاً للفحص حتى إذا تغيرت عناوين الرموز بين الأبنية."
    ],
    steps: [
      [
        "Create probe.c with the example. Identify which declaration describes the sample and which declaration stores a measurement.",
        "أنشئ probe.c بالمثال. عيّن التصريح الذي يصف العينة والتصريح الذي يخزّن القياس."
      ],
      [
        "Compile with cc -c probe.c -o probe.o. Extract with objcopy --dump-section .measure=size.bin probe.o and inspect with od -An -tu1 size.bin.",
        "ترجم عبر cc -c probe.c -o probe.o. استخرج البايت بواسطة objcopy --dump-section .measure=size.bin probe.o واقرأه بـod -An -tu1 size.bin."
      ],
      [
        "Change only the array bound to five. Predict the measurement, rebuild and compare the new byte with your prediction.",
        "غيّر حد المصفوفة وحده إلى خمسة. تنبّأ بالقياس ثم أعد البناء وقارن البايت الجديد بتنبؤك."
      ]
    ],
    example: 'typedef unsigned char Sample[3];\n__attribute__((section(".measure"), used))\nconst unsigned char size_note = sizeof(Sample);',
    hints: [
      [
        "Trace the type of one element.",
        "تتبّع نوع العنصر الواحد."
      ],
      [
        "A C byte is the unit of sizeof. An array has one element per declared position.",
        "بايت C هو وحدة sizeof وللمصفوفة عنصر لكل موضع مصرّح به."
      ],
      [
        "Check the .measure section itself. The size of the entire object file includes ELF metadata.",
        "افحص القسم .measure نفسه. يتضمن حجم ملف الكائن كله بيانات ELF الوصفية."
      ]
    ],
    evidence: [
      "The extracted section contains one byte, first 3 and then 5. Your evidence is the byte emitted by this compiler for each declaration. Keep both commands and both measurements.",
      "يحتوي القسم المستخرج على بايت واحد قيمته 3 ثم 5. الدليل هو البايت الذي أصدره المترجم لكل تصريح. احتفظ بالأوامر والقياسين."
    ],
    reference: objcopy
  },
  {
    id: "c-footprint",
    title: [
      "Author a layout note",
      "إنشاء واصف لتخطيط بنية"
    ],
    objective: [
      "Write the baseline C producer from a field contract and check its nine emitted bytes.",
      "اكتب منتج الواصف الأساسي بلغة C انطلاقاً من عقد الحقول وتحقق من البايتات التسعة الناتجة."
    ],
    mechanism: [
      "The position of a C member depends on the target's alignment rules and the members before it. Adding the widths alone misses internal padding. A versioned note can expose the compiler's decisions without serializing uninitialized padding or reading a live process.",
      "يتعلق موضع عضو C بقواعد المحاذاة للهدف وبالأعضاء التي تسبقه. جمع العروض وحدها يغفل الحشو الداخلي. يتيح واصف ذو إصدار كشف قرارات المترجم دون تسلسل بايتات حشو غير مهيأة أو قراءة عملية حيّة."
    ],
    steps: [
      [
        "Without opening reference/layout.c, declare the baseline structure from brief.md. Sketch byte ranges for its tag, ticks and flags on x86-64.",
        "دون فتح reference/layout.c صرّح بالبنية الأساسية وفق brief.md وارسم نطاقات بايتات tag وticks وflags على x86-64."
      ],
      [
        "Write an unsigned-byte array in .radix_layout. Encode RLA1 followed by size, alignment and three offsets in the specified order. Derive every measurement from C expressions.",
        "اكتب مصفوفة بايتات بلا إشارة داخل .radix_layout. رمّز RLA1 ثم الحجم والمحاذاة والإزاحات الثلاث بالترتيب المحدد. اشتق كل قياس من تعبير C."
      ],
      [
        "Build and compare your note to fixtures/base.note. Identify one padding byte and explain which member boundary caused it.",
        "ابنِ الواصف وقارنه بـfixtures/base.note. عيّن بايت حشو واحداً وفسّر حدّ العضو الذي استلزمه."
      ]
    ],
    example: "cc -std=c11 -c layout.c -o layout.o\nobjcopy --dump-section .radix_layout=mine.note layout.o\ncmp mine.note fixtures/base.note",
    hints: [
      [
        "Give each member its declared type before computing offsets.",
        "عيّن لكل عضو نوعه المصرّح به قبل حساب الإزاحات."
      ],
      [
        "Use offsetof from stddef.h and _Alignof on the complete structure type.",
        "استخدم offsetof من stddef.h و_Alignof على نوع البنية المكتمل."
      ],
      [
        "The four-byte ticks field begins at offset four. The structure size includes padding after flags as well.",
        "يبدأ حقل ticks ذو الأربعة بايتات عند الإزاحة أربعة ويدخل الحشو بعد flags أيضاً في حجم البنية."
      ]
    ],
    evidence: [
      "Record the measured bytes and toolchain. Compare all nine bytes. A matching size alone permits different offsets and cannot establish a compatible layout.",
      "دوّن البايتات المقاسة وسلسلة الأدوات. قارن البايتات التسعة كلها. قد يتساوى الحجم وتختلف الإزاحات، فلا يكفي تطابق الحجم لإثبات التوافق."
    ],
    reference: refs.c
  },
  {
    id: "c-layout-script",
    title: [
      "Script a controlled layout comparison",
      "أتمتة مقارنة تخطيط مضبوطة"
    ],
    objective: [
      "Use a conditional C build to distinguish a field-order change from measurement drift.",
      "استعمل بناء C شرطياً لتمييز أثر ترتيب الحقول عن تغير القياس."
    ],
    mechanism: [
      "A preprocessor definition chooses one declaration before the compiler lays out objects. Reusing the same producer, target and compiler isolates the field order as the experimental variable. Compare named measurements, because a raw byte difference alone gives no field identity.",
      "يختار تعريف المعالج المسبق أحد التصريحين قبل تخطيط الكائنات. إعادة استعمال المنتج والهدف والمترجم نفسه تعزل ترتيب الحقول كمتغير تجريبي. قارن القياسات بأسمائها لأن اختلاف بايت وحده لا يعيّن هوية الحقل."
    ],
    steps: [
      [
        "Add a REORDER branch to your producer. Move ticks ahead of tag while keeping each member type fixed. Predict both the offset and size changes.",
        "أضف فرع REORDER إلى المنتج وانقل ticks قبل tag مع تثبيت أنواع الأعضاء. توقّع تغير الإزاحات والحجم."
      ],
      [
        "Run the fixed two-build recipe. Write a short comparison loop that checks the RLA1 prefix and labels the five measurement bytes before comparing them.",
        "نفّذ وصفة البناء المزدوج. اكتب حلقة مقارنة قصيرة تتحقق من البادئة RLA1 وتسمّي بايتات القياس الخمسة قبل مقارنتها."
      ],
      [
        "Compare base with itself as your negative control. Then compare base with changed. Report the unchanged property as well as the changed offsets.",
        "قارن النسخة الأساسية بنفسها كحالة ضابطة سالبة ثم قارنها بالنسخة المتغيرة. أبلغ عن الخاصية الثابتة إلى جانب الإزاحات المتغيرة."
      ]
    ],
    example: "python3 build_notes.py c\nod -An -tu1 out/base.note\nod -An -tu1 out/changed.note",
    hints: [
      [
        "Fix the target and build options before attributing a change.",
        "ثبّت الهدف وخيارات البناء قبل نسبة التغيّر إلى سببه."
      ],
      [
        "The first four bytes identify the note format in both files.",
        "تعيّن البايتات الأربعة الأولى تنسيق الواصف في الملفين."
      ],
      [
        "Map the five remaining bytes to size, alignment, tag, ticks and flags respectively.",
        "اربط البايتات الخمسة المتبقية بالحجم والمحاذاة وtag وticks وflags على الترتيب."
      ]
    ],
    evidence: [
      "On the reference ABI the size changes from 12 to 8 while alignment remains 4. Explain how this control would detect a layout regression and what else you would need to assess a complete library ABI.",
      "على الاتفاقية المرجعية يتغير الحجم من 12 إلى 8 وتبقى المحاذاة 4. فسّر كيف يكشف الضابط تراجعاً في التخطيط وما يلزم لتقييم واجهة مكتبة ثنائية كاملة."
    ],
    reference: refs.gcc
  },
  {
    id: "c-layout-gate",
    title: [
      "Build an ABI layout gate",
      "بناء أداة لفحص تغيّر التخطيط الثنائي"
    ],
    objective: [
      "Deliver a C measurement producer and a comparison command suitable for a build check.",
      "سلّم منتج قياسات بلغة C وأمر مقارنة يصلح لفحص ضمن عملية البناء."
    ],
    mechanism: [
      "A build pipeline must distinguish an observed layout difference from an unreadable report. Conflating them could accept a failed measurement as a clean build. Define three outcomes and validate the complete member extents before making a compatibility decision. A field that begins inside the structure can still extend beyond it.",
      "تحتاج عملية البناء إلى التمييز بين اختلاف مقاس وتقرير يتعذّر قراءته. قد يؤدي الخلط بينهما إلى قبول قياس فاشل كبناء سليم. عرّف ثلاث نتائج وتحقّق من نطاق كل عضو كاملاً قبل تقرير التوافق. قد يبدأ الحقل داخل البنية ثم يمتد خارجها."
    ],
    steps: [
      [
        "Deliver layout.c with a compile-time width check and the two-build recipe. Decide which measurements the nine-byte schema can represent.",
        "سلّم layout.c مع تحقق من العرض وقت الترجمة ووصفة البناء المزدوج. حدّد القياسات التي يستطيع المخطط ذو التسعة بايتات تمثيلها."
      ],
      [
        "Implement layout_gate.py OLD NEW to label field changes in JSON. Validate version, exact size, alignment, member widths and overlaps before producing output.",
        "نفّذ layout_gate.py OLD NEW لتسمية تغيرات الحقول في JSON. تحقّق من الإصدار والحجم الدقيق والمحاذاة وعروض الأعضاء والتداخل قبل إصدار الناتج."
      ],
      [
        "Use the acceptance suite and an additional case of your own. Give the reviewer the build commands, one clean result, one drift result and one rejected note.",
        "استعمل اختبارات القبول وحالة إضافية من تصميمك. قدّم للمراجع أوامر البناء ونتيجة تطابق ونتيجة تغيّر وواصفاً مرفوضاً."
      ]
    ],
    example: "python3 check_project.py ProjectChecks.test_c",
    hints: [
      [
        "Decide on distinct exit statuses for equal, changed and invalid inputs.",
        "عيّن حالات خروج منفصلة للتطابق والتغير والمدخل غير الصالح."
      ],
      [
        "Check the half-open interval of each member using its declared width.",
        "تحقّق من نطاق كل عضو الذي يشمل البداية ويستثني النهاية باستعمال عرضه المصرّح به."
      ],
      [
        "Test a ticks field occupying bytes 4 through 7 beside a flags field at 7. Both start inside an eight-byte structure.",
        "اختبر ticks في البايتات من 4 إلى 7 مع flags عند 7. يبدأ كلاهما داخل بنية من ثمانية بايتات."
      ]
    ],
    evidence: [
      "The external check builds both variants and exercises statuses 0, 1 and 2. Its overlap control must produce a diagnostic and empty stdout. Include one unsupported inference, such as runtime calling-convention compatibility.",
      "يبني الفحص الخارجي النسختين ويختبر حالات الخروج 0 و1 و2. يجب أن تنتج حالة التداخل تشخيصاً ومخرجاً عادياً فارغاً. اذكر استنتاجاً خارج نطاق الأدلة مثل توافق اصطلاح الاستدعاء وقت التشغيل."
    ],
    reference: objcopy
  },
  {
    id: "asm-labels",
    title: [
      "Mark the start and end of bytes",
      "تعيين بداية البايتات ونهايتها"
    ],
    objective: [
      "Assemble a tiny data section and measure a label difference.",
      "جمّع قسماً صغيراً للبيانات وقس الفرق بين علامتين."
    ],
    mechanism: [
      "A label names the current location in a section. Defining a label consumes no bytes. The .byte directive advances that location once per emitted byte. Subtracting two labels in the same section gives a distance the assembler can resolve before linking.",
      "تسمّي العلامة الموضع الحالي داخل قسم ولا تشغل بايتات. يتقدّم الموضع مع كل بايت يصدره التوجيه .byte. يعطي طرح علامتين داخل القسم نفسه مسافة يستطيع المجمّع حسابها قبل الربط."
    ],
    steps: [
      [
        "Write the example in labels.s. Mark the location before and after .byte on paper.",
        "اكتب المثال في labels.s وحدّد على الورق الموضعين قبل .byte وبعدها."
      ],
      [
        "Build with as --64 -o labels.o labels.s. Extract .measure with objcopy --dump-section .measure=count.bin labels.o. Read the two bytes in file order.",
        "ابنِ باستعمال as --64 -o labels.o labels.s ثم استخرج .measure عبر objcopy --dump-section .measure=count.bin labels.o واقرأ البايتين بترتيب الملف."
      ],
      [
        "Append one more .byte before finish. Predict both output bytes and rebuild. Move that byte after finish and compare.",
        "أضف .byte قبل finish وتنبّأ ببايتي الخرج ثم أعد البناء. انقل البايت بعد finish وقارن."
      ]
    ],
    example: '.section .samples,"a"\nstart: .byte 7, 8, 9\nfinish:\n.section .measure,"a"\n.short finish-start',
    hints: [
      [
        "Labels refer to boundaries between bytes.",
        "تشير العلامات إلى حدود بين البايتات."
      ],
      [
        "The interval excludes its end label.",
        "تُستثنى علامة النهاية من النطاق."
      ],
      [
        "On this x86 target the low byte of a .short is emitted first.",
        "على هدف x86 هذا يُصدَر البايت الأدنى لقيمة .short أولاً."
      ]
    ],
    evidence: [
      "The original .measure is 03 00. Moving the extra byte across finish changes the measured length while preserving the number of bytes stored in .samples.",
      "قيمة .measure الأصلية هي 03 00. يغيّر نقل البايت الإضافي عبر finish الطول المقاس ويبقى عدد البايتات المخزنة في .samples ثابتاً."
    ],
    reference: objcopy
  },
  {
    id: "asm-span",
    title: [
      "Encode a section-relative range",
      "ترميز نطاق نسبي إلى قسم"
    ],
    objective: [
      "Write a range descriptor from labels and decode it independently.",
      "اكتب واصف نطاق انطلاقاً من العلامات وفكّه بصورة مستقلة."
    ],
    mechanism: [
      "The address assigned by a linker may vary across builds. An offset from the payload's own start remains meaningful when reading the extracted bytes. A start and a length locate an exact half-open slice. An offset measured from the ELF file header would name a different coordinate system.",
      "قد يتغيّر العنوان الذي يعيّنه الرابط بين الأبنية. تبقى الإزاحة انطلاقاً من بداية الحمولة ذاتها ذات معنى عند قراءة البايتات المستخرجة. تعيّن البداية والطول شريحة دقيقة تشمل البداية وتستثني النهاية. القياس من ترويسة ELF ينتمي إلى نظام إحداثيات مختلف."
    ],
    steps: [
      [
        "From a blank .s file emit ASCII RD followed by the bytes 10 fe 20 and a trailing zero. Mark the three-byte sample with two labels.",
        "ابدأ بملف .s فارغ وأصدر RD بترميز ASCII ثم البايتات 10 fe 20 وصفراً ختامياً. حدّد العينة ذات البايتات الثلاث بعلامتين."
      ],
      [
        "In a second section emit the sample ID 2 in one byte, its offset and its length in two bytes each. Derive both quantities from labels.",
        "في قسم ثان أصدر معرّف العينة 2 في بايت واحد وإزاحتها وطولها في بايتين لكل منهما. اشتق المقدارين من العلامات."
      ],
      [
        "Insert an unlabelled byte before the sample. Predict which descriptor field must change and which should stay fixed. Recover the sample from both payloads.",
        "أدرج بايتاً خارج النطاق قبل العينة. توقّع أي حقل في الواصف يتغير وأيهما يبقى ثابتاً. استعد العينة من الحمولتين."
      ]
    ],
    example: "as --64 -o span.o span.s\nobjcopy --dump-section .measure=span.bin span.o\nod -An -tx1 span.bin",
    hints: [
      [
        "Give the entire payload a start label.",
        "عيّن علامة لبداية الحمولة كلها."
      ],
      [
        "Subtract payload start from sample start. Subtract sample start from its end.",
        "اطرح بداية الحمولة من بداية العينة ثم اطرح بداية العينة من نهايتها."
      ],
      [
        "Check the descriptor as one byte and two little-endian halfwords.",
        "افحص الواصف كبايت واحد ثم كلمتين نصفيتين بالنهاية الصغرى."
      ]
    ],
    evidence: [
      "Baseline descriptor bytes are 02 02 00 03 00. After inserting one prefix byte the new start is 3 and the length is still 3. Cite the bytes independently of the assembler listing.",
      "بايتات الواصف الأساسي هي 02 02 00 03 00. بعد إدراج بايت بادئة تصبح البداية 3 ويظل الطول 3. استشهد بالبايتات بصورة مستقلة عن قائمة المجمّع."
    ],
    reference: objcopy
  },
  {
    id: "asm-map-script",
    title: [
      "Generate a map with an assembler macro",
      "توليد خريطة بماكرو تجميع"
    ],
    objective: [
      "Replace repeated hand-calculated offsets with one reproducible assembler measurement.",
      "استبدل الحسابات اليدوية المتكررة للإزاحات بقياس واحد قابل للتكرار داخل المجمّع."
    ],
    mechanism: [
      "A GNU as macro expands during assembly. It can derive offsets for each declared region and write metadata into a different section. Saving and restoring the current section lets the caller keep emitting payload bytes. This is build-time scripting. It produces no observations about CPU execution.",
      "يتوسع ماكرو GNU as أثناء التجميع. يستطيع اشتقاق إزاحات النطاقات المعلنة وكتابة البيانات الوصفية في قسم آخر. يتيح حفظ القسم الحالي واستعادته للمستدعي متابعة إصدار الحمولة. تجري هذه البرمجة وقت البناء ولا تسجّل تنفيذ المعالج."
    ],
    steps: [
      [
        "Define region(id, first, last) using .macro with three required arguments. Output an ID, a payload-relative start and a length. Bracket the output with .pushsection and .popsection.",
        "عرّف region(id, first, last) باستعمال .macro وثلاثة وسائط إلزامية. أصدر المعرّف والبداية النسبية للحمولة والطول. أحط الإخراج بـ.pushsection و.popsection."
      ],
      [
        "Use the macro for header, sample and tail. Add the WIDE assembly-time switch described in brief.md. Run the same extraction recipe on both variants.",
        "استعمل الماكرو للترويسة والعينة والذيل. أضف مفتاح WIDE وقت التجميع كما في brief.md وطبّق وصفة الاستخراج نفسها على النسختين."
      ],
      [
        "Decode all three rows and trace each slice back to the input. Explain why a gap between regions can be valid even when an overlap is invalid.",
        "فكّ الصفوف الثلاثة وتتبّع كل شريحة إلى المدخل. فسّر متى تكون الفجوة بين نطاقين صالحة بينما يكون التداخل غير صالح."
      ]
    ],
    example: "python3 build_notes.py assembly\nod -An -tx1 out/changed.map",
    hints: [
      [
        "A location in the map section is in a different coordinate system from a location in the payload.",
        "ينتمي موضع في قسم الخريطة إلى نظام إحداثيات يختلف عن موضع في الحمولة."
      ],
      [
        "Measure two labels in the payload, then emit their difference into the map.",
        "قس علامتين داخل الحمولة ثم أصدر الفرق بينهما في الخريطة."
      ],
      [
        "Check the ID, offset and length before emitting their narrow representations. GNU as .if and .error can reject an unrepresentable value.",
        "افحص المعرّف والإزاحة والطول قبل إصدار التمثيلات الضيقة. يستطيع .if و.error في GNU as رفض قيمة لا يمكن تمثيلها."
      ]
    ],
    evidence: [
      "The changed payload grows from 6 to 7 bytes. Region 2 moves from offset 2 to 3. The bytes selected for each of the three regions remain identical. Keep map and payload paired by build.",
      "يزداد طول الحمولة المتغيرة من 6 إلى 7 بايتات وينتقل النطاق 2 من الإزاحة 2 إلى 3. تبقى البايتات المختارة لكل نطاق من الثلاثة متطابقة. احتفظ بكل خريطة مع حمولة بنائها."
    ],
    reference: macros
  },
  {
    id: "asm-map-audit",
    title: [
      "Deliver a section map auditor",
      "تسليم أداة تدقيق خرائط الأقسام"
    ],
    objective: [
      "Package your assembly producer with a bounded reader and reproducible region report.",
      "احزم منتج التجميع مع قارئ محدود وتقرير نطاقات قابل لإعادة الإنتاج."
    ],
    mechanism: [
      "A reader must validate offsets and lengths before slicing. A Python slice that crosses the end of a buffer can silently return fewer bytes. Hashing that shorter slice would give a plausible digest for the wrong measurement. Validate the full range, its ordering and identity before recording any region.",
      "يجب أن يتحقق القارئ من الإزاحة والطول قبل الاقتطاع. قد تعيد شريحة بايثون التي تتجاوز نهاية المخزن عدداً أقل من البايتات دون خطأ. ينتج عن تجزئة تلك الشريحة بصمة تبدو معقولة لقياس غير صحيح. تحقّق من النطاق كاملاً وترتيبه وهويته قبل تسجيل أي منطقة."
    ],
    steps: [
      [
        "Publish your assembly producer and its macro alongside map_audit.py. Implement the RMP1 contract in brief.md. Keep the analysis independent of symbol names and absolute addresses.",
        "أرفق منتج التجميع والماكرو مع map_audit.py ونفّذ عقد RMP1 في brief.md. اجعل التحليل مستقلاً عن أسماء الرموز والعناوين المطلقة."
      ],
      [
        "Emit hashes for the map, the payload and each range after complete validation. Test a partial descriptor, a duplicate ID and a range ending past the buffer. Preserve an empty stdout on rejection.",
        "أصدر بصمات الخريطة والحمولة وكل نطاق بعد اكتمال التحقق. اختبر واصفاً جزئياً ومعرّفاً مكرراً ونطاقاً ينتهي بعد المخزن. أبقِ المخرج العادي فارغاً عند الرفض."
      ],
      [
        "Deliver both reports and a short review of the WIDE change. Explain why hashes calculated from two files supplied together cannot authenticate their common origin.",
        "سلّم التقريرين ومراجعة قصيرة لتغيير WIDE. فسّر لماذا لا تثبت بصمات ملفين قُدّما معاً اشتراكهما في المصدر."
      ]
    ],
    example: "python3 map_audit.py out/base.map out/base.payload\npython3 check_project.py ProjectChecks.test_assembly",
    hints: [
      [
        "Check the magic and whether the remaining byte count is divisible by the five-byte record width.",
        "تحقّق من التوقيع ومن قابلية قسمة عدد البايتات المتبقية على عرض السجل البالغ خمسة بايتات."
      ],
      [
        "Track the previous end and a set of used IDs. Check offset + length against the actual payload length before slicing.",
        "تتبّع نهاية النطاق السابق ومجموعة المعرّفات المستخدمة. قارن الإزاحة زائد الطول بطول الحمولة الفعلي قبل الاقتطاع."
      ],
      [
        "Compare the map digest, whole-payload digest and per-region digests separately between the two builds.",
        "قارن بين البناءين بصمات الخريطة والحمولة الكاملة وكل نطاق على حدة."
      ]
    ],
    evidence: [
      "The reference command produces three identified rows for each build. All three region digests match across the pair while both whole-file digests change. Submit the malformed-input results as well as the two successful reports.",
      "ينتج الأمر المرجعي ثلاثة صفوف معرّفة لكل بناء. تتطابق بصمات النطاقات الثلاثة بين البناءين وتتغير بصمتا الملفين الكاملين. أرفق نتائج المدخلات غير الصالحة إلى جانب تقريري النجاح."
    ],
    reference: macros
  }
];
export const workshopById = new Map(workshops.map((w)=>[
    w.id,
    w
  ]));
export const guidedPractice = {
  "py-decisions": [
    [
      "Start a new file with the function signature. Describe in one sentence what the return value means before writing the body.",
      "ابدأ ملفاً جديداً بترويسة الدالة. صف في جملة ما تعنيه القيمة المعادة قبل كتابة المتن."
    ],
    [
      "Write the branch for a set low bit, then add the return reached by every other input. Call the function on 0 and 1.",
      "اكتب فرع البت الأدنى المضبوط ثم أضف الإرجاع الذي تبلغه بقية المدخلات. استدع الدالة للقيمتين 0 و1."
    ],
    [
      "Add calls for 2 and 3. If your function compares the whole flag with 1, identify the call that distinguishes the two rules.",
      "أضف استدعاءين للقيمتين 2 و3. إذا قارنت الدالة الراية كاملة بالعدد 1 فحدّد الاستدعاء الذي يميّز بين القاعدتين."
    ]
  ],
  "py-loops": [
    [
      "Start with a list and an initialized counter. Print once after the loop so the output is one result per list.",
      "ابدأ بقائمة وعدّاد مهيّأ. اطبع مرة بعد الحلقة لتحصل على نتيجة واحدة لكل قائمة."
    ],
    [
      "Write one iteration in words. Translate the decision into an if inside for. Add one only on the accepting branch.",
      "صف دورة واحدة بالكلمات. حوّل القرار إلى if داخل for وأضف واحداً في فرع القبول فقط."
    ],
    [
      "Put the loop in a function and replace print with return. Test an empty list, then two accepted flags separated by one rejected flag.",
      "ضع الحلقة في دالة واستبدل print بـreturn. اختبر قائمة فارغة ثم رايتين مقبولتين تفصل بينهما راية مرفوضة."
    ]
  ],
  "py-files": [
    [
      "Put the capture and parser in the same working directory. First write only the binary read and print len(data). Check the result against the fixture's 36 bytes.",
      "ضع اللقطة والمحلّل في مجلد عمل واحد. اكتب أولاً القراءة الثنائية وحدها واطبع len(data) وطابقها مع طول العينة البالغ 36 بايتاً."
    ],
    [
      "Pass those bytes to parse and inspect one returned tuple. Label its fields in order before indexing the records.",
      "مرّر البايتات إلى parse وافحص صفاً واحداً ناتجاً. سمّ حقوله بترتيبها قبل فهرسة السجلات."
    ],
    [
      "Use a separate copy with one trailing byte removed. Observe which line rejects it. Keep this result separate from a valid file with zero records.",
      "استعمل نسخة منفصلة حُذف آخر بايت منها. راقب السطر الذي يرفضها وميّز نتيجتها عن ملف صحيح يحوي صفراً من السجلات."
    ]
  ],
  "py-cli": [
    [
      "Implement the argument-count branch first. Run with no arguments and record the status.",
      "نفّذ أولاً فرع التحقق من عدد الوسائط. شغّل البرنامج دون وسائط ودوّن حالة الخروج."
    ],
    [
      "Add the binary read, then a separate branch for a missing path. Keep diagnostic text on stderr.",
      "أضف القراءة الثنائية ثم مساراً منفصلاً للملف المفقود. اجعل نص التشخيص في stderr."
    ],
    [
      "Finally run the valid case and import the function from another script. Explain why importing the module must leave stdout empty.",
      "أخيراً شغّل الحالة الصحيحة واستورد الدالة من برنامج آخر. فسّر ضرورة بقاء المخرج العادي فارغاً عند الاستيراد."
    ]
  ],
  "c-extent": [
    [
      "Write the signature first and state the caller's promise about p and n. Draw a three-byte array with positions 0, 1 and 2.",
      "اكتب الترويسة أولاً واذكر تعهّد المستدعي بشأن p وn. ارسم مصفوفة من ثلاثة بايتات في المواضع 0 و1 و2."
    ],
    [
      "Implement the rejection branch before the subscript. Walk the pairs (3,2), (3,3) and (0,0), using n first in each pair.",
      "نفّذ فرع الرفض قبل الفهرسة وتتبع الأزواج (3,2) و(3,3) و(0,0) بحيث يأتي n أولاً في كل زوج."
    ],
    [
      "Compile your source to an object with cc -Wall -Wextra -c. Explain why the return type must be able to represent both a byte and the error sentinel.",
      "ترجم المصدر إلى كائن باستخدام cc -Wall -Wextra -c واشرح لماذا يجب أن يمثّل نوع الإرجاع كلاً من البايت وقيمة الخطأ الخاصة."
    ]
  ],
  "asm-compare": [
    [
      "Copy the three instructions into a .s file after .intel_syntax noprefix and .text. Label each line with its written destination.",
      "انسخ التعليمات الثلاث إلى ملف .s بعد .intel_syntax noprefix و.text وعيّن الوجهة المكتوبة في كل سطر."
    ],
    [
      "Assemble with as --64 and inspect with objdump -d -Mintel. Identify the instruction that sets CF and the one that reads it.",
      "جمّع عبر as --64 وافحص بواسطة objdump -d -Mintel. عيّن التعليمة التي تضبط CF والتعليمة التي تقرؤها."
    ],
    [
      "Change only the first immediate and reassemble. The bytes are an observation. The per-input flag is a prediction until measured in an authorized running environment.",
      "عدّل القيمة الفورية الأولى وحدها ثم أعد التجميع. البايتات مشاهدة فعلية والراية لكل مدخل تنبّؤ حتى تُقاس في بيئة تشغيل مصرّح بها."
    ]
  ]
};
export const reportHints = [
  [
    "Start with a pure count over an empty list. That case needs no file or CLI.",
    "ابدأ بدالة عدّ خالصة على قائمة فارغة. لا تتطلب هذه الحالة ملفاً أو واجهة أوامر."
  ],
  [
    "Unpack a row and apply the low-bit test. Try both 1 and 3 before adding a channel condition.",
    "فكّ حقول صف وطبّق فحص البت الأدنى. جرّب 1 و3 قبل إضافة شرط القناة."
  ],
  [
    "Apply the channel condition to each accepted row. Return the total after iteration, then connect the function to the validated file reader.",
    "طبّق شرط القناة على كل صف مقبول. أعد العدد بعد انتهاء الحلقة ثم اربط الدالة بقارئ الملف المتحقق منه."
  ]
];
