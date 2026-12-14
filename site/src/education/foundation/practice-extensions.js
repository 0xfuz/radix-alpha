import { basics } from "./practice-basics.js";
import { cPractice } from "./practice-c.js";
import { assemblyPractice } from "./practice-asm.js";
export const extensions = {
  ...basics,
  "first-line": {
    name: [
      "Print a consistent label",
      "طباعة وسم موحّد"
    ],
    body: [
      [
        'print("row", 3, sep="-", end=" ")',
        "Separate the two arguments with a hyphen. End with a space so the cursor stays on this line.",
        "افصل الوسيطين بشرطة وأنهِ الطباعة بفراغ ليبقى المؤشّر في السطر نفسه."
      ],
      [
        'print("OK")',
        "The default ending now advances to the next line.",
        "تنقل النهاية الافتراضية المؤشّر الآن إلى سطر جديد."
      ]
    ],
    output: "row-3 OK",
    task: [
      "Print two labels separated by a slash on one line using two calls.",
      "اطبع وسمين بينهما شرطة مائلة في سطر واحد باستدعاءين."
    ]
  },
  assignment: {
    name: [
      "Swap two sensor readings",
      "تبديل قراءتين"
    ],
    body: [
      [
        "left, right = 11, 8",
        "Unpack two values in order. Each name starts with a distinct reading.",
        "وزّع القيمتين بالترتيب ليحمل كل اسم قراءة مختلفة."
      ],
      [
        "left, right = right, left",
        "Evaluate both expressions before rebinding either name.",
        "قيّم التعبيرين قبل إعادة ربط أي اسم."
      ],
      [
        "print(left, right)",
        "The old left value is still available on the right.",
        "تبقى قيمة اليسار السابقة متاحة في اليمين."
      ]
    ],
    output: "8 11",
    task: [
      "Rotate three readings one position without a temporary variable.",
      "دوّر ثلاث قراءات موضعاً واحداً دون متغيّر مؤقت."
    ],
    fault: {
      replace: "left, right = right, left",
      with: "left = right\nright = left",
      observed: "8 8",
      reason: [
        "The first assignment discards 11. Unpack both old values together.",
        "يفقد الإسناد الأول القيمة 11. وزّع القيمتين السابقتين معاً."
      ]
    }
  },
  conversion: {
    name: [
      "Parse a printed byte",
      "تحويل بايت مكتوب"
    ],
    body: [
      [
        'token = "10"',
        "These are two characters. Their numerical weight depends on the base.",
        "هذان محرفان يعتمد وزنهما العددي على الأساس."
      ],
      [
        "print(int(token, 10), int(token, 16))",
        "The second argument chooses the radix. One group of sixteen is 16 in decimal.",
        "يختار الوسيط الثاني أساس العدّ. مجموعة واحدة من ستة عشر تساوي 16 بالعشري."
      ]
    ],
    output: "10 16",
    task: [
      "Read 101 in bases two and ten. Which digits cannot occur in base two?",
      "اقرأ 101 بالثنائي والعشري. ما الأرقام التي لا تجوز في الثنائي؟"
    ]
  },
  division: {
    name: [
      "Average only retained samples",
      "متوسط العيّنات المقبولة"
    ],
    body: [
      [
        "for row in [(0, 7, 8), (0, 0, 0)]:",
        "Each tuple is a window. Zero indicates an absent measurement.",
        "كل صفّ نافذة. يرمز الصفر إلى غياب القياس."
      ],
      [
        "    kept = [x for x in row if x != 0]",
        "The condition on the right decides which values enter the new list.",
        "يحدّد الشرط على اليمين القيم التي تدخل القائمة الجديدة."
      ],
      [
        "    if kept:",
        "A nonempty list guarantees a positive denominator.",
        "تضمن القائمة غير الفارغة مقاماً موجباً."
      ],
      [
        "        print(sum(kept) // len(kept))",
        "Floor division rounds 7.5 down to 7. The guard runs first.",
        "تقرّب القسمة الأرضية 7.5 نزولاً إلى 7 بعد فحص الشرط."
      ],
      [
        "    else:",
        "Separate the missing case from the numerical result.",
        "افصل غياب البيانات عن النتيجة العددية."
      ],
      [
        '        print("EMPTY")',
        "Report no observations without fabricating a zero.",
        "أعلن غياب القياسات دون اختلاق صفر."
      ]
    ],
    output: "7\nEMPTY",
    task: [
      "Change the missing marker to None. Keep real zero readings and test a window containing only zeros.",
      "اجعل علامة الفقد None واحتفظ بالأصفار الفعلية واختبر نافذة أصفار فقط."
    ],
    fault: {
      replace: "len(kept)",
      with: "len(row)",
      observed: "5\nEMPTY",
      reason: [
        "The raw width includes an absent sample. Use the length after filtering.",
        "يشمل العرض الأصلي عيّنة مفقودة. استخدم الطول بعد التصفية."
      ]
    },
    related: "#inside/tide"
  },
  logic: {
    name: [
      "Short-circuit a lookup",
      "اختصار تقييم شرط القراءة"
    ],
    body: [
      [
        'for data in [b"", b"R1", b"T2"]:',
        "Include an empty byte string to exercise the guard.",
        "أدرج سلسلة بايتات فارغة لاختبار الحارس."
      ],
      [
        "    ok = len(data) > 0 and data[0] == 82",
        "Python skips the index expression if the left operand is false. ASCII R is 82.",
        "يتجاوز بايثون تعبير الفهرسة عندما يكون الطرف الأيسر خاطئاً. قيمة R في ASCII هي 82."
      ],
      [
        "    print(ok)",
        "Both tests are comparisons so the result is Boolean.",
        "الاختباران مقارنتان لذا تكون النتيجة منطقية."
      ]
    ],
    output: "False\nTrue\nFalse",
    task: [
      "Require two bytes and a trailing digit. Include a one-byte input.",
      "اشترط بايتين ورقماً في النهاية واختبر مدخلاً من بايت واحد."
    ],
    related: "#inside/course-byte-model"
  },
  while: {
    name: [
      "Locate a delimiter",
      "العثور على فاصل"
    ],
    body: [
      [
        'data = b"AB:CD"',
        "Store one ASCII field followed by a separator and another field.",
        "خزّن حقلاً بترميز ASCII يليه فاصل وحقل آخر."
      ],
      [
        "i = 0",
        "Start at the first byte.",
        "ابدأ عند البايت الأول."
      ],
      [
        "while i < len(data) and data[i] != 58:",
        "Test the limit before comparing with the colon byte.",
        "افحص الحد قبل المقارنة ببايت النقطتين."
      ],
      [
        "    i += 1",
        "Each iteration reduces the remaining unexamined length by one.",
        "تُنقص كل دورة الطول غير المفحوص بمقدار واحد."
      ],
      [
        "print(i, data[:i])",
        "The slice excludes the delimiter and is valid even if none was found.",
        "تستبعد الشريحة الفاصل وتبقى صالحة عند غيابه."
      ]
    ],
    output: "2 b'AB'",
    task: [
      "Add an explicit missing-delimiter message. Test empty input and a leading delimiter.",
      "أضف رسالة صريحة عند غياب الفاصل. اختبر مدخلاً فارغاً وآخر يبدأ بالفاصل."
    ],
    related: "#inside/beacon"
  },
  lists: {
    name: [
      "Copy before sorting",
      "النسخ قبل الفرز"
    ],
    body: [
      [
        "raw = [9, 2, 5]",
        "Input order is part of the evidence.",
        "ترتيب المدخلات جزء من الدليل."
      ],
      [
        "ordered = raw.copy()",
        "A shallow copy gives the list its own slots. Integer elements are immutable.",
        "تمنح النسخة السطحية القائمة خانات مستقلة. لا تتغيّر الأعداد الصحيحة نفسها."
      ],
      [
        "ordered.sort()",
        "Sort the copy in place. This method returns None.",
        "افرز النسخة في مكانها. تعيد الطريقة None."
      ],
      [
        "print(raw, ordered)",
        "Compare the original order with the sorted view.",
        "قارن الترتيب الأصلي بالعرض المرتّب."
      ]
    ],
    output: "[9, 2, 5] [2, 5, 9]",
    task: [
      "Use sorted instead. Check duplicates and compare the two objects by identity.",
      "استخدم sorted واختبر القيم المكرّرة وقارن هوية القائمتين."
    ],
    fault: {
      replace: "raw.copy()",
      with: "raw",
      observed: "[2, 5, 9] [2, 5, 9]",
      reason: [
        "Both names refer to the same list. Copy before an in-place sort.",
        "يشير الاسمان إلى القائمة نفسها. انسخها قبل فرزها في مكانها."
      ]
    }
  },
  split: {
    name: [
      "Split once, preserve the value",
      "الفصل مرّة وحفظ القيمة"
    ],
    body: [
      [
        'line = "route=west=2"',
        "The value itself contains an equals sign.",
        "تحتوي القيمة نفسها علامة مساواة."
      ],
      [
        'key, sep, value = line.partition("=")',
        "Partition returns exactly three strings. With no match the separator is empty.",
        "تعيد partition ثلاث سلاسل دائماً ويكون الفاصل فارغاً عند غياب المطابقة."
      ],
      [
        "print(key, bool(sep), value)",
        "The second equals sign survives in the value.",
        "تبقى علامة المساواة الثانية داخل القيمة."
      ]
    ],
    output: "route True west=2",
    task: [
      "Reject a missing separator but accept a present separator followed by an empty value.",
      "ارفض غياب الفاصل واقبل وجوده متبوعاً بقيمة فارغة."
    ]
  },
  functions: {
    name: [
      "Return a checked pair",
      "إرجاع زوج بعد التحقّق"
    ],
    body: [
      [
        "def bounds(start, width):",
        "Define two local parameters for a half-open interval.",
        "عرّف معاملين محليين لمجال نصف مفتوح."
      ],
      [
        "    if start < 0 or width < 0:",
        "Either negative input breaks this file-offset contract.",
        "يخالف أي مدخل سالب شروط إزاحة الملف."
      ],
      [
        "        return None",
        "Exit early without constructing an invalid pair.",
        "اخرج مبكراً دون تكوين زوج غير صالح."
      ],
      [
        "    return start, start + width",
        "Return a tuple containing the start and the first excluded offset.",
        "أعد زوجاً فيه البداية وأوّل إزاحة مستبعدة."
      ],
      [
        "print(bounds(12, 6), bounds(-1, 6))",
        "The caller can tell a valid interval from rejection.",
        "يميّز المستدعي المجال الصالح من الرفض."
      ]
    ],
    output: "(12, 18) None",
    task: [
      "Add a file length parameter and reject intervals whose end exceeds it.",
      "أضف معاملاً لطول الملف وارفض المجال المتجاوز له."
    ],
    project: [
      "Build a table of offsets for five six-byte records after a twelve-byte header. Check a 42-byte file, then remove one byte. Report the first incomplete row and the number of complete records.",
      "كوّن جدول إزاحات لخمسة سجلات من ستة بايتات بعد ترويسة من اثني عشر. اختبر ملفاً بطول 42 بايتاً ثم احذف بايتاً. أبلغ عن أول صف ناقص وعدد السجلات الكاملة."
    ],
    related: "#inside/format"
  },
  arguments: {
    name: [
      "Avoid shared default state",
      "تجنّب مشاركة الحالة الافتراضية"
    ],
    body: [
      [
        "def record(n, log=None):",
        "The default is evaluated once. None is a marker for no supplied list.",
        "تُقيّم القيمة الافتراضية مرّة واحدة. تدلّ None على عدم تمرير قائمة."
      ],
      [
        "    if log is None:",
        "Test identity so an explicitly supplied empty list is preserved.",
        "اختبر الهوية للحفاظ على قائمة فارغة مرّرت صراحةً."
      ],
      [
        "        log = []",
        "Create fresh storage for this call.",
        "أنشئ قائمة جديدة لهذا الاستدعاء."
      ],
      [
        "    log.append(n)",
        "Append to the selected list.",
        "أضف إلى القائمة المختارة."
      ],
      [
        "    return log",
        "Return that list to the caller.",
        "أعد القائمة نفسها إلى المستدعي."
      ],
      [
        "print(record(2), record(4))",
        "The calls omitted log and therefore have independent histories.",
        "لم يمرّر الاستدعاءان قائمة لذا لكل منهما سجل مستقل."
      ]
    ],
    output: "[2] [4]",
    task: [
      "Pass one empty list to both calls. Check its final contents.",
      "مرّر قائمة فارغة واحدة للاستدعاءين وافحص محتواها الأخير."
    ]
  },
  recursion: {
    name: [
      "Count binary digits",
      "عدّ الخانات الثنائية"
    ],
    body: [
      [
        "def digits(n):",
        "Assume a nonnegative integer.",
        "افترض عدداً صحيحاً غير سالب."
      ],
      [
        "    if n < 2:",
        "Zero and one each fit in one binary digit.",
        "يكفي بت واحد لكل من الصفر والواحد."
      ],
      [
        "        return 1",
        "This base case ends the calls.",
        "تنهي الحالة الأساسية الاستدعاءات."
      ],
      [
        "    return 1 + digits(n // 2)",
        "Removing one binary place strictly reduces a value of two or more.",
        "يقلّل حذف خانة ثنائية أي قيمة من اثنين فأكثر."
      ],
      [
        "print(digits(8))",
        "Binary 1000 requires four digits.",
        "يحتاج التمثيل الثنائي 1000 إلى أربع خانات."
      ]
    ],
    output: "4",
    task: [
      "Implement the same rule with a loop and compare for inputs 0 through 16.",
      "نفّذ القاعدة نفسها بحلقة وقارن النتائج للمدخلات من 0 إلى 16."
    ]
  },
  objects: {
    name: [
      "Keep counters independent",
      "فصل العدّادات"
    ],
    body: [
      [
        "class Counter:",
        "Define a type that owns a running total.",
        "عرّف نوعاً يحتفظ بمجموع تراكمي."
      ],
      [
        "    def __init__(self):",
        "Initialize each new instance.",
        "هيّئ كل نسخة جديدة."
      ],
      [
        "        self.n = 0",
        "Store zero on this instance.",
        "خزّن صفراً في هذه النسخة."
      ],
      [
        "a, b = Counter(), Counter()",
        "Construct two objects even though they start alike.",
        "أنشئ كائنين وإن تطابقت البداية."
      ],
      [
        "a.n += 1",
        "Change the first counter only.",
        "غيّر العدّاد الأول وحده."
      ],
      [
        "print(a.n, b.n)",
        "The second object retains its initial value.",
        "يحتفظ الكائن الثاني بقيمته الابتدائية."
      ]
    ],
    output: "1 0",
    task: [
      "Add a method that increments by an optional amount and test both objects.",
      "أضف طريقة تزيد العدّاد بمقدار اختياري واختبر الكائنين."
    ]
  },
  stream: {
    name: [
      "Check a short read",
      "فحص قراءة ناقصة"
    ],
    body: [
      [
        "from io import BytesIO",
        "Import a file-like stream backed by memory.",
        "استورد مجرى يشبه الملف ويعمل في الذاكرة."
      ],
      [
        'with BytesIO(b"ABC") as stream:',
        "The context manager closes the stream on exit.",
        "يغلق مدير السياق المجرى عند الخروج."
      ],
      [
        "    for _ in range(3):",
        "The loop counter is deliberately unused.",
        "لا نحتاج إلى قيمة عدّاد الحلقة."
      ],
      [
        "        part = stream.read(2)",
        "Request up to two bytes from the current position.",
        "اطلب بايتين على الأكثر من الموضع الحالي."
      ],
      [
        "        print(len(part), part)",
        "Distinguish a short read from the empty result at the end.",
        "ميّز القراءة الناقصة من النتيجة الفارغة عند النهاية."
      ]
    ],
    output: "2 b'AB'\n1 b'C'\n0 b''",
    task: [
      "Report a partial final record separately from clean end of input.",
      "أبلغ عن السجل الأخير الناقص منفصلاً عن النهاية السليمة."
    ],
    related: "#inside/tide"
  },
  encoding: {
    name: [
      "Count bytes before framing",
      "عدّ البايتات قبل التأطير"
    ],
    body: [
      [
        'label = "Rب!"',
        "Three Unicode code points form the label.",
        "يتكوّن الوسم من ثلاث نقاط ترميز يونيكود."
      ],
      [
        'raw = label.encode("utf-8")',
        "UTF-8 encodes the Arabic letter using two bytes here.",
        "يمثّل UTF-8 حرف الباء هنا ببايتين."
      ],
      [
        "print(len(label), len(raw), raw.hex())",
        "A byte-count field must use the encoded length.",
        "يتطلّب حقل عدد البايتات طول البيانات بعد الترميز."
      ]
    ],
    output: "3 4 52d8a821",
    task: [
      "Add a second Arabic letter. Verify a decode round trip and the new byte length.",
      "أضف حرفاً عربياً ثانياً وتحقّق من استعادة النص بعد فكّ الترميز ومن الطول الجديد."
    ]
  },
  masks: {
    name: [
      "Pack eight decisions",
      "تجميع ثمانية قرارات"
    ],
    body: [
      [
        "flags = 0",
        "All bit positions begin clear.",
        "ابدأ بصفر في كل المواضع."
      ],
      [
        "for i in (0, 2, 7):",
        "Select three zero-based positions.",
        "اختر ثلاثة مواضع تبدأ من صفر."
      ],
      [
        "    flags |= 1 << i",
        "Shift a single one into place. OR preserves the other decisions.",
        "أزح واحداً إلى موضعه وتحفظ OR القرارات الأخرى."
      ],
      [
        'print(f"{flags:08b}", flags)',
        "The format specifier displays eight binary places with leading zeros.",
        "يعرض محدّد التنسيق ثماني خانات ثنائية مع أصفار بادئة."
      ]
    ],
    output: "10000101 133",
    task: [
      "Set the same bit twice. Compare the behavior with addition.",
      "اضبط البت نفسه مرّتين وقارن السلوك بالجمع."
    ],
    related: "#inside/horizon"
  },
  headers: {
    name: [
      "Decode a portable header",
      "فكّ ترويسة قابلة للنقل"
    ],
    body: [
      [
        "from struct import Struct",
        "Import a reusable binary layout.",
        "استورد تخطيطاً ثنائياً قابلاً لإعادة الاستخدام."
      ],
      [
        'header = Struct("<2sH")',
        "The prefix selects little-endian standard widths. Read two bytes and one unsigned short.",
        "تختار البادئة النهاية الصغرى والأحجام القياسية. اقرأ بايتين ثم عدداً قصيراً بلا إشارة."
      ],
      [
        'raw = b"RX\\x02\\x00AB"',
        "Supply a two-byte signature, a count and a payload.",
        "وفّر توقيعاً من بايتين وعدداً وحمولة."
      ],
      [
        "tag, count = header.unpack_from(raw)",
        "Read the fixed prefix while leaving trailing bytes available.",
        "اقرأ البادئة الثابتة مع إبقاء البايتات اللاحقة متاحة."
      ],
      [
        "print(tag, count == len(raw) - header.size)",
        "Compare the declared count with the remaining length.",
        "قارن العدد المصرّح به بالطول المتبقي."
      ]
    ],
    output: "b'RX' True",
    task: [
      "Check header length before unpacking and reject an unexpected signature.",
      "افحص طول الترويسة قبل فكّها وارفض التوقيع غير المتوقع."
    ],
    project: [
      "Write a parser returning separate reasons for short header, bad signature and length mismatch. Include an empty valid payload, a one-byte excess and a one-byte deficit. Verify that no rejected payload is consumed.",
      "اكتب محلّلاً يفصل بين قصر الترويسة وخطأ التوقيع واختلاف الطول. اختبر حمولة فارغة صالحة وزيادة بايت ونقص بايت. تحقّق من عدم استهلاك أي حمولة مرفوضة."
    ],
    related: "#inside/format"
  },
  ...cPractice,
  ...assemblyPractice
};
