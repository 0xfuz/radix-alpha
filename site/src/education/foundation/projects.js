import { pair as p } from "./chapter.js";
// Keyed by the final reading so the same brief follows the learner into the IDE.
export const projects = {
  operators: {
    title: p("A ticket desk receipt", "إيصال مكتب التذاكر"),
    recap: p("Start with a requirement. Choose names for the inputs, keep numbers separate from labels and decide what each output line should mean. Explain why a calculation is correct before relying on its display.", "ابدأ بمطلب واضح. سمِّ المدخلات وافصل الأعداد عن التسميات وحدّد معنى كل سطر ناتج. فسّر صحة الحساب قبل الاعتماد على عرضه."),
    brief: p("The desk sells full tickets for 120 and child tickets for 70, in whole units. Set the two quantities and a quoted desk code at the top. Print the original code, total tickets and total charge on one line. Leave a comment explaining why the code must keep its leading zeros.", "يبيع المكتب التذكرة الكاملة بسعر 120 وتذكرة الطفل بسعر 70 بوحدات صحيحة. عيّن العددين ورمز المكتب بين علامتَي اقتباس في البداية. اطبع الرمز الأصلي ومجموع التذاكر والتكلفة في سطر واحد. اشرح بتعليق سبب الحفاظ على أصفار الرمز الأولى."),
    checks: [
      [
        '"007", 2, 1',
        "007 3 310"
      ],
      [
        '"010", 0, 3',
        "010 3 210"
      ],
      [
        '"031", 0, 0',
        "031 0 0"
      ]
    ],
    hints: [
      p("Start with one ticket of each kind. Keep prices separate from quantities.", "ابدأ بتذكرة من كل نوع. افصل الأسعار عن الكميات."),
      p("Calculate each subtotal with multiplication. Add only amounts measured in the same units.", "احسب تكلفة كل فئة بالضرب. اجمع فقط مقادير بالوحدات نفسها.")
    ],
    review: p("Change one price. Only the charge should change. If the desk code changes, trace which name supplied the first output.", "غيّر سعراً واحداً. يجب أن تتغيّر التكلفة وحدها. إذا تغيّر الرمز فتتبّع الاسم الذي قدّم أوّل مخرج.")
  },
  iteration: {
    title: p("A packing planner", "مخطّط تعبئة"),
    recap: p("A comparison chooses a path. A loop repeats that decision. A total carried between passes describes only the items already processed. A position in the original list is different from the number accepted.", "تختار المقارنة مساراً وتكرّر الحلقة القرار. يصف المجموع المتراكم العناصر المعالجة فقط. يختلف الموضع في القائمة الأصلية عن عدد العناصر المقبولة."),
    brief: p("Each positive order needs its own boxes of five items. Reject zero or negative orders. Display the number accepted, the total boxes required and the rejected count. A partially filled box cannot be shared between customers.", "يحتاج كل طلب موجب إلى صناديق خاصة به تسع خمسة عناصر. ارفض الصفر والأعداد السالبة. اعرض عدد الطلبات المقبولة وإجمالي الصناديق وعدد الطلبات المرفوضة. لا يجوز أن يتشارك زبونان صندوقاً غير ممتلئ."),
    checks: [
      [
        "[1, 4]",
        "2 2 0"
      ],
      [
        "[5, 6, 0, -1]",
        "2 3 2"
      ],
      [
        "[]",
        "0 0 0"
      ]
    ],
    hints: [
      p("Start every counter outside the loop. Decide whether an order is valid before counting boxes.", "هيّئ العدّادات خارج الحلقة. افحص صلاحية الطلب قبل عدّ الصناديق."),
      p("For a positive order, divide into groups of five. Count one extra box if the remainder is nonzero.", "قسّم الطلب الموجب إلى خماسيّات. احسب صندوقاً إضافياً عندما لا يساوي الباقي صفراً.")
    ],
    review: p("Combining all items first gives the wrong answer for the first case. Explain why the order boundary matters.", "يعطي جمع العناصر كلها أولاً نتيجة خاطئة في الحالة الأولى. فسّر أهمية فصل الطلبات.")
  },
  arguments: {
    title: p("A lending register", "سجلّ إعارة"),
    recap: p("Lists preserve order, sets answer membership questions and dictionaries connect keys to values. A function boundary does not copy a list. Decide whether a caller should observe edits.", "تحفظ القوائم الترتيب وتختبر المجموعات العضوية وتربط القواميس المفاتيح بالقيم. لا تنسخ الدالة قائمة لمجرّد تمريرها. قرّر هل ينبغي للمستدعي رؤية التعديلات."),
    brief: p("Write a function that accepts pairs of reader and book names. Count distinct readers and distinct loans. A repeated pair does not add a loan. The same book with a different reader does. Return both counts as a tuple without changing the input.", "اكتب دالة تقبل أزواجاً من اسم القارئ والكتاب. احسب عدد القرّاء المختلفين والإعارات المختلفة. لا يُضيف تكرار الزوج إعارةً بينما يُحسب الكتاب ذاته مع قارئ آخر. أعد العددين كزوج دون تعديل المدخل."),
    checks: [
      [
        '[("A","X"),("A","X"),("B","X")]',
        "(2, 2)"
      ],
      [
        '[("A","X"),("A","Y")]',
        "(1, 2)"
      ],
      [
        "[]",
        "(0, 0)"
      ]
    ],
    hints: [
      p("Write down the two different meanings of duplicate.", "دوّن المعنيين المختلفين للتكرار."),
      p("A pair of strings can be an element in a set. Store the entire pair for one count and only the reader for the other.", "يمكن أن يكون زوج نصّين عنصراً في مجموعة. احتفظ بالزوج كله لعدّ وبالقارئ وحده للعدّ الآخر.")
    ],
    review: p("Call the function twice with different batches. A result that grows across calls can expose shared state.", "استدعِ الدالة مرّتين بدفعتين مختلفتين. إذا تراكمت النتائج بين الاستدعاءات فابحث عن حالة مشتركة.")
  },
  debugging: {
    title: p("Import a log without losing errors", "اقرأ سجلّاً دون فقد الأخطاء"),
    recap: p("Keep input, decisions and reporting separate. Catch expected conversion errors narrowly. Initialize mutable state per instance. Keep a failing example so you can check a repair later.", "افصل الإدخال والقرار والتقرير. عالج أخطاء التحويل المتوقّعة في أضيق نطاق. هيّئ الحالة القابلة للتعديل لكل نسخة. احتفظ بمثال فاشل لفحص الإصلاح لاحقاً."),
    brief: p("Write a Report class with a total and a list of rejected line numbers starting at one. Accept each line if int can convert it and the value is nonnegative. Read an in-memory text stream, then print the sum and rejected positions. Keep printing outside the class.", "صمّم صنف Report يحفظ المجموع وقائمة أرقام الأسطر المرفوضة بدءاً من واحد. اقبل السطر إن نجح تحويله باستخدام int وكانت القيمة غير سالبة. اقرأ دفقاً نصياً في الذاكرة ثم اطبع المجموع والمواضع المرفوضة. أبقِ الطباعة خارج الصنف."),
    checks: [
      [
        '"2\\n-\\n0\\n3"',
        "5 [2]"
      ],
      [
        '"\\n-2\\n8"',
        "8 [1, 2]"
      ],
      [
        '""',
        "0 []"
      ]
    ],
    hints: [
      p("Pass the position and text to one method. Add one to the index from enumerate.", "مرّر الموضع والنص لطريقة واحدة. أضف واحداً إلى فهرس enumerate."),
      p("Handle ValueError before checking the sign. Make a fresh Report for each test.", "عالج ValueError قبل اختبار الإشارة. أنشئ Report جديداً لكل حالة.")
    ],
    review: p("Run an empty batch after a bad one. Confirm that zero is accepted and that the empty report inherits no rejected positions.", "جرّب دفعة فارغة بعد أخرى فيها أخطاء. تأكّد من قبول الصفر ومن عدم انتقال مواضع الرفض إلى التقرير الفارغ.")
  },
  buffer: {
    title: p("A two-byte status reader", "قارئ حالة من بايتين"),
    recap: p("A byte has eight bits. Byte order gives each byte its weight in a number. A mask selects a bit. Preserve the original before modifying a buffer.", "يضم البايت ثمانية بتّات. يحدّد الترتيب وزن كل بايت في العدد. يختار القناع بتّاً. احتفظ بالأصل قبل تعديل المخزن."),
    brief: p("Accept two bytes in little-endian order. Print the unsigned number, whether bit 2 is set, and the hex of a copy with bit 0 set. Preserve the input. Report SIZE for every other length.", "اقبل بايتين بالترتيب الصغير. اطبع العدد غير الموقّع وحالة البتّ 2 والتمثيل الستّ عشري لنسخة ضُبط فيها البتّ صفر. احفظ المدخل وأعلن SIZE لأي طول آخر."),
    checks: [
      [
        "bytes([4, 1])",
        "260 True 0501"
      ],
      [
        "bytes([1, 0])",
        "1 False 0100"
      ],
      [
        "bytes([4])",
        "SIZE"
      ]
    ],
    hints: [
      p("Compute both observations before editing the copy.", "احسب الملاحظتين قبل تعديل النسخة."),
      p("Position zero in the buffer holds the low byte. A mask of 1 sets its lowest bit with OR.", "يحوي الموضع صفر البايت الأدنى. يضبط قناع قيمته 1 أدنى بتّ باستخدام OR.")
    ],
    review: p("Swap the two input bytes. Explain why the number and the selected bit may both change.", "بدّل البايتين وفسّر لماذا قد يتغيّر العدد والبتّ المختار معاً.")
  },
  batch: {
    title: p("A version-aware record summary", "ملخّص سجلات يراعي الإصدار"),
    recap: p("Read a header only after checking its size. A valid layout does not confirm the version or length. Keep an outcome for every item in a batch.", "اقرأ الترويسة بعد فحص حجمها. لا يؤكّد سلامة التخطيط صحة الإصدار أو الطول. احتفظ بنتيجة لكل عنصر في الدفعة."),
    brief: p("Classify each record under the three-byte <BH format as SHORT, VERSION, LENGTH or OK, in that order of checks. Only version 1 is supported. Use exactly the declared number of payload bytes. Preserve the original position with every status.", "صنّف كل سجل بصيغة <BH ذات الترويسة الثلاثية إلى SHORT أو VERSION أو LENGTH أو OK بترتيب الفحص هذا. لا يُدعَم إلا الإصدار 1. اشترط طول بيانات يساوي المعلَن تماماً. احفظ الموضع الأصلي مع كل حالة."),
    checks: [
      [
        "bytes([1, 0])",
        "SHORT"
      ],
      [
        "bytes([2, 3, 0])",
        "VERSION"
      ],
      [
        "bytes([1, 0, 0, 9])",
        "LENGTH"
      ],
      [
        "bytes([1, 1, 0, 9])",
        "OK"
      ]
    ],
    hints: [
      p("Separate a function for one record from the loop that numbers the batch.", "افصل دالة السجل الواحد عن حلقة ترقيم الدفعة."),
      p("Subtract header.size only after checking that the header exists.", "اطرح header.size بعد التحقّق من وجود الترويسة.")
    ],
    review: p("Explain why the second sample is a version error even though the byte count also looks wrong.", "اشرح سبب تصنيف العيّنة الثانية كخطأ إصدار رغم أن عدد البايتات يبدو خاطئاً أيضاً.")
  },
  controls: {
    title: p("Deliver a reproducible comparison", "قدّم مقارنة يمكن تكرارها"),
    recap: p("Validate each input before comparing. Keep the original bytes, reproduce known differences and describe exactly what a pass means.", "تحقّق من كل مدخل قبل المقارنة. احتفظ بالبايتات الأصلية وأعد إنتاج الفروق المعروفة واذكر بدقة ما يعنيه النجاح."),
    brief: p("Return to the one-byte length format. Build a comparison that reports INVALID if either record fails validation, then SIZE for unequal lengths, SAME for equality, otherwise the first differing absolute offset counted from zero. Write a short usage note with inputs, expectations, observed output and one limitation.", "عُد لصيغة الطول ذات البايت الواحد. أعِد INVALID إن فشل التحقّق من أحد السجلّين ثم SIZE لاختلاف الطولين وSAME للتطابق وإلّا الإزاحة المطلقة لأوّل فرق بدءاً من صفر. اكتب ملاحظة استخدام تشمل المدخلات والتوقّعات والمشاهدات وقيداً واحداً."),
    checks: [
      [
        "[2,4,7] / [2,4,8]",
        "2"
      ],
      [
        "[0] / [0]",
        "SAME"
      ],
      [
        "[] / []",
        "INVALID"
      ],
      [
        "[0] / [1,7]",
        "SIZE"
      ]
    ],
    hints: [
      p("Each list represents bytes. Two empty inputs compare equal but neither has a header.", "تمثّل كل قائمة بايتات. يتطابق المدخلان الفارغان لكن لا ترويسة لأيّ منهما."),
      p("Write one function per decision. Add an equal-sum swapped pair to the checks.", "اكتب دالة لكل قرار. أضف حالة تبديل تحافظ على المجموع.")
    ],
    review: p("Keep the case that failed before your repair. State why matching bytes alone cannot show how or when the records were collected.", "احتفظ بالحالة التي فشلت قبل التصحيح. اشرح لماذا لا يكشف تطابق البايتات وحده كيف جُمعت السجلّات أو متى.")
  }
};
