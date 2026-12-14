import { refs } from "./model.js";
export const toolPages = [
  {
    id: "ghidra",
    title: "Ghidra",
    access: "Free",
    pack: "inspection",
    module: "effective-address",
    lab: "format",
    references: [
      [
        "Ghidra · official releases and installation",
        "https://github.com/NationalSecurityAgency/ghidra"
      ],
      [
        "Ghidra documentation",
        "https://ghidra.re/docs/"
      ]
    ],
    concept: [
      "Ghidra maps bytes into address spaces, disassembles instructions and derives higher-level expressions from their data flow. For this exercise the symbol table provides a reliable entry point for comparing the listing with the decompiler.",
      "تسند Ghidra البايتات إلى فضاءات عناوين وتفك التعليمات وتستنتج تعابير أعلى مستوى من تدفق البيانات. يوفر جدول الرموز نقطة بداية لمقارنة القائمة مع خرج فك الترجمة."
    ],
    install: [
      "Extract the official release archive into a fresh directory in your analysis environment. Install the 64-bit JDK specified by that release, then start its bundled launcher.",
      "فك حزمة الإصدار الرسمية في مجلد جديد ببيئة التحليل وجهّز JDK بعمق 64 بت وفق متطلبات ذلك الإصدار ثم افتح المشغّل المرفق."
    ],
    platform: [
      "Linux, Windows and macOS distributions are available. Import the specimen as ELF and confirm the detected processor language is little-endian x86, 64-bit. The host architecture can differ.",
      "تتوفر توزيعات للينكس وويندوز وماك. استورد العيّنة بصيغة ELF وتحقق من أن لغة المعالج المكتشفة هي x86 بعرض 64 بت وترتيب النهاية الصغرى. قد تختلف معمارية جهازك."
    ],
    objective: [
      "Import reader.elf into a local project. Open itb_index from Symbols, compare the listing and decompiler, then annotate which term supplies the scale and which term supplies the displacement.",
      "استورد reader.elf في مشروع محلي وافتح itb_index من الرموز. قارن القائمة وخرج فك الترجمة وعلّق موضعي المقياس والإزاحة."
    ],
    example: "reader.elf → Symbol Tree → Functions → itb_index",
    observation: [
      "The listing uses a scaled-index LEA. A decompiler may spell the multiply as a shift. Both descriptions predict the same low 32 bits.",
      "تستعمل القائمة LEA بفهرس مضروب. قد يعبّر مفكك الترجمة عن الضرب بإزاحة بتات ويتنبأ الوصفان بالقيمة نفسها للبتات الـ32 الدنيا."
    ],
    caution: [
      "Inferred types and names are hypotheses. Confirm width and operand order against the actual instruction.",
      "الأنواع والأسماء المستنتجة فرضيات. تحقّق من العرض وترتيب المعاملين من التعليمة نفسها."
    ]
  },
  {
    id: "gdb",
    title: "GDB",
    access: "Free",
    pack: "inspection",
    module: "predicate",
    lab: "ownership",
    references: [
      [
        "GNU GDB · machine code",
        "https://sourceware.org/gdb/current/onlinedocs/gdb.html/Machine-Code.html"
      ],
      [
        "GNU GDB · installation sources",
        "https://sourceware.org/gdb/download/"
      ]
    ],
    concept: [
      "GDB can inspect symbols and file-backed sections before a process exists. A disassembly with raw bytes ties a symbol and its offsets to a specific build.",
      "يستطيع GDB فحص الرموز وأقسام الملف قبل وجود عملية قيد التشغيل. تربط قائمة التعليمات مع البايتات الرمز وإزاحاته ببناء محدد."
    ],
    install: [
      "Choose the GNU GDB package from your analysis distribution or a signed GNU release. Verify gdb --version and open the supplied ELF as a file.",
      "اختر حزمة GNU GDB من توزيعة التحليل أو إصدار GNU موقّعاً وتحقق من gdb --version ثم افتح ملف ELF المرفق."
    ],
    platform: [
      "Use an x86-64 ELF-capable GDB. Linux or WSL is convenient. Native debuggers for other object formats may require a cross-target build.",
      "استخدم GDB يدعم ELF x86-64. يناسبه لينكس أو WSL وقد تحتاج البيئات التي تستهدف صيغاً أخرى إلى بناء متعدد الأهداف."
    ],
    objective: [
      "List itb_below without starting an inferior. Locate the instruction that writes AL and explain which earlier instruction provides its condition.",
      "اعرض itb_below دون تشغيل عملية. حدّد التعليمة التي تكتب AL وبيّن التعليمة السابقة التي تحدد شرطها."
    ],
    example: "gdb -nx -nh -iex 'set auto-load off' -batch -ex 'disassemble /r itb_below' reader.elf",
    observation: [
      "The listing includes XOR, CMP, SETB and RET. Symbol-relative offsets let reviewers compare the same build without a runtime address.",
      "تضم القائمة XOR وCMP وSETB وRET. تتيح الإزاحات النسبية للرمز مقارنة البناء نفسه دون عنوان تشغيل."
    ],
    caution: [
      "Static file bytes do not supply live register values. Record the input assumption separately from the disassembly.",
      "بايتات الملف لا توفر قيماً حية للسجلات. دوّن افتراض المدخلات بمعزل عن قائمة التعليمات."
    ]
  },
  {
    id: "pwndbg",
    title: "Pwndbg",
    access: "Free",
    pack: "inspection",
    module: "layout",
    lab: "ownership",
    references: [
      [
        "Pwndbg · setup and portable packages",
        "https://pwndbg.re/stable/setup/"
      ],
      [
        "Pwndbg · command index",
        "https://pwndbg.re/stable/commands/"
      ]
    ],
    concept: [
      "Pwndbg adds structured views to a debugger. Distinguish object-file evidence available through GDB from context panels that require a stopped process.",
      "يضيف Pwndbg عروضاً منظمة إلى المصحّح. ميّز بين أدلة ملف الكائن المتاحة عبر GDB ولوحات السياق التي تتطلب عملية متوقفة."
    ],
    install: [
      "Select a compatible pwndbg-gdb portable release from the setup guide. In that debugger check the pwndbg command list, then use its underlying GDB file inspection commands.",
      "اختر إصدار pwndbg-gdb محمولاً ومتوافقاً من دليل الإعداد. افحص قائمة أوامر pwndbg ثم استخدم أوامر فحص الملفات في GDB المضمّن."
    ],
    platform: [
      "Use the documented Linux GDB bundle for this ELF. The LLDB variant has its own command and platform coverage.",
      "استعمل حزمة GDB الموثقة للينكس مع هذا الملف. لنسخة LLDB تغطية مختلفة للأوامر والمنصات."
    ],
    objective: [
      "Open the fixture as a symbol file and examine the six bytes at itb_layout. Map them, in order, to size, alignment and the four member offsets in reader.c.",
      "افتح العيّنة كملف رموز واقرأ ستة بايتات عند itb_layout. اربطها بالترتيب بالحجم والمحاذاة وإزاحات الحقول الأربعة في reader.c."
    ],
    example: "pwndbg\nset auto-load off\nfile reader.elf\nx/6ub &itb_layout",
    observation: [
      "The first two unsigned bytes describe the native size and alignment. The other four match the compiler-derived offsets.",
      "يصف البايتان الأولان الحجم والمحاذاة الأصليين وتوافق البايتات الأربعة الباقية الإزاحات التي قاسها المترجم."
    ],
    caution: [
      "The x command belongs to GDB. A missing register or heap panel in a file-only session is expected. Do not infer heap ownership from these six constants.",
      "الأمر x تابع لـGDB. غياب لوحة السجلات أو الكومة متوقع في جلسة فحص ملف فقط. لا تستنتج ملكية الكومة من هذه الثوابت."
    ]
  },
  {
    id: "afl",
    title: "AFL++",
    access: "Free",
    pack: "inspection",
    module: "triage",
    lab: "campaign-review",
    references: [
      [
        "AFL++ · install and compiler modes",
        "https://aflplus.plus/docs/install/"
      ],
      refs.afl
    ],
    concept: [
      "AFL++ compiler instrumentation records execution feedback. Coverage measures where a run went. A semantic oracle supplies the separate judgment that a result was correct.",
      "يسجّل تجهيز مترجم AFL++ تغذية راجعة عن التنفيذ. تصف التغطية المسارات التي سلكها التشغيل، بينما يحدد مرجع دلالي مستقل صحة الناتج."
    ],
    install: [
      "In a Linux analysis environment select the AFL++ distribution package or build the official release with its matching LLVM development packages. Verify the compiler wrapper with afl-cc -hh.",
      "اختر حزمة AFL++ لتوزيعة لينكس في بيئة التحليل أو ابنِ الإصدار الرسمي بمكتبات LLVM التطويرية المتوافقة. تحقّق من غلاف المترجم عبر afl-cc -hh."
    ],
    platform: [
      "This exercise uses LLVM mode on Linux x86-64. Wrapper names and instrumentation details vary by build.",
      "يستخدم التمرين نمط LLVM على لينكس x86-64. تختلف أسماء الأغلفة وتفاصيل التجهيز باختلاف البناء."
    ],
    objective: [
      "Produce LLVM IR for the supplied reviewed C file using the wrapper. Inspect the instrumentation symbols and compare the purpose of the feedback map with the verdict columns in the linked bounded campaign.",
      "أنتج تمثيل LLVM الوسيط لملف C المرفق عبر الغلاف. افحص رموز التجهيز وقارن وظيفة خريطة التغطية بأعمدة الأحكام في الحملة المحدودة المرتبطة."
    ],
    example: "afl-clang-fast -O1 -S -emit-llvm reader.c -o reader.afl.ll",
    observation: [
      "In the reference LLVM build the IR references __afl_area_ptr. The linked lab uses a deterministic boundary generator and reports semantic disagreements independently.",
      "يشير التمثيل الوسيط في البناء المرجعي إلى __afl_area_ptr. يستخدم المختبر المرتبط مولّد حدود حتمياً ويبلغ عن الاختلافات الدلالية على نحو مستقل."
    ],
    caution: [
      "A compile-time hook does not establish that an input visited a block. The course campaign is a separate data experiment and supplies no AFL++ coverage percentages.",
      "وجود خطاف وقت الترجمة لا يثبت وصول مدخل إلى كتلة. حملة المسار تجربة بيانات مستقلة ولا تعطي نسب تغطية AFL++."
    ]
  },
  {
    id: "pwntools",
    title: "Pwntools",
    access: "Free",
    pack: "field",
    module: "wire",
    lab: "format",
    references: [
      [
        "Pwntools · integer packing",
        "https://docs.pwntools.com/en/stable/util/packing.html"
      ],
      [
        "Pwntools · installation",
        "https://docs.pwntools.com/en/stable/install.html"
      ]
    ],
    concept: [
      "The packing utilities convert bounded byte slices into integers. Explicit byte order and signedness make a small evidence script independent of ambient architecture settings.",
      "تحوّل أدوات الحزم شرائح البايتات المحدودة إلى أعداد صحيحة. يجعل التصريح بالترتيب والإشارة برنامج الأدلة مستقلاً عن إعدادات المعمارية المحيطة."
    ],
    install: [
      "Create a Python virtual environment in your analysis workspace, install the released pwntools package into it, then import pwnlib.util.packing. Follow the official prerequisite list for your OS.",
      "أنشئ بيئة بايثون افتراضية ضمن مساحة التحليل وثبّت فيها حزمة pwntools المنشورة ثم استورد pwnlib.util.packing. راجع قائمة المتطلبات الرسمية لنظامك."
    ],
    platform: [
      "Linux is the primary platform. The local packing exercise uses Python only after installation; availability of other components differs on macOS and Windows.",
      "لينكس المنصة الأساسية. يستعمل تمرين الحزم المحلي بايثون بعد التثبيت وتختلف إتاحة المكونات الأخرى على ماك وويندوز."
    ],
    objective: [
      "Extract the two-byte key at payload offset zero and round-trip it to bytes. Compare the result with the first wire module using struct.",
      "استخرج مفتاح البايتين عند بداية الحمولة ثم أعد حزمه. قارن الناتج بوحدة فك الحقول باستخدام struct."
    ],
    example: "from pathlib import Path\nfrom pwnlib.util.packing import p16, u16\nb = Path('capture.itb').read_bytes()[12:14]\nk = u16(b, endian='little', sign='unsigned')\nassert p16(k, endian='little', sign='unsigned') == b",
    observation: [
      "The output bytes reproduce the two bytes at offset 12. A round trip alone also succeeds under a consistently wrong byte order.",
      "تطابق بايتات الخرج البايتين عند الإزاحة 12. وقد تنجح عملية الفك والإعادة حتى عند الالتزام بترتيب خاطئ في الخطوتين."
    ],
    caution: [
      "Use the protocol contract and a known field as a second check on the chosen endianness.",
      "تحقّق من الترتيب المختار مرة ثانية بالرجوع إلى المواصفة وحقل معروف."
    ]
  },
  {
    id: "checksec",
    title: "Checksec",
    access: "Free",
    pack: "inspection",
    module: "layout",
    lab: "ownership",
    references: [
      [
        "Checksec · upstream CLI and releases",
        "https://github.com/slimm609/checksec"
      ]
    ],
    concept: [
      "Checksec summarizes ELF hardening metadata. Program headers, dynamic entries and linker flags provide independent sources for reviewing a summary.",
      "يلخص Checksec بيانات تقوية ELF. توفر ترويسات البرنامج والمدخلات الديناميكية وخيارات الرابط مصادر مستقلة لمراجعة الملخص."
    ],
    install: [
      "Choose the upstream Go implementation’s release for your architecture. Confirm that its help lists the file subcommand. Some distributions ship an older shell implementation with different options.",
      "اختر إصدار تنفيذ Go الرسمي لمعمارية جهازك وتحقق من وجود الأمر الفرعي file في المساعدة. توفر بعض التوزيعات تنفيذاً صدفيّاً أقدم بخيارات مختلفة."
    ],
    platform: [
      "Use the upstream CLI on a supported Linux host to inspect the supplied x86-64 ELF statically. Its findings describe that file and build.",
      "استعمل الأداة الرسمية على مضيف لينكس مدعوم لفحص ملف ELF المرفق فحصاً ساكناً. تصف النتائج ذلك الملف وبناءه."
    ],
    objective: [
      "Compare PIE, stack execute permission and RELRO with ELF.txt. For RELRO use both the segment and binding mode; record the separate pieces of evidence.",
      "قارن PIE وإذن تنفيذ المكدس وRELRO مع ELF.txt. استخدم مقطع RELRO ونمط الربط معاً وسجّل دليليهما بصورة منفصلة."
    ],
    example: "checksec file reader.elf\nreadelf -W -l reader.elf\nreadelf -W -d reader.elf",
    observation: [
      "The fixture is a position-independent executable, requests an RW stack and has GNU_RELRO plus immediate binding.",
      "العيّنة ملف تنفيذي مستقل الموضع يطلب مكدساً بصلاحيتي قراءة وكتابة ويحتوي GNU_RELRO وربطاً فورياً."
    ],
    caution: [
      "These properties describe build hardening. They cannot establish that a buffer view is valid or that a particular input was handled safely.",
      "تصف هذه الخصائص تقوية البناء ولا تثبت صلاحية عرض مخزن أو سلامة معالجة مدخل معين."
    ]
  },
  {
    id: "asan",
    title: "AddressSanitizer",
    access: "Free",
    pack: "inspection",
    module: "lifetime",
    lab: "ownership",
    references: [
      refs.asan
    ],
    concept: [
      "AddressSanitizer combines compiler instrumentation and a runtime to check selected memory accesses. A report identifies an observed access; causality may depend on earlier allocation history.",
      "يجمع AddressSanitizer بين تجهيز المترجم ومكتبة تشغيل لفحص عمليات وصول محددة. يصف التقرير وصولاً مرصوداً وقد يتطلب فهم سببه تاريخ الحجز السابق."
    ],
    install: [
      "Select Clang and the matching compiler-rt package in your isolated development environment. Emitting IR needs the compiler. Linking an instrumented executable also needs the target runtime.",
      "اختر Clang وحزمة compiler-rt المطابقة في بيئة التطوير المعزولة. يتطلب إنتاج IR المترجم ويتطلب ربط ملف تنفيذي مجهّز مكتبة تشغيل الهدف أيضاً."
    ],
    platform: [
      "The example uses Clang on Linux x86-64. Consult LLVM’s supported-platform list for other targets and runtime differences.",
      "يستخدم المثال Clang على لينكس x86-64. راجع قائمة LLVM للمنصات المدعومة لمعرفة فروق الأهداف ومكتبات التشغيل."
    ],
    objective: [
      "Inspect IR for the reviewed reader and find the load checks in itb_first_key. Compare what a runtime could observe with a generation mismatch that a policy gate rejects before access.",
      "افحص IR للقارئ المراجع وابحث عن فحوص القراءة في itb_first_key. قارن ما يمكن لمكتبة التشغيل ملاحظته بحالة عدم تطابق يرفضها شرط الجيل قبل الوصول."
    ],
    example: "clang -O1 -g -fsanitize=address -S -emit-llvm reader.c -o reader.asan.ll",
    observation: [
      "The reference IR contains __asan_report_load1 calls on check-failure paths. Generating the listing yields no runtime report.",
      "يحتوي IR المرجعي استدعاءات __asan_report_load1 في مسارات فشل الفحص. لا ينتج عن توليد القائمة تقرير تشغيل."
    ],
    caution: [
      "Synthetic course summaries are labelled in the case notes. They are not native ASan transcripts. Unexercised paths cannot be cleared by an uneventful run.",
      "توضح ملاحظات الحالة أن الملخصات التعليمية اصطناعية. تقارير ASan الأصلية تنتج عن التشغيل. لا يثبت تشغيل بلا أخطاء سلامة مسارات لم تُختبر."
    ]
  },
  {
    id: "capstone",
    title: "Capstone",
    access: "Free",
    pack: "inspection",
    module: "effective-address",
    lab: "format",
    references: [
      [
        "Capstone · Python binding",
        "https://www.capstone-engine.org/lang_python.html"
      ],
      [
        "Capstone · releases",
        "https://www.capstone-engine.org/download.html"
      ]
    ],
    concept: [
      "A disassembler consumes a byte sequence at a chosen starting address and ISA mode. Capstone emits structured instruction boundaries and operands without executing the bytes.",
      "يقرأ مفكك التعليمات بايتات عند عنوان ابتدائي ونمط معمارية محددين. يستخرج Capstone حدود التعليمات ومعاملاتها دون تنفيذ البايتات."
    ],
    install: [
      "Install the capstone Python distribution in an analysis virtual environment. Check that the binding imports and supports CS_ARCH_X86 before opening code.bin.",
      "ثبّت حزمة capstone لبايثون في بيئة التحليل الافتراضية وتحقق من الاستيراد ودعم CS_ARCH_X86 قبل فتح code.bin."
    ],
    platform: [
      "Python bindings run on supported Linux, macOS and Windows configurations. Select x86 64-bit mode for this file on any host.",
      "تعمل واجهات بايثون على تكوينات مدعومة من لينكس وماك وويندوز. اختر نمط x86 بعمق 64 بت لهذا الملف أياً كان المضيف."
    ],
    objective: [
      "Disassemble the exact bytes extracted from itb_index, using zero as the display base. Match symbol-relative offsets and instruction sizes against the compiler exhibit.",
      "فكّ البايتات المستخرجة من itb_index باستخدام الصفر كأساس للعرض. طابق الإزاحات النسبية والأحجام مع عيّنة المترجم."
    ],
    example: "from pathlib import Path\nfrom capstone import Cs, CS_ARCH_X86, CS_MODE_64\nfor ins in Cs(CS_ARCH_X86, CS_MODE_64).disasm(Path('code.bin').read_bytes(), 0):\n    print(ins.address, ins.size, ins.mnemonic, ins.op_str)",
    observation: [
      "The first instruction consumes four bytes. RET begins immediately afterwards. Changing the display base changes the printed addresses.",
      "تستهلك التعليمة الأولى أربعة بايتات وتبدأ RET بعدها مباشرة. يؤدي تغيير أساس العرض إلى تغيير العناوين المطبوعة."
    ],
    caution: [
      "Decoding bytes under a selected mode cannot prove that a processor actually reached them. Here, provenance comes from the supplied ELF symbol and listing.",
      "لا يثبت فك البايتات بنمط معين أن المعالج بلغها. يحدد رمز ELF والقائمة المرفقة مصدر البايتات هنا."
    ]
  },
  {
    id: "gcc",
    title: "GCC",
    access: "Free",
    pack: "inspection",
    module: "effective-address",
    lab: "format",
    references: [
      refs.gcc,
      [
        "GCC · installation",
        "https://gcc.gnu.org/install/"
      ]
    ],
    concept: [
      "The compilation stage maps C expressions to target assembly. Stopping at assembly preserves compiler choices before linking resolves final virtual addresses.",
      "تحوّل مرحلة الترجمة تعابير C إلى تجميع الهدف. يحفظ التوقف عند التجميع اختيارات المترجم قبل تحديد العناوين النهائية بالربط."
    ],
    install: [
      "Select the distribution GCC C compiler and development headers in your analysis environment. Record gcc -dumpmachine and gcc -dumpfullversion alongside your listing.",
      "اختر مترجم GCC للغة C وترويسات التطوير في بيئة التحليل ودوّن ناتج gcc -dumpmachine وgcc -dumpfullversion مع القائمة."
    ],
    platform: [
      "Use an x86-64 Linux target for comparison with the supplied System V build. Other ABIs or architectures legitimately give different listings.",
      "استخدم هدف لينكس x86-64 للمقارنة ببناء System V المرفق. تختلف القوائم على اتفاقيات أو معماريات أخرى."
    ],
    objective: [
      "Emit Intel syntax for reader.c. Isolate itb_index and explain the instruction width using the unsigned C return type.",
      "أنتج قائمة بصيغة Intel لملف reader.c واعزل itb_index وفسّر عرض التعليمة بالرجوع إلى نوع الإرجاع بلا إشارة."
    ],
    example: "gcc -O2 -fno-inline -fcf-protection=none -S -masm=intel reader.c -o local-gcc.s",
    observation: [
      "In the supplied build a single LEA computes the expression before RET. GCC’s directives surrounding the function provide assembler metadata.",
      "في البناء المرفق تحسب LEA واحدة التعبير قبل RET. توفر توجيهات GCC حول الدالة بيانات واصفة للمجمّع."
    ],
    caution: [
      "A different but equivalent instruction sequence is possible. Compare semantics before comparing text.",
      "قد ينتج تسلسل تعليمات مختلف ومكافئ. قارن الدلالة قبل مقارنة النص."
    ]
  },
  {
    id: "clang",
    title: "Clang",
    access: "Free",
    pack: "inspection",
    module: "predicate",
    lab: "campaign-review",
    references: [
      refs.clang,
      [
        "LLVM · getting started with Clang",
        "https://clang.llvm.org/get_started.html"
      ]
    ],
    concept: [
      "Clang lowers C into LLVM IR, then a target backend selects machine instructions. Source-level unsigned comparison survives as a predicate even as syntax and temporary names change.",
      "يحوّل Clang لغة C إلى LLVM IR ثم تختار الواجهة الخلفية تعليمات الآلة. تبقى دلالة المقارنة بلا إشارة حتى عند تغير الصيغة والأسماء المؤقتة."
    ],
    install: [
      "Install your analysis distribution’s Clang package with target headers. Record clang --version and its target triple for your report.",
      "ثبّت حزمة Clang وترويسات الهدف ضمن بيئة التحليل وسجّل إصدار clang --version وثلاثية الهدف في التقرير."
    ],
    platform: [
      "Clang is available for Linux, macOS and Windows. Use the course’s x86-64 Linux target and matching headers to compare ABI details.",
      "يتوفر Clang للينكس وماك وويندوز. استخدم هدف لينكس x86-64 وترويساته المطابقة لمقارنة تفاصيل الاتفاقية."
    ],
    objective: [
      "Compare itb_below in clang.s with an LLVM IR listing. Trace the unsigned predicate through conversion to the integer return type.",
      "قارن itb_below في clang.s بقائمة LLVM IR وتتبّع الشرط بلا إشارة حتى تحويله إلى نوع الإرجاع الصحيح."
    ],
    example: "clang -O2 -S -emit-llvm reader.c -o local.ll\nclang -O2 -S -masm=intel reader.c -o local-clang.s",
    observation: [
      "The reference source compares two uint32_t operands. An optimized IR listing uses an unsigned comparison and returns an integer encoding of false or true.",
      "يقارن المصدر المرجعي معاملين من uint32_t. تستعمل قائمة IR المحسّنة مقارنة بلا إشارة وتعيد ترميزاً صحيحاً للقيمة المنطقية."
    ],
    caution: [
      "LLVM IR is target-aware intermediate code. Its temporaries do not map one-to-one onto hardware registers.",
      "IR تمثيل وسيط يراعي الهدف ولا تقابل قيمه المؤقتة سجلات العتاد واحداً لواحد."
    ]
  }
];
