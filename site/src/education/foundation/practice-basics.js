export const basics = {
  programming: {
    name: [
      "From a question to an answer",
      "من السؤال إلى الجواب"
    ],
    body: [
      [
        "print(4 + 4 + 4)",
        "Three trays hold four samples each. Python evaluates the sum inside the parentheses before displaying it.",
        "في كل صينية من ثلاث صوانٍ أربع عيّنات. يحسب بايثون المجموع داخل القوسين قبل عرضه."
      ],
      [
        "print(3 * 4)",
        "The star means multiplication. The second calculation checks the first.",
        "تعني النجمة الضرب. يتحقّق الحساب الثاني من الأول."
      ]
    ],
    output: "12\n12",
    task: [
      "Count five trays of two samples in two different ways.",
      "احسب عيّنات خمس صوانٍ تحوي كل منها عيّنتين بطريقتين مختلفتين."
    ]
  },
  execution: {
    name: [
      "Observe statement order",
      "ملاحظة ترتيب التعليمات"
    ],
    body: [
      [
        'print("open")',
        "The first call writes one line.",
        "يكتب الاستدعاء الأول سطراً واحداً."
      ],
      [
        'print("records", 2 + 1)',
        "The addition finishes before print receives its arguments.",
        "يكتمل الجمع قبل أن تستقبل print وسائطها."
      ],
      [
        'print("close")',
        "This line runs after both earlier calls finish.",
        "يُنفّذ هذا السطر بعد اكتمال الاستدعاءين السابقين."
      ]
    ],
    output: "open\nrecords 3\nclose",
    task: [
      "Move the second call below the third. Compare output order with the order of lines in your file.",
      "انقل الاستدعاء الثاني إلى ما بعد الثالث وقارن ترتيب الناتج بترتيب أسطر الملف."
    ]
  },
  python: {
    name: [
      "Check the Python generation",
      "معرفة الإصدار الرئيسي لبايثون"
    ],
    body: [
      [
        "import sys",
        "Load the interpreter information module supplied with Python.",
        "حمّل وحدة معلومات المفسّر المرفقة ببايثون."
      ],
      [
        "print(sys.version_info.major)",
        "Dots select attributes. This reports only the major version, so Python 3 installations agree.",
        "تختار النقاط السمات. يعرض السطر الإصدار الرئيسي وحده فتتّفق تثبيتات بايثون 3."
      ]
    ],
    output: "3",
    task: [
      "Print the minor version separately. Record your local result because it varies between installations.",
      "اطبع الإصدار الفرعي منفرداً وسجّل نتيجتك المحلية لأنها تختلف بين التثبيتات."
    ]
  },
  indentation: {
    name: [
      "Keep a summary outside the loop",
      "إبقاء الملخّص خارج الحلقة"
    ],
    body: [
      [
        'for name in ["A", "B"]:',
        "The colon introduces work to repeat for each name.",
        "تبدأ النقطتان العمل المتكرّر لكل اسم."
      ],
      [
        "    print(name)",
        "Four leading spaces place this call inside the loop.",
        "تضع أربعة فراغات بادئة هذا الاستدعاء داخل الحلقة."
      ],
      [
        'print("two labels")',
        "Returning to the previous indentation level ends the loop body.",
        "تنهي العودة إلى مستوى الإزاحة السابق جسم الحلقة."
      ]
    ],
    output: "A\nB\ntwo labels",
    task: [
      "Add one repeated message and one final message. Predict the line count.",
      "أضف رسالة تتكرّر وأخرى ختامية وتوقّع عدد الأسطر."
    ]
  },
  comments: {
    name: [
      "Keep the unit beside a constant",
      "توضيح وحدة الثابت"
    ],
    body: [
      [
        "width = 6  # bytes per row",
        "Outside a string, the hash starts a comment to the end of the line. State the unit here.",
        "تبدأ علامة المربّع خارج النص تعليقاً حتى نهاية السطر. وضّح الوحدة هنا."
      ],
      [
        'print("#1", width)',
        "Inside the quoted text the same symbol is a printable character.",
        "داخل النص المقتبس تصبح العلامة نفسها محرفاً قابلاً للطباعة."
      ]
    ],
    output: "#1 6",
    task: [
      "Add an explanation of why the header is excluded from the row width.",
      "أضف شرحاً لسبب استبعاد الترويسة من عرض الصف."
    ]
  },
  types: {
    name: [
      "Text repetition and multiplication",
      "تكرار النص والضرب"
    ],
    body: [
      [
        'label = "4"',
        "Quotes make a string even if it contains a digit.",
        "تجعل علامتا الاقتباس القيمة نصّاً وإن احتوت رقماً."
      ],
      [
        "print(label * 3)",
        "A string multiplied by a positive integer repeats its contents.",
        "يتكرّر محتوى النص عند ضربه بعدد صحيح موجب."
      ],
      [
        "print(int(label) * 3)",
        "Convert first to select numerical multiplication.",
        "حوّل القيمة أولاً لاختيار الضرب العددي."
      ]
    ],
    output: "444\n12",
    task: [
      "Repeat with 04. Which operation keeps the leading zero?",
      "كرّر التجربة مع ‎04. أيّ عملية تحفظ الصفر البادئ؟"
    ]
  },
  numbers: {
    name: [
      "Accumulate tenths exactly",
      "جمع الأعشار بدقّة"
    ],
    body: [
      [
        "from decimal import Decimal",
        "Use decimal arithmetic for a decimal contract.",
        "استخدم الحساب العشري لشروط مكتوبة بالعشري."
      ],
      [
        "print(0.1 + 0.2 == 0.3)",
        "These binary floating-point approximations do not add to exactly the third value.",
        "لا يعطي جمع هذين التقريبين بالفاصلة العائمة الثنائية القيمة الثالثة بالضبط."
      ],
      [
        'print(Decimal("0.1") + Decimal("0.2"))',
        "Construct from strings so the original decimal digits reach Decimal directly.",
        "أنشئ القيم من نصوص لتصل الخانات العشرية الأصلية مباشرة إلى Decimal."
      ]
    ],
    output: "False\n0.3",
    task: [
      "Compare three tenths using integer units of one tenth. Explain the scaling factor.",
      "قارن ثلاثة أعشار باستخدام وحدات صحيحة مقدارها العُشر واشرح معامل التحجيم."
    ]
  },
  booleans: {
    name: [
      "A missing result or a zero?",
      "نتيجة مفقودة أم صفر؟"
    ],
    body: [
      [
        "for value in (None, 0, 5):",
        "Use one missing result and two real values.",
        "استخدم نتيجة مفقودة وقيمتين فعليتين."
      ],
      [
        "    print(bool(value), value is None)",
        "Truth testing treats both None and zero as false. Identity checks specifically for the missing marker.",
        "يعدّ اختبار الصدق كلاً من None والصفر خطأً. يحدّد اختبار الهوية علامة الفقد تحديداً."
      ]
    ],
    output: "False True\nFalse False\nTrue False",
    task: [
      "Include an empty string. Which check should control a missing sensor value?",
      "أضف نصّاً فارغاً. أي فحص يناسب غياب قيمة مستشعر؟"
    ],
    related: "#inside/tide"
  },
  operators: {
    name: [
      "Offset arithmetic",
      "حساب الإزاحة"
    ],
    body: [
      [
        "base, row, size = 12, 2, 6",
        "The header occupies twelve bytes. Each record occupies six.",
        "تشغل الترويسة اثني عشر بايتاً وكل سجل ستة."
      ],
      [
        "print(base + row * size)",
        "Multiplication binds first. Scale the row number only, then add the base.",
        "للضرب أولوية. اضرب رقم الصف وحده ثم أضف الأساس."
      ],
      [
        "print((base + row) * size)",
        "Parentheses force an earlier addition and wrongly scale the header as well.",
        "تفرض الأقواس جمعاً مبكّراً يضرب حجم الترويسة أيضاً خطأً."
      ]
    ],
    output: "24\n84",
    task: [
      "Check row zero against the header length and select the correct expression.",
      "قارن موضع الصف صفر بطول الترويسة واختر التعبير الصحيح."
    ],
    related: "#inside/format"
  },
  match: {
    name: [
      "Match a pair of fields",
      "مطابقة زوج من الحقول"
    ],
    body: [
      [
        'record = ("RX", 0)',
        "Use Python 3.10 or later for structural matching.",
        "استخدم بايثون 3.10 أو أحدث للمطابقة البنيوية."
      ],
      [
        "match record:",
        "Compare one subject with cases in order.",
        "قارن قيمة واحدة بالحالات بالترتيب."
      ],
      [
        '    case ("RX", 0):',
        "Match both the tag and the literal zero.",
        "طابق الوسم والصفر الحرفي معاً."
      ],
      [
        '        print("empty")',
        "A successful case ends the match.",
        "تنتهي المطابقة عند نجاح الحالة."
      ],
      [
        "    case _:",
        "The wildcard handles every remaining input.",
        "يلتقط النمط العام كل مدخل متبقٍّ."
      ],
      [
        '        print("inspect")',
        "Route unrecognized pairs to review.",
        "وجّه الأزواج غير المعروفة إلى المراجعة."
      ]
    ],
    output: "empty",
    task: [
      "Insert a case for positive RX counts using a guard before the wildcard.",
      "أدرج قبل النمط العام حالة لعدّادات RX الموجبة باستخدام شرط حارس."
    ]
  },
  iteration: {
    name: [
      "Distinguish skipped and final rows",
      "تمييز الصف المتجاوز من الختامي"
    ],
    body: [
      [
        "for code in [0, 3, -1, 7]:",
        "Preserve the order of the input codes.",
        "حافظ على ترتيب الرموز الواردة."
      ],
      [
        "    if code == 0:",
        "Identify a row to skip.",
        "حدّد صفّاً لتجاوزه."
      ],
      [
        "        continue",
        "Return to the loop header for the next row.",
        "عُد إلى رأس الحلقة للصف التالي."
      ],
      [
        "    if code < 0:",
        "A negative value terminates this batch.",
        "تنهي القيمة السالبة هذه الدفعة."
      ],
      [
        "        break",
        "Leave the loop before the following print.",
        "اخرج من الحلقة قبل الطباعة التالية."
      ],
      [
        "    print(code)",
        "Only a positive code before the stop appears.",
        "لا يظهر إلا رمز موجب قبل التوقّف."
      ]
    ],
    output: "3",
    task: [
      "Add a loop else that reports a missing stop. Test with and without minus one.",
      "أضف فرع else للحلقة يعلن غياب التوقّف واختبر مع سالب واحد ودونه."
    ]
  },
  tuples: {
    name: [
      "Separate a header from its payload",
      "فصل الترويسة عن الحمولة"
    ],
    body: [
      [
        "row = (2, 8, 9)",
        "A tuple fixes the ordered collection of fields.",
        "تُخزّن البنية المرتّبة (tuple) الحقول بترتيب ثابت."
      ],
      [
        "count, *payload = row",
        "A starred target gathers the remaining elements into a list.",
        "يجمع الهدف المسبوق بنجمة بقية العناصر في قائمة."
      ],
      [
        "print(payload, count == len(payload))",
        "Check the number of collected values against the declaration.",
        "قارن عدد القيم المجمّعة بالعدد المعلن."
      ]
    ],
    output: "[8, 9] True",
    task: [
      "Repeat with the one-item tuple (0,). Explain why its comma matters.",
      "كرّر مع صفّ أحادي العنصر ‎(0,) واشرح أهمية الفاصلة."
    ]
  },
  nested: {
    name: [
      "Build independent rows",
      "إنشاء صفوف مستقلّة"
    ],
    body: [
      [
        "grid = [[0] * 2 for _ in range(2)]",
        "The comprehension builds a fresh row for each pass.",
        "تنشئ صيغة الاستيعاب صفّاً جديداً في كل دورة."
      ],
      [
        "grid[0][1] = 7",
        "The first index selects a row. The second selects its column.",
        "يختار الفهرس الأول الصف والثاني العمود."
      ],
      [
        "print(grid)",
        "Only the top right cell changed.",
        "تغيّرت الخلية العليا اليمنى وحدها."
      ]
    ],
    output: "[[0, 7], [0, 0]]",
    task: [
      "Compare row identity with a version using list repetition for the outer list.",
      "قارن هوية الصفوف بنسخة تكرّر القائمة الخارجية بالضرب."
    ]
  },
  scope: {
    name: [
      "Keep a counter in a closure",
      "حفظ عدّاد في دالة مغلقة"
    ],
    body: [
      [
        "def counter():",
        "Each call creates its own enclosing scope.",
        "ينشئ كل استدعاء نطاقاً حاوياً مستقلاً."
      ],
      [
        "    n = 0",
        "Initialize the captured variable.",
        "هيّئ المتغيّر الذي ستحتفظ به الدالة الداخلية."
      ],
      [
        "    def step():",
        "Define a nested function.",
        "عرّف دالة داخلية."
      ],
      [
        "        nonlocal n",
        "Choose the enclosing binding for updates.",
        "اختر ارتباط الاسم في النطاق الحاوي للتحديث."
      ],
      [
        "        n += 1",
        "Update that binding once per call.",
        "حدّث الارتباط مرّة لكل استدعاء."
      ],
      [
        "        return n",
        "Return the new count.",
        "أعد العدد الجديد."
      ],
      [
        "    return step",
        "Return the function itself without calling it.",
        "أعد الدالة نفسها دون استدعائها."
      ],
      [
        "tick = counter()",
        "Keep the returned function and its state.",
        "احتفظ بالدالة المعادة وحالتها."
      ],
      [
        "print(tick(), tick())",
        "Calls are evaluated left to right.",
        "تُقيّم الاستدعاءات من اليسار إلى اليمين."
      ]
    ],
    output: "1 2",
    task: [
      "Create a second counter and interleave calls to demonstrate independence.",
      "أنشئ عدّاداً ثانياً وناوب بين الاستدعاءات لإظهار استقلالهما."
    ]
  },
  lambda: {
    name: [
      "Sort by the recorded offset",
      "الفرز بإزاحة السجل"
    ],
    body: [
      [
        'rows = [("A", 9), ("B", 2), ("C", 2)]',
        "Two rows share the same offset.",
        "يشترك صفّان في الإزاحة نفسها."
      ],
      [
        "ordered = sorted(rows, key=lambda row: row[1])",
        "The single expression selects the numeric field as the comparison key.",
        "يختار التعبير الوحيد الحقل العددي مفتاحاً للمقارنة."
      ],
      [
        "print(ordered)",
        "Stable sorting preserves the order of equal keys.",
        "يحفظ الفرز المستقر ترتيب المفاتيح المتساوية."
      ]
    ],
    output: "[('B', 2), ('C', 2), ('A', 9)]",
    task: [
      "Sort descending by offset and predict the order of the tied rows.",
      "افرز تنازلياً حسب الإزاحة وتوقّع ترتيب الصفّين المتعادلين."
    ]
  },
  methods: {
    name: [
      "Call a bound method",
      "استدعاء طريقة مرتبطة بكائن"
    ],
    body: [
      [
        "class Meter:",
        "Introduce a type for one reading.",
        "عرّف نوعاً لقراءة واحدة."
      ],
      [
        "    def __init__(self, n):",
        "Initialization receives the new instance and its input.",
        "تستقبل التهيئة الكائن الجديد ومدخله."
      ],
      [
        "        self.n = n",
        "Retain the reading on that object.",
        "احتفظ بالقراءة في الكائن."
      ],
      [
        "    def high(self):",
        "Define a query on one instance.",
        "عرّف استعلاماً عن كائن واحد."
      ],
      [
        "        return self.n > 200",
        "Use the original reading at full width.",
        "استخدم القراءة الأصلية بعرضها الكامل."
      ],
      [
        "print(Meter(300).high())",
        "The instance supplies self automatically.",
        "يمرّر الكائن نفسه تلقائياً إلى self."
      ]
    ],
    output: "True",
    task: [
      "Pass the threshold as an argument to high. Compare equality and a value one larger.",
      "مرّر العتبة وسيطاً إلى high وقارن التساوي بقيمة تزيد واحداً."
    ],
    related: "#inside/daybreak"
  },
  inheritance: {
    name: [
      "Extend a label formatter",
      "توسيع منسّق الوسوم"
    ],
    body: [
      [
        "class Label:",
        "The parent defines the common format.",
        "يعرّف الصنف الأب التنسيق المشترك."
      ],
      [
        "    def text(self):",
        "Provide a method subclasses can reuse.",
        "وفّر طريقة قابلة لإعادة الاستخدام في الأصناف المشتقّة."
      ],
      [
        '        return "sample"',
        "Return a string to the caller.",
        "أعد نصّاً للمستدعي."
      ],
      [
        "class Verified(Label):",
        "Inherit from Label using parentheses.",
        "ورّث من Label باستخدام القوسين."
      ],
      [
        "    def text(self):",
        "Override the inherited method.",
        "أعد تعريف الطريقة الموروثة."
      ],
      [
        '        return super().text() + " OK"',
        "Reuse the parent behavior before appending the status.",
        "استخدم سلوك الأب ثم أضف الحالة."
      ],
      [
        "print(Verified().text())",
        "The subclass chooses the extended format.",
        "يختار الصنف المشتقّ التنسيق الموسّع."
      ]
    ],
    output: "sample OK",
    task: [
      "Add a sibling class for pending reviews. Keep the common prefix in Label.",
      "أضف صنفاً شقيقاً للمراجعات المعلّقة واحتفظ بالبادئة المشتركة في Label."
    ]
  },
  polymorphism: {
    name: [
      "Use a common length operation",
      "استخدام عملية طول مشتركة"
    ],
    body: [
      [
        "def extent(item):",
        "Accept an object supporting the length protocol.",
        "اقبل كائناً يدعم عملية الطول."
      ],
      [
        "    return len(item)",
        "Each type determines what counts as one item.",
        "يحدّد كل نوع ما يُعدّ عنصراً واحداً."
      ],
      [
        'print(extent("م"), extent("م".encode()))',
        "One Unicode code point occupies two bytes in UTF-8.",
        "تشغل نقطة ترميز واحدة بايتين في UTF-8."
      ]
    ],
    output: "1 2",
    task: [
      "Pass a list of two strings. Describe exactly what len counts there.",
      "مرّر قائمة بسلسلتين واشرح بدقّة ما تعدّه len فيها."
    ]
  },
  encapsulation: {
    name: [
      "Expose a read-only property",
      "إتاحة خاصّية للقراءة فقط"
    ],
    body: [
      [
        "class Batch:",
        "Group the data and the operation that reads it.",
        "اجمع البيانات والعملية التي تقرؤها."
      ],
      [
        "    def __init__(self, rows):",
        "Take the original collection from the caller.",
        "استقبل المجموعة الأصلية من المستدعي."
      ],
      [
        "        self._rows = tuple(rows)",
        "Snapshot the sequence. The underscore signals internal use by convention.",
        "خذ نسخة من التسلسل. تشير الشرطة السفلية عرفاً إلى الاستخدام الداخلي."
      ],
      [
        "    @property",
        "Expose a method as an attribute without providing a setter.",
        "أتِح الطريقة كسمة دون دالة تعيين."
      ],
      [
        "    def count(self):",
        "Compute a current size on demand.",
        "احسب الحجم عند الطلب."
      ],
      [
        "        return len(self._rows)",
        "Avoid a separate counter that might drift.",
        "تجنّب عدّاداً منفصلاً قد يفقد التزامن."
      ],
      [
        "print(Batch([3, 4]).count)",
        "Read the property without parentheses.",
        "اقرأ الخاصّية دون قوسين."
      ]
    ],
    output: "2",
    task: [
      "Append to the caller’s list after construction. Explain why the count stays fixed.",
      "أضف إلى قائمة المستدعي بعد الإنشاء واشرح ثبات العدد."
    ]
  },
  modules: {
    name: [
      "Find a common block size",
      "إيجاد حجم كتلة مشترك"
    ],
    body: [
      [
        "import math",
        "Bind the standard mathematics module to its name.",
        "اربط وحدة الرياضيات القياسية باسمها."
      ],
      [
        "print(math.gcd(18, 24))",
        "The greatest common divisor divides both lengths without a remainder.",
        "يقسم القاسم المشترك الأكبر الطولين دون باقٍ."
      ]
    ],
    output: "6",
    task: [
      "Compute the number of blocks for each length. Test two coprime lengths.",
      "احسب عدد الكتل لكل طول واختبر طولين أوليين فيما بينهما."
    ]
  },
  imports: {
    name: [
      "Name an imported operation",
      "تسمية عملية مستوردة"
    ],
    body: [
      [
        "from collections import Counter as Tally",
        "Import just Counter under a local alias.",
        "استورد Counter وحده باسم محلي آخر."
      ],
      [
        'events = Tally(["ok", "skip", "ok"])',
        "Count identical strings as keys.",
        "عُدّ السلاسل المتطابقة كمفاتيح."
      ],
      [
        'print(events["ok"], events["fail"])',
        "Counter returns zero for a missing key.",
        "يعيد العدّاد صفراً للمفتاح الغائب."
      ]
    ],
    output: "2 0",
    task: [
      "Use a module import instead and qualify the class name explicitly.",
      "استورد الوحدة كاملة واكتب اسم الصنف مسبوقاً باسمها."
    ]
  },
  files: {
    name: [
      "Read back a scratch file",
      "إعادة قراءة ملف مؤقّت"
    ],
    body: [
      [
        "from tempfile import TemporaryFile",
        "Use a temporary file so no existing document is overwritten.",
        "استخدم ملفاً مؤقّتاً لتجنّب استبدال أي مستند قائم."
      ],
      [
        'with TemporaryFile(mode="w+b") as f:',
        "Open for binary writing and reading with automatic cleanup.",
        "افتح للكتابة والقراءة الثنائية مع تنظيف تلقائي."
      ],
      [
        '    f.write(b"RDX")',
        "Writing advances the cursor to the end.",
        "تقدّم الكتابة المؤشّر إلى النهاية."
      ],
      [
        "    f.seek(0)",
        "Return to byte offset zero before reading.",
        "عُد إلى الإزاحة صفر قبل القراءة."
      ],
      [
        "    print(f.read(2), f.tell())",
        "Report the first two bytes and the new cursor position.",
        "أعلن أول بايتين وموضع المؤشّر الجديد."
      ]
    ],
    output: "b'RD' 2",
    task: [
      "Read the remainder, then read again. Compare the two byte strings in local CPython.",
      "اقرأ الباقي ثم اقرأ مجدّداً وقارن السلسلتين في CPython محلياً."
    ]
  },
  buffer: {
    name: [
      "Edit a private copy",
      "تعديل نسخة مستقلّة"
    ],
    body: [
      [
        'original = bytes.fromhex("12 34 56")',
        "Keep the input immutable.",
        "أبقِ المدخل غير قابل للتغيير."
      ],
      [
        "copy = bytearray(original)",
        "Create independent mutable storage.",
        "أنشئ مساحة مستقلة قابلة للتعديل."
      ],
      [
        "copy[1] ^= 1",
        "Toggle just the low bit of the middle byte.",
        "اقلب البت الأدنى للبايت الأوسط وحده."
      ],
      [
        "print(original.hex(), copy.hex())",
        "Only one hex digit differs here.",
        "تختلف هنا خانة ست عشرية واحدة فقط."
      ]
    ],
    output: "123456 123556",
    task: [
      "Toggle the same bit twice. Check that the original bytes are recovered.",
      "اقلب البت نفسه مرّتين وتحقّق من استعادة البايتات الأصلية."
    ],
    related: "#core/mutations"
  },
  debugging: {
    name: [
      "Locate the first disagreement",
      "تحديد أوّل اختلاف"
    ],
    body: [
      [
        "wanted, got = [2, 4, 6], [2, 5, 7]",
        "The lists have equal length for this test.",
        "القائمتان متساويتان في الطول لهذا الاختبار."
      ],
      [
        "for i, pair in enumerate(zip(wanted, got)):",
        "Pair corresponding values and attach a zero-based index.",
        "اجمع القيم المتقابلة في أزواج وأرفق فهرساً يبدأ من صفر."
      ],
      [
        "    if pair[0] != pair[1]:",
        "Compare one observation with its expected value.",
        "قارن ملاحظة واحدة بقيمتها المتوقّعة."
      ],
      [
        "        print(i, pair)",
        "Display both values to make the mismatch interpretable.",
        "اعرض القيمتين لتفسير الاختلاف."
      ],
      [
        "        break",
        "Preserve the first divergence by stopping immediately.",
        "احتفظ بأوّل تباعد عبر التوقّف الفوري."
      ]
    ],
    output: "1 (4, 5)",
    task: [
      "Guard unequal lengths before zip so an unmatched suffix is reported.",
      "افحص اختلاف الطول قبل zip كي لا تضيع اللاحقة غير المطابقة."
    ]
  },
  projects: {
    name: [
      "Summarize a daily log",
      "تلخيص سجلّ يومي"
    ],
    body: [
      [
        'log = [("A", 4), ("B", 5), ("A", 3)]',
        "Each pair links a channel to one reading.",
        "يربط كل زوج قناة بقراءة واحدة."
      ],
      [
        "totals = {}",
        "Create an empty map of running sums.",
        "أنشئ خريطة مجاميع فارغة."
      ],
      [
        "for key, value in log:",
        "Unpack the rows in arrival order.",
        "فكّ الصفوف بترتيب الوصول."
      ],
      [
        "    totals[key] = totals.get(key, 0) + value",
        "Start unseen channels at zero, then add once per row.",
        "ابدأ القنوات الجديدة من صفر ثم أضف مرّة لكل صف."
      ],
      [
        "print(sorted(totals.items()))",
        "Sort pairs for a deterministic report.",
        "رتّب الأزواج للحصول على تقرير ثابت الترتيب."
      ]
    ],
    output: "[('A', 7), ('B', 5)]",
    task: [
      "Report count and sum per channel. Compare empty input with one real zero reading.",
      "أعلن العدد والمجموع لكل قناة وقارن مدخلاً فارغاً بقراءة صفرية حقيقية."
    ]
  },
  records: {
    name: [
      "Walk pairs without a trailing fragment",
      "قراءة أزواج كاملة"
    ],
    body: [
      [
        "from struct import iter_unpack",
        "Import the fixed-record iterator.",
        "استورد أداة المرور على سجلات ثابتة الطول."
      ],
      [
        'raw = bytes.fromhex("01 02 03 04")',
        "Two independent unsigned byte pairs form the input.",
        "يتكوّن المدخل من زوجين مستقلين لبايتات بلا إشارة."
      ],
      [
        'for channel, n in iter_unpack("<BB", raw):',
        "Each iteration consumes exactly two bytes. The length must be divisible by two.",
        "تستهلك كل دورة بايتين بالضبط. يجب أن يقبل الطول القسمة على اثنين."
      ],
      [
        "    print(channel, n)",
        "Keep each record on its own line.",
        "اعرض كل سجل في سطر منفصل."
      ]
    ],
    output: "1 2\n3 4",
    task: [
      "Check for a trailing single byte before iteration. Reject the incomplete batch explicitly.",
      "افحص وجود بايت منفرد في النهاية قبل المرور وارفض الدفعة الناقصة صراحةً."
    ]
  },
  batch: {
    name: [
      "Isolate invalid rows",
      "عزل الصفوف غير الصالحة"
    ],
    body: [
      [
        "good, rejected = [], []",
        "Maintain separate result lists.",
        "احتفظ بقائمتين منفصلتين للنتائج."
      ],
      [
        'for i, row in enumerate([b"AB", b"", b"CD"]):',
        "Keep each original row number through validation.",
        "احتفظ برقم الصف الأصلي طيلة التحقّق."
      ],
      [
        "    if len(row) == 2:",
        "Only complete pairs can proceed.",
        "لا تتقدّم إلا الأزواج المكتملة."
      ],
      [
        "        good.append(row)",
        "Preserve accepted bytes unchanged.",
        "احفظ البايتات المقبولة دون تعديل."
      ],
      [
        "    else:",
        "Handle each rejected row separately.",
        "عالج كل صف مرفوض منفرداً."
      ],
      [
        "        rejected.append(i)",
        "Store the original position for review.",
        "خزّن الموضع الأصلي للمراجعة."
      ],
      [
        "print(len(good), rejected)",
        "Report the count and the positions that need attention.",
        "أعلن العدد والمواضع التي تتطلّب المراجعة."
      ]
    ],
    output: "2 [1]",
    task: [
      "Add a three-byte row. Include the observed length with each rejection.",
      "أضف صفّاً من ثلاثة بايتات وأرفق الطول المرصود بكل رفض."
    ]
  },
  "compare-captures": {
    name: [
      "Compare captures of unequal length",
      "مقارنة لقطتين مختلفتي الطول"
    ],
    body: [
      [
        "from itertools import zip_longest",
        "Keep unmatched trailing positions in the comparison.",
        "احتفظ بالمواضع الطرفية غير المتقابلة عند المقارنة."
      ],
      [
        'for i, pair in enumerate(zip_longest(b"ABC", b"AX")):',
        "Missing positions use None. Every real byte is an integer.",
        "تأخذ المواضع المفقودة None وكل بايت حقيقي عدد صحيح."
      ],
      [
        "    if pair[0] != pair[1]:",
        "Compare corresponding positions, including missing bytes.",
        "قارن المواضع المتقابلة بما فيها البايتات الغائبة."
      ],
      [
        "        print(i, *pair)",
        "Expand both values after their file offset.",
        "اعرض القيمتين بعد إزاحة الملف."
      ]
    ],
    output: "1 66 88\n2 67 None",
    task: [
      "Group adjacent differences into ranges. Test equal inputs and an appended zero byte.",
      "جمّع الاختلافات المتجاورة في نطاقات واختبر مدخلين متطابقين وصفراً مضافاً في النهاية."
    ]
  }
};
