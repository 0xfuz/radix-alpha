export const lessons = {
  register: {
    title: [
      "Register laboratory",
      "مختبر السجلات"
    ],
    intro: [
      "Inspect the accumulator, trace partial writes, and observe each bit in the register.",
      "افحص سجل المجمّع وتتبع الكتابات الجزئية وراقب كل بت في السجل."
    ],
    name: [
      "Partial register writes",
      "الكتابة الجزئية للسجلات"
    ],
    objective: [
      "Predict which bits survive a write to each accumulator alias.",
      "توقّع البتات التي تبقى عند الكتابة عبر أسماء سجل المجمّع."
    ],
    prereq: [
      "Hexadecimal notation and binary place value. One hex digit represents four bits.",
      "الأعداد الست عشرية والقيمة المكانية الثنائية. كل رقم سداسي يمثل أربعة بتات."
    ],
    why: [
      "AX, AH and AL select overlapping ranges of bits within RAX. AH selects bits 15–8. MOV to EAX clears the upper 32 bits in 64-bit mode. ADD updates status flags at the operand width.",
      "تتداخل AX وAH وAL في قيمة RAX المعمارية. يحدد AH البتات من 8 إلى 15. تصفّر الكتابة إلى EAX النصف الأعلى في نمط 64 بت. تحدّث ADD الرايات وفق عرض المعامل."
    ],
    experiment: [
      "Load the 64-bit pattern, replace AH, then write EAX. Predict the carry before adding one to AL. Use the table to compare all eight bytes.",
      "حمّل نمط 64 بت ثم استبدل AH واكتب EAX. توقّع الحمل قبل إضافة واحد إلى AL وقارن البايتات الثمانية في الجدول."
    ],
    expected: [
      "AH changes only byte 1. After the EAX write, RAX is 0xFF. The final 8-bit addition wraps to zero and sets CF and ZF.",
      "يتغير البايت 1 فقط عند كتابة AH. بعد كتابة EAX تصبح قيمة RAX هي 0xFF. يلتف الجمع الأخير إلى صفر وتُضبط CF وZF."
    ],
    misconception: [
      "A byte index counts from the least significant byte. Memory byte order describes an address sequence when the value is stored.",
      "يبدأ فهرس البايت من البايت الأقل أهمية. يصف ترتيب الذاكرة تتابع العناوين عند تخزين القيمة."
    ],
    criteria: [
      "Complete the sequence with RAX = 0, CF = 1 and ZF = 1.",
      "أكمل التسلسل بحيث RAX = 0 وCF = 1 وZF = 1."
    ],
    reference: [
      "Intel SDM · Vol. 1 §3.4.1.1, Vol. 2 MOV / ADD",
      "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html"
    ],
    steps: [
      {
        text: "MOV RAX, 0x1122334455667788",
        command: {
          lab: "register",
          action: {
            op: "MOV",
            alias: "RAX",
            value: 0x1122334455667788n
          }
        }
      },
      {
        text: "MOV AH, 0xA5",
        command: {
          lab: "register",
          action: {
            op: "MOV",
            alias: "AH",
            value: 0xa5n
          }
        }
      },
      {
        text: "MOV EAX, 0xFF",
        command: {
          lab: "register",
          action: {
            op: "MOV",
            alias: "EAX",
            value: 255n
          }
        }
      },
      {
        text: "ADD AL, 0x01",
        command: {
          lab: "register",
          action: {
            op: "ADD",
            alias: "AL",
            value: 1n
          }
        }
      }
    ]
  },
  stack: {
    title: [
      "Stack laboratory",
      "مختبر المكدس"
    ],
    intro: [
      "Follow a call frame through saved registers, stack addresses, and return.",
      "تتبّع إطار الاستدعاء عبر السجلات المحفوظة وعناوين المكدس والعودة."
    ],
    name: [
      "A single call frame",
      "إطار استدعاء واحد"
    ],
    objective: [
      "Trace RSP, RBP and the return address across a frame.",
      "تتبّع RSP وRBP وعنوان العودة ضمن إطار."
    ],
    prereq: [
      "64-bit words, hexadecimal addresses and the instruction pointer RIP.",
      "كلمات 64 بت والعناوين الست عشرية ومؤشر التعليمة RIP."
    ],
    why: [
      "In this System V AMD64 example the caller aligns RSP to 16 bytes before CALL. CALL pushes the following instruction address. Each qword push subtracts eight from RSP. MOV RBP,RSP anchors this example frame.",
      "في مثال System V AMD64 يحاذي المستدعي RSP إلى 16 بايت قبل CALL. تدفع CALL عنوان التعليمة التالية. كل دفع لكلمة ينقص RSP بمقدار ثمانية. تثبّت MOV RBP,RSP قاعدة هذا الإطار."
    ],
    experiment: [
      "Step through the direct call, save RBP and establish the frame. Compare both pointers before and after restoring the saved word.",
      "نفّذ الاستدعاء واحفظ RBP وأنشئ الإطار. قارن المؤشرين قبل استعادة الكلمة المحفوظة وبعدها."
    ],
    expected: [
      "After PUSH RBP the saved pointer sits at 0x7FF0 and the return address at 0x7FF8. RET restores RIP to 0x401005.",
      "بعد PUSH RBP يكون المؤشر المحفوظ عند 0x7FF0 وعنوان العودة عند 0x7FF8. تعيد RET قيمة RIP إلى 0x401005."
    ],
    misconception: [
      "A frame pointer is optional under this ABI. Popping a word removes it from our active view. Real memory can retain its old bytes.",
      "مؤشر الإطار اختياري في هذه الاتفاقية. تسحب POP الكلمة من العرض النشط وقد تحتفظ الذاكرة الفعلية ببايتاتها القديمة."
    ],
    criteria: [
      "Restore caller RSP and RBP and return to the next instruction.",
      "استعد RSP وRBP للمستدعي ثم عد إلى التعليمة التالية."
    ],
    reference: [
      "System V AMD64 ABI · §3.2.2",
      "https://gitlab.com/x86-psABIs/x86-64-ABI"
    ],
    steps: [
      "CALL",
      "SAVE_RBP",
      "FRAME",
      "RESTORE_RBP",
      "RET"
    ].map((op, i)=>({
        text: [
          "CALL 0x401100",
          "PUSH RBP",
          "MOV RBP, RSP",
          "POP RBP",
          "RET"
        ][i],
        command: {
          lab: "stack",
          action: {
            op
          }
        }
      }))
  },
  heap: {
    title: [
      "Heap laboratory",
      "مختبر الكومة"
    ],
    intro: [
      "Trace ownership, inspect free ranges, and follow allocation reuse.",
      "تتبّع الملكية وافحص النطاقات الحرة وراقب إعادة استخدام الكتل."
    ],
    name: [
      "First-fit block reuse",
      "إعادة الاستخدام بأول موضع مناسب"
    ],
    objective: [
      "Predict which free range will satisfy an allocation.",
      "توقّع النطاق الحر الذي يلبي طلب تخصيص."
    ],
    prereq: [
      "Pointers, byte offsets and object lifetimes.",
      "المؤشرات وإزاحات البايتات وأعمار الكائنات."
    ],
    why: [
      "Our 64-byte pool rounds sizes up to eight bytes, searches from the lowest address, splits oversized blocks, and coalesces adjacent free blocks immediately. Each owner holds one base pointer.",
      "يقرّب نموذج 64 بايت الأحجام لأعلى إلى مضاعفات ثمانية ويبحث من أدنى عنوان ويقسّم الكتل الأكبر ويدمج الكتل الحرة المتجاورة فوراً. لكل مالك مؤشر بداية واحد."
    ],
    experiment: [
      "Allocate A and B. Release A, observe two separated free ranges, then request eight bytes for C.",
      "خصّص A وB ثم حرّر A. راقب نطاقين حرين منفصلين واطلب ثمانية بايتات لـ C."
    ],
    expected: [
      "C takes 0x1000. Eight bytes remain free between C and B.",
      "تأخذ C العنوان 0x1000 وتبقى ثمانية بايتات حرة بين C وB."
    ],
    misconception: [
      "C specifies allocation lifetime and alignment requirements. This first-fit placement, pool size and immediate coalescing are choices of the teaching model.",
      "تحدد لغة C عمر التخصيص ومتطلبات المحاذاة. اختيار أول موضع مناسب وحجم الحوض والدمج الفوري خصائص لهذا النموذج التعليمي."
    ],
    criteria: [
      "C owns eight bytes at 0x1000 and B still owns sixteen bytes at 0x1010.",
      "تملك C ثمانية بايتات عند 0x1000 وتبقى لـ B ستة عشر بايتاً عند 0x1010."
    ],
    reference: [
      "C11 draft N1570 · §7.22.3",
      "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf"
    ],
    steps: [
      {
        text: "alloc(A, 16)",
        command: {
          lab: "heap",
          action: {
            op: "ALLOC",
            owner: "A",
            size: 16
          }
        }
      },
      {
        text: "alloc(B, 16)",
        command: {
          lab: "heap",
          action: {
            op: "ALLOC",
            owner: "B",
            size: 16
          }
        }
      },
      {
        text: "free(A)",
        command: {
          lab: "heap",
          action: {
            op: "FREE",
            owner: "A"
          }
        }
      },
      {
        text: "alloc(C, 8)",
        command: {
          lab: "heap",
          action: {
            op: "ALLOC",
            owner: "C",
            size: 8
          }
        }
      }
    ]
  }
};
