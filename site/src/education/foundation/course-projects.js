import { projects } from "./projects.js";
import { cBook, cParts } from "./c-course.js";
import { pair as p } from "./chapter.js";
export const further = {
  operators: p("Add a fixed booking charge per order. Show it separately and explain whether an empty order should incur it.", "أضف رسماً ثابتاً لكل طلب واعرضه منفصلاً. وضّح هل يستحقّ الطلب الفارغ رسماً."),
  iteration: p("Report the unused capacity per customer. Check that unused places plus packed items equal five times the dispatched boxes.", "اعرض السعة غير المستعملة لكل زبون وتحقّق من أن مجموع الشواغر والعناصر يساوي خمسة أمثال عدد الصناديق المرسلة."),
  arguments: p("List the books for each reader in first-loan order. Explain where preserving order matters and where using a set is safe.", "اسرد كتب كل قارئ بترتيب الإعارة الأولى. فسّر أين يهمّ الترتيب وأين يصلح استخدام مجموعة."),
  debugging: p("Process two streams with separate reports. Swap their order and check that neither inherits the other’s total.", "عالج مجريين بتقريرين مستقلّين واعكس الترتيب وتحقّق من عدم انتقال المجموع بينهما."),
  buffer: p("Also report the signed interpretation. Choose two neighboring inputs on opposite sides of the sign boundary.", "اعرض التفسير بإشارة أيضاً واختر مدخلين متجاورين على جانبي حدّ الإشارة."),
  batch: p("Track rejected offsets per category. Confirm that no position is counted twice, even when more than one check fails.", "سجّل مواضع الرفض حسب الفئة وتأكّد من عدم عدّ أيّ موضع مرّتين حتى مع فشل أكثر من فحص."),
  controls: p("Add a mode that reports every differing position. Compare a swap and a single edit, retaining both inputs and the precise comparison rule.", "أضف وضعاً يسجّل كل مواضع الاختلاف. قارن تبديلاً بتعديل واحد واحتفظ بالمدخلين وقاعدة المقارنة الدقيقة.")
};
const tasks = [
  {
    title: p("A venue sign", "لوحة قاعة"),
    brief: p("Store a fixed capacity of 30 and an occupied count from 0 to 30. Print the remaining places and capacity on one line. Give the counts descriptive names.", "خزّن سعة ثابتة قدرها 30 وعدد الحاضرين بين 0 و30. اطبع الشواغر ثم السعة في سطر واحد. اختر أسماء واضحة."),
    checks: [
      [
        "12",
        "18 30"
      ],
      [
        "30",
        "0 30"
      ],
      [
        "0",
        "30 30"
      ]
    ],
    hints: [
      p("Keep the capacity constant.", "ثبّت السعة."),
      p("Match each int to a %d.", "طابق كل int مع ‎%d‎.")
    ],
    review: p("Explain how to recover occupancy from your output.", "اشرح كيف تستعيد عدد الحاضرين من الناتج.")
  },
  {
    title: p("A single-digit ticket roll", "شريط تذاكر من رقم واحد"),
    brief: p("Read one character. For a digit d print the sum of ticket numbers 1 through d. Print INVALID for a nondigit or unavailable input. Zero tickets sum to zero.", "اقرأ محرفاً واحداً. إذا كان رقماً فاطبع مجموع أرقام التذاكر من 1 إليه. اطبع INVALID لغياب المدخل أو لغير الأرقام. مجموع صفر تذاكر صفر."),
    checks: [
      [
        "4",
        "10"
      ],
      [
        "0",
        "0"
      ],
      [
        "Z",
        "INVALID"
      ]
    ],
    hints: [
      p("Keep the input as int until it passes both bounds.", "احتفظ بنوع int حتى ينجح فحص الحدّين."),
      p("Subtract the code for zero before counting.", "اطرح رمز الصفر قبل العدّ.")
    ],
    review: p("Why is the largest possible sum safe in int?", "لماذا يتّسع int لأكبر مجموع ممكن؟")
  },
  {
    title: p("Normalize a dial", "اضبط تدريج مؤشّر"),
    brief: p("Write a function that receives a pointer to an int and replaces values below zero with zero and above nine with nine. Apply it to every member of an array. Print the final readings.", "اكتب دالة تستقبل مؤشّراً إلى int وتستبدل ما دون الصفر بصفر وما فوق التسعة بتسعة. طبّقها على كل عنصر في مصفوفة واطبع النتائج."),
    checks: [
      [
        "-1 4 12",
        "0 4 9"
      ],
      [
        "0 9",
        "0 9"
      ],
      [
        "3",
        "3"
      ]
    ],
    hints: [
      p("Take the address of one indexed element.", "خذ عنوان عنصر واحد بالفهرس."),
      p("Use *p on the left when assigning.", "استخدم ‎*p‎ في يسار الإسناد.")
    ],
    review: p("Show why passing a copy of the reading would fail.", "اشرح لماذا يفشل تمرير نسخة من القراءة.")
  },
  {
    title: p("Count a binary sample", "عُدّ عناصر عيّنة ثنائية"),
    brief: p("Write a sample to a temporary file. Allocate eight bytes, read up to eight and count zeros among received bytes. Print received and zero counts. Release resources on every path.", "اكتب عيّنة في ملف مؤقّت. احجز ثمانية بايتات واقرأ ثمانية على الأكثر وعدّ الأصفار فيما وصل. اطبع عدد المستلم والأصفار وحرّر الموارد على كل مسار."),
    checks: [
      [
        "00 03 00",
        "3 2"
      ],
      [
        "FF",
        "1 0"
      ],
      [
        "00 00",
        "2 2"
      ]
    ],
    hints: [
      p("The sample bytes are hexadecimal. A zero here is data.", "البايتات ست عشرية والصفر بيانات."),
      p("Use fread with element size one.", "استخدم fread بحجم عنصر واحد.")
    ],
    review: p("List every return path after opening the stream and who owns the allocation.", "عدّد مسارات العودة بعد الفتح وحدّد مالك الحجز.")
  },
  {
    title: p("A checked lookup", "بحث مشروط بالحدود"),
    brief: p("For the fixed array 6, 7, 8 write a function accepting an int index. Return the reading or minus one for any invalid index. Keep the comparison separate from the load.", "اكتب دالة للفهرس من نوع int والمصفوفة الثابتة 6 و7 و8. أعد القراءة أو سالب واحد لكل فهرس غير صالح. افصل المقارنة عن القراءة."),
    checks: [
      [
        "-1",
        "-1"
      ],
      [
        "0",
        "6"
      ],
      [
        "2",
        "8"
      ],
      [
        "3",
        "-1"
      ]
    ],
    hints: [
      p("Return before indexing on failure.", "عد قبل الفهرسة عند الفشل."),
      p("Check the first excluded index explicitly.", "افحص أوّل فهرس مستبعد صراحةً.")
    ],
    review: p("Explain why a sentinel of minus one depends on this data range.", "اشرح اعتماد اختيار سالب واحد على مدى البيانات.")
  },
  {
    title: p("A repeatable record audit", "مراجعة سجل قابلة للتكرار"),
    brief: p("Validate one length-prefixed record with no trailing bytes. For valid records sum the payload with an unsigned long and print it using %lu. Otherwise print INVALID. Write down a counterexample to accepting any longer buffer.", "تحقّق من سجل يبدأ بطول ولا يقبل زيادة. اجمع الحمولة الصالحة في unsigned long واطبعها باستخدام ‎%lu‎ وإلا اطبع INVALID. اكتب مثالاً مضاداً لقبول أيّ مخزن أطول."),
    checks: [
      [
        "02 03 04",
        "7"
      ],
      [
        "00",
        "0"
      ],
      [
        "02 01",
        "INVALID"
      ],
      [
        "01 01 02",
        "INVALID"
      ]
    ],
    hints: [
      p("The test inputs are hexadecimal bytes. Validate before summing.", "المدخلات بايتات ست عشرية. افحص الصلاحية قبل الجمع."),
      p("Begin summing at index one.", "ابدأ الجمع من الفهرس واحد.")
    ],
    review: p("Compare your rules with the Python record reader. Explain one difference between a C pointer and Python bytes.", "قارن قواعدك بقارئ بايثون. اشرح فرقاً بين مؤشّر C وbytes في بايثون.")
  }
];
export const briefs = {
  ...projects
};
cParts.forEach((chapter, i)=>{
  const last = chapter.items.at(-1);
  briefs[last.id] = {
    ...tasks[i],
    recap: chapter.items.map((r)=>r.summary).reduce((a, b)=>p(a[0] + " " + b[0], a[1] + " " + b[1]))
  };
});
export const projectFile = (id)=>id + "-project." + (cBook.has(id) ? "c" : "py");
