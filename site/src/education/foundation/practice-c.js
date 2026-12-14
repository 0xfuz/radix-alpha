export const cPractice = {
  "c-start": {
    name: [
      "Separate output and status",
      "فصل الإخراج عن حالة الخروج"
    ],
    body: [
      [
        '    puts("sample ready");',
        "puts writes a string to standard output and adds a newline.",
        "تكتب puts سلسلة في المخرج القياسي وتضيف سطراً جديداً."
      ],
      [
        '    puts("checks complete");',
        "Statements run in order. Neither message sets the exit status of main.",
        "تعمل التعليمات بالترتيب ولا تحدّد أيّ من الرسالتين حالة خروج main."
      ]
    ],
    output: "sample ready\nchecks complete",
    task: [
      "Print a third line. After running, inspect the shell status with echo $? before any other command.",
      "اطبع سطراً ثالثاً. بعد التنفيذ افحص حالة الخروج بالأمر ‎echo $? قبل أي أمر آخر."
    ]
  },
  "c-syntax": {
    name: [
      "Trace a nested block",
      "تتبّع كتلة متداخلة"
    ],
    body: [
      [
        "    int n = 3;",
        "The declaration introduces a name that stays visible across the block.",
        "يعرّف التصريح اسماً يبقى مرئياً عبر الكتلة."
      ],
      [
        "    {",
        "Open a smaller scope inside main.",
        "افتح نطاقاً أصغر داخل main."
      ],
      [
        "        int extra = 2;",
        "Only this inner block can use extra by name.",
        "يمكن لهذه الكتلة الداخلية وحدها استخدام الاسم extra."
      ],
      [
        "        n += extra;",
        "Update the outer object before the temporary ends.",
        "عدّل الكائن الخارجي قبل انتهاء عمر المؤقت."
      ],
      [
        "    }",
        "The temporary ends. The outer object retains its new value.",
        "ينتهي عمر المؤقّت ويحتفظ الكائن الخارجي بقيمته الجديدة."
      ],
      [
        '    printf("%d\\n", n);',
        "The format expects an int.",
        "ينتظر محدّد التنسيق عدداً من نوع int."
      ]
    ],
    output: "5",
    task: [
      "Add a second block that declares its own extra and doubles n.",
      "أضف كتلة ثانية تعرّف extra خاصاً بها وتضاعف n."
    ]
  },
  "c-width": {
    name: [
      "Measure the range of a byte",
      "قياس مجال البايت"
    ],
    before: [
      [
        "#include <limits.h>",
        "Use implementation limits instead of assuming an eight-bit char everywhere.",
        "استخدم حدود التنفيذ عوض افتراض ثمانية بتّات للمحرف في كل بيئة."
      ]
    ],
    body: [
      [
        "    unsigned char n = UCHAR_MAX;",
        "Start at the largest representable unsigned character.",
        "ابدأ بأكبر قيمة لمحرف بلا إشارة."
      ],
      [
        '    printf("%d %u\\n", CHAR_BIT, (unsigned)n);',
        "Display bits per byte and the maximum. This Linux target has eight bits per byte.",
        "اعرض عدد البتّات وأكبر قيمة. يستخدم هدف لينكس هنا ثمانية بتّات للبايت."
      ],
      [
        "    n = (unsigned char)(n + 1);",
        "Here addition takes place in int before conversion back to the smaller unsigned type.",
        "يحدث الجمع هنا في int قبل التحويل مجدّداً إلى النوع الأصغر بلا إشارة."
      ],
      [
        '    printf("%u\\n", (unsigned)n);',
        "The converted result is zero on this target.",
        "نتيجة التحويل صفر على هذا الهدف."
      ]
    ],
    output: "8 255\n0",
    task: [
      "Store the promoted sum separately and print both values. Identify the conversion point.",
      "احفظ المجموع الموسّع منفصلاً واطبع القيمتين وحدّد موضع التحويل."
    ],
    related: "#inside/daybreak"
  },
  "c-input": {
    name: [
      "Detect leftover input",
      "كشف بقايا المدخل"
    ],
    body: [
      [
        '    const char text[] = "17x";',
        "A fixed local string makes the test repeatable.",
        "تتيح سلسلة محلية ثابتة إعادة الاختبار."
      ],
      [
        "    unsigned n = 0;",
        "Use unsigned storage for the %u conversion.",
        "خصّص عدداً بلا إشارة للتحويل ‎%u."
      ],
      [
        "    char tail;",
        "Reserve one character to detect a suffix.",
        "احجز محرفاً لاكتشاف اللاحقة."
      ],
      [
        '    int fields = sscanf(text, "%u%c", &n, &tail);',
        "Pass addresses for both destinations. The return value counts assignments. Only small known numbers are used here.",
        "مرّر عنوانَي الوجهتين. تعدّ القيمة المعادة الإسنادات. نستخدم هنا أعداداً صغيرة معلومة فقط."
      ],
      [
        '    puts(fields == 1 ? "number" : "reject");',
        "A suffix produces a second assignment and fails this strict check.",
        "تسبّب اللاحقة إسناداً ثانياً فيفشل الفحص الصارم."
      ]
    ],
    output: "reject",
    task: [
      "Compare 17, 17 followed by a space, and an empty string. Explain how %c treats whitespace.",
      "قارن 17 ثم 17 مع فراغ ثم سلسلة فارغة. فسّر معاملة ‎%c للفراغ."
    ],
    fault: {
      replace: "fields == 1",
      with: "fields > 0",
      observed: "number",
      reason: [
        "A positive count allows the unwanted second field. Check the exact assignment count for this fixed example.",
        "يقبل العدد الموجب الحقل الثاني غير المطلوب. افحص عدد الإسنادات بدقّة لهذا المثال الثابت."
      ]
    }
  },
  "c-branch": {
    name: [
      "Accept the last valid booking",
      "قبول آخر حجز صالح"
    ],
    body: [
      [
        "    unsigned used = 5, need = 7;",
        "Usage and request are byte counts.",
        "الاستخدام والطلب عددان بالبايت."
      ],
      [
        "    if (used <= 12 && need <= 12 - used)",
        "Check usage first to avoid unsigned subtraction below zero. Allow equality in the second test.",
        "افحص الاستخدام أولاً لتجنّب طرح دون الصفر في نوع بلا إشارة واسمح بالتساوي في الاختبار الثاني."
      ],
      [
        '        puts("KEEP");',
        "A request may use the final byte.",
        "قد يستهلك الطلب آخر بايت."
      ],
      [
        "    else",
        "Associate the alternative with the preceding if.",
        "اربط البديل بالشرط السابق."
      ],
      [
        '        puts("DROP");',
        "Report a failed decision without moving data.",
        "أعلن الرفض دون نقل بيانات."
      ]
    ],
    output: "KEEP",
    task: [
      "Test an invalid usage of thirteen with a zero request. Which part of the expression runs?",
      "اختبر استخدام ثلاثة عشر مع طلب صفر. أيّ جزء من التعبير يُقيّم؟"
    ],
    fault: {
      replace: "need <=",
      with: "need <",
      observed: "DROP",
      reason: [
        "The strict test rejects equality. The contract allows using all the available space.",
        "يرفض الشرط الصارم التساوي بينما يسمح العقد باستهلاك كل المساحة."
      ]
    },
    related: "#inside/margin"
  },
  "c-switch": {
    name: [
      "Dispatch a record tag",
      "اختيار مسار حسب وسم السجل"
    ],
    body: [
      [
        "    int tag = 2;",
        "A small integer identifies the record kind.",
        "يحدّد عدد صغير نوع السجل."
      ],
      [
        "    switch (tag) {",
        "Evaluate the selector once and jump to a matching case.",
        "قيّم المحدّد مرّة واحدة وانتقل إلى الحالة المطابقة."
      ],
      [
        '    case 1: puts("header"); break;',
        "break leaves the switch after the header.",
        "تُنهي break الاختيار بعد الترويسة."
      ],
      [
        '    case 2: puts("sample"); break;',
        "This label matches the current tag.",
        "يطابق هذا الوسم القيمة الحالية."
      ],
      [
        '    default: puts("unknown");',
        "Explicitly report unrecognized tags.",
        "أعلن الوسوم غير المعروفة صراحةً."
      ],
      [
        "    }",
        "Execution continues after the switch.",
        "يستأنف التنفيذ بعد كتلة الاختيار."
      ]
    ],
    output: "sample",
    task: [
      "Make tags 2 and 3 share the same action with adjacent case labels.",
      "اجعل الوسمين 2 و3 يشتركان في الإجراء نفسه بحالتين متجاورتين."
    ]
  },
  "c-while": {
    name: [
      "Consume whole blocks",
      "استهلاك الكتل الكاملة"
    ],
    body: [
      [
        "    unsigned left = 13;",
        "Start with a byte count, not a row count.",
        "ابدأ بعدد البايتات."
      ],
      [
        "    while (left >= 4) {",
        "Equality still supplies a complete four-byte block.",
        "يكفي التساوي لكتلة كاملة من أربعة بايتات."
      ],
      [
        "        left -= 4;",
        "The condition guarantees subtraction is valid and makes progress.",
        "يضمن الشرط سلامة الطرح والتقدّم."
      ],
      [
        "    }",
        "Recheck the remaining bytes before each iteration.",
        "أعد فحص البايتات المتبقية قبل كل دورة."
      ],
      [
        '    printf("%u\\n", left);',
        "Print the incomplete tail.",
        "اطبع طول الجزء غير المكتمل."
      ]
    ],
    output: "1",
    task: [
      "Calculate the block count too. Recover the original length from the two results.",
      "احسب عدد الكتل أيضاً واستعد الطول الأصلي من النتيجتين."
    ]
  },
  "c-repeat": {
    name: [
      "Compare a pair of totals",
      "مقارنة مجموعين"
    ],
    body: [
      [
        "    unsigned sum = 0;",
        "Initialize the accumulator before entering the loop.",
        "هيّئ المجمّع قبل دخول الحلقة."
      ],
      [
        "    for (unsigned i = 1; i <= 4; ++i)",
        "Initialize once, test before each pass and increment afterwards.",
        "هيّئ مرّة وافحص قبل كل دورة وزِد بعدها."
      ],
      [
        "        sum += i * i;",
        "Accumulate squares rather than the indices themselves.",
        "اجمع مربّعات الفهارس."
      ],
      [
        '    printf("%u %u\\n", sum, 1u + 4u + 9u + 16u);',
        "Use a hand-expanded expression as an independent check.",
        "استخدم تعبيراً مفصّلاً يدوياً للتحقّق المستقل."
      ]
    ],
    output: "30 30",
    task: [
      "Extend to five terms and predict the additional contribution.",
      "وسّع الجمع إلى خمسة حدود وتوقّع الزيادة."
    ],
    fault: {
      replace: "i <= 4",
      with: "i < 4",
      observed: "14 30",
      reason: [
        "The missing last iteration drops sixteen. Restore the inclusive endpoint.",
        "تحذف الدورة الأخيرة المفقودة ستة عشر. أعد تضمين الحد الأخير."
      ]
    }
  },
  "c-break": {
    name: [
      "Stop at the first marker",
      "التوقّف عند أول علامة"
    ],
    body: [
      [
        "    int rows[] = {2, 0, 4, -1, 9};",
        "Zero is missing. Minus one ends this synthetic batch.",
        "يعني الصفر غياب القراءة وتنهي القيمة السالبة واحد هذه الدفعة الاصطناعية."
      ],
      [
        "    int sum = 0;",
        "Initialize the sum independently of the markers.",
        "هيّئ المجموع بمعزل عن العلامات."
      ],
      [
        "    for (size_t i = 0; i < 5; ++i) {",
        "The physical length bounds the search.",
        "يحدّ الطول الفعلي من البحث."
      ],
      [
        "        if (rows[i] < 0) break;",
        "End the entire loop at a negative value.",
        "أنهِ الحلقة كلّها عند قيمة سالبة."
      ],
      [
        "        if (!rows[i]) continue;",
        "Skip only this iteration for zero.",
        "تجاوز هذه الدورة وحدها عند صفر."
      ],
      [
        "        sum += rows[i];",
        "Add each retained value once.",
        "أضف كل قيمة مقبولة مرّة."
      ],
      [
        "    }",
        "Leave the sum available outside the loop.",
        "أبقِ المجموع متاحاً خارج الحلقة."
      ],
      [
        '    printf("%d\\n", sum);',
        "Nine comes after the marker and has no effect.",
        "تقع التسعة بعد العلامة فلا تؤثّر."
      ]
    ],
    output: "6",
    task: [
      "Report the retained count and handle an immediate stop without division.",
      "أعلن عدد القيم المتبقية وعالج التوقّف الفوري دون قسمة."
    ],
    related: "#inside/tide"
  },
  "c-calls": {
    name: [
      "Return a validated result",
      "إرجاع نتيجة متحقّق منها"
    ],
    before: [
      [
        "static int ratio(unsigned n, unsigned d, unsigned *out) {",
        "Use a status return and a separate output pointer. The caller supplies valid storage.",
        "أعد الحالة واستخدم مؤشّر إخراج منفصلاً. يوفّر المستدعي مساحة صالحة."
      ],
      [
        "    if (!d) return 0;",
        "Reject zero before division without writing the destination.",
        "ارفض الصفر قبل القسمة دون تعديل الوجهة."
      ],
      [
        "    *out = n / d;",
        "Write the integer quotient through the pointer.",
        "اكتب خارج القسمة الصحيح عبر المؤشّر."
      ],
      [
        "    return 1;",
        "One means the output was written.",
        "الواحد يعني كتابة النتيجة."
      ],
      [
        "}",
        "End the helper definition.",
        "أنهِ تعريف الدالة المساعدة."
      ]
    ],
    body: [
      [
        "    unsigned value = 99;",
        "Choose a recognizable initial value.",
        "اختر قيمة مبدئية مميّزة."
      ],
      [
        "    int ok = ratio(9, 0, &value);",
        "Pass the address of the caller’s object.",
        "مرّر عنوان كائن المستدعي."
      ],
      [
        '    printf("%d %u\\n", ok, value);',
        "A failed call preserves the original value.",
        "يحفظ الاستدعاء الفاشل القيمة الأصلية."
      ]
    ],
    output: "0 99",
    task: [
      "Try a successful call returning a zero quotient. Distinguish it from failure.",
      "جرّب استدعاءً ناجحاً خارج قسمته صفر وميّزه من الفشل."
    ],
    project: [
      "Build a filtered average routine returning success separately from its result. Test no samples, all missing, one retained and a fractional average. Keep the output object unchanged on failure.",
      "اكتب دالة متوسط بعد التصفية تفصل النجاح عن النتيجة. اختبر غياب العيّنات وفقدها جميعاً وقيمة واحدة ومتوسطاً كسرياً. لا تغيّر كائن الإخراج عند الفشل."
    ],
    related: "#inside/tide"
  },
  "c-union": {
    name: [
      "Read only the selected member",
      "قراءة العضو المختار فقط"
    ],
    body: [
      [
        "    enum Kind { COUNT, MARK };",
        "Give the two alternatives explicit names.",
        "سمِّ البديلين بوضوح."
      ],
      [
        "    union Data { int count; char mark; };",
        "Members share storage. The union itself has no current-kind field.",
        "يشترك العضوان في التخزين ولا يحمل الاتحاد نفسه حقل النوع الحالي."
      ],
      [
        "    union Data d = {.mark = 'R'};",
        "Select and initialize the character member.",
        "اختر عضو المحرف وهيّئه."
      ],
      [
        "    enum Kind kind = MARK;",
        "Keep a matching discriminator beside the union.",
        "احتفظ بمميّز مطابق بجانب الاتحاد."
      ],
      [
        '    if (kind == MARK) printf("%c\\n", d.mark);',
        "Read the member recorded by the tag.",
        "اقرأ العضو المحدّد بالوسم."
      ]
    ],
    output: "R",
    task: [
      "Group tag and union in one structure and print a count example as well.",
      "اجمع الوسم والاتحاد في هيكل واحد واطبع مثال عدد أيضاً."
    ]
  },
  "c-frames": {
    name: [
      "Separate automatic and static storage",
      "فصل التخزين التلقائي والساكن"
    ],
    before: [
      [
        "static void visit(void) {",
        "The function takes no arguments and returns no value.",
        "لا تستقبل الدالة وسائط ولا تعيد قيمة."
      ],
      [
        "    static int calls;",
        "Zero-initialized static storage survives returns.",
        "يستمر التخزين الساكن المهيّأ بصفر بعد العودة."
      ],
      [
        "    int local = 0;",
        "Create a new automatic object on each entry.",
        "أنشئ كائناً تلقائياً جديداً عند كل دخول."
      ],
      [
        '    printf("%d %d\\n", ++calls, ++local);',
        "Increment two distinct objects before printing.",
        "زِد كائنين مختلفين قبل الطباعة."
      ],
      [
        "}",
        "The local object ends on return.",
        "ينتهي عمر الكائن المحلي عند العودة."
      ]
    ],
    body: [
      [
        "    visit();",
        "First entry increments both from zero.",
        "يزيد الدخول الأول القيمتين من صفر."
      ],
      [
        "    visit();",
        "Only the static counter remembers the first visit.",
        "يتذكّر العدّاد الساكن وحده الزيارة الأولى."
      ]
    ],
    output: "1 1\n2 1",
    task: [
      "Predict a third call. Explain lifetime independently of where a compiler stores the values.",
      "توقّع الاستدعاء الثالث واشرح العمر بمعزل عن مكان تخزين المترجم للقيم."
    ],
    related: "#stack"
  },
  "c-heap": {
    name: [
      "Release one owned array",
      "تحرير مصفوفة ذات مالك واحد"
    ],
    before: [
      [
        "#include <stdlib.h>",
        "Declare calloc and free.",
        "استدعِ تصريحي calloc وfree."
      ]
    ],
    body: [
      [
        "    int *p = calloc(3, sizeof *p);",
        "Reserve three zero-initialized integers. sizeof obtains the element size without reading it.",
        "احجز ثلاثة أعداد مهيّأة بأصفار. تحصل sizeof على حجم العنصر دون قراءته."
      ],
      [
        "    if (!p) return 1;",
        "The expected output assumes successful allocation.",
        "يفترض الناتج المتوقّع نجاح الحجز."
      ],
      [
        "    p[1] = 7;",
        "Only the middle element changes.",
        "يتغيّر العنصر الأوسط وحده."
      ],
      [
        '    printf("%d %d %d\\n", p[0], p[1], p[2]);',
        "Read the array during its lifetime.",
        "اقرأ المصفوفة أثناء حياتها."
      ],
      [
        "    free(p);",
        "Release the allocation exactly once.",
        "حرّر الحجز مرّة واحدة."
      ],
      [
        "    p = NULL;",
        "Clear this owner. Other aliases would require separate handling.",
        "صفّر مؤشّر المالك هذا. تحتاج أي أسماء بديلة إلى معالجة منفصلة."
      ]
    ],
    output: "0 7 0",
    task: [
      "Write a helper that reads the array but never frees it. Document which function owns cleanup.",
      "اكتب دالة تقرأ المصفوفة دون تحريرها وبيّن الدالة المسؤولة عن التنظيف."
    ],
    related: "#heap"
  },
  "c-files": {
    name: [
      "Round-trip a temporary stream",
      "الكتابة والقراءة عبر مجرى مؤقّت"
    ],
    body: [
      [
        "    FILE *f = tmpfile();",
        "Open a temporary binary update stream. This example assumes local temporary storage.",
        "افتح مجرى مؤقتاً للتحديث الثنائي. يفترض المثال توفّر تخزين محلي مؤقت."
      ],
      [
        "    if (!f) return 1;",
        "Check creation before any I/O.",
        "تحقّق من الإنشاء قبل الإدخال والإخراج."
      ],
      [
        '    int ok = fputs("RX", f) >= 0;',
        "Record the write result.",
        "سجّل نتيجة الكتابة."
      ],
      [
        "    if (ok && fseek(f, 0, SEEK_SET) == 0) {",
        "A successful positioning operation prepares the stream for reading.",
        "تُهيّئ إعادة التموضع الناجحة المجرى للقراءة."
      ],
      [
        "        int first = fgetc(f);",
        "An int can represent both a byte and EOF.",
        "يمكن للعدد الصحيح تمثيل البايت وEOF."
      ],
      [
        '        if (first != EOF) printf("%c\\n", first);',
        "Only display a real byte.",
        "اعرض بايتاً فعلياً فقط."
      ],
      [
        "    }",
        "Leave the stream in scope for cleanup.",
        "أبقِ المجرى متاحاً للتنظيف."
      ],
      [
        "    fclose(f);",
        "Close the temporary file on both paths.",
        "أغلق الملف المؤقت في المسارين."
      ]
    ],
    output: "R",
    task: [
      "Read both characters, then distinguish end of file from a stream error. Report a failed close.",
      "اقرأ المحرفين ثم ميّز نهاية الملف من خطأ المجرى وأعلن فشل الإغلاق."
    ]
  },
  "c-link": {
    name: [
      "Match a declaration to a definition",
      "مطابقة التصريح بالتعريف"
    ],
    before: [
      [
        "static unsigned twice(unsigned);",
        "A prototype states the return type and one parameter. static restricts linkage to this translation unit.",
        "يحدّد التصريح نوع الإرجاع ومعاملاً واحداً. تحصر static الربط في وحدة الترجمة هذه."
      ],
      [
        "static unsigned twice(unsigned x) {",
        "The definition adds a parameter name and body.",
        "يضيف التعريف اسم المعامل وجسم الدالة."
      ],
      [
        "    return x + x;",
        "The small test value doubles exactly.",
        "تتضاعف قيمة الاختبار الصغيرة بدقّة."
      ],
      [
        "}",
        "End the definition before main.",
        "أغلق التعريف قبل main."
      ]
    ],
    body: [
      [
        '    printf("%u\\n", twice(6));',
        "Call a function whose type the compiler already knows.",
        "استدعِ دالة يعرف المترجم نوعها مسبقاً."
      ]
    ],
    output: "12",
    task: [
      "Compile to an object and locate twice with nm at the default optimization level. Explain the local symbol.",
      "ترجم إلى ملف كائن وحدّد twice باستخدام nm بمستوى التحسين الافتراضي وفسّر الرمز المحلي."
    ],
    related: "#inside/binding-review"
  },
  "c-review": {
    name: [
      "Decode an explicit two-byte count",
      "فكّ عدد من بايتين صراحةً"
    ],
    body: [
      [
        "    unsigned char record[] = {2, 0, 8, 9};",
        "The first two bytes hold a little-endian count.",
        "يحمل البايتان الأولان عدداً بترتيب النهاية الصغرى."
      ],
      [
        "    unsigned n = record[0] | ((unsigned)record[1] << 8);",
        "Move the high byte eight places before combining the disjoint fields.",
        "أزح البايت الأعلى ثمانية مواضع قبل دمج الحقلين المنفصلين."
      ],
      [
        "    size_t available = sizeof record - 2;",
        "Remove the header from the fixed array size.",
        "اطرح الترويسة من حجم المصفوفة الثابت."
      ],
      [
        '    puts(n == available ? "exact" : "mismatch");',
        "Require an exact match for this single-record contract.",
        "اشترط التطابق التام لهذا السجل المنفرد."
      ]
    ],
    output: "exact",
    task: [
      "Change the high byte to one. Predict the count before running.",
      "غيّر البايت الأعلى إلى واحد وتوقّع العدد قبل التنفيذ."
    ],
    project: [
      "Write a length-aware function taking a pointer and size. Reject short headers before decoding. Check lengths zero through five against an independent expected table and preserve the input bytes.",
      "اكتب دالة تستقبل مؤشّراً وحجماً. ارفض الترويسات القصيرة قبل فكّها. اختبر الأطوال من صفر إلى خمسة مقابل جدول متوقّع مستقل وحافظ على بايتات المدخل."
    ],
    related: "#inside/format"
  }
};
