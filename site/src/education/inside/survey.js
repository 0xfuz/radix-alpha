const contents = [
  "Two Linux x86-64 debug builds, source, three binary inputs and build commands.",
  "نسختان للتنقيح على لينكس x86-64 وشيفرة المصدر وثلاث عيّنات ثنائية وأوامر البناء."
];
const stripped = [
  "Stripped Linux x86-64 ELF, bilingual instructions and build record.",
  "برنامج ELF مجرّد من الرموز للينكس x86-64 وتعليمات باللغتين وسجلّ البناء."
];
export const downloads = {
  frost: {
    title: [
      "Frost",
      "الصقيع"
    ],
    category: [
      "Guided lab · Signed conversion · Easy",
      "مختبر موجّه · تحويل الإشارة · سهل"
    ],
    brief: [
      "A station reports heat in the cold. Follow one byte through a C assignment and compare two builds.",
      "تُبلغ محطّة عن حرارة في البرد. تتبّع بايتاً واحداً عند إسناد قيمة في C وقارن نسختَي البرنامج."
    ],
    contents,
    digest: "e202c9a1ff9848e555a6b0e53b4c0d2c7ed3e21d9837555940ce7f24eb42c007"
  },
  solstice: {
    title: [
      "Solstice",
      "الانقلاب الشمسي"
    ],
    category: [
      "Signed data · Medium · Offline",
      "بيانات بإشارة · متوسط · دون اتصال"
    ],
    brief: [
      "Reconcile two alarm policies across ten stations in an original stripped executable.",
      "قارن سياستَي تنبيه لعشر محطات في برنامج أصلي مجرّد من رموز التنقيح."
    ],
    contents: stripped,
    digest: "ac802e58d76e3313b4e820cbff11fbed0bd36f5240bbe7479e0a83adb79f0b27"
  },
  margin: {
    title: [
      "Margin",
      "الهامش"
    ],
    category: [
      "Guided lab · Exact fit · Easy",
      "مختبر موجّه · التطابق التام · سهل"
    ],
    brief: [
      "A recorder drops the last valid booking. Compare three adjacent requests and isolate a one-character error.",
      "يُسقط المسجّل آخر حجز صالح. قارن ثلاثة طلبات متجاورة واعزل خطأً من محرف واحد."
    ],
    digest: "3bc8a9c38ce5efdfd09d40b70214df5535358e42b51abaf01d806a488abf141c",
    contents
  },
  tide: {
    title: [
      "Tide",
      "المدّ"
    ],
    category: [
      "Guided lab · Arithmetic contracts · Medium",
      "مختبر موجّه · شروط الحساب · متوسط"
    ],
    brief: [
      "Three bytes arrive but the average has no denominator. Separate a missing measurement from a missing file.",
      "تصل ثلاثة بايتات لكنّ حساب المتوسط يفتقر إلى مقام صالح. ميّز غياب القياس من غياب الملف."
    ],
    digest: "725ad4ee8f8e1e194c2b927a3163ef047a7fec94a516c8308a0a43addc218dbb",
    contents
  },
  horizon: {
    title: [
      "Horizon",
      "الأفق"
    ],
    category: [
      "Decision masks · Medium · Offline",
      "أقنعة القرار · متوسط · دون اتصال"
    ],
    brief: [
      "Recover the mask of booking decisions that change between two policies in a stripped ELF.",
      "استخرج قناع قرارات الحجز التي تتغيّر بين سياستين في ملف تنفيذي مجرّد من الرموز."
    ],
    contents: stripped,
    digest: "adbab1eebdacf3b2e1a1a7aa049ba4ffa37349493cbcace8f4f35377278a5270"
  },
  delta: {
    title: [
      "Delta",
      "الدلتا"
    ],
    category: [
      "Data processing · Medium · Offline",
      "معالجة البيانات · متوسط · دون اتصال"
    ],
    brief: [
      "Reconstruct a four-digit survey summary from seven windows. Some windows have no usable readings.",
      "أعد بناء ملخّص مسح من أربع خانات لسبع نوافذ يخلو بعضها من قراءات صالحة."
    ],
    contents: stripped,
    digest: "fd2f5b7fcfdcacf0377c48cb6258b9a8a661f5bf7320006d8ae5d6457a9dafdd"
  }
};
export const investigations = {
  frost: {
    model: "signedness",
    topic: "inside/learn-asm-byte",
    arena: "solstice",
    cwe: 195,
    cve: "CVE-2025-27363",
    title: [
      "How can a cold reading trigger a heat alarm?",
      "كيف يتسبّب قياس بارد في إنذار حرارة؟"
    ],
    context: [
      "MITRE describes a signed value converted to an unsigned type in a font library. The conversion contributed to an incorrect size calculation. Frost isolates the change in numerical meaning. It compares scalar readings only. No vendor code, fonts or memory corruption are involved.",
      "تصف MITRE تحويلاً من نوع بإشارة إلى نوع بلا إشارة في مكتبة خطوط. أسهم التحويل في حساب حجم غير صحيح. ندرس في الصقيع تغيّر المعنى العددي وحده بمقارنة قياسات مفردة، دون شيفرة المنتج أو ملفات خطوط أو إفساد للذاكرة."
    ],
    contract: [
      "Each file contains exactly one byte. Read it as a signed measurement using two’s complement. Bytes 0 through 127 keep their value. For 128 through 255 subtract 256. Only a reading above 100 should print HOT. Predict the labels for 64, FF and 65 in hexadecimal.",
      "يحتوي كل ملف على بايت واحد. اقرأه كقياس بإشارة وفق المتمّم لاثنين (two’s complement). احتفظ بالقيم من 0 إلى 127 واطرح 256 من القيم من 128 إلى 255. لا تظهر HOT إلا إذا تجاوز القياس 100. توقّع النتائج للبايتات 64 وFF و65 بالست عشري."
    ],
    diagnose: [
      "At entry to hot, record reading. Advance one source line to finish the assignment. Compare value with reading before the comparison. Use p (int)value to request decimal output when GDB also prints a character. Repeat with frost-fixed.",
      "عند دخول الدالة hot دوّن reading. تقدّم سطر مصدر واحداً لإتمام الإسناد ثم قارن value وreading قبل تنفيذ الشرط. استخدم p (int)value لعرض العدد عشرياً إذا أظهر GDB محرفاً معه. كرّر التجربة مع frost-fixed."
    ],
    fault: "uint8_t value = (uint8_t)reading;",
    repair: "int value = reading;",
    fn: "hot",
    results: "64   OK   0   OK   0\nFF   HOT  0   OK   0\n65   HOT  0   HOT  0",
    why: [
      "The reader decodes FF correctly as −1. Converting to an unsigned eight-bit value gives 255 because the result is reduced modulo 256. The corrected local keeps the signed value. Recheck equality and the first valid alarm. Then try 80 and 7F in hex to test the sign boundary.",
      "يفكّ القارئ FF على نحو صحيح فيحصل على ‎−1. يعطي التحويل إلى ثمانية بتات بلا إشارة القيمة 255 لأننا نأخذ الباقي بترديد 256. يحتفظ المتغيّر المصحّح بالقيمة ذات الإشارة. اختبر التساوي وأول إنذار صحيح ثم جرّب 80 و7F بالست عشري عند حدّ الإشارة."
    ],
    quiz: [
      "Which pair of labels should byte 80 in hex produce, original first?",
      "ما النتيجتان للبايت 80 بالست عشري بدءاً بالنسخة الأصلية؟"
    ],
    choices: [
      "OK / OK",
      "HOT / HOT",
      "HOT / OK"
    ],
    correct: 2
  },
  margin: {
    model: "capacity",
    topic: "academy/c/c-branch",
    arena: "horizon",
    cwe: 193,
    cve: "CVE-2002-1745",
    title: [
      "Which bookings fit?",
      "أيّ الحجوزات تتّسع لها المساحة؟"
    ],
    context: [
      "MITRE lists a historical file-extension comparison in which a four-letter extension matched a three-letter one and exposed source. A comparison can be wrong by one even when every byte is accessible. Require the intended length and compare the whole field.",
      "تورد MITRE حالة تاريخية طابقت فيها لاحقة من أربعة أحرف أخرى من ثلاثة فانكشفت شيفرة المصدر. قد يخطئ شرط المقارنة بمقدار واحد حتى لو أمكن قراءة كل بايت. تحقّق من الطول المطلوب وقارن الحقل كاملاً."
    ],
    contract: [
      "Here the capacity is twelve bytes with no reserved terminator. Byte zero gives current usage and byte one the request. A valid usage cannot exceed twelve. No data is copied. Predict the outcome for six, seven and eight requested bytes with five used.",
      "السعة هنا اثنا عشر بايتاً ولا نحجز بايت نهاية. يحدّد البايت صفر الاستخدام الحالي والبايت الأول الطلب. لا يتجاوز الاستخدام الصالح اثني عشر. لا تُنسخ بيانات. توقّع قرار طلب ستة وسبعة وثمانية بايتات عند استخدام خمسة."
    ],
    diagnose: [
      "In fits, stop after the subtraction. Record used, need and room. Step across the return in each build. Identify which comparison drops a request that consumes every remaining byte.",
      "توقّف في fits بعد الطرح وسجّل used وneed وroom. تتبّع العودة في كل نسخة. حدّد المقارنة التي تُسقط طلباً يستهلك كل البايتات المتبقية."
    ],
    fault: "return need < room;",
    repair: "return need <= room;",
    fn: "fits",
    results: "05 06   KEEP 0   KEEP 0\n05 07   DROP 0   KEEP 0\n05 08   DROP 0   DROP 0",
    why: [
      "A strict comparison silently reserves one extra byte. With no terminator in this format equality must pass. Keep the usage check before subtracting and test the first oversized request as a negative control.",
      "تحجز المقارنة الصارمة بايتاً زائداً ضمنياً. لا توجد نهاية محجوزة هنا لذا يجب قبول التساوي. أبقِ فحص الاستخدام قبل الطرح واختبر أول طلب زائد كضابط سلبي."
    ],
    quiz: [
      "With twelve used and zero requested, what should the corrected version print?",
      "عند استخدام اثني عشر وطلب صفر، ماذا تطبع النسخة المصحّحة؟"
    ],
    choices: [
      "DROP",
      "KEEP",
      "GUARD"
    ],
    correct: 1
  },
  tide: {
    model: "average",
    topic: "academy/python/division",
    arena: "delta",
    cwe: 369,
    cve: "CVE-2007-2237",
    title: [
      "When does a denominator disappear?",
      "متى يختفي المقام؟"
    ],
    context: [
      "MITRE records division by zero after a height of zero reached a calculation. A program can stop unexpectedly when a divisor is invalid. Check the divisor that actually reaches the arithmetic operation and define the empty case explicitly.",
      "تسجّل MITRE قسمة على صفر بعد وصول ارتفاع صفري إلى عملية حسابية. قد يتوقف البرنامج فجأة مع مقام غير صالح. افحص المقام الذي يصل فعلاً إلى العملية وحدّد معالجة الحالة الفارغة صراحةً."
    ],
    contract: [
      "The input is exactly three unsigned bytes. Zero means missing. Divide the sum by the number retained and discard the remainder. A classroom guard intercepts an invalid operation in the original. Neither build divides by zero or crashes.",
      "المدخل ثلاثة بايتات بلا إشارة بالضبط. يعني الصفر فقدان القياس. اقسم المجموع على عدد القيم المحتفظ بها وأهمل الباقي. يعترض حاجز تعليمي العملية غير الصالحة في الأصل. لا تقسم أيّ نسخة على صفر ولا تنهار."
    ],
    diagnose: [
      "Break at mean and compare sum and count for cases one and two. Follow the returned sentinel into study. Record output and status separately. A truncated file exits with status two before mean.",
      "توقّف عند mean وقارن sum وcount للعيّنتين الأولى والثانية. تتبّع القيمة الخاصة المعادة إلى study. سجّل الناتج والحالة منفصلين. يخرج الملف الناقص بحالة اثنين قبل mean."
    ],
    fault: "if (!count) return -2;  // GUARD",
    repair: "if (!count) return -1;  // EMPTY",
    fn: "mean",
    results: "00 08 04   006   0   006   0\n00 00 00   GUARD 3   EMPTY 0\n00 00 07   007   0   007   0",
    why: [
      "The file length stays three even when filtering removes every reading. The correction handles the empty group before the guard. It preserves valid averages. Returning a numeric zero would invent a measurement.",
      "يبقى طول الملف ثلاثة حتى حين تستبعد التصفية جميع القراءات. يعالج التصحيح المجموعة الفارغة قبل الحاجز ويحفظ المتوسطات الصالحة. إعادة صفر عددي تختلق قياساً."
    ],
    quiz: [
      "What does the correction print for bytes 00 07 08?",
      "ماذا يطبع التصحيح للبايتات ‎00 07 08؟"
    ],
    choices: [
      "005",
      "008",
      "007"
    ],
    correct: 2
  }
};
export const extraChallenges = {
  solstice: {
    task: [
      "Each of ten stations has a sample byte and a positive limit. An alarm requires a reading strictly above its limit. The old display treats samples as unsigned. The corrected display uses signed two’s complement. Enter the corrected alarm count followed by the sum of station numbers whose decision changed. Number stations from one and use two decimal digits per part. Replace the trial below, omit the newline.",
      "لكلّ من عشر محطات بايت قياس وحدّ موجب. لا يصدر التنبيه إلا إذا تجاوز القياس الحدّ. تقرأ الشاشة القديمة القياس بلا إشارة وتستخدم المصحّحة المتمّم لاثنين بإشارة. اكتب عدد التنبيهات بعد التصحيح ثم مجموع أرقام المحطات التي تغيّر قرارها. ابدأ الترقيم من واحد واستخدم خانتين عشريتين لكل جزء. استبدل قيمة التجربة دون إضافة سطر جديد."
    ],
    command: "file solstice\nprintf %s 0000 | ./solstice",
    hints: [
      [
        "Keep one line per station and two decision columns. The limit is the second byte of each pair.",
        "اكتب سطراً لكل محطة وعمودين للقرارين. الحدّ هو البايت الثاني من كل زوج."
      ],
      [
        "Read the sample as an integer from 0 to 255. If it is at least 128, subtract 256 for the signed column only.",
        "اقرأ القياس عدداً من 0 إلى 255. إذا بلغ 128 أو أكثر فاطرح 256 في عمود القراءة بإشارة فقط."
      ],
      [
        "For a changed decision add the station’s position, starting at one. Count all true results in the signed column separately.",
        "عند تغيّر القرار أضف ترتيب المحطة بدءاً بواحد. احسب عدد النتائج الصحيحة في عمود الإشارة بصورة مستقلة."
      ]
    ]
  },
  horizon: {
    task: [
      "Each booking starts fresh. Which of eight decisions change when an exact fit becomes legal? Form a bit mask with bit zero for the first booking. Send its value as four decimal digits with leading zeros and no newline. Replace the trial below.",
      "يبدأ كل حجز مستقلاً. أيّ القرارات الثمانية تتغيّر عند قبول التطابق التام؟ كوّن قناعاً يبدأ بالبت صفر للحجز الأول. أرسل قيمته بأربع خانات عشرية مع الأصفار البادئة ودون سطر جديد. استبدل التجربة أدناه."
    ],
    command: "file horizon\nprintf %s 0000 | ./horizon",
    hints: [
      [
        "Find the repeated three-byte records. Each has its own capacity.",
        "ابحث عن السجلات المتتالية من ثلاثة بايتات. لكل سجل سعته."
      ],
      [
        "The fields are capacity, usage and request. Compute remaining room before comparing.",
        "الحقول هي السعة والاستخدام والطلب. احسب المتبقي قبل المقارنة."
      ],
      [
        "For each disagreement at index i, add 2 raised to i once. Convert the final mask to decimal.",
        "لكل اختلاف عند الفهرس i أضف اثنين مرفوعاً للقوة i مرّة واحدة. حوّل القناع الأخير إلى عشري."
      ]
    ]
  },
  delta: {
    task: [
      "Seven independent windows each contain four bytes. Ignore the two marker values 0 and 9. Send two digits for the empty window count followed by two for the sum of the individual integer means. Use decimal with leading zeros and no newline.",
      "تحتوي كل نافذة من سبع نوافذ مستقلّة أربعة بايتات. تجاهل العلامتين 0 و9. أرسل خانتين لعدد النوافذ الفارغة ثم خانتين لمجموع المتوسطات الصحيحة المنفردة. استخدم العشري مع الأصفار البادئة ودون سطر جديد."
    ],
    command: "file delta\nprintf %s 0000 | ./delta",
    hints: [
      [
        "Find the outer and inner loop bounds before reading the table.",
        "حدّد حدَّي الحلقتين الخارجية والداخلية قبل قراءة الجدول."
      ],
      [
        "A marker contributes neither to the sum nor to the count. Restart both for every window.",
        "لا تسهم العلامة في المجموع أو العدد. صفّرهما مع كل نافذة."
      ],
      [
        "An empty window increments only the first counter. Drop the remainder of each valid division before adding the results.",
        "تزيد النافذة الفارغة العدّاد الأول وحده. أهمل باقي كل قسمة صالحة قبل جمع النتائج."
      ]
    ]
  }
};
