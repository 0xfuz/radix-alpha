import { extensions } from "./practice-extensions.js";
export const programs = new Map();
function add(id, e) {
  const course = id.startsWith("learn-") ? "assembly" : id.startsWith("c-") ? "c" : "python";
  const ext = {
    python: ".py",
    c: ".c",
    assembly: ".s"
  }[course];
  const body = course === "c" ? [
    [
      "#include <stdio.h>",
      "The header declares the output functions used below.",
      "تصرّح الترويسة بدوال الإخراج المستخدمة أدناه."
    ],
    ...e.before ?? [],
    [
      "int main(void) {",
      "Start the program without command-line parameters. The result is an integer status.",
      "ابدأ البرنامج دون معاملات سطر الأوامر. تُعيد الدالة عدداً صحيحاً يبيّن حالة الخروج."
    ],
    ...e.body,
    [
      "    return 0;",
      "Signal successful completion to the caller.",
      "أبلغ المستدعي باكتمال التنفيذ بنجاح."
    ],
    [
      "}",
      "Close the body of main. Its automatic variables end here.",
      "أغلق جسم الدالة الرئيسية. ينتهي هنا عمر متغيّراتها التلقائية."
    ]
  ] : course === "assembly" ? [
    [
      ".intel_syntax noprefix",
      "Use Intel operand order with bare register names.",
      "اكتب المعاملات بترتيب إنتل وأسماء السجلات بلا بادئة."
    ],
    [
      ".section .rodata",
      "Keep the display template in read-only data.",
      "ضع قالب العرض ضمن البيانات المخصّصة للقراءة."
    ],
    [
      'fmt: .asciz "%u\\n"',
      "Name a zero-terminated format string for an unsigned integer and newline.",
      "سمِّ سلسلة تنسيق منتهية بصفر لطباعة عدد بلا إشارة ثم سطر جديد."
    ],
    [
      ".text",
      "Switch to the section containing instructions.",
      "انتقل إلى قسم التعليمات."
    ],
    [
      ".globl main",
      "Expose main to the C startup code linked by GCC.",
      "أظهر رمز main لشيفرة بدء التشغيل التي يربطها GCC."
    ],
    [
      "main:",
      "Mark the entry to our function. RSP here is eight bytes short of 16-byte alignment.",
      "حدّد مدخل الدالة. تفصل ثمانية بايتات عنوان المكدّس هنا عن محاذاة 16 بايتاً."
    ],
    [
      "    sub rsp, 8",
      "Align the stack before calling printf under System V AMD64.",
      "حاذِ المكدّس قبل استدعاء printf وفق اتفاقية System V AMD64."
    ],
    ...e.body,
    [
      "    mov esi, eax",
      "Pass the computed low 32 bits as the second argument.",
      "مرّر البتّات الدنيا البالغ عددها 32 من النتيجة وسيطاً ثانياً."
    ],
    [
      "    lea rdi, [rip+fmt]",
      "Form the address of the format string for the first argument.",
      "احسب عنوان سلسلة التنسيق لتمريره وسيطاً أول."
    ],
    [
      "    xor eax, eax",
      "Set AL to zero because the variadic call uses no vector registers.",
      "صفّر AL لأن استدعاء الدالة متغيّرة الوسائط لا يستخدم سجلات متجهات."
    ],
    [
      "    call printf",
      "Save a return address and print the argument. EAX now receives the print result.",
      "احفظ عنوان العودة واطبع الوسيط. يستقبل EAX الآن نتيجة الطباعة."
    ],
    [
      "    xor eax, eax",
      "Return success from main independently of the character count.",
      "اجعل حالة الخروج صفراً بصرف النظر عن عدد المحارف."
    ],
    [
      "    add rsp, 8",
      "Undo the alignment adjustment to expose the saved return address.",
      "ألغِ تعديل المحاذاة ليعود عنوان الرجوع المحفوظ إلى القمّة."
    ],
    [
      "    ret",
      "Resume the startup code at that address.",
      "استأنف شيفرة بدء التشغيل عند ذلك العنوان."
    ],
    [
      '.section .note.GNU-stack,"",@progbits',
      "Tell the linker this object needs no executable stack.",
      "أبلغ الرابط أن هذا الكائن لا يحتاج إلى مكدّس قابل للتنفيذ."
    ]
  ] : e.body;
  programs.set(id, {
    ...e,
    course,
    body,
    file: "field-" + id + ext
  });
}
add("strings", {
  name: [
    "Normalize a station label",
    "توحيد اسم محطّة"
  ],
  body: [
    [
      'raw = "  east-07\\n"',
      "The escape at the end represents one newline character.",
      "يمثّل تسلسل الهروب الأخير محرف سطر جديد واحداً."
    ],
    [
      "name = raw.strip().upper()",
      "Remove surrounding whitespace, then uppercase the remaining letters. The original string stays intact.",
      "احذف الفراغات الطرفية ثم حوّل الأحرف المتبقية إلى كبيرة. تبقى السلسلة الأصلية سليمة."
    ],
    [
      "print(name, len(name))",
      "Count the hyphen and both digits too.",
      "احسب الشرطة والرقمين أيضاً ضمن الطول."
    ]
  ],
  output: "EAST-07 7",
  task: [
    "Normalize a second label with an internal space. Decide whether it belongs in the name.",
    "وحّد اسماً ثانياً يتضمّن فراغاً داخلياً. قرّر هل يحسب الفراغ جزءاً من الاسم."
  ]
});
add("decisions", {
  name: [
    "Set a strict threshold",
    "ضبط عتبة صارمة"
  ],
  body: [
    [
      "reading = 200",
      "Start exactly at the last normal value.",
      "ابدأ عند آخر قيمة عادية تماماً."
    ],
    [
      "if reading > 200:",
      "A strict comparison excludes equality. The colon opens a suite.",
      "تستبعد المقارنة الصارمة التساوي. تبدأ النقطتان كتلة التعليمات."
    ],
    [
      '    print("HIGH")',
      "Indent this action so it runs only for a higher value.",
      "أزح التعليمة لتعمل فقط عند قيمة أعلى."
    ],
    [
      "else:",
      "Handle all remaining readings, including equality.",
      "عالج بقية القراءات ومنها حالة التساوي."
    ],
    [
      '    print("NORMAL")',
      "Equality selects this branch.",
      "يختار التساوي هذا الفرع."
    ]
  ],
  output: "NORMAL",
  task: [
    "Try 199 and 201. Which of the three readings distinguishes > from >=?",
    "جرّب 199 و201. أيّ القراءات الثلاث تميّز المقارنة الصارمة من المقارنة التي تشمل التساوي؟"
  ],
  related: "#inside/daybreak",
  fault: {
    replace: "reading > 200",
    with: "reading >= 200",
    observed: "HIGH",
    reason: [
      "The extra equals sign admits 200. A test with 201 alone misses the fault.",
      "تسمح علامة التساوي المضافة بقبول 200. لا يكشف اختبار 201 وحده الخطأ."
    ]
  }
});
add("loops", {
  name: [
    "Count adjacent changes",
    "عدّ التغيّرات المتجاورة"
  ],
  body: [
    [
      "levels = [4, 4, 7, 3, 3]",
      "A repeated sample is a measurement too.",
      "العينة المكررة قياس أيضاً."
    ],
    [
      "changes = 0",
      "No pairs have been compared yet.",
      "لم نقارن أي زوج بعد."
    ],
    [
      "for i in range(1, len(levels)):",
      "Start at one so i − 1 is always a valid predecessor. The upper bound is excluded.",
      "ابدأ من واحد كي يشير الفهرس السابق إلى عنصر صالح دائماً. الحدّ الأعلى مستبعد."
    ],
    [
      "    if levels[i] != levels[i-1]:",
      "Compare neighbors in their original order.",
      "قارن المتجاورين بترتيبهما الأصلي."
    ],
    [
      "        changes += 1",
      "Accumulate one only at a transition.",
      "زِد العدّاد واحداً عند التغيّر وحده."
    ],
    [
      "print(changes)",
      "Leaving the loop yields one total.",
      "الخروج من الحلقة يعطي مجموعاً واحداً."
    ]
  ],
  output: "2",
  task: [
    "Predict results for an empty series, one value, and [1, 2, 1]. Explain why counting unique values answers a different question.",
    "توقّع النتيجة لسلسلة فارغة ثم لقيمة واحدة ثم للسلسلة ‎[1, 2, 1]. فسّر الفرق بين عدّ القيم المميّزة وعدّ التغيّرات."
  ]
});
add("sets", {
  name: [
    "Recognize a repeated state",
    "تمييز حالة متكرّرة"
  ],
  body: [
    [
      "seen = set()",
      "An empty set supports membership checks.",
      "تتيح المجموعة الفارغة فحص الانتماء."
    ],
    [
      "for pair in [(1, 0), (1, 1), (1, 0)]:",
      "Each tuple holds the row and incoming bank together.",
      "يجمع كل زوج الصف والبنك عند الدخول."
    ],
    [
      "    if pair in seen:",
      "Test before insertion so the first visit stays distinct.",
      "افحص قبل الإضافة لتمييز الزيارة الأولى."
    ],
    [
      "        print(pair)",
      "This exact pair has already occurred.",
      "سبق ظهور هذا الزوج بعينه."
    ],
    [
      "        break",
      "Stop on the first repeat.",
      "توقّف عند أول تكرار."
    ],
    [
      "    seen.add(pair)",
      "Record the complete state for the next visit.",
      "سجّل الحالة الكاملة للزيارة التالية."
    ]
  ],
  output: "(1, 0)",
  task: [
    "Move the repeat to the fourth position. Print its index and compare with a version that tracks only rows.",
    "انقل التكرار إلى الموضع الرابع. اطبع فهرسه وقارنه بنسخة تتتبّع الصف وحده."
  ],
  related: "#inside/beacon"
});
add("dictionaries", {
  name: [
    "Keep the latest confirmed value",
    "الاحتفاظ بآخر قيمة معتمدة"
  ],
  body: [
    [
      "last = {}",
      "Each key will identify one channel.",
      "سيمثّل كل مفتاح قناة واحدة."
    ],
    [
      'for ch, n, ok in [("A", 9, True), ("A", 2, False)]:',
      "Unpack each row into a channel, a value and a decision.",
      "فكّ كل صف إلى قناة وقيمة وقرار."
    ],
    [
      "    if ok:",
      "Provisional rows leave the dictionary unchanged.",
      "تترك الصفوف المؤقتة القاموس دون تغيير."
    ],
    [
      "        last[ch] = n",
      "A confirmed reading replaces the previous one for this key.",
      "تحلّ القراءة المعتمدة محلّ سابقتها لهذا المفتاح."
    ],
    [
      'print(last.get("A"), last.get("B"))',
      "An unknown channel gives None, distinct from zero.",
      "تعطي القناة المجهولة None وهي مختلفة عن الصفر."
    ]
  ],
  output: "9 None",
  task: [
    "Add a confirmed zero for B. Then add a provisional 8 and check that the zero survives.",
    "أضف صفراً معتمداً للقناة B ثم 8 مؤقتة وتأكّد من بقاء الصفر."
  ],
  related: "#inside/format"
});
add("bytes", {
  name: [
    "Read an unsigned word",
    "قراءة كلمة بلا إشارة"
  ],
  body: [
    [
      'raw = bytes.fromhex("2c 01")',
      "Each hexadecimal pair gives one byte in file order.",
      "يعطي كل زوج ست عشري بايتاً واحداً بترتيب الملف."
    ],
    [
      'value = int.from_bytes(raw, "little")',
      "The second byte contributes 1 × 256. The first contributes 44.",
      "يسهم البايت الثاني بمقدار 1 × 256 والأول بمقدار 44."
    ],
    [
      "print(value, value & 255)",
      "The mask selects only the eight low bits.",
      "ينتقي القناع البتّات الثمانية الدنيا وحدها."
    ]
  ],
  output: "300 44",
  fault: {
    replace: '"little"',
    with: '"big"',
    observed: "11265 1",
    reason: [
      "Reversing the weights makes 44 the multiplier of 256. Check the format before choosing an order.",
      "يؤدّي عكس الأوزان إلى ضرب 44 في 256. افحص صيغة الملف قبل اختيار الترتيب."
    ]
  },
  task: [
    "Choose two different words that both end in 255 after masking. Write their little-endian bytes.",
    "اختر كلمتين مختلفتين تعطيان 255 بعد تطبيق القناع. اكتب بايتاتهما بترتيب النهاية الصغرى."
  ],
  related: "#inside/daybreak?view=model"
});
add("exceptions", {
  name: [
    "Distinguish a bad token from zero",
    "تمييز الرمز غير الصالح من الصفر"
  ],
  body: [
    [
      'for token in ["07", "?", "0"]:',
      "Use one valid token on either side of the malformed one.",
      "ضع رمزاً صالحاً قبل الرمز المعيب وآخر بعده."
    ],
    [
      "    try:",
      "Limit the protected operation to conversion.",
      "احصر العملية المحمية في التحويل."
    ],
    [
      "        number = int(token, 10)",
      "Parse decimal digits even if the token starts with zero.",
      "حلّل الأرقام بالعشري ولو بدأ الرمز بصفر."
    ],
    [
      "    except ValueError:",
      "Handle the specific failure raised for the question mark.",
      "عالج الاستثناء المحدّد الذي تسبّبه علامة الاستفهام."
    ],
    [
      '        print("invalid")',
      "Report the failed row explicitly.",
      "أعلن تعذّر قراءة الصف بوضوح."
    ],
    [
      "    else:",
      "Run this suite only after conversion succeeds.",
      "نفّذ هذه الكتلة بعد نجاح التحويل وحده."
    ],
    [
      "        print(number)",
      "Never reuse the previous successful value on failure.",
      "لا تُعد استخدام آخر قيمة ناجحة عند الإخفاق."
    ]
  ],
  output: "7\ninvalid\n0",
  task: [
    "Count invalid tokens separately. Test an empty string and a negative number. Does valid syntax guarantee a valid sensor reading?",
    "عُدّ الرموز غير الصالحة منفردة. اختبر سلسلة فارغة وعدداً سالباً. هل تضمن سلامة الصياغة صلاحية القراءة؟"
  ]
});
add("controls", {
  name: [
    "Replay a minimal length test",
    "إعادة اختبار طول بسيط"
  ],
  body: [
    [
      "def accepts(frame):",
      "Define a predicate for one toy record.",
      "عرّف دالة تحكم على سجل تعليمي واحد."
    ],
    [
      "    return bool(frame) and frame[0] <= len(frame) - 1",
      "An empty input short-circuits. Subtract the count byte to find available space.",
      "يوقف المدخل الفارغ التقييم مبكراً. اطرح بايت العدّ لمعرفة المساحة المتاحة."
    ],
    [
      "for count in (2, 3, 4):",
      "Hold the payload fixed around its exact boundary.",
      "ثبّت الحمولة واختبر حول حدّها الدقيق."
    ],
    [
      "    print(count, accepts(bytes([count, 8, 9, 7])))",
      "Build a fresh record and report the decision alongside the input.",
      "كوّن سجلاً جديداً واطبع القرار بجانب المدخل."
    ]
  ],
  output: "2 True\n3 True\n4 False",
  task: [
    "Add an empty record and a one-byte record containing zero. Explain why their outcomes differ.",
    "أضف سجلاً فارغاً وآخر من بايت صفري واحد. فسّر اختلاف القرارين."
  ],
  project: [
    "Build a replay report. Generate counts 0 through 6 for three payload bytes. Derive the expected results by hand, list disagreements and identify the first rejection. Repeat with two payload bytes and keep both reports.",
    "أنشئ تقرير إعادة اختبار. ولّد الأعداد من 0 إلى 6 لحمولة من ثلاثة بايتات. استنتج النتائج يدوياً وسجّل الاختلافات وأول رفض. كرّر لحمولة من بايتين واحتفظ بالتقريرين."
  ],
  related: "#core/mutations"
});
add("c-values", {
  name: [
    "Label a sample",
    "تسمية عيّنة"
  ],
  body: [
    [
      "    const unsigned channel = 3;",
      "A const object keeps its value throughout this run.",
      "يحافظ الكائن الثابت على قيمته طوال التنفيذ."
    ],
    [
      "    int change = -7;",
      "A signed difference can describe a drop.",
      "يصف الفرق ذو الإشارة انخفاضاً."
    ],
    [
      '    printf("CH%02u %+d\\n", channel, change);',
      "02 pads an unsigned value to at least two digits. The plus flag requests a sign for the difference.",
      "تضيف 02 أصفاراً حتى خانتين على الأقل للعدد بلا إشارة. تطلب علامة الجمع عرض إشارة الفرق."
    ]
  ],
  output: "CH03 -7",
  task: [
    "Print a rise of five on channel 123. Check whether the field width clips a digit.",
    "اطبع ارتفاعاً بمقدار خمسة للقناة 123. افحص هل يقتطع عرض الحقل رقماً."
  ]
});
add("c-arithmetic", {
  name: [
    "Count complete rows",
    "عدّ الصفوف المكتملة"
  ],
  body: [
    [
      "    unsigned bytes = 17, width = 6;",
      "Track the payload length and the nonzero row width separately.",
      "افصل طول الحمولة عن عرض الصف غير الصفري."
    ],
    [
      "    unsigned rows = bytes / width;",
      "Unsigned division yields the number of whole rows.",
      "تعطي القسمة بلا إشارة عدد الصفوف الكاملة."
    ],
    [
      "    unsigned tail = bytes % width;",
      "Remainder gives the unassigned bytes.",
      "يعطي الباقي عدد البايتات التي لا تكوّن صفاً."
    ],
    [
      '    printf("%u rows + %u bytes\\n", rows, tail);',
      "Read the first number as rows and the second as extra bytes.",
      "اقرأ العدد الأول صفوفاً والثاني بايتات زائدة."
    ]
  ],
  output: "2 rows + 5 bytes",
  task: [
    "Print a warning when the tail is nonzero. Test 0, 17 and 18 bytes.",
    "اطبع تحذيراً عندما لا يكون الباقي صفراً. اختبر 0 و17 و18 بايتاً."
  ]
});
add("c-casting", {
  name: [
    "Keep the decision wide",
    "الحفاظ على عرض القيمة عند اتخاذ القرار"
  ],
  body: [
    [
      "    unsigned reading = 300;",
      "The input needs nine significant bits.",
      "يحتاج المدخل إلى تسعة بتّات مهمّة."
    ],
    [
      "    unsigned checked = reading;",
      "Preserve the original value until the comparison.",
      "احفظ القيمة الأصلية حتى إجراء المقارنة."
    ],
    [
      '    puts(checked > 200 ? "HIGH" : "NORMAL");',
      "The conditional operator selects one string. puts adds a newline.",
      "يختار المعامل الشرطي إحدى السلسلتين وتضيف puts سطراً جديداً."
    ]
  ],
  output: "HIGH",
  fault: {
    replace: "checked = reading",
    with: "checked = (unsigned char)reading",
    observed: "NORMAL",
    reason: [
      "On this target an unsigned char has eight bits. The temporary becomes 44. Assigning it to a wider object cannot recover the lost bit.",
      "يملك المحرف بلا إشارة ثمانية بتّات على هذا الهدف. تصبح القيمة المؤقتة 44 ولا يعيد توسيعها البتّ المفقود."
    ]
  },
  task: [
    "Compare 44 and 300 in both versions. Explain why 44 alone cannot verify the correction.",
    "قارن 44 و300 في النسختين. فسّر لماذا لا تكفي 44 وحدها لإثبات التصحيح."
  ],
  related: "#inside/daybreak"
});
add("c-array", {
  name: [
    "Locate the first peak",
    "تحديد أول قمّة"
  ],
  body: [
    [
      "    int a[] = {2, 9, 9, 1};",
      "The initializer gives the array four elements.",
      "يحدّد المُهيّئ أربعة عناصر للمصفوفة."
    ],
    [
      "    size_t best = 0;",
      "A nonempty array lets the first element stand as the initial maximum.",
      "تسمح المصفوفة غير الفارغة باعتماد أول عنصر قيمة عظمى مبدئية."
    ],
    [
      "    for (size_t i = 1; i < sizeof a / sizeof a[0]; ++i)",
      "Divide array bytes by element bytes here, before any conversion to a pointer.",
      "اقسم حجم المصفوفة على حجم عنصر هنا قبل أي تحوّل إلى مؤشّر."
    ],
    [
      "        if (a[i] > a[best]) best = i;",
      "Only a larger value replaces the candidate. A tie keeps the earlier position.",
      "لا يستبدل المرشّح إلا بقيمة أكبر. يحفظ التعادل الموضع الأسبق."
    ],
    [
      '    printf("%zu %d\\n", best, a[best]);',
      "Use %zu for the size_t index and %d for the signed reading.",
      "استخدم ‎%zu لفهرس من نوع size_t و‎%d للقراءة ذات الإشارة."
    ]
  ],
  output: "1 9",
  task: [
    "Keep the last maximum instead. Repeat on four negative values.",
    "احتفظ بآخر قيمة عظمى بدلاً من الأولى ثم اختبر أربع قيم سالبة."
  ],
  fault: {
    replace: "a[i] > a[best]",
    with: "a[i] >= a[best]",
    observed: "2 9",
    reason: [
      "The value stays correct while the reported index changes. Verify both fields.",
      "تبقى القيمة صحيحة ويتغيّر الفهرس المبلّغ عنه. تحقّق من الحقلين."
    ]
  }
});
add("c-text", {
  name: [
    "Compare capacity and text length",
    "مقارنة السعة وطول النص"
  ],
  body: [
    [
      '    char label[8] = "RX";',
      "The first two bytes are letters. Remaining positions are zero-initialized.",
      "يشغل الحرفان أول بايتين وتُهيّأ الخانات الباقية بأصفار."
    ],
    [
      "    size_t i = 0;",
      "Count characters before the first zero.",
      "عُدّ المحارف قبل أول صفر."
    ],
    [
      "    while (i < sizeof label && label[i] != '\\0')",
      "Check capacity first. Short-circuit evaluation skips the access at the end.",
      "افحص السعة أولاً. يتجاوز التقييم المختصر القراءة عند النهاية."
    ],
    [
      "        ++i;",
      "Advance one byte for this ASCII label.",
      "تقدّم بايتاً واحداً لهذا الاسم المكتوب بترميز ASCII."
    ],
    [
      '    printf("%zu of %zu\\n", i, sizeof label);',
      "Compare the measured length with reserved storage.",
      "قارن الطول المقاس بالمساحة المحجوزة."
    ]
  ],
  output: "2 of 8",
  task: [
    "Place a zero between R and X. Predict the length and sketch all eight bytes.",
    "ضع صفراً بين R وX. توقّع الطول وارسم البايتات الثمانية."
  ]
});
add("c-pointer", {
  name: [
    "Read the same object twice",
    "قراءة الكائن نفسه مرتين"
  ],
  body: [
    [
      "    int values[] = {7, 11, 15};",
      "Reserve three adjacent integers.",
      "احجز ثلاثة أعداد صحيحة متجاورة."
    ],
    [
      "    int *middle = &values[1];",
      "The address operator points at the second element.",
      "يعطي معامل العنوان مؤشّراً إلى العنصر الثاني."
    ],
    [
      "    *middle += 2;",
      "Dereferencing changes the object at that address.",
      "يغيّر فكّ الإشارة الكائن عند ذلك العنوان."
    ],
    [
      '    printf("%d %d\\n", values[1], *middle);',
      "Both expressions read the same integer after the update.",
      "يقرأ التعبيران العدد نفسه بعد التعديل."
    ]
  ],
  output: "13 13",
  task: [
    "Save a copy before the update. Print the copy and the current value. Draw the addresses that must coincide.",
    "احفظ نسخة قبل التعديل. اطبع النسخة والقيمة الحالية وارسم العناوين التي يجب أن تتطابق."
  ],
  related: "#academy/c/c-pointer?view=model"
});
add("c-layout", {
  name: [
    "Measure an internal gap",
    "قياس فجوة داخلية"
  ],
  body: [
    [
      "    struct Row { char tag; unsigned count; };",
      "The compiler can insert padding before count for alignment.",
      "قد يضيف المترجم حشواً قبل العدّاد لضمان المحاذاة."
    ],
    [
      "    size_t offset = __builtin_offsetof(struct Row, count);",
      "This GCC and Clang built-in reports the field offset in bytes.",
      "تعطي هذه الدالة المدمجة في GCC وClang إزاحة الحقل بالبايت."
    ],
    [
      '    printf("%zu %zu\\n", offset - 1, sizeof(struct Row));',
      "Subtract the one-byte tag to isolate the gap. The second result includes any tail padding.",
      "اطرح بايت الوسم لعزل الفجوة. يشمل الناتج الثاني أي حشو طرفي."
    ]
  ],
  output: "3 8",
  task: [
    "Add a second char before count. Explain how the gap changes on Linux x86-64. Avoid treating a native struct as a file format.",
    "أضف محرفاً ثانياً قبل العدّاد وفسّر تغيّر الفجوة على Linux x86-64. تجنّب اعتبار تخطيط الهيكل صيغة ملف."
  ],
  related: "#academy/c/c-layout?view=model"
});
add("c-bounds", {
  name: [
    "Check a slice before reading",
    "فحص الجزء قبل القراءة"
  ],
  body: [
    [
      "    unsigned char data[] = {8, 9, 7};",
      "Declare a known three-byte payload.",
      "عرّف حمولة معلومة من ثلاثة بايتات."
    ],
    [
      "    size_t start = 1, count = 2;",
      "Choose a slice by start and length.",
      "اختر جزءاً بتحديد البداية والطول."
    ],
    [
      "    if (start <= sizeof data && count <= sizeof data - start) {",
      "Check the start before subtracting. Compare with remaining capacity without adding two unchecked sizes.",
      "افحص البداية قبل الطرح وقارن بالسعة المتبقية دون جمع حجمين غير مفحوصين."
    ],
    [
      "        for (size_t i = 0; i < count; ++i)",
      "An empty slice performs no reads.",
      "لا يقرأ الجزء الفارغ أي بايت."
    ],
    [
      '            printf("%u\\n", (unsigned)data[start+i]);',
      "The validated range contains every requested index.",
      "يحتوي النطاق المفحوص كل فهرس مطلوب."
    ],
    [
      '    } else puts("reject");',
      "An invalid request produces one explicit outcome.",
      "يعطي الطلب غير الصالح نتيجة صريحة واحدة."
    ]
  ],
  output: "9\n7",
  task: [
    "Compare an empty slice starting at three with one starting at four. Which is a valid empty range?",
    "قارن جزءاً فارغاً يبدأ عند ثلاثة بآخر يبدأ عند أربعة. أيّهما نطاق فارغ صالح؟"
  ],
  project: [
    "Write a table-driven range checker. Test every start and length from zero to four, count accepted pairs and compare with the ten valid pairs for three bytes. Keep validation separate from displaying bytes.",
    "اكتب فاحص نطاقات يعتمد جدولاً. اختبر كل بداية وطول من صفر إلى أربعة وعُدّ الأزواج المقبولة وقارنها بالأزواج العشرة الصالحة لثلاثة بايتات. افصل التحقّق عن عرض البايتات."
  ],
  related: "#core/mutations"
});
add("learn-asm-alias", {
  name: [
    "Preserve the high byte",
    "الاحتفاظ بالبايت الأعلى"
  ],
  body: [
    [
      "    mov eax, 0x012c",
      "Load decimal 300. AX holds 01 and 2C in high-to-low order.",
      "حمّل العدد العشري 300. يحوي AX البايتين 01 و2C من الأعلى إلى الأدنى."
    ],
    [
      "    mov al, 0x05",
      "Replace only the low byte. The high byte of AX still contributes 256.",
      "استبدل البايت الأدنى وحده. يبقى إسهام البايت الأعلى في AX مساوياً 256."
    ]
  ],
  output: "261",
  task: [
    "Write AH instead. Predict the new decimal value from the two surviving bytes.",
    "اكتب في AH بدلاً من ذلك. احسب القيمة العشرية من البايتين الناتجين."
  ],
  fault: {
    replace: "mov al, 0x05",
    with: "mov ax, 0x05",
    observed: "5",
    reason: [
      "AX overwrites sixteen bits. AL confines the change to eight.",
      "تستبدل الكتابة في AX ستة عشر بتّاً وتحصرها الكتابة في AL في ثمانية."
    ]
  },
  related: "#register"
});
add("learn-asm-mask", {
  name: [
    "Extract a packed channel",
    "استخراج رقم قناة مدمج"
  ],
  body: [
    [
      "    mov eax, 0xb4",
      "Read 10110100 in binary.",
      "اقرأ القيمة الثنائية 10110100."
    ],
    [
      "    shr eax, 4",
      "Move the upper nibble into the low four positions.",
      "انقل النصف الأعلى من البايت إلى المواضع الأربعة الدنيا."
    ],
    [
      "    and eax, 7",
      "Retain bits 0 through 2. The original top bit was a status marker.",
      "احتفظ بالبتّات من 0 إلى 2. كان البتّ الأعلى الأصلي علامة حالة."
    ]
  ],
  output: "3",
  task: [
    "Clear only the original status bit. Does the channel change? Test all eight channel numbers.",
    "امحُ بتّ الحالة الأصلي وحده. هل يتغيّر رقم القناة؟ اختبر أرقام القنوات الثمانية."
  ]
});
add("learn-asm-sum", {
  name: [
    "Capture a byte carry",
    "تسجيل الحمل من بايت"
  ],
  body: [
    [
      "    mov eax, 250",
      "AL holds FA in hexadecimal.",
      "يحوي AL القيمة FA بالست عشري."
    ],
    [
      "    add al, 10",
      "260 leaves four in AL and sets carry past bit seven.",
      "يبقى من 260 العدد أربعة في AL ويُضبط الحمل بعد البت السابع."
    ],
    [
      "    setc dl",
      "Read the carry immediately into DL as zero or one.",
      "اقرأ الحمل فوراً في DL كصفر أو واحد."
    ],
    [
      "    movzx eax, dl",
      "Zero-extend the indicator into the value to print.",
      "مدّد المؤشّر بالأصفار إلى القيمة المراد طباعتها."
    ]
  ],
  output: "1",
  task: [
    "Try 245 and 246 as starting values. Record both AL and the carry before MOVZX.",
    "جرّب القيمتين 245 و246 للبداية. سجّل AL والحمل قبل MOVZX."
  ],
  related: "#inside/learn-study-overflow?view=model"
});
add("learn-asm-jump", {
  name: [
    "Compare an unsigned byte",
    "مقارنة بايت بلا إشارة"
  ],
  body: [
    [
      "    mov ecx, 250",
      "CL holds a byte whose sign bit is set.",
      "يحوي CL بايتاً بتّ إشارته مضبوط."
    ],
    [
      "    xor eax, eax",
      "Prepare a default answer of zero before setting comparison flags.",
      "حضّر صفراً جواباً افتراضياً قبل ضبط أعلام المقارنة."
    ],
    [
      "    cmp cl, 100",
      "Set flags for the subtraction without changing CL.",
      "اضبط أعلام الطرح دون تعديل CL."
    ],
    [
      "    jbe .done",
      "Skip the increment if the unsigned byte is at most 100.",
      "تجاوز الزيادة إن كانت القيمة بلا إشارة لا تتجاوز 100."
    ],
    [
      "    inc eax",
      "A larger value selects one.",
      "تختار القيمة الأكبر العدد واحداً."
    ],
    [
      ".done:",
      "Both paths reach the same output code.",
      "يلتقي المساران عند شيفرة الإخراج نفسها."
    ]
  ],
  output: "1",
  task: [
    "Try 100, 101 and 128. Where do signed and unsigned interpretations first differ?",
    "جرّب 100 و101 و128. أين يبدأ اختلاف التفسيرين مع الإشارة ودونها؟"
  ],
  fault: {
    replace: "jbe .done",
    with: "jle .done",
    observed: "0",
    reason: [
      "JLE treats FA as signed −6. JBE follows the unsigned comparison required by this format.",
      "تعامل JLE البايت FA كعدد ذي إشارة قيمته ‎−6. تتبع JBE المقارنة بلا إشارة التي تقتضيها الصيغة."
    ]
  }
});
add("learn-asm-repeat", {
  name: [
    "Count down to a sum",
    "الجمع بعدّ تنازلي"
  ],
  body: [
    [
      "    xor eax, eax",
      "Start the sum at zero.",
      "ابدأ المجموع من صفر."
    ],
    [
      "    mov ecx, 4",
      "Choose four terms.",
      "حدّد أربعة حدود للجمع."
    ],
    [
      ".check:",
      "Return here to check the loop condition before each addition.",
      "عُد إلى هنا لفحص شرط الحلقة قبل كل عملية جمع."
    ],
    [
      "    test ecx, ecx",
      "Test whether any counter bit is set.",
      "تحقّق من وجود بت مضبوط في العدّاد."
    ],
    [
      "    jz .end",
      "A zero count exits even on the first visit.",
      "عندما يكون العدّاد صفراً اخرج ولو في الزيارة الأولى."
    ],
    [
      "    add eax, ecx",
      "Add the current term before decrementing.",
      "اجمع الحدّ الحالي قبل إنقاصه."
    ],
    [
      "    dec ecx",
      "Reduce the remaining count by one.",
      "أنقص العدد المتبقي واحداً."
    ],
    [
      "    jmp .check",
      "Repeat the test using the smaller count.",
      "كرّر الاختبار بالعدد الأصغر."
    ],
    [
      ".end:",
      "The total is ready for printing.",
      "المجموع جاهز للطباعة."
    ]
  ],
  output: "10",
  task: [
    "Try counts zero, one and five. Draw a row for each visit to .check, including the final test.",
    "جرّب صفر وواحد وخمسة. ارسم صفّاً لكل زيارة إلى ‎.check بما فيها الفحص الأخير."
  ],
  project: [
    "For counts 0 through 8, compute the sum of odd numbers up to the count. Keep the zero-entry check. Predict a table of nine totals, compare each with a Python reference and explain the last branch.",
    "للأعداد من 0 إلى 8 احسب مجموع الأعداد الفردية حتى العدد المختار. أبقِ فحص الصفر عند الدخول. توقّع جدولاً من تسعة مجاميع وقارن كل نتيجة بمرجع بايثون وفسّر التفرّع الأخير."
  ]
});
add("learn-asm-address", {
  name: [
    "Inspect a little-endian word",
    "فحص كلمة بترتيب النهاية الصغرى"
  ],
  body: [
    [
      "    mov WORD PTR [rsp], 0x012c",
      "Use two of the eight reserved bytes. The lower address receives 2C.",
      "استخدم اثنين من البايتات الثمانية المحجوزة. يأخذ العنوان الأصغر البايت 2C."
    ],
    [
      "    movzx eax, BYTE PTR [rsp+1]",
      "Read just the next byte, then fill the rest of EAX with zeroes.",
      "اقرأ البايت التالي وحده واملأ بقية EAX بالأصفار."
    ]
  ],
  output: "1",
  task: [
    "Read offset zero instead, then read the full word from offset zero. Compare the results with Daybreak.",
    "اقرأ الإزاحة صفر ثم الكلمة كاملة من الإزاحة صفر. قارن النتائج بمختبر الفجر."
  ],
  related: "#inside/daybreak"
});
add("learn-asm-stack-pair", {
  name: [
    "Recover a saved value",
    "استرجاع قيمة محفوظة"
  ],
  body: [
    [
      "    mov eax, 41",
      "Prepare a positive value in RAX by writing EAX.",
      "حضّر قيمة موجبة في RAX بالكتابة في EAX."
    ],
    [
      "    push rax",
      "Subtract eight from RSP and store the 64-bit value.",
      "اطرح ثمانية من RSP وخزّن القيمة ذات 64 بتّاً."
    ],
    [
      "    mov eax, 1",
      "Overwrite the register while the copy remains on the stack.",
      "غيّر السجل بينما تبقى النسخة في المكدّس."
    ],
    [
      "    pop rcx",
      "Recover the copy into RCX and restore the previous RSP.",
      "استرجع النسخة إلى RCX وأعد RSP إلى قيمته السابقة."
    ],
    [
      "    add eax, ecx",
      "Combine the two low halves before the aligned call.",
      "اجمع النصفين الأدنيين قبل الاستدعاء مع مراعاة المحاذاة."
    ]
  ],
  output: "42",
  task: [
    "Draw RSP at entry, after the reservation, after PUSH and after POP. Identify the last point at which the saved copy is live.",
    "ارسم RSP عند الدخول وبعد الحجز ثم بعد الدفع والسحب. حدّد آخر نقطة تبقى فيها النسخة المحفوظة حيّة."
  ],
  related: "#stack"
});
add("learn-asm-compiler", {
  name: [
    "Scale a record index",
    "تحويل فهرس سجل إلى إزاحة"
  ],
  body: [
    [
      "    mov ecx, 5",
      "Choose record index five, starting from zero.",
      "اختر الفهرس خمسة بدءاً من الصفر."
    ],
    [
      "    lea eax, [rcx+rcx*2]",
      "Compute three times the index. LEA performs arithmetic without reading the address.",
      "احسب ثلاثة أمثال الفهرس. تنفّذ LEA الحساب دون قراءة العنوان."
    ],
    [
      "    lea eax, [rax*2+12]",
      "Double the intermediate result and include a twelve-byte header.",
      "ضاعف الناتج الوسيط وأضف ترويسة من اثني عشر بايتاً."
    ]
  ],
  output: "42",
  task: [
    "Compute the offset for index zero and index one. Infer the record width from the difference.",
    "احسب إزاحتي الفهرسين صفر وواحد واستنتج عرض السجل من الفرق."
  ],
  related: "#inside/format"
});
for (const [id, example] of Object.entries(extensions))add(id, example);
