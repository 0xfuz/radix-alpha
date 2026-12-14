import { newCards, newLessons } from "./alpha-scenes.js";
export const atlasCards = {
  ...newCards,
  datapath: {
    group: "cpu",
    title: [
      "Inside the CPU · One ADD",
      "داخل المعالج · عملية جمع واحدة"
    ],
    lesson: "#inside/learn-asm-cpu",
    sample: "ADD AL, 1",
    result: "7F → 80"
  },
  paging: {
    group: "memory",
    title: [
      "Virtual memory translation",
      "ترجمة العناوين الافتراضية"
    ],
    lesson: "#academy/c/c-pointer",
    sample: "VA 35",
    result: "VPN 2 → PFN 5"
  },
  stride: {
    group: "memory",
    title: [
      "Array stride and pointer bounds",
      "خطوة المصفوفة وحدود المؤشّر"
    ],
    lesson: "#academy/c/c-array",
    sample: "base + 2 × 2",
    result: "0x1204"
  },
  sections: {
    group: "binary",
    title: [
      "ELF sections inside a segment",
      "أقسام ELF داخل مقطع"
    ],
    lesson: "#inside/learn-asm-encode",
    sample: ".text + .rodata",
    result: "PT_LOAD"
  },
  capacity: {
    group: "safety",
    title: [
      "Off-by-one decisions",
      "خطأ بمقدار واحد"
    ],
    lesson: "#academy/c/c-branch",
    sample: "5 + 7",
    result: "< or ≤"
  },
  average: {
    group: "logic",
    title: [
      "Filter before division",
      "التصفية قبل القسمة"
    ],
    lesson: "#academy/python/division",
    sample: "00 00 00",
    result: "count = 0"
  }
};
export const routes = {
  ...newLessons,
  datapath: {
    intro: [
      "Simplified x86-64 data path. Four teaching steps show one two-byte ADD, without pipeline timing. RIP is illustrative. Select a component to inspect it.",
      "مسار بيانات مبسّط لمعالج x86-64. تعرض أربع خطوات تعليمية تعليمة جمع من بايتين دون نمذجة توقيت خط الأنابيب. عنوان RIP توضيحي. اختر مكوّناً لفحصه."
    ],
    input: [
      "Initial AL",
      "قيمة AL المبدئية"
    ],
    alternate: [
      "Add 0xFF",
      "اجمع مع ‎0xFF"
    ],
    notes: [
      [
        "Fetch opcode 04 and its immediate byte. The start address is 0x100.",
        "اجلب رمز العملية 04 والبايت الفوري. عنوان البداية ‎0x100."
      ],
      [
        "Decode the destination as the low byte of RAX. The next sequential address is two bytes ahead.",
        "فكّ الترميز لتحديد البايت الأدنى من RAX وجهةً للنتيجة. يقع عنوان التعليمة التالية بعد بايتين."
      ],
      [
        "Keep the full sum here so you can see the carry before truncation.",
        "احتفظ بالمجموع الكامل هنا لرؤية الحمل قبل البتر."
      ],
      [
        "Write eight bits. Signed overflow and unsigned carry answer different questions.",
        "اكتب ثمانية بتّات. يختلف تجاوز المجال ذي الإشارة عن الحمل بلا إشارة."
      ]
    ],
    inspect: [
      [
        "The instruction pointer identifies the instruction stream.",
        "يحدّد مؤشّر التعليمات موقع القراءة في تسلسل التعليمات."
      ],
      [
        "Read AL before execution and compare after writeback.",
        "اقرأ AL قبل التنفيذ وقارنه بعد كتابة النتيجة."
      ],
      [
        "The extra bit is a teaching aid for the arithmetic unit.",
        "يعرض النموذج بتّاً إضافياً لتوضيح عمل وحدة الحساب."
      ],
      [
        "CF tracks carry. OF tracks signed overflow. ZF tests zero. SF copies bit seven.",
        "يتتبّع CF الحمل وOF تجاوز المجال ذي الإشارة وZF الصفر وينسخ SF البت السابع."
      ]
    ],
    question: [
      "With +1, compare 127 and 255. Which result sets both CF and ZF?",
      "أضف واحداً إلى 127 ثم إلى 255. أيّ نتيجة تضبط CF وZF معاً؟"
    ],
    related: "inside/daybreak"
  },
  paging: {
    intro: [
      "Toy single-level page table with 16-byte pages. Virtual pages 0…3 map to frames 3, 0, 5, 1. Even pages allow writes. No cache or real OS addresses.",
      "جدول صفحات تعليمي من مستوى واحد بحجم 16 بايتاً للصفحة. تقابل الصفحات من 0 إلى 3 الأطر 3 و0 و5 و1 بالترتيب. تسمح الصفحات الزوجية بالكتابة. نهمل التخزين المؤقّت والعناوين الحقيقية."
    ],
    input: [
      "Virtual address",
      "العنوان الافتراضي"
    ],
    alternate: [
      "Request write",
      "اطلب الكتابة"
    ],
    notes: [
      [
        "Start with the address used by the program.",
        "ابدأ بالعنوان الذي يستخدمه البرنامج."
      ],
      [
        "The quotient selects a page. The remainder stays with the byte.",
        "يختار خارج القسمة الصفحة ويبقى الباقي إزاحة للبايت."
      ],
      [
        "The table supplies a frame and permissions. Different pages may be far apart in RAM.",
        "يعطي الجدول الإطار والأذونات. قد تتباعد الصفحات المتجاورة في الذاكرة الفعلية."
      ],
      [
        "Check permission before combining the frame base and offset. A cross means the access was refused.",
        "افحص الإذن قبل جمع أساس الإطار والإزاحة. تشير علامة الضرب إلى رفض الوصول."
      ]
    ],
    inspect: [
      [
        "VA is a byte address, shown in hex.",
        "العنوان الافتراضي عنوان بايت معروض بالست عشري."
      ],
      [
        "VPN is the virtual page number.",
        "هذا رقم الصفحة الافتراضية."
      ],
      [
        "Each page table entry contains a physical frame number and access bits.",
        "يحمل كل مدخل رقم الإطار الفعلي وبتّات الوصول."
      ],
      [
        "The offset is unchanged by translation.",
        "تبقى الإزاحة ثابتة بعد الترجمة."
      ]
    ],
    question: [
      "Compare addresses 31 and 32 for a write. Which field changed the decision?",
      "قارن الكتابة عند 31 و32. أيّ حقل غيّر القرار؟"
    ],
    related: "inside/binding-review"
  },
  stride: {
    intro: [
      "A modeled array of four unsigned 16-bit readings at 0x1200. Toggle two trailing padding bytes per record. The highlighted last cell marks the boundary when the index is four.",
      "مصفوفة محاكاة من أربع قراءات بلا إشارة بعرض 16 بتّاً تبدأ عند ‎0x1200. جرّب إضافة بايتَي حشو في نهاية كل سجل. تبيّن الخلية الأخيرة حدّ المصفوفة عند الفهرس أربعة."
    ],
    input: [
      "Index",
      "الفهرس"
    ],
    alternate: [
      "Padded records",
      "سجلات مع حشو"
    ],
    notes: [
      [
        "Choose an index starting at zero. Select any record to inspect its stored bytes.",
        "اختر فهرساً يبدأ من صفر وحدّد أي سجل لفحص بايتاته."
      ],
      [
        "An index equal to the count fails the check. The last two steps are skipped on failure.",
        "يفشل الفهرس المساوي للعدد. تُتخطّى الخطوتان الأخيرتان عند الفشل."
      ],
      [
        "For valid indices multiply by the complete record size, including padding.",
        "للفهارس الصالحة اضرب بحجم السجل كاملاً بما فيه الحشو."
      ],
      [
        "Combine the low byte with 256 times the high byte for an accepted read.",
        "عند قبول القراءة اجمع البايت الأدنى مع حاصل ضرب الأعلى في 256."
      ]
    ],
    inspect: [
      [
        "02 01 represents 258. Padding is excluded from the value.",
        "يمثّل ‎02 01 العدد 258. لا يدخل الحشو في القيمة."
      ],
      [
        "The second record starts one stride after the base.",
        "يبدأ السجل الثاني بعد خطوة واحدة من الأساس."
      ],
      [
        "The third reading has low byte 03 and high byte 04.",
        "بايت القراءة الثالثة الأدنى 03 والأعلى 04."
      ],
      [
        "The fourth record is the last addressable element.",
        "السجل الرابع آخر عنصر يمكن قراءته."
      ]
    ],
    question: [
      "Change the stride at index two. Which changes, the reading or its address?",
      "غيّر الخطوة عند الفهرس اثنين. أيّهما يتغيّر، القراءة أم العنوان؟"
    ],
    related: "inside/ownership"
  },
  sections: {
    intro: [
      "A synthetic ELF file slice at offset 0x1000. One readable executable segment contains two sections and an optional gap. Other headers and page rounding are omitted.",
      "جزء اصطناعي من ملف ELF عند إزاحة ‎0x1000. يحتوي مقطع واحد قابل للقراءة والتنفيذ قسمين وفجوة اختيارية. نهمل بقية الترويسات والتقريب لحجم الصفحة."
    ],
    input: [
      "Read-only bytes",
      "بايتات للقراءة فقط"
    ],
    alternate: [
      "Four-byte gap",
      "فجوة أربعة بايتات"
    ],
    notes: [
      [
        "Begin with eight instruction bytes in the text section.",
        "ابدأ بثمانية بايتات تعليمات في قسم الشيفرة."
      ],
      [
        "Reserve an optional gap inside the file range.",
        "احجز فجوة اختيارية داخل نطاق الملف."
      ],
      [
        "Place the constants after the gap. Their start offset changes even when their length stays fixed.",
        "ضع الثوابت بعد الفجوة. تتغيّر إزاحة البداية حتى عند ثبات الطول."
      ],
      [
        "One program header covers the combined range. The section names alone do not determine page permissions.",
        "تغطّي ترويسة برنامج واحدة المجال المجمّع. لا تحدّد أسماء الأقسام وحدها أذونات الصفحات."
      ]
    ],
    inspect: [
      [
        "The linker groups instructions here.",
        "يجمع الرابط التعليمات هنا."
      ],
      [
        "These intervening bytes belong to the segment in this layout.",
        "تنتمي البايتات الفاصلة إلى المقطع في هذا التخطيط."
      ],
      [
        "Read-only constants can share a segment with code.",
        "قد تشترك الثوابت المخصّصة للقراءة في مقطع مع الشيفرة."
      ],
      [
        "File size includes the gap and both sections.",
        "يشمل حجم الملف في المقطع الفجوة والقسمين."
      ]
    ],
    question: [
      "Choose six bytes and enable the gap. Check the last offset and the total length independently.",
      "اختر ستة بايتات وفعّل الفجوة. تحقّق من الإزاحة الأخيرة والطول الكلّي كلّاً على حدة."
    ],
    related: "core/image"
  },
  capacity: {
    intro: [
      "Margin model. Five bytes are used out of twelve. Only scalar comparisons occur.",
      "نموذج الهامش. خمسة بايتات مستخدمة من اثني عشر. نُجري مقارنات عددية فقط."
    ],
    input: [
      "Requested bytes",
      "البايتات المطلوبة"
    ],
    alternate: [
      "Apply correction",
      "طبّق التصحيح"
    ],
    notes: [
      [
        "Validate usage before subtraction.",
        "تحقّق من الاستخدام قبل الطرح."
      ],
      [
        "Seven bytes remain.",
        "تبقّى سبعة بايتات."
      ],
      [
        "Equality distinguishes the predicates.",
        "تفصل المساواة بين الشرطين."
      ],
      [
        "Both decisions are normal exits. Check the printed word.",
        "كلا القرارين ينهي البرنامج بصورة عادية. افحص الكلمة المطبوعة."
      ]
    ],
    inspect: [
      [
        "First input byte.",
        "بايت الإدخال الأول."
      ],
      [
        "Capacity less usage.",
        "السعة ناقص الاستخدام."
      ],
      [
        "Second input byte.",
        "بايت الإدخال الثاني."
      ],
      [
        "Decision only. No copy occurs.",
        "قرار فقط دون نسخ."
      ]
    ],
    question: [
      "Predict requests six, seven and eight before toggling the correction.",
      "توقّع نتائج طلب ستة وسبعة وثمانية قبل تطبيق التصحيح."
    ],
    related: "inside/margin"
  },
  average: {
    intro: [
      "Tide model. Two samples are missing. Change the third to compare an empty group with one valid reading.",
      "نموذج المدّ. عيّنتان مفقودتان. غيّر الثالثة لمقارنة مجموعة فارغة بقراءة واحدة صالحة."
    ],
    input: [
      "Last byte",
      "البايت الأخير"
    ],
    alternate: [
      "Handle empty groups",
      "عالج المجموعات الفارغة"
    ],
    notes: [
      [
        "Read three bytes.",
        "اقرأ ثلاثة بايتات."
      ],
      [
        "Zero means missing. Count only retained values.",
        "الصفر يعني غياب القياس. عُدّ القيم المحتفظ بها فقط."
      ],
      [
        "A zero count skips the arithmetic in both builds.",
        "عند العدد صفر تتخطّى النسختان الحساب."
      ],
      [
        "GUARD is a protected error. EMPTY is a defined result.",
        "GUARD خطأ أوقفته الحماية وEMPTY نتيجة محدّدة."
      ]
    ],
    inspect: [
      [
        "A fixed-length file can still lack measurements.",
        "قد يخلو ملف ثابت الطول من القياسات."
      ],
      [
        "Use the count after filtering.",
        "استخدم العدد بعد التصفية."
      ],
      [
        "A dash indicates no quotient yet.",
        "تشير الشرطة إلى عدم وجود خارج قسمة بعد."
      ],
      [
        "Compare status and output together.",
        "قارن الحالة والناتج معاً."
      ]
    ],
    question: [
      "Why would returning zero make the missing group ambiguous?",
      "لماذا قد يلتبس معنى المجموعة المفقودة إذا أعدنا صفراً؟"
    ],
    related: "inside/tide"
  }
};
