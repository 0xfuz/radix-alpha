import { investigations as survey } from "./survey.js";
import { pulse } from "./pulse.js";
import { investigations } from "./flow.js";
import { unitById } from "./catalog.js";
export const levels = {
  Easy: [
    "Easy",
    "سهل"
  ],
  Medium: [
    "Medium",
    "متوسط"
  ],
  Hard: [
    "Hard",
    "صعب"
  ],
  Insane: [
    "Insane",
    "بالغ الصعوبة"
  ]
};
export const labs = {
  daybreak: {
    title: pulse.daybreak.title,
    kind: [
      "ELF · Debugging",
      "ELF · التنقيح"
    ],
    level: "Easy",
    brief: pulse.daybreak.brief,
    topic: "academy/c/c-casting",
    prep: [
      "C type conversions",
      "تحويل الأنواع في C"
    ],
    model: "inside/daybreak?view=model",
    file: "daybreak.zip",
    digest: pulse.daybreak.digest,
    method: [
      "Before opening the debugger, predict the output for 200 and 201. The first is the last normal reading. Now keep the low byte fixed and change only the high byte.",
      "قبل فتح المنقّح توقّع النتيجة عند 200 و201. الأولى آخر قراءة عادية. ثبّت البايت الأدنى وغيّر الأعلى وحده."
    ],
    command: "od -An -tx1 control.bin bright.bin",
    control: [
      "Separate the decoder from the comparison. A correct argument followed by an incorrect local value identifies the conversion as the first point of loss.",
      "افصل فكّ الترميز عن المقارنة. إذا صحّ الوسيط وأخطأت القيمة المحلية فقد وقع الفقد أولاً عند التحويل."
    ]
  },
  beacon: {
    title: [
      "Beacon",
      "المنارة"
    ],
    kind: [
      "ELF · Loop termination",
      "ELF · انتهاء الحلقات"
    ],
    level: "Medium",
    brief: [
      "Compare a ten-visit limit with a reader that recognizes a cycle. Test both builds on the same routing tables.",
      "قارن حدّ عشر زيارات بقارئ يتعرّف على الدورة. اختبر البناءين على جدولي التوجيه نفسيهما."
    ],
    topic: "academy/python/sets",
    prep: [
      "Sets and repeated values",
      "المجموعات والقيم المتكرّرة"
    ],
    model: "inside/beacon?view=model",
    file: "beacon.zip",
    digest: "8ebd3449f17fc216acb8ebbfc6a90ea18d9da1eb48fa03ccdb163835c7d6b878",
    method: [
      "The ZIP contains two bounded Linux readers, original C source and the same RFL1 file used below. Break inside walk at line 12 of beacon.c in the corrected build. Record row and bank before each transition. Line one follows the original table and line two follows A. Neither reader can run forever.",
      "تتضمّن الحزمة قارئَين محدودَين للينكس ومصدر C وملف RFL1 نفسه المستخدم أدناه. توقّف داخل walk عند السطر 12 من beacon.c في النسخة المصحّحة. سجّل الصف والبنك قبل كل انتقال. يتبع السطر الأول الجدول الأصلي والثاني المراجعة A. كلا القارئين محدود الخطوات."
    ],
    command: "file beacon beacon-fixed\n./beacon < beacon.rdx\n./beacon-fixed < beacon.rdx\ngdb -q ./beacon-fixed\nbreak beacon.c:12\nrun < beacon.rdx\nprint row\nprint bank\ncontinue",
    control: [
      "Measured under QEMU · The original reached LIMIT on table one. The correction recognized CYCLE before consuming a repeated pair. Both printed STOP on A. A budget alone cannot prove repetition. With five rows and two banks, only ten different pairs exist. Compare the reader fix with the separate destination change in A.",
      "رُصد عبر QEMU · بلغ الأصل LIMIT على الجدول الأول. اكتشف التصحيح CYCLE قبل استهلاك الزوج ثانيةً. طبع كلاهما STOP على A. لا يثبت حدّ الخطوات وحده التكرار. لخمسة صفوف وبنكين عشرة أزواج ممكنة فقط. قارن إصلاح القارئ بتعديل الوجهة المستقل في A."
    ]
  },
  margin: {
    ...pulse.margin,
    level: "Easy",
    kind: [
      "ELF · Off by one",
      "ELF · خطأ بمقدار واحد"
    ],
    topic: survey.margin.topic,
    prep: [
      "C conditionals",
      "الشروط في C"
    ],
    model: "core/capacity",
    file: "margin.zip",
    method: survey.margin.contract,
    command: "file margin",
    control: survey.margin.why
  },
  tide: {
    ...pulse.tide,
    level: "Medium",
    kind: [
      "ELF · Division",
      "ELF · القسمة"
    ],
    topic: survey.tide.topic,
    prep: [
      "Division and remainder",
      "القسمة والباقي"
    ],
    model: "core/average",
    file: "tide.zip",
    method: survey.tide.contract,
    command: "file tide",
    control: survey.tide.why
  },
  frost: {
    ...pulse.frost,
    level: "Easy",
    kind: [
      "ELF · Signed conversion",
      "ELF · تحويل الإشارة"
    ],
    topic: survey.frost.topic,
    prep: [
      "Signed bytes",
      "البايتات ذات الإشارة"
    ],
    model: "core/signedness",
    file: "frost.zip",
    method: survey.frost.contract,
    command: "file frost",
    control: survey.frost.why
  },
  "binding-review": {
    title: [
      "Station · Linker policy",
      "المحطة · سياسة الربط"
    ],
    kind: [
      "ELF · Static analysis",
      "ELF · تحليل ساكن"
    ],
    level: "Medium",
    brief: [
      "Inspect two Linux builds of the same object. Separate the request for early symbol binding from the range of memory marked for protection.",
      "افحص بناءين للكائن نفسه في لينكس. ميّز طلب الربط المبكر للرموز عن نطاق الذاكرة المحدّد للحماية."
    ],
    topic: "academy/c/c-link",
    prep: [
      "Object files and linking",
      "ملفات الكائنات والربط"
    ],
    model: "core/permissions",
    file: "inside/station.zip",
    digest: "18e47b33a81a92854bb32730c3b8241f3b9101dd0799f53881df080674783b16",
    method: [
      "Static inspection only. In each program header table find GNU_RELRO. Record MemSiz in hex, then convert both sizes to bytes before subtracting. Look separately in the dynamic section for NOW. The common object is your control.",
      "فحص ساكن فقط. جد GNU_RELRO في كل جدول لترويسات البرنامج. سجّل MemSiz بالست عشري ثم حوّل الحجمين إلى بايتات قبل الطرح. ابحث بشكل مستقل عن NOW في القسم الديناميكي. ملف الكائن المشترك هو الضابط."
    ],
    command: "readelf -lW north.elf south.elf\nreadelf -dW north.elf south.elf",
    control: [
      "A segment can exist in both files even if their binding policies differ. Report what the loader is asked to do. These headers alone cannot establish runtime permissions.",
      "قد يظهر المقطع في الملفين رغم اختلاف سياسة الربط. دوّن ما طُلب من المحمّل فعله. لا تكفي الترويسات لإثبات أذونات وقت التشغيل."
    ]
  },
  format: {
    title: [
      "Reconstruct a measurement capture",
      "إعادة بناء لقطة قياسات"
    ],
    kind: [
      "Data · Binary records",
      "بيانات · سجلات ثنائية"
    ],
    level: "Medium",
    brief: [
      "Rebuild the last committed reading for each channel from an ITB1 file. Explain why the final row can be misleading.",
      "أعد بناء آخر قراءة معتمدة لكل قناة من ملف ITB1 وفسّر كيف يمكن أن يضلّلك الصف الأخير."
    ],
    topic: "academy/python/records",
    prep: [
      "Binary records",
      "السجلات الثنائية"
    ],
    model: "academy/python/records?view=model",
    file: "inside/field.zip",
    digest: "4ea74c0ec217f24f09bb2fe8c5cecef43e9fda5cec163457fa63d0a05a4f3bcd",
    method: [
      "Start with the 12-byte header. Multiply the record count by six and add twelve. Compare with the physical length before interpreting a single signed reading. Mark provisional rows in a separate column.",
      "ابدأ بترويسة من 12 بايتاً. اضرب عدد السجلات في ستة وأضف اثني عشر. قارن بالطول الفعلي قبل تفسير أي قراءة بإشارة. ميّز الصفوف المؤقتة في عمود مستقل."
    ],
    command: "wc -c capture.itb\nod -An -tx1 -N12 capture.itb",
    control: [
      "Try a paper example. A channel commits 9 then reports a provisional 2. Its current value is still 9. A complete file and an authoritative reading are different claims.",
      "جرّب مثالاً ورقياً. اعتمدت قناة القيمة 9 ثم أرسلت 2 مؤقتاً. تبقى القيمة 9. اكتمال الملف واعتماد القراءة مسألتان منفصلتان."
    ]
  },
  ownership: {
    title: [
      "Audit a buffer-lifetime repair",
      "تدقيق إصلاح لعمر مخزن"
    ],
    kind: [
      "Model · Memory lifetime",
      "نموذج · عمر الذاكرة"
    ],
    level: "Medium",
    brief: [
      "Use an authored ledger to distinguish a stale view from a request that exceeds the available bytes.",
      "استخدم سجلّاً تعليمياً لتمييز عرض انتهت صلاحيته من طلب يتجاوز البايتات المتاحة."
    ],
    topic: "academy/c/c-heap",
    prep: [
      "Allocation and lifetime",
      "الحجز وعمر الكائن"
    ],
    model: "heap",
    file: "inside/ledger.zip",
    digest: "634e4d005eb22f9fbd6a123c6bcf1d160c651b98dc9fdb1fae68a4f7a6ecd2ee",
    method: [
      "Make two columns for every event. Does the generation match? Do six bytes per record fit? Check both even after one has failed. This is an authored decision ledger, without a process trace.",
      "أنشئ لكل حدث عمودين. هل يتطابق الجيل؟ هل تتسع المساحة لستة بايتات لكل سجل؟ افحص الشرطين حتى إن فشل أحدهما. هذا سجلّ قرارات مؤلّف بلا تتبّع لعملية حيّة."
    ],
    command: "head ledger.csv\ngrep -A6 itb_permits reader.c",
    control: [
      "For two records in twelve bytes, change just the generation. The size check still passes. Changing the span to eleven with the original generation isolates the other failure.",
      "لسجلّين في اثني عشر بايتاً غيّر الجيل فقط. يبقى فحص الحجم ناجحاً. خفّض المساحة إلى أحد عشر مع الجيل الأصلي لعزل السبب الآخر."
    ]
  },
  "campaign-review": {
    title: [
      "Boundary campaign",
      "اختبار الحدود"
    ],
    kind: [
      "Data · Patch verification",
      "بيانات · فحص التصحيح"
    ],
    level: "Hard",
    brief: [
      "Check admission rules against 29 archived cases. Group synthetic crash reports without guessing a cause.",
      "اختبر قواعد القبول على 29 حالة مؤرشفة وصنّف تقارير أعطال اصطناعية دون افتراض السبب."
    ],
    topic: "academy/python/controls",
    prep: [
      "Boundary tests and controls",
      "اختبارات الحدود والضوابط"
    ],
    model: "core/mutations",
    file: "inside/campaign.zip",
    digest: "7fa082b7a909fefa3b0f66f5e4071edeab1da7a9c99f25cafd666c45eaae6a3e",
    method: [
      "Write the expected decision before reading either result column. For a twelve-byte span compare requests for one, two and three six-byte records. Inspect the separate parser control to distinguish a rejected file from an unexpected stop.",
      "اكتب القرار المتوقع قبل قراءة عمودَي النتائج. لمساحة اثني عشر بايتاً قارن طلب سجل واحد وسجلّين وثلاثة، طول كل منها ستة بايتات. افحص ضابط المحلّل المنفصل لتمييز رفض الملف عن التوقّف المفاجئ."
    ],
    command: "head campaign.csv\ncat parser-control.csv\nhead reports.csv",
    control: [
      "An exact fit must pass. A strict less-than test rejects it. Keep the synthetic reports separate because no input identifier ties them to a campaign row. Matching a frame label alone cannot prove a common root cause.",
      "يجب قبول التطابق التام. يرفضه شرط أصغر من حصراً. افصل التقارير الاصطناعية لعدم وجود معرّف يربطها بصف في الحملة. تطابق اسم الإطار لا يثبت وحدة السبب."
    ]
  }
};
export const ctfs = [
  {
    id: "nightfall",
    level: "Easy",
    points: 100,
    kind: [
      "Reverse engineering",
      "هندسة عكسية"
    ]
  },
  {
    id: "meridian",
    level: "Medium",
    points: 200,
    kind: [
      "Control flow",
      "تدفّق التحكّم"
    ]
  },
  {
    id: "horizon",
    level: "Medium",
    points: 175,
    kind: [
      "Decision masks",
      "أقنعة القرار"
    ]
  },
  {
    id: "solstice",
    level: "Medium",
    points: 150,
    kind: [
      "Signed data",
      "بيانات بإشارة"
    ]
  },
  {
    id: "delta",
    level: "Medium",
    points: 225,
    kind: [
      "Data processing",
      "معالجة البيانات"
    ]
  }
];
export const practice = [
  ...[
    "orbit",
    "harbor"
  ].map((id)=>({
      id,
      ...investigations[id],
      level: id === "orbit" ? "Medium" : "Hard",
      format: "RFL1"
    })),
  ...[
    "relay-case",
    "handoff-case",
    "release-case",
    "mapping-case",
    "journal-case"
  ].map((id, i)=>{
    const u = unitById.get(id);
    return {
      id,
      title: u.title,
      brief: u.objective,
      level: u.group,
      format: [
        "ITB1",
        "CSV",
        "CSV",
        "ELF",
        "Journal"
      ][i]
    };
  }),
  {
    id: "capture",
    title: [
      "Accumulator capture",
      "لقطة المركّم"
    ],
    brief: [
      "Explain a register change from recorded bytes.",
      "فسّر تغيّر سجل من بايتات مسجّلة."
    ],
    level: "Easy",
    format: "RDX1"
  }
];
export const controls = {
  beacon: [
    "The executable reports visits only. Reconstruct the sum separately from byte +3. Exclude the repeated visit even if the original reader kept printing.",
    "يطبع البرنامج الزيارات وحدها. أعد حساب المجموع منفصلاً من البايت ‎+3. استبعد الزيارة المكرّرة وإن استمر القارئ الأصلي بالطباعة."
  ],
  format: [
    "For row two counting from zero, the base is 24 and the flag is at 29. Use this as an offset check. The model below uses a different toy layout to practise stride.",
    "للصف ذي الفهرس اثنين أساس 24 وراية عند 29. استخدم ذلك للتحقّق من الإزاحة. يختلف تخطيط النموذج التالي وهو للتدرّب على خطوة السجل."
  ],
  ownership: [
    "A mapped address can refer to a new generation. Even a successful page permission check below cannot certify that a saved view is current.",
    "قد يشير عنوان مربوط إلى جيل جديد. حتى نجاح فحص أذونات الصفحة أدناه لا يثبت صلاحية العرض المحفوظ."
  ],
  "binding-review": [
    "Record the start and exclusive end separately for each file. Section names help locate data. Use the program headers to establish which range is covered.",
    "سجّل البداية والنهاية المستبعدة لكل ملف منفرداً. تساعد أسماء الأقسام على تحديد البيانات. استخدم ترويسات البرنامج لتحديد النطاق المشمول."
  ],
  "campaign-review": [
    "Count every archived case once, even when two requests have the same size. Keep a separate table for diagnostics and mark any unlinked cause as unknown.",
    "عُدّ كل حالة مؤرشفة مرّة واحدة حتى إن تساوى حجم طلبين. افصل التشخيصات في جدول ودوّن السبب غير المرتبط بوصفه مجهولاً."
  ]
};
