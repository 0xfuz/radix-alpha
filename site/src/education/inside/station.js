import { numeric, token } from "./model.js";
const sources = [
  [
    "ELF gABI · program headers",
    "https://gabi.xinuos.com/elf/07-pheader.html"
  ],
  [
    "GNU ld · -z options",
    "https://sourceware.org/binutils/docs/ld/Options.html"
  ]
];
export const stationUnits = [
  {
    id: "binding-review",
    kind: "lab",
    group: "Research",
    access: "Free",
    title: [
      "Verify a linker-policy repair",
      "التحقق من إصلاح سياسة الربط"
    ],
    objective: [
      "Determine which build requests immediate binding and identify the evidence that changed when only the link policy changed.",
      "حدّد البناء الذي يطلب الربط الفوري والدليل الذي تغيّر عند تعديل سياسة الربط وحدها."
    ],
    prerequisites: [
      "layout",
      "predicate"
    ],
    packs: [
      "station"
    ],
    references: sources,
    concept: [
      "Two ELF files were linked from one station.o. The program calls printf, so dynamic linking matters. With lazy binding a function reference may be resolved at first use. Immediate binding requests resolution at load time. A GNU_RELRO program header designates a region the loader can protect after relocations. The dynamic flags and the segment address range answer different questions. An RW GNU_STACK request is another independent property.",
      "رُبط ملفا ELF من ملف station.o واحد. يستدعي البرنامج printf ولذلك للربط الديناميكي أثر. قد يؤجّل الربط الكسول حلّ مرجع الدالة إلى أول استعمال، أما الربط الفوري فيطلب حلّه عند التحميل. يعيّن ترويس GNU_RELRO نطاقاً يستطيع المحمّل حمايته بعد إعادة التموضع. تجيب الرايات الديناميكية ونطاق المقطع عن سؤالين مختلفين. وطلب مكدس بصلاحية RW خاصية أخرى مستقلة."
    ],
    method: [
      "Compare north.txt and south.txt before opening build.txt. Record whether each dynamic section requests NOW, whether GNU_RELRO exists, and the requested stack permissions. Compute the increase in GNU_RELRO memory size from north to south in bytes. Then inspect the two link commands. State the cause of the policy difference and one runtime observation you would need before claiming enforcement.",
      "قارن north.txt وsouth.txt قبل فتح build.txt. سجّل طلب NOW في القسم الديناميكي ووجود GNU_RELRO وصلاحيات المكدس المطلوبة في كل ملف. احسب الزيادة بالبايت في حجم GNU_RELRO بالذاكرة من north إلى south. راجع أمري الربط وحدّد سبب اختلاف السياسة وملاحظة تشغيل تحتاجها قبل الجزم بتطبيق الحماية."
    ],
    example: "readelf -W -l north.elf     # program headers\nreadelf -W -d south.elf     # dynamic tags",
    observation: [
      "Both builds request a non-executable stack and carry a RELRO header. Only one requests eager resolution. Identical control observations help separate a link-policy change from a different source program.",
      "يطلب البناءان مكدساً غير تنفيذي ويحملان ترويس RELRO. يطلب أحدهما فقط الحلّ المبكر. تساعد الحالات الضابطة المتطابقة على عزل أثر سياسة الربط عن أثر تغيير المصدر."
    ],
    caution: [
      "These are measured bytes in compiled files. Loader version, actual permissions after relocation and runtime address randomization were not measured.",
      "هذه قياسات لبايتات ملفات مترجمة. لم يُقَس إصدار المحمّل أو الصلاحيات الفعلية بعد إعادة التموضع أو عشوائية العناوين وقت التشغيل."
    ],
    hints: [
      [
        "Locate GNU_RELRO separately from FLAGS and FLAGS_1.",
        "حدّد GNU_RELRO بمعزل عن FLAGS وFLAGS_1."
      ],
      [
        "Read MemSiz on both RELRO lines. Keep the base hexadecimal until subtraction is complete.",
        "اقرأ MemSiz في سطري RELRO وأبقِ القيم ست عشرية حتى انتهاء الطرح."
      ],
      [
        "Count the executable stacks by the E bit on GNU_STACK, independently of NOW.",
        "احسب المكدسات التنفيذية من علامة E في GNU_STACK بمعزل عن NOW."
      ]
    ],
    fields: [
      token("Build requesting immediate binding", "البناء الذي يطلب الربط الفوري"),
      numeric("RELRO extent increase in bytes", "زيادة نطاق RELRO بالبايت"),
      numeric("Builds requesting an executable stack", "عدد البناءات التي تطلب مكدساً تنفيذياً")
    ],
    related: [
      "mapping-case",
      "campaign-review"
    ]
  },
  {
    id: "mapping-case",
    kind: "challenge",
    group: "Hard",
    access: "Free",
    title: [
      "Reconstruct the station’s initial image",
      "إعادة بناء الصورة الابتدائية للمحطة"
    ],
    objective: [
      "Reconcile two ELF layouts, locate an initialized calibration record, and account for storage that has no corresponding bytes on disk.",
      "طابق تخطيطي ELF وحدّد موضع سجل معايرة مهيّأ واحسب مساحة التخزين التي لا تقابلها بايتات على القرص."
    ],
    prerequisites: [
      "binding-review",
      "format"
    ],
    packs: [
      "station"
    ],
    references: sources,
    concept: [
      "The station has an eight-byte serialized descriptor and a zero-initialized sample window. A reviewer summed section sizes and concluded that every byte of both objects must be in the download. Reconstruct the mapping from the loadable segments and symbols. The calibration record starts with four identification bytes followed by two little-endian signed 16-bit quantities.",
      "تضم المحطة واصفاً مسلسلاً من ثمانية بايتات ونافذة عينات مهيّأة بالأصفار. جمع مراجع أحجام الأقسام واستنتج أن جميع بايتات الكائنين موجودة في التنزيل. أعد بناء الربط من المقاطع القابلة للتحميل والرموز. يبدأ سجل المعايرة بأربعة بايتات تعريف تليها كميتان بإشارة من 16 بت بالنهاية الصغرى."
    ],
    method: [
      "Find calibration in north and map its link-time virtual address to an absolute file offset using the containing PT_LOAD. Decode the first signed quantity there. Independently inspect south: derive the number of bytes in its writable segment’s zero-filled tail, then subtract the bytes belonging to sample_window after proving the entire symbol lies in that tail. Explain why applying the file-offset formula past p_filesz would give a misleading result.",
      "اعثر على calibration في north وحوّل عنوانه الافتراضي عند الربط إلى إزاحة مطلقة في الملف باستخدام PT_LOAD الحاوي. فكّ أول كمية بإشارة هناك. افحص south بصورة مستقلة: احسب بايتات الذيل الصفري للمقطع القابل للكتابة ثم اطرح حجم sample_window بعد إثبات وقوع الرمز كله في الذيل. فسّر لماذا يؤدي استخدام صيغة الإزاحة بعد p_filesz إلى نتيجة مضللة."
    ],
    observation: [
      "A single load segment can span initialized data and additional zero-filled memory. Section names help locate evidence. Segment extents establish what the loader obtains from the file.",
      "قد يجمع مقطع تحميل واحد بيانات مهيّأة وذاكرة صفرية إضافية. تساعد أسماء الأقسام على تحديد الدليل، وتحدد حدود المقاطع ما يأخذه المحمّل من الملف."
    ],
    caution: [
      "Do not substitute a sampled process address for a link-time symbol value. Also distinguish a symbol’s bytes from padding and other objects in the same tail.",
      "ميّز عنوان العملية المقاس عن قيمة الرمز عند الربط، وافصل بايتات الرمز عن الحشو والكائنات الأخرى في الذيل نفسه."
    ],
    hints: [
      [
        "Work in half-open intervals. Mark both the file-backed end and the memory end.",
        "استخدم نطاقات بنهاية غير مشمولة وحدّد نهاية الجزء الملفي ونهاية الجزء الذاكري."
      ],
      [
        "Within the file-backed part use p_offset + (symbol value − p_vaddr).",
        "داخل الجزء الملفي استخدم p_offset + (قيمة الرمز − p_vaddr)."
      ],
      [
        "Check both ends of sample_window before subtracting its st_size from the unbacked extent.",
        "تحقّق من طرفي sample_window قبل طرح st_size من الامتداد غير المدعوم بالملف."
      ]
    ],
    fields: [
      numeric("North calibration file offset", "إزاحة معايرة north في الملف"),
      numeric("First signed calibration quantity", "أول كمية معايرة بإشارة"),
      numeric("South zero-fill bytes outside the window", "بايتات الذيل الصفري خارج النافذة في south")
    ],
    related: [
      "binding-review",
      "effective-address"
    ]
  }
];
