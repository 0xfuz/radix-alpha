import { pair as p } from "./model.js";
import { fieldTraces } from "./field-traces.js";
const statement = p("Action", "الفعل"), emitted = p("Output so far", "المخرجات حتى الآن");
const write = {
  title: p("Follow the output one instruction at a time", "تتبّع المخرج تعليمة بعد أخرى"),
  columns: [
    statement,
    emitted
  ],
  rows: [
    [
      "—",
      "∅"
    ],
    [
      'print("open")',
      "open"
    ],
    [
      'print("done")',
      "open → done"
    ]
  ],
  notes: [
    p("∅ denotes an empty record before the first instruction.", "ترمز ∅ إلى سجل فارغ قبل التعليمة الأولى."),
    p("The first instruction appends one line.", "تضيف التعليمة الأولى سطراً."),
    p("The second line follows the first; it does not erase it.", "يتبع السطر الثاني الأول ولا يمحوه.")
  ]
};
const bindings = {
  title: p("Inspect two name bindings over time", "فحص ارتباطَي اسمين عبر الزمن"),
  columns: [
    statement,
    p("current", "current"),
    p("saved", "saved")
  ],
  rows: [
    [
      "current = 5",
      "5",
      "—"
    ],
    [
      "saved = current",
      "5",
      "5"
    ],
    [
      "current = 8",
      "8",
      "5"
    ]
  ],
  notes: [
    p("The dash denotes a name with no binding yet.", "تدل الشرطة على اسم لم يرتبط بعد."),
    p("Both names now designate the same integer.", "يدلّ الاسمان الآن على العدد نفسه."),
    p("Only current acquired the new binding.", "حصل current وحده على الارتباط الجديد.")
  ]
};
const loop = {
  title: p("Trace the accumulator across visits", "تتبّع المجمّع عبر الزيارات"),
  columns: [
    p("Visited item", "العنصر المُزار"),
    p("Previous total", "المجموع السابق"),
    p("New total", "المجموع الجديد")
  ],
  rows: [
    [
      "—",
      "—",
      "0"
    ],
    [
      "2",
      "0",
      "2"
    ],
    [
      "3",
      "2",
      "5"
    ]
  ],
  notes: [
    p("Initialize before visiting the list [2, 3].", "هيّئ قبل زيارة القائمة [2, 3]."),
    p("Add the first item. Save the result for the next visit.", "أضف العنصر الأول واحفظ النتيجة للزيارة التالية."),
    p("After the final item, the accumulated result is five.", "بعد العنصر الأخير تكون النتيجة المجمّعة خمسة.")
  ]
};
const call = {
  title: p("Trace a call and its return", "تتبّع الاستدعاء والإرجاع"),
  columns: [
    statement,
    p("Caller n", "n لدى المستدعي"),
    p("Local n", "n المحلية"),
    p("Returned value", "القيمة المعادة")
  ],
  rows: [
    [
      "n = 4",
      "4",
      "—",
      "—"
    ],
    [
      "next_count(n)",
      "4",
      "4",
      "—"
    ],
    [
      "return n + 1",
      "4",
      "—",
      "5"
    ]
  ],
  notes: [
    p("The caller has a binding; the function is idle.", "للمستدعي ارتباط والدالة غير نشطة."),
    p("The call binds its parameter to four in a new local namespace.", "يربط الاستدعاء وسيطه بأربعة في فضاء محلي جديد."),
    p("The caller receives five and retains its original binding.", "يستقبل المستدعي خمسة ويحتفظ بارتباطه الأصلي.")
  ]
};
const file = {
  title: p("Inspect the text stream position", "فحص موضع القراءة في الملف النصي"),
  columns: [
    statement,
    p("Characters left to read", "المحارف المتبقية للقراءة"),
    p("Return length", "طول النص المعاد")
  ],
  rows: [
    [
      "open",
      "5",
      "—"
    ],
    [
      "read()",
      "0",
      "5"
    ],
    [
      "read()",
      "0",
      "0"
    ]
  ],
  notes: [
    p("The fixture contains east and a newline.", "تحوي العيّنة east ومحرف نهاية سطر."),
    p("The first read consumes the remaining five characters.", "تستهلك القراءة الأولى المحارف الخمسة المتبقية."),
    p("A second read at end-of-file returns empty text.", "تعيد قراءة ثانية عند نهاية الملف نصاً فارغاً.")
  ]
};
const arr = {
  title: p("Map an initializer to array slots", "مطابقة القيم الابتدائية بمواضع المصفوفة"),
  columns: [
    p("Element index", "فهرس العنصر"),
    p("Initializer", "القيمة الابتدائية"),
    p("Stored byte (hex)", "البايت المخزّن (ست عشري)")
  ],
  rows: [
    [
      "0",
      "1",
      "01"
    ],
    [
      "1",
      "8",
      "08"
    ],
    [
      "2",
      "3",
      "03"
    ]
  ],
  notes: [
    p("The first element begins at the start of the array.", "يبدأ العنصر الأول عند بداية المصفوفة."),
    p("Each unsigned char occupies one byte.", "يشغل كل unsigned char بايتاً واحداً."),
    p("Reading in index order reconstructs the initializer list.", "تعيد القراءة بترتيب الفهارس بناء قائمة القيم الابتدائية.")
  ]
};
export const walkthroughs = {
  ...fieldTraces,
  "learn-execution": write,
  "learn-run": write,
  "learn-binding": bindings,
  "learn-for": loop,
  "learn-scope": call,
  "learn-file": file,
  "learn-c-build": arr
};
