import { numeric, refs, token } from "./model.js";
export const modules = [
  {
    id: "wire",
    kind: "module",
    group: "Python",
    access: "Free",
    title: [
      "Read a record without trusting its counts",
      "قراءة سجل والتحقق من أطواله"
    ],
    objective: [
      "Recover a signed measurement and its provenance from an ITB1 capture.",
      "استخرج قراءة بإشارة وحدد موضعها في لقطة ITB1."
    ],
    prerequisites: [],
    packs: [
      "field"
    ],
    references: [
      refs.struct
    ],
    concept: [
      "The header describes a byte stream. Its first four bytes identify ITB1. Version and stride occupy one byte each, followed by a two-byte little-endian unsigned count and a four-byte payload length. Each six-byte record contains a key, a signed reading, a channel and flags. The same two bytes can describe a large unsigned key or a negative reading. The field contract decides.",
      "تصف الترويسة تدفق بايتات. يحدد التوقيع ITB1 أول أربعة بايتات، ثم بايت للإصدار وآخر لطول السجل، فعدد سجلات بلا إشارة من بايتين وطول حمولة من أربعة بترتيب النهاية الصغرى. يضم كل سجل مفتاحاً وقراءة بإشارة وقناة ورايات. يحدد تعريف الحقل إن كان الزوج قيمة موجبة كبيرة أم قراءة سالبة."
    ],
    method: [
      "Extract field.zip and run the example beside study.py. It decodes the second record at byte offset 18 using the validated fixture. Read the hex offsets in the exhibit. Before unpacking, check that stride equals Struct('<HhBB').size, count × stride equals payload length, and header plus payload exhausts the file. Select a word in the byte inspector and reverse the byte order once. Record the first key and the third signed reading using the specified order.",
      "فكّ field.zip وشغّل المثال بجوار study.py. يفكّ المثال السجل الثاني عند إزاحة البايت 18 بعد التحقق من العيّنة. اقرأ الإزاحات في العيّنة. تحقق من أن طول السجل يساوي حجم Struct('<HhBB') وأن العدد في الطول يساوي طول الحمولة وأن الملف ينتهي عند نهاية الحمولة. اختر كلمة في فاحص البايتات واعكس ترتيبها للمقارنة. سجّل المفتاح الأول والقراءة الثالثة بإشارة حسب المواصفة."
    ],
    example: "from pathlib import Path\nfrom study import HEADER, RECORD, parse\n\ndata = Path('capture.itb').read_bytes()\nrecords = parse(data)  # checks magic, version, stride, count and extent\noffset = HEADER.size + RECORD.size\nsample = RECORD.unpack_from(data, offset)\nassert sample == records[1]\nprint(offset, sample)",
    observation: [
      "Changing the interpretation of a word changes its displayed number while its source offsets stay fixed. The first two bytes of a reading start two bytes after the record base.",
      "يتغير الرقم المعروض عند تغيير التفسير وتبقى إزاحته ثابتة. تبدأ القراءة بعد أول بايتين من بداية السجل."
    ],
    caution: [
      "A successful unpack establishes that enough bytes exist at that offset. Header consistency requires separate checks.",
      "نجاح فك الحقل يثبت توافر بايتاته عند الإزاحة. يتطلب اتساق الترويسة فحوصاً مستقلة."
    ],
    fields: [
      numeric("First key", "المفتاح الأول"),
      numeric("Third signed reading", "القراءة الثالثة بإشارة")
    ],
    hints: [],
    related: [
      "format"
    ]
  },
  {
    id: "triage",
    kind: "module",
    group: "Python",
    access: "Free",
    title: [
      "Group diagnostic evidence across runs",
      "تجميع أدلة التشخيص بين التشغيلات"
    ],
    objective: [
      "Automate a reproducible grouping rule while retaining the original report IDs.",
      "طبّق قاعدة تجميع قابلة للتكرار واحتفظ بمعرّفات التقارير الأصلية."
    ],
    prerequisites: [
      "wire"
    ],
    packs: [
      "campaign"
    ],
    references: [
      refs.counter,
      refs.asan
    ],
    concept: [
      "The supplied reports.csv is a synthetic archive of diagnostic summaries. A process address can move between runs. A named frame can survive across builds even as its implementation changes. For this archive define a bucket by the triple (build, category, frame), then preserve every member ID alongside the count.",
      "ملف reports.csv أرشيف تعليمي اصطناعي لملخصات تشخيصية. قد يتغير العنوان بين التشغيلات، وقد يبقى اسم الإطار مع تغير تنفيذه في إصدار جديد. عرّف مجموعة بالمفتاح الثلاثي (الإصدار، الفئة، الإطار) واحتفظ بمعرّفات أعضائها مع العدد."
    ],
    method: [
      "Extract campaign.zip and run the example beside reports.csv. Compare the member lists and counts obtained with pc and with the triple. Identify two reports sharing an address but describing different observations. Submit the number of triples and the size of the largest bucket.",
      "فكّ campaign.zip وشغّل المثال بجوار reports.csv. قارن قوائم الأعضاء وأعدادهم عند التجميع بعنوان pc ثم بالمفتاح الثلاثي. حدّد تقريرين يشتركان في عنوان ويختلفان في الملاحظة. أدخل عدد الثلاثيات وحجم أكبر مجموعة."
    ],
    example: "import csv\nfrom collections import defaultdict\n\nwith open('reports.csv', encoding='utf-8', newline='') as stream:\n    rows = list(csv.DictReader(stream))\nfor columns in [('pc',), ('build', 'category', 'frame')]:\n    members = defaultdict(list)\n    for row in rows:\n        key = tuple(row[col] for col in columns)\n        members[key].append(row['id'])\n    for key, ids in members.items():\n        print(key, len(ids), ids)",
    observation: [
      "Several PCs can belong to one bucket. Equal PCs can also refer to different diagnostic classes.",
      "قد تنتمي عناوين عديدة إلى مجموعة واحدة وقد يتطابق العنوان بين فئتين تشخيصيتين مختلفتين."
    ],
    caution: [
      "Bucket counts measure a grouping rule. A human still needs independent evidence before claiming a single underlying defect.",
      "تقيس أعداد المجموعات نتيجة قاعدة التجميع. يتطلب الجزم بوجود عيب واحد دليلاً مستقلاً."
    ],
    fields: [
      numeric("Distinct triples", "عدد الثلاثيات المختلفة"),
      numeric("Largest bucket size", "حجم أكبر مجموعة")
    ],
    hints: [],
    related: [
      "campaign-review"
    ]
  },
  {
    id: "layout",
    kind: "module",
    group: "C",
    access: "Free",
    title: [
      "Separate object layout from wire layout",
      "تمييز تخطيط الكائن عن تخطيط الملف"
    ],
    objective: [
      "Explain a stride mismatch using measured member offsets and padding.",
      "فسّر اختلاف طول الخطوة اعتماداً على إزاحات الحقول وبايتات الحشو."
    ],
    prerequisites: [
      "wire"
    ],
    packs: [
      "inspection",
      "field"
    ],
    references: [
      refs.c,
      refs.abi
    ],
    concept: [
      "The native structure places channel before a two-byte key. Under the supplied AMD64 build, the key has two-byte alignment. Internal padding precedes it and tail padding preserves alignment for the next array element. ITB1 stores fields in a different order and specifies every byte.",
      "تضع البنية الأصلية القناة قبل مفتاح من بايتين. في بناء AMD64 المرفق يُحاذى المفتاح إلى بايتين، لذلك يأتي حشو قبله وآخر في النهاية لمحاذاة العنصر التالي. يرتب ITB1 الحقول بطريقة مختلفة ويحدد كل بايت."
    ],
    method: [
      "Read layout.txt beside format.txt. Sketch three consecutive native objects starting at displacement zero. Locate the flags member in object index 2. Separately compute the file offset of the flags in wire record index 2, including the header.",
      "قارن layout.txt مع format.txt. ارسم ثلاثة كائنات متتابعة بدءاً من الإزاحة صفر وحدد رايات الكائن ذي الفهرس 2. احسب كذلك إزاحة الرايات في سجل الملف ذي الفهرس 2 مع الترويسة."
    ],
    example: "struct sample { uint8_t channel; uint16_t key; int16_t reading; uint8_t flags; };\n/* Compare sizeof(struct sample) with the ITB1 wire stride. */",
    observation: [
      "The offsets diverge even when both representations hold identical logical fields. The compiled itb_layout symbol records the compiler’s layout measurements.",
      "تختلف الإزاحات حتى عند تخزين الحقول المنطقية نفسها. يحفظ الرمز itb_layout قياسات المترجم للتخطيط."
    ],
    caution: [
      "Casting a file buffer to a structure pointer can violate alignment and object-access requirements. Decode the wire fields explicitly.",
      "قد يخالف تحويل مؤشر مخزن الملف إلى مؤشر بنية متطلبات المحاذاة والوصول إلى الكائن. فكّ حقول الملف صراحةً."
    ],
    fields: [
      numeric("Flags displacement in native array", "إزاحة الرايات في المصفوفة الأصلية"),
      numeric("Flags file offset", "إزاحة الرايات في الملف")
    ],
    hints: [],
    related: [
      "format",
      "ownership"
    ]
  },
  {
    id: "lifetime",
    kind: "module",
    group: "C",
    access: "Free",
    title: [
      "Prove a buffer view is still valid",
      "إثبات صلاحية عرض المخزن"
    ],
    objective: [
      "Distinguish storage duration, ownership and accessible extent at an API boundary.",
      "ميّز مدة التخزين والملكية والنطاق المتاح عند حدود الواجهة."
    ],
    prerequisites: [
      "layout"
    ],
    packs: [
      "ledger",
      "inspection"
    ],
    references: [
      refs.c,
      refs.asan
    ],
    concept: [
      "An automatic descriptor can live in a caller’s stack frame while its referenced buffer uses allocated storage. Copying the descriptor does not extend the allocation’s lifetime. Dereferencing a pointer to an object after its lifetime ends has undefined behavior, even if its address was reused. A replacement allocation can reuse storage. This ledger models lifetime with generation numbers and models bounds with a byte span.",
      "قد يعيش الواصف التلقائي في إطار مكدس المستدعي بينما تستخدم بياناته تخزيناً محجوزاً ديناميكياً. نسخ الواصف لا يمدد عمر الحجز. فكّ مرجع مؤشر إلى كائن بعد انتهاء عمره سلوك غير معرّف، حتى إن أُعيد استخدام العنوان. يمثل السجل العمر برقم جيل والحدود بنطاق بايتات."
    ],
    method: [
      "For each event compare the saved generation with the live generation. Independently calculate the number of complete six-byte records. Identify the first event refused solely for extent and the first refused solely for lifetime. Cross-check the order against itb_permits in reader.c.",
      "قارن في كل حدث الجيل المحفوظ بالحي ثم احسب عدد السجلات الكاملة من ستة بايتات. حدد أول حدث مرفوض للحجم وحده وأول حدث مرفوض للعمر وحده. راجع النتيجة مع itb_permits في reader.c."
    ],
    example: "return view_gen == live_gen && records <= bytes / 6;",
    observation: [
      "A live view may be too short. A large span may have the wrong generation. Both predicates must hold before using a view.",
      "قد يكون العرض الحي قصيراً، وقد تنتمي مساحة واسعة إلى جيل آخر. يلزم تحقق الشرطين قبل استعمال العرض."
    ],
    caution: [
      "Generation numbers are application metadata. A matching number by itself cannot establish the lifetime of an arbitrary C pointer.",
      "أرقام الأجيال بيانات يديرها التطبيق. تطابق رقم وحده لا يثبت عمر أي مؤشر في لغة C."
    ],
    fields: [
      numeric("First extent-only refusal ID", "أول معرّف مرفوض للحجم وحده"),
      numeric("First lifetime-only refusal ID", "أول معرّف مرفوض للعمر وحده")
    ],
    hints: [],
    related: [
      "ownership",
      "handoff-case"
    ]
  },
  {
    id: "effective-address",
    kind: "module",
    group: "Assembly",
    access: "Free",
    title: [
      "Read a compiler’s address expression",
      "قراءة تعبير العنوان في خرج المترجم"
    ],
    objective: [
      "Recover a calculation from instruction bytes, operand width and ABI argument placement.",
      "استنتج عملية حسابية من بايتات التعليمة وعرض المعامل ومواقع الوسائط وفق الاتفاقية."
    ],
    prerequisites: [
      "layout"
    ],
    packs: [
      "inspection"
    ],
    references: [
      refs.intel,
      refs.abi,
      refs.gcc,
      refs.clang
    ],
    concept: [
      "In this System V AMD64 leaf function the first two integer arguments arrive in the low halves of RDI and RSI. LEA forms base + index × scale + displacement without reading the addressed bytes. A write to EAX clears the upper half of RAX and LEA preserves arithmetic flags.",
      "في هذه الدالة الطرفية وفق System V AMD64 يصل أول وسيطين صحيحين في النصفين الأدنى من RDI وRSI. تحسب LEA مجموع الأساس والفهرس المضروب في المقياس والإزاحة دون قراءة الذاكرة. الكتابة إلى EAX تصفّر أعلى RAX وتُبقي LEA الرايات الحسابية."
    ],
    method: [
      "Compare itb_index.asm with the C function and both compiler listings in inspection.zip. With base 0xFFFFFFF0 and index 5, compute the result in EAX. Count the bytes occupied by LEA alone using the address of RET as a second check.",
      "قارن itb_index.asm مع الدالة بلغة C وخرجي المترجمين. إذا كان الأساس 0xFFFFFFF0 والفهرس 5 فاحسب EAX. عُدّ بايتات LEA وحدها واستعمل عنوان RET للتحقق."
    ],
    example: "uint32_t itb_index(uint32_t base, uint32_t index) {\n    return base + 4u * index + 3u;\n}",
    observation: [
      "The mathematical sum can exceed 32 bits. The result width determines the value observed by the caller. The compiler can compute it without an array access.",
      "قد يتجاوز المجموع 32 بت. يحدد عرض النتيجة ما يراه المستدعي ويستطيع المترجم حسابها دون قراءة مصفوفة."
    ],
    caution: [
      "Brackets in an LEA listing describe an address expression. Register names in one compiler’s listing do not identify source variables in every optimized build.",
      "تصف الأقواس في LEA تعبير عنوان. لا تحدد أسماء السجلات في خرج مترجم واحد متغيرات المصدر في كل بناء محسّن."
    ],
    fields: [
      numeric("Returned EAX", "قيمة EAX المعادة"),
      numeric("LEA instruction bytes", "عدد بايتات تعليمة LEA")
    ],
    hints: [],
    related: [
      "format"
    ]
  },
  {
    id: "predicate",
    kind: "module",
    group: "Assembly",
    access: "Free",
    title: [
      "Follow an unsigned predicate through return",
      "تتبّع شرط بلا إشارة حتى العودة"
    ],
    objective: [
      "Relate CMP, CF and SETB to the C return value and the caller’s next instruction.",
      "اربط CMP وCF وSETB بقيمة الإرجاع وتعليمة المستدعي التالية."
    ],
    prerequisites: [
      "effective-address"
    ],
    packs: [
      "inspection"
    ],
    references: [
      refs.intel,
      refs.abi
    ],
    concept: [
      "Read Intel-syntax CMP as a subtraction used only to update flags. Unsigned borrow sets CF. SETB writes one byte according to CF; the preceding XOR in this build clears the rest of EAX. RET consumes the saved return address. A leaf function can omit a frame pointer.",
      "اقرأ CMP بصيغة Intel كطرح لتحديث الرايات فقط. الاستعارة بلا إشارة تضبط CF. تكتب SETB بايتاً وفق CF، وتصفّر XOR السابقة باقي EAX في هذا البناء. تسحب RET عنوان العودة المحفوظ. قد تستغني الدالة الطرفية عن مؤشر الإطار."
    ],
    method: [
      "Trace itb_below for EDI=0xFFFFFFFF, ESI=1 and then EDI=0, ESI=1. Use the exact operand order and explain how the C comparison produces an integer result without a conditional jump. Use the Stack lab to step CALL then RET in the full guided frame.",
      "تتبّع itb_below أولاً عند EDI=0xFFFFFFFF وESI=1 ثم عند EDI=0 وESI=1. راعِ ترتيب المعاملين وفسّر كيف تنتج مقارنة C عدداً صحيحاً دون قفزة شرطية. تتبّع CALL وRET في تجربة المكدس الموجّهة."
    ],
    example: "int itb_below(uint32_t key, uint32_t ceiling) { return key < ceiling; }",
    observation: [
      "The two input pairs set different CF values. Neither CMP nor SETB changes the saved return address.",
      "تنتج قيمتان مختلفتان للراية CF. لا تغيّر CMP ولا SETB عنوان العودة المحفوظ."
    ],
    caution: [
      "For CMP, signed less-than tests whether SF differs from OF. Unsigned below tests CF. A source-level condition may become a flag-to-byte operation.",
      "بعد CMP تدلّ مخالفة SF للراية OF على الأصغر عند المقارنة بإشارة، أما المقارنة بلا إشارة فتعتمد CF. يمكن تحويل شرط في المصدر إلى كتابة بايت من الرايات."
    ],
    fields: [
      numeric("EAX for the first pair", "قيمة EAX للزوج الأول"),
      numeric("CF after CMP for the second pair", "قيمة CF بعد CMP للزوج الثاني"),
      token("Instruction that consumes the return address", "التعليمة التي تسحب عنوان العودة")
    ],
    hints: [],
    related: [
      "campaign-review"
    ]
  }
];
export const course = {
  id: "inside",
  title: [
    "Inside the Binary — Binary Security Research Fundamentals",
    "داخل الملف الثنائي — أساسيات البحث الأمني الثنائي"
  ],
  synopsis: [
    "Choose Python, C or x86-64 Assembly. Each track starts with a worked example, moves into independent coding and ends with a research tool you can build and test.",
    "اختر بايثون أو C أو تجميع x86-64. يبدأ كل مسار بمثال محلول ثم ينتقل إلى كتابة الشيفرة باستقلالية وينتهي بأداة بحث يمكنك بناؤها واختبارها."
  ],
  access: "Free",
  modules: modules.map((m)=>m.id),
  labs: [
    "format",
    "ownership",
    "campaign-review",
    "binding-review"
  ],
  challenges: [
    "relay-case",
    "handoff-case",
    "release-case",
    "mapping-case",
    "journal-case"
  ],
  tools: [
    "ghidra",
    "gdb",
    "pwndbg",
    "afl",
    "pwntools",
    "checksec",
    "asan",
    "capstone",
    "gcc",
    "clang"
  ]
};
