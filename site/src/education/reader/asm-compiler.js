import { pair as p } from "./model.js";
import { example, workshop } from "./construction.js";
export const compilerReading = workshop({
  id: "asm-compiler",
  mode: "c-disassembly",
  title: p("Read the instructions a compiler actually chose", "قراءة التعليمات التي اختارها المترجم فعلاً"),
  minutes: 27,
  concept: p("A source-level expression describes a result. A compiler can choose any permitted instruction sequence that implements the required behavior. To compare source and machine code, first identify the function boundary and calling convention, then follow the incoming value to the return register. At -O2 on the reference GCC/x86-64 build a small addition uses LEA, which performs address arithmetic without a memory access. The square brackets in this particular instruction do not mean a value was fetched.", "يصف التعبير المصدري نتيجة ويستطيع المترجم اختيار أي تسلسل مسموح يحقق السلوك المطلوب. لمقارنة المصدر بشيفرة الآلة عيّن حدود الدالة واصطلاح الاستدعاء أولاً ثم تتبّع القيمة الواردة إلى سجل الإرجاع. عند -O2 في بناء GCC المرجعي على x86-64 تستخدم إضافة صغيرة LEA التي تحسب عنواناً دون الوصول إلى الذاكرة. لا تعني الأقواس المربعة في هذه التعليمة جلب قيمة."),
  syntax: p("In C, int measure(int n) names a function returning an integer and taking one integer parameter n. Braces enclose its body and return supplies the result. cc -O2 -c measure.c -o measure.o compiles to an optimized object only. objdump -d -Mintel --no-show-raw-insn measure.o disassembles it. The worked listing retains the mnemonic and operands of measure, omitting file offsets and normalizing spacing.", "في C تسمّي int measure(int n) دالة تعيد عدداً صحيحاً وتستقبل وسيطاً صحيحاً واحداً n. تحيط الأقواس المزخرفة بالجسم وتقدّم return النتيجة. يترجم cc -O2 -c measure.c -o measure.o إلى كائن محسّن فقط. يفكّ objdump -d -Mintel --no-show-raw-insn measure.o تجميعه. تحتفظ القائمة المشروحة باسم التعليمة ومعاملاتها داخل measure وتحذف الإزاحات وتوحّد المسافات."),
  build (i) {
    const expr = [
      "n",
      "n + 1",
      "n + 3"
    ][i];
    return example([
      [
        "int measure(int n) {",
        "The ABI supplies n in EDI; the return value will occupy EAX.",
        "تزوّد واجهة ABI القيمة n في EDI وستشغل النتيجة EAX."
      ],
      [
        "    return " + expr + ";",
        "Follow this expression to the value eventually returned.",
        "تتبّع هذا التعبير إلى القيمة التي ستعود."
      ],
      [
        "}",
        "The closing brace ends the definition in C source.",
        "ينهي قوس الإغلاق تعريف الدالة في مصدر C."
      ]
    ], [
      "mov eax,edi\nret",
      "lea eax,[rdi+0x1]\nret",
      "lea eax,[rdi+0x3]\nret"
    ][i], i ? p("LEA puts the low 32 result bits in EAX. RET resumes the caller. Trace small int inputs whose sums are representable.", "تضع LEA بتات النتيجة الدنيا الـ32 في EAX وتستأنف RET المستدعي. تتبّع مدخلات int صغيرة تتّسع مجاميعها في النوع.") : p("MOV copies EDI to EAX; RET returns control. Neither instruction needs a local stack slot for n.", "تنسخ MOV السجل EDI إلى EAX وتعيد RET التحكم. لا تحتاج أي منهما موضع مكدس محلياً لـn."));
  },
  fault: "int measure(int n) { return value + 3; }",
  diagnosis: p("The compiler cannot resolve value because only n is declared. A failed build yields no new instruction observation. Associate each inspected object with its successful build.", "لا يجد المترجم value لأن الاسم المصرّح به هو n. لا ينتج عن فشل البناء رصد تعليمات جديد. اربط كل كائن مفحوص ببنائه الناجح."),
  task: p("Write the plus-three function and predict its output for argument two before checking the reference listing.", "اكتب دالة إضافة ثلاثة وتنبّأ بنتيجتها للوسيط اثنين قبل مقارنة القائمة المرجعية."),
  starter: "int measure(int n) {\n}",
  hints: [
    p("Return a value computed from the parameter.", "أعد قيمة محسوبة من الوسيط."),
    p("Follow where EAX gets its value, regardless of mnemonic.", "تتبّع مصدر قيمة EAX بصرف النظر عن اسم التعليمة.")
  ],
  independent: p("Generate listings at -O0 and -O2 for two fixed expressions. Annotate argument, result and return in both. Record compiler version and target, and explain one instruction-level difference compatible with both contracts.", "أنشئ قوائم عند -O0 و-O2 لتعبيرين ثابتين. علّم الوسيط والنتيجة والعودة في كليهما وسجّل الإصدار والهدف واشرح فرقاً في التعليمات يتوافق مع العقدين."),
  question: p("In the reference plus-three listing, how many instructions explicitly load data from the address rdi+3?", "في قائمة إضافة ثلاثة المرجعية كم تعليمة تحمّل بيانات صراحة من العنوان rdi+3؟"),
  answer: "0",
  why: p("LEA computes the value without a load. RET's stack access is a separate operation.", "تحسب LEA القيمة دون تحميل. وصول RET إلى المكدس عملية منفصلة."),
  reference: "https://sourceware.org/binutils/docs/binutils/objdump.html"
});
