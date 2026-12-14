import { compilerReading } from "./asm-compiler.js";
import { pair as p } from "./model.js";
import { asmLesson, assembly } from "./asm-values.js";
export const flow = {
  course: "assembly",
  id: "asm-flow",
  title: p("Follow control and addresses", "تتبّع التحكّم والعناوين"),
  lessons: [
    asmLesson({
      id: "asm-repeat",
      title: p("Prove a counted loop terminates", "إثبات انتهاء حلقة معدودة"),
      minutes: 27,
      concept: p("A backward jump alone tells you little about how often work happens. Start by identifying the quantity representing unfinished work. Here AL holds a small positive count. Each visit subtracts one; the branch tests the zero flag from that subtraction. For positive input the count reaches zero after exactly that many visits. Entering this bottom-tested loop at zero instead would wrap the byte on the first subtraction. State the entry condition in the report.", "لا تكشف القفزة الخلفية وحدها عدد مرات العمل. حدّد أولاً الكمية التي تمثّل العمل المتبقي. يحمل AL هنا عدداً موجباً صغيراً. تطرح كل زيارة واحداً ويفحص الفرع عَلَم الصفر الناتجة عن الطرح. للمدخل الموجب يصل العدد إلى صفر بعد ذلك العدد من الزيارات بالضبط. أما بدء هذه الحلقة المختبرة في نهايتها بصفر فيلفّ البايت عند الطرح الأول. اذكر شرط الدخول في التقرير."),
      syntax: p("sub al, 1 writes AL minus one and updates flags. jne again jumps when the result was nonzero, so execution returns to the label just before sub. In this short encoding the displacement is a signed byte. fc represents minus four; count backward from the end of the two-byte jump.", "تكتب sub al, 1 قيمة AL ناقص واحد وتحدّث الأعلام. تقفز jne again عندما لا تساوي النتيجة صفراً فيعود التنفيذ إلى التسمية قبل الطرح. الإزاحة في هذا الترميز القصير بايت بإشارة؛ تمثّل fc سالب أربعة. عُدّ للخلف من نهاية القفزة ذات البايتين."),
      build (i) {
        const n = [
          1,
          2,
          3
        ][i];
        return assembly([
          [
            "mov al, " + n,
            "Set the stated positive count.",
            "اضبط العدّاد الموجب المحدّد."
          ],
          [
            "again:",
            "Mark the start of a visit.",
            "علّم بداية الزيارة."
          ],
          [
            "sub al, 1",
            "Complete one unit, replacing the count and flags.",
            "أنجز وحدة وحدّث العدّاد والأعلام."
          ],
          [
            "jne again",
            "Repeat only if ZF is clear.",
            "كرّر فقط إن كانت ZF صفراً."
          ]
        ], "b0 0" + n + " 2c 01 75 fc", p("List AL after each subtraction, then label the final jump as not taken. The file contains one copy of the loop body.", "اسرد AL بعد كل طرح ثم علّم القفزة الأخيرة بأنها غير مأخوذة. يحتوي الملف نسخة واحدة فقط من جسم الحلقة."));
      },
      fault: ".intel_syntax noprefix\n.text\nsub al",
      diagnosis: p("The assembler needs the amount to subtract. Repair the missing operand, then check that the branch reads the flags from that update.", "يحتاج المجمّع مقدار الطرح. أصلح المعامل المفقود ثم تحقّق من أن الفرع يقرأ أعلام هذا التحديث."),
      task: p("Construct the three-visit countdown and predict the taken/not-taken sequence.", "ابنِ العدّ التنازلي ذي الزيارات الثلاث وتنبّأ بتسلسل القفزات المأخوذة وغير المأخوذة."),
      starter: ".intel_syntax noprefix\n.text\nmov al, 3\n",
      hints: [
        p("Place the label before sub.", "ضع التسمية قبل sub."),
        p("The last result is zero.", "النتيجة الأخيرة صفر.")
      ],
      independent: p("Add an initial compare and equality jump to bypass the body for zero input. Trace zero and two and prove that the new precheck preserves the positive case.", "أضف مقارنة أولية وقفزة تساوٍ لتجاوز الجسم عند مدخل صفري. تتبّع صفراً واثنين وأثبت أن الفحص المسبق يحفظ الحالة الموجبة."),
      question: p("Starting at three, how many backward jumps are taken?", "بدءاً من ثلاثة كم قفزة خلفية تُؤخذ؟"),
      answer: "2",
      why: p("The results two and one repeat; zero falls through.", "تعيد النتيجتان اثنان وواحد التكرار ويمرّ الصفر إلى التالي.")
    }),
    asmLesson({
      id: "asm-address",
      title: p("Calculate a location before loading it", "حساب الموضع قبل التحميل منه"),
      minutes: 25,
      concept: p("An effective address combines a base, index, scale and displacement. Imagine a four-byte header followed by elements two bytes wide. Element i begins at base + i×2 + 4. The address calculation explains where a read would start; it cannot establish whether that position belongs to a valid allocation. A file offset and a virtual memory address need an explicit mapping before they can be compared.", "يجمع العنوان الفعّال أساساً وفهرساً ومعامل تحجيم وإزاحة. تخيّل ترويسة من أربعة بايتات تليها عناصر عرضها بايتان. يبدأ العنصر i عند base + i×2 + 4. يفسّر الحساب أين ستبدأ القراءة لكنه لا يثبت انتماء الموضع إلى تخصيص صالح. تحتاج إزاحة الملف وعنوان الذاكرة الافتراضي إلى خريطة صريحة قبل المقارنة."),
      syntax: p("In Intel notation brackets enclose an addressing expression. RDI and RSI are general-purpose registers; use them as base and index here. lea calculates the effective address into RAX without loading memory. mov al, [rdi+rsi*2+4] instead requests one byte at the calculated address because AL is one byte wide.", "تحيط الأقواس المربعة في تدوين إنتل بتعبير عنونة. RDI وRSI سجلان عامان نستخدمهما كأساس وفهرس. تحسب lea العنوان الفعّال في RAX دون تحميل من الذاكرة. أما mov al, [rdi+rsi*2+4] فتطلب بايتاً واحداً عند العنوان المحسوب لأن عرض AL بايت واحد."),
      build (i) {
        const ins = [
          "lea rax, [rdi+rsi*2+4]",
          "mov al, [rdi+rsi*2+4]",
          "lea rax, [rdi+rsi*4+4]"
        ][i];
        return assembly([
          [
            ins,
            "Identify destination, base, scale, index and displacement before interpreting the mnemonic.",
            "حدّد الوجهة والأساس والتحجيم والفهرس والإزاحة قبل تفسير اسم التعليمة."
          ]
        ], [
          "48 8d 44 77 04",
          "8a 44 77 04",
          "48 8d 44 b7 04"
        ][i], p("For base 100 and index 3, scale two gives address 110; scale four gives 116. The contents of those addresses were never supplied.", "لأساس 100 وفهرس 3 يعطي التحجيم اثنين العنوان 110 وأربعة العنوان 116. لم تُزوّد أي قيمة من محتويات هذين العنوانين."));
      },
      fault: ".intel_syntax noprefix\n.text\nlea rax, [rdi+rsi*3]",
      diagnosis: p("The x86 scaled-index form permits factors 1, 2, 4 or 8. Three is not an encodable scale. Reconsider the data layout and separate arithmetic when needed.", "تسمح صيغة الفهرس المحجّم في x86 بعوامل 1 أو 2 أو 4 أو 8. لا يُشفّر الثلاثة كعامل تحجيم. راجع تخطيط البيانات وافصل الحساب عند الحاجة."),
      task: p("Calculate the address for four-byte elements after a four-byte header with LEA.", "احسب بواسطة LEA عنوان عنصر من أربعة بايتات بعد ترويسة من أربعة بايتات."),
      starter: ".intel_syntax noprefix\n.text\nlea rax, ",
      hints: [
        p("Scale the index only.", "حجّم الفهرس فقط."),
        p("Add the fixed header once.", "أضف الترويسة الثابتة مرة واحدة.")
      ],
      independent: p("Design two layouts with the same base and index but different widths. Produce the addresses on paper. List the additional evidence needed before claiming either address can be loaded.", "صمّم تخطيطين بأساس وفهرس متماثلين وعرضين مختلفين. احسب العنوانين على الورق واسرد الأدلة الإضافية اللازمة قبل الادّعاء بإمكانية التحميل من أيّ منهما."),
      question: p("For base 100, index 2, scale 4 and displacement 4, what decimal address is computed?", "لأساس 100 وفهرس 2 وتحجيم 4 وإزاحة 4 ما العنوان العشري المحسوب؟"),
      answer: "112",
      why: p("The index contributes eight bytes before adding the four-byte header.", "يسهم الفهرس بثمانية بايتات قبل إضافة ترويسة الأربعة.")
    }),
    asmLesson({
      id: "asm-stack-pair",
      title: p("Account for each stack slot", "حساب كل موضع في المكدس"),
      minutes: 24,
      simulator: "stack",
      concept: p("The architectural stack is memory addressed through RSP. For the 64-bit register forms here, push first subtracts eight and stores one eight-byte value at the new top. Pop reads that value into its destination and advances RSP by eight. Restoring the pointer ends the slot's role as the top; it does not promise that old memory was erased. Record both value and address in separate columns.", "المكدس المعماري ذاكرة تُعنون عبر RSP. لأشكال السجلات ذات 64 بتاً هنا تطرح push ثمانية أولاً وتخزّن قيمة من ثمانية بايتات عند القمة الجديدة. تقرأ pop تلك القيمة في وجهتها وتزيد RSP ثمانية. تنهي استعادة المؤشّر دور الموضع كقمة ولا تضمن محو الذاكرة القديمة. سجّل القيمة والعنوان في عمودين منفصلين."),
      syntax: p("push rax reads the register as a source; pop rcx writes the retrieved value to RCX. The instruction mnemonic determines whether the register operand is a source or a destination. A matched pair balances stack depth even when the source and destination register names differ. Assume valid writable stack space for all reasoning here.", "تقرأ push rax السجل كمصدر وتكتب pop rcx القيمة المستعادة في RCX. يحدّد اسم التعليمة دور السجل كمصدر أو وجهة. يوازن الزوج المتطابق عمق المكدس حتى لو اختلف اسما السجلين. افترض مساحة مكدس صالحة للكتابة في هذا الاستدلال."),
      build (i) {
        const dest = [
          "rax",
          "rcx",
          "rdx"
        ][i];
        return assembly([
          [
            "push rax",
            "Move RSP down eight, then store the original RAX.",
            "أنقص RSP ثمانية ثم خزّن RAX الأصلي."
          ],
          [
            "pop " + dest,
            "Copy the top slot into the destination and advance RSP.",
            "انسخ موضع القمة إلى الوجهة وزد RSP."
          ]
        ], [
          "50 58",
          "50 59",
          "50 5a"
        ][i], p("From RSP=0x8000 draw 0x7ff8 after push and 0x8000 after pop. Recreate the depth changes with Core's value-based stack controls.", "من RSP=0x8000 ارسم 0x7ff8 بعد الدفع ثم 0x8000 بعد السحب. أعد تمثيل تغيّر العمق بعناصر تحكّم القيم في محاكي Core."));
      },
      fault: ".intel_syntax noprefix\n.text\npush al",
      diagnosis: p("The instruction has no eight-bit register push encoding. Distinguish a byte value from the stack slot width used to carry it.", "لا تملك التعليمة ترميز دفع لسجل ذي ثمانية بتات. ميّز القيمة البايتية عن عرض موضع المكدس الذي يحملها."),
      task: p("Preserve RAX, transfer its value through a balanced stack pair to RDX, and state the final stack depth.", "احفظ RAX وانقل قيمته إلى RDX عبر زوج مكدس متوازن وحدّد العمق النهائي."),
      starter: ".intel_syntax noprefix\n.text\npush rax\n",
      hints: [
        p("Pop only after the push.", "اسحب بعد الدفع فقط."),
        p("Name the destination on the pop.", "سمِّ الوجهة في تعليمة السحب.")
      ],
      independent: p("Trace two pushes of distinct values and two pops in Core. Supply all four stack-pointer transitions and explain why a balanced final pointer cannot prove the two destinations received the intended values.", "تتبّع دفعتين بقيمتين مختلفتين وسحبتين في Core. أعطِ تحوّلات مؤشّر المكدس الأربعة واشرح لماذا لا يثبت توازن المؤشّر النهائي وصول القيمتين إلى الوجهتين المقصودتين."),
      question: p("In the 64-bit examples, how many bytes below the initial top is RSP after two pushes?", "في أمثلة 64 بتاً كم بايتاً أسفل القمة الابتدائية يقع RSP بعد دفعتين؟"),
      answer: "16",
      why: p("Each push occupies eight bytes.", "تشغل كل دفعة ثمانية بايتات.")
    }),
    asmLesson({
      id: "asm-abi",
      title: p("Read a leaf function under a stated calling convention", "قراءة دالة ورقية وفق اصطلاح استدعاء معلن"),
      minutes: 29,
      simulator: "stack",
      concept: p("A calling convention is an agreement between caller and callee. Under the System V AMD64 ABI on Linux, the first ordinary integer argument is passed in the RDI register family and an int result is returned in EAX. The call instruction saves a return address on the stack and transfers control; ret uses that saved address to resume the caller. A leaf function makes no further calls. It can often work entirely in registers. A source variable need not have a named stack slot in optimized output.", "اصطلاح الاستدعاء اتفاق بين المستدعي والدالة. وفق System V AMD64 في لينكس يُمرّر أول وسيط عددي عادي في عائلة RDI وتُعاد نتيجة int في EAX. تحفظ call عنوان العودة على المكدس وتنقل التحكم وتستعمل ret ذلك العنوان لاستئناف المستدعي. الدالة الورقية لا تستدعي غيرها ويمكنها غالباً إجراء العمل داخل السجلات وحدها. لا يلزم أن يكون لمتغيّر المصدر موضع مسمّى على المكدس في الناتج المحسّن."),
      syntax: p("EDI is the low 32 bits of RDI. Read mov eax, edi as “copy the integer argument to the result register”. add eax, n changes that result. ret has no explicit operand here. To compare with a compiler listing, write int measure(int n) { return n + 1; } and use cc -O2 -S -masm=intel sample.c. Compare what value reaches EAX. A compiler may use LEA for the addition and omit the move.", "EDI هو النصف الأدنى ذو 32 بتاً من RDI. اقرأ mov eax, edi بمعنى «انسخ الوسيط العددي إلى سجل النتيجة». تغيّر add eax, n النتيجة وret بلا معامل صريح هنا. للمقارنة بقائمة المترجم اكتب int measure(int n) { return n + 1; } واستخدم cc -O2 -S -masm=intel sample.c. قارن القيمة الواصلة إلى EAX، فقد يستعمل المترجم LEA للجمع ويحذف النقل."),
      build (i) {
        const n = [
          1,
          2,
          3
        ][i];
        return assembly([
          [
            "measure:",
            "Name the entry label in this specimen.",
            "سمِّ موضع الدخول في هذه العينة."
          ],
          [
            "mov eax, edi",
            "Copy the first int argument; EDI remains unchanged.",
            "انسخ الوسيط الصحيح الأول دون تغيير EDI."
          ],
          [
            "add eax, " + n,
            "Add the documented constant to the result.",
            "أضف الثابت المحدّد إلى النتيجة."
          ],
          [
            "ret",
            "Resume the caller using its saved return address.",
            "استأنف المستدعي باستعمال عنوان العودة المحفوظ."
          ]
        ], "89 f8 83 c0 0" + n + " c3", p("For argument five, trace the copied five and the final sum. Assume a valid caller and small inputs. No native function call was made in this measurement.", "للوسيط خمسة تتبّع الخمسة المنسوخة والمجموع النهائي. افترض مستدعياً صالحاً ومدخلات صغيرة. لم يحدث أي استدعاء أصلي في هذا القياس."));
      },
      fault: ".intel_syntax noprefix\n.text\nmov eax, rdi",
      diagnosis: p("The names select different operand widths. For the agreed int interface read EDI and write EAX. An argument-location rule alone does not determine the data type.", "تختار الأسماء معاملين مختلفي العرض. لواجهة int المتفق عليها اقرأ EDI واكتب EAX. لا تحدّد قاعدة موضع الوسيط نوع البيانات وحدها."),
      task: p("Build a leaf that adds three to the first int argument. Mark the input, output and return mechanism.", "ابنِ دالة ورقية تضيف ثلاثة إلى الوسيط الصحيح الأول وحدّد المدخل والمخرج وآلية العودة."),
      starter: ".intel_syntax noprefix\n.text\nmeasure:\n",
      hints: [
        p("Copy before modifying the return register.", "انسخ قبل تعديل سجل الإرجاع."),
        p("End the leaf with ret.", "اختم الدالة الورقية بـret.")
      ],
      independent: p("Write the equivalent C function and produce an optimized assembly listing. Annotate each line that changes the value reaching the caller, and explain why matching mnemonics is unnecessary. Use Core to trace a modeled call and return separately.", "اكتب الدالة المكافئة بلغة C وأنتج قائمة تجميع محسّنة. اشرح كل سطر يغيّر القيمة الواصلة للمستدعي وعلّل عدم لزوم تطابق أسماء التعليمات. تتبّع بصورة منفصلة استدعاءً وعودةً نموذجيين في Core."),
      question: p("For the three-addition version and argument five, what decimal result is predicted?", "لنسخة إضافة ثلاثة ومع وسيط خمسة ما النتيجة العشرية المتوقعة؟"),
      answer: "8",
      why: p("EDI contributes five and EAX holds the result five plus three.", "يسهم EDI بخمسة ويحمل EAX ناتج خمسة زائد ثلاثة."),
      reference: "https://gitlab.com/x86-psABIs/x86-64-ABI"
    }),
    compilerReading
  ],
  assessment: {
    id: "assess-asm-contract",
    mode: "asm-section",
    title: p("Compare a source contract with a listing", "مقارنة عقد مصدري بقائمة تجميع"),
    brief: p("Create two tiny C leaf functions for a fixed target, one returning an argument and one adding a small constant. Produce unoptimized and optimized compiler listings. Mark the incoming argument, final result and return in each. Build matching hand-written objects and compare their section bytes. Use small positive arguments for your predictions.", "أنشئ دالتين ورقيتين صغيرتين بلغة C لهدف ثابت أولاهما تعيد الوسيط والأخرى تضيف ثابتاً صغيراً. أنتج قائمتي مترجم بلا تحسين وبالتحسين وحدّد الوسيط الوارد والنتيجة النهائية والعودة في كل منهما. ابنِ كائنات يدوية مناظرة وقارن بايتات أقسامها. استخدم وسائط موجبة صغيرة للتنبّؤ."),
    criteria: p("Record target ABI, compiler flags, annotated listings and a hand-derived result table for two inputs. Identify a compiler choice that changed the listing without changing those results. Label register and stack predictions as models.", "سجّل اصطلاح الهدف وخيارات المترجم والقوائم المشروحة وجدول نتائج مستنتجاً يدوياً لمدخلين. حدّد خياراً للمترجم غيّر القائمة دون تغيير تلك النتائج وسمِّ توقّعات السجلات والمكدس نماذج."),
    example: ".intel_syntax noprefix\n.text\nmov eax, edi\nret",
    output: "89 f8 c3",
    prompt: p("How many explicit data-copy instructions are present in this listing?", "كم تعليمة نسخ بيانات صريحة موجودة في هذه القائمة؟"),
    answer: "1",
    reason: p("The mov copies the argument; ret transfers control.", "تنسخ mov الوسيط وتنقل ret التحكم.")
  }
};
