export const categories = {
  inspect: [
    "Static analysis",
    "التحليل الساكن"
  ],
  debug: [
    "Debugging",
    "تنقيح البرامج"
  ],
  build: [
    "Compilation",
    "الترجمة"
  ],
  check: [
    "Testing",
    "الاختبار"
  ],
  data: [
    "Binary data",
    "البيانات الثنائية"
  ]
};
export const directory = {
  ghidra: {
    category: "inspect",
    task: [
      "Compare disassembly and decompiler output.",
      "قارن تعليمات التجميع بالنص الذي يعيد مفكّك الترجمة بناءه."
    ]
  },
  gdb: {
    category: "debug",
    task: [
      "Read symbols and instructions from an object file.",
      "اقرأ الرموز والتعليمات من ملف كائن."
    ]
  },
  pwndbg: {
    category: "debug",
    task: [
      "Inspect the same bytes at different widths in GDB.",
      "افحص البايتات نفسها بعروض مختلفة داخل GDB."
    ]
  },
  afl: {
    category: "check",
    task: [
      "Identify compiler instrumentation for coverage feedback.",
      "تعرّف على تعليمات قياس التغطية التي يضيفها المترجم."
    ]
  },
  pwntools: {
    category: "data",
    task: [
      "Pack integers and check byte order against a format.",
      "حوّل الأعداد إلى بايتات وقارن ترتيبها بمواصفات التنسيق."
    ]
  },
  checksec: {
    category: "inspect",
    task: [
      "Review ELF hardening metadata and its limits.",
      "راجع بيانات حماية ملفات ELF وحدود دلالتها."
    ]
  },
  asan: {
    category: "check",
    task: [
      "Recognize inserted memory access checks.",
      "ميّز الفحوص المضافة لمراقبة الوصول إلى الذاكرة."
    ]
  },
  capstone: {
    category: "inspect",
    task: [
      "Decode machine instructions from a byte sequence.",
      "فكّ ترميز تعليمات الآلة من سلسلة بايتات."
    ]
  },
  gcc: {
    category: "build",
    task: [
      "Compare C expressions with generated assembly.",
      "قارن تعبيرات C بشيفرة التجميع الناتجة."
    ]
  },
  clang: {
    category: "build",
    task: [
      "Follow a comparison through LLVM intermediate code.",
      "تتبّع عملية مقارنة عبر شيفرة LLVM الوسيطة."
    ]
  }
};
