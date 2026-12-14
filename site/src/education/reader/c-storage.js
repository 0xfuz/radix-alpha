import { pair as p } from "./model.js";
import { study } from "./construction.js";
import { cLesson } from "./c-evidence.js";
export const storage = {
  course: "c",
  id: "c-storage",
  title: p("Inspect storage without guessing its shape", "فحص التخزين دون تخمين شكله"),
  lessons: [
    cLesson({
      id: "c-array",
      title: p("Count array elements in their defining scope", "عدّ عناصر المصفوفة في نطاق تعريفها"),
      minutes: 24,
      concept: p("A sequence of readings needs both storage and a reliable bound. An array places elements of one type consecutively. Index zero selects the first element; the final valid index is one less than the number of elements. sizeof measures storage in C bytes. Dividing the size of the whole array by the size of one element recovers the count while the actual array type is visible. A helper receiving only an address needs the count separately.", "يتطلّب تسلسل القراءات مساحة وحدّاً موثوقاً. تضع المصفوفة عناصر من نوع واحد متتابعة. يختار الفهرس صفر العنصر الأول وآخر فهرس صالح أقل بواحد من عدد العناصر. تقيس sizeof التخزين ببايتات C. تعيد قسمة حجم كامل المصفوفة على حجم عنصر عدد العناصر حيث يظهر نوع المصفوفة الفعلي. تحتاج الدالة التي تتلقى عنواناً وحده إلى العدد بصورة منفصلة."),
      syntax: p("int data[] = {2, 9}; lets the initializer determine the number of elements. Square brackets after data select an index. sizeof data measures the array; sizeof data[0] measures one element's type. The slash performs division. The small quotient in our examples fits the function's int result.", "تدع int data[] = {2, 9}; القيم الأولية تحدّد العدد. تختار الأقواس المربعة بعد data فهرساً. تقيس sizeof data المصفوفة وsizeof data[0] نوع عنصر واحد. تنفّذ الشرطة المائلة القسمة. يتّسع نوع نتيجة الدالة int لحاصل القسمة الصغير هنا."),
      build (i) {
        const items = [
          "9",
          "2, 9",
          "2, 9, 2"
        ][i];
        return study([
          [
            "int data[] = {" + items + "};",
            "Lay out one slot per initializer, even for repeated values.",
            "خصّص موضعاً لكل قيمة ابتدائية حتى المكرّرة."
          ],
          [
            "return sizeof data / sizeof data[0];",
            "Divide a byte count by bytes per element; the units cancel.",
            "اقسم عدد البايتات على البايتات لكل عنصر فتختزل الوحدات."
          ]
        ], String(i + 1), p("Draw adjacent boxes, then label each box with its index. Counting distinct values would answer a different question.", "ارسم صناديق متجاورة واكتب فهرس كل صندوق. عدّ القيم المميّزة يجيب عن سؤال آخر."));
      },
      fault: "int study(void) { int data[] = {2, 9}; return data[]; }",
      diagnosis: p("Empty brackets may let an initializer complete a declaration. A subscript used to read an element requires an index expression.", "تتيح الأقواس الفارغة للمهيّئ إتمام تصريح، لكن قراءة عنصر بالفهرسة تتطلّب تعبير فهرس."),
      task: p("Count the elements of {2,9,2} without hardcoding three.", "احسب عناصر {2,9,2} دون تثبيت العدد ثلاثة في الحساب."),
      starter: "int study(void) {\n    int data[] = {2, 9, 2};\n}",
      hints: [
        p("Measure the entire object first.", "قِس الكائن كله أولاً."),
        p("Use the same array name for the divisor's element.", "استعمل اسم المصفوفة نفسها لعنصر المقسوم عليه.")
      ],
      independent: p("Write a counted loop summing a local array. Demonstrate that adding one initializer changes the sum without editing the loop limit. Submit an index and running-total table.", "اكتب حلقة تجمع مصفوفة محلية. أثبت أن إضافة قيمة أولية تغيّر المجموع دون تعديل حد الحلقة وسلّم جدول الفهرس والمجموع المتتابع."),
      question: p("For four elements, what is the last valid index?", "لأربعة عناصر ما آخر فهرس صالح؟"),
      answer: "3",
      why: p("The positions are zero, one, two and three.", "المواضع صفر وواحد واثنان وثلاثة.")
    }),
    cLesson({
      id: "c-string",
      title: p("Locate the end of a C string", "تحديد نهاية سلسلة في C"),
      minutes: 25,
      concept: p("A C string ends at the first character with value zero. This is a convention for interpreting storage, distinct from the total capacity of the array. A fixed-width field in a binary record may legitimately contain a zero byte and more data after it. Keep the storage bound with the observation before deciding whether to interpret it as text.", "تنتهي سلسلة C عند أول محرف قيمته صفر. هذه قاعدة لتفسير التخزين تختلف عن السعة الكلية للمصفوفة. قد يحوي حقل ثابت العرض في سجل ثنائي بايتاً صفرياً تليه بيانات صحيحة. احفظ حدّ التخزين مع المشاهدة قبل تقرير تفسيرها كنص."),
      syntax: p("char stores a character unit. Double quotes create a character sequence with a final zero included by C. In a quoted literal, backslash-zero writes an additional zero inside it. Single quotes around one letter denote that character. && means both tests must hold and evaluates its left side first; only then may the right side read the indexed character.", "تخزّن char وحدة محرف. ينشئ الاقتباسان المزدوجان سلسلة تضيف C صفراً في نهايتها. داخلها تكتب الشرطة العكسية متبوعة بصفر صفراً إضافياً. يرمز الاقتباسان المفردان حول حرف إلى ذلك المحرف. تعني && وجوب تحقق الاختبارين وتقيّم الأيسر أولاً، وعند نجاحه فقط يقرأ الأيمن المحرف المفهرس."),
      build (i) {
        const value = [
          "A",
          "AB",
          "A\\0B"
        ][i];
        return study([
          [
            'char tag[] = "' + value + '";',
            "Allocate characters including the final zero.",
            "خصّص المحارف بما فيها الصفر الختامي."
          ],
          [
            "int i = 0;",
            "Begin at the first stored unit.",
            "ابدأ عند أول وحدة مخزنة."
          ],
          [
            "while (i < (int)sizeof tag && tag[i] != 0) {",
            "First prove index validity, then stop on the first zero. The cast converts this small size to int.",
            "أثبت صلاحية الفهرس أولاً ثم توقّف عند الصفر الأول. يحوّل التحويل الصريح هذا الحجم الصغير إلى int."
          ],
          [
            "    i = i + 1;",
            "Advance past a known nonzero character.",
            "تقدّم بعد محرف معلوم أنه غير صفري."
          ],
          [
            "}",
            "Retest at the new position.",
            "أعد الاختبار في الموضع الجديد."
          ],
          [
            "return i;",
            "Return character count before the first zero.",
            "أعد عدد المحارف قبل الصفر الأول."
          ]
        ], String([
          1,
          2,
          1
        ][i]), p("Mark the first zero on your storage drawing. Later bytes still occupy space even when this reader stops.", "علّم الصفر الأول على رسم التخزين. تظل البايتات اللاحقة تشغل مساحة رغم توقف القارئ."));
      },
      fault: 'int study(void) { char tag[] = "AB; return 0; }',
      diagnosis: p("The source string is missing a closing quote. Fix the punctuation in source before reasoning about the terminator in storage. They are different boundaries.", "يفتقد النص المصدري اقتباس الإغلاق. أصلح ترقيم المصدر قبل الاستدلال على نهاية السلسلة في الذاكرة فهما حدّان مختلفان."),
      task: p("Find the prefix length of A, an embedded zero, then B. Check capacity separately using sizeof.", "أوجد طول بادئة A ثم صفر داخلي ثم B، وافحص السعة بصورة مستقلة باستعمال sizeof."),
      starter: 'int study(void) {\n    char tag[] = "A\\0B";\n}',
      hints: [
        p("Start at index zero.", "ابدأ من الفهرس صفر."),
        p("Place the bound check to the left of &&.", "ضع فحص الحد يسار &&.")
      ],
      independent: p("Design a record containing an empty text prefix and two later data bytes. Supply both the storage length and the text length, explaining which report preserves all evidence.", "صمّم قيداً ببادئة نصية فارغة وبايتَي بيانات لاحقين. أعطِ طول التخزين وطول النص واشرح التقرير الذي يحفظ كل الأدلة."),
      question: p('How many character slots does the array initialized by "A\\0B" contain?', 'كم موضع محرف تحتوي المصفوفة المهيّأة بالنص "A\\0B"؟'),
      answer: "4",
      why: p("A, the embedded zero, B and the automatically appended final zero occupy four slots.", "تشغل A والصفر الداخلي وB والصفر النهائي المضاف تلقائياً أربعة مواضع.")
    }),
    cLesson({
      id: "c-pointer",
      title: p("Follow an address to a live object", "تتبّع عنوان إلى كائن حي"),
      minutes: 24,
      concept: p("A pointer is a value that can designate an object. Think of a reading stored in one box and a pointer in another box with an arrow to the reading. Copying the pointer copies the route to the same object. Reading through the route observes the object's current value. It gives no permission to inspect neighboring storage. An actual numeric address is unnecessary for this reasoning and may differ between runs.", "المؤشّر قيمة تستطيع تعيين كائن. تخيّل قراءة في صندوق ومؤشّراً في صندوق آخر بسهم نحو القراءة. ينسخ نسخ المؤشّر الطريق إلى الكائن نفسه. تعرض القراءة عبر الطريق قيمة الكائن الحالية ولا تمنح إذناً بفحص التخزين المجاور. لا يلزم عنوان عددي فعلي لهذا الاستدلال وقد يختلف بين التشغيلات."),
      syntax: p("In int *view, the star declares a pointer to int. The ampersand in &reading takes the address of that object. In the expression *view the star follows the pointer. When *view is placed to the left of assignment, the write updates its designated integer. Only follow pointers to live objects of the proper type.", "تصرّح النجمة في int *view بمؤشّر إلى int. تأخذ علامة & في &reading عنوان الكائن. وتتبع النجمة المؤشّر في التعبير *view. إذا وُضع *view يسار إسناد تحدّث الكتابة العدد الذي يعيّنه. لا تتبع إلا مؤشّرات إلى كائنات حيّة من النوع المناسب."),
      build (i) {
        const delta = [
          0,
          2,
          4
        ][i];
        return study([
          [
            "int reading = 3;",
            "Create the object to observe.",
            "أنشئ الكائن المراد رصده."
          ],
          [
            "int *view = &reading;",
            "Store an arrow to that same object.",
            "خزّن سهماً نحو ذلك الكائن نفسه."
          ],
          [
            "*view = *view + " + delta + ";",
            "Read the target, add the increment and write back through the arrow.",
            "اقرأ الهدف وأضف الزيادة واكتب إليه عبر السهم."
          ],
          [
            "return reading;",
            "Read the original object by its name.",
            "اقرأ الكائن الأصلي باسمه."
          ]
        ], String(3 + delta), p("There is one measured integer throughout. The arrow has not moved when its target value changes.", "يبقى عدد مقاس واحد طوال التجربة. لا يتحرّك السهم حين تتغيّر قيمة هدفه."));
      },
      fault: "int study(void) { int reading = 3; return *reading; }",
      diagnosis: p("The operand of unary * here is an integer, not a pointer. Trace its declaration before selecting an operation. Use reading directly or create an actual pointer using &.", "معامل * الأحادية هنا عدد وليس مؤشّراً. تتبّع التصريح قبل اختيار العملية. استعمل reading مباشرة أو أنشئ مؤشّراً فعلياً باستخدام &."),
      task: p("Point to a reading of three. Increase it by four through the pointer and report through the original name.", "أشِر إلى قراءة ثلاثة وزدها أربعة عبر المؤشّر واعرضها من خلال الاسم الأصلي."),
      starter: "int study(void) {\n    int reading = 3;\n}",
      hints: [
        p("Use & once to form the pointer.", "استعمل & مرة لتكوين المؤشّر."),
        p("Assign through *view.", "أسند عبر *view.")
      ],
      independent: p("Create two readings and redirect the same pointer from the first to the second before writing. Report both values and draw the arrow just before the write.", "أنشئ قراءتين ووجّه المؤشّر نفسه من الأولى إلى الثانية قبل الكتابة. اعرض القيمتين وارسم السهم قبل الكتابة مباشرة."),
      question: p("If view points to reading and *view is assigned 12, what value does reading have?", "إذا أشار view إلى reading وأُسندت 12 إلى *view فما قيمة reading؟"),
      answer: "12",
      why: p("Both expressions designate one object.", "يعيّن التعبيران كائناً واحداً.")
    }),
    cLesson({
      id: "c-struct",
      title: p("Lay out named fields in a structure", "تخطيط الحقول المسمّاة في بنية"),
      minutes: 26,
      concept: p("A structure groups different fields while retaining storage for each. Use it to represent one observation with a tag and a count. C preserves declaration order for these ordinary members, but may insert padding to meet alignment requirements. Alignment restricts where an object of a type can start. A wire format needs its own explicit offsets: the compiler's in-memory layout belongs to a particular target.", "تجمع البنية حقولاً مختلفة مع الاحتفاظ بتخزين لكل واحد. مثّل بها مشاهدة لها وسم وعدد. تحافظ C على ترتيب التصريح لهذه الأعضاء العادية لكنها قد تضيف حشواً لتلبية متطلبات المحاذاة. تقيّد المحاذاة موضع بداية كائن من نوع معين. يحتاج تنسيق الملف إلى إزاحات صريحة لأن تخطيط المترجم في الذاكرة يخص هدفاً معيّناً."),
      syntax: p("struct Row { ... }; declares a structure type and its named fields. A dot selects a member of an object. The standard header stddef.h supplies offsetof, a macro taking a structure type and member name and yielding a byte offset. #include brings the declaration text into this source. Here the reference x86-64 Linux target aligns an int on four bytes.", "تصرّح struct Row { ... }; بنوع بنية وحقولها المسمّاة. تختار النقطة عضواً من كائن. توفّر الترويسة القياسية stddef.h الماكرو offsetof الذي يأخذ نوع البنية واسم عضو ويعطي إزاحة بالبايت. تُدخل #include نص الترويسة في المصدر. يحاذي هدف لينكس x86-64 المرجعي int عند مضاعفات أربعة بايتات."),
      build (i) {
        const expr = [
          "offsetof(struct Row, tag)",
          "offsetof(struct Row, count)",
          "sizeof(struct Row)"
        ][i];
        return study([
          [
            "return " + expr + ";",
            "Ask the compiler for this layout measurement.",
            "اطلب من المترجم قياس التخطيط هذا."
          ]
        ], [
          "0",
          "4",
          "8"
        ][i], p("On the reference target, tag occupies byte 0, padding spans 1–3, and count begins at 4. Do not assign meaning to padding.", "في الهدف المرجعي يشغل tag البايت صفر والحشو من 1 إلى 3 ويبدأ count عند 4. لا تنسب للحشو معنى."), [
          [
            "#include <stddef.h>",
            "Make offsetof available.",
            "أتِح offsetof."
          ],
          [
            "struct Row {",
            "Start the type description.",
            "ابدأ وصف النوع."
          ],
          [
            "    char tag;",
            "Reserve one character field.",
            "احجز حقل محرف واحد."
          ],
          [
            "    int count;",
            "Declare the integer after it.",
            "صرّح بالعدد بعده."
          ],
          [
            "};",
            "Finish the type declaration.",
            "أنه التصريح بالنوع."
          ]
        ]);
      },
      fault: "struct Row { int count; };\nint study(void) { struct Row r = {3}; return r.size; }",
      diagnosis: p("Member lookup fails because Row declares count only. Match the exact field name. An offset guessed from a different structure cannot fix the type mismatch.", "يفشل البحث عن العضو لأن Row تصرّح بـcount وحده. طابق اسم الحقل بدقة. لا تصلح إزاحة مخمّنة من بنية أخرى عدم تطابق النوع."),
      task: p("Measure the size of the entire Row and separately predict the offset of count.", "قِس حجم Row كاملاً وتنبّأ على حدة بإزاحة count."),
      starter: "struct Row { char tag; int count; };\nint study(void) {\n}",
      hints: [
        p("Include the struct keyword when naming the type.", "أدرج كلمة struct عند تسمية النوع."),
        p("Use sizeof for the whole object.", "استعمل sizeof للكائن كله.")
      ],
      independent: p("Add a second char before the integer. Measure both offsets and the overall size, then explain why one extra field need not add one to the total.", "أضف char ثانية قبل العدد. قِس الإزاحتين والحجم الكلي ثم علّل لماذا لا يلزم أن يزيد الحقل الإضافي الحجم بمقدار واحد."),
      question: p("In the measured layout, how many padding bytes precede count after tag?", "في التخطيط المقاس كم بايت حشو يقع بعد tag وقبل count؟"),
      answer: "3",
      why: p("The one-byte tag ends before offset one and count starts at four.", "ينتهي الوسم ذو البايت الواحد قبل الإزاحة واحد ويبدأ count عند أربعة.")
    }),
    cLesson({
      id: "c-union",
      title: p("Use one storage region for alternatives", "استخدام مساحة تخزين واحدة لبدائل"),
      minutes: 24,
      concept: p("A union lets several member names describe storage beginning at the same location. It suits an observation whose payload has one of several interpretations. Writing one member does not preserve earlier independent values for the others. A program normally keeps a separate tag recording which interpretation it chose. For predictable evidence, use the same member for the read and its preceding write.", "يتيح الاتحاد لعدة أسماء أعضاء وصف تخزين يبدأ في الموقع نفسه. يناسب مشاهدة تكون حمولتها ذات تفسير واحد من عدة تفسيرات. لا تحفظ الكتابة في عضو قيماً سابقة مستقلة لبقية الأعضاء. يحتفظ البرنامج عادة بوسم منفصل يحدد التفسير المختار. للحصول على دليل واضح اقرأ العضو نفسه الذي كُتب آخر مرة."),
      syntax: p("union Sample introduces a type. Here number is an int and code is a char. The dot selects which member to write or read. A union must be large enough and suitably aligned for each of its members, with possible padding. Summing member widths would measure a different design.", "تُدخل union Sample نوعاً. هنا number من نوع int وcode من نوع char. تختار النقطة أي عضو يُكتب أو يُقرأ. يجب أن يتّسع الاتحاد لكل عضو وأن يلائم محاذاته مع احتمال وجود حشو. جمع عروض الأعضاء يحسب تصميماً مختلفاً."),
      build (i) {
        const n = [
          2,
          6,
          9
        ][i];
        return study([
          [
            "union Sample item;",
            "Reserve a single union object.",
            "احجز كائن اتحاد واحداً."
          ],
          [
            "item.code = 'A';",
            "First choose the character interpretation.",
            "اختر أولاً تفسير المحرف."
          ],
          [
            "item.number = " + n + ";",
            "Replace the payload using the integer member.",
            "استبدل الحمولة باستعمال العضو العددي."
          ],
          [
            "return item.number;",
            "Read the member most recently written.",
            "اقرأ آخر عضو جرت الكتابة فيه."
          ]
        ], String(n), p("Draw two labels on one storage box. After the second write the evidence is an integer observation.", "ارسم تسميتين لصندوق تخزين واحد. بعد الكتابة الثانية يكون الدليل مشاهدة عدد صحيح."), [
          [
            "union Sample { int number; char code; };",
            "Both members start at offset zero.",
            "يبدأ العضوان عند الإزاحة صفر."
          ]
        ]);
      },
      fault: "union Sample { int number; char code; };\nint study(void) { struct Sample x; return sizeof x; }",
      diagnosis: p("The tag was defined with union. Naming it as a struct describes the wrong kind of type. Repair the declaration rather than guessing a byte width.", "عُرِّف الاسم باستعمال union. تسميته struct تطلب نوعاً آخر. أصلح التصريح بدلاً من تخمين عرض بالبايت."),
      task: p("Store a character first, then the number nine in the same union. Report the last integer.", "خزّن محرفاً أولاً ثم العدد تسعة في الاتحاد نفسه واعرض آخر عدد."),
      starter: "union Sample { int number; char code; };\nint study(void) {\n}",
      hints: [
        p("Construct one object.", "أنشئ كائناً واحداً."),
        p("Read the same member that received nine.", "اقرأ العضو نفسه الذي تلقّى تسعة.")
      ],
      independent: p("Design a struct that pairs a separate numeric tag with the union. Write two fixed observations and select the matching member using the tag before reporting. Explain why the union alone cannot record which choice was made.", "صمّم بنية تجمع وسماً عددياً منفصلاً بالاتحاد. اكتب مشاهدتين ثابتتين واختر العضو المطابق حسب الوسم قبل العرض. علّل لماذا لا يسجّل الاتحاد وحده الخيار الذي استُخدم."),
      question: p("At what byte offset within the union does the number member begin?", "عند أي إزاحة بايت داخل الاتحاد يبدأ العضو number؟"),
      answer: "0",
      why: p("The alternatives share their starting address.", "تشترك البدائل في عنوان البداية.")
    })
  ],
  assessment: {
    id: "assess-c-storage",
    mode: "c-folded",
    title: p("Publish an object-layout inspection sheet", "إعداد ورقة فحص تخطيط كائن"),
    brief: p("Design a tag-and-count observation plus a separate fixed-width character field. Build a table of member offsets, object sizes, character capacity and first-zero position. Write a second source with two members reordered. Predict which columns can change and measure them on the same compiler target.", "صمّم مشاهدة بوسم وعدد مع حقل محارف منفصل ثابت العرض. ابنِ جدول إزاحات الأعضاء وأحجام الكائنات وسعة المحارف وموضع أول صفر. اكتب مصدراً ثانياً بترتيب عضوين معكوس. تنبّأ بالأعمدة القابلة للتغير وقِسها على هدف المترجم نفسه."),
    criteria: p("Give source, compiler target, two drawings to scale and independently calculated expectations. Label target-dependent padding and justify each array index that is read.", "قدّم المصدر وهدف المترجم ورسمين بمقياس واحد وتوقعات محسوبة بصورة مستقلة. سمِّ الحشو المعتمد على الهدف وعلّل كل فهرس تُقرأ قيمته."),
    example: "struct Mark { char tag[3]; int count; };\nint study(void) { return sizeof(struct Mark); }",
    output: "8",
    prompt: p("On this reference target, if an int begins at offset four and occupies four bytes, what is its last occupied byte offset?", "على هذا الهدف المرجعي إذا بدأ int عند الإزاحة أربعة وشغل أربعة بايتات فما آخر إزاحة يشغلها؟"),
    answer: "7",
    reason: p("The occupied offsets are four through seven inclusive.", "الإزاحات المشغولة من أربعة إلى سبعة شاملة.")
  }
};
