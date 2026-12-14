import { end, unit } from "./c-unit.js";
import { pair as p } from "./chapter.js";
export const syntax = unit({
  id: "syntax",
  original: "learn-c-source",
  title: p("Statements, blocks and comments", "التعليمات والكتل والتعليقات"),
  lead: p("Look at a program as a sequence of instructions. How can a reader tell when an instruction ends, or which words are meant only for a person?", "انظر إلى البرنامج كسلسلة من التعليمات. كيف تعرف أين تنتهي التعليمة وأيّ الكلمات موجّهة إلى القارئ وحده؟"),
  term: p("A statement inside a block", "تعليمة داخل كتلة"),
  definition: p("A statement tells C to take a step. The braces around the body of main group statements into a block. Within this straight sequence the calls run in the order you write them.", "تحدّد التعليمة خطوة ينفّذها البرنامج. تجمع الأقواس المعقوفة حول جسم main التعليمات في كتلة. في هذا التسلسل البسيط تنفّذ الاستدعاءات بترتيب كتابتها."),
  mechanism: p("A comment explains intent to a human. During translation the compiler replaces comments with whitespace. The characters inside double quotes belong to a string, so a pair of slashes there stays visible.", "يشرح التعليق الغرض للقارئ. عند الترجمة تُستبدل التعليقات بفراغات. تنتمي المحارف بين علامتي الاقتباس المزدوجتين إلى نص، لذلك تبقى الشرطتان المائلتان داخله ظاهرتين."),
  syntax: p("End a call statement with a semicolon. A line break alone does not end it. // begins a comment up to the next newline. /* opens a block comment and */ closes it. The #include line is a preprocessing directive and needs no semicolon.", "اختم تعليمة الاستدعاء بفاصلة منقوطة. لا يكفي الانتقال إلى سطر جديد. تبدأ // تعليقاً لنهاية السطر وتفتح /* تعليقاً يغلقه */. سطر #include توجيه للمعالجة المسبقة ولا يحتاج إلى فاصلة منقوطة."),
  examples: [
    {
      name: p("Two separate steps", "خطوتان منفصلتان"),
      body: [
        [
          'puts("Start"); // first message',
          "Print Start and a newline. Ignore the comment.",
          "اطبع Start وسطرًا جديداً وتجاهل التعليق."
        ],
        [
          'puts("End");',
          "Print after the first call.",
          "اطبع بعد اكتمال الاستدعاء الأول."
        ]
      ],
      output: "Start\nEnd",
      explain: p("Each puts call ends its own line.", "ينهي كل استدعاء للدالة puts سطره.")
    },
    {
      name: p("Where the quotes end", "أين ينتهي النص؟"),
      body: [
        [
          "/* Keep the separator visible. */",
          "Explain why the symbols are needed.",
          "اشرح سبب الحاجة إلى الرموز."
        ],
        [
          'puts("A // B");',
          "Print the slashes as text.",
          "اطبع الشرطتين كنصّ."
        ]
      ],
      output: "A // B",
      explain: p("Only the first line is a comment.", "السطر الأول وحده تعليق.")
    }
  ],
  mistake: p("If the compiler expects a semicolon before the next call, inspect the end of the preceding statement. A block comment cannot contain another block comment.", "إذا توقّع المترجم فاصلة منقوطة قبل الاستدعاء التالي فافحص نهاية التعليمة السابقة. لا يمكن تداخل تعليقات الكتل."),
  guided: p("Move the two slashes outside the quotes, after the semicolon. Which characters remain?", "انقل الشرطتين إلى ما بعد الفاصلة المنقوطة خارج النص. أيّ المحارف تبقى؟"),
  independent: p("Print three steps of a recipe. Comment out the middle call and explain why the other two still run.", "اطبع ثلاث خطوات لوصفة. حوّل الاستدعاء الأوسط إلى تعليق واشرح لماذا يستمر تنفيذ الخطوتين الأخريين."),
  hint: p("Begin the middle line with //. Keep the braces.", "ابدأ السطر الأوسط بعلامة // وأبقِ الأقواس."),
  summary: p("Delimiters tell the translator which characters belong to code, text or commentary.", "تحدّد علامات الفصل للمترجم ما ينتمي إلى الشيفرة وما ينتمي إلى النص أو التعليق.")
});
export const casting = unit({
  id: "casting",
  original: "learn-c-expression",
  title: p("Convert a value without losing the question", "تحويل القيمة مع الحفاظ على معناها"),
  lead: p("A thermometer reads 18.75 degrees. A display needs whole degrees while an archive needs the original value. Keep the measurement and derive a second value for display.", "قراءة مقياس الحرارة 18.75 درجة. تحتاج شاشة العرض إلى درجات كاملة ويحتاج السجل إلى القراءة الأصلية. احتفظ بالقياس واشتقّ منه قيمة للعرض."),
  term: p("Implicit and explicit conversion", "التحويل الضمني والصريح"),
  definition: p("A conversion represents a value in another type. Assigning an int to a double converts it automatically. A cast requests a conversion directly. It changes the expression used here and leaves the source object alone.", "يمثّل التحويل القيمة بنوع آخر. إسناد int إلى double يحوّل العدد تلقائياً. يطلب التحويل الصريح تغيير النوع مباشرة. يخصّ التغيير التعبير الحالي وتبقى القيمة الأصلية في كائنها."),
  mechanism: p("For a finite double whose whole part fits in int, converting to int drops the fractional part toward zero. That moves a negative reading upward. It is neither rounding to nearest nor always rounding down.", "إذا كان الجزء الصحيح من قيمة double المنتهية يقع ضمن مجال int فإن التحويل إلى int يحذف الكسر باتجاه الصفر. لذلك ترتفع القيمة السالبة. هذا ليس تقريباً إلى الأقرب أو إلى الأسفل دائماً."),
  syntax: p("In (int)reading the type in parentheses applies to the next operand. Use %d for an int and %.2f for a double printed with two digits after the decimal point. Formatting does not change the stored value.", "في (int)reading ينطبق النوع بين القوسين على المعامل التالي. اعرض int باستخدام %d وdouble باستخدام %.2f لإظهار منزلتين عشريتين. التنسيق لا يغيّر القيمة المخزّنة."),
  examples: [
    {
      name: p("Keep the measurement", "الاحتفاظ بالقياس"),
      body: [
        [
          "double reading = 18.75;",
          "Keep the fraction.",
          "احتفظ بالكسر."
        ],
        [
          "int whole = (int)reading;",
          "Create a separate integer.",
          "أنشئ عدداً صحيحاً منفصلاً."
        ],
        [
          'printf("%.2f %d\\n", reading, whole);',
          "Display both forms.",
          "اعرض الصيغتين."
        ]
      ],
      output: "18.75 18",
      explain: p("The cast discards .75 only in whole.", "يُحذف الكسر في whole وحدها.")
    },
    {
      name: p("Below zero", "تحت الصفر"),
      body: [
        [
          "int part = (int)-2.75;",
          "Discard the negative fraction.",
          "احذف الجزء الكسري السالب."
        ],
        [
          "double copy = part;",
          "Convert the stored integer back.",
          "حوّل العدد المخزّن إلى نوع عشري."
        ],
        [
          'printf("%d %.2f\\n", part, copy);',
          "Inspect both values.",
          "افحص القيمتين."
        ]
      ],
      output: "-2 -2.00",
      explain: p("A later conversion cannot recover the discarded fraction.", "التحويل اللاحق لا يستعيد الكسر المحذوف.")
    }
  ],
  mistake: p("An out-of-range floating to integer conversion can have undefined behavior. Check the range before converting. A cast supplies no range check.", "قد يكون سلوك تحويل عدد عشري خارج المجال إلى عدد صحيح غير معرّف. افحص المجال قبل التحويل فلا يفحصه التحويل الصريح."),
  guided: p("Try -0.75 and 0.75. Explain why both produce zero.", "جرّب -0.75 و0.75 واشرح لماذا ينتج صفر في الحالتين."),
  independent: p("Compare converting 1.75 and 2.75 separately before adding with converting their sum once. Print both totals.", "قارن تحويل 1.75 و2.75 كلّاً على حدة قبل الجمع بتحويل المجموع مرة واحدة. اطبع الناتجين."),
  hint: p("Use parentheses around the sum to cast it as a unit.", "ضع المجموع بين قوسين لتحوّله كوحدة."),
  summary: p("Conversion order determines which information survives.", "يحدّد ترتيب التحويل ما يبقى من المعلومات.")
});
export const choice = unit({
  id: "switch",
  original: "learn-c-branch",
  title: p("Select a case with switch", "اختيار حالة باستخدام switch"),
  lead: p("A ticket machine assigns a number to each choice. For a few fixed codes we can put the actions next to their labels.", "تعطي آلة التذاكر رقماً لكل اختيار. عند التعامل مع رموز ثابتة قليلة يمكن وضع كل إجراء بجوار رمزه."),
  term: p("Case labels", "تسميات الحالات"),
  definition: p("A switch evaluates an integer expression once and transfers control to a matching case label. When nothing matches it uses default if present, otherwise execution resumes after the switch.", "تقيّم switch تعبيراً صحيحاً مرة واحدة ثم تنتقل إلى تسمية الحالة المطابقة. عند غياب التطابق تنتقل إلى default إن وُجدت أو تتابع بعد switch."),
  mechanism: p("A label marks a starting point. Execution continues from there, even past later labels, until a break or another transfer of control. Two adjacent labels can therefore share one action.", "تحدّد التسمية نقطة البدء. يستمرّ التنفيذ بعدها حتى عبر التسميات التالية إلى أن يصل إلى break أو تعليمة أخرى تغيّر المسار. لذلك يمكن لتسميتين متجاورتين مشاركة إجراء واحد."),
  syntax: p("Put the selection in parentheses and the alternatives in braces. Each case needs a distinct integer constant expression followed by a colon. End the action with break to leave the switch.", "ضع الاختيار بين قوسين والبدائل بين قوسين معقوفين. تحتاج كل case إلى تعبير صحيح ثابت مميّز تليه نقطتان. اختم الإجراء بـ break للخروج من switch."),
  examples: [
    {
      name: p("One ticket code", "رمز تذكرة واحد"),
      body: [
        [
          "int code = 1;",
          "Select the first option.",
          "اختر الخيار الأول."
        ],
        [
          "switch (code) {",
          "Inspect code.",
          "افحص الرمز."
        ],
        [
          'case 1: puts("Day");',
          "Print the day ticket.",
          "اطبع التذكرة اليومية."
        ],
        [
          "    break;",
          "Leave the switch.",
          "غادر كتلة الاختيار."
        ],
        [
          'default: puts("Unknown");',
          "Handle any other code.",
          "عالج أيّ رمز آخر."
        ],
        end
      ],
      output: "Day",
      explain: p("The break prevents printing Unknown.", "تمنع break طباعة Unknown.")
    },
    {
      name: p("Two routes, one price", "مساران بسعر واحد"),
      body: [
        [
          "int route = 2;",
          "Select route two.",
          "اختر المسار الثاني."
        ],
        [
          "switch (route) {",
          "Check the route number.",
          "افحص رقم المسار."
        ],
        [
          "case 1:",
          "Start here for route one.",
          "ابدأ هنا للمسار الأول."
        ],
        [
          "case 2:",
          "Route two joins the same action.",
          "يشترك المسار الثاني في الإجراء."
        ],
        [
          '    puts("Local");',
          "Print one shared fare class.",
          "اطبع فئة التعرفة المشتركة."
        ],
        [
          "    break;",
          "Finish the choice.",
          "أنهِ الاختيار."
        ],
        [
          'default: puts("Check map");',
          "Handle the remaining codes.",
          "عالج الرموز المتبقية."
        ],
        end
      ],
      output: "Local",
      explain: p("Both routes reach the same puts call.", "يصل المساران إلى استدعاء puts نفسه.")
    }
  ],
  mistake: p("A missing break can run two actions. Trace from the matching label until the first exit.", "قد يؤدّي غياب break إلى تنفيذ إجراءين. تتبّع من التسمية المطابقة حتى أول خروج."),
  guided: p("Set route to 1 and then 7. Locate the entry point each time.", "اجعل route تساوي 1 ثم 7 وحدّد نقطة الدخول في المرتين."),
  independent: p("Give routes 3 and 4 a shared Express fare. Test one local, one express and one unknown route.", "اجعل للمسارين 3 و4 تعرفة Express مشتركة. اختبر مساراً محلياً وسريعاً وآخر مجهولاً."),
  hint: p("Group labels before the first statement.", "اجمع التسميات قبل التعليمة الأولى."),
  summary: p("A case selects the entry point and break specifies the exit.", "تحدّد case نقطة الدخول وتحدّد break الخروج.")
});
export const whileLoop = unit({
  id: "while",
  original: "learn-c-loop",
  title: p("Test before or after a loop", "فحص الشرط قبل التكرار أو بعده"),
  lead: p("A printer should print nothing if its queue is empty. A status display should show the queue size at least once, even when it is zero. The test position makes that difference.", "لا ينبغي للطابعة طباعة شيء حين يكون الطابور فارغاً، بينما ينبغي لشاشة الحالة عرض الحجم مرة على الأقل حتى إذا كان صفراً. يحسم موضع الفحص هذا الفرق."),
  term: p("Loop condition", "شرط الحلقة"),
  definition: p("A loop repeats its body while a condition is true. In C zero means false and a nonzero value means true. A while loop tests first. A do...while loop runs the body first.", "تكرّر الحلقة جسمها ما دام الشرط صحيحاً. في C يدلّ الصفر على خطأ الشرط وأيّ قيمة غير صفرية على صحّته. تفحص while أولاً وتنفّذ do...while الجسم أولاً."),
  mechanism: p("Trace the value just before each test. Starting at two and subtracting one after each print gives tests at two, one and zero. The third test ends the loop. Every repeating path needs to move toward a stopping point.", "تتبّع القيمة قبل كل فحص. إذا بدأت باثنين وطرحت واحداً بعد كل طباعة فسيحدث الفحص عند اثنين وواحد وصفر. ينهي الفحص الثالث الحلقة. يجب أن يقترب كل مسار متكرّر من نقطة توقّف."),
  syntax: p("Put the condition in parentheses and group the repeated steps in braces. For do...while place do before the block and end the final while (condition) with a semicolon.", "ضع الشرط بين قوسين والخطوات بين قوسين معقوفين. في do...while اكتب do قبل الكتلة واختم while (condition) الأخيرة بفاصلة منقوطة."),
  examples: [
    {
      name: p("Print pending jobs", "طباعة المهام المعلّقة"),
      body: [
        [
          "int left = 2;",
          "Queue two jobs.",
          "ضع مهمتين في الطابور."
        ],
        [
          "while (left > 0) {",
          "Check before printing.",
          "افحص قبل الطباعة."
        ],
        [
          '    printf("%d\\n", left);',
          "Show the jobs remaining.",
          "اعرض العدد المتبقي."
        ],
        [
          "    left = left - 1;",
          "Finish one job.",
          "أنجز مهمة واحدة."
        ],
        end
      ],
      output: "2\n1",
      explain: p("Zero fails the test and is never printed.", "يفشل الصفر في الفحص فلا يُطبع.")
    },
    {
      name: p("Report an empty queue", "عرض طابور فارغ"),
      body: [
        [
          "int left = 0;",
          "Start empty.",
          "ابدأ بطابور فارغ."
        ],
        [
          "do {",
          "Enter once unconditionally.",
          "ادخل مرة بلا شرط."
        ],
        [
          '    printf("%d\\n", left);',
          "Report the current size.",
          "اعرض الحجم الحالي."
        ],
        [
          "    if (left > 0) left = left - 1;",
          "Remove a job only if one exists.",
          "أزِل مهمة إن وُجدت."
        ],
        [
          "} while (left > 0);",
          "Test after the report.",
          "افحص بعد العرض."
        ]
      ],
      output: "0",
      explain: p("The first report precedes the first test at the end of the loop.", "يسبق التقرير الأول أول فحص في نهاية الحلقة.")
    }
  ],
  mistake: p("A stray semicolon after an ordinary while condition makes its body empty. The update outside that loop may never run.", "تجعل الفاصلة المنقوطة الزائدة بعد شرط while العادية جسمها فارغاً. قد لا يُنفّذ التحديث الواقع خارج الحلقة أبداً."),
  guided: p("Start both queues at zero and compare how many reports appear.", "ابدأ الطابورين بصفر وقارن عدد التقارير."),
  independent: p("Use a while loop to print the even numbers from 6 down to 2. Repeat with an initial zero and require no output.", "اطبع الأعداد الزوجية من 6 إلى 2 تنازلياً باستخدام while. ابدأ بعدها بصفر واشترط عدم ظهور مخرجات."),
  hint: p("Subtract two per visit.", "اطرح اثنين في كل دورة."),
  summary: p("Choose the loop by asking whether zero visits are valid.", "اختر الحلقة وفق إمكان عدم دخولها إطلاقاً.")
});
export const skip = unit({
  id: "break",
  original: "learn-c-loop",
  title: p("Skip one step or stop a loop", "تخطّي دورة أو إنهاء الحلقة"),
  lead: p("Imagine a queue of numbered rooms. One room is closed for cleaning. In a second scenario the entire corridor closes at that room. The two routes need different instructions.", "تخيّل ممراً بغرف مرقّمة. في الحالة الأولى تُغلق غرفة للتنظيف، وفي الثانية يُغلق ما تبقّى من الممر بدءاً منها. يحتاج المساران إلى تعليمتين مختلفتين."),
  term: p("Loop control", "التحكم في الحلقة"),
  definition: p("In a while loop, continue skips the rest of this visit and checks the condition again. Break exits the nearest enclosing loop or switch, so execution continues after it.", "في حلقة while تتخطّى continue بقية الدورة الحالية وتعيد فحص الشرط. تنهي break أقرب حلقة أو كتلة switch تحيط بها فيستمر التنفيذ بعدها."),
  mechanism: p("Advance the room number before deciding whether to skip. Otherwise the same closed room could trigger continue forever. Trace the value at every check, including visits with no print.", "زِد رقم الغرفة قبل قرار التخطّي. وإلا قد تكرّر الغرفة المغلقة نفسها تعليمة continue إلى الأبد. تتبّع القيمة عند كل فحص بما في ذلك الدورات التي لا تطبع شيئاً."),
  syntax: p("Write the keyword followed by a semicolon. An if without braces here controls just the single statement after it. The print that follows is reached only when execution did not jump away.", "اكتب الكلمة المحجوزة ثم فاصلة منقوطة. تتحكّم if دون أقواس معقوفة هنا في تعليمة واحدة بعدها. لا يصل التنفيذ إلى الطباعة التالية إلا إذا لم يقفز بعيداً."),
  examples: [
    {
      name: p("Skip room two", "تخطّي الغرفة الثانية"),
      body: [
        [
          "int room = 0;",
          "Start before room one.",
          "ابدأ قبل الغرفة الأولى."
        ],
        [
          "while (room < 3) {",
          "Check for another room.",
          "افحص وجود غرفة تالية."
        ],
        [
          "    room = room + 1;",
          "Advance first.",
          "تقدّم أولاً."
        ],
        [
          "    if (room == 2) continue;",
          "Return to the test at two.",
          "عُد للفحص عند اثنين."
        ],
        [
          '    printf("%d\\n", room);',
          "Print open rooms.",
          "اطبع أرقام الغرف المفتوحة."
        ],
        end
      ],
      output: "1\n3",
      explain: p("Room three is still reachable.", "لا يزال الوصول إلى الغرفة الثالثة ممكناً.")
    },
    {
      name: p("End the walk", "إنهاء الجولة"),
      body: [
        [
          "int room = 0;",
          "Use the same start.",
          "استخدم البداية نفسها."
        ],
        [
          "while (room < 3) {",
          "Check the limit.",
          "افحص الحدّ."
        ],
        [
          "    room = room + 1;",
          "Advance to the next door.",
          "تقدّم للباب التالي."
        ],
        [
          "    if (room == 2) break;",
          "Leave the loop at two.",
          "غادر الحلقة عند اثنين."
        ],
        [
          '    printf("%d\\n", room);',
          "Report each visit before the exit.",
          "اعرض كل زيارة قبل الخروج."
        ],
        end,
        [
          'puts("End");',
          "Continue after the loop.",
          "تابع بعد الحلقة."
        ]
      ],
      output: "1\nEnd",
      explain: p("Leaving the loop does not leave main.", "الخروج من الحلقة لا ينهي main.")
    }
  ],
  mistake: p("Moving the advance below continue can trap the loop at two. Check all paths that return to the condition.", "نقل الزيادة إلى ما بعد continue قد يعلّق الحلقة عند اثنين. راجع كل المسارات العائدة إلى الشرط."),
  guided: p("Move each decision to room three and compare the printed room numbers.", "انقل القرارين إلى الغرفة الثالثة وقارن أرقام الغرف المطبوعة."),
  independent: p("Walk rooms one to six, skip two and stop before five. Print 1, 3 and 4 on separate lines.", "مُرّ على الغرف من واحد إلى ستة وتخطّ الثانية وتوقّف قبل الخامسة. اطبع 1 و3 و4 في أسطر منفصلة."),
  hint: p("Make both decisions before printing.", "اتّخذ القرارين قبل الطباعة."),
  summary: p("Continue skips one visit. Break ends the enclosing loop in these examples.", "تتخطّى continue دورة واحدة وتنهي break الحلقة المحيطة بها في هذه الأمثلة.")
});
