export const assemblyPractice = {
  "learn-asm-bits": {
    name: [
      "Set a single status bit",
      "ضبط بت حالة واحد"
    ],
    body: [
      [
        "    mov eax, 1",
        "Start from the lowest bit. Writing EAX clears the high half of RAX.",
        "ابدأ بأدنى بت. تصفّر الكتابة في EAX النصف الأعلى من RAX."
      ],
      [
        "    shl eax, 5",
        "Move the one five positions left. The new weight is 32.",
        "حرّك الواحد خمسة مواضع يساراً فيصبح وزنه 32."
      ],
      [
        "    or eax, 1",
        "Set bit zero without changing bit five.",
        "اضبط البت صفر دون تغيير البت الخامس."
      ]
    ],
    output: "33",
    task: [
      "Repeat the OR. Compare idempotence with adding one twice.",
      "كرّر OR وقارن ثبات النتيجة بإضافة واحد مرّتين."
    ],
    related: "#inside/learn-asm-hex?view=octet"
  },
  "learn-asm-byte": {
    name: [
      "Extend a byte two ways",
      "تمديد بايت بطريقتين"
    ],
    body: [
      [
        "    mov cl, 0xff",
        "Set all eight bits of CL. The other bytes of RCX are irrelevant here.",
        "اضبط بتّات CL الثمانية. لا نحتاج إلى بقية بايتات RCX هنا."
      ],
      [
        "    movzx eax, cl",
        "Zero extension reads the byte as 255.",
        "يقرأ التمديد بالأصفار البايت على أنّه 255."
      ],
      [
        "    movsx edx, cl",
        "Sign extension copies the top bit through EDX, representing minus one.",
        "ينسخ تمديد الإشارة البت الأعلى عبر EDX فيمثّل سالب واحد."
      ],
      [
        "    sub eax, edx",
        "Compute the difference in 32 bits. The result is 256.",
        "احسب الفرق في 32 بتّاً فتكون النتيجة 256."
      ]
    ],
    output: "256",
    task: [
      "Compare 0x7F and 0x80. When do the extensions first disagree?",
      "قارن ‎0x7F و‎0x80. متى يختلف التمديدان أول مرّة؟"
    ]
  },
  "learn-asm-hex": {
    name: [
      "Combine two hexadecimal places",
      "دمج خانتين ست عشريتين"
    ],
    body: [
      [
        "    mov eax, 0xa",
        "A represents ten. It will become the high nibble.",
        "تمثّل A عشرة وستصبح النصف الأعلى من البايت."
      ],
      [
        "    shl eax, 4",
        "Make room for four low bits by multiplying by sixteen.",
        "أفسح مكاناً لأربعة بتّات دنيا بالضرب في ستة عشر."
      ],
      [
        "    or eax, 0x5",
        "Combine the nonoverlapping fields to form A5.",
        "ادمج الحقلين غير المتداخلين لتكوين A5."
      ]
    ],
    output: "165",
    task: [
      "Exchange A and 5. Verify the decimal value by hand.",
      "بدّل موضعي A و5 وتحقّق من القيمة العشرية يدوياً."
    ],
    fault: {
      replace: "shl eax, 4",
      with: "shl eax, 3",
      observed: "85",
      reason: [
        "A hexadecimal digit occupies four bits. Shifting by three misplaces the upper field.",
        "تشغل الخانة الست عشرية أربعة بتّات. الإزاحة بثلاثة تضع الحقل الأعلى في موضع خاطئ."
      ]
    }
  },
  "learn-asm-cpu": {
    name: [
      "Observe a wrapped addition",
      "رصد التفاف ناتج الجمع"
    ],
    body: [
      [
        "    mov eax, 255",
        "Initialize the whole 32-bit destination before updating just AL.",
        "هيّئ الوجهة ذات 32 بتّاً قبل تحديث AL وحده."
      ],
      [
        "    add al, 1",
        "The arithmetic unit produces a low zero byte and an unsigned carry.",
        "تنتج وحدة الحساب بايتاً أدنى صفرياً وحملاً بلا إشارة."
      ],
      [
        "    setz dl",
        "Copy ZF into DL before a later instruction can change the flags.",
        "انسخ ZF إلى DL قبل تعليمة قد تغيّر الأعلام."
      ],
      [
        "    movzx eax, dl",
        "Print the captured flag as an unsigned integer.",
        "جهّز العلم المحفوظ للطباعة كعدد بلا إشارة."
      ]
    ],
    output: "1",
    task: [
      "Change only the operand width to EAX. Predict ZF and the value before SETZ.",
      "غيّر عرض المعامل وحده إلى EAX وتوقّع ZF والقيمة قبل SETZ."
    ],
    related: "#core/datapath"
  },
  "learn-asm-memory": {
    name: [
      "Read two neighboring bytes",
      "قراءة بايتين متجاورين"
    ],
    body: [
      [
        "    mov BYTE PTR [rsp], 2",
        "Use the first byte of the eight reserved by the prologue.",
        "استخدم البايت الأول من الثمانية التي حجزتها المقدّمة."
      ],
      [
        "    mov BYTE PTR [rsp+1], 1",
        "The next address receives the high byte of the word.",
        "يستقبل العنوان التالي البايت الأعلى من الكلمة."
      ],
      [
        "    movzx eax, WORD PTR [rsp]",
        "Read two bytes as a little-endian word and clear the rest of EAX.",
        "اقرأ بايتين ككلمة بالنهاية الصغرى وصفّر بقية EAX."
      ]
    ],
    output: "258",
    task: [
      "Reverse the two stored values. Compare with the Python int.from_bytes example.",
      "اعكس القيمتين المخزّنتين وقارن بمثال int.from_bytes في بايثون."
    ],
    related: "#academy/python/bytes"
  },
  "learn-study-load": {
    name: [
      "Read by scaled index",
      "القراءة بفهرس مُقاس"
    ],
    body: [
      [
        "    mov DWORD PTR [rsp], 0x00110009",
        "Store two little-endian words, nine and seventeen, in the reserved space.",
        "خزّن كلمتين بالنهاية الصغرى بقيمتَي تسعة وسبعة عشر في المساحة المحجوزة."
      ],
      [
        "    mov ecx, 1",
        "Select the second element by its zero-based index.",
        "اختر العنصر الثاني بفهرسه الذي يبدأ من صفر."
      ],
      [
        "    movzx eax, WORD PTR [rsp+rcx*2]",
        "Multiply the index by the two-byte element width before loading.",
        "اضرب الفهرس بعرض العنصر البالغ بايتين قبل التحميل."
      ]
    ],
    output: "17",
    task: [
      "Read index zero. Sketch both byte offsets for each valid index.",
      "اقرأ الفهرس صفر وارسم إزاحتَي البايتين لكل فهرس صالح."
    ],
    fault: {
      replace: "rsp+rcx*2",
      with: "rsp+rcx",
      observed: "4352",
      reason: [
        "Offset one combines the high byte of the first word and low byte of the second. Restore the scale factor.",
        "تجمع الإزاحة واحد البايت الأعلى من الكلمة الأولى والأدنى من الثانية. أعد معامل القياس."
      ]
    },
    related: "#core/stride"
  },
  "learn-study-sub": {
    name: [
      "Report unsigned borrow",
      "الإبلاغ عن الاستلاف بلا إشارة"
    ],
    body: [
      [
        "    mov eax, 3",
        "Three units remain available.",
        "تتبقّى ثلاث وحدات."
      ],
      [
        "    sub eax, 5",
        "The unsigned subtraction wraps and sets CF.",
        "يلتفّ الطرح بلا إشارة ويضبط CF."
      ],
      [
        "    setb cl",
        "Capture the unsigned below condition as one byte.",
        "التقط شرط الأصغر بلا إشارة في بايت."
      ],
      [
        "    movzx eax, cl",
        "Expose the condition independently of the wrapped result.",
        "اعرض الشرط مستقلاً عن الناتج الملتفّ."
      ]
    ],
    output: "1",
    task: [
      "Compare requests two, three and four. Predict CF and ZF separately.",
      "قارن الطلبات اثنين وثلاثة وأربعة وتوقّع CF وZF منفصلين."
    ],
    related: "#inside/margin"
  },
  "learn-study-fields": {
    name: [
      "Replace only a mode field",
      "استبدال حقل النمط وحده"
    ],
    body: [
      [
        "    mov eax, 0xd3",
        "Begin with a byte containing several independent fields.",
        "ابدأ ببايت يحمل حقولاً مستقلة."
      ],
      [
        "    and eax, 0xf3",
        "Clear only bits two and three before inserting a new value.",
        "امحُ البتّين الثاني والثالث فقط قبل إدخال القيمة الجديدة."
      ],
      [
        "    mov ecx, 2",
        "The replacement fits in two bits.",
        "تتّسع خانتان ثنائيتان للبديل."
      ],
      [
        "    shl ecx, 2",
        "Align the replacement to the cleared field.",
        "حاذِ البديل مع الحقل الممسوح."
      ],
      [
        "    or eax, ecx",
        "Merge the fields. DB in hex is 219.",
        "ادمج الحقول. تمثّل DB بالست عشري 219."
      ]
    ],
    output: "219",
    task: [
      "Try all four valid field values. Compare unchanged bits with the original byte.",
      "جرّب قيم الحقل الأربع وقارن البتّات الثابتة بالبايت الأصلي."
    ],
    project: [
      "For each mode from zero to three, encode it, extract it again and compare with the input. Use starting bytes 00 and FF. Supply eight rows showing input, encoded byte and recovered field.",
      "لكل نمط من صفر إلى ثلاثة رمّزه ثم استخرجه وقارنه بالمدخل. استخدم بايتَي البداية 00 وFF وقدّم ثمانية صفوف تعرض المدخل والبايت المرمّز والحقل المستعاد."
    ],
    related: "#inside/horizon"
  },
  "learn-study-overflow": {
    name: [
      "Keep both arithmetic flags",
      "حفظ علمَي الحساب"
    ],
    body: [
      [
        "    mov eax, 127",
        "This is the largest signed eight-bit value.",
        "هذه أكبر قيمة بثمانية بتّات مع إشارة."
      ],
      [
        "    add al, 1",
        "The stored pattern becomes 80 in hex. Signed overflow occurs without unsigned carry.",
        "يصبح النمط المخزّن 80 بالست عشري. يحدث تجاوز للمجال ذي الإشارة دون حمل."
      ],
      [
        "    seto cl",
        "Capture OF. SETcc leaves arithmetic flags unchanged.",
        "احفظ OF. لا تغيّر SETcc أعلام الحساب."
      ],
      [
        "    setc dl",
        "Capture CF from the very same addition.",
        "احفظ CF من عملية الجمع نفسها."
      ],
      [
        "    movzx eax, cl",
        "Start the report with OF in bit zero.",
        "ابدأ التقرير بوضع OF في البت صفر."
      ],
      [
        "    movzx edx, dl",
        "Remove any old high bits before scaling CF.",
        "أزل البتّات العليا القديمة قبل تغيير وزن CF."
      ],
      [
        "    lea eax, [rax+rdx*2]",
        "Weight CF by two. The result encodes both flags.",
        "أعطِ CF وزن اثنين فتُمثَّل الرايتان معاً."
      ]
    ],
    output: "1",
    task: [
      "Change 127 to 255 and predict the packed flag value.",
      "غيّر 127 إلى 255 وتوقّع قيمة العلمين المجمّعة."
    ],
    related: "#core/datapath"
  },
  "learn-study-cmp": {
    name: [
      "Test an inclusive limit",
      "فحص حدّ شامل"
    ],
    body: [
      [
        "    mov ecx, 7",
        "Seven units are available.",
        "تتوفر سبع وحدات."
      ],
      [
        "    cmp ecx, 7",
        "Set subtraction flags without writing the difference.",
        "اضبط أعلام الطرح دون كتابة الفرق."
      ],
      [
        "    setae al",
        "For unsigned values, above or equal accepts an exact fit.",
        "للأعداد بلا إشارة يقبل شرط أكبر أو يساوي التطابق التام."
      ],
      [
        "    movzx eax, al",
        "Normalize the byte to the full output argument.",
        "مدّد البايت بالأصفار لملء وسيط الإخراج."
      ]
    ],
    output: "1",
    task: [
      "Compare available values six through eight with the fixed request of seven.",
      "قارن السعات من ستة إلى ثمانية بطلب ثابت قدره سبعة."
    ],
    fault: {
      replace: "setae al",
      with: "seta al",
      observed: "0",
      reason: [
        "SETA excludes equality. SETAE includes it because no borrow occurred.",
        "تستبعد SETA التساوي وتقبله SETAE لعدم حدوث استلاف."
      ]
    },
    related: "#inside/margin"
  },
  "learn-study-fall": {
    name: [
      "Follow the fall-through path",
      "تتبّع المسار عند غياب القفزة"
    ],
    body: [
      [
        "    mov eax, 0",
        "Start with a default result of zero.",
        "ابدأ بنتيجة افتراضية صفرية."
      ],
      [
        "    mov ecx, 0xfe",
        "CL holds the signed byte minus two.",
        "يحمل CL البايت ذا الإشارة سالب اثنين."
      ],
      [
        "    test cl, cl",
        "Set sign and zero flags from that byte.",
        "اضبط علمَي الإشارة والصفر من البايت."
      ],
      [
        "    jns .finish",
        "Jump over the increment for a clear sign bit.",
        "تخطَّ الزيادة إذا كان بت الإشارة صفراً."
      ],
      [
        "    inc eax",
        "A negative byte falls through to this instruction.",
        "يصل البايت السالب إلى هذه التعليمة دون قفزة."
      ],
      [
        ".finish:",
        "Rejoin the common printing sequence.",
        "عُد إلى تسلسل الطباعة المشترك."
      ]
    ],
    output: "1",
    task: [
      "Try zero. Does JNS include zero? Explain with SF.",
      "جرّب الصفر. هل تشمل JNS الصفر؟ فسّر باستخدام SF."
    ]
  },
  "learn-study-loop-proof": {
    name: [
      "Count set bits by clearing one",
      "عدّ الآحاد بمحو واحد كل مرّة"
    ],
    body: [
      [
        "    mov ecx, 0x54",
        "54 hexadecimal has three one bits.",
        "تحوي 54 بالست عشري ثلاثة آحاد."
      ],
      [
        "    xor eax, eax",
        "Count how often a bit is removed.",
        "عُدّ مرّات إزالة بت."
      ],
      [
        ".again:",
        "Return here with fewer one bits each time.",
        "عُد إلى هنا بعدد آحاد أقل كل مرّة."
      ],
      [
        "    test ecx, ecx",
        "Check whether the working copy is zero.",
        "افحص هل أصبحت نسخة العمل صفراً."
      ],
      [
        "    jz .done",
        "Stop before subtracting from zero.",
        "توقّف قبل الطرح من صفر."
      ],
      [
        "    lea edx, [rcx-1]",
        "Form a copy one smaller than the current word.",
        "كوّن نسخة تقلّ بواحد عن الكلمة الحالية."
      ],
      [
        "    and ecx, edx",
        "The lowest set bit is the only one cleared by this AND.",
        "يُمحى أدنى بت مضبوط وحده بهذه العملية."
      ],
      [
        "    inc eax",
        "Count one removed bit.",
        "احسب بتّاً محذوفاً واحداً."
      ],
      [
        "    jmp .again",
        "Repeat on the reduced copy.",
        "كرّر بالنسخة المُختزلة."
      ],
      [
        ".done:",
        "EAX now holds the population count.",
        "يحمل EAX عدد البتّات المضبوطة."
      ]
    ],
    output: "3",
    task: [
      "Trace zero, one and FF. Give a bound on iterations for any byte.",
      "تتبّع الصفر والواحد وFF وضع حدّاً لعدد الدورات لأي بايت."
    ],
    project: [
      "Compare this algorithm with an eight-step shift loop on zero, every single-bit byte, 55, AA and FF. Log both results and iteration counts. Explain the zero case.",
      "قارن الخوارزمية بحلقة إزاحة من ثماني خطوات على صفر وكل بايت ذي بت واحد مضبوط و55 وAA وFF. سجّل الناتجين وعدد الدورات وفسّر حالة الصفر."
    ]
  },
  "learn-study-call-site": {
    name: [
      "Call a leaf helper",
      "استدعاء دالة طرفية"
    ],
    body: [
      [
        "    mov edi, 12",
        "Pass the first integer argument in EDI.",
        "مرّر أول وسيط صحيح في EDI."
      ],
      [
        "    call .twice",
        "Push the continuation address and enter the helper.",
        "ادفع عنوان المتابعة وادخل الدالة المساعدة."
      ],
      [
        "    jmp .report",
        "After return skip over the helper body.",
        "بعد العودة تخطَّ جسم الدالة المساعدة."
      ],
      [
        ".twice:",
        "This leaf makes no nested calls.",
        "لا تُجري هذه الدالة استدعاءات أخرى."
      ],
      [
        "    lea eax, [rdi+rdi]",
        "Return twice the argument in EAX.",
        "ضع ضعف الوسيط في EAX للإرجاع."
      ],
      [
        "    ret",
        "Pop the continuation address back into RIP.",
        "استعد عنوان المتابعة في RIP من المكدّس."
      ],
      [
        ".report:",
        "Execution continues with the normal printf setup.",
        "يستمرّ التنفيذ بتحضير الطباعة المعتاد."
      ]
    ],
    output: "24",
    task: [
      "Use a helper returning three times its argument and trace both return addresses.",
      "اجعل الدالة تعيد ثلاثة أمثال وسيطها وتتبّع عنوانَي العودة."
    ],
    related: "#stack"
  },
  "learn-asm-abi": {
    name: [
      "Pass two integer arguments",
      "تمرير وسيطين صحيحين"
    ],
    body: [
      [
        "    mov edi, 17",
        "System V AMD64 uses EDI for the low 32 bits of argument one.",
        "تستخدم الاتفاقية EDI للبتّات الدنيا الـ32 من الوسيط الأول."
      ],
      [
        "    mov esi, 5",
        "Use ESI for the second integer.",
        "استخدم ESI للعدد الثاني."
      ],
      [
        "    call .difference",
        "Transfer control with the stack aligned before CALL.",
        "انقل التحكّم بعد محاذاة المكدّس قبل CALL."
      ],
      [
        "    jmp .show",
        "Skip the definition after the helper returns.",
        "تخطَّ التعريف بعد عودة الدالة المساعدة."
      ],
      [
        ".difference:",
        "The callee interprets the two registers by agreement.",
        "تفسّر الدالة المستدعاة السجلّين وفق الاتفاقية."
      ],
      [
        "    mov eax, edi",
        "Copy the first argument into the return register.",
        "انسخ الوسيط الأول إلى سجل الإرجاع."
      ],
      [
        "    sub eax, esi",
        "Subtract the second argument in 32-bit arithmetic.",
        "اطرح الوسيط الثاني بحساب من 32 بتّاً."
      ],
      [
        "    ret",
        "Return to the jump following CALL.",
        "عُد إلى القفزة التي تلي CALL."
      ],
      [
        ".show:",
        "The next call reuses ESI for a different argument.",
        "يعيد الاستدعاء التالي استخدام ESI لوسيط مختلف."
      ]
    ],
    output: "12",
    task: [
      "Swap the arguments and predict the unsigned result modulo 2³².",
      "بدّل الوسيطين وتوقّع النتيجة بلا إشارة بترديد 2³²."
    ]
  },
  "learn-study-align": {
    name: [
      "Measure call alignment",
      "قياس محاذاة الاستدعاء"
    ],
    body: [
      [
        "    mov rax, rsp",
        "Copy the adjusted stack pointer without moving the stack.",
        "انسخ مؤشّر المكدّس بعد ضبطه دون تحريك المكدّس."
      ],
      [
        "    and eax, 15",
        "The low four bits give the remainder modulo sixteen. The pointer itself stays in RSP.",
        "تعطي البتّات الأربع الدنيا باقي القسمة على 16 ويبقى المؤشّر نفسه في RSP."
      ]
    ],
    output: "0",
    task: [
      "Compute the remainder at entry on paper and compare with the measured pre-call remainder. Keep the call aligned.",
      "احسب الباقي عند الدخول على الورق وقارنه بالباقي المقاس قبل الاستدعاء. حافظ على المحاذاة."
    ],
    related: "#stack"
  },
  "learn-asm-encode": {
    name: [
      "Measure instruction length",
      "قياس طول تعليمة"
    ],
    body: [
      [
        ".first:",
        "Name the first byte of the instruction.",
        "سمِّ أول بايت من التعليمة."
      ],
      [
        "    mov eax, 42",
        "GNU as encodes a one-byte opcode and a four-byte immediate here.",
        "يُصدر المجمّع هنا رمز عملية من بايت وقيمة فورية من أربعة بايتات."
      ],
      [
        ".after:",
        "Name the first address beyond that instruction.",
        "سمِّ أول عنوان بعد التعليمة."
      ],
      [
        "    mov eax, OFFSET FLAT:.after-.first",
        "The assembler subtracts same-section labels. This value replaces 42 before printing.",
        "يطرح المجمّع عنواني وسمين في القسم نفسه وتحلّ القيمة محلّ 42 قبل الطباعة."
      ]
    ],
    output: "5",
    task: [
      "Inspect your compiled example with objdump -d -Mintel. Count the bytes for MOV and compare with the printed difference.",
      "افحص المثال المترجم باستخدام objdump -d -Mintel وعُدّ بايتات MOV وقارنها بالفرق المطبوع."
    ],
    related: "#core/sections"
  },
  "learn-study-units": {
    name: [
      "Follow a sum through the CPU",
      "تتبّع مجموع داخل المعالج"
    ],
    body: [
      [
        "    mov eax, 12",
        "Place the first operand in a register.",
        "ضع المعامل الأول في سجلّ."
      ],
      [
        "    add eax, 9",
        "The arithmetic unit computes 21. The destination is also a source.",
        "تحسب وحدة الحساب الناتج 21 والسجلّ الوجهة هو أحد المصدرين أيضاً."
      ],
      [
        "    mov DWORD PTR [rsp], eax",
        "Store four bytes in the eight bytes reserved by main.",
        "خزّن أربعة بايتات في المساحة ذات الثمانية بايتات التي حجزتها main."
      ],
      [
        "    xor eax, eax",
        "Clear the register without changing the stored copy.",
        "صفّر السجلّ من دون تغيير النسخة المخزّنة."
      ],
      [
        "    mov eax, DWORD PTR [rsp]",
        "Load the copy back. This describes visible results, independent of caching.",
        "أعد تحميل النسخة. نصف النتيجة الظاهرة بصرف النظر عن التخزين المؤقت."
      ]
    ],
    output: "21",
    task: [
      "Predict the output if you remove the load. Check the register and saved value separately.",
      "توقّع الناتج إن حذفت التحميل وافحص السجلّ والقيمة المحفوظة كلّاً على حدة."
    ],
    related: "#core/datapath"
  },
  "learn-study-mnemonic": {
    name: [
      "Read Intel operand order",
      "قراءة ترتيب معاملات إنتل"
    ],
    body: [
      [
        "    mov ecx, 6",
        "MOV copies the right operand to the left.",
        "تنسخ MOV المعامل الأيمن إلى الأيسر."
      ],
      [
        "    imul eax, ecx, 3",
        "The three-operand form writes the product to EAX and preserves ECX.",
        "تكتب الصيغة ثلاثية المعاملات حاصل الضرب في EAX وتُبقي ECX كما هو."
      ],
      [
        "    sub eax, ecx",
        "Read this as EAX minus ECX. The result replaces EAX.",
        "اطرح ECX من EAX وضع الناتج في EAX."
      ]
    ],
    output: "12",
    task: [
      "Reverse the operands of SUB. Explain why the printed register now holds 18.",
      "اعكس معاملي SUB واشرح لماذا صار السجلّ المطبوع يحمل 18."
    ]
  },
  "learn-study-operands": {
    name: [
      "Combine memory, register and immediate operands",
      "الجمع بين الذاكرة والسجلّ والقيمة الفورية"
    ],
    body: [
      [
        "    mov DWORD PTR [rsp], 14",
        "The explicit size tells the assembler how many bytes to store for the literal.",
        "يحدّد الحجم الصريح للمجمّع عدد البايتات التي سيخزّنها للقيمة الثابتة."
      ],
      [
        "    mov eax, 2",
        "Here the register name fixes the width.",
        "يحدّد اسم السجلّ هنا عرض العملية."
      ],
      [
        "    add eax, [rsp]",
        "Brackets read the integer at RSP. RSP itself stays unchanged.",
        "يقرأ القوسان العدد عند عنوان RSP وتبقى قيمة RSP ثابتة."
      ]
    ],
    output: "16",
    task: [
      "Use two words at offsets 0 and 2 with MOVZX. Add them and verify that neither word overlaps the other.",
      "استعمل كلمتين بإزاحتين 0 و2 مع MOVZX واجمعهما وتحقّق من عدم تداخل الكلمتين."
    ],
    related: "#core/stride"
  },
  "learn-study-rip": {
    name: [
      "Measure a skipped interval",
      "قياس المسافة التي تجاوزتها قفزة"
    ],
    body: [
      [
        "    lea rax, [rip + .end]",
        "RIP-relative addressing uses the next instruction address plus a displacement. LEA reads no data.",
        "تجمع العنونة النسبية عنوان التعليمة التالية والإزاحة ولا تقرأ LEA بيانات الذاكرة."
      ],
      [
        "    lea rcx, [rip + .start]",
        "Calculate the earlier label address using this instruction’s own displacement.",
        "احسب عنوان الوسم الأسبق بإزاحة هذه التعليمة."
      ],
      [
        "    sub rax, rcx",
        "Subtract addresses to get a distance in bytes.",
        "اطرح العنوانين لتحصل على المسافة بالبايت."
      ],
      [
        "    jmp .end",
        "Continue after the padding.",
        "تابع بعد الحشو."
      ],
      [
        ".start: nop",
        "A single NOP occupies one byte here even though execution skips it.",
        "تشغل NOP بايتاً هنا رغم أن التنفيذ يتجاوزها."
      ],
      [
        ".end:",
        "Printing begins at this address.",
        "تبدأ الطباعة عند هذا العنوان."
      ]
    ],
    output: "1",
    task: [
      "Add two NOPs before .end. Compare the distance with the disassembly of your program.",
      "أضف تعليمتَي NOP قبل ‎.end وقارن المسافة بتفكيك برنامجك."
    ]
  },
  "learn-study-return": {
    name: [
      "Consume a function result",
      "استخدام قيمة تُعيدها دالة"
    ],
    body: [
      [
        "    call .price",
        "CALL saves the address of the following ADD on the stack.",
        "تحفظ CALL عنوان تعليمة ADD التالية على المكدّس."
      ],
      [
        "    add eax, 2",
        "The caller uses the returned integer before another call can overwrite it.",
        "يستخدم المستدعي العدد العائد قبل أن يكتب استدعاء آخر فوقه."
      ],
      [
        "    jmp .done",
        "Skip the function body on the way to printing.",
        "تجاوز جسم الدالة في طريقك إلى الطباعة."
      ],
      [
        ".price: mov eax, 15",
        "Return a 32-bit integer in EAX under the System V ABI.",
        "ضع عدداً من 32 بت في EAX لإعادته وفق اتفاقية System V."
      ],
      [
        "    ret",
        "Resume at ADD using the saved address.",
        "استأنف عند ADD بالعنوان المحفوظ."
      ],
      [
        ".done:",
        "The result is ready for the output wrapper.",
        "الناتج جاهز لروتين الإخراج."
      ]
    ],
    output: "17",
    task: [
      "Pass a quantity in EDI and multiply it by 15 inside .price. Test quantities zero and three.",
      "مرّر كمية في EDI واضربها في 15 داخل ‎.price واختبر الكميتين صفر وثلاثة."
    ]
  },
  "learn-study-preserve-reg": {
    name: [
      "Borrow a preserved register",
      "استعارة سجلّ واجب الحفظ"
    ],
    body: [
      [
        "    push rbx",
        "Save all 64 bits of the caller’s RBX before using its low half.",
        "احفظ بتات RBX الأربعة والستين للمستدعي قبل استخدام نصفه الأدنى."
      ],
      [
        "    mov ebx, 19",
        "Writing EBX also clears the high half of RBX.",
        "تصفّر الكتابة في EBX النصف الأعلى من RBX أيضاً."
      ],
      [
        "    lea eax, [rbx + rbx*2]",
        "Form three times the value without accessing memory.",
        "احسب ثلاثة أضعاف القيمة دون قراءة الذاكرة."
      ],
      [
        "    pop rbx",
        "Restore RBX and the original stack alignment before printf.",
        "استعد RBX ومحاذاة المكدّس الأصلية قبل printf."
      ]
    ],
    output: "57",
    task: [
      "Substitute R12 and R12D consistently. Confirm the saved register is restored in your debugger.",
      "استبدل السجلّين على نحو متّسق بـ R12 وR12D وتحقّق من الاستعادة في المنقّح."
    ]
  },
  "learn-study-kernel": {
    name: [
      "Interpret a modeled read result",
      "تفسير نتيجة قراءة محاكاة"
    ],
    body: [
      [
        "    mov rax, -9",
        "Model a negative raw Linux read result. This exercise issues no read request.",
        "حاكِ نتيجة سالبة لقراءة خام في لينكس. لا يُرسل التمرين طلب قراءة."
      ],
      [
        "    test rax, rax",
        "Set the sign flag from bit 63. Zero means end of file for a positive-length regular file read.",
        "اضبط علم الإشارة من البت 63. يدلّ الصفر على نهاية الملف العادي عند طلب طول موجب."
      ],
      [
        "    sets al",
        "Record whether the modeled result was negative. This overwrites its low byte.",
        "سجّل هل كانت النتيجة سالبة. يغيّر ذلك بايتها الأدنى."
      ],
      [
        "    movzx eax, al",
        "Discard the other bits to print exactly zero or one.",
        "تخلّص من البتّات الأخرى لطباعة صفر أو واحد فقط."
      ]
    ],
    output: "1",
    task: [
      "Classify −9, 0 and 12 separately. Compare the original value before writing AL.",
      "صنّف ‎−9 و0 و12 كلّاً على حدة وقارن القيمة الأصلية قبل الكتابة في AL."
    ]
  },
  "learn-study-interfaces": {
    name: [
      "Account for a partial write",
      "حساب المتبقّي بعد كتابة جزئية"
    ],
    body: [
      [
        "    mov edx, 12",
        "Model the third argument of Linux x86-64 write, the requested byte count.",
        "حاكِ الوسيط الثالث لطلب write في لينكس x86-64 وهو عدد البايتات المطلوب."
      ],
      [
        "    mov eax, 7",
        "Assume a successful short result. No system call runs in this calculation.",
        "افترض كتابة ناجحة جزئية. لا يُنفّذ هذا الحساب نداء نظام."
      ],
      [
        "    sub rdx, rax",
        "Subtract the bytes written only after assuming the result lies between zero and the request.",
        "اطرح البايتات المكتوبة بعد افتراض أن الناتج بين الصفر والعدد المطلوب."
      ],
      [
        "    mov eax, edx",
        "The small remainder fits in the output register.",
        "يتّسع سجلّ الإخراج للباقي الصغير."
      ]
    ],
    output: "5",
    task: [
      "Test a complete write. Add a separate negative-result path before subtracting and explain why it matters.",
      "اختبر كتابة كاملة وأضف مساراً مستقلاً للنتيجة السالبة قبل الطرح واشرح أهميته."
    ]
  },
  "learn-study-decode-origin": {
    name: [
      "Separate opcode and operand bytes",
      "فصل رمز العملية عن بايتات المعامل"
    ],
    body: [
      [
        "    lea rcx, [rip + .record]",
        "Locate a synthetic byte record. These bytes are data for the decoder.",
        "حدّد موقع سجلّ بايتات اصطناعي يُستخدم بياناتٍ لفكّ الترميز."
      ],
      [
        "    mov eax, DWORD PTR [rcx + 1]",
        "Skip the known B8 opcode and load its four-byte little-endian immediate in this example.",
        "تجاوز رمز العملية المعلوم B8 واقرأ القيمة الفورية المؤلفة من أربعة بايتات بدءاً بالأقل أهمية."
      ],
      [
        "    jmp .next",
        "Execution skips the record.",
        "يتجاوز التنفيذ السجلّ."
      ],
      [
        ".record: .byte 0xb8, 0x02, 0x01, 0, 0",
        "The synthetic record represents MOV EAX, 258. It has no prefix.",
        "يمثّل السجلّ الاصطناعي MOV EAX, 258 ولا يحمل بادئة."
      ],
      [
        ".next:",
        "Print the immediate as an unsigned integer.",
        "اطبع القيمة الفورية كعدد بلا إشارة."
      ]
    ],
    output: "258",
    task: [
      "Swap the first two operand bytes and predict the number. Explain why this fixed rule cannot decode arbitrary instructions.",
      "بدّل أول بايتين للمعامل وتوقّع العدد. اشرح لماذا لا تصلح هذه القاعدة الثابتة لفكّ أي تعليمة."
    ]
  }
};
