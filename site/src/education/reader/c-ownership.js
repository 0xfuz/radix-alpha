import { pair as p } from "./model.js";
import { example, study, workshop } from "./construction.js";
import { cLesson } from "./c-evidence.js";
const standard = "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf";
export const ownership = {
  course: "c",
  id: "c-ownership",
  title: p("Follow a value across boundaries", "تتبّع قيمة عبر الحدود"),
  lessons: [
    workshop({
      id: "c-link",
      mode: "c-imports",
      title: p("Track a name from declaration to link", "تتبّع اسم من التصريح إلى الربط"),
      minutes: 27,
      concept: p("When two source files share a function, the caller needs to know its type before compiling and the linker needs a matching definition when combining the objects. A header is a shared text file that can hold the declaration. A declaration tells a compiler how to form a call. The caller's object can still carry an unresolved name. In a normal hosted build the loader later maps the linked program and startup code arranges a call to main. Inspecting an object samples only one stage of that sequence.", "عندما يشترك ملفان مصدريان في دالة يحتاج المستدعي إلى معرفة نوعها قبل الترجمة ويحتاج الرابط إلى تعريف مطابق عند دمج الملفات الكائنية. الترويسة ملف نصي مشترك يمكنه حمل التصريح. يوجّه التصريح المترجم إلى كيفية بناء الاستدعاء. قد يبقى في ملف المستدعي اسم غير محلول. في بناء مستضاف اعتيادي يعيّن المحمّل البرنامج المربوط لاحقاً في الذاكرة ويرتب مصدر البدء استدعاء main. يقيس فحص الملف الكائني مرحلة واحدة فقط من هذا التسلسل."),
      syntax: p("int weight(int n); ends with a semicolon and has no body. At file scope it declares a function with external linkage. A call below uses that contract. In GNU nm -u caller.o, -u selects undefined symbols. We record the names in a plain unoptimized object; a declaration that nobody uses need not produce an unresolved symbol.", "تنتهي int weight(int n); بفاصلة منقوطة بلا جسم. وهي على نطاق الملف تصرّح بدالة ذات ربط خارجي. يستخدم الاستدعاء التالي العقد. في GNU nm -u caller.o تنتقي -u الرموز غير المعرّفة. نسجّل الأسماء في ملف كائني عادي غير محسّن؛ لا يلزم أن ينتج عن تصريح لا يستعمله أحد رمز غير محلول."),
      build (i) {
        const name = [
          "weight",
          "width",
          "units"
        ][i];
        return example([
          [
            "int " + name + "(int n);",
            "Publish a declaration with one integer argument.",
            "صرّح بدالة ذات وسيط صحيح واحد."
          ],
          [
            "int study(void) {",
            "Define the caller locally.",
            "عرّف الدالة المستدعية هنا."
          ],
          [
            "    return " + name + "(3);",
            "Request the external definition at link time.",
            "اطلب التعريف الخارجي عند الربط."
          ],
          [
            "}",
            "Close the caller.",
            "أنه الدالة المستدعية."
          ]
        ], name, p("The incoming parameter is known at compile time. The result of the external call is not established by this listing.", "قيمة الوسيط معروفة وقت الترجمة لكن قائمة الرموز لا تثبت نتيجة الاستدعاء الخارجي."));
      },
      fault: "int weight(int n);\nint study(void) { return weight(2, 3); }",
      diagnosis: p("Too many arguments is a compile-time contract violation. A correctly typed call with no final definition is a distinct link-time issue. Inspect the build stage before changing the source.", "زيادة الوسائط مخالفة لعقد الترجمة. أما الاستدعاء الصحيح النوع الذي لا يجد تعريفاً نهائياً فمسألة في مرحلة الربط. افحص مرحلة البناء قبل تعديل المصدر."),
      task: p("Declare units and call it with three. Predict which name the caller leaves unresolved.", "صرّح بـunits واستدعها بثلاثة. تنبّأ بالاسم الذي يتركه المستدعي دون حل."),
      starter: "int study(void) {\n}",
      hints: [
        p("Put the prototype above study.", "ضع التصريح قبل study."),
        p("The call and declaration must agree in spelling and argument count.", "يجب أن يتطابق الاستدعاء والتصريح في التهجئة وعدد الوسائط.")
      ],
      independent: p("Create a provider file defining units and a shared header for both files. Compile each with cc -c, then combine with cc -r caller.o provider.o -o combined.o. Compare nm -u before and after. Explain why resolving a name alone cannot prove two independent prototypes were compatible.", "أنشئ ملفاً يعرّف units وترويسة مشتركة للملفين. ترجم كلاً منهما بـcc -c ثم ادمجهما بالأمر cc -r caller.o provider.o -o combined.o. قارن nm -u قبل الدمج وبعده. علّل لماذا لا يثبت حل الاسم وحده توافق تصريحين مستقلين."),
      question: p("If a second object in this two-file example defines units, how many unresolved units names remain after the relocatable link?", "إذا عرّف ملف كائني ثانٍ units في هذا المثال الثنائي فكم رمز units غير محلول يبقى بعد الربط القابل لإعادة التموضع؟"),
      answer: "0",
      why: p("The provider satisfies the caller's reference in the combined object.", "يلبّي التعريف مرجع المستدعي في الكائن المدمج."),
      reference: "https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html"
    }),
    workshop({
      id: "c-allocate",
      mode: "c-imports",
      simulator: "heap",
      title: p("Acquire storage and release it once", "طلب تخزين وتحريره مرة واحدة"),
      minutes: 30,
      concept: p("A local array's lifetime follows its enclosing block. Allocated storage instead has a lifetime managed by explicit operations. malloc requests a number of bytes; success returns a pointer to storage whose contents are initially indeterminate, and failure returns a null pointer. A null pointer designates no object. Keep one owner responsible for release. When free ends the allocation's lifetime, copies of its old address no longer designate a live allocation. Core's heap diagram models ownership; it cannot predict a system allocator's addresses.", "يتبع عمر المصفوفة المحلية كتلتها، أما التخزين المخصّص فيدار عمره بعمليات صريحة. تطلب malloc عدداً من البايتات؛ النجاح يعيد مؤشّراً إلى تخزين محتواه الابتدائي غير معيّن، والفشل يعيد مؤشّراً فارغاً لا يعيّن أي كائن. اجعل مالكاً واحداً مسؤولاً عن التحرير. عندما تنهي free عمر التخصيص لا تعود نسخ عنوانه السابق معيّنة لتخصيص حي. يمثّل مخطّط الكومة في Core الملكية ولا يتنبّأ بعناوين مخصّص النظام."),
      syntax: p("The standard header stdlib.h declares malloc and free and supplies NULL, a null pointer constant. sizeof *slot asks for the pointed-to type's size without reading uninitialized storage. After checking for NULL, write an integer, copy its value, then pass the original pointer to free. We inspect unresolved library names with nm -u on a nonoptimized object compiled with built-ins disabled. That evidence identifies dependencies only.", "تصرّح الترويسة stdlib.h بـmalloc وfree وتوفّر NULL وهو ثابت المؤشّر الفارغ. تطلب sizeof *slot حجم النوع المشار إليه دون قراءة التخزين غير المهيّأ. بعد فحص NULL اكتب عدداً وانسخ قيمته ثم مرّر المؤشّر الأصلي إلى free. نفحص أسماء المكتبة غير المحلولة عبر nm -u على كائن غير محسّن مع تعطيل الدوال المضمّنة في المترجم. يحدّد هذا الدليل الاعتماديات فقط."),
      build (i) {
        const n = [
          2,
          5,
          7
        ][i];
        const rows = [
          [
            "#include <stdlib.h>",
            "Import the standard allocation interface.",
            "أدرج واجهة التخصيص القياسية."
          ],
          [
            "int study(void) {",
            "Begin a single ownership interval.",
            "ابدأ فترة ملكية واحدة."
          ],
          [
            "    int *slot = malloc(sizeof *slot);",
            "Request enough bytes for one integer.",
            "اطلب بايتات كافية لعدد صحيح واحد."
          ],
          [
            "    if (slot == NULL) { return -1; }",
            "On failure there is no object to read or release. Minus one is distinct from our nonnegative readings.",
            "عند الفشل لا يوجد كائن يُقرأ أو يُحرّر. السالب واحد مميز عن القراءات غير السالبة."
          ],
          [
            "    *slot = " + n + ";",
            "Initialize the live object before its first read.",
            "هيّئ الكائن الحي قبل قراءته الأولى."
          ]
        ];
        if (i) {
          rows.push([
            "    int saved = *slot;",
            "Copy the integer into an independent local object.",
            "انسخ العدد إلى كائن محلي مستقل."
          ]);
        }
        rows.push([
          "    free(slot);",
          "End the allocated object's lifetime once.",
          "أنه عمر الكائن المخصّص مرة واحدة."
        ], [
          i ? "    return saved;" : "    return 0;",
          i ? "Return the surviving integer copy." : "Return the success status.",
          "أعد " + (i ? "نسخة العدد الباقية." : "حالة النجاح.")
        ], [
          "}",
          "End the local scope.",
          "أنه النطاق المحلي."
        ]);
        return example(rows, "free\nmalloc", p("Draw two paths after the request. A source-level success prediction depends on allocation actually succeeding; neither path ran in the object inspection.", "ارسم مسارين بعد الطلب. يعتمد توقّع النجاح في المصدر على نجاح التخصيص فعلاً، ولم يُشغّل أي مسار في فحص الكائن."));
      },
      fault: "#include <stdlib.h>\nint study(void) { int *slot = malloc(); free(slot); return 0; }",
      diagnosis: p("The allocation request lacks its size argument. Derive it from the pointed-to object type. A clean compile still leaves an obligation to review failure handling, initialization and release.", "يفتقر طلب التخصيص إلى وسيط الحجم. اشتقه من نوع الكائن المشار إليه. تبقى مراجعة معالجة الفشل والتهيئة والتحرير مطلوبة حتى بعد ترجمة سليمة."),
      task: p("Request storage for one integer, use seven on success, and return a copied value after release. Document both paths.", "اطلب تخزين عدد واحد واستخدم سبعة عند النجاح ثم أعد نسخة القيمة بعد التحرير. وثّق المسارين."),
      starter: "#include <stdlib.h>\nint study(void) {\n}",
      hints: [
        p("Check the result before writing.", "افحص النتيجة قبل الكتابة."),
        p("Copy the integer before free.", "انسخ العدد قبل free.")
      ],
      independent: p("Draw an ownership ledger for two successive requests where the second can fail. Write a function that releases every successful request along each return path. Label the ledger as reasoning and the object symbols as measurements.", "ارسم سجل ملكية لطلبين متعاقبين يمكن أن يخفق ثانيهما. اكتب دالة تحرّر كل طلب ناجح في كل مسار عودة. سمِّ سجل الملكية استدلالاً والرموز الكائنية قياسات."),
      question: p("If the only allocation returns NULL, how many live allocated integers does this call own?", "إذا أعاد التخصيص الوحيد NULL فكم عدداً مخصّصاً حياً يملك هذا الاستدعاء؟"),
      answer: "0",
      why: p("A failed request contributes no live object to the ledger.", "لا يضيف الطلب الفاشل كائناً حياً إلى سجل الملكية."),
      reference: standard
    }),
    cLesson({
      id: "c-bound",
      title: p("Prove a span fits before reading", "إثبات اتساع النطاق قبل القراءة"),
      minutes: 29,
      concept: p("A parser frequently needs to read a span: a starting offset and a length within measured storage. An offset is a distance in bytes from a stated origin. Use unsigned counts for nonnegative lengths, but remember that unsigned arithmetic wraps when a result exceeds its representable range. A check that first adds two untrusted counts can therefore lose information. Instead establish that the offset is at most the capacity, then compare length with the remaining capacity. This decision can be tested without reading any bytes.", "كثيراً ما يحتاج المحلّل إلى قراءة نطاق أي إزاحة بداية وطول داخل تخزين مقاس. الإزاحة مسافة بالبايت من أصل معلن. استخدم أعداداً بلا إشارة للأطوال غير السالبة وتذكّر أن الحساب بلا إشارة يلتف إذا تجاوزت النتيجة المدى القابل للتمثيل. لذلك قد يفقد الفحص الذي يجمع عددين غير موثوقين أولاً معلومات. أثبت أن الإزاحة لا تتجاوز السعة ثم قارن الطول بالسعة المتبقية. يمكن اختبار القرار دون قراءة أي بايت."),
      syntax: p("unsigned here means unsigned int. The helper fits takes three values by copy. The first return rejects an impossible starting position before capacity - offset is evaluated. <= then permits an exact fit. A zero-length span at the end is valid under this contract but does not permit reading a byte there.", "تعني unsigned هنا unsigned int. تستقبل fits ثلاث قيم بالنسخ. ترفض العودة الأولى موضع البداية المستحيل قبل تقييم capacity - offset. تسمح <= بعدها باتساع تام. يقبل العقد نطاقاً صفري الطول عند النهاية لكنه لا يسمح بقراءة بايت هناك."),
      build (i) {
        const args = [
          "4, 1, 3",
          "4, 5, 0",
          "4, 4, 0"
        ][i];
        return study([
          [
            "return fits(" + args + ");",
            "Apply the contract to capacity, offset and length in that order.",
            "طبّق العقد على السعة والإزاحة والطول بالترتيب."
          ]
        ], [
          "1",
          "0",
          "1"
        ][i], p("Mark the interval on a four-cell drawing. A valid empty interval occupies no cell.", "علّم المجال على رسم من أربع خلايا. لا يشغل المجال الفارغ الصالح أي خلية."), [
          [
            "static int fits(unsigned capacity, unsigned offset, unsigned length) {",
            "Accept three nonnegative quantities in the same units.",
            "استقبل ثلاث كميات غير سالبة بوحدات واحدة."
          ],
          [
            "    if (offset > capacity) { return 0; }",
            "Establish that the subtraction is meaningful.",
            "أثبت أن الطرح ذو معنى."
          ],
          [
            "    return length <= capacity - offset;",
            "Compare the request to the safely computed remainder.",
            "قارن الطلب بالباقي المحسوب بصورة سليمة."
          ],
          [
            "}",
            "Finish the predicate without accessing memory.",
            "أنه شرط القرار دون الوصول إلى الذاكرة."
          ]
        ]);
      },
      fault: "int study(void) { unsigned capacity = 4; return length <= capacity; }",
      diagnosis: p("An undeclared length points to a missing input. Review all three quantities in the contract. A length alone omits the starting offset even when it fits the capacity.", "يشير length غير المصرّح به إلى مدخل مفقود. راجع الكميات الثلاث في العقد فالطول وحده يُغفل إزاحة البداية حتى إن لم يتجاوز السعة."),
      task: p("Implement the predicate and check a zero-length span at offset four in four-byte storage.", "نفّذ الشرط واختبر نطاقاً صفري الطول عند الإزاحة أربعة في تخزين بأربعة بايتات."),
      starter: "static int fits(unsigned capacity, unsigned offset, unsigned length) {\n}",
      hints: [
        p("Reject an offset outside first.", "ارفض الإزاحة الخارجية أولاً."),
        p("Compare with the remaining capacity.", "قارن بالسعة المتبقية.")
      ],
      independent: p("Specify five named controls: empty at end, nonempty at end, last byte, one byte beyond the start bound and exact fit. Write expected decisions before compiling fixed callers. Identify which control detects changing <= to <.", "حدّد خمس حالات مسمّاة: فارغ عند النهاية وغير فارغ عندها والبايت الأخير وبداية بعد الحد ببايت واتساع تام. اكتب القرارات المتوقعة قبل ترجمة المستدعين الثابتين وحدّد الحالة التي تكشف تغيير <= إلى <."),
      question: p("With capacity 4 and offset 3, what is the largest valid length?", "لسعة 4 وإزاحة 3 ما أكبر طول صالح؟"),
      answer: "1",
      why: p("One byte remains between offset three and the exclusive end at four.", "يبقى بايت واحد بين الإزاحة ثلاثة والنهاية غير المشمولة عند أربعة.")
    })
  ],
  assessment: {
    id: "assess-c-contract",
    mode: "c-folded",
    title: p("Verify a record reader's contract", "التحقق من عقد قارئ قيود"),
    brief: p("Design the bounded admission function for a fixed-width binary reader before implementing any access. Split its declaration, definition and fixed test callers into separate files. Keep an evidence table for empty, exact-fit, short and excessive-offset requests. Draw where storage ownership begins and ends if you later choose to copy an admitted record.", "صمّم دالة قبول محدودة لقارئ ثنائي ثابت العرض قبل تنفيذ أي وصول. افصل تصريحها وتعريفها ومستدعي الاختبار الثابتين في ملفات منفصلة. احتفظ بجدول أدلة للطلبات الفارغة والتامة والناقصة وذات الإزاحة المفرطة. ارسم أين تبدأ وتنتهي ملكية التخزين إذا اخترت لاحقاً نسخ قيد مقبول."),
    criteria: p("Demonstrate a resolved name after a relocatable link and independently trace each decision. Include the changed result after tightening one comparison. Identify which evidence establishes a link and which establishes the behavior for a fixed input.", "أثبت حل الاسم بعد ربط قابل لإعادة التموضع وتتبّع كل قرار مستقلاً. أدرج النتيجة المتغيّرة بعد تشديد مقارنة وعيّن الدليل المثبت للربط والدليل المثبت للسلوك لمدخل ثابت."),
    example: "int study(void) { unsigned capacity=8, start=7, length=2; if(start>capacity) return 0; return length<=capacity-start; }",
    output: "0",
    prompt: p("For the example, how many bytes remain starting at offset seven?", "في المثال كم بايتاً يبقى بدءاً من الإزاحة سبعة؟"),
    answer: "1",
    reason: p("Capacity minus the validated starting offset is one.", "السعة ناقص إزاحة البداية المتحقق منها تساوي واحداً.")
  }
};
