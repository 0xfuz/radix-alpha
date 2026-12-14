export const p = (en, ar)=>[
    en,
    ar
  ];
export const foundations = [
  {
    name: p("Data", "البيانات · Data"),
    definition: p("Information we choose to keep, such as a count of three. The number is the data; the word we use to find it is a label.", "معلومات نختار أن نحتفظ بها، مثل عدد مقداره ثلاثة. العدد نفسه هو المعلومة، أمّا الكلمة التي نستخدمها للعثور عليه فهي تسمية.")
  },
  {
    name: p("Memory", "الذاكرة · Memory"),
    definition: p("A place in the computer where information can remain available between steps. Remembering a count allows the next step to use it.", "مكان في الحاسوب تبقى فيه المعلومات متاحة بين خطوة وأخرى. إذا احتفظنا بالعدد استطاعت الخطوة التالية استعماله.")
  },
  {
    name: p("Instruction", "تعليمة · Instruction"),
    definition: p("One precisely specified action. “Remember three” and “show the remembered number” are two different actions.", "فعل واحد محدّد بدقة. «احفظ ثلاثة» و«اعرض العدد المحفوظ» فعلان مختلفان.")
  },
  {
    name: p("Algorithm", "خوارزمية · Algorithm"),
    definition: p("An ordered method for solving a problem. To keep yesterday’s count, first read it, then save it, then change today’s count. Reversing the last two steps changes the answer.", "طريقة مرتّبة لحل مسألة. لحفظ عدد الأمس، اقرأه أولاً، ثم احتفظ به، ثم غيّر عدد اليوم. إذا بدّلت الخطوتين الأخيرتين تغيّرت الإجابة.")
  },
  {
    name: p("Program and source code", "البرنامج والشيفرة المصدرية"),
    definition: p("A program gives the computer instructions. Source code is how a person writes them using a language with agreed spelling and punctuation. A processor is the part that carries out machine instructions. Language tools connect the written steps to those machine instructions; one source line can require many of them.", "يعطي البرنامج الحاسوب تعليمات. الشيفرة المصدرية هي طريقة كتابتها بلغة ذات قواعد متّفق عليها للكلمات والعلامات. المعالج هو الجزء الذي ينفّذ تعليمات الآلة. تصل أدوات اللغة بين الخطوات المكتوبة وتعليمات الآلة، وقد يتطلّب سطر واحد منها تعليمات كثيرة.")
  },
  {
    name: p("Programming logic", "منطق البرنامج"),
    definition: p("Decide what information comes in (input), what action changes or examines it (processing), and what you can observe afterward (output or final state). Solve those smaller questions before choosing a language.", "حدّد المعلومة التي تبدأ بها (المدخل)، والفعل الذي يغيّرها أو يفحصها (المعالجة)، وما تستطيع ملاحظته في النهاية (المخرج أو الحالة النهائية). أجب عن هذه الأسئلة الصغيرة قبل اختيار لغة الكتابة.")
  }
];
export const tutorials = [
  {
    id: "learn-names",
    course: "python",
    file: "readings.py",
    title: p("Give a value a name", "أعطِ القيمة اسماً"),
    question: p("How can yesterday’s count stay three when today’s becomes four?", "كيف يبقى عدد الأمس ثلاثة عندما يصبح عدد اليوم أربعة؟"),
    problem: p("You counted three samples. A colleague wants that original count after another sample arrives. On paper, write «current» and «saved» beside the same number. When the next sample arrives, move only the «current» label. You have just solved the problem before writing any Python.", "عددتَ ثلاث عيّنات. يريد زميلك معرفة العدد الأصلي بعد وصول عيّنة أخرى. اكتب على ورقة «الحالي» و«المحفوظ» بجوار العدد نفسه. عند وصول العيّنة التالية انقل تسمية «الحالي» وحدها. هكذا حللت المسألة قبل كتابة أي شيفرة بايثون."),
    logic: [
      p("Receive a count", "تلقَّ عدداً"),
      p("Keep the first reading", "احفظ القراءة الأولى"),
      p("Compare both readings", "قارن القراءتين")
    ],
    conceptTitle: p("A label that can move", "تسمية تستطيع نقلها"),
    concepts: [
      p("A value is a piece of information. Three is a value. Its type tells Python which operations make sense. The integer 3 can be added to 1. The text “3” contains a written character. Though the two look alike on paper, they answer different questions: how many, or what was written?", "القيمة معلومة، والثلاثة قيمة. يحدّد نوعها العمليات الملائمة لها في بايثون. نستطيع جمع العدد الصحيح 3 مع 1. أمّا النص «3» فيحوي محرفاً مكتوباً. رغم التشابه على الورق تجيب القيمتان عن سؤالين مختلفين: كم عدد الأشياء؟ وماذا كُتب؟"),
      p("A name lets you find a value again. Assignment connects a name to an object, the thing in Python that has a type and value. Two names can refer to the same object. An integer’s value cannot be edited in place. Adding one gives a result that the name can be connected to instead.", "يتيح الاسم العثور على القيمة مجدداً. يربط الإسناد اسماً بكائن، وهو الشيء الذي له نوع وقيمة في بايثون. قد يدل اسمان على الكائن نفسه. لا يمكن تغيير قيمة كائن العدد الصحيح في مكانه. عند إضافة واحد نحصل على ناتج يمكن إعادة ربط الاسم به.")
    ],
    terms: [
      {
        name: p("Name", "الاسم · Name"),
        definition: p("A word that refers to an object. Moving one name leaves other names alone.", "كلمة تدل على كائن. نقل اسم لا يغيّر ارتباط الأسماء الأخرى."),
        lesson: "learn-binding"
      },
      {
        name: p("Type", "النوع · Type"),
        definition: p("The kind of object, such as an integer or text. Its type determines how an operation is interpreted.", "صنف الكائن، مثل عدد صحيح أو نص. يحدّد نوعه كيفية تفسير العملية."),
        lesson: "learn-types"
      }
    ],
    objective: p("Predict both values after one name is reassigned, then explain why they differ.", "توقّع القيمتين بعد إعادة ربط أحد الاسمين، واشرح سبب اختلافهما."),
    inputs: [
      3,
      5,
      8
    ],
    operations: [
      p("Name the count", "سمِّ العدد"),
      p("Keep a reference", "احتفظ بمرجع"),
      p("Add one", "أضف واحداً"),
      p("Display", "اعرض")
    ],
    annotations: [
      p("count is a name we chose. The digits on the right write an integer. Read = as “associate the name on the left with the value on the right”. The spaces help your eyes. A new line starts the next instruction.", "اخترنا الاسم count. تكتب الأرقام على اليمين عدداً صحيحاً. اقرأ = هكذا: «اربط الاسم على اليسار بالقيمة على اليمين». تسهّل المسافات القراءة. يبدأ السطر الجديد التعليمة التالية."),
      p("Read count first. saved is a second name for the object you just found. No addition takes place, and saved does not become a formula that follows count.", "اقرأ count أولاً. يصبح saved اسماً ثانياً للكائن الذي وجدته. لا يحدث جمع، ولا يصبح saved معادلة تتبع count تلقائياً."),
      p("Start to the right of =. Look up the old count. The + sign adds the two integers. Only after the sum is available does Python reconnect count to the result. saved still designates the first integer.", "ابدأ يمين =. ابحث عن قيمة count القديمة. تجمع علامة + العددين الصحيحين. بعد توفر المجموع فقط تعيد بايثون ربط count بالناتج. يبقى saved دالاً على العدد الأول."),
      p("print is a built-in action that displays values. The parentheses enclose its inputs. The comma separates two inputs; print puts a space between their displayed values and ends the line. Naming values alone displayed nothing.", "print إجراء جاهز يعرض قيماً. يحيط القوسان بمدخلاته. تفصل الفاصلة بين مدخلين؛ يضع print فراغاً بين القيم المعروضة وينهي السطر. لم يؤدِّ إسناد الأسماء وحده إلى عرض شيء.")
    ],
    assumption: p("The arrows show Python name bindings. Boxes represent integer values; their positions are illustrative and say nothing about physical addresses or interpreter allocation.", "تمثّل الأسهم ارتباط أسماء بايثون. تمثّل الصناديق قيماً صحيحة؛ ومواضعها توضيحية ولا تدل على عناوين فعلية أو طريقة تخصيص المفسّر للذاكرة."),
    mistake: 'count = "3"\ncount = count + 1',
    symptom: p("Predict the type of each side of +. Could the second line add one number to another?", "توقّع نوع كل طرف من +. هل يستطيع السطر الثاني جمع عددين؟"),
    repair: p('The quotation marks make "3" text. Python raises TypeError at + because this operation mixes text and an integer. Start with the integer 3 when the data is a count. The failing line never reassigns count.', 'تحوّل علامتا الاقتباس "3" إلى نص. تثير بايثون الخطأ TypeError عند + لأن العملية تجمع نصاً وعدداً صحيحاً. ابدأ بالعدد 3 عندما تكون المعلومة عدداً من الأشياء. لا يصل السطر الذي أخفق إلى إعادة إسناد count.'),
    challenge: p("Start with five samples. Keep that value under saved, add two to count and display saved followed by count. First predict the two numbers on paper.", "ابدأ بخمس عيّنات. احفظ القيمة تحت saved، وأضف اثنين إلى count، واعرض saved ثم count. توقّع العددين على الورق أولاً."),
    hints: [
      p("Save the count before it changes.", "احفظ العدد قبل تغييره."),
      p("Change the integer to the right of +. Display the old name first.", "غيّر العدد الصحيح يمين +. اعرض الاسم الذي حفظ القيمة القديمة أولاً.")
    ],
    independent: p("Start with eight observations and add three. Write the steps from a blank page using the same names. Your report should show 8 11. Explain which single line you would move to make the two readings agree.", "ابدأ بثماني مشاهدات وأضف ثلاثاً. اكتب الخطوات من صفحة فارغة بالأسماء نفسها. يجب أن يعرض تقريرك 8 11. فسّر أي سطر واحد تستطيع نقله كي تتساوى القراءتان."),
    application: p("A research log often keeps a count before and after filtering. If both names are recorded only after the change, the log loses the original observation.", "يحفظ سجل البحث عادة عدداً قبل التصفية وآخر بعدها. إذا لم يُسجَّل الاسمان إلا بعد التغيير فقد السجل المشاهدة الأصلية."),
    reference: "https://docs.python.org/3/reference/simple_stmts.html#assignment-statements"
  },
  {
    id: "learn-c-local",
    course: "c",
    file: "readings.c",
    title: p("See a number in memory", "شاهد كيف يُحفظ العدد في الذاكرة"),
    question: p("If two places hold the same number, does changing one change the other?", "إذا حوى موضعان العدد نفسه، فهل يتغيّر الثاني عندما نكتب في الأول؟"),
    problem: p("Place two blank slips on a desk. Write 258 on the first, copy its number onto the second, then replace the first number with 7. The second slip still says 258. We will translate that small experiment into C and inspect the bytes of both values.", "ضع ورقتين فارغتين على الطاولة. اكتب 258 على الأولى، وانسخ العدد على الثانية، ثم بدّل العدد الأول بـ7. ما زالت الورقة الثانية تحمل 258. سنترجم التجربة الصغيرة إلى C ونفحص بايتات القيمتين."),
    logic: [
      p("Choose a whole number", "اختر عدداً صحيحاً"),
      p("Copy to another object", "انسخه إلى كائن آخر"),
      p("Inspect both places", "افحص الموضعين")
    ],
    conceptTitle: p("A type chooses a representation", "النوع يحدّد طريقة التمثيل"),
    concepts: [
      p("A variable in this example is a named object that holds a value. A declaration introduces its name and type. A type describes the values an object can hold and the operations permitted on them. We use unsigned short for small nonnegative whole numbers. Initializing an object gives it its first value.", "المتغيّر في هذا المثال كائن له اسم ويحتفظ بقيمة. يعرّف التصريح الاسم والنوع. يصف النوع القيم التي يتّسع لها الكائن والعمليات المسموحة عليها. نستعمل unsigned short لأعداد صحيحة صغيرة غير سالبة. تعطي التهيئة الكائن قيمته الأولى."),
      p("Memory can be pictured as numbered locations. The number identifying a location is its address. On our example machine a byte holds eight binary digits, each zero or one, so it can represent 256 different patterns. Here an unsigned short occupies two bytes. Split 258 into one group of 256 and two units. The low byte holds 2, the high byte holds 1. Little-endian means that the low byte goes at the lower address.", "تخيّل الذاكرة سلسلة مواضع مرقّمة. الرقم الذي يحدّد موضعاً هو عنوانه. على آلتنا التعليمية يحوي البايت ثمانية أرقام ثنائية، كل منها صفر أو واحد، فيمثّل 256 نمطاً. يشغل unsigned short هنا بايتين. فكّك 258 إلى مجموعة من 256 ووحدتين. يحمل البايت الأدنى القيمة 2 والأعلى القيمة 1. يعني ترتيب Little-endian أن البايت الأدنى يُخزّن في العنوان الأصغر.")
    ],
    terms: [
      {
        name: p("Address", "العنوان · Address"),
        definition: p("A number identifying a byte location. The diagram uses invented addresses so you can follow each write.", "رقم يعيّن موضع بايت. يستعمل الرسم عناوين افتراضية لتتبّع الكتابة."),
        lesson: "learn-c-pointer"
      },
      {
        name: p("Object", "الكائن · Object"),
        definition: p("A region of storage whose contents can represent a value. These two named C objects occupy separate regions in the model.", "منطقة تخزين يمثّل محتواها قيمة. يشغل الكائنان المسمّيان هنا منطقتين منفصلتين في النموذج."),
        lesson: "learn-c-array"
      }
    ],
    objective: p("Locate the two bytes of a value and predict which bytes change after a copy.", "حدّد بايتَي قيمة وتوقّع أي البايتات تتغيّر بعد النسخ."),
    inputs: [
      258,
      513,
      0
    ],
    operations: [
      p("Initialize", "هيّئ"),
      p("Copy the value", "انسخ القيمة"),
      p("Replace the first", "بدّل الأولى")
    ],
    annotations: [
      p("unsigned excludes negative values. short selects an integer type. first is the name you choose. = supplies the first value, written in ordinary decimal digits. The semicolon ends this statement. This source fragment belongs inside a function, a named group of instructions.", "تستبعد unsigned القيم السالبة. تختار short نوعاً صحيحاً. first اسم اخترناه. تعطي = القيمة الأولى المكتوبة بأرقام عشرية عادية. تنهي الفاصلة المنقوطة هذه العبارة. يقع المقتطف داخل دالة، وهي مجموعة تعليمات مسمّاة."),
      p("Read first on the right. Create another unsigned short named saved and initialize it with that value. The two names identify different objects even though their byte patterns now match.", "اقرأ first على اليمين. أنشئ كائناً آخر من نوع unsigned short اسمه saved وهيّئه بتلك القيمة. يعيّن الاسمان كائنين مختلفين رغم تطابق نمطي بايتاتهما الآن."),
      p("There is no type before first here: the object already exists. Write a new value into it. Only its own bytes change. The saved object lives until this block finishes. None of these statements asks the computer to display text.", "لا يسبق first نوع هنا لأن الكائن موجود بالفعل. اكتب فيه القيمة الجديدة. تتغيّر بايتاته وحدها. يبقى saved حيّاً حتى نهاية هذه الكتلة. لا تطلب أيّ عبارة من هذه العبارات عرض نص.")
    ],
    assumption: p("Illustrative layout for little-endian x86-64 System V, with eight-bit bytes and 16-bit unsigned short. Addresses 100–103 are decimal model locations. C does not require adjacent locals or these addresses; optimization can remove the storage entirely.", "تخطيط توضيحي لـ x86-64 وفق System V بترتيب الأقل أهمية أولاً، وبايت من ثمانية بتات وunsigned short من 16 بتاً. الأرقام 100–103 عناوين عشرية في النموذج. لا تشترط C تجاور المتغيرات المحلية أو هذه العناوين، وقد يزيل التحسين التخزين كله."),
    mistake: "unsigned short first = 258\nunsigned short saved = first;",
    symptom: p("Find the boundary between the two declarations. Where would the compiler learn that the first one ended?", "ابحث عن الحد بين التصريحين. كيف يعرف المترجم أن التصريح الأول انتهى؟"),
    repair: p("The first line has no semicolon. The compiler may point at the next declaration, where it discovers the preceding one is unfinished. Check the end of the previous line, insert ; and compile again. This is a translation error, before the program can run.", "تنقص الفاصلة المنقوطة في نهاية السطر الأول. قد يشير المترجم إلى التصريح التالي لأنه يكتشف عنده أن السابق لم يكتمل. افحص نهاية السطر السابق وأضف ; ثم أعد الترجمة. يحدث هذا الخطأ قبل أن يصبح تشغيل البرنامج ممكناً."),
    challenge: p("Initialize first to 513. Make a separate copy named saved, then change first to 9. Predict the low and high bytes of each object before checking the draft.", "هيّئ first بالقيمة 513. أنشئ نسخة منفصلة باسم saved ثم غيّر first إلى 9. توقّع البايت الأدنى والأعلى في كل كائن قبل فحص المسوّدة."),
    hints: [
      p("Which object should survive the final write unchanged?", "أي كائن يجب أن يحتفظ بقيمته بعد الكتابة الأخيرة؟"),
      p("513 is two groups of 256 plus one. At the lower address you should find one.", "العدد 513 يساوي مجموعتين من 256 وواحداً. في العنوان الأصغر يجب أن تجد واحداً.")
    ],
    independent: p("Start with 256, save a copy and change first to 2. Draw four byte positions. Submit the three statements and explain why saved has zero at its lower address even though its value is nonzero.", "ابدأ بـ256 واحفظ نسخة وغيّر first إلى 2. ارسم أربعة مواضع للبايتات. اكتب العبارات الثلاث واشرح لماذا يحوي العنوان الأصغر لـsaved صفراً رغم أن قيمة الكائن غير صفرية."),
    application: p("When you inspect a file, a zero byte inside a number can be perfectly ordinary. To interpret two observed bytes you need their order and the field type.", "حين تفحص ملفاً قد يكون بايت صفري داخل عدد أمراً طبيعياً تماماً. لتفسير بايتين تحتاج معرفة ترتيبهما ونوع الحقل."),
    reference: "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf"
  },
  {
    id: "learn-asm-alias",
    course: "assembly",
    file: "register.s",
    title: p("Write your first MOV", "اكتب أول تعليمة MOV"),
    question: p("Can you replace one byte of a number and leave the next byte untouched?", "هل يمكنك استبدال بايت واحد من عدد وترك البايت المجاور كما هو؟"),
    problem: p("Imagine eight switches in a row. Each switch has two positions, off and on. Treat off as 0 and on as 1. A switch position records one bit of information. A row of eight bits is a byte. We will use two adjacent groups of eight to remember a number and change just part of it.", "تخيّل ثمانية مفاتيح في صف. لكل مفتاح وضعان: إيقاف وتشغيل. نعطي الإيقاف 0 والتشغيل 1. يسجّل وضع مفتاح واحد بتاً من المعلومات. ثمانية بتات تكوّن بايتاً. سنستعمل مجموعتين متجاورتين من ثمانية بتات لحفظ عدد وتغيير جزء منه فقط."),
    logic: [
      p("Choose the bits", "اختر البتات"),
      p("Name the destination", "سمِّ الوجهة"),
      p("Inspect the register", "افحص السجل")
    ],
    conceptTitle: p("One register, several names", "سجل واحد وله أكثر من اسم"),
    concepts: [
      p("In a written binary number the rightmost bit has weight 1. To its left the weights double: 2, 4, 8 and so on. Add the weights whose bits are 1. For example, 00000101 represents 4 + 1 = 5. A processor performs small operations on data. A register is a named place in that processor’s architecture where it can read or write a value.", "في العدد الثنائي المكتوب وزن البت الأيمن 1. إلى يساره تتضاعف الأوزان إلى 2 ثم 4 ثم 8 وهكذا. اجمع أوزان البتات التي تساوي 1. مثلاً يمثّل 00000101 العدد 4 + 1 = 5. يجري المعالج عمليات صغيرة على البيانات. السجل موضع مسمّى في معمارية المعالج يمكنه قراءة قيمة منه أو كتابتها فيه."),
      p("RAX is a 64-bit register. AX names its lowest 16 bits. Within AX, AH names the upper eight and AL the lower eight. These names overlap: writing AL changes the low part of AX because it really is the same storage. A processor instruction specifies an operation and its inputs or destination. MOV copies a bit pattern. An assembler translates this written instruction to machine bytes.", "RAX سجل من 64 بتاً. يدل AX على أدنى 16 بتاً منه. ضمن AX يسمّي AH الثمانية العليا وAL الثمانية الدنيا. تتداخل هذه الأسماء: تغيّر الكتابة في AL الجزء الأدنى من AX لأنه موضع التخزين نفسه. تحدّد تعليمة المعالج عملية ومدخلاتها أو وجهتها. تنسخ MOV نمط بتات. يترجم المجمّع التعليمة المكتوبة إلى بايتات الآلة.")
    ],
    terms: [
      {
        name: p("Bit weight", "وزن البت · Bit weight"),
        definition: p("The contribution a set bit makes to an unsigned number. Bit zero contributes one.", "ما يسهم به البت المضبوط في قيمة عدد بلا إشارة. يسهم البت صفر بواحد."),
        lesson: "learn-asm-bits"
      },
      {
        name: p("Alias", "اسم متداخل · Alias"),
        definition: p("A second architectural name for some of the same register bits. AL and AH together make up AX.", "اسم معماري آخر لبعض بتات السجل نفسه. يشكّل AL وAH معاً السجل AX."),
        lesson: "learn-asm-byte"
      }
    ],
    objective: p("Follow three MOV instructions and explain exactly which bits each destination can change.", "تتبّع ثلاث تعليمات MOV واشرح بدقة البتات التي يمكن أن تتغيّر في كل وجهة."),
    inputs: [
      258,
      513,
      5
    ],
    operations: [
      p("Set AX", "اكتب في AX"),
      p("Write AL", "اكتب في AL"),
      p("Copy into AH", "انسخ إلى AH")
    ],
    annotations: [
      p("mov is the operation. In this Intel notation the destination ax comes first. A comma separates it from the value to copy. Digits without a prefix here denote a decimal number. AX holds two bytes. Read their combined unsigned value by multiplying the high byte by 256 and adding the low byte.", "mov اسم العملية. في صياغة إنتل هذه تأتي الوجهة ax أولاً. تفصل الفاصلة الوجهة عن القيمة المراد نسخها. الأرقام هنا من دون بادئة تكتب عدداً عشرياً. يتّسع AX لبايتين. لقراءة قيمتهما بلا إشارة، اضرب البايت الأعلى في 256 ثم أضف الأدنى."),
      p("al names eight bits, so the destination is narrower this time. Put 7 into those bits. Do not clear AH. The two parts still form one number: the high byte contributes groups of 256 and the low byte now contributes seven units.", "يسمّي al ثمانية بتات، ولذلك تصغر الوجهة هذه المرة. ضع 7 في تلك البتات واترك AH كما هو. يظل الجزآن عدداً واحداً: يسهم البايت الأعلى بمجموعات من 256، ويسهم الأدنى الآن بسبع وحدات."),
      p("There is a register name after the comma. Read AL, then copy its eight bits to AH. AL retains the same bits. No arithmetic is performed; these MOV instructions leave the arithmetic status bits, called flags, unchanged.", "هذه المرة يوجد اسم سجل بعد الفاصلة. اقرأ AL ثم انسخ بتاته الثمانية إلى AH. يحتفظ AL بالبتات نفسها. لا تُجرى عملية حسابية، وتظل بتات الحالة الحسابية المسماة بالرايات كما كانت.")
    ],
    assumption: p("Intel syntax in x86-64 mode. The model starts RAX at zero and uses Core register transitions. The drawing orders register bits by significance. It shows no memory write, memory byte order or measured CPU timing.", "نستعمل صياغة إنتل في نمط x86-64. يبدأ النموذج RAX بصفر ويستعمل انتقالات سجل Core. يرتّب الرسم بتات السجل وفق الأهمية. لا توجد هنا كتابة في الذاكرة أو ترتيب لبايتاتها أو قياسات لزمن المعالج."),
    mistake: "mov ax, 258\nmov al, ah",
    symptom: p("The goal was to copy the low byte into the high byte. Which part of the register would actually receive the write?", "كان الهدف نسخ البايت الأدنى إلى الأعلى. فأي جزء من السجل يستقبل الكتابة فعلياً؟"),
    repair: p("Both operands have the correct width, so assembly can succeed even though the direction is wrong. The destination is on the left. mov al, ah replaces 2 with 1; AX becomes 257. Use mov ah, al to copy in the intended direction.", "للمعاملين العرض الصحيح، لذا قد تنجح الترجمة رغم خطأ الاتجاه. الوجهة على اليسار. تستبدل mov al, ah القيمة 2 بـ1 فيصبح AX مساوياً لـ257. استعمل mov ah, al للنسخ بالاتجاه المقصود."),
    challenge: p("Put 513 into AX. Write 9 into AL, then copy AL into AH. Predict the two bytes after each instruction. Keep the three instructions in Intel operand order.", "ضع 513 في AX. اكتب 9 في AL ثم انسخ AL إلى AH. توقّع البايتين بعد كل تعليمة. حافظ على ترتيب معاملات إنتل في التعليمات الثلاث."),
    hints: [
      p("Write the destination first, then the source.", "اكتب الوجهة أولاً ثم المصدر."),
      p("After the second move AH still holds 2. The last move replaces that high byte with the current low byte.", "بعد النقل الثاني يبقى AH محتفظاً بـ2. يستبدل النقل الأخير ذلك البايت الأعلى بقيمة البايت الأدنى الحالية.")
    ],
    independent: p("Start AX at 256, write 2 to AL, then copy AL to AH. Explain why the final AX equals 514, and which of the three instructions changed the high byte.", "ابدأ AX عند 256، واكتب 2 في AL ثم انسخه إلى AH. فسّر لماذا تساوي قيمة AX النهائية 514، وأي التعليمات الثلاث غيّرت البايت الأعلى."),
    application: p("When reading an instruction listing, track the destination width before interpreting the next value. A write to a narrow register can leave important bits of an earlier observation intact.", "عند قراءة قائمة تعليمات تتبّع عرض الوجهة قبل تفسير القيمة التالية. قد تترك الكتابة في سجل ضيق بتات مهمة من مشاهدة سابقة دون تغيير."),
    reference: "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html"
  }
];
export const tutorialById = new Map(tutorials.map((t)=>[
    t.id,
    t
  ]));
export const fromText = {
  python: p("Python uses an interpreter, a program that reads the language and carries out its meaning. In the common CPython implementation, source is first translated into internal instructions. The processor runs the interpreter as it follows them.", "تستعمل بايثون مفسّراً، وهو برنامج يقرأ اللغة وينفّذ معناها. في التنفيذ الشائع CPython يُترجَم المصدر أولاً إلى تعليمات داخلية. يُشغّل المعالج المفسّر وهو يتبع تلك التعليمات."),
  c: p("A compiler translates C source into instructions for a chosen kind of processor. A linker joins translated parts and resolves names between them. When a program runs, the processor follows its machine instructions. The diagrams here let you reason about the C objects even if a compiler optimizes a physical memory write away.", "يترجم المترجم مصدر C إلى تعليمات لنوع معيّن من المعالجات. يجمع الرابط الأجزاء المترجمة ويصل الأسماء بما تدلّ عليه. عند التشغيل يتبع المعالج تعليمات الآلة. تتيح لك المخططات تتبّع كائنات C حتى لو أزال تحسين المترجم كتابة فعلية من الذاكرة."),
  assembly: p("An assembler turns a written instruction such as a copy into bytes with an agreed meaning for one processor architecture. The processor fetches instruction bytes, determines the operation and carries it out. An architectural diagram describes the visible result without timing the internal circuitry.", "يحوّل المجمّع تعليمة مكتوبة مثل النسخ إلى بايتات ذات معنى متّفق عليه لمعمارية واحدة. يجلب المعالج بايتات التعليمة ويحدّد العملية وينفّذها. يصف المخطط المعماري النتيجة الظاهرة دون قياس توقيت الدوائر الداخلية.")
};
export const primerUnits = [
  {
    title: p("Keep information", "احتفظ بالمعلومة"),
    terms: [
      0,
      1
    ],
    story: p("You see three marks on a slip, then turn the slip over. To change the count later, something has to retain it between the two actions.", "ترى ثلاث علامات على ورقة ثم تقلبها. لكي تغيّر العدد لاحقاً، يجب أن يبقى محفوظاً بين الفعلين.")
  },
  {
    title: p("Order the actions", "رتّب الأفعال"),
    terms: [
      2,
      3
    ],
    story: p("Ask someone to record the old count and then change it. Now reverse those requests. Each individual action still makes sense, but the recorded result can change.", "اطلب من شخص تدوين العدد القديم ثم تغييره. الآن اعكس ترتيب الطلبين. لا يزال كل فعل مفهوماً وحده، لكن النتيجة المدوّنة قد تتغيّر.")
  },
  {
    title: p("Tell the machine", "خاطب الحاسوب"),
    terms: [
      4,
      5
    ],
    story: p("You have settled the steps on paper. A computer needs those steps expressed precisely enough to carry them out. That is the point at which writing code becomes useful.", "لقد حدّدت الخطوات على الورق. يحتاج الحاسوب إلى صياغة دقيقة لهذه الخطوات لكي ينفّذها. هنا تصبح كتابة الشيفرة مفيدة.")
  }
];
export const diagnoses = {
  python: {
    options: [
      p("The name is too short", "الاسم قصير أكثر من اللازم"),
      p("The two values have different types", "للقيمتين نوعان مختلفان"),
      p("The space after + is missing", "الفراغ بعد + مفقود")
    ],
    correct: 1,
    clue: p("Look at the quotation marks on the first line. What kind of value do they create?", "انظر إلى علامتي الاقتباس في السطر الأول. أيّ نوع من القيم تنشئان؟")
  },
  c: {
    options: [
      p("258 is too large", "العدد 258 كبير جداً"),
      p("Both names use the same type", "للاسمين النوع نفسه"),
      p("The first declaration is unfinished", "التصريح الأول غير مكتمل")
    ],
    correct: 2,
    clue: p("Compare the final character of each line with the worked declaration.", "قارن آخر محرف في كل سطر بنهاية التصريح في المثال المشروح.")
  },
  assembly: {
    options: [
      p("The destination and source are reversed", "الوجهة والمصدر معكوسان"),
      p("The number needs quotation marks", "يحتاج العدد إلى علامات اقتباس"),
      p("MOV adds the two bytes", "تجمع MOV البايتين")
    ],
    correct: 0,
    clue: p("Underline the operand before the comma. That is where the copy goes.", "ضع خطاً تحت المعامل قبل الفاصلة. إلى هناك تذهب النسخة.")
  }
};
