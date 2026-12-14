import { pair as p } from "./model.js";
import { study } from "./construction.js";
import { cLesson } from "./c-evidence.js";
export const conversion = cLesson({
  id: "c-convert",
  title: p("Distinguish arithmetic width from storage width", "تمييز عرض الحساب عن عرض التخزين"),
  minutes: 25,
  concept: p("A data type constrains which values an object can hold. On this x86-64 Linux target an unsigned char holds 0 through 255 and an int can hold every one of those values. Before ordinary addition the smaller integer therefore promotes to int. Storing the result back into unsigned char converts it again. Recording only the final byte can conceal a larger intermediate count. Identify the arithmetic type and the storage type separately when reviewing a size calculation.", "يقيّد نوع البيانات القيم التي يستوعبها الكائن. في هدف لينكس x86-64 هذا يستوعب unsigned char من صفر إلى 255 ويستوعب int جميع تلك القيم. لذلك يُرقّى العدد الأصغر إلى int قبل الجمع العادي. عند تخزين الناتج في unsigned char يجري تحويله من جديد. قد يخفي تسجيل البايت الأخير وحده عدداً وسيطاً أكبر. عيّن نوع الحساب ونوع التخزين منفصلين عند مراجعة حساب حجم."),
  syntax: p("unsigned char names a nonnegative byte-sized integer type. int wide = raw + 1; preserves the promoted sum here. unsigned char stored = wide; converts to the unsigned type's range; on this target that is a remainder modulo 256. No assumption about signed integer overflow is needed. Return wide or stored to ask a precise measurement question.", "يسمّي unsigned char نوع عدد غير سالب بحجم بايت. تحفظ int wide = raw + 1; المجموع بعد الترقية هنا. تحوّل unsigned char stored = wide; القيمة إلى مجال النوع غير الموقّع أي الباقي بترديد 256 على هذا الهدف. لا حاجة لافتراض شيء عن تجاوز عدد بإشارة. أعد wide أو stored لطرح سؤال قياس دقيق."),
  build (i) {
    const n = i ? 255 : 1;
    return study([
      [
        "unsigned char raw = " + n + ";",
        "Place the input in a byte-sized object.",
        "ضع المدخل في كائن بحجم بايت."
      ],
      [
        "int wide = raw + 1;",
        "Promote the input, then add one using int.",
        "رقِّ المدخل ثم أضف واحداً باستخدام int."
      ],
      ...i === 1 ? [] : [
        [
          "unsigned char stored = wide;",
          "Convert the sum for storage in the narrower type.",
          "حوّل المجموع للتخزين في النوع الأضيق."
        ]
      ],
      [
        i === 1 ? "return wide;" : "return stored;",
        "Return the selected stage of the calculation.",
        "أعد المرحلة المختارة من الحساب."
      ]
    ], [
      "2",
      "256",
      "0"
    ][i], p("For 255 + 1 the mathematical result and the promoted sum are 256. A separate conversion to the eight-bit unsigned destination yields zero.", "لعملية 255 + 1 يكون الناتج الرياضي والمجموع بعد الترقية 256. يعطي التحويل المنفصل إلى وجهة غير موقّعة من ثمانية بتات صفراً."));
  },
  fault: "int study(void) { unsigned char raw = 3; return raw + ; }",
  diagnosis: p("The plus operator needs a right operand. Complete the arithmetic expression before deciding whether assignment narrows its result.", "يحتاج عامل الجمع إلى معامل أيمن. أكمل التعبير الحسابي قبل تحديد هل يضيّق الإسناد نتيجته."),
  task: p("Compute the promoted sum for 255 plus one, store it in unsigned char, then return the stored byte.", "احسب المجموع بعد ترقية 255 زائد واحد وخزّنه في unsigned char ثم أعد البايت المخزّن."),
  starter: "int study(void) {\n    unsigned char raw = 255;\n}",
  hints: [
    p("Use an int for the intermediate result.", "استعمل int للنتيجة الوسيطة."),
    p("Make the conversion a separate assignment.", "اجعل التحويل إسناداً مستقلاً.")
  ],
  independent: p("Choose boundary inputs 254 and 255. Produce two columns of measurements for each, before and after byte storage. Explain why rejecting an excessive count after conversion could lose evidence of excess.", "اختر المدخلين الحديين 254 و255. أنشئ عمودي قياس قبل التخزين البايتي وبعده لكل منهما. علّل لماذا قد يفقد رفض العدد المفرط بعد التحويل دليل الزيادة."),
  question: p("On the stated target, what is the promoted sum before narrowing 255 + 1?", "على الهدف المذكور ما المجموع بعد الترقية وقبل تضييق 255 + 1؟"),
  answer: "256",
  why: p("Both operands participate in representable int arithmetic.", "يشارك المعاملان في حساب int قابل للتمثيل.")
});
export const review = {
  course: "c",
  id: "c-review",
  title: p("Verify a repair against its contract", "التحقق من إصلاح بمقارنته مع عقده"),
  lessons: [
    cLesson({
      id: "c-call-frame",
      title: p("Trace two simultaneously active functions", "تتبّع دالتين نشطتين في الوقت نفسه"),
      minutes: 24,
      simulator: "stack",
      concept: p("A function call temporarily transfers control while its caller remains active. At the language level, a caller's local object can remain alive during a nested call. Passing its address permits a helper to modify it before returning. Draw a frame for each active call and an arrow back to the live object. This accounts for ownership without assuming that any particular compiler used a frame pointer or physically pushed the local variable onto a stack.", "ينقل استدعاء الدالة التحكم مؤقتاً فيما تبقى الدالة المستدعية نشطة. على مستوى اللغة قد يظل كائن المستدعي المحلي حياً أثناء استدعاء متداخل. يتيح تمرير عنوانه للدالة المساعدة تعديله قبل العودة. ارسم إطاراً لكل استدعاء نشط وسهماً يعود إلى الكائن الحي. يفسّر هذا الملكية دون افتراض أن مترجماً معيناً استخدم مؤشّر إطار أو دفع المتغيّر المحلي فعلياً إلى المكدس."),
      syntax: p("void before a helper name means it returns no value. int *target declares a pointer parameter. bump(&count) passes a copy of the address. The expression *target = *target + 1 updates the caller's count. When the helper ends, its pointer parameter expires; the caller's object remains alive until its enclosing block ends.", "تعني void قبل اسم الدالة أنها لا تعيد قيمة. تصرّح int *target بوسيط مؤشّر. تمرّر bump(&count) نسخة من العنوان. يحدّث التعبير *target = *target + 1 عدّاد المستدعي. عند انتهاء الدالة ينتهي عمر وسيط المؤشّر ويبقى كائن المستدعي حياً حتى نهاية كتلته."),
      build (i) {
        const n = [
          1,
          4,
          7
        ][i];
        return study([
          [
            "int count = " + n + ";",
            "The caller owns a live integer.",
            "يملك المستدعي عدداً حيّاً."
          ],
          [
            "bump(&count);",
            "Borrow the address for the duration of one call.",
            "أعِر العنوان مدة استدعاء واحد."
          ],
          [
            "return count;",
            "Inspect the update after control returns.",
            "افحص التحديث بعد عودة التحكم."
          ]
        ], String(n + 1), p("Trace the call in two frames on paper. Then compare with Core's call/return model. An optimizer may fold these fixed calls into constants.", "تتبّع الاستدعاء في إطارين على الورق ثم قارن بنموذج الاستدعاء والعودة في Core. قد يبسّط المحسّن هذه الاستدعاءات الثابتة إلى ثوابت."), [
          [
            "static void bump(int *target) {",
            "Define a helper that borrows a pointer.",
            "عرّف دالة مساعدة تستعير مؤشّراً."
          ],
          [
            "    *target = *target + 1;",
            "Read and update the live integer designated by the pointer.",
            "اقرأ العدد الحي الذي يعيّنه المؤشّر وحدّثه."
          ],
          [
            "}",
            "End this call, returning control to its caller.",
            "أنه هذا الاستدعاء وأعد التحكم إلى المستدعي."
          ]
        ]);
      },
      fault: "static void bump(int *p) { *p = 1; }\nint study(void) { return bump(); }",
      diagnosis: p("The helper requires an address and has no integer return value. Supply a pointer to a live caller-owned integer, call it as a statement, then read the integer separately.", "تحتاج الدالة إلى عنوان وليس لها قيمة إرجاع صحيحة. زوّدها بمؤشّر إلى عدد حي يملكه المستدعي واستدعها كجملة ثم اقرأ العدد منفصلاً."),
      task: p("Start the caller's count at seven, borrow its address once and report the updated caller value.", "ابدأ عدّاد المستدعي بسبعة وأعِر عنوانه مرة واعرض القيمة المحدّثة."),
      starter: "static void bump(int *target) {\n}\nint study(void) {\n}",
      hints: [
        p("The caller must own the integer before the call.", "يجب أن يملك المستدعي العدد قبل الاستدعاء."),
        p("Use & at the call site and * inside the helper.", "استخدم & في موضع الاستدعاء و* داخل الدالة المساعدة.")
      ],
      independent: p("Write two helpers, one taking an integer by value and one taking its address. Apply them to separate caller variables initialized equally. Draw the two frame diagrams and explain the differing outcomes.", "اكتب دالتين إحداهما تستقبل العدد بالقيمة والأخرى بعنوانه. طبّقهما على متغيّرين منفصلين لهما التهيئة نفسها وارسم مخططي الإطارين واشرح اختلاف النتيجة."),
      question: p("Starting at seven and calling bump twice, what caller value survives?", "بدءاً من سبعة وبعد استدعاء bump مرتين ما قيمة المستدعي الباقية؟"),
      answer: "9",
      why: p("Both calls designate the same live integer and increment it once.", "يعيّن الاستدعاءان العدد الحي نفسه ويزيده كل منهما مرة.")
    }),
    cLesson({
      id: "c-patch-controls",
      title: p("Find the first case on which two rules disagree", "تحديد أول حالة تختلف عليها قاعدتان"),
      minutes: 28,
      concept: p("A debugging hypothesis should predict a difference you can observe. Suppose a field accepts counts up to and including four, but a draft validator rejects equality. Comparing only a count of two would let both rules pass. Build controls below, at and above the boundary. Compare the old and corrected decisions for each. A fix that changes a previously valid below-limit input has introduced a regression even if it repairs the boundary.", "ينبغي لفرضية التصحيح أن تتنبّأ بفرق يمكن مشاهدته. افترض حقلاً يقبل الأعداد حتى أربعة شاملة لكن مدقّقاً أولياً يرفض التساوي. فحص العدد اثنين وحده ينجح مع القاعدتين. ابنِ حالات ضابطة أسفل الحد وعنده وفوقه وقارن قرارَي القاعدة القديمة والمصحّحة لكل منها. إذا غيّر التصحيح مدخلاً صالحاً سابقاً دون الحد فهو تراجع حتى لو أصلح الحالة الحدية."),
      syntax: p("Two static helper functions express the old rule and the specified rule independently. The != operator yields one for different decisions and zero when they agree. Pin a single input in study so Clang can reveal the constant disagreement indicator. A zero means agreement on this input; it cannot establish correctness on untested inputs.", "تعبّر دالتان مساعدتان محليتان عن القاعدة القديمة والقاعدة المحدّدة استقلالاً. ينتج != واحداً للقرارين المختلفين وصفراً عند اتفاقهما. ثبّت مدخلاً واحداً في study ليكشف Clang مؤشر الاختلاف الثابت. يدلّ الصفر على اتفاق في هذا المدخل ولا يثبت الصحة للمدخلات غير المفحوصة."),
      build (i) {
        const n = [
          3,
          4,
          5
        ][i];
        return study([
          [
            "int count = " + n + ";",
            "Hold the input constant between implementations.",
            "ثبّت المدخل بين التنفيذين."
          ],
          [
            "return previous(count) != corrected(count);",
            "Return one only if the two decisions differ.",
            "أعد واحداً فقط عند اختلاف القرارين."
          ]
        ], [
          "0",
          "1",
          "0"
        ][i], p("Write separate columns for the stated requirement, the old decision and the corrected decision. Use the requirement to judge a disagreement.", "اكتب أعمدة منفصلة للمتطلب المعلن والقرار القديم والقرار المصحح. استخدم المتطلب لتقييم الاختلاف."), [
          [
            "static int previous(int n) { return n < 4; }",
            "The earlier rule omits the equality case.",
            "تغفل القاعدة السابقة حالة التساوي."
          ],
          [
            "static int corrected(int n) { return n <= 4; }",
            "The repaired predicate includes the specified boundary.",
            "يشمل الشرط المصحّح الحدّ المحدّد."
          ]
        ]);
      },
      fault: "int study(void) { return previous(4) != corrected(4); }",
      diagnosis: p("These helper names have no declarations in this source. A failed build is not a verdict on the proposed fix. Define the alternatives first and then compare their decisions under identical inputs.", "لا توجد تصريحات للدالتين في هذا المصدر. فشل البناء ليس حكماً على التصحيح المقترح. عرّف البديلين أولاً ثم قارن قراريهما بمدخلات متطابقة."),
      task: p("Construct the matched comparison at five, a case that the edit must preserve. Supply a separate input that distinguishes the versions.", "أنشئ المقارنة المضبوطة عند خمسة وهي حالة يجب أن يحفظها التعديل، وقدّم مدخلاً آخر يميّز النسختين."),
      starter: "static int previous(int n) { return n < 4; }\n",
      hints: [
        p("Do not change the input between calls.", "لا تغيّر المدخل بين الاستدعاءين."),
        p("Compare the two returned decisions, not the two source strings.", "قارن القرارين المعادين لا نصّي المصدر.")
      ],
      independent: p("Repair a minimum-length predicate whose intended boundary is inclusive. Design controls that test both the repair and preservation. Write a short technical note separating requirement, hypothesis, build evidence and remaining uncertainty.", "أصلح شرط طول أدنى حدّه المقصود شامل. صمّم ضوابط تختبر الإصلاح والحفظ معاً. اكتب مذكرة تميّز المتطلب والفرضية ودليل البناء وما بقي غير محسوم."),
      question: p("Among 3, 4 and 5, for how many inputs do the published rules differ?", "بين المدخلات 3 و4 و5 لكم مدخل تختلف القاعدتان المنشورتان؟"),
      answer: "1",
      why: p("The inclusive rule changes equality only.", "تغيّر القاعدة الشاملة حالة التساوي وحدها.")
    })
  ],
  assessment: {
    id: "assess-c-review",
    mode: "c-folded",
    title: p("Deliver a patch-verification note", "تسليم مذكرة تحقق من تصحيح"),
    brief: p("Choose a size rule for a small format you design. State the accepted interval, produce one incorrect predicate and a corrected predicate, and construct a test matrix that distinguishes them. Include the source, precise inputs, compiler identity, original and corrected observations and a remaining limitation. Keep the experiment at the level of safe decisions.", "اختر قاعدة حجم لصيغة صغيرة تصمّمها. حدّد المجال المقبول واكتب شرطاً خاطئاً وآخر مصححاً ثم ابنِ مصفوفة اختبارات تميّزهما. أرفق المصدر والمدخلات الدقيقة وهوية المترجم والمشاهدات الأصلية والمصحّحة وحدّاً باقياً للتجربة. أبقِ التجربة على مستوى القرارات الآمنة."),
    criteria: p("The report must show a distinguishing control and a preserved control, explain equality and directly link each conclusion to a measured constant or a labelled source-level prediction.", "يجب أن يعرض التقرير حالة ضابطة فاصلة وأخرى محفوظة ويشرح التساوي ويربط كل استنتاج بثابت مقاس أو توقّع مصدري موسوم."),
    example: "static int ok(int n) { return n >= 2; }\nint study(void) { return ok(2); }",
    output: "1",
    prompt: p("For the sample, which input is accepted by >= 2 but rejected by > 2?", "في المثال أي مدخل تقبله >= 2 وترفضه > 2؟"),
    answer: "2",
    reason: p("At equality the inclusive and exclusive minima differ.", "يختلف الحدّان الأدنيان الشامل وغير الشامل عند التساوي.")
  }
};
