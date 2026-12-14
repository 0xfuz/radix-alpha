import { downloads } from "./survey.js";
export const pulse = {
  ...downloads,
  daybreak: {
    title: [
      "Daybreak",
      "الفجر"
    ],
    category: [
      "Guided lab · Numeric truncation",
      "مختبر موجّه · البتر العددي"
    ],
    brief: [
      "A light meter reports the same result for 44 and 300. Find where the readings become indistinguishable, then verify a one-line repair.",
      "يعرض مقياس الضوء النتيجة نفسها للقراءتين 44 و300. حدّد أين يختفي الفرق بينهما ثم تحقّق من إصلاح بسطر واحد."
    ],
    contents: [
      "Two executables, C and assembly source, two samples and a Python comparison script.",
      "ملفان تنفيذيان وشيفرة C والتجميع وعيّنتان وسكربت للمقارنة ببايثون."
    ],
    digest: "ea840ddfb5fbb0323dc120f6039fa61ce0caac7c40e14d74439167af9286f79a"
  },
  meridian: {
    title: [
      "Meridian",
      "خط الزوال"
    ],
    category: [
      "Control flow · Medium · Offline",
      "تدفّق التحكّم · متوسط · دون اتصال"
    ],
    brief: [
      "A route crosses itself in two lanes. Recover the first recurring state and the length of its cycle from a stripped program.",
      "يتقاطع المسار مع نفسه في ممرّين. استخرج أول حالة متكرّرة وطول دورتها من برنامج مجرّد من الرموز."
    ],
    contents: [
      "Independent executable, build record and bilingual brief.",
      "برنامج تنفيذي مستقل وسجل بناء وتعليمات باللغتين."
    ],
    digest: "5c756784798bc54083d09e6fd9b255cea6c6c93d5e38455f2d2c9f9372610955"
  },
  nightfall: {
    title: [
      "Nightfall",
      "الغسق"
    ],
    category: [
      "Reverse engineering · Easy · Offline",
      "هندسة عكسية · سهل · دون اتصال"
    ],
    brief: [
      "Six light pulses, one incomplete display. Recover the full energy total from a stripped executable and use it to obtain the flag.",
      "ست نبضات ضوئية وشاشة تعرض جزءاً من النتيجة. استخرج مجموع الطاقة الكامل من ملف تنفيذي جُرّد من رموزه واستخدمه للحصول على العَلَم."
    ],
    contents: [
      "One stripped executable, build record and bilingual brief. No lab files needed.",
      "ملف تنفيذي مجرّد من الرموز وسجلّ بناء وتعليمات باللغتين. لا تحتاج إلى ملفات المختبر."
    ],
    digest: "39e0402463ec001f575928efd442088c79462dcf613ed5bc04f86e6c8c950ffb"
  }
};
export const isPulse = (id)=>Object.hasOwn(pulse, id);
export const isolation = [
  "Use only these RADIX programs in a disposable Linux x86-64 virtual machine. Take a snapshot, disconnect networking and shared folders, and work as an ordinary user. Compare the ZIP digest before extracting. Check every member and stop on any mismatch. Revert the snapshot when done.",
  "استخدم برامج راديكس هذه فقط داخل آلة افتراضية مؤقتة بنظام لينكس x86-64. خذ لقطة للحالة وافصل الشبكة والمجلدات المشتركة واعمل بحساب عادي. قارن بصمة الحزمة قبل فكّها وافحص كل ملف وتوقّف عند أي اختلاف. استعد اللقطة بعد الانتهاء."
];
export const caseStudy = [
  [
    "Daybreak reads exactly two synthetic bytes. The first counts units and the second counts groups of 256. This order is called little-endian. The unsigned reading ranges from 0 to 65,535. Above 200 the meter must print HIGH. At or below 200 it must print NORMAL.",
    "يقرأ الفجر بايتين اصطناعيين بالضبط. يحصي الأول الآحاد والثاني مجموعات من 256. يسمّى ترتيب البايت الأقل وزناً أولاً little-endian. تتراوح القراءة بلا إشارة من 0 إلى 65535. يجب عرض HIGH فوق 200 وNORMAL عند 200 أو أقل."
  ],
  [
    "One byte has only 256 possible values. Converting to an unsigned eight-bit type keeps the remainder after division by 256. The conversion is defined in C. The mistake is using that shorter result to classify the entire reading. A bright event can disappear from the report.",
    "للبايت الواحد 256 قيمة ممكنة فقط. يحتفظ التحويل إلى ثمانية بتات بلا إشارة بباقي القسمة على 256. هذا سلوك محدّد في لغة C. يكمن الخطأ في تصنيف القراءة بأكملها باستخدام النتيجة المبتورة، وقد تختفي بذلك إضاءة قوية من التقرير."
  ]
];
export const context = [
  "CWE-197 describes information lost when a number is narrowed. MITRE lists CVE-2009-0231 as a length truncation linked to a heap overflow. Microsoft documents the incident in its Embedded OpenType font engine. Daybreak is an original educational reconstruction of the weakness. It only mislabels readings, uses no font code and does not reproduce that CVE.",
  "يصف CWE-197 فقدان المعلومات عند تضييق التمثيل العددي. تربط MITRE بتر الطول في CVE-2009-0231 بفيض في ذاكرة الكومة، وتوثّق مايكروسوفت الحادثة في محرّك خطوط Embedded OpenType. الفجر محاكاة تعليمية أصلية لفئة الضعف. يقتصر أثره على خطأ في تصنيف القراءات ولا يستخدم شيفرة الخطوط ولا يعيد إنتاج تلك الثغرة."
];
export const sources = [
  [
    "MITRE · CWE-197",
    "https://cwe.mitre.org/data/definitions/197.html"
  ],
  [
    "Microsoft · MS09-029",
    "https://learn.microsoft.com/en-us/security-updates/securitybulletins/2009/ms09-029"
  ],
  [
    "WG14 · N1570 §6.3.1.3",
    "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf"
  ]
];
export const frames = [
  {
    title: [
      "Decode",
      "فكّ الترميز"
    ],
    note: [
      "Read offsets +0 and +1 in file order. Each extra unit in the high byte adds 256 to the reading. Try changing only that byte.",
      "اقرأ الإزاحتين ‎+0 و‎+1 بترتيب الملف. تضيف كل زيادة بمقدار واحد في البايت الأعلى 256 إلى القراءة. جرّب تغيير ذلك البايت وحده."
    ],
    code: [
      "sample[0] | (sample[1] << 8)",
      "sample[0] | (sample[1] << 8)"
    ]
  },
  {
    title: [
      "Store",
      "التخزين"
    ],
    note: [
      "The original stores only the low byte. The correction retains both. Widening an already truncated value cannot restore a missing byte.",
      "تخزّن النسخة الأصلية البايت الأدنى فقط وتحتفظ المصحّحة بكليهما. توسيع قيمة مبتورة بعد التخزين لن يستعيد البايت المفقود."
    ],
    code: [
      "uint8_t level = (uint8_t)reading;",
      "uint16_t level = reading;"
    ]
  },
  {
    title: [
      "Compare",
      "المقارنة"
    ],
    note: [
      "Each branch compares its own stored value with 200. A matching label can hide lost information. Compare 256 with 511 to see why.",
      "يقارن كل مسار قيمته المخزّنة بالعدد 200. قد يتطابق التصنيف رغم فقدان معلومات. قارن 256 و511 لتفهم السبب."
    ],
    code: [
      "return level > 200;",
      "return level > 200;"
    ]
  }
];
export const steps = [
  {
    title: [
      "Identify the build and inputs",
      "تعرّف على البناء والمدخلات"
    ],
    text: [
      "ELF is the executable format. Look for the class, machine and file type in its header. Use od to print hexadecimal bytes without address columns. Predict both labels before starting either program.",
      "‏ELF صيغة الملف التنفيذي. ابحث في الترويسة عن الفئة والمعمارية ونوع الملف. اطبع البايتات بالست عشري من دون أعمدة العناوين باستخدام od. توقّع التصنيفين قبل تشغيل البرنامجين."
    ],
    command: "file daybreak daybreak-fixed\nreadelf -h daybreak\nod -An -tx1 control.bin\nod -An -tx1 bright.bin",
    observation: [
      "Static inspection · Both are little-endian x86-64 ELF64 executables with debug information. The control contains 2C 00 and the bright sample 2C 01. Hexadecimal 2C is 44, so the second reading is 44 + 256 = 300. Only offset +1 changes.",
      "فحص ساكن · كلاهما ملف تنفيذي ELF64 بمعمارية x86-64 وترتيب الأقل وزناً أولاً مع معلومات التنقيح. تحتوي العيّنة الضابطة على ‎2C 00 والمضيئة على ‎2C 01. تعادل ‎2C العدد 44، فتكون القراءة الثانية 44 + 256 = 300. تتغيّر الإزاحة ‎+1 فقط."
    ]
  },
  {
    title: [
      "Locate the narrowing operation",
      "حدّد موضع البتر"
    ],
    text: [
      "Disassembly translates machine bytes into instructions. Compare classify in Intel syntax. Under System V AMD64 the low 16 bits of the first integer argument are in DI. Follow the value through EAX to the local variable. AL and AX select the low 8 and 16 bits. Which store reaches the comparison?",
      "يحوّل التفكيك بايتات الآلة إلى تعليمات. قارن الدالة classify بصياغة Intel. وفق اتفاقية System V AMD64 يحمل DI أدنى 16 بت من الوسيط الصحيح الأول. تتبّع القيمة عبر EAX إلى المتغيّر المحلي. يشير AL إلى أدنى 8 بت وAX إلى أدنى 16 بت. أي تخزين يصل إلى المقارنة؟"
    ],
    command: "objdump -Mintel -d --disassemble=classify daybreak\nobjdump -Mintel -d --disassemble=classify daybreak-fixed",
    listing: "daybreak        mov BYTE PTR [rbp-0x1],al\n                cmp BYTE PTR [rbp-0x1],0xc8\ndaybreak-fixed  mov WORD PTR [rbp-0x2],ax\n                cmp WORD PTR [rbp-0x2],0xc8",
    observation: [
      "Measured instruction excerpts · GCC 16.2.0, no optimization. Both compare against hexadecimal C8 (200). The original stores a byte where the correction stores a word. In Ghidra, compare the decompiler’s inferred type with the actual store width. Other builds may use different instructions.",
      "مقتطفات تعليمات مرصودة · GCC 16.2.0 بلا تحسين. تقارن النسختان بالعدد الست عشري C8 أي 200. تخزّن الأصلية بايتاً وتخزّن المصحّحة كلمة من بايتين. قارن في Ghidra النوع الذي يستنتجه مفكّك الشيفرة بعرض التخزين الفعلي. قد تتغيّر التعليمات في بناء آخر."
    ]
  },
  {
    title: [
      "Run a controlled comparison",
      "أجرِ مقارنة مضبوطة"
    ],
    text: [
      "Redirect each file to standard input. Record the build, exact bytes, output and exit status. A zero status means processing succeeded. It says nothing about the correctness of the label. A one-byte file should be rejected with INVALID and status 2.",
      "وجّه كل ملف إلى الإدخال القياسي. سجّل البناء والبايتات الفعلية والمخرجات وحالة الخروج. الصفر يعني نجاح المعالجة ولا يضمن صحة التصنيف. يُفترض رفض ملف من بايت واحد بالرسالة INVALID والحالة 2."
    ],
    command: 'for meter in ./daybreak ./daybreak-fixed; do\n  "$meter" < control.bin; echo $?\n  "$meter" < bright.bin; echo $?\n  head -c 1 bright.bin | "$meter"; echo $?\ndone',
    observation: [
      "QEMU 11.1.2 CPU emulation · The control printed NORMAL in both builds. The bright sample printed NORMAL in the original and HIGH after repair. All four returned zero. Both rejected the short input. The control helps rule out a patch that always prints HIGH.",
      "محاكاة المعالج عبر QEMU 11.1.2 · ظهرت NORMAL للضابطة في النسختين. أعطت المضيئة NORMAL في الأصلية وHIGH بعد الإصلاح. أعادت التجارب الأربع صفراً ورُفض المدخل القصير في النسختين. تساعد الضابطة على استبعاد إصلاح يطبع HIGH دائماً."
    ]
  },
  {
    title: [
      "Inspect the argument and local storage",
      "افحص الوسيط والتخزين المحلي"
    ],
    text: [
      "Set a breakpoint to pause before assignment. Examine DI, then two bytes at the address of reading. Step over the assignment before printing level as a decimal integer. Repeat with daybreak-fixed. If source lines are missing, use the supplied debug builds in the extracted directory.",
      "ضع نقطة توقّف قبل الإسناد. افحص DI ثم بايتين عند عنوان reading. نفّذ الإسناد قبل عرض level عدداً عشرياً. كرّر التجربة مع daybreak-fixed. إذا غابت سطور المصدر فاستخدم نسختَي التنقيح المرفقتين داخل المجلد المستخرج."
    ],
    command: "gdb -q ./daybreak\nbreak classify\nrun < bright.bin\ninfo registers di\nx/2bx &reading\nnext\nprint /d level\ncontinue\nquit",
    observation: [
      "GDB on QEMU · Both arguments were 0x012C with bytes 2C 01 in memory. After assignment, level was 44 and 300 respectively. The decoder preserved the high byte. The assignment lost it. A debugger may also show a character beside a byte value.",
      "‏GDB مع QEMU · كان الوسيط ‎0x012C في النسختين وظهر البايتان ‎2C 01 في الذاكرة. بعد الإسناد أصبحت قيمة level تساوي 44 و300 على الترتيب. احتفظ فكّ الترميز بالبايت الأعلى وفقده الإسناد. قد يعرض المنقّح أيضاً محرفاً بجانب قيمة البايت."
    ]
  },
  {
    title: [
      "Mutate inputs and verify the patch",
      "غيّر المدخلات وتحقّق من التصحيح"
    ],
    text: [
      "A fuzzer varies inputs and looks for a signal. A crash detector would miss this error. The Python script uses an independent rule for the full number and compares output and status. It combines six low bytes near zero, 200 and 255 with four high bytes, then adds three invalid lengths. Read the script before running it.",
      "يغيّر اختبار التشويش المدخلات ويبحث عن إشارة خطأ. لن يكتشف مراقب الانهيار هذا العيب. يطبّق سكربت بايثون قاعدة مستقلة على العدد الكامل ويقارن المخرجات والحالة. يقرن ست قيم للبايت الأدنى قرب الصفر و200 و255 بأربع قيم للبايت الأعلى ثم يضيف ثلاثة أطوال غير صالحة. اقرأ السكربت قبل تشغيله."
    ],
    command: "cat sweep.py\npython3 -B sweep.py",
    observation: [
      "QEMU comparison · 12 of 27 cases disagreed before the patch and zero afterwards. The correction keeps the full unsigned 16-bit value through the comparison. These cases do not exhaust the input space. In your notes, separate your observations from the model, identify the first differing store and propose one new test.",
      "مقارنة عبر QEMU · خالفت 12 حالة من 27 القاعدة قبل التصحيح ولم تخالفها أي حالة بعده. يحتفظ الإصلاح بالقيمة الكاملة من 16 بت بلا إشارة حتى المقارنة. لا تغطّي الحالات كل المدخلات. افصل في ملاحظاتك ما رصدته عن النموذج وحدّد أول تخزين مختلف واقترح اختباراً جديداً."
    ]
  }
];
export const challenge = {
  task: [
    "The pulses are synthetic. PANEL shows only the low byte in hexadecimal. Start with the trial below inside your isolated guest. Inspect the loop and reconstruct the total. Send exactly four uppercase hexadecimal digits on standard input, without a prefix or newline. Replace 0000 with your result.",
    "النبضات اصطناعية. يعرض PANEL البايت الأدنى وحده بالست عشري. ابدأ بالتجربة أدناه داخل الآلة المعزولة. افحص الحلقة وأعد حساب المجموع. أرسل أربع خانات ست عشرية بأحرف كبيرة عبر الإدخال القياسي من دون بادئة أو سطر جديد. استبدل 0000 بنتيجتك."
  ],
  command: "file nightfall\nprintf %s 0000 | ./nightfall",
  hints: [
    [
      "Look for a loop that visits six adjacent pairs of bytes. Compare the increment of the loop counter with the stride in the data.",
      "ابحث عن حلقة تزور ستة أزواج متجاورة من البايتات. قارن زيادة عدّاد الحلقة بالمسافة بين الأزواج في البيانات."
    ],
    [
      "Each pair gives intensity and duration. Multiply them. Follow the product into two accumulators of different widths.",
      "يمثّل كل زوج شدة النبضة ومدّتها. اضربهما معاً وتتبّع الناتج إلى متغيّرين يجمعانه بعرضين مختلفين."
    ],
    [
      "Sum the six products without dropping carries. The last two hexadecimal digits should match PANEL. Pad on the left to four digits.",
      "اجمع النواتج الستة مع الاحتفاظ بالحمل. يفترض أن تتطابق آخر خانتين ست عشريتين مع PANEL. أكمل العدد بأصفار من اليسار حتى أربع خانات."
    ]
  ]
};
export const notebook = [
  [
    "Tool versions, build and input bytes",
    "إصدارات الأدوات والبناء وبايتات الإدخال"
  ],
  [
    "Observed outputs, exit status and debugger values",
    "المخرجات المرصودة وحالة الخروج وقيم المنقّح"
  ],
  [
    "First differing store, patch result and one untested case",
    "أول تخزين مختلف ونتيجة التصحيح وحالة لم تُختبر"
  ]
];
export const meridian = {
  task: [
    "The synthetic route starts at station 0 in lane 0. Find the first station and lane pair visited twice. A state is recorded on arrival, before any lane change. Count transitions between visits. Send four decimal digits without a newline. Use one digit for the station, one for its incoming lane and two for the cycle length. Replace the trial value below.",
    "يبدأ المسار الاصطناعي من المحطة 0 والممر 0. جد أول زوج من محطة وممر تزوره مرتين. سجّل الحالة عند الوصول قبل تغيير الممر وعُدّ الانتقالات بين الزيارتين. أرسل أربع خانات عشرية بلا سطر جديد، خانة للمحطة وأخرى لممر الدخول وخانتين لطول الدورة. استبدل قيمة التجربة أدناه."
  ],
  command: "file meridian\nprintf %s 0000 | ./meridian",
  hints: [
    [
      "Look for a table of three-byte records. Separate the current lane from the next one.",
      "ابحث عن جدول بسجلات من ثلاثة بايتات. افصل الممر الحالي عن الممر التالي."
    ],
    [
      "Read the destination at offset 0 or 1 using the incoming lane. Offset 2 toggles the lane when set.",
      "اختر الوجهة عند الإزاحة 0 أو 1 حسب ممر الدخول. تبدّل القيمة 1 عند الإزاحة 2 الممر."
    ],
    [
      "Number the visits. Subtract the first visit number of the repeated pair from its next visit number. Keep any leading zero.",
      "رقّم الزيارات. اطرح رقم أول زيارة للزوج المتكرّر من رقم الزيارة التالية له واحتفظ بالصفر البادئ."
    ]
  ]
};
