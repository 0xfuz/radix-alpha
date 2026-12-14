import { pair as p } from "./chapter.js";
const standard = "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf";
export const gcc = "https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html";
export const abi = "https://refspecs.linuxbase.org/elf/x86_64-abi-0.99.pdf";
export const stdlib = [
  "#include <stdlib.h>",
  "Declare the standard allocation and release functions.",
  "صرّح بدوال حجز الذاكرة وتحريرها من المكتبة القياسية."
];
export const end = [
  "}",
  "Close this block and continue outside it.",
  "أغلق هذه الكتلة وتابع خارجها."
];
export const done = [
  "}",
  "End this function definition.",
  "أنه تعريف هذه الدالة."
];
export function program(file, s) {
  const lines = [
    [
      "#include <stdio.h>",
      "Read the standard declarations for input and output before compiling the calls.",
      "اقرأ التصريحات القياسية للإدخال والإخراج قبل ترجمة الاستدعاءات."
    ],
    ...s.before ?? [],
    [
      "int main(void) {",
      "Begin the program’s main function. It takes no arguments here and returns an integer status.",
      "ابدأ الدالة الرئيسية. لا تستقبل هنا أيّ وسيط وتعيد عدداً صحيحاً يعبّر عن حالة الانتهاء."
    ],
    ...s.body.map(([code, en, ar])=>[
        "    " + code,
        en,
        ar
      ]),
    [
      "    return 0;",
      "Report successful completion to the host. This line prints nothing.",
      "أبلغ النظام بنجاح البرنامج. لا يطبع هذا السطر شيئاً."
    ],
    [
      "}",
      "End the body of main.",
      "أغلق جسم الدالة main."
    ]
  ];
  return {
    file,
    title: s.name,
    source: lines.map((l)=>l[0]).join("\n"),
    notes: lines.map(([, en, ar])=>p(en, ar)),
    output: s.output,
    explanation: s.explain,
    input: s.input
  };
}
export function unit({ id, mechanism, syntax, examples, hint, reference, ...r }) {
  return {
    ...r,
    id: "c-" + id,
    reference: reference ?? standard,
    sections: [
      {
        title: r.term,
        paragraphs: [
          r.definition,
          mechanism
        ]
      },
      {
        title: p("How to read the notation", "كيف تقرأ الصياغة"),
        paragraphs: [
          syntax
        ]
      }
    ],
    examples: examples.map((s, i)=>program(id + (i ? "-practice" : "") + ".c", s)),
    help: [
      hint,
      r.summary
    ]
  };
}
