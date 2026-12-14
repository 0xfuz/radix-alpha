import { done, end, program, stdlib } from "./c-unit.js";
import { pair as p } from "./chapter.js";
export const cApplications = {
  "c-input": program("line-ending.c", {
    name: p("Tell an empty line from no input", "تمييز السطر الفارغ من غياب الإدخال"),
    input: "\n",
    output: "Blank line",
    body: [
      [
        "int first = getchar();",
        "Keep the int result until you have ruled out EOF.",
        "احتفظ بالناتج من نوع int حتى تتحقّق من EOF."
      ],
      [
        'if (first == EOF) puts("No character");',
        "No character was returned. This can also indicate an input error.",
        "لم تُرجع الدالة محرفاً. قد يشير ذلك أيضاً إلى خطأ قراءة."
      ],
      [
        "else if (first == '\\n') puts(\"Blank line\");",
        "A newline is a real character, written as an escape between single quotes.",
        "محرف نهاية السطر قيمة فعلية نكتبها برمز إفلات بين علامتي اقتباس مفردتين."
      ],
      [
        'else puts("Text");',
        "A leading space also counts here.",
        "تُحتسب المسافة في البداية أيضاً."
      ]
    ],
    explain: p("Pressing Enter on an empty line normally supplies a newline. Ending a stream without any character produces a different result. This test classifies only the first character and leaves any following text unread.", "يُرسل الضغط على مفتاح الإدخال في سطر فارغ عادةً محرف نهاية السطر. تختلف النتيجة عند انتهاء المجرى دون أي محرف. يصنّف الفحص أول محرف وحده ويترك النص التالي دون قراءة.")
  }),
  "c-repeat": program("energy.c", {
    name: p("Find the first day a limit is met", "أول يوم نبلغ فيه الحدّ"),
    output: "4 12",
    body: [
      [
        "int total = 0;",
        "Begin before the first delivery.",
        "ابدأ قبل الدفعة الأولى."
      ],
      [
        "for (int day = 1; day <= 7; day = day + 1) {",
        "Limit the search to one week.",
        "احصر البحث بأسبوع."
      ],
      [
        "    total = total + 3;",
        "Add one delivery before testing.",
        "أضف دفعة قبل الفحص."
      ],
      [
        "    if (total >= 10) {",
        "Allow the total to cross ten.",
        "اسمح بتجاوز العشرة."
      ],
      [
        '        printf("%d %d\\n", day, total);',
        "Report day and total together.",
        "اعرض اليوم والمجموع معاً."
      ],
      [
        "        break;",
        "Keep only the first qualifying day.",
        "اكتفِ بأول يوم يحقّق الشرط."
      ],
      [
        "    }",
        "Finish the decision.",
        "أنهِ الشرط."
      ],
      end
    ],
    explain: p("The sequence goes from nine to twelve. Testing equality with ten would miss the first crossing and finish silently. Change the delivery size to one. Should the program report that the goal was missed?", "ينتقل المجموع من تسعة إلى اثني عشر. فحص المساواة مع عشرة يفوّت العبور الأول وينتهي دون طباعة. غيّر حجم الدفعة إلى واحد. هل ينبغي أن يبلغ البرنامج عن عدم بلوغ الهدف؟")
  }),
  "c-calls": program("elapsed.c", {
    name: p("Compose two calls", "تركيب استدعاءين"),
    output: "27",
    before: [
      [
        "int minutes(int hours, int part) {",
        "Use two separate integer parameters.",
        "استعمل معاملين صحيحين منفصلين."
      ],
      [
        "    return hours * 60 + part;",
        "Convert both parts to one unit.",
        "وحّد الجزأين بالدقائق."
      ],
      done
    ],
    body: [
      [
        "int start = minutes(9, 48);",
        "Store 588 minutes after midnight.",
        "احفظ 588 دقيقة منذ منتصف الليل."
      ],
      [
        "int finish = minutes(10, 15);",
        "Create a new pair of parameters for this call.",
        "أنشئ زوجاً جديداً من المعاملات لهذا الاستدعاء."
      ],
      [
        'printf("%d\\n", finish - start);',
        "Subtract quantities in matching units.",
        "اطرح كميتين بالوحدة نفسها."
      ]
    ],
    explain: p("The two calls share a rule but have independent parameters. This formula assumes valid times on the same day with the end no earlier than the start. Decide how to represent midnight before extending it to overnight trips.", "يشترك الاستدعاءان في القاعدة وتستقلّ معاملاتهما. نفترض وقتين صالحين في اليوم نفسه لا يسبق فيهما الانتهاء البداية. حدّد كيف تمثّل منتصف الليل قبل توسيع المثال لرحلة تستغرق الليل.")
  }),
  "c-array": program("peak.c", {
    name: p("Find a peak without assuming positive values", "إيجاد القمّة دون افتراض قيم موجبة"),
    output: "-2 1",
    body: [
      [
        "int temperatures[] = {-8, -2, -2, -5};",
        "The example has at least one observation.",
        "في هذا المثال قراءة واحدة على الأقل."
      ],
      [
        "size_t best = 0;",
        "Remember an index so you can also report the position.",
        "احفظ فهرساً لتستطيع الإبلاغ عن الموقع."
      ],
      [
        "for (size_t i = 1; i < sizeof temperatures / sizeof temperatures[0]; ++i) {",
        "Start at the second reading. ++i advances by one.",
        "ابدأ بالقراءة الثانية. تزيد ‎++i الفهرس واحداً."
      ],
      [
        "    if (temperatures[i] > temperatures[best]) best = i;",
        "A tie keeps the earlier sample.",
        "عند التعادل احتفظ بالقراءة الأسبق."
      ],
      end,
      [
        'printf("%d %zu\\n", temperatures[best], best);',
        "Print the peak and its zero-based index.",
        "اطبع القمّة وفهرسها المحسوب من الصفر."
      ]
    ],
    explain: p("A starting maximum of zero invents a temperature that never occurred. Seeding from the first element avoids that mistake. If the input might be empty, establish its length before reading element zero.", "البدء بقيمة قصوى تساوي صفراً يختلق درجة لم تُسجّل. يمنع البدء بالعنصر الأول هذا الخطأ. إذا احتمل فراغ المدخل فتحقّق من طوله قبل قراءة العنصر صفر.")
  }),
  "c-text": program("embedded.c", {
    name: p("Text ends before the storage does", "ينتهي النص قبل انتهاء التخزين"),
    output: "A\n4 1",
    before: [
      [
        "#include <string.h>",
        "Declare strlen, which counts bytes before the first zero.",
        "صرّح بالدالة strlen التي تعدّ البايتات قبل أول صفر."
      ]
    ],
    body: [
      [
        'char label[] = "A\\0B";',
        "The explicit zero follows A. C also appends a final zero after B.",
        "يلي A صفر صريح وتضيف C صفراً ختامياً بعد B أيضاً."
      ],
      [
        "puts(label);",
        "The text operation stops at the first zero.",
        "تتوقّف عملية عرض النص عند أول صفر."
      ],
      [
        'printf("%zu %zu\\n", sizeof label, strlen(label));',
        "Compare the array size with the visible prefix.",
        "قارن حجم المصفوفة بطول المقدّمة الظاهرة."
      ]
    ],
    explain: p("B still occupies index two. A text function cannot tell you how much binary data was received. Keep the byte count separately. Only call strlen when a terminator is known to exist within the accessible array.", "ما زال B يشغل الفهرس الثاني. لا تستطيع دالة نصية تحديد حجم البيانات الثنائية المستلمة. احتفظ بعدد البايتات مستقلاً. لا تستدعِ strlen إلا إذا ضمنت وجود محرف النهاية ضمن المصفوفة المتاحة.")
  }),
  "c-pointer": program("span.c", {
    name: p("Measure an interval in elements", "قياس مجال بعدد العناصر"),
    output: "2 8",
    before: [
      [
        "#include <stddef.h>",
        "Declare ptrdiff_t, the signed type of a pointer difference.",
        "عرّف ptrdiff_t وهو النوع الموقّع لفرق مؤشّرين."
      ]
    ],
    body: [
      [
        "int data[] = {9, 7, 5};",
        "Create one array with three adjacent integers.",
        "أنشئ مصفوفة من ثلاثة أعداد متجاورة."
      ],
      [
        "int *start = &data[1];",
        "Point to the second integer.",
        "أشِر إلى العدد الثاني."
      ],
      [
        "int *end = data + 3;",
        "Form the one-past pointer. Never read through it.",
        "كوّن مؤشّراً بعد النهاية مباشرة دون القراءة عبره."
      ],
      [
        "ptrdiff_t count = end - start;",
        "Subtract two positions within this array’s range.",
        "اطرح موضعين ضمن مجال المصفوفة نفسها."
      ],
      [
        'printf("%td %zu\\n", count, (size_t)count * sizeof *start);',
        "Print the element count, then its byte size.",
        "اطبع عدد العناصر ثم حجمها بالبايت."
      ]
    ],
    explain: p("Pointer arithmetic counts objects of the pointed-to type. In this build two ints occupy eight bytes. Subtracting unrelated pointers has undefined behavior. Here both positions belong to the same array or its one-past boundary and the difference fits ptrdiff_t.", "يعدّ حساب المؤشّرات كائنات النوع المشار إليه. يشغل عددان من نوع int ثمانية بايتات في هذا البناء. طرح مؤشّرين غير مرتبطين سلوك غير معرّف. هنا الموضعان ضمن المصفوفة نفسها أو حدّها التالي، والفرق يقع في مجال ptrdiff_t.")
  }),
  "c-layout": program("stride.c", {
    name: p("Why an array needs trailing padding", "لماذا تحتاج المصفوفة إلى حشو نهائي؟"),
    output: "4 8 16",
    before: [
      [
        "#include <stddef.h>",
        "Supply the offsetof macro.",
        "وفّر الماكرو offsetof."
      ],
      [
        "struct Row { unsigned int id; unsigned char code; };",
        "End the structure with a small field.",
        "اختم البنية بحقل صغير."
      ]
    ],
    body: [
      [
        "struct Row rows[2] = {{1, 2}, {3, 4}};",
        "Create two complete objects.",
        "أنشئ كائنين كاملين."
      ],
      [
        'printf("%zu %zu %zu\\n", offsetof(struct Row, code), sizeof rows[0], sizeof rows);',
        "Measure the field offset, the stride and the full array.",
        "قِس إزاحة الحقل والمسافة بين بدايتي العنصرين وحجم المصفوفة."
      ]
    ],
    explain: p("Here the last field ends after five bytes. Three more bytes bring the next id to a four-byte boundary. The array repeats the entire structure size. Do not copy that layout into a file format unless the format explicitly defines it.", "ينتهي الحقل الأخير بعد خمسة بايتات هنا. تنقل ثلاثة بايتات أخرى بداية id التالي إلى حدّ يقبل القسمة على أربعة. تكرّر المصفوفة الحجم الكامل للبنية. لا تنقل ذلك التخطيط إلى ملف إلا إذا نصّت صيغته عليه صراحة.")
  }),
  "c-union": program("tagged.c", {
    name: p("Change the active member deliberately", "تغيير العضو النشط عن قصد"),
    output: "12\nC",
    before: [
      [
        "struct Reading { int text; union { int count; char code; } value; };",
        "The separate tag tells us which union member was most recently stored.",
        "يحدّد الوسم المنفصل عضو الاتحاد الذي خُزّن أخيراً."
      ]
    ],
    body: [
      [
        "struct Reading r = {0, {.count = 12}};",
        "A designated initializer names the chosen member.",
        "يسمّي المُهيّئ المحدّد العضو المختار."
      ],
      [
        'if (!r.text) printf("%d\\n", r.value.count);',
        "A zero tag selects the numeric reading.",
        "يحدّد الوسم صفر القراءة العددية."
      ],
      [
        "r.value.code = 'C';",
        "Replace the shared storage with a character.",
        "استبدل المحتوى المشترك بمحرف."
      ],
      [
        "r.text = 1;",
        "Update the tag before the next consumer sees it.",
        "حدّث الوسم قبل عرض القيمة على المستهلك التالي."
      ],
      [
        'if (r.text) printf("%c\\n", r.value.code);',
        "Read only the corresponding field.",
        "اقرأ الحقل الموافق فقط."
      ]
    ],
    explain: p("The tag belongs outside the union because it must survive a change of member. The compiler does not update it for you. Wrap both assignments in one function before sharing this type with other code.", "ينتمي الوسم إلى خارج الاتحاد لأنه يجب أن يبقى عند تغيير العضو. لا يحدّثه المترجم نيابة عنك. اجمع الإسنادين في دالة واحدة قبل مشاركة النوع مع شيفرة أخرى.")
  }),
  "c-heap": program("grow.c", {
    name: p("Grow a buffer without losing the owner", "تكبير مخزن مع الحفاظ على مالكه"),
    output: "7 9",
    before: [
      stdlib
    ],
    body: [
      [
        "int *values = malloc(sizeof *values);",
        "Request space for one integer.",
        "اطلب مساحة لعدد صحيح واحد."
      ],
      [
        "if (!values) return 1;",
        "Stop on failure before a write.",
        "توقّف عند الفشل قبل أي كتابة."
      ],
      [
        "values[0] = 7;",
        "Initialise the original slot.",
        "هيّئ الخانة الأصلية."
      ],
      [
        "int *larger = realloc(values, 2 * sizeof *values);",
        "Request two slots using a temporary pointer.",
        "اطلب خانتين باستخدام مؤشّر مؤقت."
      ],
      [
        "if (!larger) { free(values); return 1; }",
        "For this positive size failure leaves the old allocation live. Release it here.",
        "مع الحجم الموجب يبقى الحجز القديم حيّاً عند الفشل. حرّره هنا."
      ],
      [
        "values = larger;",
        "Use only the returned pointer after success.",
        "استخدم المؤشّر المُعاد وحده بعد النجاح."
      ],
      [
        "values[1] = 9;",
        "Initialise the new slot before reading.",
        "هيّئ الخانة الجديدة قبل قراءتها."
      ],
      [
        'printf("%d %d\\n", values[0], values[1]);',
        "Compare the preserved item with the new one.",
        "قارن العنصر المحفوظ بالجديد."
      ],
      [
        "free(values);",
        "Release the one current allocation.",
        "حرّر الحجز الحالي الوحيد."
      ]
    ],
    explain: p("On success realloc preserves the old prefix and the original object’s lifetime ends, even if the address looks unchanged. Old aliases cannot be used. The shown output covers successful allocation. For variable capacities, also check the multiplication before making the request.", "عند النجاح تحتفظ realloc بالمقدّمة القديمة وينتهي عمر الكائن الأصلي حتى لو بدا العنوان ثابتاً. لا يجوز استخدام المؤشّرات القديمة. الناتج المعروض لمسار النجاح. عند تغيّر السعة افحص الضرب أيضاً قبل طلب الحجز.")
  }),
  "c-files": program("chunks.c", {
    name: p("Count the last partial chunk", "احتساب الدفعة الأخيرة الناقصة"),
    output: "3",
    body: [
      [
        "FILE *fp = tmpfile();",
        "Use a temporary stream owned by this program.",
        "أنشئ مجرى مؤقتاً لهذا البرنامج."
      ],
      [
        "if (!fp) return 1;",
        "Require a valid stream.",
        "تأكّد من إنشاء المجرى."
      ],
      [
        'if (fwrite("ABC", 1, 3, fp) != 3) { fclose(fp); return 1; }',
        "Write exactly three bytes.",
        "اكتب ثلاثة بايتات بالضبط."
      ],
      [
        "if (fseek(fp, 0, SEEK_SET)) { fclose(fp); return 1; }",
        "Reposition for reading and check success.",
        "ارجع للبداية للقراءة وافحص النجاح."
      ],
      [
        "unsigned char block[2];",
        "Reserve a two-byte buffer.",
        "احجز مخزناً لبايتين."
      ],
      [
        "size_t total = 0, got;",
        "Separate the running sum from each read.",
        "افصل المجموع التراكمي عن نتيجة كل قراءة."
      ],
      [
        "while ((got = fread(block, 1, sizeof block, fp)) > 0) total += got;",
        "Accumulate the actual count, including the last byte.",
        "اجمع العدد الفعلي بما فيه البايت الأخير."
      ],
      [
        "int failed = ferror(fp);",
        "Check the error indicator before closing.",
        "افحص مؤشّر الخطأ قبل الإغلاق."
      ],
      [
        "if (fclose(fp) || failed) return 1;",
        "Always attempt to close before reporting success.",
        "حاول الإغلاق دائماً قبل إعلان النجاح."
      ],
      [
        'printf("%zu\\n", total);',
        "Report all bytes read.",
        "اعرض كل البايتات المقروءة."
      ]
    ],
    explain: p("fread counts complete items. Requesting items of size one makes its return a byte count. The reads here yield two, one and zero. Processing sizeof block bytes after each call would accidentally reuse a stale byte.", "تعدّ fread العناصر الكاملة. طلب عناصر بحجم واحد يجعل الناتج عدد البايتات. تعطي القراءات هنا اثنين ثم واحداً ثم صفراً. معالجة حجم المخزن كاملاً بعد كل قراءة تعيد دون قصد استعمال بايت قديم.")
  }),
  "c-bounds": program("window.c", {
    name: p("Check a window without adding first", "فحص مجال دون الجمع مسبقاً"),
    output: "1 0 1 0",
    before: [
      [
        "int fits(size_t start, size_t length, size_t total) {",
        "Describe a half-open interval by offset and count.",
        "صِف مجالاً يستثني الحدّ الأخير بإزاحة وعدد."
      ],
      [
        "    return start <= total && length <= total - start;",
        "Short-circuit AND prevents subtraction when start is invalid.",
        "يمنع التقييم المختصر للشرط طرح بداية غير صالحة."
      ],
      done
    ],
    body: [
      [
        'printf("%d %d %d %d\\n", fits(2, 2, 4), fits(3, 2, 4), fits(4, 0, 4), fits(5, 0, 4));',
        "Test exact fit, overrun, empty end and an invalid start.",
        "اختبر التطابق والتجاوز والفراغ عند النهاية وبداية غير صالحة."
      ]
    ],
    explain: p("For unsigned sizes, start + length can wrap before comparison. First establish that start is within the total. The remaining capacity is then a valid subtraction. An empty interval at the end is allowed by this contract, but dereferencing that position is not.", "قد يلتفّ جمع الأحجام غير الموقّعة قبل المقارنة. أثبت أولاً أن البداية ضمن الحجم لتصحّ عملية حساب المتبقي. يسمح هذا الاتفاق بمجال فارغ عند النهاية ولا يسمح بقراءة عنصر هناك.")
  }),
  "c-review": program("wire.c", {
    name: p("Decode a two-byte length explicitly", "فكّ طول من بايتين صراحةً"),
    output: "3 1",
    body: [
      [
        "unsigned char raw[] = {3, 0, 8, 0, 9};",
        "Keep the embedded zero as data.",
        "احتفظ بالصفر الداخلي كبيانات."
      ],
      [
        "size_t count = sizeof raw;",
        "Measure available bytes independently.",
        "قِس البايتات المتاحة بصورة مستقلة."
      ],
      [
        "if (count < 2) return 1;",
        "Require the entire header before indexing.",
        "اشترط وجود الترويسة كاملة قبل الفهرسة."
      ],
      [
        "unsigned length = raw[0] + 256u * raw[1];",
        "The second byte counts groups of 256.",
        "يعدّ البايت الثاني مجموعات من 256."
      ],
      [
        'printf("%u %d\\n", length, length == count - 2);',
        "Compare against exactly the remaining bytes.",
        "قارن بعدد البايتات المتبقية بالضبط."
      ]
    ],
    explain: p("The format defines an unsigned little-endian length and forbids trailing data. Multiplication makes the byte weights explicit regardless of native integer layout. Compare a reversed header and one extra payload byte before relying on the reader.", "تحدّد الصيغة طولاً غير موقّع يبدأ بالأقل وزناً وتمنع البيانات الزائدة. يوضّح الضرب وزن البايتات بغض النظر عن تخطيط الأعداد في الجهاز. قارن بترويسة معكوسة وبايت زائد قبل الاعتماد على القارئ.")
  })
};
