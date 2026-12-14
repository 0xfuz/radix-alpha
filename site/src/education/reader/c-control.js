import { pair as p } from "./model.js";
import { study } from "./construction.js";
import { cLesson } from "./c-evidence.js";
import { conversion } from "./c-review.js";
export const control = {
  id: "c-control",
  course: "c",
  title: p("Build a decision from a measurement", "بناء قرار من قياس"),
  lessons: [
    cLesson({
      id: "c-local",
      title: p("Store a changing count", "تخزين عدّاد متغيّر"),
      minutes: 22,
      concept: p("A variable associates a name with an object that holds a value. Until now the stored bytes were initialized outside a function. A local variable inside a function can record a measurement and then change while that call is in progress. Draw one box for the object and erase its old number when assigning a new one. The name stays the same. A compiler may avoid reserving physical memory for the box when it can prove the final value in advance.", "يربط المتغيّر اسماً بكائن يحمل قيمة. كنّا حتى الآن نهيّئ البايتات المخزّنة خارج الدالة. يستطيع المتغيّر المحلي داخل الدالة حفظ قياس ثم تغييره أثناء الاستدعاء. ارسم صندوقاً للكائن وامحُ عدده السابق عند إسناد قيمة جديدة. يبقى الاسم نفسه. قد يستغني المترجم عن حجز ذاكرة فعلية للصندوق إن استطاع إثبات القيمة النهائية مقدّماً."),
      syntax: p("int count = 2; declares a local integer and initializes it. A later count = count + 1; first reads the right side using the old value, then stores the sum. A semicolon ends each statement. return hands the last value to the caller. Here Clang's optimized intermediate listing can encode that result as a constant. It is evidence about this build, without a process run.", "تصرّح int count = 2; بعدد صحيح محلي وتهيّئه. تقرأ count = count + 1; اللاحقة الطرف الأيمن باستعمال القيمة القديمة ثم تخزّن المجموع. تنهي الفاصلة المنقوطة كل جملة. تسلّم return القيمة الأخيرة للمستدعي. يستطيع تمثيل Clang الوسيط المحسّن ترميز هذه النتيجة كثابت، وهو دليل عن هذا البناء دون تشغيل عملية."),
      build (i) {
        const n = [
          2,
          5,
          8
        ][i];
        return study([
          [
            "int count = " + n + ";",
            "Create the counter with the given starting value.",
            "أنشئ العدّاد بالقيمة الابتدائية المعطاة."
          ],
          [
            "count = count + 1;",
            "Read the old count, add one, then replace it.",
            "اقرأ العدّاد السابق وأضف واحداً ثم استبدل قيمته."
          ],
          [
            "return count;",
            "The last assignment determines the result.",
            "الإسناد الأخير يحدّد النتيجة."
          ]
        ], String(n + 1), p("Trace the binding before and after the update. One update adds one observation.", "تتبّع الارتباط قبل التحديث وبعده. يضيف تحديث واحد مشاهدة واحدة."));
      },
      fault: "int study(void) { count = 2; return count; }",
      diagnosis: p("An undeclared identifier diagnostic means the compiler cannot find a declaration for count in this region. Declare it at its first assignment; adding a second return cannot repair the missing object.", "يعني تشخيص المعرّف غير المصرّح به أن المترجم لم يجد تصريحاً لـcount في هذه المنطقة. صرّح به عند الإسناد الأول؛ لا تعالج إضافة return ثانية غياب الكائن."),
      task: p("Start with eight observations, record one more, and return the count.", "ابدأ بثماني مشاهدات وسجّل أخرى ثم أعد العدد."),
      starter: "int study(void) {\n    int count = 8;\n}",
      hints: [
        p("Read count before writing it.", "اقرأ count قبل كتابته."),
        p("Return after the assignment.", "أعد القيمة بعد الإسناد.")
      ],
      independent: p("Design a two-step stock count that adds a delivery and removes a sample. Publish a three-row state table and identify the value lost if the initialization is repeated.", "صمّم عدّ مخزون يضيف شحنة ويسحب عينة. انشر جدولاً للحالات الثلاث وحدّد القيمة المفقودة إذا تكررت التهيئة."),
      question: p("Starting at six, what is count after two successive increments of one?", "عند البدء بستة ماذا تصبح count بعد زيادتين متعاقبتين بمقدار واحد؟"),
      answer: "8",
      why: p("Each statement reads the value stored by the preceding statement.", "تقرأ كل جملة القيمة التي خزّنتها الجملة السابقة.")
    }),
    conversion,
    cLesson({
      id: "c-branch",
      title: p("Choose exactly one path", "اختيار مسار واحد بالضبط"),
      minutes: 22,
      concept: p("A decision compares a measurement with a rule before choosing an action. Suppose a slot holds four bytes and you need a one-or-zero admission result. Test size three, four and five on paper. Four is the case that distinguishes an inclusive rule from a strict one. In C a condition treats zero as false and a nonzero value as true. Following only the taken path avoids counting decisions that never occurred.", "يقارن القرار قياساً بقاعدة قبل اختيار فعل. افترض أن خانة تتسع لأربعة بايتات وتحتاج إلى نتيجة قبول تساوي واحداً أو صفراً. اختبر الأحجام ثلاثة وأربعة وخمسة على الورق. الأربعة هي الحالة التي تميّز قاعدة شاملة عن قاعدة صارمة. يعدّ شرط C الصفر خطأً والقيمة غير الصفرية صواباً. تتبّع المسار المختار وحده يجنب عدّ قرارات لم تقع."),
      syntax: p("if introduces a test inside parentheses. <= means less than or equal. Braces group the first action. else supplies the alternative after a false test. Here both branches return, so control leaves the function after exactly one result.", "تُدخل if اختباراً داخل قوسين. وتعني <= أصغر من أو يساوي. يجمع القوسان المزخرفان الفعل الأول. تزوّد else البديل بعد اختبار خاطئ. يعيد الفرعان قيمة هنا فيغادر التنفيذ الدالة بعد نتيجة واحدة بالضبط."),
      build (i) {
        const n = [
          3,
          5,
          4
        ][i];
        return study([
          [
            "int size = " + n + ";",
            "Bind this trial's measured width.",
            "خزّن العرض المقاس في هذه التجربة."
          ],
          [
            "if (size <= 4) {",
            "Compare width and capacity, including equality.",
            "قارن العرض بالسعة مع شمول التساوي."
          ],
          [
            "    return 1;",
            "A fitting record is accepted.",
            "يُقبل القيد الذي يتّسع له الموضع."
          ],
          [
            "} else {",
            "Transfer here only for a false test.",
            "انتقل إلى هنا فقط عند خطأ الشرط."
          ],
          [
            "    return 0;",
            "Reject the larger record.",
            "ارفض القيد الأكبر."
          ],
          [
            "}",
            "Finish the alternative.",
            "أنه البديل."
          ]
        ], String(Number(n <= 4)), p("Change only the input between trials. The accepted set includes the limit itself.", "غيّر المدخل وحده بين التجارب. تشمل مجموعة القبول الحد ذاته."));
      },
      fault: "int study(void) { if 3 <= 4 { return 1; } return 0; }",
      diagnosis: p("The parser expects an opening parenthesis after if. Braces group the actions; parentheses surround the test. Repair those two roles separately.", "يتوقّع المحلّل قوس فتح بعد if. تجمع الأقواس المزخرفة الأفعال وتحيط الأقواس المستديرة بالاختبار. أصلح الدورين منفصلين."),
      task: p("Build the inclusive rule for a measured width of four. Predict before inspecting the listing.", "ابنِ القاعدة الشاملة لعرض مقاس يساوي أربعة وتنبّأ قبل فحص القائمة."),
      starter: "int study(void) {\n    int size = 4;\n}",
      hints: [
        p("Equality is an accepted case.", "التساوي حالة مقبولة."),
        p("Return one only in the fitting branch.", "أعد واحداً فقط داخل فرع الاتساع.")
      ],
      independent: p("Write a minimum-length policy with a minimum of two and supply three adjacent controls. Explain which control would detect an accidental change of operator.", "اكتب سياسة طول أدنى حدّها اثنان وقدّم ثلاث حالات متجاورة. اشرح أي حالة تكشف تغيير العامل سهواً."),
      question: p("If the comparison becomes size < 4, what result does size four produce?", "إذا أصبحت المقارنة size < 4 فما نتيجة الحجم أربعة؟"),
      answer: "0",
      why: p("The equality case now takes the rejection path.", "تسلك حالة التساوي الآن مسار الرفض.")
    }),
    cLesson({
      id: "c-loop",
      title: p("Count visits with a loop invariant", "عدّ الزيارات بشرط ثابت للحلقة"),
      minutes: 28,
      concept: p("A loop repeats work while a test succeeds. A useful invariant is a statement that is true before each test. Here i counts processed fields, and total equals two times i. Initially both are zero. Each visit accounts for one two-byte field, preserving the relation. The remaining number of fields decreases by one. Together these two facts explain both the result and termination, including the case of an empty record.", "تكرّر الحلقة العمل ما دام الاختبار ناجحاً. الشرط الثابت المفيد عبارة تصحّ قبل كل اختبار. هنا يحسب i الحقول المعالجة ويساوي total ضعف i. في البدء كلاهما صفر. تحسب كل زيارة حقلاً واحداً من بايتين فتحفظ العلاقة. وينقص عدد الحقول المتبقية واحداً. تفسّر الحقيقتان النتيجة والانتهاء معاً بما فيهما حالة القيد الفارغ."),
      syntax: p("while checks the parenthesized test before entering its braces. Inside, update total and advance i. The closing brace transfers control back to the test. A return after the loop runs even if the first test was false. The small nonnegative counts here keep the integer arithmetic representable.", "تفحص while الاختبار بين قوسين قبل دخول الجسم. حدّث total وزد i داخله. يعيد قوس الإغلاق التنفيذ إلى الاختبار. تُنفّذ return بعد الحلقة حتى لو أخفق الاختبار الأول. تُبقي الأعداد الصغيرة غير السالبة هنا نتائج الحساب قابلة للتمثيل."),
      build (i) {
        const n = [
          0,
          2,
          3
        ][i];
        return study([
          [
            "int i = 0;",
            "No fields have been visited.",
            "لم يُزَر أي حقل."
          ],
          [
            "int total = 0;",
            "The processed width starts at zero.",
            "العرض المعالج يبدأ من صفر."
          ],
          [
            "while (i < " + n + ") {",
            "Test before each visit, including the first.",
            "اختبر قبل كل زيارة حتى الأولى."
          ],
          [
            "    total = total + 2;",
            "Add one field width.",
            "أضف عرض حقل واحد."
          ],
          [
            "    i = i + 1;",
            "Account for exactly one completed visit.",
            "سجّل زيارة مكتملة واحدة بالضبط."
          ],
          [
            "}",
            "Recheck the same limit.",
            "أعد فحص الحد نفسه."
          ],
          [
            "return total;",
            "Report only after all visits.",
            "أعد القيمة بعد إتمام الزيارات."
          ]
        ], String(n * 2), p("Write the pairs (i,total) before each test, including the final failed test.", "اكتب أزواج (i,total) قبل كل اختبار بما فيه الاختبار الأخير الخاطئ."));
      },
      fault: "int study(void) { int i = 0; while (i < 2) { index = i + 1; } return i; }",
      diagnosis: p("The update names an undeclared index. Merely declaring that second name would still leave i unchanged. Repair the update to advance the variable used in the test.", "يسمّي التحديث index غير المصرّح به. مجرّد التصريح بالاسم الثاني سيُبقي i دون تغيير. أصلح التحديث ليزيد المتغيّر المستخدم في الاختبار."),
      task: p("Accumulate the total width of three two-byte fields with a while loop.", "اجمع العرض الكلي لثلاثة حقول من بايتين بحلقة while."),
      starter: "int study(void) {\n    int i = 0;\n    int total = 0;\n}",
      hints: [
        p("The last visited index is two.", "آخر فهرس يُزار هو اثنان."),
        p("Advance both the total and the visit count.", "حدّث كلاً من المجموع وعدّاد الزيارات.")
      ],
      independent: p("Count four three-byte fields, then reuse the same logic with zero fields. Supply the before-test state table for both. Explain what would happen if the increment were moved outside the body without running that variant.", "عُدّ أربعة حقول من ثلاثة بايتات ثم أعد استعمال المنطق نفسه مع صفر حقل. قدّم جدول الحالة قبل الاختبار لكلتيهما واشرح أثر نقل الزيادة خارج الجسم دون تشغيل النسخة."),
      question: p("For three fields how many times is the condition tested, counting the last false test?", "لثلاثة حقول كم مرة يُفحص الشرط مع احتساب الاختبار الأخير الخاطئ؟"),
      answer: "4",
      why: p("The test sees i equal to zero, one, two and three.", "يرى الاختبار i مساوياً للصفر ثم الواحد فالاثنين فالثلاثة.")
    }),
    cLesson({
      id: "c-parameter",
      title: p("Pass a measurement into a function", "تمرير قياس إلى دالة"),
      minutes: 24,
      concept: p("A function gives a reusable rule a name. The caller supplies an argument, the value for this invocation. The parameter in the definition is a separate local object initialized with that value. Changing an integer parameter leaves the caller's integer intact. This lets two parts of a reporting tool use the same width rule without sharing a counter. For inspection we use a fixed caller so the compiler can simplify the result.", "تمنح الدالة قاعدة قابلة لإعادة الاستعمال اسماً. يمرّر المستدعي وسيطاً فعلياً أي قيمة هذا الاستدعاء. الوسيط الشكلي في التعريف كائن محلي مستقل يُهيّأ بتلك القيمة. تغيير وسيط عددي يترك عدد المستدعي سليماً. يتيح هذا لجزأين من أداة تقرير استخدام قاعدة العرض نفسها دون مشاركة عدّاد. نستخدم مستدعياً ثابتاً للفحص كي يستطيع المترجم تبسيط النتيجة."),
      syntax: p("static int width(int n) defines a function private to this source file. int before width specifies the return type; int n describes the single integer input. In width(count), parentheses request a call and pass the current value of count. The helper is written before the caller so its type is known.", "تعرّف static int width(int n) دالة خاصة بهذا الملف المصدري. تحدّد int قبل width نوع الإرجاع وتصف int n المدخل العددي الوحيد. تطلب الأقواس في width(count) استدعاءً وتمرّر القيمة الحالية لـcount. نكتب الدالة المساعدة قبل المستدعي ليكون نوعها معلوماً."),
      build (i) {
        const n = [
          1,
          4,
          3
        ][i];
        return study([
          [
            "int count = " + n + ";",
            "Keep the original field count in the caller.",
            "احفظ عدد الحقول الأصلي لدى المستدعي."
          ],
          [
            "return width(count);",
            "Pass its value into the rule and return the resulting width.",
            "مرّر قيمته إلى القاعدة وأعد العرض الناتج."
          ]
        ], String(1 + 2 * n), p("Draw an arrow from count into n and another from the returned width back to study.", "ارسم سهماً من count إلى n وآخر من العرض المعاد إلى study."), [
          [
            "static int width(int n) {",
            "Define a named rule taking one integer.",
            "عرّف قاعدة مسمّاة تستقبل عدداً صحيحاً."
          ],
          [
            "    return 1 + 2 * n;",
            "Count one header and two units per field.",
            "احسب وحدة ترويسة ووحدتين لكل حقل."
          ],
          [
            "}",
            "End the helper's scope.",
            "أنه نطاق الدالة المساعدة."
          ]
        ]);
      },
      fault: "static int width(int n) { return n; }\nint study(void) { return width(); }",
      diagnosis: p("The declaration requires one argument. An empty call supplies none. Read the definition before changing the caller and decide which measurement belongs there.", "يتطلّب التصريح وسيطاً واحداً ولا يزوّد الاستدعاء الفارغ بأي وسيط. اقرأ التعريف قبل تغيير المستدعي وحدّد القياس المناسب."),
      task: p("Write the width helper and use a separate caller to calculate the width for three fields.", "اكتب الدالة المساعدة للعرض واستعمل مستدعياً منفصلاً لحساب عرض ثلاثة حقول."),
      starter: "static int width(int n) {\n}\nint study(void) {\n}",
      hints: [
        p("Keep the header outside the multiplication.", "أبقِ الترويسة خارج الضرب."),
        p("Place the result of the call after return.", "ضع نتيجة الاستدعاء بعد return.")
      ],
      independent: p("Define a helper taking two integers, count and field width. Compare two layouts with equal counts but different widths and explain the order of your arguments.", "عرّف دالة تستقبل عددين هما العدد وعرض الحقل. قارن تخطيطين متساويَي العدد مختلفَي العرض واشرح ترتيب وسيطيك."),
      question: p("What width does the one-header rule return for zero fields?", "ما العرض الذي تعيده قاعدة الترويسة الواحدة لصفر حقل؟"),
      answer: "1",
      why: p("Only the variable contribution disappears.", "تزول المساهمة المتغيّرة وحدها.")
    }),
    cLesson({
      id: "c-scope",
      title: p("Separate scope from object lifetime", "فصل النطاق عن عمر الكائن"),
      minutes: 21,
      concept: p("Scope tells you where a name can be used. Lifetime tells you when the object that holds its value exists. For these ordinary local integers, entering the inner block provides a temporary object; leaving it ends that object's lifetime. An outer object keeps its value across the inner block unless an assignment changes it. A value can be copied out before the temporary ceases to exist. A stack diagram is a useful drawing; C does not require a distinct physical stack slot for each name.", "يحدّد النطاق أين يُستعمل الاسم ويحدّد العمر متى يوجد الكائن الحامل لقيمته. لهذه الأعداد المحلية العادية يتيح دخول الكتلة الداخلية كائناً مؤقتاً وتنتهي حياته عند مغادرتها. يحتفظ الكائن الخارجي بقيمته ما لم يغيّرها إسناد. يمكن نسخ قيمة إلى الخارج قبل زوال المؤقت. رسم المكدس مفيد لكن C لا تشترط موضعاً فعلياً مستقلاً في المكدس لكل اسم."),
      syntax: p("A pair of braces can introduce a block inside a function without a condition. Declare saved before the inner brace so it is available afterward. The inner declaration creates a fresh name sample. saved = sample copies the integer value; reading saved later does not require sample to survive.", "يمكن لزوج أقواس مزخرفة إدخال كتلة داخل دالة دون شرط. صرّح بـsaved قبل القوس الداخلي ليبقى متاحاً بعده. ينشئ التصريح الداخلي اسماً جديداً هو sample. ينسخ saved = sample القيمة الصحيحة ولا تتطلّب قراءة saved لاحقاً بقاء sample."),
      build (i) {
        const n = [
          2,
          7,
          4
        ][i];
        return study([
          [
            "int saved = 0;",
            "Start the longer-lived result slot.",
            "هيّئ موضع النتيجة الأطول عمراً."
          ],
          [
            "{",
            "Enter the smaller scope.",
            "ادخل النطاق الأصغر."
          ],
          [
            "    int sample = " + n + ";",
            "Create a temporary measurement.",
            "أنشئ قياساً مؤقتاً."
          ],
          [
            "    saved = sample;",
            "Copy the value into the outer object.",
            "انسخ القيمة إلى الكائن الخارجي."
          ],
          [
            "}",
            "The temporary object's lifetime ends.",
            "ينتهي عمر الكائن المؤقت."
          ],
          [
            "return saved;",
            "Use the surviving copy.",
            "استعمل النسخة الباقية."
          ]
        ], String(n), p("Cross out sample at the inner closing brace. The copied number in saved remains readable.", "اشطب sample عند القوس الداخلي الأخير. يبقى العدد المنسوخ في saved قابلاً للقراءة."));
      },
      fault: "int study(void) { { int sample = 4; } return sample; }",
      diagnosis: p("At the return the inner name is out of scope. Preserve the integer value in an outer object while the source is still alive.", "يكون الاسم الداخلي خارج النطاق عند return. احفظ القيمة الصحيحة في كائن خارجي قبل انتهاء عمر المصدر."),
      task: p("Copy a temporary reading of four into an outer result, then return it after leaving the block.", "انسخ قراءة مؤقتة تساوي أربعة إلى نتيجة خارجية ثم أعدها بعد مغادرة الكتلة."),
      starter: "int study(void) {\n    int saved = 0;\n}",
      hints: [
        p("Draw nested boxes.", "ارسم صندوقين متداخلين."),
        p("Assign before the inner closing brace.", "أسند قبل قوس الإغلاق الداخلي.")
      ],
      independent: p("Build two consecutive inner blocks with separate sample objects and accumulate their values in one outer total. Mark the start and end of each lifetime.", "ابنِ كتلتين داخليتين متعاقبتين بكائنَي sample مستقلين واجمع قيمتيهما في مجموع خارجي واحد. عيّن بداية كل عمر ونهايته."),
      question: p("If the temporary is set to 9 after copying 4 to saved, what is returned?", "إذا غُيّر المؤقت إلى 9 بعد نسخ 4 إلى saved فما القيمة المعادة؟"),
      answer: "4",
      why: p("The saved integer is an independent object.", "العدد المحفوظ كائن مستقل.")
    })
  ],
  assessment: {
    id: "assess-c-counts",
    mode: "c-folded",
    title: p("Build a bounded field counter", "بناء عدّاد حقول محدود"),
    brief: p("Design a function that accepts a count from zero through four. Return the total width of a one-byte header and that many two-byte fields. Reject a count outside the interval with a distinct result. Write the contract and a hand-calculated table before implementing the helper and fixed callers.", "صمّم دالة تقبل عدداً من صفر حتى أربعة. أعد العرض الكلي لترويسة من بايت وحقول من بايتين بذلك العدد. ارفض العدد خارج المجال بنتيجة مميّزة. اكتب العقد وجدولاً محسوباً يدوياً قبل تنفيذ الدالة والمستدعين الثابتين."),
    criteria: p("Submit valid, empty and outside-limit controls. Trace one visit at a time, distinguish zero fields from rejection, and record whether each observation came from reasoning or the optimized compiler listing.", "سلّم حالات صالحة وفارغة وخارج الحد. تتبّع كل زيارة وميّز صفر حقل عن الرفض ودوّن إن جاءت كل مشاهدة من الاستدلال أم قائمة المترجم المحسّنة."),
    example: "int study(void) {\n    int count = 2;\n    int width = 1;\n    while (count > 0) {\n        width = width + 2;\n        count = count - 1;\n    }\n    return width;\n}",
    output: "5",
    prompt: p("For four accepted fields what width is required?", "لأربعة حقول مقبولة ما العرض المطلوب؟"),
    answer: "9",
    reason: p("One header plus eight bytes of fields yields nine.", "ترويسة واحدة وثمانية بايتات للحقول تعطي تسعة.")
  }
};
