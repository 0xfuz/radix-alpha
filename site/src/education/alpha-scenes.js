export const newCards = {
  signedness: {
    group: "safety",
    title: [
      "One byte, two readings",
      "بايت واحد وقراءتان"
    ],
    lesson: "#inside/learn-asm-byte",
    sample: "FF > 100",
    result: "255 / −1"
  },
  handover: {
    group: "cpu",
    title: [
      "CALL, stack and return",
      "الاستدعاء والمكدّس والعودة"
    ],
    lesson: "#inside/learn-study-call-site",
    sample: "call .twice",
    result: "RSP − 8 → RSP"
  },
  generation: {
    group: "memory",
    title: [
      "Heap reuse and saved references",
      "إعادة استخدام الذاكرة والمراجع المحفوظة"
    ],
    lesson: "#academy/c/c-heap",
    sample: "0x4000 · A",
    result: "0x4000 · B"
  }
};
export const newLessons = {
  signedness: {
    intro: [
      "Frost stores one measurement in eight bits. The top bit has weight −128 for signed values and +128 for unsigned values. Compare two ways of extending the byte into the 32-bit EAX register. The instructions illustrate the calculation independently of the compiled lab.",
      "يخزّن مختبر الصقيع قياساً في ثمانية بتات. وزن البت الأعلى ‎−128 بإشارة و‎+128 بلا إشارة. قارن طريقتين لتمديد البايت إلى السجل EAX ذي 32 بتاً. هذه تعليمات توضيحية مستقلة عن شيفرة المختبر المترجمة."
    ],
    input: [
      "Byte value",
      "قيمة البايت"
    ],
    alternate: [
      "Preserve the sign",
      "احتفظ بالإشارة"
    ],
    notes: [
      [
        "DL is the lowest byte of RDX. Read the highest bit separately from the other seven.",
        "يشير DL إلى البايت الأدنى من RDX. اقرأ البت الأعلى منفصلاً عن السبعة الباقية."
      ],
      [
        "MOVZX fills new positions with zeros. MOVSX copies the sign bit into them. The original byte stays the same.",
        "تملأ MOVZX الخانات الجديدة بأصفار وتنسخ MOVSX بت الإشارة إليها. يبقى البايت الأصلي كما هو."
      ],
      [
        "CMP sets flags for EAX minus 100. The register keeps its value. Equality must stay on the normal side.",
        "تضبط CMP الأعلام لطرح 100 من EAX وتبقى قيمة السجل كما هي. التساوي حالة عادية."
      ],
      [
        "SETG writes 1 to CL if the signed comparison is greater. A negative reading must never trigger HOT.",
        "تكتب SETG واحداً في CL إذا كانت القيمة أكبر بالمقارنة ذات الإشارة. يجب ألّا يولّد القياس السالب إنذار HOT."
      ]
    ],
    inspect: [
      [
        "The high bit is marked separately. The remaining bits contribute 0 through 127.",
        "نعرض البت الأعلى منفصلاً. تتراوح مساهمة البتات الباقية من 0 إلى 127."
      ],
      [
        "The upper three bytes are the extension. The low byte remains unchanged.",
        "البايتات الثلاثة العليا ناتجة عن التمديد. يبقى البايت الأدنى كما هو."
      ],
      [
        "ZF marks equality. SF and OF are the sign and signed overflow flags.",
        "يشير ZF إلى التساوي وSF إلى الإشارة وOF إلى التجاوز بإشارة."
      ],
      [
        "CL is the lowest byte of RCX. One means HOT. Zero means OK.",
        "يمثّل CL أدنى بايت من RCX. الواحد يعني HOT والصفر يعني OK."
      ]
    ],
    question: [
      "Test 100, 101, 127 and 128. Which first changes the label when you switch modes?",
      "جرّب 100 و101 و127 و128. عند أيّها يتغيّر التصنيف أول مرة عند تبديل النمط؟"
    ],
    related: "inside/frost"
  },
  handover: {
    intro: [
      "The caller passes a number in EDI. The helper returns an integer in EAX. Follow the arrow from the call site into the helper and back. Model addresses are hexadecimal. Assume RSP starts at 0x2000 and a direct CALL occupies five bytes.",
      "يمرّر المستدعي عدداً في EDI وتعيد الدالة المساعدة عدداً صحيحاً في EAX. تتبّع السهم من موضع الاستدعاء إلى الدالة ثم عودته. العناوين التوضيحية ست عشرية. يبدأ RSP عند 0x2000 ويشغل الاستدعاء المباشر خمسة بايتات."
    ],
    input: [
      "Argument",
      "الوسيط"
    ],
    alternate: [
      "Triple the argument",
      "اضرب الوسيط في ثلاثة"
    ],
    notes: [
      [
        "MOV places the first 32-bit integer argument in EDI. RIP now points to CALL.",
        "تضع MOV الوسيط الصحيح الأول بعرض 32 بتاً في EDI. يشير RIP الآن إلى CALL."
      ],
      [
        "CALL subtracts eight from the stack pointer RSP, saves 0x1015 there and jumps to 0x1100.",
        "تطرح CALL ثمانية من مؤشّر المكدّس RSP وتحفظ عنوان العودة 0x1015 هناك ثم تقفز إلى 0x1100."
      ],
      [
        "LEA combines the argument with itself using the selected scale. The brackets here perform arithmetic without loading memory.",
        "تجمع LEA الوسيط مع نفسه باستخدام معامل الضرب المحدّد. تحسب الأقواس هنا القيمة دون قراءة الذاكرة."
      ],
      [
        "RET takes the saved address into RIP and advances RSP by eight. EAX keeps the result. The old stack bytes are outside the active slot.",
        "تنقل RET العنوان المحفوظ إلى RIP وتزيد RSP ثمانية. يحتفظ EAX بالنتيجة وتخرج البايتات السابقة من الجزء النشط من المكدّس."
      ]
    ],
    inspect: [
      [
        "RIP tracks the next instruction. EDI carries the input.",
        "يتتبّع RIP التعليمة التالية ويحمل EDI المدخل."
      ],
      [
        "The stack grows toward smaller addresses. The stored address is shown lowest byte first.",
        "ينمو المكدّس نحو عناوين أصغر. نعرض عنوان العودة المخزّن بدءاً بالبايت الأقل وزناً."
      ],
      [
        "An unset result is shown with a dash. The helper defines EAX before returning.",
        "تعني الشرطة أن النتيجة لم تتحدّد بعد. تكتب الدالة المساعدة في EAX قبل العودة."
      ],
      [
        "The return target depends on CALL’s location and length. Changing the argument does not change that address.",
        "يعتمد عنوان العودة على مكان CALL وطولها. لا يغيّره تبديل الوسيط."
      ]
    ],
    question: [
      "Double 7, then triple it. Which stack bytes change? Explain the difference between the return address and the result.",
      "ضاعف 7 ثم اضربها في ثلاثة. أيّ بايتات المكدّس تغيّرت؟ اشرح الفرق بين عنوان العودة والنتيجة."
    ],
    related: "inside/learn-asm-abi"
  },
  generation: {
    intro: [
      "A heap is storage an application can request and release. This teaching allocator reuses a slot immediately. A saved handle is an address paired with an object number. We check both before reading. Ordinary C pointers carry no automatic object number.",
      "الكومة (heap) ذاكرة يستطيع البرنامج حجزها وتحريرها. يعيد هذا النموذج استخدام المكان نفسه مباشرة. يتكوّن المرجع المحفوظ من عنوان ورقم للكائن. نفحص الاثنين قبل القراءة. لا تحمل مؤشّرات C العادية رقم كائن تلقائياً."
    ],
    input: [
      "Slot number",
      "رقم المكان"
    ],
    alternate: [
      "Refresh the handle",
      "حدّث المرجع"
    ],
    notes: [
      [
        "Reserve a 16-byte slot for A. Save the slot address and object number 1.",
        "احجز 16 بايتاً للكائن A واحفظ عنوان المكان ورقم الكائن 1."
      ],
      [
        "Release A. A saved address alone gives no right to read the released object.",
        "حرّر A. لا يعطي العنوان المحفوظ وحده صلاحية قراءة الكائن المحرّر."
      ],
      [
        "B takes the same slot with number 2. Choose whether to replace the saved handle with B’s handle.",
        "يشغل B المكان نفسه برقم 2. اختر إن كنت ستستبدل المرجع المحفوظ بمرجع B."
      ],
      [
        "Compare the saved pair with the live pair. A mismatch stops the operation before any data read.",
        "قارن الزوج المحفوظ بالزوج الحالي. عند الاختلاف تتوقف العملية قبل قراءة أيّ بيانات."
      ]
    ],
    inspect: [
      [
        "One of four hypothetical aligned slots. The slot is a location. A and B have distinct lifetimes.",
        "واحد من أربعة أماكن افتراضية محاذاة. لكلّ من A وB فترة حياة مستقلة."
      ],
      [
        "A handle is metadata. The example never reads freed storage.",
        "المرجع هنا بيانات وصفية. لا يقرأ المثال من ذاكرة محرّرة."
      ],
      [
        "Reusing a location does not renew an old reference.",
        "إعادة استخدام المكان لا تجدّد المرجع السابق."
      ],
      [
        "An application check can distinguish generation 1 from generation 2 at the same address.",
        "يمكن لفحص داخل البرنامج تمييز الجيل الأول من الثاني عند العنوان نفسه."
      ]
    ],
    question: [
      "Change the slot while retaining the old handle. Why does the decision stay the same?",
      "غيّر رقم المكان مع إبقاء المرجع القديم. لماذا يبقى القرار نفسه؟"
    ],
    related: "inside/ownership"
  }
};
