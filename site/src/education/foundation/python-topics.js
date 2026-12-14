import { pair as p } from "./chapter.js";
import { example, lesson } from "./python-unit.js";
function demo(title, output, why, ...rows) {
  return example(title, rows.map((r)=>r[0]).join("\n"), output, why, ...rows.map(([, en, ar])=>p(en, ar)));
}
const tutorial = "https://docs.python.org/3/tutorial/";
const flow = tutorial + "controlflow.html";
const classes = tutorial + "classes.html";
const numbers = lesson({
  id: "numbers",
  original: "learn-types",
  reference: tutorial + "introduction.html#numbers",
  title: p("Numbers for counting and measuring", "الأعداد للعدّ والقياس"),
  lead: p("A box contains twelve bottles. Each bottle holds half a litre. The count must be whole, but the volume can have a fractional part. How do you tell Python which kind of number you mean?", "في صندوق اثنتا عشرة زجاجة، سعة كل منها نصف لتر. عدد الزجاجات صحيح، أما السعة فقد تتضمن كسراً. كيف تحدّد لبايثون نوع العدد الذي تقصده؟"),
  term: p("Integer and floating-point literals", "كتابة الأعداد الصحيحة والعشرية"),
  definition: p("A literal is a value written directly in your program. Digits such as `12` make an integer (`int`). Include a decimal point, as in `12.0`, and Python makes a floating-point number (`float`), even when the fractional part is zero.", "القيمة الحرفية هي قيمة تكتبها مباشرة في البرنامج. تعطي الأرقام مثل `12` عدداً صحيحاً من نوع `int`. عند كتابة نقطة عشرية كما في `12.0` تنشئ بايثون عدداً من نوع `float` حتى لو كان الجزء الكسري صفراً."),
  explain: [
    p("Use `*` for multiplication. Combining an integer and a float this way gives a float. In `1.5e2` the letter e means ‘multiply by ten raised to this power’. Two factors of ten give 150.0. This is another way to write a float.", "تدلّ النجمة `*` على الضرب. يعطي ضرب عدد صحيح في عدد عشري نتيجة من نوع `float`. يشير الحرف e في `1.5e2` إلى الضرب في عشرة مرفوعة للأسّ المكتوب بعده. نضرب هنا في عشرة مرتين فنحصل على 150.0."),
    p("Python integers can grow as memory permits. Floats have limited precision. They usually use powers of two, so a half is exact but a tenth is approximate, just as a third needs endless digits in decimal. For exact counts of cents, store whole cents.", "تتّسع أعداد بايثون الصحيحة بقدر ما تسمح الذاكرة. أمّا دقّة الأعداد العشرية فمحدودة. تستعمل عادة قوى الاثنين فتمثّل النصف بدقّة، وتقرّب العُشر كما نقرّب الثلث عند كتابته بخانات عشرية محدودة. لحساب النقود بدقّة عُدّ أصغر وحدة نقدية بأعداد صحيحة.")
  ],
  examples: [
    demo(p("Volume of a box", "سعة الصندوق"), "6.0", p("The result retains the float type.", "تبقى النتيجة من نوع float."), [
      "bottles = 12",
      "Count whole bottles.",
      "عدّ الزجاجات الكاملة."
    ], [
      "litres = 0.5",
      "Record the volume per bottle.",
      "سجّل سعة الزجاجة الواحدة."
    ], [
      "print(bottles * litres)",
      "Display their total volume.",
      "اعرض السعة الإجمالية."
    ]),
    demo(p("Read a scale", "اقرأ مقياساً"), "150.0 150", p("Both expressions denote the same quantity. Their types differ.", "للتعبيرين القيمة العددية نفسها ويختلف نوعاهما."), [
      "distance = 1.5e2",
      "Move the decimal point two places right.",
      "حرّك النقطة العشرية خانتين إلى اليمين."
    ], [
      "print(distance, 150)",
      "Compare the two printed forms.",
      "قارن طريقة عرض العددين."
    ])
  ],
  mistake: p("Writing 1,5 inside print supplies two arguments. Use 1.5 for one and a half.", "تعطي كتابة 1,5 داخل print وسيطين. اكتب 1.5 للتعبير عن واحد ونصف."),
  guided: p("Change 0.5 to 1, then to 1.0. Check the result with type().", "بدّل 0.5 إلى 1 ثم 1.0. افحص نوع الناتج باستخدام type()."),
  independent: p("Calculate the volume of eight 0.25 litre cups. Repeat in whole millilitres and explain the two output types.", "احسب سعة ثمانية أكواب سعة كل منها 0.25 لتر. أعد الحساب بالملّيلتر الصحيح واشرح نوعَي الناتج."),
  hint: p("A quarter litre is 250 millilitres.", "ربع لتر يساوي 250 ملّيلتراً."),
  summary: p("Choose a representation using the unit and the precision you need.", "اختر التمثيل وفق وحدة القياس والدقة التي تحتاجها.")
});
const booleans = lesson({
  id: "booleans",
  original: "learn-types",
  reference: "https://docs.python.org/3/library/stdtypes.html#truth-value-testing",
  title: p("Booleans and truth tests", "القيم المنطقية واختبار الصدق"),
  lead: p("An answer can be a quantity, or it can be a decision. A form may ask how many seats remain and whether there is room for two. Keep those answers distinct.", "قد تكون الإجابة كمية أو قراراً. قد يسأل نموذج الحجز عن عدد المقاعد المتبقية وعمّا إذا كان يتّسع لشخصين. ميّز بين الإجابتين."),
  term: p("Boolean value", "القيمة المنطقية"),
  definition: p("The type `bool` has two values, `True` and `False`. Write them with capital initials and without quotes. A comparison asks a question and produces an answer that you can name or print.", "لنوع `bool` قيمتان هما `True` و`False`. ابدأ كلّاً منهما بحرف كبير ودون علامتي اقتباس. تطرح المقارنة سؤالاً وتعطي إجابة يمكنك تسميتها أو طباعتها."),
  explain: [
    p("Read `>=` as ‘at least’. The equals sign here includes the boundary. In `room = seats >= 2` the comparison takes place first. The single `=` then assigns that result. Use `==` to ask if two values are equal.", "اقرأ `>=` بمعنى «على الأقل». تُدخل علامة المساواة هنا الحدّ نفسه في المقارنة. في `room = seats >= 2` تحدث المقارنة أوّلاً ثم تسند `=` المفردة النتيجة. استخدم `==` للسؤال عن التساوي."),
    p("Calling `bool(value)` asks how a value behaves in a condition. Zero and empty text are false. A nonempty string is true even when it spells a negative answer. To interpret a word, compare its content explicitly.", "يبيّن `bool(value)` كيف تُعامل القيمة في شرط. الصفر والنص الفارغ يعطيان نتيجة خاطئة، وأيّ نص غير فارغ يعطي نتيجة صحيحة حتى لو كانت الكلمة تعبّر عن النفي. لفهم الإجابة المكتوبة قارن المحتوى صراحةً.")
  ],
  examples: [
    demo(p("Include the last two seats", "احتساب آخر مقعدين"), "True", p("Exactly two seats satisfy the minimum.", "يحقّق مقعدان الحدّ الأدنى تماماً."), [
      "seats = 2",
      "Store a count.",
      "احفظ العدد."
    ], [
      "room = seats >= 2",
      "Ask whether two will fit.",
      "تحقّق من وجود مقعدين على الأقل."
    ], [
      "print(room)",
      "Display the decision.",
      "اعرض القرار."
    ]),
    demo(p("Presence or permission?", "هل وُجدت إجابة أم مُنحت الموافقة؟"), "True False", p("Only the second test checks agreement.", "الاختبار الثاني وحده يتحقّق من الموافقة."), [
      'reply = "no"',
      "Record two characters.",
      "سجّل حرفين."
    ], [
      'print(bool(reply), reply == "yes")',
      "Test presence, then exact wording.",
      "اختبر وجود نص، ثم طابق الكلمة كاملة."
    ])
  ],
  mistake: p("Lowercase true is read as a name and may raise NameError. Use True.", "تُقرأ true اسماً وقد ينتج الخطأ NameError. اكتب True."),
  guided: p("Try one, two and three seats. Replace >= with > and find the one changed answer.", "جرّب مقعداً ثم مقعدين ثم ثلاثة. بدّل >= إلى > وحدّد الإجابة التي تغيّرت."),
  independent: p("Print two decisions for an empty label, a space and the word ready. Is any text present? Is the exact label ready?", "اطبع قرارين لكلّ من النص الفارغ والمسافة وكلمة ready. هل يوجد نص؟ وهل يطابق الكلمة ready تماماً؟"),
  hint: p("A space counts as a character.", "تُعدّ المسافة محرفاً."),
  summary: p("A truth test and an equality comparison answer different questions.", "يجيب اختبار الصدق واختبار التساوي عن سؤالين مختلفين.")
});
const match = lesson({
  id: "match",
  original: "learn-branch",
  reference: flow + "#match-statements",
  title: p("Choose a case with match", "اختيار حالة باستخدام match"),
  lead: p("A lamp reports a colour. Green permits movement, red requires a stop and an unfamiliar colour needs a check. One observation drives several alternatives.", "يشير مصباح بلون واحد. يسمح الأخضر بالحركة، ويفرض الأحمر التوقّف، ويتطلّب أي لون غير مألوف الفحص. كيف نختار من عدّة احتمالات وفق ملاحظة واحدة؟"),
  term: p("Matching literal patterns", "المطابقة مع قيم محدّدة"),
  definition: p("In Python 3.10 and later, `match` evaluates its subject once. Indented `case` lines describe patterns to try from top to bottom. Python runs the body of the first successful case and then leaves the entire statement.", "في بايثون 3.10 والإصدارات الأحدث تقيّم `match` القيمة المراد فحصها مرة واحدة. تصف أسطر `case` المزاحة للداخل أنماطاً تُجرّب بالترتيب من الأعلى. تنفّذ بايثون جسم أول حالة ناجحة ثم تغادر جملة المطابقة بأكملها."),
  explain: [
    p("A colon opens each block. Align the cases and indent their actions one step further. Quotes make a fixed text pattern. A vertical bar `|` between patterns accepts either. The wildcard `_` accepts anything left, so put it last.", "تفتح النقطتان كل كتلة. حاذِ أسطر الحالات وأزِح تعليماتها خطوة أخرى إلى الداخل. تحدّد علامتا الاقتباس نصاً ثابتاً. يقبل الخط العمودي `|` أحد النمطين. يطابق الرمز `_` أيّ قيمة متبقية، لذلك ضعه أخيراً."),
    p("An optional `if` after a pattern is a guard. If its condition is false, matching continues. With no matching case and no wildcard, execution simply continues after the statement. Use an ordinary if for a lone numerical threshold.", "يمكن إضافة شرط حارس باستخدام `if` بعد النمط. إذا لم يتحقّق الشرط تستمر المحاولة. عند غياب أيّ تطابق وعدم وجود حالة عامة ينتقل التنفيذ إلى ما بعد الجملة. تكفي جملة if عادية لفحص حدّ عددي واحد.")
  ],
  examples: [
    demo(p("Unrecognised signal", "إشارة غير معروفة"), "check", p("Neither colour matches amber.", "لا يطابق اللون الكهرماني أيّاً من اللونين."), [
      'colour = "amber"',
      "Keep one observation.",
      "احفظ ملاحظة واحدة."
    ], [
      "match colour:",
      "Examine that value.",
      "افحص قيمتها."
    ], [
      '    case "green":',
      "Try exact text.",
      "جرّب النص المحدّد."
    ], [
      '        print("go")',
      "Only green reaches this line.",
      "لا يصل هنا إلا الأخضر."
    ], [
      '    case "red":',
      "Try red next.",
      "جرّب الأحمر بعده."
    ], [
      '        print("stop")',
      "Only red reaches this line.",
      "لا يصل هنا إلا الأحمر."
    ], [
      "    case _:",
      "Accept any remaining colour.",
      "اقبل أيّ لون آخر."
    ], [
      '        print("check")',
      "Request a check.",
      "اطلب الفحص."
    ]),
    demo(p("One action for two codes", "إجراء واحد لرمزين"), "retry", p("With no attempts left the guard fails and the wildcard takes over.", "عند نفاد المحاولات يفشل الشرط الحارس فنصل إلى الحالة العامّة."), [
      "code = 2",
      "Read the status.",
      "اقرأ الحالة."
    ], [
      "left = 1",
      "Allow one retry.",
      "اسمح بمحاولة واحدة."
    ], [
      "match code:",
      "Start with the status.",
      "ابدأ بالحالة."
    ], [
      "    case 1 | 2 if left > 0:",
      "Accept either code if retries remain.",
      "اقبل أحد الرمزين عند بقاء محاولات."
    ], [
      '        print("retry")',
      "Report the decision once.",
      "أبلغ بالقرار مرة واحدة."
    ], [
      "    case _:",
      "Handle every other situation.",
      "عالج بقية الحالات."
    ], [
      '        print("finish")',
      "End the task.",
      "أنهِ المهمة."
    ])
  ],
  mistake: p("A bare name like case red captures a value instead of checking the word. Later cases may become unreachable. Quote literal colours.", "يربط الاسم المجرّد في case red القيمة بالاسم بدلاً من فحص كلمة محدّدة، وقد يتعذّر الوصول إلى الحالات التالية. ضع أسماء الألوان بين علامتي اقتباس."),
  guided: p("Set left to zero. Explain which comparison sends you to finish.", "اجعل left صفراً واشرح أيّ مقارنة توجّهك إلى finish."),
  independent: p("Group the commands open and read under one action, close under a second and unexpected text under a third. Test all four paths through the input set.", "اجمع الأمرين open وread في إجراء واحد، وخصّص إجراءً ثانياً لـ close وثالثاً للنصوص غير المتوقعة. اختبر المدخلات الأربعة."),
  hint: p("Join two quoted patterns with |.", "صِل نمطين نصيّين مقتبسين بواسطة |."),
  summary: p("Order matters. A pattern must match and its guard must pass.", "الترتيب مهم. يجب أن يطابق النمط القيمة وأن يتحقّق شرطه الحارس.")
});
const lambda = lesson({
  id: "lambda",
  original: "learn-function",
  reference: flow + "#lambda-expressions",
  title: p("Pass a small function with lambda", "تمرير دالة صغيرة باستخدام lambda"),
  lead: p("Suppose you want the shortest word. The program already knows how to find a minimum. What it needs from you is a rule for comparing words.", "تريد أقصر كلمة. يعرف البرنامج كيف يجد أصغر قيمة، لكنه يحتاج منك إلى قاعدة تحدّد كيف يقارن الكلمات."),
  term: p("A function as a value", "الدالة بوصفها قيمة"),
  definition: p("A function can travel as an argument. The expression `lambda word: len(word)` creates a function with one parameter called word. The expression after the colon runs when the function is called and gives its return value.", "يمكن تمرير الدالة وسيطاً. ينشئ التعبير `lambda word: len(word)` دالة لها مُعامل واحد اسمه word. عند استدعاء الدالة يُحسب التعبير التالي للنقطتين وتُعاد قيمته."),
  explain: [
    p("The built-in `min` normally compares the items themselves. Its named argument `key` accepts a function. For each candidate, min compares the result of calling that function but remembers the original item. A tie keeps the first minimum.", "تقارن الدالة المدمجة `min` العناصر نفسها عادةً. يقبل الوسيط المسمّى `key` دالة. تقارن min نتائج استدعائها لكل عنصر وتحتفظ بالعنصر الأصلي. عند التعادل تفوز أول قيمة صغرى."),
    p("If a function already exists, pass its name without parentheses. Use lambda when the rule needs a short custom expression. To validate input or give the rule a descriptive name, write a regular `def`.", "إن وُجدت دالة مناسبة فمرّر اسمها من دون قوسين. استخدم lambda حين تحتاج قاعدة قصيرة خاصة. للتحقّق من المدخلات أو إعطاء القاعدة اسماً واضحاً عرّف دالة باستخدام `def`.")
  ],
  examples: [
    demo(p("Choose by length", "الاختيار بالطول"), "ink", p("The result is the word, although its length determined the choice.", "الناتج هو الكلمة مع أنّ طولها هو ما حسم الاختيار."), [
      'words = ["paper", "ink"]',
      "Prepare two words.",
      "جهّز كلمتين."
    ], [
      "print(min(words, key=len))",
      "Pass len itself to compare five with three.",
      "مرّر الدالة len نفسها لمقارنة خمسة بثلاثة."
    ]),
    demo(p("Choose by price", "الاختيار بالسعر"), "('pen', 2)", p("Index one selects the price in each pair. The whole pair survives.", "يحدّد الفهرس واحد السعر في كل زوج. يبقى الزوج كاملاً."), [
      'items = [("bag", 9), ("pen", 2)]',
      "Store name then price.",
      "خزّن الاسم ثم السعر."
    ], [
      "best = min(items, key=lambda pair: pair[1])",
      "Compare the second fields.",
      "قارن الحقلين الثانيين."
    ], [
      "print(best)",
      "Show the winning pair.",
      "اعرض الزوج الفائز."
    ])
  ],
  mistake: p("key=len() calls len immediately with no argument and raises TypeError. Supply key=len.", "تستدعي key=len() الدالة فوراً بلا وسيط فتثير TypeError. اكتب key=len."),
  guided: p("Use pair[0] and explain why bag now wins.", "استعمل pair[0] واشرح لماذا تفوز bag الآن."),
  independent: p("Given three pairs of town and journey time, print the fastest trip. Include a tie, then reverse the tied trips.", "لديك ثلاثة أزواج من اسم مدينة وزمن الرحلة. اطبع أسرع رحلة. جرّب التعادل وبدّل ترتيب الرحلتين المتعادلتين."),
  hint: p("Compare time alone to preserve the first tie.", "قارن الزمن وحده للاحتفاظ بالأولى عند التعادل."),
  summary: p("Pass a rule to choose what is compared and keep the original data.", "مرّر قاعدة لاختيار ما تقارنه مع الاحتفاظ بالبيانات الأصلية.")
});
const recursion = lesson({
  id: "recursion",
  original: "learn-function",
  reference: "https://docs.python.org/3/library/exceptions.html#RecursionError",
  title: p("Recursion and the return journey", "الاستدعاء الذاتي ومسار العودة"),
  lead: p("To count seats in three rows of lengths 3, 2 and 1, you can count the first row and ask the same question about the rows left. When does that question become trivial?", "لعدّ مقاعد ثلاثة صفوف أطوالها 3 و2 و1 يمكنك عدّ الصف الأول وطرح السؤال نفسه عن الباقي. متى تصبح الإجابة بديهية؟"),
  term: p("Base case and recursive step", "حالة التوقّف والخطوة التكرارية"),
  definition: p("Recursion means a function calls itself. A base case returns directly. Every other case must move toward it. Here the input is a nonnegative whole number and zero rows contain zero seats.", "الاستدعاء الذاتي هو أن تستدعي الدالة نفسها. تُعيد حالة التوقّف جواباً مباشرةً ويجب أن تقترب منها كل حالة أخرى. نقبل هنا عدداً صحيحاً غير سالب، وصفر من الصفوف يعني صفراً من المقاعد."),
  explain: [
    p("Each call has its own local n and a place to resume. A call waiting for a result pauses. In `3 + seats(2)` the addition must wait until the smaller call returns. The pending calls form a stack, with the most recent call finishing first.", "لكل استدعاء قيمة محلية خاصة به للاسم n وموضع لاستئناف العمل. يتوقّف الاستدعاء بانتظار النتيجة. في `3 + seats(2)` ينتظر الجمع عودة الاستدعاء الأصغر. تكوّن الاستدعاءات المعلّقة مكدّساً ينتهي فيه أحدث استدعاء أولاً."),
    p("Trace seats(3) down to zero. On the way back the answers are 0, 1, 3 and 6. Python limits call depth. For a long countdown a loop avoids growing the stack.", "تتبّع seats(3) نزولاً حتى الصفر. في طريق العودة تكون الإجابات 0 ثم 1 ثم 3 ثم 6. تضع بايثون حدّاً لعمق الاستدعاء. في العدّ التنازلي الطويل تتجنّب الحلقة نموّ المكدّس.")
  ],
  examples: [
    demo(p("Print on the way back", "الطباعة عند العودة"), "1\n2", p("The smaller call prints before the larger one resumes.", "يطبع الاستدعاء الأصغر قبل أن يستأنف الأكبر."), [
      "def up(n):",
      "Accept a small count.",
      "استقبل عدداً صغيراً."
    ], [
      "    if n == 0:",
      "Have we reached zero?",
      "هل وصلنا إلى الصفر؟"
    ], [
      "        return",
      "Leave without printing.",
      "عُد دون طباعة."
    ], [
      "    up(n - 1)",
      "Wait for the smaller count.",
      "انتظر انتهاء العدّ الأصغر."
    ], [
      "    print(n)",
      "Read this call’s own n.",
      "اقرأ قيمة n الخاصة بهذا الاستدعاء."
    ], [
      "up(2)",
      "Start with two.",
      "ابدأ باثنين."
    ]),
    demo(p("Count seats", "عدّ المقاعد"), "6", p("Only the outer print displays a value. Each return supplies a number to its caller.", "تعرض الطباعة الخارجية وحدها قيمة. تعيد كل return عدداً للمستدعي."), [
      "def seats(n):",
      "Use n rows.",
      "احسب لعدد n من الصفوف."
    ], [
      "    if n == 0:",
      "Detect the empty case.",
      "اكتشف الحالة الفارغة."
    ], [
      "        return 0",
      "Supply a number for addition.",
      "أعد عدداً صالحاً للجمع."
    ], [
      "    return n + seats(n - 1)",
      "Add this row to the smaller total.",
      "أضف الصف الحالي إلى مجموع الصفوف الأصغر."
    ], [
      "print(seats(3))",
      "Display the combined total.",
      "اعرض المجموع الكلي."
    ])
  ],
  mistake: p("Passing n unchanged repeats the same question until RecursionError. Check the input domain too. Subtracting one from a negative count moves away from zero.", "تمرير n دون تغيير يكرّر السؤال حتى RecursionError. افحص مجال المدخلات أيضاً. طرح واحد من عدد سالب يبتعد عن الصفر."),
  guided: p("Move print before the call to up. Trace the new order for 3.", "انقل الطباعة قبل استدعاء up وتتبّع الترتيب الجديد للعدد 3."),
  independent: p("Write a recursive product from 1 to n. Define the empty product as 1. Compare the results for 0, 1 and 4 with a loop.", "اكتب دالة ذاتية الاستدعاء تضرب الأعداد من 1 إلى n. عرّف حاصل الضرب الفارغ بأنه 1. قارن نتائج 0 و1 و4 بحلقة."),
  hint: p("Return 1 at zero so multiplication can unwind.", "أعد 1 عند الصفر لبدء الضرب في طريق العودة."),
  summary: p("Explain why the input shrinks and what each caller still has to do.", "اشرح لماذا تصغر المسألة وما الذي يبقى على كل مستدعٍ إنجازه.")
});
const inheritance = lesson({
  id: "inheritance",
  original: "learn-object",
  reference: classes + "#inheritance",
  title: p("Reuse behaviour through inheritance", "إعادة استخدام السلوك بالوراثة"),
  lead: p("Every ticket has a label. A student ticket should work wherever a ticket is accepted, but its label needs an extra word.", "لكل تذكرة وصف. ينبغي أن تُقبل تذكرة الطالب حيث تُقبل التذاكر العادية، لكن وصفها يحتاج إلى كلمة إضافية."),
  term: p("Base and derived classes", "الصنف الأساسي والصنف المشتق"),
  definition: p("In `class Student(Ticket):` the name in parentheses identifies the base class. Student is a derived class. When Python needs a method it can look for it in the base class if the derived class does not define it.", "في `class Student(Ticket):` يشير الاسم بين القوسين إلى الصنف الأساسي. الصنف Student مشتق منه. حين تحتاج بايثون إلى تابع لا يعرّفه الصنف المشتق يمكنها البحث عنه في الصنف الأساسي."),
  explain: [
    p("The inherited method receives the actual student ticket as `self`. Python does not create a second ticket for it. Defining a method of the same name in Student overrides the inherited behaviour for student tickets.", "يتلقّى التابع الموروث تذكرة الطالب نفسها في `self`. لا تنشئ بايثون تذكرة ثانية له. عند تعريف تابع بالاسم نفسه في Student يحلّ سلوكه محل السلوك الموروث لتذاكر الطلاب."),
    p("Inside a method, `super()` lets you continue lookup after the current class. With this single base, `super().label()` reuses Ticket’s implementation. Calling `self.label()` in that override would enter the same method again.", "داخل التابع تتيح `super()` مواصلة البحث بعد الصنف الحالي. مع هذا الأساس الوحيد تنفّذ `super().label()` تابع Ticket. لو استدعينا `self.label()` داخل التابع البديل لدخلنا التابع نفسه مجدداً.")
  ],
  examples: [
    demo(p("Inherit a method", "وراثة تابع"), "Entry", p("Student adds no method yet.", "لم يضف Student أيّ تابع بعد."), [
      "class Ticket:",
      "Define the common type.",
      "عرّف النوع المشترك."
    ], [
      "    def label(self):",
      "Name the shared method.",
      "سمِّ التابع المشترك."
    ], [
      '        return "Entry"',
      "Supply the standard label.",
      "أعد الوصف العادي."
    ], [
      "class Student(Ticket):",
      "Derive a kind of ticket.",
      "اشتق نوعاً من التذاكر."
    ], [
      "    pass",
      "Use an empty body that does nothing.",
      "اكتب تعليمة لا تفعل شيئاً في الجسم الفارغ."
    ], [
      "print(Student().label())",
      "Create a student ticket and ask for its label.",
      "أنشئ تذكرة طالب واطلب وصفها."
    ]),
    demo(p("Extend the label", "توسيع الوصف"), "Entry student", p("The original class still returns Entry.", "يظل الصنف الأصلي يعيد Entry."), [
      "class Ticket:",
      "Keep the base class.",
      "احتفظ بالصنف الأساسي."
    ], [
      "    def label(self):",
      "Keep the method name.",
      "احتفظ باسم التابع."
    ], [
      '        return "Entry"',
      "Produce the first word.",
      "أنتج الكلمة الأولى."
    ], [
      "class Student(Ticket):",
      "Specialise Ticket.",
      "خصّص Ticket."
    ], [
      "    def label(self):",
      "Override the method.",
      "أعد تعريف التابع."
    ], [
      '        return super().label() + " student"',
      "Reuse the base result and append text.",
      "استعمل نتيجة الأساس وألحِق نصاً."
    ], [
      "print(Student().label())",
      "Call the override.",
      "استدعِ التابع البديل."
    ])
  ],
  mistake: p("Missing parentheses on super().label gives you a method, so adding text raises TypeError. Call it first.", "حذف قوسي الاستدعاء من super().label يعطي تابعاً فيؤدي جمعه بنص إلى TypeError. استدعِه أولاً."),
  guided: p("Print Ticket().label() beside the derived label.", "اطبع Ticket().label() بجانب وصف الصنف المشتق."),
  independent: p("Create a Guest ticket that appends a guest label. Change the base wording once and check all three tickets.", "أنشئ تذكرة Guest تضيف وصف الضيف. غيّر العبارة الأساسية مرة واحدة وتحقّق من التذاكر الثلاث."),
  hint: p("Keep shared wording only in Ticket.", "احتفظ بالنص المشترك في Ticket وحده."),
  summary: p("Use inheritance when the new object can fulfil the base object’s role.", "استخدم الوراثة حين يستطيع الكائن الجديد أداء دور الكائن الأساسي.")
});
const polymorphism = lesson({
  id: "polymorphism",
  original: "learn-object",
  reference: classes + "#inheritance",
  title: p("Polymorphism and shared behaviour", "تعدّد الأشكال والسلوك المشترك"),
  lead: p("A report asks each device for a label. Should the report know how every device works? Let each device answer the same request in its own way.", "يطلب تقرير من كل جهاز وصفاً. هل يحتاج التقرير إلى معرفة كيف يعمل كل جهاز؟ دع كل جهاز يجيب عن الطلب نفسه بطريقته."),
  term: p("A shared interface", "واجهة مشتركة"),
  definition: p("Polymorphism lets one operation work on different kinds of objects. The interface is the agreement about the request and the result. Here `label()` takes no extra arguments and returns text.", "يتيح تعدّد الأشكال إجراء العملية نفسها على أنواع مختلفة من الكائنات. الواجهة هي الاتفاق على شكل الطلب ونتيجته. هنا لا يأخذ `label()` وسائط إضافية ويعيد نصّاً."),
  explain: [
    p("When the loop binds `device` to the next object, Python looks up label on that object. Classes can satisfy the agreement without inheriting from the same custom base. This focus on supported behaviour is called duck typing.", "حين تربط الحلقة الاسم `device` بالكائن التالي تبحث بايثون عن label في ذلك الكائن. يمكن للأصناف الوفاء بالاتفاق دون وراثة صنف أساسي مشترك نعرّفه بأنفسنا. يُسمّى التركيز على السلوك المدعوم Duck typing."),
    p("The same idea applies to built-in operations. The length of a string counts characters, while the length of a list counts its elements. Choose a question whose meaning stays useful for every input.", "تنطبق الفكرة نفسها على العمليات المدمجة. طول النص يحسب محارفه، وطول القائمة يحسب عناصرها. اختر سؤالاً يبقى جوابه مفيداً مع كل المدخلات.")
  ],
  examples: [
    demo(p("One question for two types", "سؤال واحد لنوعين"), "3\n1", p("One list element can contain a whole string.", "قد يحتوي عنصر واحد في القائمة نصاً كاملاً."), [
      'for item in ["sun", ["sun"]]:',
      "Visit a string and a list.",
      "مرّ على نص ثم قائمة."
    ], [
      "    print(len(item))",
      "Ask each for its length.",
      "اطلب طول كلّ منهما."
    ]),
    demo(p("Print a mixed report", "طباعة تقرير متنوّع"), "wind\nrain", p("The loop stays the same when you add a compatible device.", "تبقى الحلقة كما هي عند إضافة جهاز متوافق."), [
      "class Vane:",
      "Define a wind device.",
      "عرّف جهاز الرياح."
    ], [
      "    def label(self):",
      "Offer the agreed method.",
      "وفّر التابع المتّفق عليه."
    ], [
      '        return "wind"',
      "Return text.",
      "أعد نصاً."
    ], [
      "class Gauge:",
      "Define an independent type.",
      "عرّف نوعاً مستقلاً."
    ], [
      "    def label(self):",
      "Accept the same request.",
      "اقبل الطلب نفسه."
    ], [
      '        return "rain"',
      "Answer differently.",
      "أعطِ جواباً مختلفاً."
    ], [
      "for device in [Vane(), Gauge()]:",
      "Create and visit both devices.",
      "أنشئ الجهازين ومرّ عليهما."
    ], [
      "    print(device.label())",
      "Call the current device’s method.",
      "استدعِ تابع الجهاز الحالي."
    ])
  ],
  mistake: p("If Gauge defines name instead of label, the second call raises AttributeError. Check spelling and the required arguments on every type.", "إذا عرّف Gauge تابعاً باسم name بدلاً من label يثير الاستدعاء الثاني AttributeError. راجع التهجئة والوسائط المطلوبة في كل نوع."),
  guided: p("Reverse the devices. What changes in the report?", "اعكس ترتيب الجهازين. ماذا يتغيّر في التقرير؟"),
  independent: p("Add a thermometer and produce a list of all three labels without writing any type checks.", "أضف مقياس حرارة وأنشئ قائمة بالأوصاف الثلاثة دون فحص نوع أيّ جهاز."),
  hint: p("Append the result of the method call on each visit.", "ألحق نتيجة استدعاء التابع في كل دورة."),
  summary: p("A useful interface specifies the meaning of the answer as well as the method name.", "تحدّد الواجهة المفيدة معنى الجواب إلى جانب اسم التابع.")
});
const encapsulation = lesson({
  id: "encapsulation",
  original: "learn-object",
  reference: classes + "#private-variables",
  title: p("Encapsulation and safe changes", "التغليف وضبط التغييرات"),
  lead: p("A stock counter may reach zero but should never go below it. If every caller edits the count, every caller must remember the rule.", "قد يصل المخزون إلى الصفر لكن لا ينبغي أن يصبح سالباً. إن عدّل كل مستدعٍ العدد بنفسه فعلى الجميع تذكّر القاعدة."),
  term: p("Encapsulation", "التغليف"),
  definition: p("Keep state and the operations that maintain its rules together. Let callers ask to take an item. The object decides whether that change is possible and reports the outcome.", "اجمع الحالة والعمليات التي تحافظ على قواعدها معاً. دع المستدعي يطلب سحب قطعة، واترك للكائن قرار إمكان التغيير والإبلاغ عن النتيجة."),
  explain: [
    p("A leading underscore in `_left` signals an internal detail by convention. Python still allows direct access. The public method is the documented way to change the count. This convention cannot protect secrets.", "تشير الشرطة السفلية في بداية `_left` بالعرف إلى تفصيل داخلي. تظلّ بايثون تسمح بالوصول المباشر. التابع العام هو الطريق الموثّق لتغيير العدد. لا يحمي هذا العرف الأسرار."),
    p("For a collection, returning the internal list lets callers change it later. A tuple of its current values can serve as a snapshot. That protection is shallow. Mutable items inside it would still be shared.", "إرجاع القائمة الداخلية يسمح للمستدعي بتغييرها لاحقاً. يمكن تقديم صفّ من قيمها الحالية كلقطة للحالة. الحماية سطحية، فالعناصر الداخلية القابلة للتعديل تبقى مشتركة.")
  ],
  examples: [
    demo(p("Refuse an invalid change", "رفض تغيير غير صالح"), "True False", p("The second request leaves zero intact.", "يبقى العدد صفراً بعد الطلب الثاني."), [
      "class Stock:",
      "Group the state and its rules.",
      "اجمع الحالة وقواعدها."
    ], [
      "    def __init__(self):",
      "Set up each object.",
      "هيّئ كل كائن."
    ], [
      "        self._left = 1",
      "Start with one item.",
      "ابدأ بقطعة واحدة."
    ], [
      "    def take(self):",
      "Define the public action.",
      "عرّف العملية العامة."
    ], [
      "        if self._left == 0:",
      "Check before changing anything.",
      "افحص قبل أي تغيير."
    ], [
      "            return False",
      "Decline immediately.",
      "ارفض فوراً."
    ], [
      "        self._left -= 1",
      "Subtract one and store the new count.",
      "اطرح واحداً واحفظ العدد الجديد."
    ], [
      "        return True",
      "Confirm success.",
      "أكّد النجاح."
    ], [
      "box = Stock()",
      "Create one box.",
      "أنشئ صندوقاً."
    ], [
      "print(box.take(), box.take())",
      "Try twice from left to right.",
      "حاول مرتين من اليسار إلى اليمين."
    ]),
    demo(p("Give a snapshot", "تقديم لقطة"), "(2, 4) [2, 4, 6]", p("The earlier snapshot still describes two numbers.", "لا تزال اللقطة السابقة تصف عددين."), [
      "values = [2, 4]",
      "Start with two integers.",
      "ابدأ بعددين صحيحين."
    ], [
      "snapshot = tuple(values)",
      "Copy the sequence into a tuple.",
      "انسخ التسلسل إلى صفّ."
    ], [
      "values.append(6)",
      "Extend only the list.",
      "أضف إلى القائمة وحدها."
    ], [
      "print(snapshot, values)",
      "Compare past and present.",
      "قارن السابق بالحالي."
    ])
  ],
  mistake: p("Checking the limit after subtraction can leave a negative count even if you return False. Check first.", "فحص الحدّ بعد الطرح قد يترك عدداً سالباً حتى عند إعادة False. افحص قبل الطرح."),
  guided: p("Add a remaining() method and inspect the count after each attempt.", "أضف تابع remaining() وافحص العدد بعد كل محاولة."),
  independent: p("Accept a positive whole quantity in take. Reject zero and requests above the remaining stock without changing the count. Test all three cases.", "اجعل take تستقبل كمية صحيحة موجبة. ارفض الصفر والطلبات التي تتجاوز المخزون دون تغيير العدد. اختبر الحالات الثلاث."),
  hint: p("Return before subtracting on every refusal.", "عُد قبل الطرح عند كل رفض."),
  summary: p("One public operation can enforce a rule for all cooperating callers.", "يمكن لعملية عامة واحدة أن تفرض القاعدة على كل من يلتزم باستعمالها.")
});
const project = lesson({
  id: "projects",
  original: "learn-test",
  reference: tutorial + "datastructures.html#dictionaries",
  title: p("Project · Build a reading summary", "مشروع تلخيص القراءات"),
  lead: p("A sensor sends one line per visit. Some lines are blank and some are unreadable. Build a report that preserves the difference between a real zero and a missing reading.", "يرسل مستشعر سطراً لكل زيارة. بعض الأسطر فارغة وبعضها غير مقروء. ابنِ تقريراً يحفظ الفرق بين قراءة الصفر وغياب القراءة."),
  term: p("Design a small pipeline", "تصميم مراحل معالجة صغيرة"),
  definition: p("A pipeline passes the result of one step to the next. First turn one line into a value or an explicit missing marker. Then count the results. Test each step with known inputs before joining them.", "تمرّر كل مرحلة نتيجة عملها إلى المرحلة التالية. حوّل سطراً واحداً إلى قيمة أو علامة صريحة للغياب. ثم احسب النتائج. اختبر كل مرحلة بمدخلات معروفة قبل ربطهما."),
  explain: [
    p("Use `None` for a missing integer. Strip surrounding whitespace before conversion. Catch only `ValueError` from invalid integer text. A valid zero and None both fail a truth test, so use `is None` to test specifically for absence.", "استعمل `None` لتمثيل غياب عدد صحيح. احذف الفراغات الطرفية قبل التحويل. عالج `ValueError` فقط عند فساد صيغة العدد. يعطي الصفر الصحيح وNone النتيجة المنطقية نفسها، لذا اختبر الغياب تحديداً باستخدام `is None`."),
    p("Record one category per line in a dictionary. After processing, adding the counts must recover the number of input lines. Check the individual counts too. A swapped label could preserve the total.", "سجّل فئة واحدة لكل سطر في قاموس. يجب أن يعيد جمع العدّادات عدد الأسطر الأصلية. افحص كل عدّاد أيضاً، فقد يحافظ تبديل التسميات على المجموع.")
  ],
  examples: [
    demo(p("Test the parser", "اختبار التحويل"), "0 None None", p("The zero survives both cleaning and conversion.", "يبقى الصفر بعد التنظيف والتحويل."), [
      "def parse(line):",
      "Accept one string.",
      "استقبل نصّاً واحداً."
    ], [
      "    try:",
      "Limit the error handling to conversion.",
      "احصر معالجة الخطأ في التحويل."
    ], [
      "        return int(line.strip())",
      "Trim and read a whole number.",
      "احذف الفراغات الطرفية واقرأ عدداً صحيحاً."
    ], [
      "    except ValueError:",
      "Handle malformed text.",
      "عالج النص غير الصالح."
    ], [
      "        return None",
      "Mark the missing result.",
      "ميّز النتيجة الغائبة."
    ], [
      'print(parse(" 0 "), parse(""), parse("x"))',
      "Try zero, blank and invalid input.",
      "اختبر الصفر والفراغ والمدخل الفاسد."
    ]),
    demo(p("Test the counter alone", "اختبار العدّاد منفرداً"), "{'ok': 2, 'missing': 1}", p("Two valid readings and one missing reading account for all three visits.", "تغطّي قراءتان صالحتان وقراءة غائبة الزيارات الثلاث."), [
      'counts = {"ok": 0, "missing": 0}',
      "Initialise both categories.",
      "هيّئ الفئتين."
    ], [
      "for value in [0, None, 4]:",
      "Supply known results directly.",
      "قدّم نتائج معروفة مباشرةً."
    ], [
      "    if value is None:",
      "Detect the marker.",
      "اختبر علامة الغياب."
    ], [
      '        counts["missing"] += 1',
      "Increment the missing count.",
      "زِد عدّاد الغياب."
    ], [
      "    else:",
      "Include every integer.",
      "اشمل كل عدد صحيح."
    ], [
      '        counts["ok"] += 1',
      "Increment the valid count.",
      "زِد عدّاد القراءات الصالحة."
    ], [
      "print(counts)",
      "Check both totals.",
      "راجع العددين."
    ])
  ],
  mistake: p("If you replace the identity check with if not value, zero goes missing. Retain a zero in the test data.", "إذا استعملت if not value بدلاً من فحص الهوية فسيُحسب الصفر غائباً. أبقِ صفراً ضمن بيانات الاختبار."),
  guided: p("Join the stages with a loop that calls parse for each input line. Verify that a single blank adds one missing reading.", "اربط المرحلتين بحلقة تستدعي parse لكل سطر. تحقّق من أنّ سطراً فارغاً يزيد عدّاد الغياب واحداً."),
  independent: p("Build summary(lines) with separate counts for blank, malformed and valid lines. Test an empty list and the lines 0, blank, x and 12. Expect two valid, one blank and one malformed.", "ابنِ summary(lines) بعدّادات منفصلة للأسطر الفارغة والفاسدة والصالحة. اختبر قائمة فارغة ثم الأسطر 0 وسطر فارغ وx و12. توقّع سطرين صالحين وواحداً فارغاً وواحداً فاسداً."),
  hint: p("Check for empty text after stripping before calling parse.", "افحص فراغ النص بعد إزالة الفراغات وقبل استدعاء parse."),
  summary: p("Small testable stages make it easier to find where data was lost.", "تسهّل المراحل الصغيرة القابلة للاختبار تحديد موضع فقدان البيانات.")
});
export const additions = {
  operators: [
    numbers,
    booleans
  ],
  loops: [
    match
  ],
  arguments: [
    lambda,
    recursion
  ],
  debugging: [
    inheritance,
    polymorphism,
    encapsulation,
    project
  ]
};
