import { p } from "./content.js";
// A paper exercise precedes language syntax. Each pair is a labelled observation.
export const paper = {
  python: {
    places: [
      p("Current", "الحالي"),
      p("Saved", "المحفوظ")
    ],
    values: [
      [
        "3",
        "—"
      ],
      [
        "3",
        "3"
      ],
      [
        "4",
        "3"
      ]
    ],
    notes: [
      p("You have counted three samples. The second label has no reading yet.", "عددتَ ثلاث عيّنات. لا تحمل التسمية الثانية قراءة بعد."),
      p("Keep the original three under a second label before another sample arrives.", "احتفظ بالعدد ثلاثة تحت تسمية ثانية قبل وصول عيّنة جديدة."),
      p("One sample arrives. Move the current label to four. The saved label still points to three.", "تصل عيّنة واحدة. انقل التسمية الحالية إلى أربعة؛ ما زالت التسمية المحفوظة تدل على ثلاثة.")
    ],
    question: p("If a fifth sample arrives, what should the saved label show?", "إذا وصلت عينة خامسة، فما العدد الذي ينبغي أن تدلّ عليه التسمية المحفوظة؟"),
    choices: [
      "3",
      "4",
      "5"
    ],
    answer: "3",
    reason: p("You changed only the current count. The saved label preserves the earlier observation.", "غيّرت العدد الحالي وحده. تحتفظ التسمية المحفوظة بالمشاهدة السابقة.")
  },
  c: {
    places: [
      p("First slip", "الورقة الأولى"),
      p("Saved slip", "الورقة المحفوظة")
    ],
    values: [
      [
        "258",
        "—"
      ],
      [
        "258",
        "258"
      ],
      [
        "7",
        "258"
      ]
    ],
    notes: [
      p("There is a number on the first slip and nothing written on the second.", "على الورقة الأولى عدد، ولا كتابة على الثانية."),
      p("Copy the number to the other slip. You can now read it in two independent places.", "انسخ العدد إلى الورقة الثانية. تستطيع الآن قراءته في موضعين مستقلين."),
      p("Replace the writing on the first slip. Your hand never touches the second one.", "استبدل ما كُتب على الورقة الأولى. لم تمسّ يدك الورقة الثانية.")
    ],
    question: p("If the first slip changes again to 9, what remains on the second?", "إذا تغيّرت الورقة الأولى مرة أخرى إلى 9، فما العدد الباقي على الثانية؟"),
    choices: [
      "7",
      "258",
      "9"
    ],
    answer: "258",
    reason: p("The saved slip has its own writing. A later change on another slip leaves it alone.", "للورقة المحفوظة كتابتها الخاصة. لا يغيّرها تعديل لاحق على ورقة أخرى.")
  },
  assembly: {
    places: [
      p("Upper group", "المجموعة العليا"),
      p("Lower group", "المجموعة الدنيا")
    ],
    values: [
      [
        "00000000",
        "00000000"
      ],
      [
        "00000001",
        "00000010"
      ],
      [
        "00000001",
        "00000111"
      ]
    ],
    notes: [
      p("Two groups of eight switches start off. Each zero means one switch is off.", "تبدأ مجموعتان من ثمانية مفاتيح في وضع الإيقاف. يعني كل صفر أن مفتاحاً واحداً مطفأ."),
      p("Place one in the upper group and two in the lower group. Each group can be read separately.", "ضع واحداً في المجموعة العليا واثنين في الدنيا. يمكن قراءة كل مجموعة على حدة."),
      p("Set the lower group to seven: its three rightmost switches are on. The upper group stays as it was.", "اضبط المجموعة الدنيا على سبعة: مفاتيحها الثلاثة في أقصى اليمين مشغّلة. تبقى المجموعة العليا كما كانت.")
    ],
    question: p("If you switch off the whole lower group, what decimal number remains in the upper group?", "إذا أطفأت المجموعة الدنيا كلها، فما العدد العشري الباقي في المجموعة العليا؟"),
    choices: [
      "0",
      "1",
      "7"
    ],
    answer: "1",
    reason: p("The two groups describe different switches. Naming the lower group limits which switches can change.", "تصف المجموعتان مفاتيح مختلفة. يحدّد اختيار المجموعة الدنيا المفاتيح التي يمكن أن تتغيّر.")
  }
};
