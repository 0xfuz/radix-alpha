export const flowIds = [
  "beacon",
  "orbit",
  "harbor"
];
export function isFlow(id) {
  return flowIds.some((key)=>key === id);
}
export const investigations = {
  beacon: {
    title: [
      "Beacon · Does the reader ever finish?",
      "المنارة · هل ينتهي القارئ؟"
    ],
    level: [
      "Guided lab",
      "مختبر موجّه"
    ],
    brief: [
      "A station sends a small routing table with each batch of measurements. An operator reports that a batch timed out. Test two explanations. Was the path merely long, or would the reader repeat the same decisions forever?",
      "ترسل محطّة جدول توجيه صغيراً مع كل دفعة قياسات. أفاد المشغّل بانتهاء المهلة قبل إتمام إحدى الدفعات. اختبر تفسيرين. هل كان المسار طويلاً فحسب، أم أن القارئ سيكرّر القرارات نفسها بلا نهاية؟"
    ],
    rule: [
      "Compare the original table with revision A from the header start. A valid repair stops immediately after the last distinct state on the original path. It must preserve the order and values of all those readings. Record the first repeated state, the length of its cycle, the changed destination byte in A and the final sum.",
      "قارن الجدول الأصلي بالمراجعة A من نقطة البداية المحددة في الترويسة. يجب أن يتوقّف التصحيح السليم فور معالجة آخر حالة متميّزة في المسار الأصلي مع الحفاظ على ترتيب القراءات وقيمها. سجّل أول حالة تكرّرت وطول دورتها وموضع بايت الوجهة الذي تغيّر في A والمجموع النهائي."
    ],
    hints: [
      [
        "Use two columns for row and bank. Mark a pair only when you are about to read it.",
        "استخدم عمودين للصفّ والبنك. علّم الزوج عند الاستعداد لقراءته فقط."
      ],
      [
        "Number visits from zero. Subtract the index of the first visit to a pair from the next visit to that same pair.",
        "رقّم الزيارات من الصفر. اطرح رقم الزيارة الأولى للزوج من رقم الزيارة التالية للزوج نفسه."
      ],
      [
        "For the revised destination, add the size of one full table to the original file offset. Include the final reading even when its destination is FF.",
        "لموضع الوجهة المعدّلة أضف حجم جدول كامل إلى الإزاحة الأصلية في الملف. احتسب القراءة الأخيرة حتى إن كانت وجهتها FF."
      ]
    ],
    digest: "713f5b9c345ab67b461d54129ae74b7d558859caa1815bb22f36ec7f1ce61172"
  },
  orbit: {
    title: [
      "Orbit · The missing readings",
      "المدار · القراءات المفقودة"
    ],
    level: [
      "Medium",
      "متوسط"
    ],
    brief: [
      "Two revisions end a stalled telemetry batch. One silently discards valid measurements. Your evidence must distinguish a complete batch from a fast one.",
      "تنهي مراجعتان دفعة قياسات متوقّفة، لكن إحداهما تهمل قراءات سليمة دون تنبيه. استخدم الأدلة للتمييز بين اكتمال الدفعة وسرعة معالجتها."
    ],
    rule: [
      "Test only the declared entry. Choose the revision that visits each distinct original state in the same order, emits the same value at each visit and stops before the first repetition. A matching sum by itself is insufficient. Justify the rejection of the other revision using the first lost reading.",
      "اختبر نقطة الدخول المعلنة وحدها. اختر المراجعة التي تزور الحالات المتميّزة للمسار الأصلي بالترتيب نفسه وتنتج القيمة ذاتها في كل زيارة ثم تتوقّف قبل أوّل تكرار. لا يكفي تطابق المجموع وحده. برّر رفض المراجعة الأخرى بتحديد أول قراءة ضاعت."
    ],
    hints: [
      [
        "A record can be reached through either bank. Track the incoming bank before choosing the destination.",
        "يمكن بلوغ السجلّ عبر أيّ من البنكين. تتبّع البنك عند الدخول قبل اختيار الوجهة."
      ],
      [
        "Keep an ordered list up to, but excluding, the first repeated pair. That is your reference batch.",
        "احتفظ بقائمة مرتّبة حتى ما قبل أوّل زوج مكرّر. هذه هي الدفعة المرجعية."
      ],
      [
        "Compare the destination bytes actually read in the reference and candidate paths. Give the offset in the chosen table, measured from the beginning of the file.",
        "قارن بايتات الوجهة المقروءة فعلاً في مساري المرجع والمراجعة. أعطِ إزاحة البايت في الجدول المختار محسوبة من بداية الملف."
      ]
    ],
    digest: "7d90ac02cfc664469895585002678a8b4b4f2d175928d265ab81403d0978f5bb"
  },
  harbor: {
    title: [
      "Harbor · A restart from any row",
      "المرفأ · استئناف من أيّ صفّ"
    ],
    level: [
      "Hard",
      "صعب"
    ],
    brief: [
      "After an interruption, the collector can resume at any row and either bank. Both proposed revisions finish the batch from the header entry. Decide which one guarantees termination on every permitted restart.",
      "بعد الانقطاع يستطيع الجامع الاستئناف من أيّ صفّ وفي أيّ بنك. تكمل كلتا المراجعتين الدفعة من نقطة دخول الترويسة. حدّد أيّهما تضمن انتهاء المعالجة من كل نقطة استئناف مسموح بها."
    ],
    rule: [
      "This review tests termination only. Some readings may intentionally be dropped. Check both banks of every row separately. Report how many starting pairs loop in the rejected table. For the selected revision report its first changed destination offset along the header path and the sum from that start. Explain why a single successful replay cannot certify the repair.",
      "تختبر المراجعة شرط الانتهاء وحده وقد يُستغنى عن بعض القراءات عمداً. افحص كلّ بنك من كلّ صفّ على حدة. سجّل عدد أزواج البداية التي تدور بلا نهاية في الجدول المرفوض. للمراجعة المختارة سجّل إزاحة أول وجهة متغيّرة على مسار الترويسة والمجموع من تلك البداية. فسّر لماذا لا تكفي تجربة ناجحة واحدة لاعتماد التصحيح."
    ],
    hints: [
      [
        "List all entry pairs before tracing. An entry hidden from the normal path is still legal.",
        "عدّد أزواج الدخول قبل التتبّع. يظلّ الدخول غير الظاهر في المسار العادي مسموحاً."
      ],
      [
        "Reset the visited set between trials. Joining a previous trial does not prove a cycle in this trial.",
        "أفرغ مجموعة الحالات التي زرتها بين التجارب. التقاء مسارك بمسار تجربة سابقة لا يثبت وجود دورة في التجربة الحالية."
      ],
      [
        "Count starts that lead into a cycle as well as starts on the cycle itself. For a counterexample, include one complete repeating path.",
        "احسب البدايات المؤدّية إلى دورة والبدايات الواقعة على الدورة نفسها. قدّم مساراً متكرّراً كاملاً كمثال مضادّ."
      ]
    ],
    digest: "fe6e61236b89c16fc6edac3ce276eb2faa44aa71d207425514fcb75e12c78161"
  }
};
export const instructions = [
  [
    "A state is everything the reader needs to decide its next move. Here that means a row number and a bank. A bank selects one of two destinations stored in the same row. Neither the running total nor the number of visits influences that choice.",
    "الحالة هي كلّ ما يحتاج إليه القارئ لتحديد خطوته التالية. هنا تتكوّن من رقم صفّ وبنك. يختار البنك إحدى وجهتين مخزّنتين في الصفّ نفسه. لا يؤثّر المجموع الجاري ولا عدد الزيارات في هذا الاختيار."
  ],
  [
    "Suppose a row points back to itself but switches banks. On the next visit the reader uses the other destination and may stop. Repeating the row alone proves nothing. Repeating the entire pair in an unchanged table forces the same future decisions. With N rows there are only 2N pairs. If 2N visits finish without a stop, the next pair must already have appeared.",
    "افترض أن صفّاً يشير إلى نفسه ويبدّل البنك. في الزيارة التالية يستخدم القارئ الوجهة الأخرى وقد يتوقّف. لا يثبت تكرار الصفّ وحده وجود دورة. أمّا تكرار الزوج كاملاً في جدول ثابت فيفرض تكرار القرارات التالية. في جدول من N صفوف لا يوجد سوى 2N زوجاً. إذا اكتملت 2N زيارة دون توقّف فلا بدّ أن الزوج التالي ظهر من قبل."
  ],
  [
    "In an isolated local workspace open the original as read-only data with a hex viewer. Verify its SHA-256 fingerprint to identify the exact bytes. Use a copy for notes. Work out the first two visits before using the model. Change only the table, keeping the starting state fixed.",
    "افتح الأصل كبيانات للقراءة فقط في عارض ست عشري داخل مساحة عمل محلية معزولة. تحقّق من بصمة SHA-256 لتحديد البايتات بدقّة. استخدم نسخة لتدوين الملاحظات. احسب الزيارتين الأوليين قبل استخدام النموذج. غيّر الجدول وحده وثبّت حالة البداية."
  ],
  [
    "A cycle length counts transitions between visits to the same pair. If a pair first occurs at visit 2 and reappears at visit 5, the period is 3. Do not add the repeated reading a second time. A stop produces a final sum. A cycle has only a partial sum at the point where we stop tracing.",
    "طول الدورة هو عدد الانتقالات بين زيارتين للزوج نفسه. إذا ظهر الزوج أول مرة في الزيارة 2 ثم تكرّر في الزيارة 5 فطول الدورة 3. لا تجمع القراءة المكرّرة مرة ثانية. يعطي التوقّف مجموعاً نهائياً، أمّا الدورة فلها مجموع جزئي عند إنهاء التتبّع."
  ]
];
export const flowFields = {
  repeatRow: [
    "Original · row of the first repeated state",
    "الأصل · رقم الصفّ في أوّل زوج مكرّر"
  ],
  bank: [
    "Original · bank in that pair",
    "الأصل · البنك في ذلك الزوج"
  ],
  period: [
    "Original · cycle length",
    "الأصل · طول الدورة"
  ],
  candidate: [
    "Accepted revision",
    "المراجعة المقبولة"
  ],
  offset: [
    "Revision · first changed destination on the path (file offset)",
    "المراجعة · موضع أوّل وجهة متغيّرة على المسار من بداية الملف"
  ],
  total: [
    "Revision · final sum from the header start",
    "المراجعة · المجموع النهائي من نقطة الدخول المحدّدة في الترويسة"
  ],
  cycles: [
    "Rejected revision · number of starts that loop",
    "المراجعة المرفوضة · عدد البدايات التي تؤدي إلى دورات"
  ]
};
export const inspection = [
  [
    "Open the download as raw bytes in a read-only hex viewer. Compare its SHA-256 digest with the one above. A digest is a short identifier calculated from the file contents. A mismatch means you should stop and check your copy. The check on this page covers the copy fetched by RADIX only.",
    "افتح الملف المنزّل على هيئة بايتات خام في عارض ستّ عشري للقراءة فقط. قارن بصمة SHA-256 بالقيمة أعلاه. البصمة معرّف موجز يُحسب من محتويات الملف. إذا اختلفت البصمتان فتوقّف وراجع نسختك. يقتصر فحص الصفحة على النسخة التي جلبها RADIX."
  ],
  [
    "A viewer often shows 16 bytes per line. Add the line address to the column number to get the file offset. A line marked 10 in hexadecimal starts at decimal 16. Its third byte is at decimal 18. Changing the display width moves the byte on screen without changing its offset.",
    "يعرض كثير من العارضات 16 بايتاً في السطر. اجمع عنوان السطر ورقم العمود لتحصل على الإزاحة من بداية الملف. يبدأ السطر الذي يحمل الرقم 10 بالستّ عشري عند الإزاحة 16 بالعشري. يقع البايت الثالث منه عند الإزاحة 18 بالعشري. يغيّر عرض السطر موضع البايت على الشاشة وتبقى إزاحته ثابتة."
  ],
  [
    "Record the offsets and raw bytes from your viewer before using the model. In a separate column write the path you infer from them. Compare matching rows in the two tables. If your path diverges from the model, find the first difference and check which bank you used there.",
    "سجّل الإزاحات والبايتات الخام التي تراها في العارض قبل استخدام النموذج. اكتب في عمود منفصل المسار الذي تستنتجه منها. قارن الصفوف المتناظرة في الجدولين. إذا اختلف مسارك عن مسار النموذج فحدّد أوّل اختلاف وتحقّق من البنك الذي استخدمته عنده."
  ]
];
