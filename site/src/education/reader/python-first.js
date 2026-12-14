import { frame as f, pair as p } from "./model.js";
const intro = "https://docs.python.org/3/tutorial/introduction.html";
export const first = {
  id: "first-program",
  course: "python",
  title: p("Your first program", "برنامجك الأول"),
  lessons: [
    {
      id: "learn-instructions",
      title: p("What is a program?", "ما البرنامج؟"),
      minutes: 12,
      concept: p("Put two blank slips of paper on a table. Tell a partner to write OPEN on the first slip, then to write DONE on the second. You supplied instructions. The marks your partner can now see are a result. If you only describe the result you want, your partner still has to choose the steps. Programming means choosing those steps and writing them in a form a computer can follow. A computer is a machine that stores information and carries out specified operations on it.", "ضع ورقتين فارغتين على الطاولة. اطلب من زميل أن يكتب OPEN على الأولى ثم DONE على الثانية. ما أعطيته تعليمات، وما يستطيع زميلك رؤيته الآن نتيجة. لو وصفت النتيجة المطلوبة وحدها لبقي عليه اختيار الخطوات. البرمجة هي اختيار تلك الخطوات وكتابتها بصيغة يستطيع الحاسوب اتباعها. والحاسوب آلة تخزّن المعلومات وتنفّذ عليها عمليات محدّدة."),
      syntax: p("Our first diagram uses ordinary words. An instruction is an action to take. Order tells the reader which action comes first. Output is the information made visible. Treat each new line below as a separate action. No typing or software setup is needed for this paper exercise.", "يستعمل المخطط الأول كلمات عادية. التعليمة فعل مطلوب، والترتيب يحدّد أي الأفعال يسبق الآخر، والمخرجات هي المعلومات التي أصبحت ظاهرة. تعامل مع كل سطر جديد أدناه كفعل مستقل. يكفي القلم والورق لهذا التمرين."),
      mode: "model",
      frames: [
        f("Display OPEN", "OPEN", "Begin with an empty page. The first instruction adds one word.", "ابدأ بصفحة فارغة. تضيف التعليمة الأولى كلمة واحدة."),
        f("Display OPEN\nDisplay DONE", "OPEN\nDONE", "Keep what is already on the page. Carry out the second action below the first result. Reversing the instructions reverses the record of events.", "احتفظ بما على الصفحة. نفّذ الفعل الثاني تحت النتيجة الأولى. إذا عكست التعليمات انعكس ترتيب الأحداث المسجّلة.")
      ],
      fault: "Display the right result",
      diagnosis: p("Which result? A person could guess. A repeatable report needs an explicit action and explicit data. Replace “the right result” with the actual word to display.", "ما النتيجة المقصودة؟ قد يخمّن الإنسان. يتطلب التقرير القابل للتكرار فعلاً محدّداً وبيانات محدّدة. اكتب الكلمة الفعلية المطلوب عرضها."),
      task: p("Write instructions for a partner to record START, CHECK and END on separate lines. Cover your own expected output and compare their page with it.", "اكتب تعليمات لزميل لتسجيل START ثم CHECK ثم END على أسطر منفصلة. أخفِ الناتج المتوقع وقارن به صفحة زميلك."),
      starter: "Display START",
      referenceSolution: "Display START\nDisplay CHECK\nDisplay END",
      expected: "START\nCHECK\nEND",
      hints: [
        p("Count the visible lines you want.", "احسب الأسطر التي تريد رؤيتها."),
        p("Use one display action per word. Read your actions in order.", "خصّص فعل عرض لكل كلمة واقرأ الأفعال بالترتيب.")
      ],
      question: p("If the last two actions exchange places, which word becomes the final line?", "إذا تبادل الفعلان الأخيران موضعيهما فأي كلمة ستظهر في السطر الأخير؟"),
      answer: "CHECK",
      why: p("The final action now records CHECK. This is why a research log preserves event order.", "يسجّل الفعل الأخير الآن CHECK. لهذا نحافظ على ترتيب الأحداث في سجلّ البحث."),
      reference: intro
    },
    {
      id: "learn-execution",
      title: p("Source text and its interpreter", "النصّ المصدري ومفسّره"),
      minutes: 15,
      concept: p("A file is a named collection of information kept so it can be opened again. A text editor lets you change written characters in a file. The characters that describe a program are its source code. Saving them records your instructions. To carry them out you also need a program that understands their language. For this course that program is the Python interpreter. The operating system is the software that helps programs open files, receive input and show output.", "الملف مجموعة معلومات لها اسم، تُحفظ لتتمكن من فتحها مجدّداً. يتيح محرّر النصوص تغيير المحارف المكتوبة داخل الملف. المحارف التي تصف البرنامج هي شيفرته المصدرية. يحفظ تسجيلها تعليماتك. ولتنفيذها تحتاج أيضاً إلى برنامج يفهم لغتها؛ وهو هنا مفسّر بايثون. أما نظام التشغيل فهو البرمجيات التي تساعد البرامج على فتح الملفات واستقبال المدخلات وعرض المخرجات."),
      syntax: p("In Python, print is the name of a built-in action that displays a value. The opening and closing parentheses enclose what you give it. A pair of straight quotes tells Python where literal text begins and ends. A literal is a value written directly into the source. The quote marks belong to the instructions. The letters between them are the data.", "في بايثون print اسم لعملية متاحة مسبقاً تعرض قيمة. يحتوي القوسان المستديران ما تعطيه للعملية. يحدّد زوج من علامتَي الاقتباس المستقيمتين بداية نص مكتوب حرفياً ونهايته. القيمة الحرفية قيمة ترد مباشرة في المصدر. تنتمي علامتا الاقتباس إلى التعليمات أما الأحرف بينهما فهي البيانات."),
      frames: [
        f('print("open")', "open", "The interpreter recognizes the action, finds the four letters and sends them to output. By default print finishes the line.", "يتعرّف المفسّر إلى العملية ويجد الأحرف الأربعة ويرسلها إلى المخرج. وتنهي print السطر تلقائياً."),
        f('print("open")\nprint("done")', "open\ndone", "Both lines are source. Each call to print adds one line to the report. English text here is sample data; the same syntax accepts Arabic text.", "كلا السطرين مصدر. يضيف كل استدعاء لـprint سطراً إلى التقرير. النص الإنجليزي هنا عيّنة بيانات وتقبل الصياغة نفسها نصاً عربياً.")
      ],
      fault: 'print("open)',
      diagnosis: p("Syntax means the rules for writing an instruction. Python reports SyntaxError for the unfinished text. Look for the second quote before changing the word or its spelling.", "الصياغة هي قواعد كتابة التعليمة. تبلغ بايثون عن SyntaxError للنص غير المغلق. ابحث عن علامة الاقتباس الثانية قبل تعديل الكلمة أو تهجئتها."),
      task: p("Build a two-line report. Display sensor on the first line and ready on the second. Begin with a working single-line version and add one instruction.", "ابنِ تقريراً من سطرين. اعرض sensor في الأول وready في الثاني. ابدأ بنسخة سليمة من سطر واحد ثم أضف تعليمة."),
      starter: 'print("sensor")',
      referenceSolution: 'print("sensor")\nprint("ready")',
      expected: "sensor\nready",
      hints: [
        p("Give each call exactly one text value.", "أعطِ كل استدعاء قيمة نصية واحدة."),
        p("Close the quotes before you close the parentheses.", "أغلق علامتَي الاقتباس قبل إغلاق القوسين.")
      ],
      question: p('What single word appears when Python reads print("pending")?', 'ما الكلمة الوحيدة التي تظهر عند قراءة بايثون للتعليمة print("pending")؟'),
      answer: "pending",
      why: p("print displays the text between the quotes. Keeping source separate from output lets another reader reproduce a report.", "تعرض print النص بين علامتَي الاقتباس. تمييز المصدر عن المخرج يتيح لقارئ آخر إعادة إنتاج التقرير."),
      reference: intro
    },
    {
      id: "learn-run",
      title: p("Save, run, change and run again", "احفظ وشغّل وعدّل ثم أعد التشغيل"),
      minutes: 14,
      concept: p("IDLE is an editor and learning environment supplied with many Python installations. On a machine that already has Python and IDLE, open IDLE, choose File → New File, type the first example, save it as note.py and choose Run → Run Module. The editor contains source. The separate output window shows what happened. A directory is a named group of files. Record the directory and file name so that next time you open the same source. In RADIX you can follow the checked examples and edit a draft without a local installation.", "IDLE محرّر وبيئة تعلّم تتضمنها توزيعات كثيرة من بايثون. على جهاز تتوفر فيه بايثون وIDLE، افتح IDLE واختر File ثم New File واكتب المثال الأول واحفظه باسم note.py واختر Run ثم Run Module. تحتوي نافذة التحرير المصدر وتُظهر نافذة المخرجات المنفصلة ما حدث. المجلد مجموعة ملفات ذات اسم. دوّن اسم المجلد والملف لتفتح المصدر نفسه في المرة التالية. تستطيع في راديكس تتبّع الأمثلة المفحوصة وتحرير مسودة دون تثبيت محلي."),
      syntax: p("The ending .py conventionally identifies Python source. It does not perform an action by itself. In the examples, change only the text between the quotes. A new run reads the saved instructions from the beginning. Already displayed results belong to their original run.", "تدل اللاحقة ‎.py عرفاً على مصدر بايثون ولا تنفّذ عملاً بذاتها. غيّر في المثالين النص بين الاقتباسين فقط. تقرأ عملية التشغيل الجديدة التعليمات المحفوظة من بدايتها. أما النتائج المعروضة سابقاً فتخصّ تشغيلها الأصلي."),
      frames: [
        f('print("draft")', "draft", "Save the first version and run it once. Write the result next to the file name.", "احفظ النسخة الأولى وشغّلها مرة. اكتب النتيجة بجوار اسم الملف."),
        f('print("reviewed")', "reviewed", "Change one word, save the file and run again. Compare the two records. Changing the editor text alone does not update earlier output.", "غيّر كلمة واحدة واحفظ الملف ثم أعد التشغيل. قارن السجلّين. لا يغيّر تعديل النص في المحرّر المخرجات السابقة.")
      ],
      fault: 'print("draft")',
      diagnosis: p("Seeing draft when you expected reviewed is a logic or workflow problem. This source is valid. Check the saved file and which copy you ran before investigating the interpreter.", "ظهور draft حين تتوقع reviewed مشكلة منطقية أو إجرائية. المصدر صحيح الصياغة. تحقّق من الملف المحفوظ والنسخة التي شغّلتها قبل البحث في عمل المفسّر."),
      task: p("Create a report that prints run-A. Save a second version that prints run-B. Keep each output beside its matching source.", "أنشئ تقريراً يطبع run-A. احفظ نسخة ثانية تطبع run-B واحتفظ بكل مخرج بجانب مصدره المطابق."),
      starter: 'print("run-A")',
      referenceSolution: 'print("run-B")',
      expected: "run-B",
      hints: [
        p("Edit the data inside the quotes.", "عدّل البيانات بين علامتَي الاقتباس."),
        p("Make a second observation after saving the changed file.", "سجّل مشاهدة ثانية بعد حفظ الملف المعدّل.")
      ],
      question: p("You saved the second version and ran it twice. What does the last run display?", "حفظت النسخة الثانية وشغّلتها مرتين. ماذا يعرض التشغيل الأخير؟"),
      answer: "run-B",
      why: p("The program has one instruction and takes no input. Repeating it produces the same text.", "تضم النسخة تعليمة واحدة ولا تستقبل مدخلاً. ينتج عن تكرارها النص نفسه."),
      reference: "https://docs.python.org/3/library/idle.html"
    },
    {
      id: "learn-syntax",
      title: p("Find a punctuation error", "البحث عن خطأ في الصياغة"),
      minutes: 15,
      concept: p("Python reads a source file according to a grammar, a set of rules about which characters may go together. Before running this script CPython checks its structure and compiles it into internal instructions. CPython is the implementation used for the checked examples. If the structure is incomplete it cannot finish that step. Even a valid line earlier in that same script then produces no output.", "تقرأ بايثون الملف وفق قواعد تحدّد أي المحارف يصح اجتماعها. قبل تشغيل هذا الملف يتحقق CPython من بنيته ويترجمه إلى تعليمات داخلية. وCPython هو تطبيق بايثون المستخدم لفحص أمثلتنا. إذا كانت البنية ناقصة فلن يكتمل هذا الإجراء، وعندها لن ينتج حتى السطر الصحيح السابق في الملف نفسه أي مخرج."),
      syntax: p("Read from the outside in. Find the action's name, then match the opening parenthesis with its closing partner. Inside, match the text delimiters. You may use single or double straight quotes. Choose a matching pair. A space inside the quotes is data and a space between two valid instructions cannot replace the punctuation that separates them.", "اقرأ من الخارج إلى الداخل. ابحث عن اسم العملية ثم طابق قوس الفتح مع قوس الإغلاق. طابق داخل القوسين علامتَي النص. يمكنك استعمال اقتباسين مستقيمين مفردين أو مزدوجين شرط تطابق الزوج. المسافة بين الاقتباسين من البيانات، أما المسافة بين تعليمتين فلا تُغني عن الفاصل الذي تتطلبه صياغتهما."),
      frames: [
        f("print('log')", "log", "Both quotes are single. The output contains three letters.", "الاقتباسان مفردان والمخرج مؤلّف من ثلاثة أحرف."),
        f('print("log one")\nprint("log two")', "log one\nlog two", "Each line has a complete pair of quotes and parentheses. The spaces separating the words survive in the result.", "يضم كل سطر زوجاً كاملاً من علامات الاقتباس والأقواس. وتظل المسافة بين الكلمتين في الناتج.")
      ],
      fault: 'print("first")\nprint("second"',
      diagnosis: p("The second line leaves a parenthesis open. Recent CPython versions report SyntaxError and identify the unclosed parenthesis. The pointer shows where Python detected a problem. Compare the lines character by character; do not delete the first line to hide the error.", "يترك السطر الثاني قوساً مفتوحاً. تبلغ الإصدارات الحديثة من CPython عن SyntaxError وتشير إلى القوس غير المغلق. تحدّد الإشارة الموضع الذي اكتشفت فيه الأداة المشكلة. قارن السطرين محرفاً محرفاً ولا تحذف السطر الأول لإخفاء الخطأ."),
      task: p("Repair the starter so that it prints both labels in order. Then deliberately remove one quote, predict the effect, and restore it.", "أصلح المسودة لتطبع التسميتين بالترتيب. احذف بعد ذلك اقتباساً عن قصد وتنبّأ بالأثر ثم أعده."),
      starter: 'print("first")\nprint("second"',
      referenceSolution: 'print("first")\nprint("second")',
      expected: "first\nsecond",
      hints: [
        p("Check the end of each line.", "افحص نهاية كل سطر."),
        p("The second call has a closing quote. It still needs its closing parenthesis.", "للاستدعاء الثاني اقتباس إغلاق لكنه يحتاج إلى قوس الإغلاق.")
      ],
      question: p("How many output lines does the broken two-line file produce when run as a saved script?", "كم سطر مخرجات ينتجه الملف المكسور ذو السطرين عند تشغيله كبرنامج محفوظ؟"),
      answer: "0",
      why: p("Parsing fails before the first instruction runs. The diagnostic is separate from normal program output.", "يفشل تحليل الصياغة قبل تنفيذ أول تعليمة. رسالة التشخيص منفصلة عن المخرج العادي."),
      reference: "https://docs.python.org/3/tutorial/errors.html#syntax-errors"
    }
  ],
  assessment: {
    id: "assess-first",
    title: p("Publish a two-line observation", "إصدار مشاهدة من سطرين"),
    brief: p("Write a new source file that records a station label and a status on separate lines. Make a second version that changes only the status. Give a partner the two sources without their outputs and ask them to match each one.", "اكتب ملفاً جديداً يسجّل تسمية محطة وحالتها على سطرين منفصلين. أنشئ نسخة ثانية تغيّر الحالة وحدها. أعطِ زميلاً المصدرين دون المخرجات واطلب منه مطابقة كل مصدر بنتيجته."),
    criteria: p("Both files must be syntactically valid. Keep the station unchanged, show the two outputs, and explain one repair you made while writing.", "يجب أن تصحّ صياغة الملفين. أبقِ المحطة ثابتة واعرض المخرجين واشرح إصلاحاً أجريته أثناء الكتابة."),
    example: 'print("north")\nprint("ready")',
    output: "north\nready",
    prompt: p("In the sample, swap the two complete instructions. Which word now appears last?", "في المثال، بدّل موضعي التعليمتين كاملتين. أي كلمة تظهر أخيراً؟"),
    answer: "north",
    reason: p("Source order controls these two calls. The station label is now printed second.", "يتحكّم ترتيب المصدر في هذين الاستدعاءين. تُطبع تسمية المحطة الآن ثانياً.")
  }
};
