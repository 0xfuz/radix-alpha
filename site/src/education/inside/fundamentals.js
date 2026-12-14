import { refs } from "./model.js";
const tutorial = [
  "Python tutorial · First steps",
  "https://docs.python.org/3/tutorial/introduction.html"
];
const flow = [
  "Python tutorial · Control flow",
  "https://docs.python.org/3/tutorial/controlflow.html"
];
export const programmingSteps = [
  {
    id: "py-values",
    track: "Python",
    title: [
      "Give a value a name",
      "تسمية قيمة"
    ],
    objective: [
      "Trace a short program from its first assignment to its printed output.",
      "تتبّع برنامجاً قصيراً من أول إسناد حتى القيمة المطبوعة."
    ],
    theory: [
      "A program is a sequence of instructions. Python evaluates the right side of an assignment, then binds the name on the left to that value. A name can be used by a later line. Here every number is a count of bytes. Keeping the unit in mind makes the position of the next record meaningful.",
      "البرنامج سلسلة تعليمات. تقيّم بايثون الطرف الأيمن من الإسناد ثم تربط الاسم على اليسار بالقيمة الناتجة. يمكن لسطر لاحق استعمال الاسم. كل عدد هنا مقاس بالبايت، ومعرفة الوحدة تتيح تحديد موضع السجل التالي."
    ],
    code: "header = 12\nstride = 6\nposition = header + stride\nprint(position)",
    trace: [
      "Read from top to bottom. The header occupies positions 0 through 11. The first six-byte record starts at 12. The sum printed by the last line is 18, the start of the second record. print displays a value without changing it.",
      "اقرأ من الأعلى إلى الأسفل. تشغل الترويسة المواضع من 0 إلى 11 ويبدأ السجل الأول ذو الستة بايتات عند 12. يطبع السطر الأخير المجموع 18 وهو بداية السجل الثاني. تعرض print القيمة دون تغييرها."
    ],
    task: [
      "Change the first line to header = 10 in your copy. What number will print?",
      "غيّر السطر الأول في نسختك إلى header = 10. أي عدد سيُطبع؟"
    ],
    hint: [
      "Keep stride at six and evaluate the expression again.",
      "أبقِ طول السجل ستة وأعد تقييم التعبير."
    ],
    reason: [
      "Ten header bytes plus six record bytes places the second record at offset 16.",
      "بعد عشرة بايتات للترويسة وستة للسجل يبدأ السجل الثاني عند الإزاحة 16."
    ],
    answer: 16,
    reference: tutorial
  },
  {
    id: "py-bytes",
    track: "Python",
    title: [
      "Find a byte by position",
      "إيجاد بايت من موضعه"
    ],
    objective: [
      "Use an index and a length to distinguish a byte value from its position.",
      "استعمل الفهرس والطول للتمييز بين قيمة البايت وموضعه."
    ],
    theory: [
      "A bytes object is an ordered sequence. Each item is an integer from 0 to 255. Positions start at zero. len gives the item count, so a sequence of length three has positions 0, 1 and 2. A hexadecimal literal starting with 0x is another spelling of an integer. Each hex digit represents four bits.",
      "كائن bytes تسلسل مرتب، كل عنصر فيه عدد صحيح بين 0 و255. تبدأ المواضع من الصفر. تعطي len عدد العناصر، فتسلسل طوله ثلاثة له المواضع 0 و1 و2. يكتب العدد الذي يبدأ بـ0x بالنظام الست عشري، ويمثّل كل رقم فيه أربعة بتات."
    ],
    code: "fields = bytes([0x04, 0x10, 0x01])\nindex = 1\nprint(fields[index])\nprint(len(fields))",
    trace: [
      "The square brackets select one item. At index 1, 0x10 means one sixteen and zero units, so Python prints 16. The next line prints 3. A lookup at index 3 would raise IndexError; a length check can prevent that lookup.",
      "يختار القوسان المربعان عنصراً واحداً. في الفهرس 1 تعني 0x10 ستة عشر واحدة وصفر آحاد فتطبع بايثون 16. يطبع السطر التالي 3. تثير القراءة من الفهرس 3 الاستثناء IndexError ويمكن لفحص الطول أن يمنعها."
    ],
    task: [
      "Replace the last item with 0x0a and set index = 2. What is the first printed integer?",
      "استبدل العنصر الأخير بـ0x0a واجعل index = 2. ما أول عدد صحيح يُطبع؟"
    ],
    hint: [
      "The third item has index two. In hex, the digit a follows 9.",
      "فهرس العنصر الثالث اثنان. يأتي الرقم a بعد 9 في النظام الست عشري."
    ],
    reason: [
      "At index two the new value is ten. The sequence still has three items.",
      "القيمة الجديدة عند الفهرس اثنين هي عشرة وما زال عدد العناصر ثلاثة."
    ],
    answer: 10,
    reference: [
      "Python · Binary sequence types",
      "https://docs.python.org/3/library/stdtypes.html#binary-sequence-types-bytes-bytearray-memoryview"
    ]
  },
  {
    id: "py-decisions",
    track: "Python",
    title: [
      "Make a decision in a function",
      "اتخاذ قرار داخل دالة"
    ],
    objective: [
      "Write a reusable rule that examines one flag bit.",
      "اكتب قاعدة قابلة لإعادة الاستعمال تفحص بتاً واحداً من الرايات."
    ],
    theory: [
      "def gives a group of instructions a name. Calling the function binds the argument to its parameter. The indented body runs on each call. Bit zero is the rightmost binary digit. The bitwise AND with 1 keeps that digit. An if takes its indented branch for a nonzero result. return ends the call and sends a value to its caller.",
      "تسمّي def مجموعة تعليمات. عند استدعاء الدالة ترتبط قيمة الوسيط بالمعامل ويُنفّذ المتن المزاح إلى الداخل لكل استدعاء. البت صفر هو الرقم الثنائي الأيمن. تحتفظ عملية AND البتّية مع 1 بهذا الرقم. ينفّذ if الفرع المزاح عند نتيجة غير صفرية، وتنهي return الاستدعاء وتعيد قيمة لمن استدعاه."
    ],
    code: "def committed(flags):\n    if flags & 1:\n        return 1\n    return 0\n\nprint(committed(2))",
    trace: [
      "The displayed call uses binary 10. Its rightmost digit is zero, so execution reaches the last return and prints 0. No report is printed when the function is merely defined. This distinction lets the same rule serve many records.",
      "يستعمل الاستدعاء المعروض القيمة الثنائية 10. رقمها الأيمن صفر، فيصل التنفيذ إلى آخر return ويُطبع 0. تعريف الدالة وحده لا يطبع تقريراً. هكذا يمكن استعمال القاعدة نفسها مع سجلات كثيرة."
    ],
    task: [
      "Change the argument to 3. Predict the returned integer before testing your copy.",
      "غيّر الوسيط إلى 3. توقّع العدد الصحيح المعاد قبل اختبار نسختك."
    ],
    hint: [
      "Write 3 in binary and retain the last digit.",
      "اكتب 3 بالنظام الثنائي واحتفظ بالرقم الأخير."
    ],
    reason: [
      "Binary 11 retains 1 under the mask. Requiring flags to equal exactly 1 would miss this case.",
      "تبقى القيمة 1 من 11 الثنائية بعد تطبيق القناع. يفوّت اشتراط مساواة الرايات للعدد 1 هذه الحالة."
    ],
    answer: 1,
    reference: flow
  },
  {
    id: "py-loops",
    track: "Python",
    title: [
      "Count across records",
      "العد عبر السجلات"
    ],
    objective: [
      "Build a running count and test it on an empty input.",
      "أنشئ عدّاداً تراكمياً واختبره على مدخل فارغ."
    ],
    theory: [
      "A list holds a sequence of values. A for loop takes one value per iteration in list order. Initialize the counter before entering the loop. On each pass the if examines the current flag and the indented assignment adds one only for a committed item. The unindented print runs once after iteration finishes.",
      "تحتفظ القائمة بسلسلة قيم. تأخذ حلقة for قيمة في كل دورة وفق ترتيب القائمة. هيّئ العدّاد قبل الدخول إلى الحلقة. يفحص if الراية الحالية في كل دورة ولا يزيد الإسناد المزاح العدّاد إلا لعنصر معتمد. تنفّذ print غير المزاحة مرة بعد انتهاء المرور."
    ],
    code: "flags = [1, 2, 3]\ntotal = 0\nfor value in flags:\n    if value & 1:\n        total = total + 1\nprint(total)",
    trace: [
      "The running total after each pass is 1, 1, 2. Moving the initialization inside the loop would lose earlier decisions. Try an empty list. There are no iterations and the initialized total of zero still prints.",
      "قيم العدّاد بعد الدورات هي 1 ثم 1 ثم 2. إذا نقلت التهيئة إلى داخل الحلقة فقدت قرارات الدورات السابقة. جرّب قائمة فارغة؛ لا تحدث أي دورة وتُطبع القيمة الابتدائية صفر."
    ],
    task: [
      "Replace the list with [0, 1, 1, 2, 3]. Write down each intermediate total. What is printed?",
      "استبدل القائمة بـ[0, 1, 1, 2, 3]. دوّن العدّاد بعد كل دورة. ما العدد المطبوع؟"
    ],
    hint: [
      "Increase the total only when the current value is odd.",
      "زِد العدّاد فقط إذا كانت القيمة الحالية فردية."
    ],
    reason: [
      "The totals are 0, 1, 2, 2 and 3. Five inputs produced three accepted items.",
      "القيم المتتالية هي 0 و1 و2 و2 و3؛ قُبلت ثلاثة عناصر من خمسة."
    ],
    answer: 3,
    reference: flow
  },
  {
    id: "py-files",
    track: "Python",
    title: [
      "Read a file and inspect its records",
      "قراءة ملف وفحص سجلاته"
    ],
    objective: [
      "Connect a byte buffer to a previously tested format reader.",
      "اربط مخزن بايتات بقارئ سبق اختباره لتنسيق الملف."
    ],
    theory: [
      "A file path names stored data. Opening it with rb requests binary reads. The with block closes the file even if reading fails. An import makes an existing function available under its name. The supplied parse function checks the header and declared extent, then returns a list of records. Each record is a tuple, an ordered group with four fields.",
      "يسمّي المسار بيانات مخزّنة. يطلب فتحه بالنمط rb قراءة ثنائية. تغلق كتلة with الملف حتى عند فشل القراءة. يجعل الاستيراد دالة موجودة متاحة باسمها. تتحقق الدالة parse المرفقة من الترويسة والطول المعلن ثم تعيد قائمة سجلات. كل سجل صفّ مرتب من أربعة حقول."
    ],
    code: "from study import parse\n\nwith open('capture.itb', 'rb') as stream:\n    data = stream.read(37)\nrecords = parse(data)\nprint(len(records))\nkey, reading, channel, flags = records[0]\nprint(channel)",
    trace: [
      "Use the original 36-byte capture beside study.py. This example reads up to 37 bytes for that specific fixture. It prints 4 and then 2. The four names unpack the first tuple in field order. A general reader needs a limit derived from the format and must reject excess data.",
      "استخدم اللقطة الأصلية ذات الـ36 بايتاً بجوار study.py. يقرأ المثال حتى 37 بايتاً لهذه العيّنة تحديداً. يطبع 4 ثم 2. تتلقى الأسماء الأربعة حقول الصف الأول بترتيبها. يحتاج القارئ العام إلى حد مشتق من التنسيق وإلى رفض البيانات الزائدة."
    ],
    task: [
      "Run the example on the supplied capture. Replace the final print with print(flags). Which integer is printed last?",
      "شغّل المثال على اللقطة المرفقة. استبدل آخر أمر طباعة بـprint(flags). ما آخر عدد يُطبع؟"
    ],
    hint: [
      "The first record ends in the bytes 02 01. They hold channel and flags in that order.",
      "ينتهي السجل الأول بالبايتين 02 و01 وهما القناة والرايات بالترتيب."
    ],
    reason: [
      "The first record carries flag value 1. The count of records printed earlier is independent of that field.",
      "قيمة رايات السجل الأول هي 1. عدد السجلات المطبوع سابقاً مستقل عن هذا الحقل."
    ],
    answer: 1,
    reference: [
      "Python · Reading and writing files",
      "https://docs.python.org/3/tutorial/inputoutput.html#reading-and-writing-files"
    ]
  },
  {
    id: "py-cli",
    track: "Python",
    title: [
      "Give a script an input and an exit status",
      "تمرير مدخل إلى برنامج وإرجاع حالة خروج"
    ],
    objective: [
      "Turn a fixed file check into a command that another person can repeat.",
      "حوّل فحص ملف ثابت إلى أمر يستطيع شخص آخر تكراره."
    ],
    theory: [
      "Arguments following the script name arrive as strings. A function can take that list, validate its length and open the named file. A try block attempts the read. If opening or reading raises OSError, execution transfers to the except block. Keep the diagnostic stream separate from the normal result. The process exit status tells the caller whether it can use that result.",
      "تصل الوسائط التالية لاسم البرنامج على هيئة نصوص. يمكن لدالة أخذ قائمتها وفحص طولها وفتح الملف المسمّى فيها. تحاول كتلة try القراءة. إذا أثار الفتح أو القراءة الاستثناء OSError انتقل التنفيذ إلى كتلة except. اجعل رسائل التشخيص في مجرى منفصل عن النتيجة العادية. تُعلم حالة الخروج المستدعي بإمكانية استعمال النتيجة."
    ],
    code: "import sys\n\ndef report(args):\n    if len(args) != 1:\n        print('expected one path', file=sys.stderr)\n        return 2\n    try:\n        with open(args[0], 'rb') as stream:\n            prefix = stream.read(4)\n    except OSError:\n        print('read failed', file=sys.stderr)\n        return 1\n    print(prefix.hex())\n    return 0\n\nif __name__ == '__main__':\n    sys.exit(report(sys.argv[1:]))",
    trace: [
      "Save this example as prefix.py beside capture.itb. Run python3 prefix.py capture.itb in your external workspace. It prints 49544231 and exits with status 0. The slice [1:] skips the script name. The final condition runs the command when invoked directly and keeps the function importable for tests. Four prefix bytes identify a candidate format; the later parser checks its full structure.",
      "احفظ المثال باسم prefix.py بجوار capture.itb وشغّل python3 prefix.py capture.itb في مساحة عملك الخارجية. يطبع 49544231 ويخرج بالحالة 0. تتخطى الشريحة [1:] اسم البرنامج. يشغّل الشرط الأخير الأمر عند استدعائه مباشرة ويتيح استيراد الدالة للاختبار. تدل البايتات الأربعة على تنسيق محتمل ويتحقق المحلّل لاحقاً من البنية كاملة."
    ],
    task: [
      "Run it again with no path. Which exit status should the caller receive?",
      "شغّله ثانية دون مسار. أي حالة خروج ينبغي أن يتلقّاها المستدعي؟"
    ],
    hint: [
      "Count the arguments before tracing the file operation.",
      "احسب عدد الوسائط قبل تتبّع عملية الملف."
    ],
    reason: [
      "The empty argument list takes the first return. Status 2 and a diagnostic distinguish this usage error from a successful file read.",
      "تسلك قائمة الوسائط الفارغة مسار الإرجاع الأول. تميّز الحالة 2 ورسالة التشخيص خطأ الاستعمال هذا عن قراءة ملف ناجحة."
    ],
    answer: 2,
    reference: [
      "Python · sys.argv and sys.exit",
      "https://docs.python.org/3/library/sys.html#sys.argv"
    ]
  },
  {
    id: "py-report",
    track: "Python",
    title: [
      "Build your first evidence tool",
      "بناء أول أداة للأدلة"
    ],
    objective: [
      "Write and test a read-only command-line report for an original capture.",
      "اكتب تقريراً يعمل من سطر الأوامر ويقرأ لقطة أصلية ثم اختبره."
    ],
    theory: [
      "Separate a pure counting function from the code that opens a file. A pure function can be checked with a list of tuples before any file access. At the command line sys.argv[1:] contains the arguments following the script name. Successful output goes to stdout. A rejected capture should produce a diagnostic on stderr and a failure exit status, so another program can distinguish rejection from a valid zero count.",
      "افصل دالة العد الخالصة عن تعليمات فتح الملف. يمكن اختبار الدالة بقائمة صفوف قبل الوصول لأي ملف. تحتوي sys.argv[1:] على الوسائط التالية لاسم البرنامج في سطر الأوامر. تذهب النتيجة الناجحة إلى stdout. أرسل تشخيص الرفض إلى stderr وأعد حالة خروج تدل على الفشل كي يميّز برنامج آخر الرفض عن نتيجة صفر صحيحة."
    ],
    code: "python3 count_records.py capture.itb\npython3 check_counts.py",
    trace: [
      "Download the practice pack and open assignment.md. Create count_records.py yourself. First implement count_committed(records), then add the file reader and command-line entry. Use the included tests as your specification. A worked implementation is in the separate reference folder for comparison after your attempt.",
      "نزّل حزمة التطبيق وافتح assignment.md. أنشئ count_records.py بنفسك. نفّذ أولاً count_committed(records) ثم أضف قراءة الملف ونقطة الدخول من سطر الأوامر. استخدم الاختبارات المرفقة مواصفةً للسلوك. تجد تطبيقاً مرجعياً في مجلد reference المنفصل للمقارنة بعد محاولتك."
    ],
    task: [
      "After testing your program, restrict it to committed rows for channel 2. What count should this control produce on capture.itb?",
      "بعد اختبار برنامجك اقصر العد على السجلات المعتمدة للقناة 2. ما العدد المتوقع لهذه الحالة الضابطة في capture.itb؟"
    ],
    hint: [
      "Apply the channel predicate and the flag-bit predicate to the same row before increasing the count.",
      "طبّق شرط القناة وشرط بت الاعتماد على الصف نفسه قبل زيادة العدّاد."
    ],
    reason: [
      "Two committed records have channel 2. This prediction checks the control; record the local test outcomes separately as evidence about your own program.",
      "يحمل سجلان معتمدان القناة 2. يتحقق هذا التنبؤ من الحالة الضابطة؛ سجّل نتائج الاختبارات المحلية بصورة مستقلة كدليل على برنامجك."
    ],
    answer: 2,
    reference: [
      "Python · Command line arguments",
      "https://docs.python.org/3/tutorial/stdlib.html#command-line-arguments"
    ]
  },
  {
    id: "c-objects",
    track: "C",
    title: [
      "Declare an object and read an array",
      "التصريح بكائن وقراءة مصفوفة"
    ],
    objective: [
      "Identify a C object's type, byte size and element index.",
      "حدّد نوع كائن C وحجمه بالبايت وفهرس أحد عناصره."
    ],
    theory: [
      "A declaration gives an object a type and a name. On the course x86-64 target an unsigned char holds one eight-bit byte. The braces initialize consecutive elements of an array. sizeof applied to this array yields the full array size in C bytes. An index selects an element measured from zero. A semicolon ends a statement.",
      "يعطي التصريح الكائن نوعاً واسماً. على هدف المسار x86-64 يحتفظ unsigned char ببايت واحد من ثمانية بتات. تهيّئ الأقواس المعقوفة عناصر متتالية لمصفوفة. تعطي sizeof عند تطبيقها على المصفوفة حجمها الكامل ببايتات C. يختار الفهرس عنصراً بدءاً من الصفر. تنهي الفاصلة المنقوطة العبارة."
    ],
    code: "unsigned read_flag(void) {\n    unsigned char fields[] = {2, 1, 4};\n    return fields[1];\n}",
    trace: [
      "The function takes no arguments. fields has three elements. The subscript 1 selects the second element, whose value 1 is converted to the unsigned return type. Drawing one box per byte keeps an element's position separate from its value.",
      "لا تستقبل الدالة أي وسيط. تضم fields ثلاثة عناصر. يختار الفهرس 1 العنصر الثاني وتحوَّل قيمته 1 إلى نوع الإرجاع بلا إشارة. ارسم صندوقاً لكل بايت لتفصل موضع العنصر عن قيمته."
    ],
    task: [
      "Change the subscript to 2. What value does the function return?",
      "غيّر الفهرس إلى 2. ما القيمة التي تعيدها الدالة؟"
    ],
    hint: [
      "Write the indices 0, 1 and 2 underneath the initializer.",
      "اكتب الفهارس 0 و1 و2 تحت قيم التهيئة."
    ],
    reason: [
      "The third initialized element is 4. The object still occupies three bytes.",
      "العنصر الثالث المهيّأ قيمته 4 وما زال الكائن يشغل ثلاثة بايتات."
    ],
    answer: 4,
    reference: refs.c
  },
  {
    id: "c-extent",
    track: "C",
    title: [
      "Pass a pointer with its length",
      "تمرير مؤشّر مع طول النطاق"
    ],
    objective: [
      "Guard a byte lookup using the number of available elements.",
      "اضبط قراءة بايت باستعمال عدد العناصر المتاحة."
    ],
    theory: [
      "An array passed to a function usually converts to a pointer to its first element. The parameter alone carries no length. Here the caller promises that n elements belong to a live array at p when n is positive. size_t represents sizes. The guard exits before the lookup when the index falls outside that extent.",
      "عند تمرير مصفوفة إلى دالة تتحول عادة إلى مؤشّر لعنصرها الأول. لا يحمل المعامل وحده طول المصفوفة. يتعهد المستدعي هنا بوجود n من العناصر ضمن مصفوفة حيّة عند p إذا كان n موجباً. يمثّل size_t الأحجام. يغادر شرط الحراسة الدالة قبل القراءة حين يخرج الفهرس عن النطاق."
    ],
    code: "#include <stddef.h>\nint byte_at(const unsigned char *p,\n            size_t n, size_t i) {\n    if (i >= n) return -1;\n    return p[i];\n}",
    trace: [
      "For the previous array, n = 3 and i = 1 yield 1. At i = 3 there is no fourth element. Returning -1 distinguishes a rejected lookup from the valid byte value zero. The result type int can represent both cases on this target.",
      "للمصفوفة السابقة تعطي n = 3 وi = 1 القيمة 1. عند i = 3 لا يوجد عنصر رابع. تعيد الدالة ‎-1 لتمييز القراءة المرفوضة عن البايت الصحيح ذي القيمة صفر. يستطيع النوع int تمثيل الحالتين على هذا الهدف."
    ],
    task: [
      "An empty span has n = 0. Predict the integer returned for i = 0.",
      "طول النطاق الفارغ n = 0. توقّع العدد المعاد عندما i = 0."
    ],
    hint: [
      "Evaluate i >= n before considering any byte value.",
      "قيّم i >= n قبل التفكير في قيمة أي بايت."
    ],
    reason: [
      "Zero is greater than or equal to zero. The guard returns -1 without a read.",
      "الصفر أكبر من أو يساوي الصفر فتُعيد الحراسة ‎-1 دون قراءة."
    ],
    answer: -1,
    reference: refs.c
  },
  {
    id: "asm-values",
    track: "Assembly",
    title: [
      "Trace a register assignment",
      "تتبّع إسناد قيمة إلى سجل"
    ],
    objective: [
      "Follow two Intel-syntax instructions using a before-and-after table.",
      "تتبّع تعليمتين بصيغة Intel باستعمال جدول للحالة قبل التنفيذ وبعده."
    ],
    theory: [
      "A register holds a fixed number of bits. EAX names the low 32 bits of RAX. In these Intel-syntax instructions the destination comes first. MOV copies a value. ADD reads the destination, adds the source and writes the result back at destination width. Use one row per instruction to keep intermediate states.",
      "يحتفظ السجل بعدد ثابت من البتات. يسمّي EAX البتات الـ32 الدنيا من RAX. تأتي الوجهة أولاً في هاتين التعليمتين بصيغة Intel. تنسخ MOV قيمة، وتقرأ ADD الوجهة وتضيف المصدر وتعيد كتابة الناتج بعرض الوجهة. خصّص صفاً لكل تعليمة لحفظ الحالات الوسيطة."
    ],
    code: "mov eax, 12\nadd eax, 6",
    trace: [
      "After MOV, EAX is 12. After ADD, it is 18. In 64-bit mode each of these writes also clears the upper 32 bits of RAX. Neither instruction in this example reads bytes from a capture. An offset still needs a separate memory access before it yields file content.",
      "بعد MOV تصبح قيمة EAX هي 12 وبعد ADD تصبح 18. في نمط 64 بت تصفّر كل من هاتين الكتابتين النصف العلوي من RAX أيضاً. لا تقرأ أي من التعليمتين بايتات من لقطة. تتطلب الإزاحة عملية وصول مستقلة كي نحصل على محتوى الملف."
    ],
    task: [
      "Change the first immediate to 8. Which decimal value remains in EAX?",
      "غيّر القيمة الفورية الأولى إلى 8. ما القيمة العشرية التي تبقى في EAX؟"
    ],
    hint: [
      "The second instruction still adds six.",
      "ما زالت التعليمة الثانية تضيف ستة."
    ],
    reason: [
      "The first write supplies 8, then ADD stores 14.",
      "تعطي الكتابة الأولى القيمة 8 ثم تخزّن ADD القيمة 14."
    ],
    answer: 14,
    reference: refs.intel
  },
  {
    id: "asm-compare",
    track: "Assembly",
    title: [
      "Read a comparison and its flag",
      "قراءة مقارنة ورايتها"
    ],
    objective: [
      "Predict a one-byte Boolean result from an unsigned comparison.",
      "توقّع نتيجة منطقية بعرض بايت من مقارنة بلا إشارة."
    ],
    theory: [
      "CMP computes flags as if it had subtracted the second operand from the first. It leaves the operands alone. In an unsigned comparison a required borrow sets CF. SETB reads CF and writes 1 or 0 to its destination byte. AL names just the low byte of EAX.",
      "تحسب CMP الرايات كما لو طرحت المعامل الثاني من الأول وتبقي المعاملين دون تغيير. في المقارنة بلا إشارة تضبط الحاجة إلى الاستلاف الراية CF. تقرأ SETB تلك الراية وتكتب 1 أو 0 في بايت الوجهة. يسمّي AL البايت الأدنى فقط من EAX."
    ],
    code: "mov eax, 3\ncmp eax, 4\nsetb al",
    trace: [
      "Three is below four, so AL becomes 1. CMP itself leaves EAX equal to 3. SETB only writes the low byte. Here the upper bytes are already zero from the first move. Trace the producer of a flag before interpreting the instruction that consumes it.",
      "الثلاثة أصغر من الأربعة فيصبح AL مساوياً لـ1. تبقي CMP نفسها EAX مساوياً لـ3. تكتب SETB في البايت الأدنى فقط وتكون البايتات الأعلى هنا صفراً بفعل النقل الأول. تتبّع التعليمة المنتجة للراية قبل تفسير التعليمة المستهلكة لها."
    ],
    task: [
      "Use 4 in the first instruction. Which integer does SETB write for equal inputs?",
      "ضع 4 في التعليمة الأولى. أي عدد تكتبه SETB للمدخلين المتساويين؟"
    ],
    hint: [
      "Subtracting an unsigned number from itself needs no borrow.",
      "لا يحتاج طرح عدد بلا إشارة من نفسه إلى استلاف."
    ],
    reason: [
      "CF is clear for equality, so SETB writes zero.",
      "تكون CF صفراً عند التساوي فتكتب SETB صفراً."
    ],
    answer: 0,
    reference: refs.intel
  }
];
export const programmingById = new Map(programmingSteps.map((step)=>[
    step.id,
    step
  ]));
export const researchEntry = {
  Python: "wire",
  C: "layout",
  Assembly: "effective-address"
};
export function correctPrediction(input, expected) {
  const normalized = input.trim().replace(/[٠-٩]/g, (char)=>String(char.charCodeAt(0) - 0x660)).replace(/^−/, "-");
  return /^-?\d{1,8}$/.test(normalized) && Number(normalized) === expected;
}
