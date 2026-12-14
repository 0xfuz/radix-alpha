import { cApplications } from "./c-applications.js";
import { pair as p } from "./chapter.js";
import { abi, done, end, gcc, stdlib, unit } from "./c-unit.js";
import { casting, choice, skip, syntax, whileLoop } from "./c-topics.js";
export const cParts = [
  {
    level: 0,
    title: p("From a source file to a value", "من الملف المصدري إلى القيمة"),
    items: [
      unit({
        id: "start",
        original: "learn-c-source",
        reference: gcc,
        title: p("How a C program begins", "كيف يبدأ برنامج بلغة C"),
        lead: p("A visitor needs to know which room is open. Before writing code, decide what the visitor should see. Start with a single line. You need no earlier programming experience.", "يريد زائر معرفة القاعة المفتوحة. قبل كتابة الشيفرة حدّد ما ينبغي أن يراه. ابدأ بسطر واحد. لا تحتاج إلى خبرة سابقة بالبرمجة."),
        term: p("Instructions, source and a running program", "التعليمات والمصدر والبرنامج أثناء التشغيل"),
        definition: p("An instruction tells a computer to perform an action. A program organizes actions into a plan. The information we use is data. Our input here is a room label written in advance. Processing means selecting the words to display. Output is what the visitor reads. The plan can be as simple as displaying a label and stopping.", "التعليمة طلب من الحاسوب لتنفيذ عمل. يرتّب البرنامج الأعمال وفق خطّة. نسمّي المعلومات التي نستخدمها بيانات. المدخل هنا اسم قاعة نكتبه مسبقاً، والمعالجة اختيار الكلمات المراد عرضها، والمخرج ما يقرؤه الزائر. قد تقتصر الخطّة على عرض الاسم ثم التوقّف."),
        mechanism: p("C is a language for writing that plan as text called source code. Save it in a file ending in .c. A compiler translates it into instructions for a processor, the part of a computer that performs operations. A linker connects those instructions to ready-made routines in a library. When you start the resulting executable, the operating system arranges working memory and startup code calls main. Editing the source does not rebuild that executable.", "لغة C وسيلة لكتابة الخطة نصّاً نسمّيه الشيفرة المصدرية. احفظه في ملف ينتهي بـ ‎.c. يترجم المترجم النص إلى تعليمات للمعالج، وهو الجزء الذي ينفّذ العمليات. يصل الرابط التعليمات بدوال جاهزة في مكتبة. عند تشغيل الملف التنفيذي يهيّئ نظام التشغيل ذاكرة العمل وتستدعي شيفرة البدء الدالة main. تعديل المصدر وحده لا يعيد بناء الملف التنفيذي."),
        syntax: p("A function is a named operation. The `#include` line asks for a header, a file describing library operations. The angle brackets identify a standard header here. In `int main(void)`, `int` means an integer result, main names the entry function and void inside parentheses means no inputs to this call. Braces group its steps. puts receives quoted text and adds a line break. A semicolon ends a statement. return hands a status to the caller. Zero means success.", "الدالة عملية لها اسم. يطلب سطر ‎#include ترويسة، أي ملفاً يصف عمليات المكتبة. تحدّد الأقواس الزاويّة هنا ترويسة قياسيّة. في `int main(void)` تعني int نتيجة صحيحة، وmain اسم دالة الدخول، وvoid داخل القوسين أنها لا تستقبل مدخلات. تجمع الحاصرتان خطواتها. تستقبل puts نصاً مقتبساً وتضيف نهاية سطر. تنهي الفاصلة المنقوطة العبارة. تعيد return حالة إلى المستدعي والصفر يعني النجاح."),
        examples: [
          {
            name: p("One visible message", "رسالة واحدة ظاهرة"),
            body: [
              [
                'puts("Room A");',
                "The quotes delimit text. Only the characters between them appear.",
                "تحدّد علامتا الاقتباس النص. يظهر ما بينهما فقط."
              ]
            ],
            output: "Room A",
            explain: p("In an approved local environment with a C compiler, build the downloaded file with cc -std=c17 -Wall -Wextra start.c -o start. On Linux, launch ./start separately. cc selects the compiler, -std sets the language version, the two -W options enable warnings and -o names the result. RADIX only edits C.", "في بيئة محلية معتمدة فيها مترجم C ابنِ الملف المنزّل بالأمر ‎cc -std=c17 -Wall -Wextra start.c -o start‎. على لينكس شغّل ‎./start‎ في خطوة منفصلة. يختار cc المترجم ويحدّد ‎-std‎ إصدار اللغة ويفعّل خيارا W التحذيرات ويسمّي ‎-o‎ الناتج. يتيح RADIX تحرير C فقط.")
          },
          {
            name: p("Write a departure board", "اكتب لوحة مغادرة"),
            body: [
              [
                "// Show the room before its status.",
                "Two slashes start a comment for readers until the line ends.",
                "تبدأ الشرطتان المائلتان تعليقاً للقارئ ينتهي بانتهاء السطر."
              ],
              [
                'puts("Room B");',
                "Display the location first.",
                "اعرض المكان أوّلاً."
              ],
              [
                'puts("Open");',
                "The second call starts on the next output line.",
                "يبدأ ناتج الاستدعاء الثاني في سطر جديد."
              ]
            ],
            output: "Room B\nOpen",
            explain: p("A comment explains a decision. Removing it changes no output. Moving the calls changes the order. The header line ends at the newline and needs no semicolon.", "يشرح التعليق قراراً ولا يغيّر حذفه المخرجات. أمّا نقل الاستدعاءين فيغيّر الترتيب. ينتهي سطر الترويسة بنهاية السطر ولا يحتاج فاصلة منقوطة.")
          }
        ],
        mistake: p("A missing semicolon can make the compiler complain near the next statement. Inspect the end of the preceding line too.", "قد يبلغ المترجم عن خطأ عند العبارة التالية بسبب فاصلة منقوطة مفقودة. افحص نهاية السطر السابق أيضاً."),
        guided: p("Exchange the two messages. Predict both lines, rebuild and compare.", "بدّل ترتيب الرسالتين وتوقّع السطرين ثم أعد البناء وقارن."),
        independent: p("Write a three-line notice with a destination, departure time and platform. Explain which line reports success to the system.", "اكتب إعلاناً من ثلاثة أسطر للوجهة والوقت والرصيف. اشرح السطر الذي يبلغ النظام بالنجاح."),
        hint: p("Use one call for each visible line.", "استخدم استدعاءً لكل سطر ظاهر."),
        summary: p("Build after editing. Separate visible text from the program’s exit status.", "أعد البناء بعد التعديل وميّز النص الظاهر من حالة الخروج.")
      }),
      syntax,
      unit({
        id: "values",
        original: "learn-c-local",
        title: p("Names, values and constants", "الأسماء والقيم والثوابت"),
        lead: p("A room has twelve seats. Three are taken. Which number should change when a visitor leaves?", "في قاعة اثنا عشر مقعداً، ثلاثة منها مشغولة. أيّ عدد ينبغي أن يتغيّر إذا غادر زائر؟"),
        term: p("Storage with a type", "تخزين من نوع محدّد"),
        definition: p("Memory is working space. A C object is a region of storage holding a value. A variable gives you a name for an object. A type determines which values it can represent and what operations make sense. Use int for small whole counts. A declaration introduces the name. Giving its first value is initialization.", "الذاكرة مساحة عمل. الكائن في C حيّز تخزين يحمل قيمة. يتيح المتغيّر تسمية هذا الكائن. يحدّد النوع القيم الممكن تمثيلها والعمليات الملائمة لها. استخدم int للأعداد الصحيحة الصغيرة. يعرّف التصريح الاسم وتسمّى إعطاؤه قيمته الأولى التهيئة."),
        mechanism: p("An assignment to an existing object replaces its stored value. Evaluate everything on the right of = before storing the result on the left. The expression used - 1 reads the old count and subtracts one. A const-qualified object cannot be updated by assignment. Keeping capacity constant helps the compiler catch accidental changes.", "يستبدل الإسناد إلى كائن موجود قيمته المخزّنة. احسب يمين = قبل تخزين النتيجة في اليسار. يقرأ التعبير `used - 1` العدد السابق ويطرح منه واحداً. لا يجوز تحديث كائن موصوف بـ const بالإسناد. تثبيت السعة يساعد المترجم على كشف تغييرها سهواً."),
        syntax: p("printf writes formatted output. In its first string, %d requests a signed decimal int. Each comma introduces another argument, a value supplied to a function. Match conversions and arguments in order. The two source characters \\n represent a newline. Unlike puts, printf does not supply one automatically.", "تكتب printf مخرجات منسّقة. تطلب `%d` في النص الأوّل عدداً من نوع int بالعشري مع إشارته. تفصل الفاصلة بين الوسائط، وهي قيم نمرّرها للدالة. طابق رموز التنسيق والوسائط بالترتيب. يمثّل المحرفان `\\n` نهاية سطر لا تضيفها printf تلقائياً بخلاف puts."),
        examples: [
          {
            name: p("Watch a count change", "راقب تغيّر العدد"),
            body: [
              [
                "int used = 3;",
                "Reserve an integer and start at three.",
                "احجز عدداً صحيحاً وهيّئه بثلاثة."
              ],
              [
                "used = used - 1;",
                "Store two back in the same object.",
                "خزّن اثنين في الكائن نفسه."
              ],
              [
                'printf("%d\\n", used);',
                "Display the current value.",
                "اعرض القيمة الحالية."
              ]
            ],
            output: "2",
            explain: p("The first assignment-like spelling initializes a new object. The second line changes the existing one.", "العلامة في التصريح تهيّئ كائناً جديداً. يغيّر السطر التالي الكائن الموجود.")
          },
          {
            name: p("Keep the original capacity", "احتفظ بالسعة الأصلية"),
            body: [
              [
                "const int seats = 12;",
                "Capacity is fixed for this run.",
                "تبقى السعة ثابتة في هذا التشغيل."
              ],
              [
                "int used = 3;",
                "Track occupancy separately.",
                "تتبّع الإشغال على حدة."
              ],
              [
                'printf("%d %d\\n", seats, seats - used);',
                "Print capacity and free places separated by a space.",
                "اطبع السعة والشواغر وبينهما مسافة."
              ]
            ],
            output: "12 9",
            explain: p("The subtraction supplies a temporary result to printf. Neither stored value changes.", "يقدّم الطرح نتيجة مؤقّتة للطباعة. لا تتغيّر أيّ من القيمتين المخزّنتين.")
          }
        ],
        mistake: p("Reading an uninitialized local int can have undefined behavior. There is no dependable starting zero.", "قد تؤدّي قراءة int محلي غير مهيّأ إلى سلوك غير معرّف. لا تفترض أنه يبدأ بصفر."),
        guided: p("Set used to twelve and check the free count.", "غيّر الإشغال إلى اثني عشر وافحص الشواغر."),
        independent: p("Track a battery's starting and remaining charge in whole units after two withdrawals. Preserve the original.", "تتبّع شحنة بطارية بوحدات صحيحة قبل استهلاكين وبعدهما واحتفظ بالأصل."),
        hint: p("Initialize a second variable from the first.", "هيّئ متغيّراً ثانياً من الأوّل."),
        summary: p("A declaration creates the name. Assignment updates the stored value.", "يقدّم التصريح الاسم ويحدّث الإسناد القيمة المخزّنة.")
      }),
      unit({
        id: "width",
        original: "learn-study-width",
        title: p("How much space does a value need?", "كم حيّزاً تحتاج القيمة؟"),
        lead: p("A price, a letter and a quantity can all appear as digits on a screen. Their in-memory forms serve different purposes.", "قد يظهر السعر والحرف والكمية أرقاماً على الشاشة، لكن تمثيلها في الذاكرة يخدم أغراضاً مختلفة."),
        term: p("Bytes and representation", "البايتات والتمثيل"),
        definition: p("A bit can be zero or one. A byte is C’s smallest addressable unit. On our x86-64 target it holds eight bits. Reading from right to left their weights double from 1 to 128. Four bits have sixteen patterns. Hexadecimal names these with 0 to 9 and A to F. Thus 0x2A means two groups of sixteen plus ten, or 42.", "البت إمّا صفر أو واحد. البايت أصغر وحدة يمكن عنونتها في C. في جهاز x86-64 المرجعي يشمل ثمانية بتات تتضاعف أوزانها من 1 إلى 128 من اليمين لليسار. لأربعة بتات ستّة عشر نمطاً نرمز إليها بالأرقام من 0 إلى 9 والحروف من A إلى F. لذلك يعني `0x2A` مجموعتين من ستة عشر وعشرة، أي 42."),
        mechanism: p("char occupies one C byte. unsigned char represents nonnegative byte values. int represents signed integers, unsigned int starts at zero and double approximates real numbers. The size of a type is independent of the number of digits printed. Here a four-byte int stores 258 as 02 01 00 00 in increasing address order. This order, low byte first, is little-endian. Other implementations may differ.", "يشغل char بايتاً واحداً من بايتات C. يمثّل unsigned char قيم البايت غير السالبة ويمثّل int الأعداد الصحيحة بإشارة ويبدأ unsigned int من صفر ويقرّب double الأعداد الحقيقية. لا يتوقف الحجم على عدد الخانات المطبوعة. هنا يُخزّن int ذو الأربعة بايتات العدد 258 بالترتيب `02 01 00 00` عند تزايد العناوين. يسمّى تقديم البايت الأقل وزناً Little-endian وقد تختلف الأنظمة الأخرى."),
        syntax: p("sizeof measures storage in C bytes. Its result has the unsigned size type size_t, printed with %zu. Use %u for unsigned int and %X for its hexadecimal digits. An integer suffix u selects an unsigned type here. In %.1f the dot and 1 request one decimal place for a double.", "تقيس sizeof التخزين ببايتات C. نوع النتيجة size_t غير موقّع وتطبعه `%zu`. استخدم `%u` لنوع unsigned int و`%X` لخاناته الست عشرية. تختار اللاحقة u هنا نوعاً غير موقّع. تطلب النقطة والواحد في `%.1f` منزلة عشرية واحدة لقيمة double."),
        examples: [
          {
            name: p("Measure an object", "قِس كائناً"),
            body: [
              [
                "int number = 258;",
                "The value needs more than eight bits.",
                "تحتاج القيمة لأكثر من ثمانية بتات."
              ],
              [
                'printf("%d %zu\\n", number, sizeof number);',
                "Print the number beside its storage size.",
                "اطبع العدد وبجانبه حجم تخزينه."
              ]
            ],
            output: "258 4",
            explain: p("Four is an observation on this target. Changing 258 to 1 keeps the same type.", "الأربعة نتيجة على هذا الجهاز. تغيير 258 إلى 1 يبقي النوع نفسه.")
          },
          {
            name: p("Display three representations", "اعرض ثلاثة تمثيلات"),
            body: [
              [
                "unsigned int code = 0x2Au;",
                "Write a hexadecimal constant.",
                "اكتب ثابتاً ست عشرياً."
              ],
              [
                "double mass = 2.5;",
                "Keep a fractional quantity.",
                "احتفظ بكمّية كسرية."
              ],
              [
                'printf("%u %X %.1f\\n", code, code, mass);',
                "Use two bases for the same code, then display mass.",
                "اعرض الرمز نفسه بأساسين مختلفين ثم الكتلة."
              ]
            ],
            output: "42 2A 2.5",
            explain: p("Changing the display base does not rewrite the object.", "تغيير أساس العرض لا يعيد كتابة الكائن.")
          }
        ],
        mistake: p("A mismatched printf conversion can cause undefined behavior. Fix the types even if one run looks plausible.", "قد يسبّب عدم تطابق التنسيق مع النوع سلوكاً غير معرّف. أصلح الأنواع حتى إن بدا الناتج معقولاً."),
        guided: p("Try 255 then 256. Which byte changes when the low byte returns to zero?", "جرّب 255 ثم 256. أيّ بايت يتغيّر عند عودة الأدنى للصفر؟"),
        independent: p("Print a table of the sizes of char, int and double. Record your compiler and target.", "اطبع جدول أحجام char وint وdouble ودوّن المترجم والجهاز."),
        hint: p("Use sizeof(char) to measure a type directly.", "استخدم ‎sizeof(char)‎ لقياس نوع مباشرة."),
        summary: p("Separate the value, its printed form and the storage its type occupies.", "ميّز بين القيمة وطريقة عرضها والتخزين الذي يشغله نوعها.")
      })
    ]
  },
  {
    level: 1,
    title: p("Calculations, decisions and repetition", "الحساب والقرار والتكرار"),
    items: [
      unit({
        id: "arithmetic",
        original: "learn-c-expression",
        title: p("Divide, convert and check an expression", "القسمة والتحويل وفحص التعبير"),
        lead: p("Seventeen photos fit on pages of five. How many pages are full? What if you need a fractional average?", "لدينا سبع عشرة صورة وتتّسع الصفحة لخمس. كم صفحة ممتلئة؟ وكيف نحسب متوسّطاً كسرياً؟"),
        term: p("The operands determine the operation", "المعاملات تحدّد العملية"),
        definition: p("An expression combines values to produce another value. The symbols +, -, * and / add, subtract, multiply and divide. Multiplication and division bind more tightly than addition. Parentheses group the calculation you want first. Equal-precedence divisions group from the left.", "يجمع التعبير قيماً لإنتاج قيمة جديدة. الرموز `+ - * /` للجمع والطرح والضرب والقسمة. للضرب والقسمة أولوية أعلى من الجمع. ضع الحساب الذي تريد تقديمه بين قوسين. تتجمّع القسمات المتساوية الأولوية من اليسار."),
        mechanism: p("Dividing two integers discards the fractional part toward zero. The % operator keeps the integer remainder. For seventeen items, three full pages and two loose items reconstruct the input as 3 times 5 plus 2. Assigning an already truncated result to double cannot recover the fraction.", "تحذف قسمة عددين صحيحين الجزء الكسري باتجاه الصفر. يحتفظ العامل % بباقي القسمة الصحيحة. من ثلاث صفحات ممتلئة وصورتين نستعيد المدخل بضرب 3 في 5 وإضافة 2. تخزين نتيجة مبتورة مسبقاً في double لن يسترجع الكسر."),
        syntax: p("A cast writes a target type in parentheses immediately before a value. In (double)items / 5 the left operand becomes a double first. The other operand converts for that division too. This changes the calculation without changing items.", "للتحويل الصريح اكتب النوع المطلوب بين قوسين قبل القيمة. في `(double)items / 5` يتحوّل الطرف الأيسر أوّلاً إلى double ويتحوّل الطرف الآخر لهذه القسمة أيضاً. يتغيّر الحساب دون تغيير items."),
        examples: [
          {
            name: p("Separate groups and leftovers", "افصل المجموعات والباقي"),
            body: [
              [
                "int items = 17;",
                "Use whole photos.",
                "عدّ صوراً كاملة."
              ],
              [
                'printf("%d %d\\n", items / 5, items % 5);',
                "Report complete pages and spare photos.",
                "اعرض الصفحات الكاملة والصور المتبقية."
              ]
            ],
            output: "3 2",
            explain: p("Two photos require another page even though the quotient is only three.", "تحتاج الصورتان إلى صفحة أخرى رغم أن خارج القسمة ثلاثة فقط.")
          },
          {
            name: p("Change when conversion occurs", "غيّر توقيت التحويل"),
            body: [
              [
                "int items = 17;",
                "Start both paths from the same count.",
                "ابدأ المسارين بالعدد نفسه."
              ],
              [
                "double late = items / 5;",
                "Convert the integer three after division.",
                "حوّل الثلاثة الصحيحة بعد القسمة."
              ],
              [
                "double early = (double)items / 5;",
                "Divide in floating-point arithmetic.",
                "اقسم بحساب الفاصلة العائمة."
              ],
              [
                'printf("%.1f %.1f\\n", late, early);',
                "Format both to the same precision.",
                "اعرض النتيجتين بالدقة نفسها."
              ]
            ],
            output: "3.0 3.4",
            explain: p("Formatting hides some precision. It cannot fix a calculation carried out with the wrong operands.", "يخفي التنسيق بعض الدقة ولا يصلح عملية أُجريت بأنواع غير مناسبة.")
          }
        ],
        mistake: p("Integer division by zero and signed integer overflow have undefined behavior. Keep this exercise within the representable range.", "للقسمة الصحيحة على صفر وتجاوز مدى الأعداد الصحيحة ذات الإشارة سلوك غير معرّف. التزم بالمدى الممكن تمثيله."),
        guided: p("Change the count to 20, then 21. Which input exposes the lost fraction?", "غيّر العدد إلى 20 ثم 21. أيّهما يكشف ضياع الكسر؟"),
        independent: p("Split 3671 seconds into hours, minutes and seconds. Reconstruct the input from your three results.", "حوّل 3671 ثانية إلى ساعات ودقائق وثوانٍ ثم استعد المدخل من النتائج الثلاث."),
        hint: p("Divide the remainder after hours by sixty.", "اقسم الباقي بعد الساعات على ستين."),
        summary: p("Choose operand types before the operation. Verify a quotient with its remainder.", "اختر الأنواع قبل العملية وتحقّق من الخارج باستخدام الباقي.")
      }),
      casting,
      unit({
        id: "branch",
        original: "learn-c-branch",
        title: p("Make a decision safely", "اتّخذ قراراً آمناً"),
        lead: p("A dispenser offers twelve portions. How much does each visitor get if nobody has arrived?", "يوزّع جهاز اثنتي عشرة حصّة. كم نعطي كل زائر إذا لم يصل أحد؟"),
        term: p("A condition chooses a path", "الشرط يحدّد المسار"),
        definition: p("A comparison asks a question. In C, `<` and `>` mean less and greater, `<=` and `>=` include equality, `==` tests equality and `!=` tests difference. These comparisons produce int values 1 for true and 0 for false. An if accepts any nonzero arithmetic value as true.", "المقارنة سؤال. يعني `<` أصغر من و`>` أكبر من. تشمل `<=` و`>=` المساواة. تختبر `==` التساوي و`!=` الاختلاف. تعيد المقارنات عدداً صحيحاً 1 للصواب و0 للخطأ. تتعامل if مع كل قيمة حسابية غير صفرية كشرط صحيح."),
        mechanism: p("Decide whether the input is usable before doing the arithmetic. Write down cases below, at and above a boundary. If a visitor count must be positive, zero and negative values must both avoid division. A branch lets the program say why it cannot give a result.", "حدّد صلاحية المدخل قبل الحساب. دوّن حالات تحت الحدّ وعنده وفوقه. إذا كان العدد يجب أن يكون موجباً فتجنّب القسمة عند الصفر والسالب معاً. يتيح التفرّع شرح سبب تعذّر الحساب."),
        syntax: p("Write if, a parenthesized test and a block in braces. The optional else block runs only on failure. In `A && B`, C evaluates B only if A is true. In `A || B` it evaluates B only if A is false. This early decision is called short-circuit evaluation.", "اكتب if ثم الاختبار بين قوسين ثم كتلة بين حاصرتين. تعمل كتلة else الاختيارية عند الفشل فقط. في `A && B` لا تُقيَّم B إلا إذا صحّت A. وفي `A || B` لا تُقيَّم B إلا إذا فشلت A. يسمّى الحسم المبكّر التقييم المختصر."),
        examples: [
          {
            name: p("Handle an empty queue", "عالج الطابور الفارغ"),
            body: [
              [
                "int visitors = 0;",
                "Choose a boundary input.",
                "اختر قيمة حدّية."
              ],
              [
                "if (visitors > 0) {",
                "Check before dividing.",
                "افحص قبل القسمة."
              ],
              [
                '    printf("%d\\n", 12 / visitors);',
                "Only a positive count reaches this expression.",
                "لا يصل إلى التعبير إلا عدد موجب."
              ],
              [
                "} else {",
                "Take the alternative path.",
                "اسلك المسار البديل."
              ],
              [
                '    puts("Wait");',
                "Report that no allocation was made.",
                "أبلغ عن عدم التوزيع."
              ],
              end
            ],
            output: "Wait",
            explain: p("C skips the entire first block. With five visitors it prints two whole portions each.", "تتجاوز C الكتلة الأولى كاملة. مع خمسة زوّار تطبع حصّتين كاملتين لكل شخص.")
          },
          {
            name: p("Enough for two each?", "هل تكفي حصّتان لكلّ شخص؟"),
            body: [
              [
                "int visitors = 6;",
                "Try the exact boundary.",
                "جرّب الحدّ نفسه."
              ],
              [
                "int enough = visitors > 0 && 12 / visitors >= 2;",
                "Only the right test divides.",
                "الاختبار الأيمن وحده يقسم."
              ],
              [
                'printf("%d\\n", enough);',
                "Display the truth value.",
                "اطبع القيمة المنطقية."
              ]
            ],
            output: "1",
            explain: p("Six succeeds by equality. Seven fails. At zero the left comparison alone decides the result.", "ينجح الستّة عند المساواة ويفشل السبعة. عند الصفر تحسم المقارنة اليسرى النتيجة وحدها.")
          }
        ],
        mistake: p("One = stores a value. Two == compare. An assignment inside a test can silently change the input.", "تخزّن = قيمة بينما تقارن ‎==‎. قد يغيّر الإسناد داخل الاختبار المدخل دون قصد."),
        guided: p("Check visitors 0, 6 and 7 in both programs.", "افحص 0 و6 و7 زوّار في البرنامجين."),
        independent: p("A lift holds eight people. Distinguish negative counts, free space, full capacity and excess using else if for another test.", "يتّسع مصعد لثمانية أشخاص. ميّز العدد السالب والسعة المتاحة والامتلاء والتجاوز مستخدماً else if لاختبار تالٍ."),
        hint: p("Reject negatives before checking whether space remains.", "ارفض السالب قبل اختبار وجود متّسع."),
        summary: p("Test the precondition before evaluating an expression that depends on it.", "افحص الشرط المسبق قبل تقييم التعبير المعتمد عليه.")
      }),
      choice,
      unit({
        id: "input",
        original: "learn-c-main",
        title: p("Read a character and detect missing input", "اقرأ محرفاً واكتشف غياب المدخل"),
        lead: p("A ticket reader receives either a digit, a different character or no data. How do you tell them apart?", "يتلقّى قارئ التذاكر رقماً أو محرفاً آخر أو لا يتلقّى شيئاً. كيف نفرّق بينها؟"),
        term: p("A stream delivers data in order", "المجرى يقدّم البيانات بالتتابع"),
        definition: p("Standard input is a sequence that a host supplies, often from a keyboard or a file. getchar() asks for one input character. The empty parentheses make a call without arguments. It returns an int so it can also signal EOF, a special negative result for end of input or a read error.", "الإدخال القياسي تسلسل يقدّمه النظام غالباً من لوحة مفاتيح أو ملف. تطلب `getchar()` محرفاً واحداً. القوسان الفارغان لاستدعاء بلا وسائط. تعيد int كي تستطيع الإشارة أيضاً إلى EOF وهي قيمة سالبة خاصة بنهاية المدخل أو خطأ القراءة."),
        mechanism: p("On this target an ordinary byte gives a value between 0 and 255. Storing the result in char first can lose the distinction between a byte and EOF. Keep the int through the test. A newline is an input character. An empty line and an empty stream are different cases.", "على هذا الجهاز يعطي البايت العادي قيمة بين 0 و255. قد يضيّع التخزين المبكّر في char الفرق بين بايت وEOF. احتفظ بنوع int حتى الاختبار. نهاية السطر محرف مدخل. يختلف السطر الفارغ عن مجرى بلا بيانات."),
        syntax: p("Single quotes in '0' identify the code for one character. Double quotes enclose a string of characters. Decimal digit codes are consecutive in C. After checking both ends, subtracting '0' turns a digit code into its numerical value. %c prints one character.", "تشير علامتا الاقتباس المفردتان في `'0'` إلى رمز محرف واحد. يحيط الاقتباس المزدوج بسلسلة محارف. رموز الأرقام العشرية متتالية في C. بعد فحص الطرفين يحوّل طرح `'0'` الرمز إلى قيمة رقمية. تطبع `%c` محرفاً واحداً."),
        examples: [
          {
            name: p("Echo the first character", "أعِد عرض المحرف الأوّل"),
            input: "AB\n",
            body: [
              [
                "int ch = getchar();",
                "Read only A.",
                "اقرأ A فقط."
              ],
              [
                "if (ch != EOF) {",
                "Require a character.",
                "اشترط وجود محرف."
              ],
              [
                '    printf("%c\\n", ch);',
                "Output that one character.",
                "اعرض المحرف وحده."
              ],
              end
            ],
            output: "A",
            explain: p("B and the line break stay unread. The input shown is supplied separately from the program.", "يبقى B ونهاية السطر بلا قراءة. يُقدَّم المدخل الموضّح منفصلاً عن الشيفرة.")
          },
          {
            name: p("Convert a validated digit", "حوّل رقماً بعد فحصه"),
            input: "7\n",
            body: [
              [
                "int ch = getchar();",
                "Preserve the full return value.",
                "احفظ القيمة المعادة كاملة."
              ],
              [
                "if (ch >= '0' && ch <= '9') {",
                "Exclude EOF and nondigits.",
                "استبعد EOF وغير الأرقام."
              ],
              [
                "    printf(\"%d\\n\", ch - '0');",
                "Measure the distance from the code for zero.",
                "احسب المسافة من رمز الصفر."
              ],
              [
                "} else {",
                "All other results arrive here.",
                "تصل بقية النتائج إلى هنا."
              ],
              [
                '    puts("No digit");',
                "Give one fallback message.",
                "اعرض رسالة بديلة."
              ],
              end
            ],
            output: "7",
            explain: p("Seven is now suitable for arithmetic. This program handles the first digit only. It does not parse a whole number.", "أصبحت السبعة صالحة للحساب. يعالج البرنامج الرقم الأوّل فقط ولا يحلّل عدداً كاملاً.")
          }
        ],
        mistake: p("Testing ch == 0 does not recognize the character '0'. Its code is 48 on our ASCII target.", "لا يميّز اختبار ‎ch == 0‎ المحرف ‎'0'‎ الذي رمزه 48 على نظام ASCII المرجعي."),
        guided: p("Try a letter and the digit zero. Compare the two paths.", "جرّب حرفاً والرقم صفر وقارن المسارين."),
        independent: p("Read one character. Distinguish an unavailable character, a digit and a nondigit.", "اقرأ محرفاً واحداً وميّز غياب المحرف من الرقم وغيره."),
        hint: p("Test EOF before classifying a character.", "افحص EOF قبل تصنيف المحرف."),
        summary: p("Keep enough information to recognize failure before converting input.", "احتفظ بالمعلومات اللازمة لتمييز الفشل قبل تحويل المدخل.")
      }),
      whileLoop,
      skip,
      unit({
        id: "repeat",
        original: "learn-c-loop",
        title: p("Repeat a step and know when to stop", "كرّر خطوة واعرف متى تتوقّف"),
        lead: p("Three parcels carry one, two and three books. Count all books without writing three separate additions.", "تحمل ثلاثة طرود كتاباً وكتابين وثلاثة. احسب المجموع دون كتابة ثلاث عمليات جمع منفصلة."),
        term: p("A loop repeats a block", "الحلقة تكرّر كتلة"),
        definition: p("A loop repeats instructions while a test succeeds. One pass is an iteration. Keep two roles separate. A counter tracks where you are and an accumulator remembers the result so far. Initialize both before the first test.", "تكرّر الحلقة التعليمات ما دام الاختبار ناجحاً. نسمّي المرور الواحد دورة. افصل بين مهمّتين. يتتبّع العدّاد موقعك ويحتفظ المُجمِّع بالنتيجة حتى الآن. هيّئ الاثنين قبل الاختبار الأوّل."),
        mechanism: p("Before parcel three the total must describe parcels one and two. Adding three preserves the rule for the next test. This is a loop invariant, a fact you expect each time you reach the same point. If you put the initialization inside the body it erases that history.", "قبل الطرد الثالث يجب أن يصف المجموع الطردين الأوّل والثاني. تحافظ إضافة ثلاثة على القاعدة للاختبار التالي. نسمّي هذه الحقيقة المتكرّرة عند النقطة نفسها ثابت الحلقة. وضع التهيئة داخل الجسم يمحو ذلك التاريخ."),
        syntax: p("while tests before each pass. A for header separates initialization, test and update with two semicolons. Initialization happens once. Update runs after the body before the next test. Writing i = i + 1 advances the counter by one.", "تختبر while قبل كل دورة. تفصل فاصلتان منقوطتان في رأس for بين التهيئة والاختبار والتحديث. تجري التهيئة مرّة والتحديث بعد الجسم وقبل الاختبار التالي. يقدّم `i = i + 1` العدّاد بمقدار واحد."),
        examples: [
          {
            name: p("Accumulate a total", "احسب مجموعاً تدريجياً"),
            body: [
              [
                "int total = 0;",
                "No books have arrived.",
                "لم تصل كتب بعد."
              ],
              [
                "for (int i = 1; i <= 3; i = i + 1) {",
                "Visit parcels one through three.",
                "مرّ على الطرود من واحد إلى ثلاثة."
              ],
              [
                "    total = total + i;",
                "Keep totals 1, 3, 6.",
                "احفظ المجاميع 1 ثم 3 ثم 6."
              ],
              end,
              [
                'printf("%d\\n", total);',
                "Print once after the loop.",
                "اطبع مرّة بعد الحلقة."
              ]
            ],
            output: "6",
            explain: p("After parcel three the counter advances once more. Four fails the test so there is no fourth addition.", "بعد الطرد الثالث يتقدّم العدّاد مرّة أخرى. يفشل اختبار الأربعة فلا تحدث إضافة رابعة.")
          },
          {
            name: p("Count down to dispatch", "عدّ تنازلي قبل الإرسال"),
            body: [
              [
                "int left = 2;",
                "Set the initial workload.",
                "حدّد حجم العمل الأوّلي."
              ],
              [
                "while (left > 0) {",
                "Zero skips the body.",
                "يتجاوز الصفر الجسم."
              ],
              [
                '    printf("%d\\n", left);',
                "Show the count before changing it.",
                "اعرض العدد قبل تغييره."
              ],
              [
                "    left = left - 1;",
                "Get closer to termination.",
                "اقترب من التوقّف."
              ],
              end,
              [
                'puts("Sent");',
                "This happens once even for an empty queue.",
                "يجري هذا مرّة حتى مع طابور فارغ."
              ]
            ],
            output: "2\n1\nSent",
            explain: p("The test runs three times. The body runs twice. Moving the print below the subtraction would display 1 and 0.", "يجري الاختبار ثلاث مرّات والجسم مرّتين. نقل الطباعة بعد الطرح يعرض 1 ثم 0.")
          }
        ],
        mistake: p("A stray semicolon after while creates an empty body. If the condition never changes, the loop may never finish.", "تجعل فاصلة منقوطة زائدة بعد while الجسم فارغاً. قد لا تنتهي الحلقة إذا لم يتغيّر الشرط."),
        guided: p("Change the countdown to zero. Locate the first line that still prints.", "ابدأ العدّ من صفر وحدّد أوّل سطر ما زال يطبع."),
        independent: p("Sum the even counts from two through ten and print each intermediate total.", "اجمع الأعداد الزوجية من اثنين إلى عشرة واعرض كل مجموع وسيط."),
        hint: p("Use a step of two. Begin with an empty total.", "تقدّم باثنين وابدأ بمجموع صفري."),
        summary: p("A finite counted loop needs a start, a reachable stopping condition and progress toward it.", "تحتاج الحلقة المعدودة المنتهية بداية وشرط توقّف يمكن بلوغه وتقدّماً نحوه.")
      })
    ]
  },
  {
    level: 2,
    title: p("Functions, arrays and addresses", "الدوال والمصفوفات والعناوين"),
    items: [
      unit({
        id: "calls",
        original: "learn-c-parameter",
        title: p("Follow a call and its return", "تتبّع الاستدعاء والعودة"),
        lead: p("A shop packs six jars per tray. Write the calculation once so two orders can use it independently.", "يضع متجر ستّ جرار في الصينية. اكتب الحساب مرّة ليستعمله طلبان بشكل مستقل."),
        term: p("Parameters receive values", "المُعاملات تتلقّى قيماً"),
        definition: p("A function definition gives an operation a name, states which values it accepts and describes how to obtain its result. The caller supplies an argument. The parameter is a new local object initialized with a copy of that value. Changing this copy leaves the caller’s integer alone.", "يعطي تعريف الدالة العملية اسماً ويحدّد القيم المقبولة وكيفية الحصول على النتيجة. يقدّم المستدعي وسيطاً. المُعامل كائن محلي جديد يُهيّأ بنسخة من القيمة. لا يغيّر تعديل النسخة العدد الصحيح لدى المستدعي."),
        mechanism: p("At a call the caller needs the result before its expression can finish. Follow the function body until return. Replace the call mentally with that value. The local parameter ceases to exist after the call, while the caller can keep the returned number.", "يحتاج المستدعي إلى النتيجة لإتمام التعبير. تتبّع جسم الدالة حتى return ثم ضع القيمة مكان الاستدعاء ذهنياً. ينتهي وجود المُعامل المحلّي بعد الاستدعاء ويمكن للمستدعي الاحتفاظ بالعدد المعاد."),
        syntax: p("In int jars(int trays), the first int describes the result and the second describes an input. The caller writes jars(2). In a function with several parameters, name a type for each and separate them with commas. Calls here follow the definition so the compiler knows the interface.", "في `int jars(int trays)` تصف int الأولى النتيجة والثانية المدخل. يكتب المستدعي `jars(2)`. إذا تعدّدت المُعاملات فاذكر نوع كل واحد وافصل بينها بفاصلة. تأتي الاستدعاءات هنا بعد التعريف ليعرف المترجم الواجهة."),
        examples: [
          {
            name: p("Compute jars per order", "احسب الجرار للطلب"),
            before: [
              [
                "int jars(int trays) {",
                "Define an operation on whole trays.",
                "عرّف عملية على صوانٍ كاملة."
              ],
              [
                "    return trays * 6;",
                "Send the product back.",
                "أعد حاصل الضرب."
              ],
              done
            ],
            body: [
              [
                "int order = 2;",
                "Set the caller’s count.",
                "حدّد العدد لدى المستدعي."
              ],
              [
                "int result = jars(order);",
                "Wait for the call and keep its result.",
                "انتظر الاستدعاء واحفظ نتيجته."
              ],
              [
                'printf("%d %d\\n", order, result);',
                "Show trays and jars.",
                "اعرض الصواني والجرار."
              ]
            ],
            output: "2 12",
            explain: p("The return supplies twelve. Only printf writes to the output stream.", "تُعيد الدالة اثني عشر ولا يكتب في مجرى الإخراج إلا printf.")
          },
          {
            name: p("Change only the parameter", "غيّر المُعامل فقط"),
            before: [
              [
                "int next(int n) {",
                "Give each call a fresh n.",
                "امنح كل استدعاء n جديداً."
              ],
              [
                "    n = n + 1;",
                "Update the local copy.",
                "حدّث النسخة المحلّية."
              ],
              [
                "    return n;",
                "Return its final value.",
                "أعد القيمة الأخيرة."
              ],
              done
            ],
            body: [
              [
                "int n = 4;",
                "This name belongs to main.",
                "الاسم هنا يخصّ main."
              ],
              [
                'printf("%d %d\\n", next(n), n);',
                "The caller still holds four.",
                "يبقى لدى المستدعي أربعة."
              ]
            ],
            output: "5 4",
            explain: p("The two names have different scopes, the regions of source where each name is usable. The order in which printf arguments are evaluated is unspecified. This example works either way.", "للاسمين نطاقان مختلفان، أي منطقتان من المصدر يصلح في كلّ منهما اسم. لا تحدّد اللغة ترتيب تقييم وسائط printf ويعمل المثال في الحالتين.")
          }
        ],
        mistake: p("Printing a value in a function does not return it to the caller. Use an explicit return on every result path.", "طباعة قيمة لا تعيدها إلى المستدعي. اكتب return صريحة في كل مسار يعيد نتيجة."),
        guided: p("Set the order to three and trace the multiplication before continuing main.", "اطلب ثلاث صوانٍ وتتبع الضرب قبل متابعة main."),
        independent: p("Write a two-parameter function for the price of a small order. Call it twice and add the returned costs.", "اكتب دالة بمُعاملين لتسعير طلب صغير. استدعها مرّتين واجمع التكلفتين."),
        hint: p("Let main decide how to print the sum.", "اترك قرار طباعة المجموع للدالة main."),
        summary: p("A call supplies values, creates local parameters and returns control to its caller.", "يمرّر الاستدعاء قيماً وينشئ مُعاملات محلية ويعيد التحكّم إلى المستدعي.")
      }),
      unit({
        id: "array",
        original: "learn-c-array",
        title: p("Index adjacent objects", "الفهرسة بين كائنات متجاورة"),
        lead: p("Three sensors report readings. One was transcribed incorrectly. Correct the middle reading without losing the other two.", "تصل قراءات من ثلاثة حسّاسات. نُسخت الوسطى خطأً. صحّحها دون فقدان الأخريين."),
        term: p("An array stores an ordered sequence", "المصفوفة تخزّن تسلسلاً مرتّباً"),
        definition: p("An array stores a fixed number of elements of one type next to each other. Its index counts how many elements to skip. Zero skips none. For three elements the final index is two. The address of an object identifies where its storage begins.", "تخزّن المصفوفة عدداً محدّداً من عناصر نوع واحد متجاورة. يحسب الفهرس عدد العناصر التي نتخطّاها. لا يتخطّى الصفر شيئاً. آخر فهرس لثلاثة عناصر هو اثنان. يحدّد عنوان الكائن بداية تخزينه."),
        mechanism: p("Multiply the index by the element size to find a byte offset from the start. Index two in an array of four-byte integers starts eight bytes in. In an array of one-byte elements the same index starts two bytes in. C uses the element type to perform that scaling.", "اضرب الفهرس في حجم العنصر للحصول على الإزاحة بالبايت من البداية. يبدأ الفهرس اثنان بعد ثمانية بايتات في مصفوفة أعداد حجم الواحد أربعة. في مصفوفة عناصرها بايت واحد يبدأ بعد بايتين فقط. تعتمد C على نوع العنصر لحساب الخطوة."),
        syntax: p("The 3 in int a[3] declares a count. Braces after = give initial values in order. Later a[1] selects just one element. sizeof a measures the entire local array here. Divide that size by sizeof a[0] to recover the element count.", "تعلن 3 في `int a[3]` العدد. تسرد الحاصرتان بعد = القيم الابتدائية بالترتيب. لاحقاً يختار `a[1]` عنصراً واحداً. تقيس `sizeof a` المصفوفة المحلية كاملة هنا. اقسم على `sizeof a[0]` لاستعادة عدد العناصر."),
        examples: [
          {
            name: p("Correct a sample", "صحّح عيّنة"),
            body: [
              [
                "unsigned char a[3] = {10, 20, 30};",
                "Place three bytes side by side.",
                "ضع ثلاثة بايتات متجاورة."
              ],
              [
                "a[1] = 25;",
                "Replace the middle byte.",
                "استبدل البايت الأوسط."
              ],
              [
                'printf("%d\\n", a[1]);',
                "On this target the byte promotes to int for printf.",
                "على هذا الجهاز ترتقي قيمة البايت إلى int عند الطباعة."
              ]
            ],
            output: "25",
            explain: p("Only one byte changes. The element count stays three.", "يتغيّر بايت واحد ويبقى العدد ثلاثة.")
          },
          {
            name: p("Derive the number of readings", "استنتج عدد القراءات"),
            body: [
              [
                "int a[] = {4, 6, 8};",
                "Infer the length from the initializer.",
                "استنتج الطول من التهيئة."
              ],
              [
                "size_t n = sizeof a / sizeof a[0];",
                "Divide bytes by bytes per item.",
                "اقسم البايتات على حجم العنصر."
              ],
              [
                "int total = 0;",
                "Start a sum.",
                "ابدأ المجموع."
              ],
              [
                "for (size_t i = 0; i < n; i = i + 1) {",
                "Visit only existing positions.",
                "زر المواضع الموجودة فقط."
              ],
              [
                "    total = total + a[i];",
                "Include the current reading.",
                "أضف القراءة الحالية."
              ],
              end,
              [
                'printf("%zu %d\\n", n, total);',
                "Separate count from sum.",
                "ميّز العدد من المجموع."
              ]
            ],
            output: "3 18",
            explain: p("Appending a fourth initializer changes the derived count. This calculation needs the array itself, not a function parameter that only holds an address.", "تغيّر إضافة قيمة رابعة العدد المستنتج. يحتاج الحساب إلى المصفوفة نفسها ولا يصلح لمُعامل يحمل عنواناً فقط.")
          }
        ],
        mistake: p("Accessing a[3] here is outside the array and has undefined behavior. C does not promise a warning or crash.", "الوصول إلى ‎a[3]‎ هنا خارج المصفوفة وسلوكه غير معرّف. لا تضمن C تحذيراً أو انهياراً."),
        guided: p("Add a fourth value to the second sample. Check the count and sum separately.", "أضف قراءة رابعة للمثال الثاني وافحص العدد والمجموع منفصلين."),
        independent: p("Find the largest of four small signed readings. Test with all readings below zero.", "جد أكبر قراءة من أربع قراءات صحيحة صغيرة واختبر قيماً سالبة كلّها."),
        hint: p("For a nonempty array start from the first element instead of zero.", "ابدأ بالعنصر الأوّل في المصفوفة غير الفارغة بدلاً من الصفر."),
        summary: p("An index counts elements. The first invalid index equals the length.", "يعدّ الفهرس العناصر ويساوي أوّل فهرس غير صالح طول المصفوفة.")
      }),
      unit({
        id: "text",
        original: "learn-c-string",
        title: p("Where does a string end?", "أين تنتهي السلسلة النصيّة؟"),
        lead: p("A sign reads BUS. Why does a three-letter label need at least four bytes on our target?", "تقرأ اللوحة BUS. لماذا تحتاج تسمية من ثلاثة أحرف إلى أربعة بايتات على الأقل على جهازنا؟"),
        term: p("The terminating zero", "الصفر الختامي"),
        definition: p("A C string is a sequence of characters up to and including the first null character. Its length excludes that terminator. An array can have unused capacity after it. In our ASCII examples each visible letter takes one byte. In UTF-8 a visible letter may need several.", "سلسلة C تسلسل محارف ينتهي عند أوّل محرف صفري ويشمله. لا يحسب الطول ذلك المحرف. قد تبقى سعة بعده في المصفوفة. في أمثلة ASCII يشغل كل حرف ظاهر بايتاً واحداً، وقد يحتاج حرف في UTF-8 إلى أكثر من بايت."),
        mechanism: p("puts reads until it finds the terminator. Writing a zero earlier shortens what it sees without moving or deleting later bytes. A counted binary buffer may contain zero in the middle, so treating it as a string can silently lose part of a message.", "تقرأ puts حتى تجد النهاية. تقديم الصفر يختصر ما يظهر دون تحريك البايتات اللاحقة أو حذفها. قد يحتوي مخزن ثنائي معلوم الطول صفراً في الوسط فتؤدي معاملته كنص إلى إخفاء جزء من الرسالة."),
        syntax: p("Double quotes initialize the array with characters and a final zero when there is room. The escape '\\0' spells a null character. '0' is the printable digit. The string.h header declares strlen, which counts bytes preceding the terminator and returns size_t.", "تهيّئ علامتا الاقتباس المزدوجتان المصفوفة بالمحارف وصفر أخير عند وجود متّسع. ترمز `'\\0'` إلى المحرف الصفري و`'0'` إلى الرقم المطبوع. تصرّح الترويسة string.h بالدالة strlen التي تعدّ البايتات السابقة للنهاية وتعيد size_t."),
        examples: [
          {
            name: p("Shorten the visible label", "اختصر التسمية الظاهرة"),
            body: [
              [
                'char tag[] = "BUS";',
                "Reserve four bytes including the terminator.",
                "احجز أربعة بايتات بما فيها النهاية."
              ],
              [
                "tag[1] = '\\0';",
                "Place a zero over U.",
                "ضع صفراً مكان U."
              ],
              [
                "puts(tag);",
                "Stop before the new zero.",
                "توقّف قبل الصفر الجديد."
              ]
            ],
            output: "B",
            explain: p("S still occupies index two. The first zero hides it from puts.", "ما زالت S عند الفهرس اثنين. يحجبها الصفر الأوّل عن puts.")
          },
          {
            name: p("Length versus capacity", "الطول والسعة"),
            before: [
              [
                "#include <string.h>",
                "Declare strlen.",
                "صرّح بالدالة strlen."
              ]
            ],
            body: [
              [
                'char tag[8] = "BUS";',
                "Unspecified remaining elements are zero-initialized.",
                "تُهيّأ العناصر الباقية بالصفر."
              ],
              [
                'printf("%zu %zu\\n", strlen(tag), sizeof tag);',
                "Measure text and storage separately.",
                "قِس النص والتخزين منفصلين."
              ]
            ],
            output: "3 8",
            explain: p("Capacity eight allows at most seven nonzero bytes and one terminator.", "تسمح سعة ثمانية بسبعة بايتات غير صفرية على الأكثر ونهاية واحدة.")
          }
        ],
        mistake: p('char s[3] = "BUS" leaves no terminator. Do not pass it to strlen or puts.', 'لا يترك ‎char s[3] = "BUS"‎ مكاناً للنهاية. لا تمرّره إلى strlen أو puts.'),
        guided: p("Place the terminator at index two. Which letters remain visible?", "ضع النهاية عند الفهرس اثنين. أيّ حروف تظلّ ظاهرة؟"),
        independent: p("Report how many extra one-byte letters fit in an eight-byte label while preserving its terminator.", "احسب عدد الأحرف الإضافية ذات البايت الواحد التي تتّسع لها تسمية من ثمانية بايتات مع حفظ النهاية."),
        hint: p("Reserve one slot even for empty text.", "احجز موضعاً للنهاية حتى مع النص الفارغ."),
        summary: p("Track capacity in storage bytes and text length before the first zero.", "تابع السعة ببايتات التخزين وطول النص حتى الصفر الأوّل.")
      }),
      unit({
        id: "pointer",
        original: "learn-c-pointer",
        title: p("Reach an object through a pointer", "الوصول إلى كائن عبر مؤشّر"),
        lead: p("Can a function change the caller’s count if every argument is copied? Follow what the copy contains.", "هل تستطيع دالة تعديل عدّاد المستدعي مع أن كل وسيط يُنسخ؟ تتبّع ما تحمله النسخة."),
        term: p("An address as a value", "العنوان بوصفه قيمة"),
        definition: p("A pointer is an object whose value can designate another object. Reading that value gives a way to reach the designated storage. The pointer itself has its own storage. Two pointers can designate the same integer, so writing through either changes one shared object.", "المؤشّر كائن يمكن أن تدلّ قيمته على كائن آخر. تتيح قراءة قيمته الوصول إلى التخزين المقصود. للمؤشّر نفسه مساحة مستقلة. قد يشير مؤشّران إلى العدد نفسه، فتغيّر الكتابة عبر أيّهما كائناً مشتركاً واحداً."),
        mechanism: p("Drawing an arrow avoids guessing the numerical address chosen at run time. Check the destination, type, lifetime and permission to write before following an arrow. A null pointer designates no object. A pointer does not normally record how many array elements remain.", "يرينا السهم الوجهة دون تخمين العنوان الرقمي وقت التشغيل. افحص الوجهة والنوع والعمر وإمكان الكتابة قبل اتّباع السهم. لا يدلّ المؤشّر الفارغ على أيّ كائن. لا يسجّل المؤشّر عادة عدد عناصر المصفوفة المتبقية."),
        syntax: p("In `int *p` the star declares a pointer to int. In an expression `&count` asks for the address of count. The expression `*p` designates the integer there. On the left of = it selects the destination of the write. Between numbers a star still means multiplication.", "في `int *p` تعلن النجمة مؤشّراً إلى int. يطلب `&count` عنوان count ويحدّد `*p` العدد هناك. على يسار = يختار موضع الكتابة. بين عددين ما زالت النجمة تعني الضرب."),
        examples: [
          {
            name: p("Write through a second route", "اكتب بطريق ثانٍ"),
            body: [
              [
                "int count = 4;",
                "Create the destination first.",
                "أنشئ الوجهة أوّلاً."
              ],
              [
                "int *p = &count;",
                "Store its address in p.",
                "خزّن عنوانها في p."
              ],
              [
                "*p = 9;",
                "Write to count through p.",
                "اكتب في count عبر p."
              ],
              [
                'printf("%d %d\\n", count, *p);',
                "Read the same object in two ways.",
                "اقرأ الكائن نفسه بطريقتين."
              ]
            ],
            output: "9 9",
            explain: p("The pointer stays aimed at count throughout the edit.", "يبقى المؤشّر موجّهاً إلى count أثناء التعديل.")
          },
          {
            name: p("Pass an address into a call", "مرّر عنواناً إلى دالة"),
            before: [
              [
                "void clear(int *target) {",
                "void before the name means no result value.",
                "تعني void قبل الاسم عدم إعادة قيمة."
              ],
              [
                "    *target = 0;",
                "The copied pointer reaches the original.",
                "تصل نسخة المؤشّر إلى الأصل."
              ],
              done
            ],
            body: [
              [
                "int n = 8;",
                "Provide a live object.",
                "وفّر كائناً حيّاً."
              ],
              [
                "clear(&n);",
                "Pass its address by value.",
                "مرّر عنوانه بالقيمة."
              ],
              [
                'printf("%d\\n", n);',
                "Observe the caller’s changed object.",
                "لاحظ التغيير لدى المستدعي."
              ]
            ],
            output: "0",
            explain: p("This function has a requirement. Its caller must provide a valid pointer to a writable int.", "لهذه الدالة شرط. يجب أن يمرّر مستدعيها مؤشّراً صالحاً إلى int قابل للكتابة.")
          }
        ],
        mistake: p("Declaring a pointer alone does not create a destination. Never follow an uninitialized pointer.", "لا ينشئ تصريح المؤشّر وحده وجهة. لا تتبع مؤشّراً غير مهيّأ."),
        guided: p("Replace nine with zero. Which object changes and which address stays fixed?", "استبدل التسعة بصفر. أيّ كائن يتغيّر وأيّ عنوان يبقى ثابتاً؟"),
        independent: p("Write a function that exchanges two small integers through pointers. Test equal and unequal values.", "اكتب دالة تبدّل عددين صغيرين عبر مؤشّرين. اختبر قيمتين متساويتين وأخريين مختلفتين."),
        hint: p("Save one original value locally before your first write.", "احفظ إحدى القيمتين محلياً قبل الكتابة الأولى."),
        summary: p("Copying an address permits shared access to a live object.", "نسخ العنوان يتيح الوصول المشترك إلى كائن حيّ.")
      })
    ]
  },
  {
    level: 3,
    title: p("Layout, lifetime and files", "التخطيط والعمر والملفات"),
    items: [
      unit({
        id: "layout",
        original: "learn-c-struct",
        reference: abi,
        title: p("Measure a structure and its padding", "قِس البنية وحشوها"),
        lead: p("A sensor record needs a one-byte tag and a four-byte count. Why does it occupy eight bytes on this target?", "يحتاج سجل حسّاس واصفاً من بايت وعدّاداً من أربعة. لماذا يشغل ثمانية بايتات على جهازنا؟"),
        term: p("Member alignment", "محاذاة الأعضاء"),
        definition: p("A structure groups separately stored members, possibly of different types. Members keep their declaration order. Alignment restricts where an object can start. On our Linux x86-64 System V target a normal unsigned int has four-byte alignment. After a tag at offset zero the next multiple of four is four.", "تجمع البنية أعضاء بمساحات مستقلة وقد تختلف أنواعها. تحتفظ بترتيب التصريح. تقيّد المحاذاة موضع البداية الممكن. على نظام Linux x86-64 وفق System V تتم محاذاة unsigned int العادي على أربعة بايتات. بعد الواصف عند الإزاحة صفر يقع المضاعف التالي عند أربعة."),
        mechanism: p("The compiler inserts three bytes of padding between the fields. Tail padding can also make the next structure in an array start correctly. Padding has no field meaning. Do not assume its contents or use a raw memory dump as a portable file format.", "يضيف المترجم ثلاثة بايتات حشو بين الحقلين. قد يضمن الحشو النهائي أيضاً بداية صحيحة للبنية التالية في مصفوفة. لا يمثّل الحشو حقلاً. لا تفترض محتواه ولا تعتمد نسخ الذاكرة الخام تنسيقاً محمولاً للملفّات."),
        syntax: p("struct names a structure type. End each member declaration and the entire type declaration with semicolons. A dot selects a member of an object. The stddef.h macro offsetof takes the type and member name and yields its byte distance from the start. _Alignof reports the required alignment of a type.", "تسمّي struct نوع بنية. أنهِ كل تصريح عضو وتصريح النوع كلّه بفاصلة منقوطة. تختار النقطة عضواً من الكائن. يستقبل الماكرو offsetof في stddef.h النوع واسم العضو ويعطي البعد بالبايت عن البداية. تعطي `_Alignof` محاذاة النوع المطلوبة."),
        examples: [
          {
            name: p("Measure the gap", "قِس الفجوة"),
            before: [
              [
                "#include <stddef.h>",
                "Provide offsetof.",
                "وفّر offsetof."
              ],
              [
                "struct Sample { unsigned char tag; unsigned int count; };",
                "Define both fields in order.",
                "عرّف الحقلين بالترتيب."
              ]
            ],
            body: [
              [
                "struct Sample s = {1, 258};",
                "Initialize tag and count.",
                "هيّئ الواصف والعدّاد."
              ],
              [
                'printf("%zu %zu %u\\n", sizeof s, offsetof(struct Sample, count), s.count);',
                "Measure the whole, then the offset, then the value.",
                "اعرض الحجم ثم الإزاحة ثم القيمة."
              ]
            ],
            output: "8 4 258",
            explain: p("The second 4 refers to a position measured in bytes. It does not report the field’s value.", "يدلّ الرقم 4 على الموضع بالبايت ولا يصف قيمة الحقل.")
          },
          {
            name: p("Reorder three fields", "أعد ترتيب ثلاثة حقول"),
            before: [
              [
                "struct A { char x; int n; char y; };",
                "Separate the small fields.",
                "افصل الحقلين الصغيرين."
              ],
              [
                "struct B { int n; char x; char y; };",
                "Group the two small fields together.",
                "اجمع الحقلين الصغيرين."
              ]
            ],
            body: [
              [
                'printf("%zu %zu %zu\\n", _Alignof(int), sizeof(struct A), sizeof(struct B));',
                "Compare alignment and complete object sizes.",
                "قارن المحاذاة بحجمي الكائنين."
              ]
            ],
            output: "4 12 8",
            explain: p("A has two gaps of three bytes. B has two bytes at the end. A published binary interface may depend on the original order.", "لدى A فجوتان من ثلاثة بايتات ولدى B بايتان في النهاية. قد تعتمد واجهة ثنائية منشورة على ترتيب الحقول الأصلي.")
          }
        ],
        mistake: p("Summing member sizes ignores padding. These measurements depend on the target and compiler options.", "جمع أحجام الأعضاء يهمل الحشو. تعتمد القياسات على الجهاز وخيارات المترجم."),
        guided: p("Locate count in the model, then change its value. Check the offset again.", "حدّد count في النموذج ثم غيّر قيمته وراجع الإزاحة."),
        independent: p("Measure two layouts of a reading with two one-byte codes and one int. Explain every gap.", "قِس تخطيطين لقراءة برمزين من بايت واحد وعدد int. فسّر كل فجوة."),
        hint: p("Mark offsets starting at zero and round each start up to its alignment.", "رقّم الإزاحات بدءاً من صفر وقرّب كل بداية إلى مضاعف المحاذاة التالي."),
        summary: p("Measure layout on the intended target. Keep field values separate from padding.", "قِس التخطيط على الجهاز المقصود وميّز القيم من الحشو.")
      }),
      unit({
        id: "union",
        original: "learn-c-union",
        title: p("One space for alternative values", "مساحة واحدة لقيم بديلة"),
        lead: p("A display reports either an error code or a temperature. Why store space for both when only one applies?", "تعرض شاشة إمّا رمز خطأ أو درجة حرارة. لماذا نحجز مكاناً للاثنين إذا لزم أحدهما فقط؟"),
        term: p("Overlapping members", "الأعضاء المتداخلة"),
        definition: p("In a union all members begin at the same location. Storage must accommodate the largest member with suitable alignment. Writing a new member can overwrite the previous representation. A separate tag is a value that tells the reader which member was written.", "تبدأ أعضاء الاتّحاد من الموضع نفسه. يجب أن تكفي المساحة لأكبر عضو بمحاذاة ملائمة. قد تستبدل كتابة عضو جديد التمثيل السابق. الواصف قيمة منفصلة تخبر القارئ أيّ عضو كُتب."),
        mechanism: p("The compiler does not store that history for you. Treat the tag and the selected member as a pair. Update both together before handing the object to another function. This design avoids interpreting bytes as a different type, which can produce nonportable results or a trap representation.", "لا يحتفظ المترجم بهذا التاريخ نيابة عنك. عامل الواصف والعضو المختار كزوج وحدّثهما معاً قبل تمرير الكائن إلى دالة أخرى. بذلك تتجنّب تفسير البايتات كنوع مختلف قد ينتج قيماً غير محمولة أو تمثيلاً غير صالح للقراءة."),
        syntax: p("union follows the same declaration pattern as struct. Select the last stored member with a dot. The tag belongs outside the union so that writing the value cannot overwrite the tag.", "يتبع union نمط تصريح struct. اختر آخر عضو خُزّن بالنقطة. اجعل الواصف خارج الاتّحاد حتى لا تمحوه كتابة القيمة."),
        examples: [
          {
            name: p("Measure shared storage", "قِس التخزين المشترك"),
            before: [
              [
                "union Reading { int error; double temp; };",
                "Provide two alternatives.",
                "وفّر بديلين."
              ]
            ],
            body: [
              [
                "union Reading r;",
                "Reserve space without reading a value.",
                "احجز مساحة دون قراءة قيمة."
              ],
              [
                "r.temp = 18.5;",
                "Choose temperature.",
                "اختر الحرارة."
              ],
              [
                'printf("%.1f %zu\\n", r.temp, sizeof r);',
                "Read the selected member and the total size.",
                "اقرأ العضو المختار والحجم."
              ]
            ],
            output: "18.5 8",
            explain: p("On this target eight bytes suffice for either member.", "تكفي ثمانية بايتات لأيّ من العضوين على هذا الجهاز.")
          },
          {
            name: p("Keep the selector outside", "أبقِ المحدّد خارج الاتّحاد"),
            before: [
              [
                "union Value { int error; double temp; };",
                "Define the alternatives.",
                "عرّف البديلين."
              ]
            ],
            body: [
              [
                "int failed = 1;",
                "Choose the error case.",
                "اختر حالة الخطأ."
              ],
              [
                "union Value v;",
                "Create one value slot.",
                "أنشئ موضعاً واحداً."
              ],
              [
                "if (failed) {",
                "A nonzero flag selects the error path.",
                "تختار القيمة غير الصفرية مسار الخطأ."
              ],
              [
                "    v.error = 7;",
                "Store a code.",
                "خزّن رمزاً."
              ],
              [
                '    printf("%d\\n", v.error);',
                "Read the code as an int.",
                "اقرأ الرمز كعدد صحيح."
              ],
              [
                "} else {",
                "Handle normal data.",
                "عالج البيانات العادية."
              ],
              [
                "    v.temp = 20.5;",
                "Store a measurement.",
                "خزّن قياساً."
              ],
              [
                '    printf("%.1f\\n", v.temp);',
                "Read it as a double.",
                "اقرأه كقيمة double."
              ],
              end
            ],
            output: "7",
            explain: p("The sample chooses one representation per path. Only the selected branch initializes its member.", "يختار المثال تمثيلاً لكل مسار ولا يهيّئ العضو إلا الفرع المختار.")
          }
        ],
        mistake: p("A union alone cannot tell the reader which alternative is current.", "لا يحدّد الاتّحاد وحده البديل الحالي للقارئ."),
        guided: p("Change failed to zero and follow the alternative write.", "غيّر failed إلى صفر وتتبّع الكتابة البديلة."),
        independent: p("Combine a tag and a union in a struct for either a character or an integer. Display only the selected kind.", "اجمع واصفاً واتّحاداً في بنية لمحرف أو عدد صحيح. اعرض النوع المختار وحده."),
        hint: p("Select the union member through two successive dots.", "اختر عضو الاتّحاد عبر نقطتين متتاليتين مع اسمي العضوين."),
        summary: p("Structure members coexist. Union members share storage.", "تتعايش أعضاء البنية وتتشارك أعضاء الاتّحاد التخزين.")
      }),
      unit({
        id: "frames",
        original: "learn-c-call-frame",
        title: p("Scope, lifetime and stack frames", "النطاق والعمر وإطارات المكدّس"),
        lead: p("A queue number should survive the next call. A temporary price should disappear. What chooses the lifetime?", "ينبغي أن يبقى رقم الدور للاستدعاء التالي بينما ينتهي سعر مؤقّت. ما الذي يحدّد العمر؟"),
        term: p("Visibility and existence", "ظهور الاسم ووجود الكائن"),
        definition: p("Scope is where a name can be used in source. Lifetime is the period during execution when its object exists. An ordinary block-local int has automatic storage duration. Each entry creates a fresh instance and leaving the block ends its lifetime. A local static object keeps its value for the entire program even though its name is local.", "النطاق مواضع استعمال الاسم في المصدر. العمر فترة وجود الكائن أثناء التنفيذ. للعدد المحلّي العادي تخزين تلقائي. يُنشأ كائن جديد مع كل دخول وينتهي عمره عند مغادرة الكتلة. يحتفظ الكائن المحلّي static بقيمته طوال البرنامج مع بقاء اسمه محلّياً."),
        mechanism: p("Think of a stack of active calls. A frame groups the state for one unfinished call. A caller waits underneath its callee and resumes after return. This is a useful model of nested calls. C does not require a physical stack for every variable. An optimizing compiler can keep a value in a register or remove the call entirely.", "تخيّل مكدّساً للاستدعاءات النشطة. يجمع الإطار حالة استدعاء لم ينتهِ. ينتظر المستدعي أسفل الدالة المستدعاة ثم يتابع بعد عودتها. هذا نموذج مفيد للتداخل. لا تفرض C مكدّساً فعلياً لكل متغيّر. قد يحتفظ المترجم بالقيمة في سجلّ أو يزيل الاستدعاء بالكامل أثناء التحسين."),
        syntax: p("static before a local declaration requests persistent storage. Its initializer here supplies the initial value once. Use separate statements for calls whose order matters.", "تطلب static قبل التصريح المحلّي تخزيناً مستمرّاً. تعطي التهيئة هنا قيمة البداية مرّة واحدة. افصل الاستدعاءات التي يهمّ ترتيبها في عبارات متتالية."),
        examples: [
          {
            name: p("Enter and leave a frame", "ادخل إطاراً وغادره"),
            before: [
              [
                "int fee(int base) {",
                "Begin an active call.",
                "ابدأ استدعاءً نشطاً."
              ],
              [
                "    int total = base + 2;",
                "Create a temporary calculation.",
                "أنشئ نتيجة مؤقّتة."
              ],
              [
                "    return total;",
                "Copy out the number before the local object expires.",
                "أعد العدد قبل انتهاء عمر الكائن المحلّي."
              ],
              done
            ],
            body: [
              [
                "int price = 5;",
                "Keep the original in main.",
                "احتفظ بالأصل في main."
              ],
              [
                "int paid = fee(price);",
                "Receive a separate result.",
                "تلقّ نتيجة مستقلة."
              ],
              [
                'printf("%d\\n", paid);',
                "Use the result after return.",
                "استخدم النتيجة بعد العودة."
              ]
            ],
            output: "7",
            explain: p("The number survives in paid. The object called total has ended.", "يبقى العدد في paid وينتهي الكائن المسمّى total.")
          },
          {
            name: p("Remember an earlier call", "تذكّر استدعاءً سابقاً"),
            before: [
              [
                "int ticket(void) {",
                "Require no argument.",
                "لا تطلب وسيطاً."
              ],
              [
                "    static int serial = 0;",
                "Keep one counter across calls.",
                "احتفظ بعدّاد واحد بين الاستدعاءات."
              ],
              [
                "    serial = serial + 1;",
                "Advance once per visit.",
                "زِد العدد عند كل زيارة."
              ],
              [
                "    return serial;",
                "Return the current number.",
                "أعد الرقم الحالي."
              ],
              done
            ],
            body: [
              [
                'printf("%d\\n", ticket());',
                "Issue the first ticket.",
                "أصدر التذكرة الأولى."
              ],
              [
                'printf("%d\\n", ticket());',
                "Continue from the previous value.",
                "تابع من القيمة السابقة."
              ]
            ],
            output: "1\n2",
            explain: p("Removing static would run the initialization on each visit and print one twice.", "بحذف static تتكرّر التهيئة في كل زيارة ويُطبع الواحد مرّتين.")
          }
        ],
        mistake: p("Returning a pointer to an automatic local leaves no live destination after return.", "إعادة عنوان كائن محلّي تلقائي لا تترك وجهة حيّة بعد العودة."),
        guided: p("Compare ticket with and without static.", "قارن ticket مع static وبدونها."),
        independent: p("Implement a call counter and a separate function that doubles its input. Explain why only one needs persistent state.", "اكتب عدّاد استدعاءات ودالة أخرى تضاعف مدخلها. فسّر لماذا تحتاج واحدة فقط لحالة دائمة."),
        hint: p("List what the next call must remember.", "حدّد ما يجب تذكّره في الاستدعاء التالي."),
        summary: p("A name can go out of scope while an object with static storage remains alive.", "قد يخرج الاسم من النطاق ويظلّ كائن التخزين الساكن حيّاً.")
      }),
      unit({
        id: "heap",
        original: "learn-c-allocate",
        title: p("Allocate, initialize and release", "احجز وهيّئ وحرّر"),
        lead: p("A result must live beyond the function that creates it. Who is responsible for its storage?", "يجب أن تبقى نتيجة بعد انتهاء الدالة التي تنشئها. من يتولّى مسؤولية تخزينها؟"),
        term: p("Allocated lifetime and ownership", "عمر الذاكرة المحجوزة وملكيتها"),
        definition: p("Dynamic allocation requests space while the program is running. This storage is often called the heap. Unlike an automatic local, the allocation can remain alive when a function returns. Ownership is our rule for deciding who must eventually release it. C does not enforce this rule for us.", "الحجز الديناميكي طلب مساحة أثناء التشغيل. تسمّى هذه الذاكرة غالباً الكومة. على خلاف الكائن المحلّي التلقائي يمكن أن يبقى الحجز بعد عودة الدالة. الملكية قاعدة نقرّر بها من يحرّر المساحة في النهاية ولا تفرضها C تلقائيّاً."),
        mechanism: p("malloc returns a pointer to storage or a null pointer if the request fails. A successful request supplies no initial integer value. Check the pointer, store a value before reading, then call free exactly once. Releasing the allocation ends its lifetime even if several variables once pointed to it.", "تعيد malloc مؤشّراً للمساحة أو مؤشّراً فارغاً عند الفشل. لا يعطي الحجز الناجح قيمة صحيحة ابتدائية. افحص المؤشّر واكتب قبل القراءة ثم استدعِ free مرّة واحدة. ينتهي عمر الحجز بالتحرير حتى لو أشارت إليه متغيّرات متعدّدة."),
        syntax: p("sizeof *p means the size of the object p would designate. For this fixed type the operand is not evaluated. NULL is a null pointer constant. A return of 1 in the failure branch leaves main early. calloc takes an element count and size and initializes the bytes to zero.", "تعني `sizeof *p` حجم الكائن الذي سيشير إليه p. لا يُقيَّم المعامل لهذا النوع الثابت. NULL ثابت لمؤشّر فارغ. تنهي إعادة 1 في فرع الفشل main مبكّراً. تأخذ calloc عدد العناصر وحجم الواحد وتصفّر البايتات."),
        examples: [
          {
            name: p("Own one integer", "تولَّ ملكية عدد واحد"),
            before: [
              stdlib
            ],
            body: [
              [
                "int *p = malloc(sizeof *p);",
                "Request space for one int.",
                "اطلب مساحة لعدد int."
              ],
              [
                'if (p == NULL) { puts("Unavailable"); return 1; }',
                "End on failure before any access.",
                "توقّف عند الفشل قبل الوصول."
              ],
              [
                "*p = 42;",
                "Initialize the new object.",
                "هيّئ الكائن الجديد."
              ],
              [
                'printf("%d\\n", *p);',
                "Read while it is alive.",
                "اقرأه أثناء حياته."
              ],
              [
                "free(p);",
                "End its lifetime.",
                "أنه عمره."
              ],
              [
                "p = NULL;",
                "Replace this pointer without reading its old value.",
                "استبدل المؤشّر دون قراءة قيمته السابقة."
              ]
            ],
            output: "42",
            explain: p("The measured run obtained storage. Explore failure separately in the model. Assigning NULL alone would not release memory.", "نجح الحجز في التشغيل المقاس. استكشف الفشل منفصلاً في النموذج. إسناد NULL وحده لا يحرّر الذاكرة.")
          },
          {
            name: p("Start two counters at zero", "ابدأ عدّادين عند الصفر"),
            before: [
              stdlib
            ],
            body: [
              [
                "int *a = calloc(2, sizeof *a);",
                "Reserve two zeroed integers.",
                "احجز عددين مصفّرين."
              ],
              [
                "if (a == NULL) { return 1; }",
                "Stop if unavailable.",
                "توقّف عند الفشل."
              ],
              [
                "a[1] = 3;",
                "Change only the second counter.",
                "غيّر العدّاد الثاني وحده."
              ],
              [
                'printf("%d %d\\n", a[0], a[1]);',
                "Verify the first stayed zero.",
                "تأكّد من بقاء الأوّل صفراً."
              ],
              [
                "free(a);",
                "Release the original allocation once.",
                "حرّر الحجز الأصلي مرّة."
              ]
            ],
            output: "0 3",
            explain: p("Both counters belong to one allocation. They are released together.", "ينتمي العدّادان لحجز واحد ويُحرّران معاً.")
          }
        ],
        mistake: p("Clearing one pointer does not repair other aliases. Never inspect a released object.", "تصفير مؤشّر لا يصلح المؤشّرات الأخرى. لا تفحص كائناً بعد تحريره."),
        guided: p("Change the stored integer, then select the failure path. Which lines are unreachable?", "غيّر العدد ثم اختر مسار الفشل. ما الأسطر التي لا نصل إليها؟"),
        independent: p("Allocate three counters, record two events, print all three and release once. Explain your failure path.", "احجز ثلاثة عدّادات وسجّل حدثين واطبع الثلاثة وحرّرها مرّة. اشرح مسار الفشل."),
        hint: p("Check the allocation before indexing.", "افحص الحجز قبل الفهرسة."),
        summary: p("Give every successful allocation one owner and one release path.", "حدّد لكل حجز ناجح مالكاً واحداً ومسار تحرير واحداً.")
      }),
      unit({
        id: "files",
        original: "learn-study-shortread",
        title: p("Read a file and account for short input", "اقرأ ملفاً وتعامل مع نقص البيانات"),
        lead: p("A report requests four bytes but only two arrive. Are the other two zeros?", "يطلب تقرير أربعة بايتات ولا يصل سوى اثنين. هل الباقيان صفران؟"),
        term: p("A stream has a position", "للمجرى موضع"),
        definition: p('A file stores data. A FILE pointer identifies a library stream with a current position and status. A real input file can be opened with fopen("readings.bin", "rb") where rb means binary reading. These examples use tmpfile instead. It opens a temporary binary update stream that is removed on close.', 'يخزّن الملف بيانات. يحدّد مؤشّر FILE مجرى من المكتبة له موضع وحالة. يمكن فتح ملف فعلي عبر `fopen("readings.bin", "rb")` وتعني rb القراءة الثنائية. نستعمل هنا tmpfile لفتح مجرى ثنائي مؤقّت للقراءة والكتابة يُحذف عند الإغلاق.'),
        mechanism: p("Writing advances the position. Before switching from writing to reading, reposition the stream and check success. A read reports the number of complete elements delivered. With element size one that is exactly the byte count. Examine only those bytes. After a short read check ferror for a stream error and feof for end of file.", "تقدّم الكتابة الموضع. قبل الانتقال للقراءة أعد ضبط الموضع وتحقّق من النجاح. تعيد القراءة عدد العناصر الكاملة التي وصلت. إذا كان حجم العنصر واحداً فالعدد يساوي البايتات المستلمة. افحصها وحدها. عند نقص القراءة افحص ferror لخطأ المجرى وfeof لنهاية الملف."),
        syntax: p("fseek takes a stream, an offset and a reference point. SEEK_SET means the beginning. fread takes a destination, element size, count and stream. fwrite uses a source instead. fclose returns zero on success. The checks below close the stream even on setup failure.", "تأخذ fseek المجرى وإزاحة ونقطة مرجعية. تعني SEEK_SET البداية. تأخذ fread الوجهة وحجم العنصر والعدد والمجرى. تستخدم fwrite مصدراً بدلاً من الوجهة. تعيد fclose صفراً عند النجاح. تغلق الفحوص التالية المجرى حتى عند فشل الإعداد."),
        examples: [
          {
            name: p("Write and retrieve a character", "اكتب محرفاً واسترجعه"),
            body: [
              [
                "FILE *f = tmpfile();",
                "Open a temporary file.",
                "افتح ملفاً مؤقّتاً."
              ],
              [
                "if (f == NULL) { return 1; }",
                "Require a stream.",
                "تأكّد من وجود مجرى."
              ],
              [
                "if (fputc('Q', f) == EOF || fseek(f, 0, SEEK_SET) != 0) {",
                "Write Q and seek to the start. Either step can fail.",
                "اكتب Q ثم عُد للبداية. قد تفشل أيّ خطوة."
              ],
              [
                "    fclose(f); return 1;",
                "Clean up on failure.",
                "أغلق عند الفشل."
              ],
              end,
              [
                "int ch = fgetc(f);",
                "Read one character from f.",
                "اقرأ محرفاً من f."
              ],
              [
                "if (fclose(f) != 0 || ch == EOF) { return 1; }",
                "Check both close and read.",
                "افحص الإغلاق والقراءة."
              ],
              [
                'printf("%c\\n", ch);',
                "Use the saved character after close.",
                "استعمل المحرف المحفوظ بعد الإغلاق."
              ]
            ],
            output: "Q",
            explain: p("Closing the stream does not erase the separate character value.", "لا يمحو إغلاق المجرى قيمة المحرف المستقلة.")
          },
          {
            name: p("Request more than is available", "اطلب أكثر من المتاح"),
            body: [
              [
                "FILE *f = tmpfile();",
                "Open a fresh stream.",
                "افتح مجرى جديداً."
              ],
              [
                "if (f == NULL) { return 1; }",
                "Check the handle.",
                "افحص المقبض."
              ],
              [
                "unsigned char src[] = {5, 0}, dst[4];",
                "The second byte is real data.",
                "البايت الثاني بيانات حقيقية."
              ],
              [
                "if (fwrite(src, 1, 2, f) != 2 || fseek(f, 0, SEEK_SET) != 0) {",
                "Require both bytes and reposition.",
                "اشترط كتابة البايتين وعُد للبداية."
              ],
              [
                "    fclose(f); return 1;",
                "Close on failure.",
                "أغلق عند الفشل."
              ],
              end,
              [
                "size_t n = fread(dst, 1, sizeof dst, f);",
                "Read at most four one-byte elements.",
                "اقرأ أربعة عناصر على الأكثر."
              ],
              [
                "int bad = ferror(f);",
                "Save error status before closing.",
                "احفظ حالة الخطأ قبل الإغلاق."
              ],
              [
                "if (fclose(f) != 0 || bad) { return 1; }",
                "Reject stream failures.",
                "ارفض أخطاء المجرى."
              ],
              [
                'printf("%zu\\n", n);',
                "Report exactly the delivered count.",
                "اعرض العدد الذي وصل بالضبط."
              ]
            ],
            output: "2",
            explain: p("The zero byte counts. No value is assumed for the two unread positions.", "يُحسب البايت الصفري ولا نفترض قيمة للموضعين غير المقروءين.")
          }
        ],
        mistake: p("feof reports an encountered end condition. It cannot predict whether the next read succeeds.", "تخبر feof عن نهاية حدثت ولا تتوقّع نجاح القراءة القادمة."),
        guided: p("Reduce the request to one element and compare the count.", "قلّل الطلب إلى عنصر واحد وقارن العدد."),
        independent: p("Write three bytes including a zero. Request eight and print only the bytes you received.", "اكتب ثلاثة بايتات بينها صفر. اطلب ثمانية واطبع ما وصل فقط."),
        hint: p("Use the returned count as the loop limit.", "استخدم العدد المعاد حدّاً للحلقة."),
        summary: p("Capacity limits a request. The return value describes what arrived.", "تحدّ السعة الطلب وتصف القيمة المعادة ما وصل.")
      })
    ]
  },
  {
    level: 4,
    title: p("Build and debug a small program", "بناء برنامج صغير وتنقيحه"),
    items: [
      unit({
        id: "link",
        original: "learn-c-link",
        reference: gcc,
        title: p("Headers, object files and linking", "الترويسات والملفّات الهدف والربط"),
        lead: p("A call compiles but the final build cannot find the function. Which part of the toolchain should you investigate?", "يُترجم الاستدعاء لكن البناء النهائي لا يجد الدالة. أيّ جزء من سلسلة الأدوات تفحص؟"),
        term: p("A declaration is a promise", "التصريح وعد"),
        definition: p("A declaration describes a name and its type. A function definition also supplies a body. A header lets several source files see the same declarations. After preprocessing, each source file together with the text it includes forms a translation unit. The compiler can check a call against a declaration without seeing the body.", "يصف التصريح اسماً ونوعه ويضيف تعريف الدالة جسماً أيضاً. تتيح الترويسة لملفات مختلفة رؤية التصريحات نفسها. بعد المعالجة المسبقة يشكّل كل ملف مع النصوص المضمّنة وحدة ترجمة. يمكن للمترجم فحص الاستدعاء باستخدام التصريح دون رؤية الجسم."),
        mechanism: p("With GCC, -E stops after preprocessing, -S emits assembly text and -c produces an object file without linking. An object file can still refer to a function defined elsewhere. The linker resolves such references. A missing definition usually produces an undefined-reference diagnostic at this last stage. Recheck the files being linked before editing a correct call.", "في GCC يتوقّف `-E` بعد المعالجة المسبقة ويُنتج `-S` نص التجميع ويُنتج `-c` ملفاً هدفاً دون ربط. قد يشير الملف إلى دالة معرّفة في مكان آخر. يحلّ الرابط هذه الإشارات. يؤدّي غياب التعريف عادة إلى تشخيص مرجع غير معرّف في هذه المرحلة الأخيرة. راجع الملفات المرتبطة قبل تعديل استدعاء صحيح."),
        syntax: p('A prototype ends with a semicolon instead of a body. A quoted include such as #include "scale.h" normally searches near the including file first with GCC. Keep prototypes in the shared header and include it from the implementation too so the compiler can catch disagreements.', 'ينتهي نموذج الدالة بفاصلة منقوطة بدل الجسم. يبحث GCC عادة عن `#include "scale.h"` قرب الملف المضمِّن أوّلاً. ضع النماذج في الترويسة المشتركة وضمّنها في ملف التنفيذ أيضاً ليكشف المترجم الاختلاف.'),
        examples: [
          {
            name: p("Match a declaration to its body", "طابق التصريح مع الجسم"),
            before: [
              [
                "int scale(int x);",
                "Promise an int result from one int.",
                "صرّح بنتيجة int من مُعامل int."
              ],
              [
                "int scale(int x) {",
                "Supply the matching body.",
                "وفّر الجسم المطابق."
              ],
              [
                "    return x * 2;",
                "Double a small value.",
                "ضاعف قيمة صغيرة."
              ],
              done
            ],
            body: [
              [
                'printf("%d\\n", scale(6));',
                "Call the defined function.",
                "استدعِ الدالة المعرّفة."
              ]
            ],
            output: "12",
            explain: p("For a two-file experiment put the prototype in scale.h, the definition in scale.c and the caller in link.c. Include the header in both C files, retaining stdio.h in link.c. Build with cc -std=c17 -c link.c scale.c then cc link.o scale.o -o demo.", "لتجربة ملفّين ضع التصريح في scale.h والتعريف في scale.c والمستدعي في link.c. ضمّن الترويسة في الملفين وأبقِ stdio.h في link.c. ابنِ باستخدام ‎cc -std=c17 -c link.c scale.c‎ ثم ‎cc link.o scale.o -o demo‎.")
          },
          {
            name: p("Keep a helper private to a file", "احصر دالة مساعدة في ملف"),
            before: [
              [
                "static int twice(int n) {",
                "At file scope static gives the function internal linkage.",
                "على مستوى الملف تمنح static الدالة ربطاً داخلياً."
              ],
              [
                "    return n + n;",
                "Add two equal values.",
                "اجمع قيمتين متساويتين."
              ],
              done
            ],
            body: [
              [
                'printf("%d\\n", twice(5));',
                "Use the helper from its own translation unit.",
                "استعمل الدالة من وحدة ترجمتها."
              ]
            ],
            output: "10",
            explain: p("Here static concerns visibility across translation units. Earlier a local static counter used the same word for storage duration.", "تتعلّق static هنا بإتاحة الاسم بين وحدات الترجمة. استخدمناها سابقاً لمدّة تخزين عدّاد محلّي.")
          }
        ],
        mistake: p("Including a declaration does not provide a missing implementation. Linking also cannot reliably check mismatched C signatures across separate files.", "تضمين التصريح لا يوفّر التنفيذ المفقود ولا يضمن الرابط اكتشاف اختلاف تواقيع C بين الملفّات."),
        guided: p("Build the two files. Omit scale.o from the final link only, then restore it.", "ابنِ الملفين واحذف scale.o من أمر الربط وحده ثم أعِده."),
        independent: p("Split a two-argument cost function into a header, implementation and caller. Record which files need rebuilding after a prototype change.", "افصل دالة تكلفة بمُعاملين إلى ترويسة وتنفيذ ومستدعٍ. سجّل ما يحتاج إعادة بناء بعد تغيير التصريح."),
        hint: p("Both translation units depend on the header.", "تعتمد الوحدتان على الترويسة."),
        summary: p("Distinguish a failed translation from a missing definition at link time.", "ميّز فشل الترجمة من غياب تعريف عند الربط.")
      }),
      unit({
        id: "bounds",
        original: "learn-c-bound",
        title: p("Debug a boundary without an invalid read", "تنقيح حدّ دون قراءة غير صالحة"),
        lead: p("A program reports that index three fits a three-element array. Investigate the decision before using it to read memory.", "يدّعي برنامج أن الفهرس ثلاثة صالح لمصفوفة من ثلاثة عناصر. افحص القرار قبل استخدامه لقراءة الذاكرة."),
        term: p("A failing decision is evidence", "القرار الخاطئ دليل"),
        definition: p("Debugging means finding the earliest place where observed behavior disagrees with a requirement. For a count n, legal indices begin at zero and end before n. A pointer one past an array can help mark its end. Reading an object through that pointer has undefined behavior, meaning C imposes no required outcome.", "التنقيح بحث عن أوّل موضع يختلف فيه السلوك المرصود عن المطلوب. للعدد n تبدأ الفهارس الصالحة من صفر وتنتهي قبل n. يمكن أن يحدّد مؤشّر بعد آخر عنصر نهاية المصفوفة. قراءة كائن عبره سلوك غير معرّف لا تفرض C نتيجة له."),
        mechanism: p("Isolate the condition in a function that touches no array. Use the last allowed position as a positive control and the first excluded position as a negative control. A false acceptance now produces an ordinary integer result you can inspect without performing the unsafe access.", "اعزل الشرط في دالة لا تصل إلى أيّ مصفوفة. استخدم آخر موضع مسموح كحالة ضابطة موجبة وأوّل موضع مرفوض كحالة سالبة. يظهر القبول الخاطئ الآن كنتيجة صحيحة يمكن فحصها دون تنفيذ الوصول غير الآمن."),
        syntax: p("size_t cannot represent a negative count. Keep the index and length in the same units. In the corrected test i < n excludes equality. If the input began as a signed value, reject negatives before converting to size_t.", "لا يمثّل size_t عدداً سالباً. وحّد وحدات الفهرس والطول. يستبعد `i < n` المصحّح المساواة. إذا بدأ المدخل موقّعاً فارفض السالب قبل التحويل إلى size_t."),
        examples: [
          {
            name: p("Incorrect decision only", "قرار خاطئ فقط"),
            before: [
              [
                "int fits(size_t i, size_t n) {",
                "Check an index without dereferencing.",
                "افحص الفهرس دون قراءة الذاكرة."
              ],
              [
                "    return i <= n;",
                "This incorrectly accepts the excluded end.",
                "هذا يقبل النهاية المستبعدة خطأً."
              ],
              done
            ],
            body: [
              [
                'printf("%d %d\\n", fits(2, 3), fits(3, 3));',
                "Ask both boundary questions.",
                "اختبر طرفي الحدّ."
              ]
            ],
            output: "1 1",
            explain: p("The second one contradicts the requirement. This observation demonstrates a faulty comparison. No out-of-bounds read occurred.", "يناقض الواحد الثاني المطلوب. يثبت ذلك خللاً في المقارنة. لم تحدث قراءة خارج الحدود.")
          },
          {
            name: p("Repair and keep the controls", "أصلح واحتفظ بالحالات الضابطة"),
            before: [
              [
                "int fits(size_t i, size_t n) {",
                "Preserve the interface.",
                "حافظ على الواجهة."
              ],
              [
                "    return i < n;",
                "Exclude the first position after the array.",
                "استبعد الموضع التالي للمصفوفة."
              ],
              done
            ],
            body: [
              [
                'printf("%d %d %d\\n", fits(2, 3), fits(3, 3), fits(0, 0));',
                "Repeat both tests and add the empty case.",
                "كرّر الاختبارين وأضف حالة الفراغ."
              ]
            ],
            output: "1 0 0",
            explain: p("The valid position still passes. Neither equality nor an empty extent permits access.", "يبقى الموضع الصحيح مقبولاً ولا تسمح المساواة أو المصفوفة الخالية بالوصول.")
          }
        ],
        mistake: p("A clean run cannot prove a missing check harmless. Test the decision itself.", "لا يثبت تشغيل سليم أن الفحص المفقود غير ضروري. اختبر القرار نفسه."),
        guided: p("Test index zero against lengths zero and one.", "اختبر الفهرس صفر مع الطولين صفر وواحد."),
        independent: p("Write an index checker taking a signed int and a size_t count. Reject negative positions first. Report four boundary decisions.", "اكتب فاحصاً يستقبل فهرس int موقّعاً وعدد size_t. ارفض السالب أوّلاً واعرض أربعة قرارات حدّية."),
        hint: p("After a negative check use (size_t)i to compare nonnegative values on this target.", "بعد فحص السالب استخدم ‎(size_t)i‎ لمقارنة القيم غير السالبة على هذا الجهاز."),
        summary: p("Keep a counterexample and a valid neighbor when repairing a boundary.", "احتفظ بمثال مضاد وجار صالح عند إصلاح الحدّ.")
      })
    ]
  },
  {
    level: 5,
    title: p("Verify a small binary reader", "تحقّق من قارئ ثنائي صغير"),
    items: [
      unit({
        id: "review",
        original: "learn-study-preserved",
        title: p("Validate a record before interpreting it", "تحقّق من السجل قبل تفسيره"),
        lead: p("The first byte gives a payload length. Exactly one record must fill the buffer. Can a test that accepts every valid sample still be wrong?", "يحدّد البايت الأوّل طول الحمولة. يجب أن يملأ المخزن سجل واحد بالضبط. هل يمكن أن يقبل اختبار كل عيّنة سليمة ويظلّ خاطئاً؟"),
        term: p("State the contract first", "حدّد شروط الصيغة أوّلاً"),
        definition: p("A payload is the data following the header. With our one-byte header a zero by itself describes an empty payload. A buffer containing no bytes lacks even the header. A valid pointer and the actual available extent must come from the caller. The claim stored in the header cannot establish that extent.", "الحمولة بيانات تأتي بعد الترويسة. في صيغتنا يمثّل الصفر وحده حمولة فارغة. أمّا المخزن بلا بايتات فتغيب عنه الترويسة. على المستدعي تقديم مؤشّر صالح والطول المتاح فعلاً. لا يثبت الطول المعلَن في الترويسة هذا المقدار."),
        mechanism: p("First check that there is at least one byte. Only then subtract one from the unsigned size and compare the remainder to the claim. A less-than-or-equal check accepts trailing data. Equality is appropriate here because the contract forbids trailing data, even if another format might allow it.", "افحص وجود بايت واحد على الأقل أوّلاً. بعد ذلك فقط اطرح واحداً من الحجم غير الموقّع وقارن الباقي بالمعلَن. يسمح أصغر أو يساوي ببيانات زائدة. المساواة مناسبة هنا لأن الصيغة تمنع الزيادة ولو سمحت بها صيغة أخرى."),
        syntax: p("const unsigned char *r allows reading a byte through r but forbids writing through it. In a call, an array expression normally becomes a pointer to its first element. Pass its actual size explicitly. The left operand of && guards the indexed read and subtraction.", "يسمح `const unsigned char *r` بقراءة بايت عبر r ويمنع الكتابة عبره. يتحوّل تعبير المصفوفة عند الاستدعاء عادة إلى مؤشّر لأوّل عنصر. مرّر الحجم الفعلي صراحةً. يحمي الطرف الأيسر من `&&` القراءة بالفهرس والطرح."),
        examples: [
          {
            name: p("Test a record with trailing data", "اختبر سجلاً له بيانات زائدة"),
            body: [
              [
                "unsigned char r[] = {1, 9, 8};",
                "Declare one reading but supply two.",
                "أعلن قراءة واحدة وقدّم اثنتين."
              ],
              [
                "size_t available = sizeof r - 1;",
                "This particular array has a known header.",
                "نعلم أن هذه المصفوفة تحوي ترويسة."
              ],
              [
                'printf("%d %d\\n", r[0] <= available, r[0] == available);',
                "Compare permissive and exact rules.",
                "قارن الشرط المتساهل بالدقيق."
              ]
            ],
            output: "1 0",
            explain: p("The only changed factor is the comparison. Record the rejected extra byte as evidence.", "العامل المتغيّر الوحيد هو المقارنة. سجّل البايت الزائد المرفوض كدليل.")
          },
          {
            name: p("Check the contract in a function", "افحص الشروط في دالة"),
            before: [
              [
                "int valid(const unsigned char *r, size_t n) {",
                "Receive a read-only view and its extent.",
                "استقبل عرضاً للقراءة وطوله."
              ],
              [
                "    return n > 0 && r[0] == n - 1;",
                "Do not touch the header for zero available bytes.",
                "لا تقرأ الترويسة عند غياب البايتات."
              ],
              done
            ],
            body: [
              [
                "unsigned char r[] = {1, 9, 8};",
                "Keep one backing array.",
                "احتفظ بمصفوفة واحدة."
              ],
              [
                'printf("%d %d %d\\n", valid(r, 0), valid(r, 2), valid(r, 3));',
                "Expose three different extents of the same data.",
                "اعرض ثلاثة أطوال مختلفة من البيانات نفسها."
              ]
            ],
            output: "0 1 0",
            explain: p("No header fails. Two bytes match the claim. The third byte violates the one-record rule. These cases test only this educational format.", "يفشل غياب الترويسة. يطابق البايتان المعلَن. يخالف الثالث قاعدة السجل الواحد. تختبر الحالات هذه الصيغة التعليمية فقط.")
          }
        ],
        mistake: p("sizeof r inside valid would measure a pointer. The caller must supply a trustworthy length.", "تقيس ‎sizeof r‎ داخل valid مؤشّراً. يجب أن يقدّم المستدعي الطول الصحيح."),
        guided: p("Change the length byte to two and predict all three decisions.", "غيّر بايت الطول إلى اثنين وتوقّع القرارات الثلاثة."),
        independent: p("Report missing, truncated, exact and trailing cases separately. Keep inputs unchanged and explain a limitation.", "ميّز الغياب والبتر والتطابق والزيادة. حافظ على المدخلات واشرح قيداً واحداً."),
        hint: p("Separate absence of a header before comparing two sizes.", "افصل غياب الترويسة قبل مقارنة الحجمين."),
        summary: p("Compare an independent measurement with the claim only after validating what you can read.", "قارن القياس المستقل بالمعلَن بعد التحقّق ممّا تستطيع قراءته فقط.")
      })
    ]
  }
];
export const cReadings = cParts.flatMap((g)=>g.items);
for (const lesson of cReadings){
  const app = cApplications[lesson.id];
  if (app) lesson.examples.push(app);
}
export const cBook = new Map(cReadings.map((r)=>[
    r.id,
    r
  ]));
// Optional bridges follow the main explanation and precede the worked programs.
const values = cBook.get("c-values");
values.sections.push({
  title: p("Read the storage picture", "اقرأ رسم التخزين"),
  paragraphs: [
    p("Think of memory as numbered compartments. Each compartment holds a unit called a byte. Its number is its address. Our diagram gives this count four compartments. Watch the name and the decimal count first. The next lesson explains the two-digit labels and the rows of zeros and ones. L3 means line three.", "تخيّل الذاكرة خانات مرقّمة. تحمل كل خانة وحدة تُسمّى بايتاً، ورقمها هو عنوانها. نخصّص للعدّاد أربع خانات في الرسم. تابع الاسم والعدد العشري أوّلاً. يشرح الدرس التالي الرموز ذات الخانتين وصفوف الأصفار والآحاد. يعني L3 السطر الثالث.")
  ]
});
const linking = cBook.get("c-link");
linking.sections.push({
  title: p("A bridge to Assembly", "تمهيد للغة التجميع"),
  paragraphs: [
    p("Assembly describes processor operations with short names. After checking the first program below, ask GCC to stop before producing an object file with `gcc -std=c17 -S link.c -o link.s`. In the text file find `scale:` and `main:`. A name followed by a colon marks a location called a label. Locate the two functions before trying to read individual instructions.", "تصف لغة التجميع عمليات المعالج بأسماء مختصرة. بعد فحص البرنامج الأوّل أدناه اطلب من GCC التوقّف قبل إنشاء الملف الهدف باستخدام `gcc -std=c17 -S link.c -o link.s`. ابحث في النص عن `scale:` و`main:`. يسمّى الاسم المتبوع بنقطتين تسمية تحدّد موضعاً. حدّد الدالتين قبل محاولة قراءة التعليمات المفردة."),
    p("Record the compiler, target and options. The same C expression may use different machine instructions across builds. Later, compare a call with the register and stack models in Core. A C variable need not occupy a fixed stack slot.", "سجّل المترجم والجهاز والخيارات. قد تُترجم عبارة C نفسها إلى تعليمات آلة مختلفة بين عمليّات البناء. قارن الاستدعاء لاحقاً بنموذجي السجلّ والمكدّس في Core. لا يشترط أن يحتلّ متغيّر C موضعاً ثابتاً في المكدّس.")
  ]
});
