// A concrete second observation or control for each external tool activity.
export const controls = {
  ghidra: [
    "In the decompiler, rename the two parameters from your current hypothesis. Return to the unmodified listing and trace each register to its coefficient. Check the predicted output for zero index and for a nonzero index. Keep the original listing with your annotation so another analyst can challenge the names.",
    "أعد تسمية الوسيطين في مفكك الترجمة وفق فرضيتك ثم ارجع إلى قائمة التعليمات الأصلية وتتبع معامل كل سجل. اختبر التنبؤ عند فهرس صفري وآخر غير صفري. احتفظ بالقائمة الأصلية مع تعليقاتك كي يراجع باحث آخر التسميات."
  ],
  gdb: [
    "Compare the byte sequence from disassemble /r with itb_below.asm. If your debugger prints AT&T syntax, use set disassembly-flavor intel for an operand-by-operand comparison. Explain equality and unsigned less-than from the flag producer and consumer. Label that result as a prediction for specified inputs.",
    "قارن البايتات في disassemble /r مع itb_below.asm. إذا استعمل المصحح صيغة AT&T فاختر set disassembly-flavor intel لمقارنة المعاملات. فسّر التساوي والأصغر بلا إشارة من التعليمة المنتجة للرايات والمستهلكة لها. سمِّ النتيجة تنبؤاً لمدخلات محددة."
  ],
  pwndbg: [
    "At the Pwndbg prompt list the extension commands, then read the layout symbol once as six bytes and again as three halfwords using x/3uh. The latter groups adjacent bytes using target endianness. Recover the original byte pairs before assigning meanings. Report which observations came from GDB’s object file.",
    "اعرض أوامر الإضافة من محث Pwndbg ثم اقرأ رمز التخطيط ستة بايتات وأعد قراءته ثلاث كلمات نصفية باستعمال x/3uh. يجمع العرض الأخير البايتات المتجاورة بترتيب الهدف. استعد الأزواج الأصلية قبل تفسيرها وبيّن ما قرأه GDB من ملف الكائن."
  ],
  afl: [
    "Emit a second IR listing using the ordinary Clang driver at the same optimization level. In the instrumented listing locate a feedback reference and trace it to its enclosing function. Record compiler and wrapper versions. The listing shows an opportunity to collect feedback; a runtime hit count would require a different observation.",
    "أنتج قائمة IR ثانية بمترجم Clang الاعتيادي ومستوى التحسين نفسه. حدّد في القائمة المجهّزة مرجعاً للتغذية الراجعة وتتبع الدالة الحاوية. دوّن إصداري المترجم والغلاف. تثبت القائمة موضع جمع ممكن، أما عدد مرات المرور فيحتاج ملاحظة تشغيل."
  ],
  pwntools: [
    "Use the two extracted key bytes as a control: decode them once with each byte order and pack each result back under its own order. Both pairs round-trip. Use format.txt to decide which numerical value you can report. Include the original bytes alongside that value.",
    "فكّ بايتي المفتاح بالترتيبين وأعد حزم كل ناتج بالترتيب الذي استُعمل معه. تستعيد البايتات في الحالتين. ارجع إلى format.txt لتحديد القيمة العددية التي يصح الإبلاغ عنها وأرفق بايتاتها الأصلية."
  ],
  checksec: [
    "Apply the guide to both station ELFs. Trace each RELRO classification to the program header and the dynamic binding tags. Look for a property that remains equal across the pair, and explain why that control would miss the policy change. Keep the tool version with the transcript.",
    "طبّق الدليل على ملفّي المحطة. اربط كل تصنيف RELRO بترويس البرنامج ووسوم الربط الديناميكية. ابحث عن خاصية ثابتة في الملفين وفسّر كيف كانت تلك الحالة الضابطة ستفوت تغير السياسة. احتفظ بإصدار الأداة مع سجل المخرجات."
  ],
  asan: [
    "In itb_first_key distinguish the explicit source length check from an instrumentation hook beside a load. Compare with IR emitted without the sanitizer. A clean static listing contains no observation of executed inputs. Report which checks were inserted and which source-level contract they cannot verify.",
    "ميّز في itb_first_key فحص الطول الصريح في المصدر عن خطاف التجهيز القريب من القراءة. قارن بقائمة IR دون المطهّر. لا تسجل القائمة الثابتة مدخلات نُفّذت. حدّد الفحوص المضافة وأي عقد في المصدر تعجز عن التحقق منه."
  ],
  capstone: [
    "Disassemble code.bin twice with display bases 0 and 0x1000. Subtract each base from the reported addresses and compare instruction lengths. Preserve the mode and the five input bytes with the result. This control separates a presentation address from the instruction encoding.",
    "فكّ code.bin مرتين بأساسي عرض 0 و0x1000. اطرح الأساس من العناوين وقارن أطوال التعليمات. احتفظ بالنمط وبايتات المدخل الخمسة مع النتيجة. تعزل هذه المقارنة عنوان العرض عن ترميز التعليمة."
  ],
  gcc: [
    "Locate the start and end labels of itb_index in gcc.s. Separate assembler directives from executable instructions and explain how the return register limits the result. Compare your prediction with the register workbench for a sum that wraps at 32 bits.",
    "حدّد علامتي بداية ونهاية itb_index في gcc.s. ميّز توجيهات المجمّع عن التعليمات وفسّر كيف يحد سجل الإرجاع النتيجة. قارن تنبؤك بمنضدة السجلات عند مجموع يلتف بعرض 32 بت."
  ],
  clang: [
    "Follow the value produced by icmp ult through its conversion to the return type. In the assembly listing find the byte-producing instruction and the operation defining the remaining bits. The IR and machine listing have different names but must agree on equality as a control input.",
    "تتبّع قيمة icmp ult خلال تحويلها إلى نوع الإرجاع. حدّد في التجميع التعليمة المنتجة للبايت والعملية المحددة لبقية البتات. تختلف أسماء القيم بين IR والتجميع ويجب أن يتطابق الناتجان عند التساوي كمدخل ضابط."
  ]
};
