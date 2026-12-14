import { initialRegister, readAlias, registerStep } from "../../simulation/register.js";
import { p } from "./content.js";
export function program(course, start, change = course === "python" ? 1 : 7) {
  if (course === "python") {
    return [
      "count = " + start,
      "saved = count",
      "count = count + " + change,
      "print(saved, count)"
    ];
  }
  if (course === "c") {
    return [
      "unsigned short first = " + start + ";",
      "unsigned short saved = first;",
      "first = " + change + ";"
    ];
  }
  return [
    "mov ax, " + start,
    "mov al, " + change,
    "mov ah, al"
  ];
}
export function trace(course, start, change = course === "python" ? 1 : 7) {
  if (!Number.isInteger(start) || start < 0 || start > 65535 || !Number.isInteger(change) || change < 0 || change > 255) throw new RangeError("teaching input");
  const initial = {
    line: 0,
    bindings: {},
    output: "",
    touched: [],
    note: p("Begin with the input. No source line has been performed yet.", "ابدأ بالمدخل. لم تُنفّذ أي خطوة من المصدر بعد.")
  };
  if (course === "python") {
    const sum = start + change;
    return [
      initial,
      {
        ...initial,
        line: 1,
        bindings: {
          count: start
        },
        note: p("Follow the arrow from count to the integer " + start + ".", "اتبع السهم من count إلى العدد الصحيح " + start + ".")
      },
      {
        ...initial,
        line: 2,
        bindings: {
          count: start,
          saved: start
        },
        note: p("Both names now lead to the original integer. Nothing has been displayed.", "يؤدّي الاسمان الآن إلى العدد الصحيح الأصلي. لم يُعرض شيء بعد.")
      },
      {
        ...initial,
        line: 3,
        bindings: {
          count: sum,
          saved: start
        },
        note: p("Only count is rebound to the sum. Follow saved: its destination has stayed the same.", "أُعيد ربط count وحده بالمجموع. تتبّع saved: بقيت وجهته كما هي.")
      },
      {
        ...initial,
        line: 4,
        bindings: {
          count: sum,
          saved: start
        },
        output: start + " " + sum,
        note: p("Read saved first and count second. Their displayed values are separated by one space.", "اقرأ saved أولاً ثم count. يفصل فراغ واحد بين القيمتين المعروضتين.")
      }
    ];
  }
  if (course === "c") {
    const lo = start & 255, hi = start >> 8;
    return [
      {
        ...initial,
        bytes: [
          null,
          null,
          null,
          null
        ]
      },
      {
        ...initial,
        line: 1,
        bindings: {
          first: start
        },
        bytes: [
          lo,
          hi,
          null,
          null
        ],
        touched: [
          0,
          1
        ],
        note: p("first now has a value. In this layout its low byte comes first. The unintroduced cells have no modeled value.", "صار لـfirst قيمة. في هذا التخطيط يأتي بايته الأدنى أولاً. الخانتان اللتان لم نصل إليهما بعد بلا قيمة في النموذج.")
      },
      {
        ...initial,
        line: 2,
        bindings: {
          first: start,
          saved: start
        },
        bytes: [
          lo,
          hi,
          lo,
          hi
        ],
        touched: [
          2,
          3
        ],
        note: p("Copy the value into saved. Its two cells occupy different addresses from first.", "انسخ القيمة إلى saved. تشغل خانتاه عنوانين مختلفين عن عنوانَي first.")
      },
      {
        ...initial,
        line: 3,
        bindings: {
          first: change,
          saved: start
        },
        bytes: [
          change,
          0,
          lo,
          hi
        ],
        touched: [
          0,
          1
        ],
        note: p("The write targets first. Inspect saved at addresses 102 and 103: both original bytes remain.", "تستهدف الكتابة first. افحص saved عند العنوانين 102 و103: بقي البايتان الأصليان.")
      }
    ];
  }
  let reg = {
    ...initialRegister(),
    value: 0n
  };
  const rows = [
    {
      ...initial,
      register: reg
    }
  ];
  for (const [i, alias] of [
    "AX",
    "AL",
    "AH"
  ].entries()){
    const value = i === 0 ? BigInt(start) : i === 1 ? BigInt(change) : readAlias(reg.value, "AL");
    reg = registerStep(reg, {
      op: "MOV",
      alias,
      value
    });
    rows.push({
      ...initial,
      line: i + 1,
      register: reg,
      touched: i === 0 ? [
        1,
        0
      ] : i === 1 ? [
        0
      ] : [
        1
      ],
      bindings: {
        AX: Number(readAlias(reg.value, "AX")),
        AH: Number(readAlias(reg.value, "AH")),
        AL: Number(readAlias(reg.value, "AL"))
      },
      note: [
        p("AX receives the literal. Read its high byte and low byte separately.", "يستقبل AX القيمة المكتوبة. اقرأ بايته الأعلى ثم الأدنى على حدة."),
        p("AH stays " + (start >> 8) + ". AX now equals " + (start >> 8) + " × 256 + " + change + " = " + Number(reg.value) + ".", "تبقى قيمة AH مساوية لـ" + (start >> 8) + ". يصبح AX مساوياً لـ" + (start >> 8) + " × 256 + " + change + " = " + Number(reg.value) + "."),
        p("AH receives the bits read from AL. Both bytes now match; the flags have stayed unchanged.", "يستقبل AH البتات المقروءة من AL. يتطابق البايتان الآن وتبقى الرايات كما كانت.")
      ][i]
    });
  }
  return rows;
}
export function assignment(course, mode) {
  const [start, change] = mode === "guided" ? course === "python" ? [
    5,
    2
  ] : [
    513,
    9
  ] : course === "python" ? [
    8,
    3
  ] : [
    256,
    2
  ];
  return {
    start,
    change,
    expected: course === "python" ? start + " " + (start + change) : course === "c" ? "first = " + change + "  ·  saved = " + start : "AH = " + change + "  ·  AL = " + change + "  ·  AX = " + 257 * change
  };
}
export function checkDraft(course, mode, source) {
  const goal = assignment(course, mode), lines = source.split(/\r?\n/);
  if (source.length > 12000) {
    return [
      {
        ok: false,
        note: p("Use a short exercise draft (up to 12,000 characters).", "استخدم مسوّدة قصيرة للتمرين بحد 12 ألف محرف.")
      }
    ];
  }
  // These exercises assess a specified sequence and named destinations, not a language grammar.
  const expected = program(course, goal.start, goal.change);
  const tokens = (line)=>line.match(/[A-Za-z_]\w*|\d+|[^\s]/g) ?? [];
  const actual = lines.map((line, i)=>({
      line: i + 1,
      source: line.split(course === "c" ? "//" : "#")[0]
    })).filter((x)=>x.source.trim());
  const checks = expected.map((line, i)=>{
    const text = actual[i]?.source ?? "", normalized = course === "assembly" ? text.toLowerCase() : text;
    const ok = (course !== "python" || !/^\s/.test(text)) && JSON.stringify(tokens(normalized)) === JSON.stringify(tokens(line));
    const good = [
      p("The starting value and destination match the assignment.", "تطابق الوجهة والقيمة الأولى المطلوب."),
      p("The second step uses the required source and destination.", "تستعمل الخطوة الثانية المصدر والوجهة المطلوبين."),
      p("The update matches the specified operation.", "يتطابق التحديث مع العملية المطلوبة."),
      p("Both names appear in the requested display order.", "يظهر الاسمان بترتيب العرض المطلوب.")
    ];
    const bad = [
      p("Check the first name, its initial number and the language’s punctuation.", "افحص الاسم الأول وعدده الابتدائي وعلامات اللغة."),
      p("Trace the source and destination of step two. Preserve the requested order.", "تتبّع مصدر الخطوة الثانية ووجهتها وحافظ على الترتيب المطلوب."),
      p("Inspect the destination and the replacement value or operand.", "افحص الوجهة والقيمة البديلة أو المعامل."),
      p("Check the display action, both names, comma and parentheses.", "افحص إجراء العرض والاسمين والفاصلة والقوسين.")
    ];
    return {
      ok,
      line: actual[i]?.line ?? lines.length + 1,
      note: ok ? good[i] : bad[i]
    };
  });
  if (actual.length > expected.length) {
    checks.push({
      ok: false,
      line: actual[expected.length].line,
      note: p("Extra statement outside this exercise contract.", "تتجاوز هذه العبارة الإضافية عقد التمرين.")
    });
  }
  return checks;
}
