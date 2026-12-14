import { pair as p } from "./chapter.js";
// Append applications to preserve existing example routes and draft keys.
export const applications = {
  "first-line": {
    file: "ticket.py",
    title: p("Print a ticket across two calls", "اطبع تذكرة باستدعاءين"),
    source: 'print("Gate", end=" ")\nprint("A")',
    output: "Gate A",
    explanation: p("Normally print finishes with a line break. A comma separates another instruction to print itself. The named option end specifies which text to put after the message. Here one space keeps the next message on the same line. The equals sign connects the option to its value inside the parentheses.", "تنهي print الطباعة عادةً بانتقال إلى سطر جديد. تفصل الفاصلة خياراً إضافياً نمرّره إلى print نفسها. يحدّد الخيار المسمّى end النص الذي يلي الرسالة. نضع مسافة واحدة لتبقى الرسالة التالية على السطر نفسه. تصل علامة المساواة داخل القوسين بين الخيار وقيمته."),
    notes: [
      p("Display Gate followed by one space. The space is between the second pair of quotes.", "اعرض Gate ثم مسافة واحدة مكتوبة بين علامتَي الاقتباس الأخيرتين."),
      p("Continue on the same line, write A and finish the line normally.", "تابع في السطر نفسه واكتب A ثم أنهِ السطر كالمعتاد.")
    ]
  },
  comments: {
    file: "route-note.py",
    title: p("Preserve a literal number sign", "احتفظ بعلامة المربّع حرفياً"),
    source: '# Keep the printed sign so the ticket matches the door.\nprint("Room #8")\n# print("Room #9")',
    output: "Room #8",
    explanation: p("Look for the beginning of the string before deciding where a comment starts. A line that begins with # can also silence an entire instruction temporarily. Remove obsolete code once the check is finished.", "حدّد بداية النص قبل أن تقرّر أين يبدأ التعليق. يمكن لعلامة # في بداية السطر أيضاً تعطيل تعليمة مؤقتاً. احذف الشيفرة القديمة عند انتهاء الفحص."),
    notes: [
      p("Record why the sign matters.", "دوّن سبب أهمية العلامة."),
      p("The sign here belongs to the message.", "العلامة هنا جزء من الرسالة."),
      p("No call happens on this line.", "لا يحدث أي استدعاء في هذا السطر.")
    ]
  },
  assignment: {
    file: "swap.py",
    title: p("Exchange two labels without losing one", "بدّل تسميتين دون فقد إحداهما"),
    source: 'left = "E"\nright = "W"\nspare = left\nleft = right\nright = spare\nprint(left, right)',
    output: "W E",
    explanation: p("If you assign left before saving it, the old label can no longer be reached through left. A temporary name keeps it available. The comma inside print passes two values. Python displays them separated by a space.", "إذا أسندت إلى left قبل حفظ قيمته فلن تصل من خلاله إلى التسمية القديمة. يحتفظ اسم مؤقّت بها. تمرّر الفاصلة داخل print قيمتين تعرضهما بايثون وبينهما مسافة."),
    notes: [
      p("Name the first label.", "سمّ التسمية الأولى."),
      p("Give the other label a separate name.", "أعطِ الأخرى اسماً مستقلاً."),
      p("Keep E reachable while left changes.", "أبقِ E متاحة أثناء تغيير left."),
      p("Both side names now refer to W.", "يشير الاسمان الجانبيان الآن إلى W."),
      p("Recover the saved E on the right.", "استعد E المحفوظة في اليمين."),
      p("Verify both sides changed.", "تحقّق من تغيّر الجانبين.")
    ]
  },
  types: {
    file: "fraction.py",
    title: p("Check the sign when converting a fraction", "انتبه للإشارة عند تحويل كسر"),
    source: "print(int(2.9))\nprint(int(-2.9))",
    output: "2\n-2",
    explanation: p("A leading minus sign makes a number negative. Converting a finite float with int drops the fraction toward zero. Use this only if losing the fractional part is part of your requirement. It does not round to the nearest integer.", "تجعل إشارة الطرح السابقة للعدد قيمته سالبة. يُسقط int الجزء الكسري من العدد العشري المحدود باتجاه الصفر. استعمله حين يكون إسقاط الكسر مطلوباً، فهو لا يقرّب إلى أقرب عدد صحيح."),
    notes: [
      p("Discard the fraction on the positive side of zero.", "أسقط الكسر في الجهة الموجبة من الصفر."),
      p("On the negative side the result is greater than the input.", "في الجهة السالبة تصبح النتيجة أكبر من المدخل.")
    ]
  },
  operators: {
    file: "receipt.py",
    title: p("Make a receipt you can check", "أنشئ إيصالاً يمكنك تدقيقه"),
    source: "units = 3\nprice = 125\npaid = 500\ncost = units * price\nprint(cost, paid - cost)",
    output: "375 125",
    explanation: p("Use the smallest currency unit so every value is a whole number. The minus sign between two values subtracts the right amount from the left. Check your result by adding the cost and change. They must reconstruct the amount paid.", "استخدم أصغر وحدة نقدية لتكون كلّ القيم أعداداً صحيحة. تطرح علامة الناقص بين قيمتين المقدار الأيمن من الأيسر. راجع النتيجة بجمع التكلفة والباقي. يجب أن تستعيد المبلغ المدفوع."),
    notes: [
      p("Count three items.", "عُدّ ثلاث قطع."),
      p("Price one item in small units.", "حدّد سعر القطعة بوحدات صغيرة."),
      p("Record what the customer supplied.", "سجّل المبلغ الذي دفعه الزبون."),
      p("Calculate once and keep the total.", "احسب التكلفة مرّة واحفظها."),
      p("Subtract the total to obtain change.", "اطرح التكلفة للحصول على الباقي.")
    ]
  },
  loops: {
    file: "distance.py",
    title: p("Follow a lift between floors", "تتبّع مصعداً بين الطوابق"),
    source: "floor = 2\nfor move in [3, -1, -2]:\n    floor = floor + move\n    print(floor)",
    output: "5\n4\n2",
    explanation: p("The minus sign before a number means a downward move here. Printing inside the loop preserves the route. Reporting the final floor alone would make this trip look like a stationary lift.", "تعني إشارة السالب قبل العدد هنا نزولاً. تحفظ الطباعة داخل الحلقة مسار الرحلة، ولو عرضنا الطابق الأخير وحده لبدا المصعد ساكناً."),
    notes: [
      p("Start on floor two.", "ابدأ من الطابق الثاني."),
      p("Take each change in order. The entries are distances, not destinations.", "خذ التغيّرات بالترتيب. تمثّل القيم مسافات الحركة ولا تحدّد طوابق الوصول."),
      p("Add a signed distance to the last position.", "أضف المسافة بإشارتها إلى الموضع السابق."),
      p("Display the updated position on every visit.", "اعرض الموضع الجديد عند كلّ توقّف.")
    ]
  },
  dictionaries: {
    file: "stock.py",
    title: p("Reconcile deliveries and sales", "طابق التوريدات والمبيعات"),
    source: 'stock = {"pen": 4}\nfor item in ["pen", "pad", "pen"]:\n    stock[item] = stock.get(item, 0) + 1\nstock["pen"] = stock["pen"] - 2\nprint(stock["pen"], stock["pad"])',
    output: "4 1",
    explanation: p("A count can return to its old value even after several changes. Keep the delivery list if a colleague must explain how four pens became six and then four again.", "قد يعود العدّاد إلى قيمته الأولى بعد عدّة تغييرات. احتفظ بقائمة التوريدات لتستطيع شرح كيف أصبحت الأقلام الأربعة ستّة ثم عادت أربعة."),
    notes: [
      p("Begin with known inventory.", "ابدأ بالمخزون المعروف."),
      p("Each occurrence is one delivery.", "كل ظهور لصنف يمثّل توريد قطعة."),
      p("Only the new pad needs the zero fallback.", "الدفتر الجديد وحده يحتاج إلى الصفر الافتراضي."),
      p("Subtract the two pens sold after delivery.", "اطرح القلمين المباعين بعد التوريد."),
      p("Use a fixed reporting order.", "اعرض الصنفين بترتيب محدّد.")
    ]
  },
  exceptions: {
    file: "line-errors.py",
    title: p("Retain the position of bad data", "احتفظ بموضع البيانات غير الصالحة"),
    source: 'total = 0\nfor i, text in enumerate(["4", "-", "2"]):\n    try:\n        value = int(text)\n    except ValueError:\n        print("reject", i + 1)\n    else:\n        total = total + value\nprint(total)',
    output: "reject 2\n6",
    explanation: p("A conversion that raises an exception leaves the old binding intact. Move the addition outside else on paper. You would reuse four for the dash and obtain ten. Put the dash first and there is no previous value to reuse.", "إذا أثار التحويل استثناءً بقي الارتباط السابق. تخيّل نقل الجمع خارج else. ستضيف أربعة مرّة أخرى عند الشرطة وتحصل على عشرة. ضع الشرطة أوّلاً فلن توجد قيمة سابقة أصلاً."),
    notes: [
      p("Start with no accepted values.", "ابدأ دون قيم مقبولة."),
      p("Pair a zero-based index with each token.", "اربط كل نص بفهرس يبدأ من صفر."),
      p("Keep the protected operation small.", "احصر العملية التي قد تفشل."),
      p("Only successful conversion binds value.", "لا يرتبط الاسم بالقيمة الجديدة إلا عند نجاح التحويل."),
      p("Catch just the conversion error.", "عالج خطأ التحويل وحده."),
      p("Convert to a human line number.", "حوّل الفهرس إلى رقم سطر يبدأ بواحد."),
      p("Enter only on success.", "ادخل فقط عند النجاح."),
      p("Add the new value once.", "أضف القيمة الجديدة مرّة واحدة."),
      p("Report the sum after the loop.", "اعرض المجموع بعد انتهاء الحلقة.")
    ]
  },
  objects: {
    file: "meter.py",
    title: p("Compute a change since the last reading", "احسب التغيّر منذ القراءة السابقة"),
    source: "class Meter:\n    def __init__(self, start):\n        self.last = start\n    def change(self, now):\n        delta = now - self.last\n        self.last = now\n        return delta\nm = Meter(12)\nprint(m.change(15), m.change(14))",
    output: "3 -1",
    explanation: p("A meter needs one persistent reading. The temporary difference belongs to a single call. Updating last before subtracting would erase the evidence of a change.", "يحتاج المقياس إلى قراءة تبقى بين الاستدعاءات. أمّا الفرق المؤقّت فيخصّ استدعاءً واحداً. تحديث القراءة السابقة قبل الطرح يمحو أثر التغيّر."),
    notes: [
      p("Name a new kind of object.", "سمّ نوعاً جديداً من الكائنات."),
      p("Receive the initial reading.", "استقبل القراءة الأولى."),
      p("Remember it on this meter.", "احفظها في هذا المقياس."),
      p("Receive one later reading.", "استقبل قراءة لاحقة."),
      p("Use the previous baseline.", "استعمل خط الأساس السابق."),
      p("Advance the baseline.", "حدّث خط الأساس."),
      p("Return the difference already computed.", "أعد الفرق الذي حُسب مسبقاً."),
      p("Initialize at twelve.", "ابدأ من اثني عشر."),
      p("Calls run left to right. The second starts from fifteen.", "يجري الاستدعاءان من اليسار إلى اليمين. يبدأ الثاني من خمسة عشر.")
    ]
  },
  bytes: {
    file: "sensor.py",
    title: p("Read a signed thermometer", "اقرأ مقياس حرارة يقبل قيماً سالبة"),
    source: 'raw = bytes([254, 255])\nprint(int.from_bytes(raw, "little"))\nprint(int.from_bytes(raw, "little", signed=True))',
    output: "65534\n-2",
    explanation: p("In this signed two-byte format the highest bit carries negative weight. For patterns at or above 32768, subtract 65536 from the unsigned value. The bytes are identical. Check the instrument specification before deciding which result to report.", "في هذه الصيغة ذات البايتين والإشارة يكون وزن البت الأعلى سالباً. إذا بلغت القيمة غير الموقّعة 32768 أو أكثر فاطرح منها 65536. البايتان لم يتغيّرا. راجع مواصفات الجهاز قبل اختيار النتيجة."),
    notes: [
      p("The lower byte arrives first.", "يصل البايت الأقل وزناً أوّلاً."),
      p("Compute 254 plus 255 groups of 256.", "احسب 254 مضافة إلى 255 مجموعة من 256."),
      p("The named option signed requests two’s complement interpretation.", "يطلب الخيار المسمّى signed تفسير العدد بصيغة المتمّم الثنائي.")
    ]
  },
  "compare-captures": {
    file: "changes.py",
    title: p("Keep every changed position", "احتفظ بكل موضع تغيّر"),
    source: 'old = bytes([3, 7, 2, 8])\nnew = bytes([3, 8, 2, 7])\nchanges = []\nif len(old) == len(new):\n    for i in range(len(old)):\n        if old[i] != new[i]:\n            changes.append(i)\n    print(changes)\nelse:\n    print("different lengths")',
    output: "[1, 3]",
    explanation: p("These two samples are already validated. A swap preserves both the sum and the length. The offsets expose it. For a real report, retain both originals and do not infer who made the change from the offsets.", "تحقّقنا مسبقاً من صلاحية العيّنتين. يحافظ التبديل على المجموع والطول لكن الإزاحات تكشفه. احتفظ بالأصلين في تقريرك ولا تستنتج هوية من أجرى التغيير من الإزاحات."),
    notes: [
      p("Keep the baseline.", "احتفظ بالمرجع."),
      p("Exchange the two end readings.", "بدّل القراءتين الطرفيّتين."),
      p("Start with no differences.", "ابدأ بقائمة فروق فارغة."),
      p("Require a common extent.", "اشترط تساوي الطولين."),
      p("Include the header in the coordinate system.", "احسب الترويسة ضمن الإزاحات."),
      p("Compare corresponding bytes.", "قارن البايتين المتناظرين."),
      p("Store the offset once.", "سجّل الإزاحة مرّة واحدة."),
      p("Report after the entire scan.", "أبلغ بعد اكتمال الفحص."),
      p("Handle unequal lengths separately.", "عالج اختلاف الطول على حدة."),
      p("Avoid indexing past the shorter sample.", "تجنّب تجاوز العيّنة الأقصر.")
    ]
  }
};
