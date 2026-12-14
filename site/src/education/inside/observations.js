// Each entry describes a selection from the downloadable static tool record.
export const observations = {
  ghidra: {
    label: "Ghidra 12.2",
    listing: "LEA EAX,[RDI + RSI*0x4 + 0x3]\nRET",
    result: [
      "The headless listing contains two instructions. The decompiler printed int for both parameters. The original declaration in reader.c uses uint32_t.",
      "أظهرت قائمة التحليل دون واجهة تعليمَتين. عرض مفكّك الترجمة النوع int لكلا الوسيطين، بينما يصرّح المصدر الأصلي reader.c بالنوع uint32_t."
    ],
    interpretation: [
      "Set base to 0xffffffff and index to 0. The low 32 bits of the sum are 2. LEA computes the expression without reading the address. The EAX destination fixes the retained width. The instruction carries no source-level signedness. Cite the header or source when assigning a C type. This run exercised the decompiler engine through its headless API.",
      "ضع 0xffffffff للأساس وصفراً للفهرس. قيمة البتات الـ32 الدنيا للمجموع هي 2. تحسب LEA التعبير دون قراءة العنوان، وتحدّد الوجهة EAX عرض الناتج المحتفظ به. لا ترمز التعليمة إلى إشارة نوع C الأصلي. استشهد بالترويسة أو المصدر عند تعيين النوع. استعمل القياس محرك فكّ الترجمة عبر واجهته البرمجية دون واجهة رسومية."
    ]
  },
  gdb: {
    label: "GNU GDB 18.1",
    result: [
      "Static disassembly of itb_below showed XOR, CMP, SETB and RET. SETB writes AL. The earlier XOR clears the rest of EAX before CMP defines the flags consumed by SETB.",
      "أظهر فكّ itb_below الساكن التعليمات XOR وCMP وSETB وRET. تكتب SETB في AL، وتصفّر XOR السابقة بقية EAX قبل أن تحدد CMP الرايات التي تقرؤها SETB."
    ],
    interpretation: [
      "Compare equal inputs with 0xffffffff versus 1. Predict CF for each unsigned comparison, then trace the entire return value. The bytes and offsets are observations. The flags for your chosen inputs are deductions because there was no running process.",
      "قارن حالة تساوي المدخلين بحالة 0xffffffff مقابل 1. تنبّأ بقيمة CF في كل مقارنة بلا إشارة ثم تتبّع كامل قيمة الإرجاع. البايتات والإزاحات مشاهدات مباشرة، أما الرايات لمدخلاتك فاستنتاجات لأن الفحص جرى بلا عملية قيد التشغيل."
    ]
  },
  pwndbg: {
    label: "Pwndbg 2026.10.28",
    result: [
      "The portable extension reported its own version. At itb_layout, GDB displayed six bytes (8, 2, 0, 2, 4, 6) and three little-endian halfwords (520, 512, 1540) at the same file-backed address.",
      "عرّفت الإضافة المحمولة بإصدارها. عند itb_layout عرض GDB ستة بايتات (8، 2، 0، 2، 4، 6) وثلاث كلمات نصفية بالنهاية الصغرى (520، 512، 1540) من العنوان نفسه المدعوم ببايتات الملف."
    ],
    interpretation: [
      "520 equals 8 + 256 × 2. Changing the display unit combines two descriptor fields. Read reader.c to identify size, alignment and offsets before interpreting the larger numbers. The version command confirms extension loading. Both memory displays came from GDB with no inferior.",
      "يساوي 520 حاصل 8 + 256 × 2. يجمع تغيير وحدة العرض حقلين من الواصف. راجع reader.c لتعيين الحجم والمحاذاة والإزاحات قبل تفسير الأعداد الأكبر. يثبت أمر الإصدار تحميل الإضافة. أنتج GDB العرضين من الملف دون عملية خاضعة للتصحيح."
    ]
  },
  pwntools: {
    label: "Pwntools 4.14.1",
    result: [
      "At file offsets 12–13 in capture.itb the bytes 34 12 decoded as 4660 in little-endian order and 13330 in big-endian order. Repacking each integer with its original order reproduced 34 12.",
      "عند الإزاحتين 12 و13 في capture.itb فُكّ البايتان 34 12 إلى 4660 بالنهاية الصغرى و13330 بالنهاية الكبرى. أعاد حزم كل عدد بترتيبه الأصلي البايتين 34 12."
    ],
    interpretation: [
      "A successful round trip checks the decoder and encoder agree. Both hypotheses pass. Use the wire specification to select one, then cite the byte range and its unit in your report. A native structure's offsets describe a different representation.",
      "يثبت الذهاب والإياب توافق عمليتَي الفكّ والحزم، وتنجح الفرضيتان فيه. استعمل مواصفة تنسيق السلك لاختيار التفسير ثم اذكر نطاق البايتات ووحدته في التقرير. تصف إزاحات البنية الأصلية تمثيلاً مختلفاً."
    ]
  },
  checksec: {
    label: "Checksec 3.2.0",
    result: [
      "The upstream Go CLI classified north.elf as Partial RELRO and south.elf as Full RELRO. Both report NX enabled and PIE Enabled. The downloaded record identifies each file by its SHA-256 digest.",
      "صنّفت أداة Go الرسمية north.elf ضمن Partial RELRO وsouth.elf ضمن Full RELRO. أبلغت عن NX enabled وPIE Enabled لكليهما. يعيّن السجل المنزّل كل ملف ببصمة SHA-256."
    ],
    interpretation: [
      "Start with the program headers. Both files have a GNU_RELRO range. Look for the NOW request separately in the dynamic table. The unchanged stack and PIE labels are controls when attributing the changed classification to link policy. Actual page permissions after relocation require a separate runtime measurement.",
      "ابدأ بترويسات البرنامج. لكل ملف نطاق GNU_RELRO. ابحث بصورة مستقلة عن طلب NOW في الجدول الديناميكي. يمثّل ثبات تصنيفَي المكدس وPIE حالتين ضابطتين عند نسبة اختلاف التصنيف إلى سياسة الربط. يتطلب تحديد صلاحيات الصفحات الفعلية بعد إعادة التموضع قياساً مستقلاً وقت التشغيل."
    ]
  },
  afl: {
    label: "AFL++ 5.02c",
    result: [
      "At -O1 the wrapper emitted a reference to __afl_area_ptr inside itb_first_key. The same source compiled by plain Clang at -O1 contained no such marker.",
      "عند مستوى التحسين ‎-O1 أنتج غلاف المترجم مرجعاً إلى __afl_area_ptr داخل itb_first_key. لم يظهر هذا المؤشّر في المصدر نفسه عند ترجمته بمترجم Clang الاعتيادي مع ‎-O1."
    ],
    interpretation: [
      "Find the containing function before counting references. A declaration alone would give weaker evidence than a use in a function body. To report that a particular input reached a site you would need execution feedback tied to that input. The bounded campaign in the lab supplies independent policy verdicts.",
      "حدّد الدالة الحاوية قبل عدّ المراجع. التصريح وحده أضعف دلالة من استعمال داخل جسم الدالة. لإثبات وصول مدخل معيّن إلى موضع يلزم قياس تنفيذ مرتبط بذلك المدخل. توفر الحملة المحدودة في المختبر أحكاماً مستقلة حول السياسة."
    ]
  },
  asan: {
    label: "Clang AddressSanitizer 21.1.8",
    result: [
      "The instrumented itb_first_key contains calls to __asan_report_load1. A plain -O1 compilation of the same source had no such marker. The record contains the selected LLVM IR lines.",
      "تحتوي itb_first_key المجهّزة على استدعاءات __asan_report_load1. غاب المؤشّر عند ترجمة المصدر نفسه مع ‎-O1 دون التجهيز. يضم السجل الأسطر المنتقاة من تمثيل LLVM الوسيط."
    ],
    interpretation: [
      "The source checks the protocol's six-byte minimum. The inserted checks concern addressability of individual accesses. Those predicates can disagree for a live, addressable buffer that is too short for a record. The compile-time evidence establishes insertion. It supplies neither a runtime failure nor validation of a particular repair.",
      "يتحقق المصدر من الحد الأدنى للبروتوكول وهو ستة بايتات. تتعلق الفحوص المضافة بصلاحية الوصول إلى العناوين عند كل قراءة. قد تختلف نتيجتا الشرطين لمخزن حي صالح الوصول لكنه أقصر من سجل كامل. يثبت دليل الترجمة إدراج الفحوص؛ وإثبات فشل أثناء التنفيذ أو صحة إصلاح محدد يتطلب دليلاً مستقلاً."
    ]
  }
};
export const labObservations = {
  format: [
    "pwntools"
  ],
  ownership: [
    "pwndbg",
    "asan"
  ],
  "campaign-review": [
    "afl"
  ],
  "binding-review": [
    "checksec"
  ]
};
