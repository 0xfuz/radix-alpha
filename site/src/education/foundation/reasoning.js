import { pair as p } from "./chapter.js";
// Worked reasoning comes before the code, with punctuation isolated by the reader.
export const reasoning = {
  operators: {
    title: p("Check the units before the result", "راجع الوحدات قبل مراجعة النتيجة"),
    paragraphs: [
      p("Suppose a board says 3 trays, 4 cups per tray, 2 loose cups. Write down what each number measures. Multiplying trays by cups per tray gives cups. Now you can add the loose cups. In `2 + 3 * 4` the multiplication happens first, so you get fourteen cups.", "تقول اللوحة إن لدينا ثلاث صوانٍ، في كلّ منها أربعة أكواب، وكوبين منفردين. حدّد ما يقيسه كل عدد. إذا ضربت عدد الصواني في عدد الأكواب في الصينية حصلت على عدد الأكواب، ويمكنك الآن إضافة الكوبين المنفردين. في التعبير `2 + 3 * 4` يجري الضرب أوّلاً فنحصل على أربعة عشر كوباً."),
      p("Moving the parentheses can silently change the question. In `(2 + 3) * 4` the two would need to be trays too. Both expressions are valid Python. Only one describes our table. An interpreter can check the spelling of the calculation without knowing which things you counted.", "قد يغيّر موضع القوسين المسألة من دون ظهور خطأ. يصحّ التعبير `(2 + 3) * 4` لو كان العدد اثنان يصف صينيّتين أيضاً. تقبل بايثون التعبيرين، لكن واحداً فقط يصف ما على الطاولة. يمكن للمفسّر التحقّق من صياغة الحساب دون أن يعرف ما الذي عددته.")
    ]
  },
  strings: {
    title: p("Think of a cut between characters", "تخيّل حدّاً فاصلاً بين المحارف"),
    paragraphs: [
      p("Write EAST on a strip of paper. There are four letters but five places to cut, including the two ends. Label those boundaries 0 through 4. A slice from 1 to 3 keeps the strip between those cuts, so you get AS. Its length is 3 minus 1. Adjacent slices can therefore share a boundary without repeating a character.", "اكتب EAST على شريط ورقي. هناك أربعة أحرف وخمسة مواضع للقصّ إذا حسبنا الطرفين. رقّم الحدود من 0 إلى 4. الشريحة من 1 إلى 3 هي ما يقع بين القصّتين، أي AS. طولها 3 ناقص 1. لذلك يمكن لشريحتين متجاورتين أن تشتركا في حدّ من دون تكرار أيّ حرف."),
      p("An index asks for one character at a position. A slice asks for the available part of a span. With four letters, position 4 is already past the last character. A slice ending at 9 still works because Python stops at the available end. When exactly four letters are required, check the length separately.", "يطلب الفهرس محرفاً واحداً في موضع بعينه، وتطلب الشريحة الجزء المتاح من مجال. في نصّ من أربعة أحرف يتجاوز الموضع 4 آخر حرف. تنجح شريحة تنتهي عند 9 لأن بايثون تتوقّف عند نهاية النص المتاح. إذا كان المطلوب أربعة أحرف بالضبط، فتحقّق من الطول على حدة.")
    ]
  },
  decisions: {
    title: p("Which side owns the boundary?", "إلى أيّ جهة تنتمي القيمة الحدّية؟"),
    paragraphs: [
      p("A shelf holds three boxes. The question is whether one more will fit. At two, yes. At three, no. At four, the record itself needs checking. The simple two-path program below combines the last two situations into one stop message. It is enough to protect the decision to add a box, but cannot explain why the count is too large.", "يتّسع الرف لثلاثة صناديق. هل يتّسع لصندوق إضافي؟ عند وجود صندوقين نعم، وعند وجود ثلاثة لا. أمّا إذا كان العدد أربعة فعلينا مراجعة السجل نفسه. يجمع البرنامج ذو المسارين أدناه الحالتين الأخيرتين في رسالة توقّف واحدة. يكفي ذلك لمنع الإضافة، لكنه لا يفسّر سبب تجاوز العدد للسعة."),
      p("If that distinction matters, put `elif count == 3:` between the first body and `else:`. Give it its own indented message. Python reaches that test only after the first one fails. For nonnegative counts the final branch can now mean only 'above capacity'.", "إذا كان التمييز مهمّاً، ضع `elif count == 3:` بين جسم الفرع الأوّل و`else:`. اكتب رسالة خاصة به في سطر مزاح. لا تصل بايثون إلى هذا الاختبار إلا بعد فشل الأوّل. ومع الأعداد غير السالبة لا يبقى للفرع الأخير سوى معنى واحد هو تجاوز السعة.")
    ]
  },
  lists: {
    title: p("Two equal readings can be different observations", "قد تتساوى قراءتان وتبقيان ملاحظتين مختلفتين"),
    paragraphs: [
      p("A thermometer reports four at noon and four at one o’clock. Keeping both entries preserves the fact that someone measured twice. Correcting the second observation uses position 1. Searching only for the number four cannot tell you which measurement was wrong.", "سجّل مقياس الحرارة أربع درجات ظهراً وأربعاً عند الواحدة. حفظ القيمتين يوثّق إجراء القياس مرّتين. لتصحيح الملاحظة الثانية نستخدم الموضع 1، فالبحث عن الرقم أربعة وحده لا يحدّد القياس الخاطئ."),
      p("To compare a correction with the original, take a slice that omits both limits, `readings[:]`. It starts at the beginning and extends to the end. This creates a separate outer list. With these numbers a later replacement in one list leaves the other unchanged. We will revisit that guarantee when the items are lists themselves.", "لمقارنة التصحيح بالأصل، خذ شريحة دون حدّين مكتوبين هكذا `readings[:]`. تبدأ من البداية وتمتدّ إلى النهاية. تنشئ هذه العملية قائمة خارجية منفصلة. مع هذه الأعداد لا يؤثّر استبدال عنصر في إحدى القائمتين في الأخرى. سنراجع حدود هذا الضمان عندما تكون العناصر نفسها قوائم.")
    ]
  },
  while: {
    title: p("Prove that there will be a last pass", "كيف نعرف أن للحلقة دورة أخيرة؟"),
    paragraphs: [
      p("With two trays the test sees 2, then 1, then 0. Three tests produce only two passes. A message before the subtraction announces the number about to be handled. Moving that message below the subtraction reports how many remain. The same calculation can answer either question depending on where you observe it.", "عند وجود صينيّتين يفحص الشرط 2 ثم 1 ثم 0. نحصل من ثلاثة اختبارات على دورتين فقط. تعلن الرسالة قبل الطرح العدد الذي سنعالجه، أمّا نقلها إلى ما بعد الطرح فيُظهر العدد المتبقّي. يجيب الحساب نفسه عن سؤالين مختلفين بحسب موضع الملاحظة."),
      p("If the subtraction lines up with `while`, it is outside the loop. For a positive start, Python keeps testing the same number and never reaches the subtraction. Diagnose this on paper. Find a quantity that must move closer to the stopping point on every path through the body.", "إذا حاذى سطر الطرح كلمة `while` خرج من الحلقة. مع قيمة بداية موجبة تستمر بايثون في اختبار العدد نفسه ولا تصل إلى الطرح. شخّص المشكلة على الورق. حدّد كمّية تقترب حتماً من نقطة التوقّف في كل مسار عبر جسم الحلقة.")
    ]
  },
  tuples: {
    title: p("Agree on the order before unpacking", "اتّفق على الترتيب قبل فكّ العناصر"),
    paragraphs: [
      p("For a map position, both the horizontal and vertical distances could be numbers. A pair containing 2 and 5 can describe two different locations if two people read it in opposite orders. Python matches positions, even if you reverse the names. Write a small example with unequal distances next to the rule 'horizontal first' so a swap is visible.", "في موقع على خريطة قد تكون المسافتان الأفقية والعمودية عددين. يمكن أن يصف الزوج 2 و5 مكانين مختلفين إذا قرأ شخصان القيمتين بترتيبين متعاكسين. تطابق بايثون المواضع حتى لو عكست الأسماء. اكتب مثالاً بمسافتين مختلفتين بجانب قاعدة «الأفقية أوّلاً» ليظهر أيّ تبديل.")
    ]
  },
  dictionaries: {
    title: p("A missing value and a measured zero", "قيمة مفقودة وصفر مقاس"),
    paragraphs: [
      p("A counter at the east door reports zero visitors. The west counter sent no report. Giving both a default of zero would produce the same total but would hide a broken counter. Use `'W' in counts` to ask whether the key exists. With a dictionary this expression checks the keys. It does not inspect visitor counts.", "أبلغ عدّاد الباب الشرقي عن صفر زائر، ولم يرسل عدّاد الباب الغربي تقريراً. إعطاء الاثنين صفراً افتراضياً ينتج المجموع نفسه لكنه قد يخفي عطلاً. استخدم `'W' in counts` للسؤال عن وجود المفتاح. يفحص هذا التعبير مفاتيح القاموس ولا يفتّش في أعداد الزوّار."),
      p("A default of zero makes sense for a different task, building counts as names arrive. On the first E, the lookup supplies zero and the assignment writes one. On the next E, the lookup returns one and the assignment replaces it with two. The lookup alone never updates the dictionary.", "يصلح الصفر الافتراضي لمهمّة أخرى، وهي بناء العدّادات عند وصول الأسماء. عند أوّل E تعطي القراءة صفراً ويكتب الإسناد واحداً. وعند E التالية تعطي القراءة واحداً ويستبدله الإسناد باثنين. لا تعدّل القراءة وحدها القاموس.")
    ]
  },
  sets: {
    title: p("Choose what you can afford to forget", "اختر ما يمكنك الاستغناء عنه"),
    paragraphs: [
      p("An attendance sheet contains E, E, W. Keep the list if the order of arrival matters. A dictionary of counts answers how many times E arrived. A set answers who attended at all. Starting with only the set, you cannot recover which name appeared twice. Keep the original list until you know which questions the report must answer.", "تحتوي ورقة الحضور على E ثم E ثم W. احتفظ بالقائمة إذا كان ترتيب الوصول مهمّاً. يجيب قاموس التكرارات عن عدد مرّات وصول E، وتخبرك المجموعة بمن حضر أصلاً. إذا بدأت بالمجموعة وحدها فلن تستعيد الاسم الذي تكرّر. احتفظ بالقائمة الأصلية حتى تعرف الأسئلة المطلوبة في التقرير."),
      p("Set members and dictionary keys need a stable lookup value called a hash. Python can use a string or a pair of strings for this purpose. A list can change and cannot serve as a member or key. For a lending record, a tuple of reader and book names can identify a distinct loan.", "تحتاج عناصر المجموعة ومفاتيح القاموس إلى قيمة ثابتة للبحث تُسمّى قيمة التجزئة (hash). تستطيع بايثون استخدام نص أو زوج من النصوص لهذا الغرض. القائمة قابلة للتغيير ولا تُقبل عنصراً في مجموعة أو مفتاحاً في قاموس. في سجل الإعارة يمكن لزوج مرتّب من اسم القارئ واسم الكتاب أن يحدّد إعارة مميّزة.")
    ]
  },
  functions: {
    title: p("Substitute the result where the call stood", "ضع النتيجة مكان الاستدعاء"),
    paragraphs: [
      p("Read `print(double(3))` as two jobs. The outer call needs a value before it can display anything. Pause it and follow `double(3)`. Inside that call the parameter stands for three. Once the function returns six, the pending expression behaves like `print(6)`. Only the outer call writes a line.", "اقرأ `print(double(3))` كمهمّتين. يحتاج الاستدعاء الخارجي إلى قيمة قبل أن يعرض شيئاً. أوقف تتبّعه مؤقّتاً وتابع `double(3)`. داخل هذا الاستدعاء يمثّل المُعامل العدد ثلاثة. عندما تعيد الدالة ستّة، يصبح التعبير المعلّق بمنزلة `print(6)`. يكتب الاستدعاء الخارجي وحده سطراً."),
      p("Replacing the return with a print inside the function changes that agreement. The inner print displays six. Reaching the end of the function without a return supplies `None`, so the outer print displays a second line. Keep calculation separate from display so the next caller can use the number in another calculation.", "يغيّر استبدال الإرجاع بطباعة داخل الدالة هذا الاتفاق. تعرض الطباعة الداخلية ستّة. وعندما نصل إلى نهاية الدالة دون إرجاع صريح تكون النتيجة `None`، فتطبع الدالة الخارجية سطراً ثانياً. افصل الحساب عن العرض كي يتمكّن المستدعي التالي من استخدام العدد في حساب جديد.")
    ]
  },
  scope: {
    title: p("Follow the name and then the object", "تتبّع الاسم ثم الكائن"),
    paragraphs: [
      p("A function receives a list. At first the caller’s name and the parameter both refer to it. Calling `items.append(3)` changes the shared list. In contrast, assigning `items = [3]` points the local name at a newly created list. After the function returns, the caller still has the original list. Ask which object was edited before blaming a change on scope.", "تستقبل دالة قائمة. في البداية يشير اسم المستدعي والمُعامل إلى القائمة نفسها. يغيّر الاستدعاء `items.append(3)` القائمة المشتركة. أمّا الإسناد `items = [3]` فيربط الاسم المحلّي بقائمة جديدة. بعد عودة الدالة يبقى لدى المستدعي الأصل. حدّد الكائن الذي عُدّل قبل أن تنسب التغيير إلى النطاق.")
    ]
  },
  modules: {
    title: p("Trace a name on each side of the dot", "تتبّع الاسم على جانبي النقطة"),
    paragraphs: [
      p("Imagine you have two notebooks with a page called limits. Naming the notebook first removes the ambiguity. In `math.ceil(2.1)`, Python first looks for the name `math` in your program. Then it looks for `ceil` inside that module. Finally the parentheses ask it to call the function with 2.1. The least integer greater than or equal to that number is three.", "تخيّل دفترين في كلّ منهما صفحة اسمها الحدود. يزيل تحديد الدفتر أوّلاً الالتباس. في `math.ceil(2.1)` تبحث بايثون أوّلاً عن الاسم `math` في برنامجك، ثم عن `ceil` داخل الوحدة. وأخيراً يطلب القوسان استدعاء الدالة بالقيمة 2.1. أصغر عدد صحيح أكبر من هذه القيمة أو مساوٍ لها هو ثلاثة."),
      p("If an import fails, check the module spelling and the environment that ran your file. If the import worked but the lookup after the dot failed, check the member name. These are separate questions. Installing a package cannot repair a misspelled attribute.", "إذا فشل الاستيراد فراجع كتابة اسم الوحدة والبيئة التي شغّلت ملفّك. إذا نجح الاستيراد وفشل البحث بعد النقطة فراجع الاسم المطلوب داخل الوحدة. لكل مرحلة سؤال مختلف. تثبيت حزمة لن يصلح خطأً إملائياً في اسم السمة.")
    ]
  },
  exceptions: {
    title: p("What should survive a failed conversion?", "ما الذي ينبغي الاحتفاظ به إذا فشل التحويل؟"),
    paragraphs: [
      p("Consider the sequence 4, a dash, then 2. A failed conversion never completes its assignment. If the name already held four, that old value is still there. Adding the value unconditionally below the error handler would count the first entry twice and produce ten instead of six.", "تأمّل التسلسل 4 ثم شرطة ثم 2. إذا فشل التحويل فلن يكتمل الإسناد. إذا كان الاسم مرتبطاً بأربعة من قبل تظلّ تلك القيمة في مكانها. إضافة القيمة بلا شرط بعد معالجة الخطأ ستحسب المدخل الأوّل مرّتين وتعطي عشرة بدلاً من ستّة."),
      p("Place the addition on the success path. Keep the rejected position for review. Repeat with the dash first. In that order, reading a previous value could fail immediately because no successful assignment has happened yet. A change in order can expose a defect that totals alone hide.", "ضع الجمع في مسار النجاح واحتفظ بموضع المدخل المرفوض للمراجعة. أعد التجربة والشرطة في البداية. قد تفشل قراءة القيمة السابقة فوراً في هذا الترتيب لأن أيّ إسناد لم ينجح بعد. يمكن لتغيير الترتيب كشف عيب تخفيه المجاميع وحدها.")
    ]
  },
  files: {
    title: p("Move from a sample to a file deliberately", "انتقل من العيّنة إلى الملف بخطوة محسوبة"),
    paragraphs: [
      p("A file is named data kept by the operating system. A path tells it where to look. A short path such as `counts.txt` is resolved from the running program’s current working directory, which may differ from the folder containing your source. A file that cannot be found and a file that opens with no lines require different responses.", "الملف بيانات محفوظة باسم يديرها نظام التشغيل. يحدّد المسار أين نبحث عنها. يبدأ البحث عن مسار قصير مثل `counts.txt` من مجلّد العمل الحالي للبرنامج، وقد يختلف عن مجلّد الشيفرة. عدم العثور على الملف وفتح ملف لا يحتوي على أسطر حالتان تستدعيان استجابتين مختلفتين."),
      p("First use the in-memory sample below and verify that two lines total five. In your own local Python environment you can create a UTF-8 text file containing those lines, replace only the expression between `with` and `as` with the read-only open call above, and check for the same total. The browser example has no access to that local path.", "ابدأ بالعيّنة الموجودة في الذاكرة أدناه وتحقّق من أن مجموع السطرين خمسة. في بيئة بايثون المحلّية لديك، أنشئ ملفاً نصّياً بترميز UTF-8 يحتوي السطرين. استبدل فقط التعبير بين `with` و`as` باستدعاء الفتح للقراءة المذكور أعلاه، وتحقّق من المجموع نفسه. لا يملك مثال المتصفّح وصولاً إلى ذلك المسار المحلّي.")
    ]
  },
  objects: {
    title: p("Find the owner of each change", "حدّد صاحب كل تغيير"),
    paragraphs: [
      p("Two desks begin at zero. After a visitor checks in at desk A the correct pair is one and zero. A program that stores a single total could give the correct overall answer and still lose the desk responsible. The second desk is a useful check precisely because nothing should happen to it.", "يبدأ مكتبان بعدّادين صفريّين. بعد تسجيل زائر في المكتب A يصبح العددان الصحيحان واحداً وصفراً. قد يحسب برنامج يحتفظ بمجموع واحد الإجمالي الصحيح لكنه يفقد هوية المكتب المسؤول. فائدة المكتب الثاني في الاختبار هي بالتحديد أن شيئاً لا ينبغي أن يتغيّر فيه."),
      p("Read `a.add()` as 'use the add method belonging to the desk reached through a'. Python passes that desk as the first argument automatically. This explains the apparent mismatch between the empty call parentheses and the parameter named `self` inside the method definition.", "اقرأ `a.add()` بمعنى «استخدم دالة الإضافة التابعة للمكتب الذي نصل إليه عبر a». تمرّر بايثون ذلك المكتب تلقائياً وسيطاً أوّلاً. يفسّر هذا لماذا نجد قوسين فارغين عند الاستدعاء ومُعاملاً اسمه `self` داخل تعريف الدالة.")
    ]
  },
  debugging: {
    title: p("Separate the decision from the test result", "ميّز بين نتيجة القرار ونتيجة الاختبار"),
    paragraphs: [
      p("Write the requirement in words before reading the function. A tray that holds three has no space when it already contains three. The expected answer at three is therefore False. A correct function also returns False. Comparing those two answers produces True, which means the test passed. The tray is still full.", "اكتب المطلوب بالكلمات قبل قراءة الدالة. صينية تتّسع لثلاث قطع لا يبقى فيها مكان عندما تضمّ ثلاثاً. إذن نتوقّع False عند ثلاث قطع. تعيد الدالة الصحيحة False أيضاً. تعطي مقارنة الإجابتين True، أي نجح الاختبار. ما زالت الصينية ممتلئة."),
      p("Change one character in the comparison to allow equality. The case with two items should keep passing. The one with three should fail. If both still pass, inspect where the expected answer came from. A check that computes it by calling the very function under test can agree with every defect.", "غيّر محرفاً واحداً في المقارنة لتسمح بالمساواة. ينبغي أن تستمر حالة القطعتين في النجاح وتفشل حالة الثلاث. إذا ظلّ الاختباران ناجحين فافحص مصدر الإجابة المتوقّعة. قد يوافق الاختبار على كل عيب إذا استمدّ توقّعه من الدالة نفسها التي يفحصها.")
    ]
  },
  bytes: {
    title: p("Build a byte from place values", "ابنِ بايتاً من أوزان الخانات"),
    paragraphs: [
      p("A bit is one choice between zero and one. A byte groups eight bits. Start at the right with weight one and double as you move left. The eight weights are 128, 64, 32, 16, 8, 4, 2 and 1 when read from the left. The pattern `00001101` selects eight, four and one. Adding them gives thirteen.", "البت اختيار واحد بين الصفر والواحد. يجمع البايت ثمانية بتات. ابدأ من اليمين بوزن واحد وضاعفه كلّما اتّجهت يساراً. الأوزان الثمانية من اليسار هي `128, 64, 32, 16, 8, 4, 2, 1`. يختار النمط `00001101` الأوزان ثمانية وأربعة وواحد، ومجموعها ثلاثة عشر."),
      p("A group of four bits has sixteen possible values. Hexadecimal gives each one a single digit, using 0 through 9 and then a through f for ten through fifteen. So thirteen becomes d, and the entire byte reads `0d`. Keep the leading zero when displaying a byte. It makes the boundary between neighboring bytes visible.", "لأربعة بتات ستّ عشرة قيمة ممكنة. يخصّص النظام الست عشري لكلّ قيمة خانة واحدة، من 0 إلى 9 ثم من a إلى f للعشرة حتى الخمسة عشر. لذلك نكتب ثلاثة عشر بالحرف d ونكتب البايت كاملاً `0d`. أبقِ الصفر الأوّل عند عرض البايت حتى تتّضح الحدود بين البايتات المتجاورة.")
    ]
  },
  encoding: {
    title: p("Count in the unit the format expects", "احسب بالوحدة التي يطلبها التنسيق"),
    paragraphs: [
      p("A label contains the Latin A and the Arabic م. In UTF-8 the first takes one byte, the second two. A field that promises two bytes has room for A and only the beginning of م. Cutting at that boundary leaves an incomplete character. With strict decoding the failure tells you the data or the boundary needs attention.", "تجمع التسمية بين الحرف اللاتيني A والميم العربية. في UTF-8 يشغل الأوّل بايتاً واحداً والثاني بايتين. يسع حقل طوله بايتان الحرف A وبداية الميم فقط. القطع عند هذا الحدّ يترك محرفاً ناقصاً. ينبّهك فشل فكّ الترميز الصارم إلى ضرورة مراجعة البيانات أو الحدّ الذي اخترته."),
      p("For a length measured in bytes, encode first and then measure the resulting bytes. Python counts Unicode code points in a string. A letter with a separate combining mark can count as two code points even if your eye sees a single letter.", "إذا كان الطول مقاساً بالبايتات فرمّز أوّلاً ثم قِس تسلسل البايتات الناتج. تحسب بايثون نقاط ترميز يونيكود في النص. قد يُحسب الحرف مع حركة منفصلة نقطتين حتى لو بدا للعين حرفاً واحداً.")
    ]
  },
  records: {
    title: p("Write down four cases before indexing", "اكتب أربع حالات قبل استعمال الفهرس"),
    paragraphs: [
      p("An empty input has no length byte. A single zero byte is a complete record with no readings. A two followed by only one reading promises too much. A one followed by two readings leaves unexplained data. In a format that allows exactly one record, both mismatches are errors, even though the second has enough data to read one item.", "لا يحتوي المدخل الفارغ بايتاً للطول. أمّا بايت الصفر وحده فيشكّل سجلاً كاملاً بلا قراءات. العدد اثنان وبعده قراءة واحدة يعد بأكثر ممّا لدينا. والعدد واحد وبعده قراءتان يترك بيانات بلا تفسير. في صيغة تسمح بسجل واحد فقط يُعدّ الاختلافان خطأً، حتى لو كفت بيانات الحالة الثانية لقراءة عنصر واحد."),
      p("There are two questions in order. Can we read the header at all? If so, does the declared size match what follows? Keeping them separate makes it possible to report an absent header without ever touching a missing position.", "رتّب السؤالين. هل يمكننا قراءة الترويسة أصلاً؟ إن أمكن، فهل يطابق الحجم المعلَن ما يليها؟ بفصلهما يمكنك الإبلاغ عن ترويسة مفقودة دون محاولة الوصول إلى موضع غير موجود.")
    ]
  },
  "compare-captures": {
    title: p("Distinguish an offset from an item number", "ميّز الإزاحة من ترتيب العنصر"),
    paragraphs: [
      p("Use a tiny example to settle the reporting convention. The bytes `[2, 4, 7]` begin with a length at offset zero. The first reading occupies offset one. If the final seven becomes eight, report offset two. Dropping the header before the comparison moves that difference to index one within the payload. Add the header size back when reporting the absolute position.", "حدّد طريقة الإبلاغ بمثال صغير. تبدأ البايتات `[2, 4, 7]` بطول عند الإزاحة صفر. تشغل القراءة الأولى الإزاحة واحداً. إذا تغيّر السبعة الأخير إلى ثمانية فأبلغ عن الإزاحة اثنين. حذف الترويسة قبل المقارنة ينقل الفرق إلى الفهرس واحد داخل الحمولة. أعد إضافة حجم الترويسة عند الإبلاغ عن الموضع المطلق."),
      p("A difference establishes that these samples disagree at a location. It cannot identify which sample is correct. Preserve both originals and describe the collection method separately. Another reader should be able to reproduce the offset without accepting your explanation of its cause.", "يثبت الاختلاف أن العيّنتين لا تتطابقان في موضع معيّن. لا يحدّد ذلك أيّهما صحيحة. احتفظ بالأصلين وصِف طريقة الجمع على حدة. ينبغي أن يستطيع قارئ آخر إعادة تحديد الإزاحة حتى لو لم يوافق على تفسيرك لسبب الاختلاف.")
    ]
  }
};
