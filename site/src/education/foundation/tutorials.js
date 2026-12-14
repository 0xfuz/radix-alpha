function group(en, ar, ...rows) {
  const category = [
    en,
    ar
  ];
  return {
    category,
    topics: rows.map(([id, name, arabic])=>({
        id,
        category,
        title: [
          name,
          arabic
        ]
      }))
  };
}
// Tutorial order is independent of the level assigned to each reading.
export const tutorials = {
  python: [
    group("Python Basics", "أساسيات بايثون", [
      "programming",
      "Introduction",
      "مقدمة في البرمجة"
    ], [
      "execution",
      "How Programs Run",
      "كيف تعمل البرامج؟"
    ], [
      "python",
      "Getting Started",
      "البدء باستخدام بايثون"
    ], [
      "first-line",
      "Your First Program",
      "برنامجك الأول"
    ], [
      "indentation",
      "Syntax",
      "قواعد الكتابة والمسافات البادئة"
    ], [
      "comments",
      "Comments",
      "التعليقات"
    ], [
      "assignment",
      "Variables",
      "المتغيّرات"
    ], [
      "types",
      "Data Types",
      "أنواع البيانات"
    ], [
      "numbers",
      "Numbers",
      "الأعداد"
    ], [
      "conversion",
      "Casting",
      "تحويل الأنواع"
    ], [
      "strings",
      "Strings",
      "السلاسل النصية"
    ], [
      "booleans",
      "Booleans",
      "القيم المنطقية"
    ], [
      "operators",
      "Operators",
      "المعاملات"
    ], [
      "division",
      "Division and Remainders",
      "القسمة والباقي"
    ]),
    group("Control Flow", "التحكم في سير البرنامج", [
      "decisions",
      "If...Else",
      "الشروط مع if وelse"
    ], [
      "logic",
      "Logical Operators",
      "المعاملات المنطقية"
    ], [
      "match",
      "Match",
      "المطابقة مع match"
    ], [
      "while",
      "While Loops",
      "حلقات while"
    ], [
      "loops",
      "For Loops",
      "حلقات for"
    ], [
      "iteration",
      "Break and Continue",
      "إيقاف الحلقة وتخطّي دورة"
    ]),
    group("Data Structures", "هياكل البيانات", [
      "lists",
      "Lists",
      "القوائم"
    ], [
      "tuples",
      "Tuples",
      "الصفوف (Tuples)"
    ], [
      "sets",
      "Sets",
      "المجموعات"
    ], [
      "dictionaries",
      "Dictionaries",
      "القواميس"
    ], [
      "split",
      "Splitting Strings",
      "تقسيم النصوص"
    ], [
      "nested",
      "Nested Lists and Copies",
      "القوائم المتداخلة ونسخها"
    ]),
    group("Functions", "الدوال", [
      "functions",
      "Functions",
      "تعريف الدوال واستدعاؤها"
    ], [
      "arguments",
      "Arguments",
      "الوسائط"
    ], [
      "scope",
      "Scope",
      "نطاق الأسماء"
    ], [
      "lambda",
      "Lambda",
      "الدوال المجهولة (lambda)"
    ], [
      "recursion",
      "Recursion",
      "الاستدعاء الذاتي"
    ]),
    group("Object-Oriented Programming", "البرمجة كائنية التوجّه", [
      "objects",
      "Classes and Objects",
      "الأصناف والكائنات"
    ], [
      "methods",
      "Methods",
      "توابع الكائن"
    ], [
      "inheritance",
      "Inheritance",
      "الوراثة"
    ], [
      "polymorphism",
      "Polymorphism",
      "تعدّد الأشكال"
    ], [
      "encapsulation",
      "Encapsulation",
      "التغليف"
    ]),
    group("Practical Programming", "البرمجة العملية", [
      "modules",
      "Modules",
      "الوحدات البرمجية"
    ], [
      "imports",
      "Imports",
      "استيراد الوحدات"
    ], [
      "exceptions",
      "Exceptions",
      "الاستثناءات"
    ], [
      "files",
      "File Handling",
      "التعامل مع الملفات"
    ], [
      "stream",
      "Reading and Writing",
      "القراءة والكتابة"
    ], [
      "bytes",
      "Bytes and Bytearray",
      "البايتات ومصفوفاتها"
    ], [
      "buffer",
      "Editing a Bytearray",
      "تعديل مصفوفة البايتات"
    ], [
      "encoding",
      "Text Encoding",
      "ترميز النصوص"
    ], [
      "masks",
      "Binary Operations",
      "العمليات على البتّات"
    ], [
      "debugging",
      "Debugging",
      "تتبّع الأخطاء وإصلاحها"
    ], [
      "projects",
      "Projects",
      "مشروعات تطبيقية"
    ]),
    group("Security Research Programming", "البرمجة للبحث الأمني", [
      "records",
      "Research Scripting",
      "كتابة برامج للبحث الأمني"
    ], [
      "headers",
      "Binary Parsing",
      "تحليل البيانات الثنائية"
    ], [
      "batch",
      "Batch Processing",
      "المعالجة على دفعات"
    ], [
      "compare-captures",
      "Research Projects",
      "مشروعات بحثية"
    ], [
      "controls",
      "Testing Research Tools",
      "اختبار أدوات البحث"
    ])
  ],
  c: [
    group("C Basics", "أساسيات لغة C", [
      "c-start",
      "Introduction and Compilation",
      "مقدمة وترجمة البرنامج"
    ], [
      "c-syntax",
      "Syntax and Comments",
      "قواعد الكتابة والتعليقات"
    ], [
      "c-values",
      "Variables and Constants",
      "المتغيّرات والثوابت"
    ], [
      "c-width",
      "Data Types and Sizes",
      "أنواع البيانات وأحجامها"
    ], [
      "c-arithmetic",
      "Operators",
      "المعاملات"
    ], [
      "c-casting",
      "Type Conversion",
      "تحويل الأنواع"
    ], [
      "c-input",
      "Input and Output",
      "الإدخال والإخراج"
    ]),
    group("Control Flow", "التحكم في سير البرنامج", [
      "c-branch",
      "If...Else",
      "الشروط مع if وelse"
    ], [
      "c-switch",
      "Switch",
      "الاختيار مع switch"
    ], [
      "c-while",
      "While and Do...While",
      "حلقات while وdo…while"
    ], [
      "c-repeat",
      "For Loops",
      "حلقات for"
    ], [
      "c-break",
      "Break and Continue",
      "إيقاف الحلقة وتخطّي دورة"
    ]),
    group("Functions and Arrays", "الدوال والمصفوفات", [
      "c-calls",
      "Functions and Parameters",
      "الدوال والمعاملات الممرّرة"
    ], [
      "c-array",
      "Arrays",
      "المصفوفات"
    ], [
      "c-text",
      "Strings",
      "السلاسل النصية"
    ]),
    group("Pointers and Memory", "المؤشّرات والذاكرة", [
      "c-pointer",
      "Addresses and Pointers",
      "العناوين والمؤشّرات"
    ], [
      "c-layout",
      "Structures and Alignment",
      "البنى والمحاذاة"
    ], [
      "c-union",
      "Unions",
      "الاتحادات"
    ], [
      "c-frames",
      "Scope and Stack Frames",
      "النطاق وإطارات المكدّس"
    ], [
      "c-heap",
      "Dynamic Memory Allocation",
      "الحجز الديناميكي للذاكرة"
    ]),
    group("Files and Programs", "الملفات وبناء البرامج", [
      "c-files",
      "File Handling",
      "التعامل مع الملفات"
    ], [
      "c-link",
      "Header Files and Linking",
      "ملفات الترويسة والربط"
    ], [
      "c-bounds",
      "Debugging and Memory Safety",
      "تصحيح الأخطاء وسلامة الذاكرة"
    ], [
      "c-review",
      "Binary File Project",
      "مشروع قراءة ملف ثنائي"
    ])
  ],
  assembly: [
    group("x86-64 Basics", "أساسيات x86-64", [
      "learn-asm-bits",
      "Bits and Binary",
      "البتّات والنظام الثنائي"
    ], [
      "learn-asm-byte",
      "Bytes",
      "البايتات"
    ], [
      "learn-asm-hex",
      "Hexadecimal",
      "النظام الست عشري"
    ], [
      "learn-study-units",
      "CPU Architecture",
      "بنية المعالج"
    ], [
      "learn-asm-cpu",
      "Instruction Cycle",
      "دورة التعليمة"
    ], [
      "learn-asm-memory",
      "Memory Addresses",
      "عناوين الذاكرة"
    ], [
      "learn-asm-alias",
      "Registers and Aliases",
      "السجلّات وأسماؤها المتداخلة"
    ]),
    group("Instructions and Data", "التعليمات والبيانات", [
      "learn-study-mnemonic",
      "Assembly Syntax",
      "صياغة التعليمات"
    ], [
      "learn-study-operands",
      "Operands",
      "معاملات التعليمة"
    ], [
      "learn-study-load",
      "MOV and Data Transfer",
      "نقل البيانات مع MOV"
    ], [
      "learn-asm-sum",
      "Addition",
      "الجمع"
    ], [
      "learn-study-sub",
      "Subtraction",
      "الطرح"
    ], [
      "learn-asm-mask",
      "Bitwise Operations",
      "العمليات على البتّات"
    ], [
      "learn-study-fields",
      "Bit Fields",
      "حقول البتّات"
    ], [
      "learn-study-overflow",
      "CPU Flags",
      "أعلام المعالج"
    ]),
    group("Control Flow", "التحكم في سير البرنامج", [
      "learn-study-rip",
      "Instruction Pointer",
      "مؤشّر التعليمة"
    ], [
      "learn-study-cmp",
      "Comparisons",
      "المقارنات"
    ], [
      "learn-asm-jump",
      "Conditional Jumps",
      "القفزات الشرطية"
    ], [
      "learn-study-fall",
      "Branch Paths",
      "مسارات التفرّع"
    ], [
      "learn-asm-repeat",
      "Loops",
      "الحلقات"
    ], [
      "learn-study-loop-proof",
      "Loop Invariants",
      "ثوابت الحلقة"
    ]),
    group("Memory and Functions", "الذاكرة والدوال", [
      "learn-asm-address",
      "Addressing Modes",
      "أنماط العنونة"
    ], [
      "learn-asm-stack-pair",
      "Stack, PUSH and POP",
      "المكدّس وعمليّتا PUSH وPOP"
    ], [
      "learn-study-call-site",
      "Function Calls",
      "استدعاء الدوال"
    ], [
      "learn-study-return",
      "Return Values",
      "القيم المُعادة"
    ], [
      "learn-asm-abi",
      "Calling Conventions",
      "اتفاقيات الاستدعاء"
    ], [
      "learn-study-preserve-reg",
      "Preserved Registers",
      "السجلّات المحفوظة"
    ], [
      "learn-study-align",
      "Stack Alignment",
      "محاذاة المكدّس"
    ], [
      "learn-study-kernel",
      "System Calls",
      "نداءات النظام"
    ], [
      "learn-study-interfaces",
      "System Call Arguments",
      "وسائط نداءات النظام"
    ]),
    group("Machine Code", "شيفرة الآلة", [
      "learn-asm-encode",
      "Instruction Encoding",
      "ترميز التعليمات"
    ], [
      "learn-study-decode-origin",
      "Disassembly",
      "تفكيك شيفرة الآلة"
    ], [
      "learn-asm-compiler",
      "Compiler Output",
      "قراءة ناتج المترجم"
    ])
  ]
};
export function topicList(course) {
  return tutorials[course].flatMap((g)=>g.topics);
}
export function topicHref(course, id) {
  return (course === "assembly" ? "#inside/" : "#academy/" + course + "/") + id;
}
