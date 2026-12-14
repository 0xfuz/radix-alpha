import { pair as p } from "./chapter.js";
export function walkthrough(kind, alternate) {
  const frames = [];
  function step(node, note, state = {}, output = "", line = node) {
    frames.push({
      node,
      note,
      state,
      output,
      line
    });
  }
  step(-1, p("Ready. Follow one change at a time.", "ابدأ بتتبّع تغيّر واحد في كل خطوة."));
  if (kind === "programming") {
    const marks = alternate ? 0 : 3;
    const nodes = [
      p("Start at zero", "ابدأ من الصفر"),
      p("Count a mark", "عُدّ علامة"),
      p("Show the count", "اعرض العدد")
    ];
    step(0, p("First remember zero. The count has a value even if the sheet is empty.", "احفظ الصفر أولاً. للعدد قيمة ابتدائية حتى حين تكون الورقة فارغة."), {
      count: "0"
    });
    for(let i = 1; i <= marks; i++){
      step(1, p("Read one previously uncounted mark, then increase the count by one.", "اقرأ علامة واحدة لم تُعَدّ بعد، ثم زِد العدد واحداً."), {
        count: String(i)
      });
    }
    step(2, p("No marks remain to count. The displayed result is the final count.", "لم تبقَ علامات تنتظر العدّ. النتيجة المعروضة هي العدد النهائي."), {
      count: String(marks)
    }, String(marks));
    return {
      nodes,
      lines: [],
      frames
    };
  }
  if (kind === "indentation") {
    const nodes = [
      p("Test condition", "اختبر الشرط"),
      p("Inside the block", "داخل الكتلة"),
      p("After the block", "بعد الكتلة")
    ];
    step(0, alternate ? p("False sends control directly to the line after the indented block.", "ينقل False التنفيذ مباشرةً إلى السطر بعد الكتلة المزاحة.") : p("True sends control into the indented block.", "ينقل True التنفيذ إلى داخل الكتلة المزاحة."));
    if (!alternate) {
      step(1, p("The indented call displays Inside.", "يعرض الاستدعاء المُزاح كلمة Inside."), {}, "Inside");
    }
    step(2, p("Both paths reach this line. Previous output stays visible.", "يصل المساران إلى هذا السطر. ويبقى ما عُرض سابقاً مرئياً."), {}, alternate ? "After" : "Inside\nAfter");
    return {
      nodes,
      lines: [
        "if " + (alternate ? "False" : "True") + ":",
        '    print("Inside")',
        'print("After")'
      ],
      frames
    };
  }
  const start = alternate ? "7" : "3";
  if (kind === "operators") {
    const sum = String(Number(start) + 2);
    const nodes = [
      p("Start count", "عيّن البداية"),
      p("Read count", "اقرأ العدد"),
      p("Add two", "أضف اثنين"),
      p("Reassign", "حدّث الاسم"),
      p("Display", "اعرض")
    ];
    const lines = [
      "count = " + start,
      "count = count + 2",
      "print(count)"
    ];
    step(0, p("Give count its starting value. Assignment alone displays nothing.", "اربط count بقيمته الابتدائية. لا يُظهر الإسناد شيئاً على الشاشة."), {
      count: start
    });
    step(1, p("Read the name on the right of =. It still means " + start + ". Without the first line, this lookup would fail with NameError.", "اقرأ الاسم على يمين علامة الإسناد. ما زالت قيمته " + start + ". لو حذفنا السطر الأول لفشل البحث عن الاسم وظهر الخطأ NameError."), {
      count: start
    });
    step(2, p(start + " + 2 gives " + sum + ". This is the result of the expression. The name count still refers to " + start + ".", "ناتج جمع " + start + " و٢ هو " + sum + ". هذه قيمة التعبير، وما زال الاسم count يشير إلى " + start + "."), {
      count: start
    }, "", 1);
    step(3, p("Now bind the name on the left to " + sum + ". Only this step changes which value the next line will read.", "الآن اربط الاسم على اليسار بالقيمة " + sum + ". في هذه الخطوة فقط تتغيّر القيمة التي سيقرؤها السطر التالي."), {
      count: sum
    }, "", 1);
    step(4, p("print reads the updated count. Moving this call above the update would display " + start + " instead.", "تقرأ print العدد بعد التحديث. لو نقلنا الاستدعاء إلى ما قبل التحديث لظهر العدد " + start + " بدلاً منه."), {
      count: sum
    }, sum, 2);
    return {
      nodes,
      lines,
      frames
    };
  }
  const nodes = [
    p("Bind count", "اربط count"),
    p("Bind saved", "اربط saved"),
    p("Reassign count", "أعد إسناد count"),
    p("Display", "اعرض")
  ];
  const lines = [
    "count = " + start,
    "saved = count",
    "count = 4",
    "print(saved, count)"
  ];
  step(0, p("The name count now refers to the starting integer.", "يشير الاسم count الآن إلى العدد الصحيح الابتدائي."), {
    count: start
  });
  step(1, p("Read count first. Both names now refer to the same value.", "نقرأ count أولاً. يشير الاسمان الآن إلى القيمة نفسها."), {
    count: start,
    saved: start
  });
  step(2, p("Rebinding count leaves saved pointing to the original integer.", "نربط count بقيمة أخرى. يظل saved مرتبطاً بالعدد الأول."), {
    count: "4",
    saved: start
  });
  step(3, p("Read saved then count. The bindings survive the display operation.", "نقرأ saved ثم count. تبقى روابط الأسماء بعد العرض."), {
    count: "4",
    saved: start
  }, start + " 4");
  return {
    nodes,
    lines,
    frames
  };
}
