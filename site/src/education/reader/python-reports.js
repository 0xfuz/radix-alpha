import { processLesson } from "./python-process.js";
import { pair as p } from "./model.js";
import { example, workshop } from "./construction.js";
const elf = "https://gabi.xinuos.com/elf/02-eheader.html";
export const elfBook = {
  course: "python",
  id: "py-elf-study",
  title: p("Read the file's own format declaration", "قراءة وصف الملف لصيغته"),
  lessons: [
    workshop({
      id: "py-elf-ident",
      title: p("Identify the supported ELF representation", "تحديد تمثيل ELF المدعوم"),
      minutes: 24,
      concept: p("ELF is a family of object-file formats. Its first sixteen bytes identify how later fields should be interpreted. The first four bytes are a signature; the next three declare class, encoding and identification version. A signature match alone cannot justify interpreting a 32-bit or big-endian file using a 64-bit little-endian layout. State the supported subset first and report an unsupported declaration explicitly.", "ELF عائلة صيغ للملفات الكائنية. تحدّد بايتاتها الستة عشر الأولى كيف ينبغي تفسير الحقول اللاحقة. البايتات الأربع الأولى توقيع والثلاثة التالية تعلن الفئة والترميز وإصدار التعريف. لا يبرّر تطابق التوقيع تفسير ملف من 32 بتاً أو كبير النهاية بتخطيط 64 بتاً صغير النهاية. حدّد المجموعة المدعومة أولاً وأبلغ صراحة عن إعلان غير مدعوم."),
      syntax: p("The byte literal b'\\x7fELF' begins with hex 7f. data[:4] selects the signature. data[4], data[5] and data[6] return integers for class, encoding and version. Read the identification as bytes first and use its values to choose a decoding rule. These examples inspect an original relocatable object from the pack.", "تبدأ القيمة البايتية b'\\x7fELF' بالبايت 7f الست عشري. يختار data[:4] التوقيع وتعيد data[4] وdata[5] وdata[6] أعداد الفئة والترميز والإصدار. اقرأ التعريف كبايتات أولاً واستعمل قيمه لاختيار قاعدة فك الترميز. تفحص الأمثلة ملفاً كائنياً أصلياً قابلاً لإعادة التموضع من الحزمة."),
      build (i) {
        const expr = [
          "ident[:4].hex(' ')",
          "ident[4]",
          "ident[5]"
        ][i];
        return example([
          [
            "with open('sample.o','rb') as src:",
            "Open the object as data, without loading it as a program.",
            "افتح الكائن كبيانات دون تحميله كبرنامج."
          ],
          [
            "    ident = src.read(16)",
            "Read the complete fixed-size identification area.",
            "اقرأ منطقة التعريف الثابتة ذات الستة عشر بايتاً."
          ],
          [
            "if len(ident) != 16:",
            "Ensure all identification positions were supplied.",
            "تحقّق من توفّر جميع مواضع التعريف."
          ],
          [
            "    raise ValueError('short identification')",
            "Reject an incomplete observation.",
            "ارفض المشاهدة غير المكتملة."
          ],
          [
            "print(" + expr + ")",
            "Report the selected raw field before interpreting it.",
            "اعرض الحقل الخام المختار قبل تفسيره."
          ]
        ], [
          "7f 45 4c 46",
          "2",
          "1"
        ][i], p("Class 2 selects ELF64; data encoding 1 selects little-endian. Neither describes the processor on its own.", "تختار الفئة 2 تنسيق ELF64 ويختار ترميز البيانات 1 الترتيب صغير النهاية. لا يحدد أيّ منهما المعالج بمفرده."));
      },
      fault: "ident = b'ELF'\nprint(ident[4])",
      diagnosis: p("IndexError follows from using a field position without proving it exists. Do the extent check before any indexing and distinguish short data from an unsupported known class.", "تظهر IndexError بسبب استخدام موضع حقل قبل إثبات وجوده. افحص الامتداد قبل أي فهرسة وميّز البيانات القصيرة عن فئة معلومة غير مدعومة."),
      task: p("Read the fixture's identification bytes and report its data encoding as a decimal integer.", "اقرأ بايتات تعريف العيّنة واعرض ترميز البيانات كعدد عشري."),
      starter: "with open('sample.o','rb') as src:\n    ident = src.read(16)",
      hints: [
        p("Check the returned length.", "افحص الطول المعاد."),
        p("Encoding is at offset five.", "يقع الترميز عند الإزاحة خمسة.")
      ],
      independent: p("Create two identification-only controls with the same signature but distinct class values. Demonstrate that the restricted reader can reject one before inspecting later offsets.", "أنشئ حالتي تعريف فقط بالتوقيع نفسه وفئتين مختلفتين. أثبت أن القارئ المقيّد يرفض إحداهما قبل فحص الإزاحات اللاحقة."),
      question: p("Which decimal identification byte value denotes ELF64 in the class field?", "أي قيمة عشرية في حقل الفئة تدل على ELF64؟"),
      answer: "2",
      why: p("Two selects the layout; it is an enumeration value, not a byte count.", "يختار الاثنان التخطيط؛ هو قيمة تعداد وليس عدد بايتات."),
      reference: elf
    }),
    workshop({
      id: "py-elf-fields",
      title: p("Decode typed fields from a measured header", "فك حقول معلومة النوع من ترويسة مقاسة"),
      minutes: 27,
      concept: p("An ELF metadata report needs to distinguish the object type, target machine and header size. In the supported ELF64 header these unsigned two-byte fields begin at offsets 16, 18 and 52. The four-byte header version begins at 20. Read exactly the required header extent before unpacking; checking an isolated field does not validate section tables. Use readelf -h on the original object as an independent interpretation.", "يحتاج تقرير بيانات ELF الوصفية إلى تمييز نوع الكائن وآلة الهدف وحجم الترويسة. في ترويسة ELF64 المدعومة تبدأ هذه الحقول غير الموقّعة ذات البايتين عند الإزاحات 16 و18 و52. ويبدأ إصدار الترويسة ذو الأربعة بايتات عند 20. اقرأ الامتداد المطلوب كاملاً قبل الفك؛ لا يثبت فحص حقل منفرد صلاحية جداول الأقسام. استخدم readelf -h على الكائن الأصلي كتفسير مستقل."),
      syntax: p("The standard struct module unpacks fields using a format string. In '<H', < chooses little-endian standard sizes and H selects one unsigned two-byte integer. unpack_from takes that format, a byte buffer and an offset and returns a tuple. [0] retrieves its first decoded field. Use '<I' for the unsigned four-byte version.", "تفكّ وحدة struct القياسية الحقول بسلسلة صيغة. في '<H' تختار < أحجاماً معيارية وترتيباً صغير النهاية وتختار H عدداً بلا إشارة من بايتين. تأخذ unpack_from الصيغة والمخزن والإزاحة وتعيد صفاً، وتستخرج [0] حقله الأول. استعمل '<I' للإصدار ذي الأربعة بايتات."),
      build (i) {
        const offset = [
          16,
          18,
          52
        ][i];
        return example([
          [
            "import struct",
            "Select the standard binary field decoder.",
            "استعمل مفكّك الحقول الثنائية القياسي."
          ],
          [
            "with open('sample.o','rb') as src:",
            "Use the supplied original little-endian ELF64 object.",
            "استعمل كائن ELF64 الأصلي الصغير النهاية المرفق."
          ],
          [
            "    header = src.read(64)",
            "Limit the observation to the ELF64 header.",
            "احصر المشاهدة في ترويسة ELF64."
          ],
          [
            "if len(header) != 64 or header[:7] != b'\\x7fELF\\x02\\x01\\x01':",
            "Verify extent and advertised layout before using fixed offsets.",
            "تحقّق من الامتداد والتخطيط المعلن قبل استخدام إزاحات ثابتة."
          ],
          [
            "    raise ValueError('unsupported header')",
            "Stop before decoding with the wrong assumptions.",
            "توقّف قبل الفك بافتراضات خاطئة."
          ],
          [
            "print(struct.unpack_from('<H', header, " + offset + ")[0])",
            "Read one two-byte integer at the selected offset.",
            "اقرأ عدداً واحداً من بايتين عند الإزاحة المختارة."
          ]
        ], [
          "1",
          "62",
          "64"
        ][i], p("ET_REL is 1 and x86-64 is machine 62. The header-size field of this object says 64 bytes.", "قيمة ET_REL هي 1 ورقم آلة x86-64 هو 62. يعلن حقل حجم ترويسة هذا الكائن 64 بايتاً."));
      },
      fault: "import struct\nstruct.unpack_from('<H', b'X', 0)",
      diagnosis: p("struct.error reports insufficient bytes. The format requires two at this offset. Check completeness before interpreting numeric results.", "تبلّغ struct.error عن نقص البايتات؛ تتطلّب الصيغة بايتين عند هذه الإزاحة. افحص الاكتمال قبل تفسير النتائج العددية."),
      task: p("Read and report the header-size field using the verified layout.", "اقرأ حقل حجم الترويسة واعرضه باستخدام التخطيط المتحقق منه."),
      starter: "import struct\nwith open('sample.o','rb') as src:\n    header = src.read(64)",
      hints: [
        p("Size is at offset 52.", "الحجم عند الإزاحة 52."),
        p("Select the sole element of the returned tuple.", "اختر العنصر الوحيد من الصف المعاد.")
      ],
      independent: p("Build a table of offset, width, raw hex bytes and decoded value for all four fields. Change one field in a copy. Keep the original file unchanged and report which contract check rejects the copy.", "ابنِ جدول إزاحة وعرض وبايتات خام وقيمة مفكوكة للحقول الأربعة. غيّر حقلاً في نسخة واحفظ الأصل كما هو وسجّل فحص العقد الذي يرفض النسخة."),
      question: p("What is the byte offset immediately after the two-byte field starting at 18?", "ما إزاحة البايت التالي مباشرة للحقل ذي البايتين البادئ عند 18؟"),
      answer: "20",
      why: p("The field occupies offsets 18 and 19.", "يشغل الحقل الإزاحتين 18 و19."),
      reference: "https://docs.python.org/3/library/struct.html"
    })
  ],
  assessment: {
    id: "assess-elf-tool",
    toolpack: true,
    title: p("Deliver a restricted ELF metadata analyzer", "تسليم محلّل مقيّد لبيانات ELF الوصفية"),
    brief: p("Implement elf_metadata(data) for the pack's stated ELF64 little-endian x86-64 relocatable-object header contract. Return class_bits, machine and header_size only after validating both version fields, type, machine, extent and declared size. Write independent controls by changing one field at a time.", "نفّذ elf_metadata(data) لعقد ترويسة ELF64 صغير النهاية القابل لإعادة التموضع على x86-64. أعد class_bits وmachine وheader_size فقط بعد فحص الإصدارين والنوع والآلة والامتداد والحجم المعلن. اكتب حالات مستقلة بتعديل حقل واحد في كل مرة."),
    criteria: p("Deliver the annotated offset table, outputs of Projects.test_3_elf and a comparison with readelf -h. State what remains unknown about sections and execution.", "سلّم جدول الإزاحات المشروح ومخرجات Projects.test_3_elf ومقارنة بنتيجة readelf -h. اذكر ما يبقى مجهولاً عن الأقسام والتنفيذ."),
    example: "with open('sample.o','rb') as src:\n    header = src.read(64)\nprint(int.from_bytes(header[18:20], 'little'))",
    output: "62",
    prompt: p("How many bytes does this machine field consume?", "كم بايتاً يستهلك حقل الآلة هذا؟"),
    answer: "2",
    reason: p("The exclusive end is 20 and the start is 18.", "النهاية غير المشمولة 20 والبداية 18.")
  }
};
export const diagnostics = {
  course: "python",
  id: "py-diagnostic-study",
  title: p("Interpret a recorded program failure", "تفسير إخفاق برنامج مسجّل"),
  lessons: [
    processLesson,
    workshop({
      id: "py-traceback",
      title: p("Read a diagnostic from the end back to the caller", "قراءة تشخيص من النهاية إلى المستدعي"),
      minutes: 24,
      concept: p("A traceback is a record of Python calls active when an exception propagated out. The last line names the exception category and message. Earlier frame headers locate calls in the chain. In the pack, import_note.py calls a function that converts west to an integer; CPython actually rejected it. Two frame lines document the caller and conversion function. Two reports with the same category can still have different causes. Preserve the original text as evidence.", "التتبّع سجل للاستدعاءات النشطة حين انتشر الاستثناء خارج البرنامج. يذكر السطر الأخير فئة الاستثناء ورسالته وتحدّد ترويسات الإطارات السابقة مواضع الاستدعاءات. في الحزمة يستدعي import_note.py دالة تحوّل west إلى عدد وقد رفضه CPython فعلاً. يوثّق سطرا الإطار المستدعي ودالة التحويل. قد تختلف أسباب تقريرين من الفئة نفسها. احتفظ بالنص الأصلي كدليل."),
      syntax: p("splitlines() makes a list of text lines without the ending newline marks. Index -1 selects the last item of a nonempty list. partition(': ') splits only at the first matching colon-space and returns three strings: before, separator and after. startswith checks a literal prefix. Here the public contract covers one single traceback format.", "تنشئ splitlines() قائمة أسطر نصية دون علامات نهاية السطر. يختار الفهرس -1 آخر عنصر في قائمة غير فارغة. تفصل partition(': ') عند أول تطابق للنقطتين والمسافة وتعيد ثلاث سلاسل: ما قبل الفاصل والفاصل وما بعده. تفحص startswith بادئة حرفية. يغطي العقد هنا تنسيق تتبّع مفرداً واحداً."),
      build (i) {
        const tail = [
          [
            "print(lines[0])",
            "Report the actual heading.",
            "اعرض الترويسة الفعلية."
          ],
          [
            "print(lines[-1].partition(': ')[0])",
            "Extract the category before the first separator.",
            "استخرج الفئة قبل الفاصل الأول."
          ],
          [
            "print(count)",
            "Report the number of observed frame headers.",
            "اعرض عدد ترويسات الإطارات المشاهدة."
          ]
        ];
        return example([
          [
            "with open('diagnostic.txt', encoding='utf-8') as src:",
            "Open the archived stderr from the original Python fixture.",
            "افتح خرج الخطأ المؤرشف لعيّنة بايثون الأصلية."
          ],
          [
            "    lines = src.read().splitlines()",
            "Keep header, frames and exception in order.",
            "احفظ الترويسة والإطارات والاستثناء بالترتيب."
          ],
          ...i === 2 ? [
            [
              "count = 0",
              "Start with no frames counted.",
              "ابدأ بعدّ صفري للإطارات."
            ],
            [
              "for line in lines:",
              "Inspect every recorded line once.",
              "افحص كل سطر مسجّل مرة واحدة."
            ],
            [
              "    if line.startswith('  File \"'):",
              "Match the frame introducer exactly.",
              "طابق بادئة الإطار بدقّة."
            ],
            [
              "        count = count + 1",
              "Count only matching frame headers.",
              "احسب ترويسات الإطار المطابقة فقط."
            ]
          ] : [],
          tail[i]
        ], [
          "Traceback (most recent call last):",
          "ValueError",
          "2"
        ][i], p("These observations refer to the supplied diagnostic. Other Python implementations and chained exceptions may require another parser.", "تخصّ هذه المشاهدات التشخيص المرفق. قد تتطلب تنفيذات بايثون الأخرى والاستثناءات المتسلسلة محلّلاً مختلفاً."));
      },
      fault: "lines = ''.splitlines()\nprint(lines[-1])",
      diagnosis: p("IndexError on an empty list identifies missing evidence. Reject the report explicitly instead of inventing a category.", "تدلّ IndexError في قائمة فارغة على دليل مفقود. ارفض التقرير صراحة بدلاً من اختلاق فئة."),
      task: p("Count the recorded frame headers without counting the traceback heading or final exception line.", "عُدّ ترويسات الإطارات المسجلة دون احتساب ترويسة التتبّع أو سطر الاستثناء الأخير."),
      starter: "with open('diagnostic.txt', encoding='utf-8') as src:\n    lines = src.read().splitlines()",
      hints: [
        p("Use one visit per input line.", "استخدم زيارة لكل سطر مدخل."),
        p("Match the frame prefix including its leading spaces.", "طابق بادئة الإطار بما فيها المسافات البادئة.")
      ],
      independent: p("Write a parser for the restricted format. Compare the measured record with a clearly labelled constructed KeyError control and a truncated text. Record what each verdict establishes and what it cannot identify about a root cause.", "اكتب محلّلاً للتنسيق المقيّد وقارن السجل المقاس بحالة KeyError منشأة موسومة بوضوح ونص مبتور. دوّن ما يثبته كل قرار وما لا يستطيع تعيينه عن السبب الجذري."),
      question: p("What exception category was recorded for the original west input?", "ما فئة الاستثناء المسجّلة للمدخل الأصلي west؟"),
      answer: "ValueError",
      why: p("The last recorded line identifies a failed value conversion.", "يعيّن السطر الأخير المسجّل إخفاق تحويل القيمة."),
      reference: "https://docs.python.org/3/tutorial/errors.html"
    })
  ],
  assessment: {
    id: "assess-crash-tool",
    toolpack: true,
    title: p("Deliver a crash-report analyzer", "تسليم محلّل تقارير الأعطال"),
    brief: p("Implement diagnostic_summary(text) for the single Python traceback contract in PROJECTS.md. Return category and frame count. Keep the original report intact. Explain why you cannot infer a native crash or classify a security defect from this fixture.", "نفّذ diagnostic_summary(text) لعقد التتبّع المفرد في PROJECTS.md. أعد الفئة وعدد الإطارات واحفظ التقرير الأصلي سليماً. اشرح لماذا لا يمكن استنتاج عطل أصلي أو تصنيف عيب أمني من هذه العينة."),
    criteria: p("Submit the measured category, a frame count independently checked by hand and Projects.test_5_diagnostic. Label every constructed control and show rejection of missing or unsupported evidence.", "سلّم الفئة المقاسة وعدد الإطارات المتحقّق منه يدوياً ونتيجة Projects.test_5_diagnostic. سمِّ كل حالة منشأة وأظهر رفض الأدلة الناقصة أو غير المدعومة."),
    example: "with open('diagnostic.txt', encoding='utf-8') as src:\n    record = src.read()\nprint(record.splitlines()[-1].partition(': ')[0])",
    output: "ValueError",
    prompt: p("How many recorded frames are in the supplied original report?", "كم إطاراً مسجّلاً في التقرير الأصلي المرفق؟"),
    answer: "2",
    reason: p("The top-level call and the conversion function each contribute one frame.", "يسهم الاستدعاء الأعلى ودالة التحويل بإطار لكل منهما.")
  }
};
