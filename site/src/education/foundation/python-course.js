import { practice } from "./python-applications.js";
import { reasoning } from "./reasoning.js";
import { extensions } from "./extensions.js";
import { applications } from "./applications.js";
import { chapter, pair as p } from "./chapter.js";
import { example, lesson } from "./python-unit.js";
import { additions } from "./python-topics.js";
const more = [
  lesson({
    id: "conversion",
    title: p("When digits are text", "متى تكون الأرقام نصّاً؟"),
    original: "learn-convert",
    reference: "https://docs.python.org/3/library/functions.html",
    lead: p("A station numbered 007 sends a count written as 007. Only one of these belongs in a sum. Decide what the value means before you choose its type.", "تحمل المحطة الرقم 007 وترسل عدداً مكتوباً بالشكل 007 أيضاً. أيّهما يمكن أن نضيفه إلى المجموع؟ حدّد معنى القيمة قبل أن تختار نوعها."),
    term: p("Converting a value", "تحويل القيمة"),
    definition: p('Conversion produces a value of the requested type when a suitable interpretation exists. Quotation marks make "007" a string of three characters. An integer records quantity. It has no memory of how many digits you wrote.', 'يعطي التحويل قيمة من النوع المطلوب إذا أمكن تفسير الأصل بهذا النوع. تجعل علامتا الاقتباس من "007" نصّاً من ثلاثة محارف. أمّا العدد الصحيح فيعبّر عن كمية ولا يحتفظ بعدد الخانات التي كتبتها.'),
    explain: [
      p("Read a call from the inside out. In int(text), Python looks up text and passes its value between the parentheses to int. The result can be used in arithmetic. The original string is still available under its old name.", "اقرأ الاستدعاء من الداخل إلى الخارج. في int(text) تبحث بايثون عن قيمة text وتمرّرها بين القوسين إلى int. يمكن استعمال النتيجة في الحساب ويظل النص الأصلي متاحاً باسمه."),
      p("The plus sign adds two numbers or joins two strings. It cannot choose between those meanings when given one of each. Use str(number) to make a display label. Converting back to text cannot restore discarded leading zeroes.", "تجمع علامة الجمع عددين أو تصل نصّين. لا يمكنها اختيار المعنى عندما يكون أحد الطرفين نصّاً والآخر عدداً. استخدم str(number) لإنشاء تسمية للعرض. لن يعيد التحويل إلى نص الأصفار التي فُقدت من اليسار.")
    ],
    examples: [
      example(p("One more arrival", "وصول رسالة أخرى"), 'text = "007"\nprint(int(text) + 1)', "8", p("The addition happens after conversion.", "يأتي الجمع بعد التحويل."), p("Keep the three characters.", "احتفظ بالمحارف الثلاثة."), p("Read seven, add one and display eight.", "اقرأ سبعة وأضف واحداً واعرض ثمانية.")),
      example(p("Keep the label intact", "احتفظ بالتسمية كاملة"), 'code = "007"\ncount = int(code)\nprint(code, "total=" + str(count))', "007 total=7", p("The comma gives print two values. It separates them with one space.", "تفصل الفاصلة بين قيمتين نمرّرهما إلى print فتضع مسافة بينهما."), p("Record the spelling.", "سجّل الصيغة المكتوبة."), p("Name the quantity separately.", "سمّ الكمية باسم مستقل."), p("Join text to text, then print both fields.", "صِل النصّين ثم اطبع الحقلين."))
    ],
    mistake: p('int("7.5") raises ValueError because the point is not part of integer notation. Check the format before treating a reading as a count.', 'يثير int("7.5") الخطأ ValueError لأن النقطة ليست جزءاً من كتابة عدد صحيح. تحقّق من الصيغة قبل اعتبار القراءة عدداً صحيحاً.'),
    guided: p("Use 010 and predict both fields before checking.", "جرّب 010 وتوقّع الحقلين قبل التحقّق."),
    independent: p("Keep label 0042 and print the quantity doubled beside it.", "احتفظ بالرمز 0042 واطبع ضِعف الكمية بجانبه."),
    hint: p("Only multiply the converted value.", "اضرب القيمة المحوّلة فقط."),
    summary: p("A correct display preserves 0042 beside 84. A quantity alone cannot recover the original spelling.", "يحافظ العرض الصحيح على 0042 بجانب 84. لا تكفي الكمية لاستعادة الصيغة الأصلية.")
  }),
  lesson({
    id: "strings",
    title: p("Read part of a string", "اقرأ جزءاً من نص"),
    original: "learn-text",
    reference: "https://docs.python.org/3/tutorial/introduction.html",
    lead: p("EAST-07 contains a place and a number. We need both pieces without changing the label we received.", "تجمع التسمية EAST-07 بين مكان ورقم. نريد الجزأين مع إبقاء النص كما وصلنا."),
    term: p("Positions and boundaries", "المواضع والحدود"),
    definition: p("A string is an ordered sequence of text characters. Here each English letter, digit and dash occupies one position. An index counts how many positions to skip from the start, so the first index is zero.", "النص سلسلة مرتّبة من المحارف. يشغل كل حرف إنجليزي ورقم وشرطة هنا موضعاً واحداً. الفهرس هو عدد المواضع التي نتخطّاها من البداية، لذلك فهرس المحرف الأوّل صفر."),
    explain: [
      p("Square brackets after a name request a part of its value. label[1] picks one character. len(label) counts the positions, so the last valid nonnegative index is one less than that count.", "يطلب القوسان المربّعان بعد الاسم جزءاً من قيمته. يختار label[1] محرفاً واحداً. يحسب len(label) عدد المواضع، فيقلّ آخر فهرس غير سالب عن هذا العدد بواحد."),
      p("A colon inside the brackets separates two boundaries. Start at the left number and stop just before the right number. Omit the right number to continue to the end. Slicing leaves the original string unchanged.", "تفصل النقطتان داخل القوسين بين حدّين. نبدأ عند الرقم الأيسر ونتوقف قبل الأيمن مباشرة. احذف الرقم الأيمن للمتابعة حتى النهاية. يبقى النص الأصلي كما هو بعد اقتطاع جزء منه.")
    ],
    examples: [
      example(p("Locate the separator", "اعثر على الفاصل"), 'label = "EAST-07"\nprint(len(label), label[4])', "7 -", p("Four letters precede the dash.", "تسبق الشرطة أربعة أحرف."), p("Keep the whole label.", "احتفظ بالتسمية كاملة."), p("Measure first, then select position four.", "احسب الطول ثم اختر الفهرس أربعة.")),
      example(p("Slice at known boundaries", "اقتطع عند حدود معروفة"), 'label = "EAST-07"\nplace = label[0:4]\nprint(place, label[5:])', "EAST 07", p("Index four is outside both slices. This rule assumes a four-letter place.", "لا يقع الفهرس أربعة في أيّ من الجزأين. تفترض القاعدة اسماً من أربعة أحرف."), p("Start from the original.", "ابدأ بالأصل."), p("Keep positions zero through three.", "خذ المواضع من صفر إلى ثلاثة."), p("Skip the separator and keep both digits.", "تخطّ الفاصل واحتفظ بالرقمين."))
    ],
    mistake: p("label[7] raises IndexError. A slice beyond the end can instead be shorter than expected. Check its length.", "يؤدي label[7] إلى IndexError. أمّا الشريحة التي تتجاوز النهاية فقد تكون أقصر مما تتوقّع. تحقّق من طولها."),
    guided: p("Replace EAST with WEST and check the boundaries.", "استبدل EAST بكلمة WEST وراجع الحدود."),
    independent: p("Split N-125 without printing the dash.", "افصل جزأي N-125 دون طباعة الشرطة."),
    hint: p("Count characters before and after the dash separately.", "عدّ المحارف قبل الشرطة وبعدها على حدة."),
    summary: p("The end boundary is excluded. A one-letter place ends at boundary 1 and the digits start at 2.", "لا يدخل حد النهاية في الشريحة. ينتهي المكان المكوّن من حرف عند الحدّ 1 وتبدأ الأرقام عند 2.")
  }),
  lesson({
    id: "decisions",
    title: p("Choose a path with if and else", "اختر المسار باستخدام if وelse"),
    original: "learn-branch",
    reference: "https://docs.python.org/3/tutorial/controlflow.html",
    lead: p("A tray has room for three letters. A message saying “space left” would be wrong exactly when the third letter arrives. Put that boundary into words first.", "تتّسع الصينية لثلاث رسائل. تصبح عبارة «هناك متّسع» خاطئة لحظة وصول الرسالة الثالثة. صِف الحدّ بالكلمات قبل كتابة الشرط."),
    term: p("A comparison produces a Boolean", "تعطي المقارنة قيمة منطقية"),
    definition: p("A condition is a question a program can decide. The operator < asks whether the value on its left is smaller. The answer is True or False. Comparing with == asks whether two values are equal. A single = assigns a value.", "الشرط سؤال يستطيع البرنامج حسمه. تسأل العلامة < إن كانت القيمة على يسارها أصغر. تكون الإجابة True أو False. تختبر == تساوي قيمتين، أمّا = الواحدة فتُسنِد قيمة."),
    explain: [
      p("Write `if`, a space, the condition and a colon. Indent the action beneath it. When the condition is false Python skips the whole indented group. Returning to the original margin ends the group.", "اكتب `if` ثم مسافة فالشرط ثم نقطتين رأسيتين. أزح الإجراء في السطر التالي نحو اليمين. تتخطّى بايثون المجموعة المزاحة كاملة إذا لم يتحقّق الشرط. تنتهي المجموعة عند العودة إلى بداية السطر."),
      p("Align else with if and add its own colon. That second group runs only when the first test fails. For a third case, elif introduces another test between if and else. The first true branch wins.", "ضع else في مستوى if وأتبعها بنقطتين. تنفّذ المجموعة الثانية إذا فشل الاختبار الأول فقط. لإضافة احتمال ثالث تضع elif مع اختبار آخر بينهما. تنفّذ بايثون أوّل فرع يتحقق شرطه.")
    ],
    examples: [
      example(p("Test the boundary", "اختبر الحد"), "count = 3\nprint(count < 3, count == 3)", "False True", p("Equal is a different case from smaller.", "التساوي حالة تختلف عن الأصغر."), p("Set the exact capacity.", "استخدم العدد الذي يملأ الصينية."), p("Evaluate two independent questions.", "قيّم سؤالين مستقلّين.")),
      example(p("Give each answer a path", "حدّد مساراً لكل إجابة"), 'count = 3\nif count < 3:\n    print("space")\nelse:\n    print("stop")', "stop", p("Only one print is reached. Four spaces group each action.", "نصل إلى أمر طباعة واحد فقط. تحدّد أربع مسافات الإجراء التابع لكل فرع."), p("Record the count.", "سجّل العدد."), p("Ask whether one more fits.", "هل توجد مساحة لرسالة أخرى؟"), p("Reached only below capacity.", "يُنفّذ تحت السعة فقط."), p("Handle every remaining case.", "عالج كل الحالات الباقية."), p("At three or more, stop.", "توقّف عند ثلاثة أو أكثر."))
    ],
    mistake: p("With <= the equal case also takes the first path. Test 2, 3 and 4 to catch this mistake.", "تضمّ <= حالة التساوي إلى المسار الأول أيضاً. اختبر 2 و3 و4 لكشف الخطأ."),
    guided: p("Change the count to 2. Explain why stop disappears.", "غيّر العدد إلى 2. فسّر اختفاء stop."),
    independent: p("Distinguish space, full and overfilled with three messages.", "ميّز بين وجود مساحة والامتلاء وتجاوز السعة بثلاث رسائل."),
    hint: p("After the smaller case test equality with elif.", "بعد حالة الأصغر اختبر التساوي باستخدام elif."),
    summary: p("A boundary test needs values below, at and above the limit.", "نختبر الحدّ بقيمة أصغر منه وأخرى تساويه وثالثة تتجاوزه.")
  }),
  lesson({
    id: "lists",
    title: p("Keep readings in a list", "احتفظ بالقراءات في قائمة"),
    original: "learn-list",
    reference: "https://docs.python.org/3/tutorial/datastructures.html",
    lead: p("When the fourth reading arrives, adding a fourth variable would force us to change every calculation. One ordered collection can grow while its name stays the same.", "عند ورود قراءة رابعة سيجبرنا إنشاء متغيّر رابع على تعديل كل حساب. يمكن لمجموعة مرتبة واحدة أن تنمو مع بقاء اسمها."),
    term: p("An ordered, changeable collection", "مجموعة مرتّبة قابلة للتعديل"),
    definition: p("A list keeps items in order, including duplicates. Square brackets around comma-separated values create one list. Empty brackets make a list with no items.", "تحفظ القائمة العناصر بترتيبها حتى إن تكرّرت. تحيط الأقواس المربّعة بقيَم تفصلها فواصل لتنشئ قائمة واحدة. وينشئ القوسان الفارغان قائمة بلا عناصر."),
    explain: [
      p("After a name the brackets select a position, just as in a string. A list also allows replacement. When a position appears to the left of =, only that position changes.", "بعد الاسم يختار القوسان موضعاً كما في النص. وتسمح القائمة بالاستبدال أيضاً. إذا ظهر موضع على يسار = فإن التعديل يقتصر عليه."),
      p("An action attached to a value is called a method. The dot in readings.append(6) selects the list’s append method. Calling it adds one item at the end. Any second name for the list sees the change too.", "نسمّي العملية المرتبطة بقيمة «طريقة» (method). تختار النقطة في readings.append(6) طريقة الإضافة للقائمة. يضيف الاستدعاء عنصراً واحداً في النهاية. ويظهر التغيير أيضاً عند استخدام أي اسم آخر للقائمة ذاتها.")
    ],
    examples: [
      example(p("Read one position", "اقرأ موضعاً"), "readings = [4, 4]\nprint(readings[1])", "4", p("Two equal values still occupy two positions.", "تشغل القيمتان المتساويتان موضعين مختلفين."), p("Store two readings in order.", "احفظ القراءتين بالترتيب."), p("Skip one item to read the second.", "تخطّ العنصر الأوّل لقراءة الثاني.")),
      example(p("Two names for one list", "اسمان لقائمة واحدة"), "readings = [4, 4]\nview = readings\nreadings[1] = 5\nview.append(6)\nprint(readings)", "[4, 5, 6]", p("Assignment shares the list. Use readings[:] to copy its outer sequence instead.", "يربط الإسناد الاسمين بالقائمة نفسها. استخدم readings[:] لنسخ عناصر المستوى الخارجي إلى قائمة أخرى."), p("Start with two items.", "ابدأ بعنصرين."), p("Refer to the same list.", "اربط اسماً بالقائمة نفسها."), p("Correct the second reading.", "صحّح القراءة الثانية."), p("Add through the other name.", "أضف بالاسم الآخر."), p("Read through the first name.", "اقرأ بالاسم الأول."))
    ],
    mistake: p("Assigning the result of append back to readings loses the reference. The method changes the list and returns None, Python’s value for absence.", "إسناد نتيجة append إلى readings يفقدك المرجع. تعدّل الطريقة القائمة وتعيد None، وهي قيمة بايثون الدالّة على الغياب."),
    guided: p("Copy with [:] on line two and compare the two lists.", "انسخ باستخدام [:] في السطر الثاني وقارن القائمتين."),
    independent: p("Preserve two raw readings and correct just the first item in a separate list.", "احتفظ بقراءتين خام وصحّح الأولى في قائمة مستقلة."),
    hint: p("Create the copy before making any edits.", "أنشئ النسخة قبل أي تعديل."),
    summary: p("Replacing an item changes a list. Assigning another name alone never copies that list.", "استبدال عنصر يغيّر القائمة. مجرّد إعطائها اسماً آخر لا ينسخها.")
  }),
  lesson({
    id: "loops",
    title: p("Repeat an action with for", "كرّر إجراء باستخدام for"),
    original: "learn-for",
    reference: "https://docs.python.org/3/tutorial/controlflow.html",
    lead: p("A tray contains groups of letters. We want one total regardless of how many groups arrive. First decide what a single visit to a group should accomplish.", "تضمّ الصينية مجموعات من الرسائل. نريد مجموعاً واحداً مهما اختلف عدد المجموعات. حدّد أولاً ما ينبغي فعله عند زيارة مجموعة واحدة."),
    term: p("One item per iteration", "عنصر واحد في كل دورة"),
    definition: p("A loop repeats a group of instructions. We call one pass through the group an iteration. Imagine pointing to the next group of letters with your finger. Python does that for you. On each pass, a `for` loop gives the next item a name you can use. When there is no next item, Python moves beyond the loop.", "الحلقة مجموعة تعليمات تتكرّر. نسمّي تنفيذها مرّة واحدة دورة. تخيّل أنك تشير بإصبعك إلى مجموعة الرسائل التالية. تتولّى بايثون هذه الخطوة عنك. في كل دورة تربط حلقة `for` العنصر التالي باسم تستطيع استخدامه. وعندما تنفد العناصر تتابع بايثون من بعد الحلقة."),
    explain: [
      p("Square brackets around values separated by commas make a list. It keeps their order. For now, think of [2, 3] as two slips of paper, one marked 2 and the other 3. The loop reads them in turn without removing either slip.", "تجمع الأقواس المربعة قيماً تفصلها فواصل في قائمة مرتّبة. تخيّل [2, 3] ورقتين تحمل الأولى الرقم 2 والثانية الرقم 3. تقرأ الحلقة الورقتين بالترتيب دون أن تحذف أياً منهما."),
      p("In `for size in [2, 3]`, we choose `size` as the name for one group’s size. The word `in` introduces the list to read from. A colon starts the body. Indent each instruction that must repeat. A line back at the original margin runs after the entire loop, even for an empty list.", "في `for size in [2, 3]` نختار الاسم `size` لعدد الرسائل في مجموعة واحدة. وتحدّد كلمة `in` القائمة التي نقرأ منها. تبدأ النقطتان جسم الحلقة. أزح كل تعليمة تريد تكرارها. يُنفّذ السطر العائد إلى الهامش بعد انتهاء الحلقة كلها حتى إن كانت القائمة فارغة."),
      p("For a running sum start at zero before the loop. Each addition uses the old total and the current item. After each pass the total describes exactly the items already visited. This rule lets you check an intermediate step.", "لجمع متراكم ابدأ بصفر قبل الحلقة. تستخدم كل عملية جمع المجموع السابق والعنصر الحالي. بعد كل دورة يمثّل المجموع العناصر التي زرتها بالضبط. بهذه القاعدة يمكنك فحص أي خطوة وسطية.")
    ],
    examples: [
      example(p("See each group", "شاهد كل مجموعة"), "for size in [2, 3]:\n    print(size)", "2\n3", p("The same print line runs with two different values.", "يُنفّذ سطر الطباعة نفسه بقيمتين مختلفتين."), p("Take 2 first and then 3.", "خذ 2 ثم 3."), p("Print once for each item.", "اطبع مرة لكل عنصر.")),
      example(p("Carry a total between visits", "انقل المجموع بين الدورات"), "total = 0\nfor size in [2, 3, 1]:\n    total = total + size\nprint(total)", "6", p("The intermediate totals are 2, 5 and 6. Only the final one is printed.", "المجاميع المرحلية هي 2 ثم 5 ثم 6. يُطبع الأخير فقط."), p("Set up once.", "هيّئ المجموع مرّة واحدة."), p("Visit each group in order.", "زُر المجموعات بالترتيب."), p("Read the old total before replacing it.", "اقرأ المجموع السابق قبل استبداله."), p("Leave the loop and show the sum.", "اخرج من الحلقة واعرض المجموع."))
    ],
    mistake: p("If you see only the last item as the total, check whether you reset total inside the loop.", "إذا ساوى المجموع آخر عنصر فقط فافحص هل صفّرت المجموع داخل الحلقة."),
    guided: p("Indent print to display every intermediate sum.", "أزح سطر الطباعة لعرض كل مجموع مرحلي."),
    independent: p("Count only nonempty groups in [0, 2, 0, 1].", "احسب عدد المجموعات غير الفارغة في [0, 2, 0, 1]."),
    hint: p("Nest an if inside for. Add one per qualifying group, regardless of its size.", "ضع if داخل for. أضف واحداً لكل مجموعة مستوفية للشرط مهما كان حجمها."),
    summary: p("A count grows by one per match. A sum grows by the size of that match.", "يزيد العدّ واحداً لكل تطابق. ويزيد المجموع بمقدار قيمة العنصر المطابق.")
  }),
  lesson({
    id: "while",
    title: p("Repeat while a condition holds", "كرّر ما دام الشرط متحقّقاً"),
    original: "learn-while",
    reference: "https://docs.python.org/3/tutorial/introduction.html",
    lead: p("A counter tells us how many trays are left. There is no list to follow. The stopping rule comes from the counter itself.", "يبيّن عدّاد عدد الصواني المتبقية. لا توجد قائمة نتتبّعها، بل نستمدّ قاعدة التوقّف من العدّاد نفسه."),
    term: p("A test before every pass", "اختبار قبل كل دورة"),
    definition: p("while evaluates a condition before entering the body, including the first time. A false condition skips the body. After the last indented instruction Python returns to the test.", "تقيّم while الشرط قبل دخول جسم الحلقة حتى في المرّة الأولى. إذا كان خاطئاً تتخطّى الجسم. وبعد آخر تعليمة مزاحة تعود بايثون إلى الاختبار."),
    explain: [
      p("A loop is a group of steps you can repeat. Each trip through the steps is one iteration. An if statement makes its choice once. A while loop asks the same question again after each iteration, so the answer can change as the work progresses.", "الحلقة مجموعة خطوات يمكن تكرارها. نسمّي كل مرور على الخطوات دورة. تفحص جملة if الشرط مرة واحدة. تعيد حلقة while طرح السؤال بعد كل دورة، لذلك قد تتغيّر الإجابة مع تقدّم العمل."),
      p("The sign > means greater than. Subtract one with - after processing each tray. Starting from a nonnegative whole number, this change must eventually bring the counter to zero.", "تعني > أكبر من. اطرح واحداً باستخدام - بعد معالجة كل صينية. عند البدء بعدد صحيح غير سالب لا بد أن يصل العدّاد إلى الصفر بهذه الخطوة."),
      p("An empty job is an important test. An instruction outside the loop can still announce completion when the initial test fails. Trace that case before deciding where the final message belongs.", "المهمة الفارغة اختبار مهم. يمكن لتعليمة خارج الحلقة إعلان الانتهاء حتى إذا فشل الاختبار الأول. تتبّع هذه الحالة قبل اختيار مكان الرسالة الأخيرة.")
    ],
    examples: [
      example(p("Reach zero", "الوصول إلى الصفر"), "left = 2\nwhile left > 0:\n    left = left - 1\nprint(left)", "0", p("The third test fails. There are only two subtractions.", "يفشل الاختبار الثالث. لا يحدث الطرح إلّا مرتين."), p("Start with two.", "ابدأ باثنتين."), p("Check what remains.", "اختبر المتبقّي."), p("Process one tray.", "عالج صينية واحدة."), p("Read the final counter.", "اقرأ العدد النهائي.")),
      example(p("Place the message carefully", "اختر موضع الرسالة بعناية"), 'left = 2\nwhile left > 0:\n    print(left)\n    left = left - 1\nprint("done")', "2\n1\ndone", p("Moving the inner print below subtraction would show 1 and 0.", "نقل الطباعة الداخلية إلى ما بعد الطرح يعرض 1 ثم 0."), p("Choose the starting count.", "اختر العدد الأولي."), p("Test before printing.", "اختبر قبل الطباعة."), p("Report the number before processing.", "اعرض العدد قبل المعالجة."), p("Move closer to zero.", "اقترب من الصفر."), p("Report completion once.", "أعلن الانتهاء مرة واحدة."))
    ],
    mistake: p("A missing update can keep the condition true forever. Check the update on paper before running a loop.", "قد يبقى الشرط صحيحاً إلى الأبد إن نسيت التحديث. افحصه على الورق قبل التشغيل."),
    guided: p("Start at zero. Which message remains?", "ابدأ من صفر. أي رسالة تبقى؟"),
    independent: p("Print an ascending counter from 1 through 4, once each.", "اطبع عدّاداً تصاعدياً من 1 إلى 4 مرّة لكل قيمة."),
    hint: p("Use a limit of 5 and increase by one.", "استخدم الحد 5 وزِد واحداً."),
    summary: p("A sound loop has a starting state, a test and a change that leads toward stopping.", "للحلقة السليمة حالة بداية واختبار وتغيير يقود إلى التوقّف.")
  }),
  lesson({
    id: "tuples",
    title: p("Keep related fields together", "اجمع الحقول المترابطة"),
    original: "learn-tuple",
    reference: "https://docs.python.org/3/tutorial/datastructures.html",
    lead: p("A station name and its count belong to one observation. Keeping two separate lists risks sorting one without the other.", "اسم المحطة وعددها ينتميان إلى ملاحظة واحدة. قد نرتّب إحدى القائمتين دون الأخرى إذا فصلناهما."),
    term: p("A fixed sequence of fields", "تسلسل ثابت من الحقول"),
    definition: p("A tuple groups values in order. Once created, its positions cannot be reassigned. Choose one when the positions have agreed meanings, such as name first and count second.", "تجمع الصفّة (tuple) القيم بالترتيب. بعد إنشائها لا يمكن استبدال عناصرها. تفيد حين يكون لكل موضع معنى متّفق عليه، كالاسم أوّلاً والعدد ثانياً."),
    explain: [
      p("A comma creates the grouping here. Parentheses show where it starts and ends. A single-item tuple needs a trailing comma, as in (3,). Without it (3) is just a number.", "تُنشئ الفاصلة هنا المجموعة ويحدّد القوسان بدايتها ونهايتها. تحتاج الصفّة ذات العنصر الواحد إلى فاصلة أخيرة مثل (3,). أمّا (3) فهو عدد فقط."),
      p("Two names on the left of = ask Python to unpack two items in order. This gives the positions names you can understand later. A tuple can still contain a list whose own contents can change.", "يطلب اسمان يسار = من بايثون فكّ عنصرين بالترتيب. هكذا تحمل المواضع أسماء مفهومة لاحقاً. وقد تضم الصفّة قائمة تظلّ محتوياتها قابلة للتغيير.")
    ],
    examples: [
      example(p("Read a known position", "اقرأ موضعاً معلوماً"), 'row = ("E", 3)\nprint(row[0])', "E", p("Indexing follows the list rule.", "تتبع الفهرسة قاعدة القوائم."), p("Pair the name and count.", "اربط الاسم بالعدد."), p("Select the first field.", "اختر الحقل الأوّل.")),
      example(p("Name the fields", "سمّ الحقول"), 'row = ("E", 3)\nname, count = row\nprint(name, count + 1)', "E 4", p("The original pair remains unchanged.", "يبقى الزوج الأصلي كما هو."), p("Start from the same pair.", "ابدأ بالزوج ذاته."), p("Bind E to name and 3 to count.", "اربط E بالاسم name والعدد 3 بالاسم count."), p("Display a calculated value.", "اعرض قيمة محسوبة."))
    ],
    mistake: p("Unpacking three items into two names raises ValueError. Count the fields on both sides.", "فك ثلاثة عناصر إلى اسمين يثير ValueError. عدّ الحقول في الطرفين."),
    guided: p("Reverse the two fields and adjust the names.", "اعكس ترتيب الحقلين وعدّل ترتيب الاسمين."),
    independent: p("Print each name and count from a list of two pairs.", "اطبع اسم كل محطة وعددها من قائمة فيها زوجان."),
    hint: p("Unpack the current pair inside a for loop.", "فكّ الزوج الحالي داخل حلقة for."),
    summary: p("Each iteration handles one row. Field order determines which name receives the number.", "تعالج كل دورة صفاً واحداً. يحدّد ترتيب الحقول الاسم الذي يتلقّى العدد.")
  }),
  lesson({
    id: "dictionaries",
    title: p("Find a value by name", "ابحث عن قيمة باسمها"),
    original: "learn-dict",
    reference: "https://docs.python.org/3/tutorial/datastructures.html",
    lead: p("How many readings did station E send? A list index identifies a position. We want a lookup that uses the station itself.", "كم قراءة أرسلت المحطّة E؟ يحدّد فهرس القائمة موضعاً. نريد بحثاً يستخدم اسم المحطّة نفسها."),
    term: p("Keys and values", "المفاتيح والقيم"),
    definition: p("A dictionary maps a key to a value. A key is a unique label within this dictionary. Several different keys may have equal values.", "يربط القاموس مفتاحاً بقيمة. المفتاح تسمية فريدة داخل هذا القاموس. يمكن أن تحمل مفاتيح مختلفة قيماً متساوية."),
    explain: [
      p("Braces enclose the dictionary. Within each entry a colon separates key from value. A comma separates entries. Square brackets ask for the value under one key.", "يحيط قوسان معقوفان بالقاموس. تفصل النقطتان المفتاح عن القيمة وتفصل الفاصلة بين المدخلات. يطلب القوسان المربّعان قيمة مفتاح بعينه."),
      p("An assignment to a key replaces its old value or adds a new entry. To count repeated names, get the old count first. The method `get` accepts a fallback for an absent key without inserting it.", "يستبدل الإسناد إلى مفتاح قيمته السابقة أو ينشئ مدخلاً. لعدّ الأسماء المتكررة اقرأ العدد السابق أوّلاً. تقبل الطريقة get قيمة بديلة عند غياب المفتاح دون إضافته.")
    ],
    examples: [
      example(p("One lookup", "بحث واحد"), 'counts = {"E": 4, "W": 2}\nprint(counts["E"])', "4", p("A letter now selects a count.", "يختار الحرف عدداً الآن."), p("Store two entries.", "خزّن مدخلين."), p("Use the exact key.", "استخدم المفتاح المطابق.")),
      example(p("Count repeated names", "عدّ الأسماء المتكرّرة"), 'counts = {}\nfor name in ["E", "W", "E"]:\n    counts[name] = counts.get(name, 0) + 1\nprint(counts["E"])', "2", p("The third visit sees the first E count and increases it.", "تجد الزيارة الثالثة العدد المسجّل لأول ظهور للحرف E فتزيده."), p("Start empty.", "ابدأ بقاموس فارغ."), p("Take names in order.", "خذ الأسماء بالترتيب."), p("Read zero for a new key, then store one more.", "اقرأ صفراً للمفتاح الجديد ثم خزّن القيمة بعد زيادتها واحداً."), p("Report one key.", "اعرض قيمة مفتاح واحد."))
    ],
    mistake: p('counts["N"] raises KeyError if N is missing. Use a default only when absence has a defined meaning.', 'يثير counts["N"] الخطأ KeyError عند غياب N. استخدم قيمة بديلة فقط إن كان للغياب معنى محدّد.'),
    guided: p("Add a second W and inspect both counts.", "أضف W أخرى وافحص العددين."),
    independent: p("Total the quantities in a list of station and count pairs by station.", "اجمع الكميات لكل محطة في قائمة من أزواج الاسم والعدد."),
    hint: p("Unpack the pair. Add its count instead of one.", "فكّ الزوج وأضف عدده بدلاً من واحد."),
    summary: p("A key identifies one running total even if observations arrive out of order.", "يحدّد المفتاح مجموعاً متراكماً واحداً حتى إن اختلط ترتيب الملاحظات.")
  }),
  lesson({
    id: "sets",
    title: p("Count distinct observations", "عدّ المشاهدات المختلفة"),
    original: "learn-set",
    reference: "https://docs.python.org/3/tutorial/datastructures.html",
    lead: p("Three messages can come from just two stations. Distinguish the number of messages from the number of senders.", "قد ترد ثلاث رسائل من محطّتين فقط. ميّز بين عدد الرسائل وعدد المرسلين."),
    term: p("Membership", "الانتماء إلى مجموعة"),
    definition: p("A set keeps distinct elements. Asking whether a value is present makes sense. Asking for the first position does not, because sets provide no positional ordering.", "تحتفظ المجموعة بعناصر متميّزة. نسأل عن وجود قيمة فيها ولا نطلب العنصر الأول، إذ لا توفّر المجموعة ترتيباً بالموضع."),
    explain: [
      p("set(names) consumes the items and keeps one representative of each distinct value. Use set() for an empty set. Empty braces create a dictionary.", "تقرأ set(names) العناصر وتحتفظ بممثّل واحد لكل قيمة مختلفة. استخدم set() لإنشاء مجموعة فارغة. القوسان المعقوفان الفارغان ينشئان قاموساً."),
      p("In an expression, in tests membership and returns a Boolean. The method add inserts one element. Adding the same value again leaves the size unchanged.", "في التعبير تختبر in وجود عنصر وتعيد قيمة منطقية. تُدخل الطريقة add عنصراً. إضافة القيمة نفسها مرّة أخرى لا تغيّر الحجم.")
    ],
    examples: [
      example(p("Measure two different things", "قِس شيئين مختلفين"), 'names = ["E", "E", "W"]\nprint(len(names), len(set(names)))', "3 2", p("The list retains both messages from E.", "تحتفظ القائمة برسالتي E."), p("Keep the original sequence.", "احتفظ بالتسلسل الأصلي."), p("Count all entries and then distinct entries.", "عدّ كل المدخلات ثم المختلفة منها.")),
      example(p("Recognize a repeat", "اكتشف التكرار"), 'seen = set()\nfor name in ["E", "E", "W"]:\n    print(name in seen)\n    seen.add(name)', "False\nTrue\nFalse", p("The question is whether we saw the name earlier.", "السؤال هو هل رأينا الاسم سابقاً."), p("No names yet.", "لا أسماء بعد."), p("Read one name.", "اقرأ اسماً."), p("Check before adding.", "اختبر قبل الإضافة."), p("Remember it for later.", "تذكّره للدورات اللاحقة."))
    ],
    mistake: p("Moving add above print makes every answer True. Check when the observation is made.", "نقل add قبل print يجعل كل جواب True. راجع توقيت الرصد."),
    guided: p("Add a final W and predict the final answer.", "أضف W في النهاية وتوقّع الإجابة الأخيرة."),
    independent: p("Print each name only on its first arrival, in arrival order.", "اطبع كل اسم عند أوّل وصول فقط بترتيب الوصول."),
    hint: p("Use if name in seen with else for new names.", "استخدم if name in seen وفرع else للأسماء الجديدة."),
    summary: p("Read the list for order and consult the set for membership.", "خذ الترتيب من القائمة واختبر الوجود بالمجموعة.")
  }),
  lesson({
    id: "functions",
    title: p("Give a calculation a name", "أعطِ الحساب اسماً"),
    original: "learn-function",
    reference: "https://docs.python.org/3/tutorial/controlflow.html",
    lead: p("Two desks use the same rule to count deliveries. If the rule changes we want one place to revise it.", "يتّبع مكتبان قاعدة واحدة لعدّ الرسائل. إذا تغيّرت القاعدة نريد تعديلها في موضع واحد."),
    term: p("Define, call and return", "التعريف والاستدعاء والإرجاع"),
    definition: p("A function is a named group of instructions that can receive values and give a result back. You already call print. Now you will define a calculation that another line can use.", "الدالة مجموعة تعليمات لها اسم ويمكن أن تستقبل قيماً وتعيد نتيجة. سبق أن استدعيت print. ستعرّف الآن حساباً يمكن لسطر آخر استخدامه."),
    explain: [
      p("def starts a definition. The name before the parentheses is the name to call. Inside them a parameter names an input. The colon introduces an indented body. Defining the function makes it available without running that body yet.", "تبدأ def التعريف. الاسم قبل القوسين هو اسم الاستدعاء. داخلهما يسمّي المعامل مدخلاً. تسبق النقطتان الجسم المزاح. يجعل التعريف الدالة متاحة دون تنفيذ جسمها بعد."),
      p("At a call, the actual value supplied is an argument. Python binds it to the parameter for this call. return ends the call and supplies a value where the call appeared. Printing only displays a value.", "عند الاستدعاء نمرّر قيمة فعلية تسمّى وسيطة. تربطها بايثون بالمعامل لهذا الاستدعاء. تنهي return الاستدعاء وتضع قيمة في موضعه. أمّا الطباعة فتعرض القيمة فقط.")
    ],
    examples: [
      example(p("One input", "مدخل واحد"), "def double(n):\n    return n * 2\nprint(double(3))", "6", p("Evaluate the inner call before print.", "قيّم الاستدعاء الداخلي قبل الطباعة."), p("Define double with parameter n.", "عرّف double بمعامل n."), p("Give the product back.", "أعد حاصل الضرب."), p("Supply 3 and display the result.", "مرّر 3 واعرض النتيجة.")),
      example(p("Reuse a result", "أعد استخدام النتيجة"), "def add(a, b):\n    return a + b\nfirst = add(2, 3)\nprint(add(first, 1))", "6", p("The second call receives 5 and 1. It does not repeat the first pair.", "يتلقّى الاستدعاء الثاني 5 و1 ولا يكرّر الزوج الأول."), p("Name two inputs separated by a comma.", "سمّ مدخلين بينهما فاصلة."), p("Combine the current inputs.", "اجمع المدخلين الحاليين."), p("Keep five for later.", "احتفظ بخمسة لوقت لاحق."), p("Call again with a new pair.", "استدعِ الدالة مرّة أخرى بزوج جديد."))
    ],
    mistake: p("Without return the call normally finishes with None. Adding that to a number raises TypeError.", "دون return تنتهي الدالة عادةً بالقيمة None. جمعها مع عدد يثير TypeError."),
    guided: p("Reverse the arguments and compare the sum.", "اعكس ترتيب الوسيطتين وقارن المجموع."),
    independent: p("Define a function that returns the total of a list, including an empty list.", "عرّف دالة تعيد مجموع قائمة حتى إن كانت فارغة."),
    hint: p("Place return after the loop but inside the function.", "ضع return بعد الحلقة وداخل الدالة."),
    summary: p("Returning inside the loop would stop at the first item. Empty input should still return zero.", "الإرجاع داخل الحلقة يتوقف عند العنصر الأول. ينبغي أن يعيد المدخل الفارغ صفراً.")
  }),
  lesson({
    id: "scope",
    title: p("Which name does Python read?", "أيّ اسم تقرأ بايثون؟"),
    original: "learn-scope",
    reference: "https://docs.python.org/3/tutorial/classes.html",
    lead: p("A helper uses the same name as the surrounding program. To predict the output, identify where each binding was made.", "تستخدم دالة مساعدة اسماً يستخدمه البرنامج المحيط أيضاً. لتوقّع المخرجات حدّد أين ارتبط كل اسم بقيمته."),
    term: p("Local scope", "النطاق المحلّي"),
    definition: p("Scope is the region where a name can be looked up. Each ordinary function call gets its own local bindings for parameters and assigned names. A name assigned at the top of the file belongs to the module, the file’s outer context.", "النطاق هو الحيّز الذي يمكن البحث فيه عن اسم. لكل استدعاء عادي ارتباطات محلية لمعاملاته والأسماء المسندة داخله. ينتمي الاسم المسند في أعلى الملف إلى الوحدة، أي السياق الخارجي للملف."),
    explain: [
      p("A parameter can hide an outer name. On return the caller continues with its own names. If the function returns an object, another name can keep that object available after the call ends.", "قد يحجب المعامل اسماً خارجياً. بعد العودة يتابع المستدعي بأسمائه الخاصة. إذا أعادت الدالة كائناً فيمكن لاسم آخر أن يبقيه متاحاً بعد انتهاء الاستدعاء."),
      p("Separate rebinding from mutation. Assigning a new number to a local name leaves the outer binding alone. Appending through a local name for a shared list changes the same list that the caller sees.", "ميّز بين ربط الاسم بقيمة جديدة وتعديل الكائن ذاته. إسناد عدد جديد إلى اسم محلي لا يغيّر الارتباط الخارجي. أمّا الإضافة إلى قائمة مشتركة باسم محلي فتغيّر القائمة التي يراها المستدعي.")
    ],
    examples: [
      example(p("Follow two bindings", "تتبّع ارتباطين"), "n = 7\ndef next_count(n):\n    return n + 1\nprint(next_count(2), n)", "3 7", p("The local n receives 2 while the outer n stays 7.", "يتلقّى n المحلي 2 ويبقى n الخارجي 7."), p("Keep seven outside.", "احتفظ بسبعة خارج الدالة."), p("Introduce a local parameter.", "عرّف معاملاً محلياً."), p("Use the local input.", "استعمل المدخل المحلي."), p("Display the return value and outer name.", "اعرض النتيجة والاسم الخارجي.")),
      example(p("Follow one shared list", "تتبّع قائمة مشتركة"), "def record(items):\n    items.append(3)\nlog = [1]\nrecord(log)\nprint(log)", "[1, 3]", p("The names differ but refer to one object.", "يختلف الاسمان ويشيران إلى كائن واحد."), p("Name the input items.", "سمّ المدخل items."), p("Change the supplied list.", "عدّل القائمة الممرّرة."), p("Create the caller’s list.", "أنشئ قائمة المستدعي."), p("Pass the list to record.", "مرّر القائمة إلى record."), p("Observe the change after return.", "لاحظ التغيير بعد العودة."))
    ],
    mistake: p("Reading a local name before assigning it can raise UnboundLocalError. Pass the needed value as a parameter.", "قراءة اسم محلي قبل إسناده قد تثير UnboundLocalError. مرّر القيمة المطلوبة كمعامل."),
    guided: p("Change only the outer n and predict which printed number changes.", "غيّر n الخارجي فقط وتوقّع أي عدد مطبوع يتغيّر."),
    independent: p("Write a helper that appends to a copy and returns it, preserving the caller’s list.", "اكتب دالة تضيف إلى نسخة وتعيدها مع الحفاظ على قائمة المستدعي."),
    hint: p("Use [:] before append.", "استخدم [:] قبل append."),
    summary: p("A private name does not make a shared object private. Check both lists after the call.", "الاسم المحلي لا يجعل الكائن المشترك خاصاً. افحص القائمتين بعد الاستدعاء.")
  }),
  lesson({
    id: "modules",
    title: p("Use a module", "استخدم وحدة برمجية"),
    original: "learn-module",
    reference: "https://docs.python.org/3/tutorial/modules.html",
    lead: p("Suppose a tray holds four letters. Nine letters need three trays because even a partially filled tray counts. Python has a tested way to round up.", "تتّسع الصينية لأربع رسائل. تحتاج تسع رسائل إلى ثلاث صوانٍ لأننا نحسب الصينية غير الممتلئة أيضاً. توفّر بايثون طريقة جاهزة للتقريب إلى الأعلى."),
    term: p("A library of named operations", "مكتبة من العمليات المسمّاة"),
    definition: p("A module groups related definitions behind a name. Python includes a standard library of modules. The math module collects mathematical operations. Importing it makes its name available in this file.", "تجمع الوحدة تعريفات مترابطة تحت اسم. تضمّ بايثون مكتبة معيارية من الوحدات. تجمع وحدة math عمليات رياضية. يجعل استيرادها اسمها متاحاً في الملف الحالي."),
    explain: [
      p("import math asks Python to locate and load that module if needed. A dot selects a name inside it. Parentheses call the selected function. Loading a module can run its top-level instructions, so use trusted sources.", "تطلب import math من بايثون العثور على الوحدة وتحميلها عند الحاجة. تختار النقطة اسماً فيها ويستدعي القوسان الدالة المختارة. قد ينفّذ التحميل تعليمات الوحدة الخارجية، لذا استخدم مصادر موثوقة."),
      p("The slash / divides two numbers. math.ceil returns the smallest integer greater than or equal to its input. For small positive counts it handles both a spare fraction and an exactly full final tray.", "تقسم / عددين. تعيد math.ceil أصغر عدد صحيح أكبر من المدخل أو مساوياً له. للأعداد الصغيرة الموجبة تعالج وجود كسر وامتلاء الصينية الأخيرة تماماً.")
    ],
    examples: [
      example(p("Round up", "قرّب إلى الأعلى"), "import math\nprint(math.ceil(2.25))", "3", p("Two is smaller than the supplied value.", "الاثنان أصغر من القيمة الممرّرة."), p("Load the standard module.", "حمّل الوحدة المعيارية."), p("Select ceil and pass a decimal number.", "اختر ceil ومرّر عدداً عشرياً.")),
      example(p("Check both sides of a boundary", "اختبر جانبي الحد"), "import math\nfor count in [8, 9]:\n    print(math.ceil(count / 4))", "2\n3", p("Dividing first gives 2.0 and 2.25.", "تعطي القسمة أولاً 2.0 و2.25."), p("Make math available once.", "أتِح math مرّة واحدة."), p("Use two neighboring counts.", "استخدم عددين متجاورين."), p("Divide, round up, then display.", "اقسم وقرّب للأعلى ثم اعرض."))
    ],
    mistake: p("NameError for math means the name is unavailable. Check the spelling and whether import ran before use.", "يشير NameError عند math إلى غياب الاسم. افحص التهجئة وهل نُفّذ الاستيراد قبل الاستخدام."),
    guided: p("Set capacity to five and try ten and eleven letters.", "اجعل السعة خمسة وجرّب عشر رسائل ثم إحدى عشرة."),
    independent: p("Write a trays function for small counts and positive capacities.", "اكتب دالة trays لأعداد صغيرة وسعات موجبة."),
    hint: p("Import once outside the function. Pass count and capacity separately.", "استورد مرّة خارج الدالة ومرّر العدد والسعة منفصلين."),
    summary: p("Exact multiples need no extra tray. Test zero as well as a partly filled tray.", "لا تحتاج المضاعفات التامة إلى صينية إضافية. اختبر الصفر وصينية غير ممتلئة.")
  }),
  lesson({
    id: "exceptions",
    title: p("Respond to an invalid reading", "تعامل مع قراءة غير صالحة"),
    original: "learn-exceptions",
    reference: "https://docs.python.org/3/tutorial/errors.html",
    lead: p("A missing count arrives as a dash. Replacing it with zero would turn missing information into a measurement. We need a separate outcome.", "وصلت شرطة مكان العدد المفقود. استبدالها بصفر يحوّل غياب المعلومة إلى قياس. نحتاج إلى نتيجة مستقلّة."),
    term: p("Exceptions and recovery", "الاستثناءات والتعافي"),
    definition: p("An exception signals that an operation cannot finish normally. Python stops following the ordinary sequence and looks for a matching handler. Without one, the program normally stops with a report showing the path to the error.", "يشير الاستثناء إلى تعذّر إتمام عملية بشكل عادي. تقطع بايثون التسلسل المعتاد وتبحث عن معالج مناسب. دون معالج يتوقّف البرنامج عادةً مع تقرير يبيّن المسار إلى الخطأ."),
    explain: [
      p("try introduces the indented operation to attempt. Align except with try and name the exception you can handle. ValueError here means a string was supplied but its characters did not describe a valid integer.", "تسبق try العملية المزاحة التي نجربها. حاذِ except مع try واذكر نوع الاستثناء الذي يمكنك معالجته. يعني ValueError هنا أن المدخل نص لكن محارفه لا تمثّل عدداً صحيحاً صالحاً."),
      p("An else after except runs when the try body completes without an exception. Keep the protected operation small so an unrelated mistake in the success path remains visible.", "يُنفّذ فرع else بعد except عندما يكتمل جسم try بلا استثناء. اجعل الجزء المحمي صغيراً ليظل أي خطأ آخر في مسار النجاح ظاهراً.")
    ],
    examples: [
      example(p("Follow a failed conversion", "تتبّع تحويلاً فاشلاً"), 'try:\n    print(int("-"))\nexcept ValueError:\n    print("missing")', "missing", p("The inner call fails before the outer print can run.", "يفشل الاستدعاء الداخلي قبل أن تُنفّذ الطباعة الخارجية."), p("Begin the attempt.", "ابدأ المحاولة."), p("Try to read a number.", "حاول قراءة عدد."), p("Match the conversion failure.", "طابق فشل التحويل."), p("Explain the missing value.", "بيّن غياب القيمة.")),
      example(p("Keep zero distinct", "ميّز الصفر"), 'for text in ["0", "-"]:\n    try:\n        count = int(text)\n    except ValueError:\n        print("missing")\n    else:\n        print(count)', "0\nmissing", p("Each item gets a separate attempt.", "لكل عنصر محاولة مستقلة."), p("Visit valid and invalid text.", "زُر النص الصالح ثم غير الصالح."), p("Start a fresh attempt.", "ابدأ محاولة جديدة."), p("Assign only on success.", "أسند عند النجاح فقط."), p("Handle invalid digits.", "عالج الصيغة غير الصالحة."), p("Report the gap.", "أعلن القيمة المفقودة."), p("Continue on success only.", "تابع عند النجاح فقط."), p("Display the valid count.", "اعرض العدد الصالح."))
    ],
    mistake: p("Printing count after both paths may reuse an old value from the previous iteration. Keep it in else.", "قد تعيد طباعة count بعد المسارين قيمة قديمة من الدورة السابقة. اتركها في else."),
    guided: p("Put the dash first. Confirm the valid item still appears.", "ابدأ بالشرطة وتحقّق من ظهور العنصر الصالح لاحقاً."),
    independent: p("Count invalid entries without losing valid zeroes.", "عدّ المدخلات غير الصالحة دون إهمال الأصفار الصحيحة."),
    hint: p("Increment a separate counter only inside except.", "زِد عدّاداً منفصلاً داخل except فقط."),
    summary: p("A failure to convert describes the input. It gives no numeric measurement.", "فشل التحويل يصف المدخل ولا يعطي قياساً عددياً.")
  }),
  lesson({
    id: "files",
    title: p("Read a text file safely", "اقرأ ملفاً نصّياً بعناية"),
    original: "learn-file",
    reference: "https://docs.python.org/3/tutorial/inputoutput.html",
    lead: p("A file stores data under a name. Reading one line at a time lets a program keep its place without first collecting every line in a list. We will practise with text held in memory so no host files are needed.", "يحفظ الملف بيانات تحت اسم. تتيح قراءة سطر في كل مرة متابعة الموضع دون جمع كل السطور في قائمة. سنتدرّب بنص في الذاكرة فلا نحتاج إلى ملفات الجهاز."),
    term: p("A stream and its position", "الدفق وموضع القراءة"),
    definition: p("A stream supplies data in sequence. io.StringIO creates a text stream in memory. Inside a quoted string, `\\n` represents one line break. Reading advances the current position.", "يقدّم الدفق البيانات بالتتابع. تنشئ io.StringIO دفقاً نصياً في الذاكرة. داخل النص المقتبس تمثّل الشرطة المائلة العكسية المتبوعة بالحرف n انتقالاً واحداً للسطر التالي. تقدّم القراءة موضع الدفق."),
    explain: [
      p('with opens a managed block. The name after as refers to the stream. Leaving the block closes it even on an error. For a trusted local text file the corresponding expression is open("counts.txt", "r", encoding="utf-8"). The first argument is its path, r requests reading and encoding specifies how bytes become characters.', 'تبدأ with كتلة تُدار مواردها تلقائياً. يشير الاسم بعد as إلى الدفق ويُغلق عند مغادرة الكتلة حتى عند الخطأ. لملف نصّي محلّي موثوق نستخدم open("counts.txt", "r", encoding="utf-8"). الوسيطة الأولى مساره وr تطلب القراءة وتحدّد encoding طريقة تحويل البايتات إلى محارف.'),
      p("read() consumes the remaining text by default. A second read at the end yields an empty string. Iterating instead supplies successive lines including their line breaks where present. int accepts surrounding whitespace.", "تستهلك read() بقية النص افتراضياً. تعيد القراءة الثانية في النهاية نصّاً فارغاً. وبدلاً من ذلك يقدّم التكرار الأسطر المتتالية مع نهاياتها إن وجدت. تقبل int الفراغات المحيطة بالعدد.")
    ],
    examples: [
      example(p("Read twice", "اقرأ مرتين"), 'import io\nwith io.StringIO("42") as stream:\n    print(stream.read())\n    print(len(stream.read()))', "42\n0", p("The second length describes what remains.", "يصف الطول الثاني ما تبقّى."), p("Load the stream tools.", "حمّل أدوات الدفق."), p("Open a two-character stream.", "افتح دفقاً من محرفين."), p("Read both characters.", "اقرأ المحرفين."), p("Measure the empty remainder.", "قِس الباقي الفارغ.")),
      example(p("Total two lines", "اجمع سطرين"), 'import io\ntotal = 0\nwith io.StringIO("2\\n3\\n") as stream:\n    for line in stream:\n        total = total + int(line)\nprint(total)', "5", p("The total outlives the open stream.", "يبقى المجموع بعد إغلاق الدفق."), p("Access io.", "أتِح io."), p("Initialize once.", "هيّئ مرّة واحدة."), p("Supply two lines.", "قدّم سطرين."), p("Read one line at a time.", "اقرأ سطراً في كل دورة."), p("Convert before adding.", "حوّل قبل الجمع."), p("Display after closing.", "اعرض بعد الإغلاق."))
    ],
    mistake: p("A read after close raises ValueError. Keep file operations inside with. StringIO does not test paths or permissions.", "قراءة دفق مغلق تثير ValueError. أبقِ عمليات الملف داخل with. لا تختبر StringIO المسارات أو الصلاحيات."),
    guided: p("Remove the final line break and check whether 3 still counts.", "احذف نهاية السطر الأخيرة وافحص هل ما زال العدد 3 محسوباً."),
    independent: p("Handle a blank line separately from the end of the stream.", "ميّز بين سطر فارغ ونهاية الدفق."),
    hint: p("A blank line contains a line break. Iteration stops at the end without yielding an extra line.", "يحتوي السطر الفارغ على نهاية سطر. ينتهي التكرار دون تقديم سطر إضافي."),
    summary: p("A stream has both contents and a position. Reopen it for a separate pass.", "للدفق محتوى وموضع. أعد فتحه لقراءة مستقلّة.")
  }),
  lesson({
    id: "objects",
    title: p("Give each station its own state", "خصّص حالة لكل محطّة"),
    original: "learn-object",
    reference: "https://docs.python.org/3/tutorial/classes.html",
    lead: p("Two stations follow the same counting rule but must never share a count. A class keeps the rule together with the data it uses.", "تتّبع محطّتان قاعدة عدّ واحدة لكن يجب ألّا تشتركا في العدّاد. يجمع الصنف القاعدة والبيانات التي تستعملها."),
    term: p("Classes and instances", "الأصناف والنُّسخ"),
    definition: p("A class describes a kind of object. Calling it creates an instance in this example. Each instance can have its own named values called attributes. A dot selects an attribute, just as it selects a method.", "يصف الصنف نوعاً من الكائنات. ينشئ استدعاؤه هنا نسخة. يمكن أن يكون لكل نسخة قيم مسمّاة تخصّها تُدعى سمات. تختار النقطة السمة كما تختار الطريقة."),
    explain: [
      p("class introduces the name. The indented definitions belong to the class. Python calls the specially named __init__ method to initialize a new instance. Each side of init has two underscores.", "تقدّم class الاسم. تنتمي التعريفات المزاحة إلى الصنف. تستدعي بايثون الطريقة ذات الاسم الخاص __init__ لتهيئة النسخة الجديدة. على كل جانب من init شرطتان سفليتان."),
      p("By convention the first parameter of an ordinary instance method is self. In a.add() Python supplies a as self. This explains why the definition has a parameter even though the call has empty parentheses.", "من المتعارف عليه تسمية المعامل الأول لطريقة النسخة self. في a.add() تمرّر بايثون a مكان self. لذلك يحتوي التعريف على معامل مع أن قوسي الاستدعاء فارغان.")
    ],
    examples: [
      example(p("Create one counter", "أنشئ عدّاداً"), "class Desk:\n    def __init__(self):\n        self.count = 0\na = Desk()\nprint(a.count)", "0", p("The value belongs to a.", "تخصّ القيمة الكائن a."), p("Define a kind of desk.", "عرّف صنف المكتب."), p("Initialize each new desk.", "هيّئ كل مكتب جديد."), p("Give this desk a zero count.", "صفّر عدّاد هذا المكتب."), p("Create the instance.", "أنشئ النسخة."), p("Read its attribute.", "اقرأ سمتها.")),
      example(p("Change one instance", "عدّل نسخة واحدة"), "class Desk:\n    def __init__(self):\n        self.count = 0\n    def add(self):\n        self.count = self.count + 1\na = Desk()\nb = Desk()\na.add()\nprint(a.count, b.count)", "1 0", p("Two calls to Desk create separate objects.", "ينشئ استدعاء Desk مرّتين كائنين مستقلّين."), p("Define Desk.", "عرّف Desk."), p("Prepare a new instance.", "جهّز نسخة جديدة."), p("Start at zero.", "ابدأ بصفر."), p("Define an action.", "عرّف إجراءً."), p("Update only the receiving desk.", "عدّل المكتب المتلقّي وحده."), p("Create the first desk.", "أنشئ المكتب الأول."), p("Create another desk.", "أنشئ مكتباً آخر."), p("Record one arrival at a.", "سجّل وصولاً واحداً في a."), p("Compare the two attributes.", "قارن السمتين."))
    ],
    mistake: p("If b = a replaces b = Desk(), both names refer to one desk. Check how many instances you created.", "إذا حلّ b = a مكان b = Desk() أشار الاسمان إلى مكتب واحد. راجع عدد النسخ التي أنشأتها."),
    guided: p("Call b.add() twice and compare counts.", "استدعِ b.add() مرتين وقارن العددين."),
    independent: p("Let each caller provide a starting count.", "اسمح لكل مستدعٍ بتحديد العدد الأولي."),
    hint: p("Add a parameter after self and pass it in Desk(3).", "أضف معاملاً بعد self ومرّره في Desk(3)."),
    summary: p("The class shares a rule. Each instance stores its own assigned count.", "يشترك الصنف في القاعدة وتحتفظ كل نسخة بعددها المسند إليها.")
  }),
  lesson({
    id: "debugging",
    title: p("Find the first wrong decision", "اعثر على أوّل قرار خاطئ"),
    original: "learn-test",
    reference: "https://docs.python.org/3/tutorial/errors.html",
    lead: p("A program can finish successfully and still give the wrong answer. To debug it, state what should happen before looking at what the code says.", "قد ينتهي البرنامج بنجاح ويعطي إجابة خاطئة. لتنقيحه اكتب ما ينبغي حدوثه قبل النظر إلى ما تقوله الشيفرة."),
    term: p("A test with an independent expectation", "اختبار بتوقّع مستقل"),
    definition: p("A tray holds three letters. It has room for one more at two, but cannot accept another at three. These observations come from the rule itself. Calculating the expected result with the same code would repeat its mistakes.", "تسع الصينية ثلاث رسائل. يتّسع المكان لرسالة عند وجود اثنتين ولا يتّسع عند وجود ثلاث. نستمدّ هاتين النتيجتين من القاعدة نفسها. حساب التوقّع بالشيفرة نفسها قد يكرّر الخطأ."),
    explain: [
      p("Compare the actual decision with the expected Boolean using ==. A False comparison identifies a disagreement. Work backward to the earliest expression where the two differ. Here <= accepts equality.", "قارن القرار الفعلي بالقيمة المنطقية المتوقّعة باستخدام ==. تكشف False وجود اختلاف. ارجع إلى أوّل تعبير يختلفان عنده. هنا تسمح <= بالتساوي."),
      p("Keep the failing example after changing the rule. Running it again guards against bringing back the same mistake. Check a neighboring input too, because a function that always rejects could pass the full-tray test.", "احتفظ بالمثال الفاشل بعد تعديل القاعدة. تكراره يكشف عودة الخطأ نفسه. اختبر قيمة مجاورة أيضاً لأن دالة ترفض دائماً ستجتاز اختبار الصينية الممتلئة.")
    ],
    examples: [
      example(p("Expose the disagreement", "أظهر الاختلاف"), "count = 3\nprint(count <= 3, False)", "True False", p("The first value is the faulty decision and the second is the expected one.", "الأولى نتيجة القرار الخاطئ والثانية النتيجة المتوقّعة."), p("Reproduce the boundary.", "أعد حالة الحدّ."), p("Display both decisions side by side.", "اعرض القرارين جنباً إلى جنب.")),
      example(p("Check the repair", "اختبر التصحيح"), "def fits(n):\n    return n < 3\nfor case in [(2, True), (3, False)]:\n    n, expected = case\n    print(n, fits(n) == expected)", "2 True\n3 True", p("True now means the test agrees, even when the desk rejects a letter.", "تعني True الآن تطابق الاختبار حتى لو رفض المكتب الرسالة."), p("Name the rule.", "سمّ القاعدة."), p("Exclude equality.", "استبعد المساواة."), p("Pair inputs with expectations.", "اجمع المدخلات والتوقّعات في أزواج."), p("Separate the two fields.", "افصل الحقلين."), p("Report agreement for each input.", "اعرض التطابق لكل مدخل."))
    ],
    mistake: p("A green result for one input says nothing about untested inputs. Name the cases you checked.", "نجاح حالة لا يخبرك بنتيجة الحالات الأخرى. اذكر الحالات التي اختبرتها."),
    guided: p("Restore <= and find the failing pair.", "أعد <= وحدّد الزوج الفاشل."),
    independent: p("Add a case above capacity and one for an empty tray.", "أضف حالة تتجاوز السعة وأخرى لصينية فارغة."),
    hint: p("Write the expected answers before running the comparison.", "اكتب الإجابات المتوقعة قبل المقارنة."),
    summary: p("An independent expectation and a nearby control distinguish a repair from an accidental match.", "يمكّننا التوقّع المستقل وحالة مقارنة مجاورة من تمييز الإصلاح من التطابق العارض.")
  }),
  lesson({
    id: "bytes",
    title: p("Read bytes as numbers", "اقرأ البايتات كأعداد"),
    original: "learn-py-octets",
    reference: "https://docs.python.org/3/library/stdtypes.html",
    lead: p("A file records two units with the values 2 and 1. Are they two readings or one larger number? Only an agreed format can tell us.", "يحتوي الملف وحدتين قيمتاهما 2 و1. هل هما قراءتان أم عدد واحد أكبر؟ تحدّد الإجابة صيغة متّفق عليها."),
    term: p("Eight binary digits", "ثمانية أرقام ثنائية"),
    definition: p("A bit is a digit with two choices, zero and one. Eight bits form one byte with 256 possible patterns. Python bytes stores an immutable sequence of values from 0 to 255. A single index yields an integer, whereas a slice still yields bytes.", "البتّ رقم له احتمالان، صفر أو واحد. تكوّن ثمانية بتّات بايتاً واحداً له 256 نمطاً ممكناً. تخزّن bytes في بايثون تسلسلاً غير قابل للتعديل من 0 إلى 255. تعطي الفهرسة المفردة عدداً صحيحاً وتعطي الشريحة بايتات."),
    explain: [
      p("Choose bytes to preserve a reading and bytearray for a working copy. For example, after raw = bytes([4]) and work = bytearray(raw), writing work[0] = 9 changes the copy. Reading raw[0] still gives 4. The next topic lets you change individual positions.", "استخدم bytes لحفظ القراءة وbytearray لإنشاء نسخة للعمل. مثلاً بعد raw = bytes([4]) وwork = bytearray(raw) يغيّر الإسناد work[0] = 9 النسخة. ما زالت قراءة raw[0] تعطي 4. في الموضوع التالي يمكنك تعديل مواضع منفردة."),
      p("In a decimal number the next position has ten times the weight. In a two-byte unsigned number the high byte has 256 times the weight of the low byte. Little-endian places the low byte first. Big-endian places the high byte first.", "في الكتابة العشرية يزيد وزن الخانة التالية عشرة أضعاف. في عدد غير موقّع من بايتين يكون وزن البايت الأعلى 256 ضعف وزن الأدنى. يضع الترتيب الصغير Little-endian البايت الأدنى أولاً ويضع الكبير Big-endian الأعلى أولاً."),
      p("int.from_bytes accepts the byte sequence and a word describing the order. Check the result first by multiplication. Changing the interpretation does not move the stored bytes.", "تستقبل int.from_bytes تسلسل البايتات وكلمة تصف الترتيب. راجع النتيجة بالضرب أولاً. لا يؤدّي تغيير التفسير إلى نقل البايتات المخزّنة.")
    ],
    examples: [
      example(p("Calculate the weights", "احسب الأوزان"), "raw = bytes([2, 1])\nprint(raw[0] + 256 * raw[1])", "258", p("One group of 256 plus two units gives 258.", "مجموعة واحدة من 256 ووحدتان تساوي 258."), p("Store two individual bytes.", "خزّن بايتين منفصلين."), p("Give the second byte the greater weight.", "أعطِ البايت الثاني الوزن الأكبر.")),
      example(p("Interpret the same input twice", "فسّر المدخل نفسه مرّتين"), 'raw = bytes([2, 1])\nprint(int.from_bytes(raw, "little"))\nprint(int.from_bytes(raw, "big"))', "258\n513", p("In the second interpretation the first byte contributes 512.", "في التفسير الثاني يساهم البايت الأول بقيمة 512."), p("Keep the order fixed.", "ثبّت الترتيب."), p("Use the low byte first.", "اعتبر الأدنى أوّلاً."), p("Use the high byte first.", "اعتبر الأعلى أوّلاً."))
    ],
    mistake: p("bytes(2) creates two zero bytes. Use bytes([2]) for one byte whose value is 2.", "تنشئ bytes(2) بايتين صفريين. استخدم bytes([2]) لبايت واحد قيمته 2."),
    guided: p("Swap the bytes and predict both numbers.", "بدّل البايتين وتوقّع العددين."),
    independent: p("Find two different bytes that form 256 in little-endian order.", "اختر بايتين مختلفين يمثّلان 256 بالترتيب الصغير."),
    hint: p("Ask how many complete groups of 256 are needed.", "اسأل كم مجموعة كاملة من 256 تحتاج."),
    summary: p("The byte order belongs to the format. An index still reads just one byte.", "ترتيب البايتات تحدّده الصيغة. يظلّ الفهرس الواحد قارئاً لبايت واحد فقط.")
  }),
  lesson({
    id: "records",
    title: p("Validate a small binary record", "تحقّق من سجلّ ثنائي صغير"),
    original: "learn-py-binary-file",
    reference: "https://docs.python.org/3/library/stdtypes.html",
    lead: p("Our practice format starts with one byte stating how many reading bytes follow. A record should consume the whole input. Can we detect an incomplete record without guessing the missing values?", "تبدأ صيغتنا التدريبية ببايت يحدّد عدد بايتات القراءة التالية. يجب أن يشغل السجل المدخل كاملاً. هل نكتشف السجل الناقص دون تخمين القيم المفقودة؟"),
    term: p("Declared and available length", "الطول المعلَن والمتاح"),
    definition: p("A field is a part of a record with a defined meaning. The first field is the length. Treat it as a claim. Measure the actual space left after the first byte and compare the two numbers.", "الحقل جزء من السجل له معنى محدّد. الحقل الأوّل هو الطول. اعتبره ادّعاءً وقِس المساحة المتبقية فعلاً بعد البايت الأول وقارن العددين."),
    explain: [
      p("A research script turns a specific question into a repeatable check. Start by stating the rule in words. Write down a valid example, a missing field and an extra byte before you code. Keep the original bytes available so another person can check your conclusion.", "يحوّل برنامج البحث سؤالاً محدداً إلى فحص قابل للتكرار. ابدأ بوصف القاعدة بالكلمات. دوّن مثالاً صالحاً وحالة حقل مفقود وحالة بايت زائد قبل كتابة الشيفرة. احتفظ بالبايتات الأصلية ليتمكّن شخص آخر من مراجعة استنتاجك."),
      p("A slice can return fewer bytes than requested without raising an error. Measure the full remainder rather than a slice cut to the claimed length. Otherwise an extra trailing byte could escape your check.", "يمكن أن تعيد الشريحة بايتات أقل من المطلوب دون خطأ. قِس كل الباقي عوضاً عن شريحة محدودة بالطول المعلن، وإلّا فقد يفوتك بايت زائد في النهاية."),
      p("Handle the empty input before reading position zero. A return inside if ends this call immediately. The remaining line therefore has a length byte available. A record containing just a zero byte legitimately describes zero readings.", "عالج المدخل الفارغ قبل قراءة الموضع صفر. تنهي return داخل if الاستدعاء فوراً. بالتالي يتوفّر بايت الطول في السطر اللاحق. السجل المؤلّف من بايت صفري واحد يصف صفراً من القراءات بصورة صحيحة.")
    ],
    examples: [
      example(p("Compare claim and measurement", "قارن الادّعاء بالقياس"), "raw = bytes([3, 8, 9])\nprint(raw[0], len(raw[1:]))", "3 2", p("The record claims three readings but supplies two.", "يعلن السجل ثلاث قراءات ويقدّم اثنتين."), p("Keep the original input.", "احتفظ بالمدخل الأصلي."), p("Exclude the length byte from the measurement.", "استبعد بايت الطول من القياس.")),
      example(p("Distinguish zero from absence", "ميّز الصفر من الغياب"), "def valid(raw):\n    if len(raw) == 0:\n        return False\n    return raw[0] == len(raw) - 1\nprint(valid(bytes([0])), valid(bytes([])))", "True False", p("Both inputs have no readings. Only one includes a length field.", "ليس في أيّ منهما قراءات. واحد منهما فقط يحتوي حقل طول."), p("Accept one record.", "استقبل سجلاً واحداً."), p("Check for a missing header.", "افحص غياب الترويسة."), p("Stop before indexing.", "توقّف قبل الفهرسة."), p("Require an exact match.", "اشترط التطابق التام."), p("Compare the two cases.", "قارن الحالتين."))
    ],
    mistake: p("Using <= silently accepts trailing data. Decide whether such data is legal from the format, not from a sample.", "تقبل <= بيانات زائدة دون تنبيه. حدّد جوازها من صيغة الملف لا من عيّنة واحدة."),
    guided: p("Test [2, 8, 9] and [1, 8, 9] as bytes.", "اختبر [2, 8, 9] و[1, 8, 9] على هيئة بايتات."),
    independent: p("Create a table of four cases covering missing, short, exact and extra data.", "أنشئ جدولاً من أربع حالات تغطّي الغياب والنقص والتطابق والزيادة."),
    hint: p("Keep the declared length constant while varying the number of readings.", "ثبّت الطول المعلن وغيّر عدد القراءات."),
    summary: p("Matching lengths establish a structural property. They say nothing about whether the readings themselves are trustworthy.", "يثبت تطابق الطولين خاصية بنيوية ولا يثبت موثوقية القراءات نفسها.")
  }),
  lesson({
    id: "compare-captures",
    title: p("Project · Compare two captures", "مشروع · قارن بين ملفّي بيانات"),
    original: "learn-py-file-identity",
    reference: "https://docs.python.org/3/tutorial/datastructures.html",
    lead: p("A second export should preserve every reading in order. A colleague checked only the sum. Build a small comparison tool that can explain a disagreement without silently repairing either input.", "ينبغي أن يحافظ التصدير الثاني على كل قراءة وترتيبها. تحقّق زميلك من المجموع فقط. ابنِ أداة مقارنة صغيرة تفسّر الاختلاف دون تعديل أي مدخل خفية."),
    term: p("State the contract before coding", "حدّد شروط المقارنة قبل البرمجة"),
    definition: p("Return to the one-byte length format used in the batch example. First validate each record independently. If either fails, report which input was invalid. Only compare readings for two valid records. Treat a change of order as a difference.", "عُد إلى صيغة الطول ذي البايت الواحد التي استخدمناها في مثال الدفعة. تحقّق من كل سجل منفرداً. إن فشل أحدهما فحدّد المدخل غير الصالح. لا تقارن القراءات إلا لسجلّين صالحين. اعتبر تغيّر الترتيب فرقاً."),
    explain: [
      p("Split the work into a validity function, a comparison of two sequences and a reporting step. A report should preserve the original inputs, the expected outcome, the measured result and any limitation. Keep expected results separate until you have actually run your own implementation.", "قسّم العمل إلى دالة للتحقّق ومقارنة تسلسلين وخطوة للإبلاغ. احتفظ في التقرير بالمدخلات الأصلية والتوقّع والنتيجة المقاسة والقيود. افصل التوقّعات عن القياسات حتى تشغّل تطبيقك فعلاً."),
      p("Use a control pair with identical bytes. Then change one property at a time. A swapped pair challenges a sum-based comparison. An extra byte challenges the validation stage. Keep those failures separate so a reviewer can locate the faulty decision.", "استخدم زوجاً ضابطاً ببايتات متطابقة. ثم غيّر خاصية واحدة في كل مرة. يختبر تبديل الترتيب قصور مقارنة المجاميع ويختبر البايت الزائد مرحلة التحقّق. افصل الفشلين ليتسنّى للمراجع تحديد القرار الخاطئ.")
    ],
    examples: [
      example(p("A counterexample", "مثال مضاد"), "left = bytes([2, 4, 7])\nright = bytes([2, 7, 4])\nprint(left == right)", "False", p("Both sums are eleven. Equality still fails because the order changed.", "المجموع أحد عشر في الحالتين. تفشل المساواة لأن الترتيب تغيّر."), p("Store the control record.", "خزّن السجل الضابط."), p("Swap only the readings.", "بدّل ترتيب القراءتين فقط."), p("Compare the entire sequences.", "قارن التسلسلين كاملين.")),
      example(p("Locate an observation", "حدّد موضع الملاحظة"), "raw = bytes([2, 4, 7])\nfor position in [1, 2]:\n    print(position, raw[position])", "1 4\n2 7", p("This is a probe for the known two-reading sample. Your solution must handle other lengths.", "هذا فحص للعيّنة المعروفة ذات القراءتين. ينبغي لحلّك معالجة أطوال أخرى."), p("Choose a known valid sample.", "اختر عيّنة صالحة معروفة."), p("Visit two known reading positions.", "زُر موضعي قراءتين معروفين."), p("Show the file offset beside each byte.", "اعرض الإزاحة بجانب كل بايت."))
    ],
    mistake: p("A hard-coded list of positions breaks on shorter records. Check both lengths before each indexed comparison.", "تخفق قائمة المواضع الثابتة عند قصر السجل. راجع الطولين قبل كل مقارنة بالفهرس."),
    guided: p("Write down the expected result for identical, swapped, truncated and empty inputs. Then implement validity alone.", "دوّن التوقّع لمدخلات متطابقة ومبدّلة ومبتورة وفارغة. ثم نفّذ التحقّق وحده."),
    independent: p("Build the comparison independently. Report the first differing offset or a length mismatch. Test the four cases and explain one limit of this format.", "ابنِ المقارنة بنفسك. أبلغ عن إزاحة أوّل اختلاف أو فرق الطول. اختبر الحالات الأربع واشرح قيداً واحداً للصيغة."),
    hint: p("After validation, handle unequal lengths first. For equal lengths walk both sequences with one index starting at 1.", "بعد التحقّق عالج اختلاف الطول أوّلاً. عند التساوي تتبّع التسلسلين بفهرس مشترك يبدأ من 1."),
    summary: p("A reviewable tool separates invalid input from changed data and gives a second person enough information to repeat the check.", "تميّز الأداة القابلة للمراجعة بين المدخل غير الصالح والبيانات المتغيّرة وتمنح شخصاً آخر معلومات تكفي لتكرار التحقّق.")
  })
];
export const readings = [
  ...chapter,
  ...more
].flatMap((r)=>{
  const app = applications[r.id];
  return [
    app ? {
      ...r,
      examples: [
        ...r.examples,
        app
      ]
    } : r,
    ...extensions[r.id] ?? []
  ];
}).flatMap((r)=>[
    ...additions[r.id] ?? [],
    r
  ]).map((r)=>reasoning[r.id] ? {
    ...r,
    sections: [
      ...r.sections,
      reasoning[r.id]
    ]
  } : r);
for (const r of readings)if (practice[r.id]) r.examples.push(practice[r.id]);
export const bookById = new Map(readings.map((r)=>[
    r.id,
    r
  ]));
export const levels = [
  p("Foundation", "الأساسيات"),
  p("Programmer", "المبرمج"),
  p("Developer", "المطوّر"),
  p("Systems programmer", "مبرمج الأنظمة"),
  p("Security programmer", "مبرمج الأمن"),
  p("Security researcher", "الباحث الأمني")
];
const topics = [
  p("From instructions to expressions", "من التعليمات إلى التعابير"),
  p("Text, choices and repetition", "النصوص والقرارات والتكرار"),
  p("Collections, functions and scope", "المجموعات والدوال والنطاق"),
  p("Building reliable programs", "بناء برامج موثوقة"),
  p("From bytes to numbers", "من البايتات إلى الأعداد"),
  p("Check a record before trusting it", "تحقّق من السجل قبل الاعتماد عليه"),
  p("Project · Compare two captures", "مشروع · قارن بين ملفّي بيانات")
];
const starts = [
  "programming",
  "conversion",
  "tuples",
  "modules",
  "bytes",
  "records",
  "compare-captures"
];
export const parts = starts.map((id, i)=>({
    title: topics[i],
    level: [
      0,
      1,
      1,
      2,
      3,
      4,
      5
    ][i],
    items: readings.slice(readings.findIndex((x)=>x.id === id), i === starts.length - 1 ? undefined : readings.findIndex((x)=>x.id === starts[i + 1]))
  }));
