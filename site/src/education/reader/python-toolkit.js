import { pair as p } from "./model.js";
import { example, workshop } from "./construction.js";
export const evidenceBook = {
  course: "python",
  id: "py-evidence-study",
  title: p("Collect a reproducible evidence manifest", "جمع سجل أدلة قابل للتكرار"),
  lessons: [
    workshop({
      id: "py-file-identity",
      title: p("Measure content separately from its filename", "قياس المحتوى بمعزل عن اسم الملف"),
      minutes: 24,
      concept: p("The operating system uses a path to locate a file. Its name is useful for finding it again but does not identify the bytes it contained at collection time. A digest is a compact value computed from a byte sequence. SHA-256 produces 32 digest bytes, commonly displayed as 64 hexadecimal digits. Record name, observed length and digest from the same bytes. A matching digest is evidence about content; it says nothing by itself about authorship or when the file was acquired.", "يستخدم نظام التشغيل مساراً لتحديد الملف. يفيد الاسم في العثور عليه مجدداً لكنه لا يحدّد البايتات التي كان يحويها وقت الجمع. الخلاصة قيمة موجزة محسوبة من تسلسل بايتات. ينتج SHA-256 اثنين وثلاثين بايتاً تعرض عادة بأربع وستين خانة ست عشرية. سجّل الاسم والطول المشاهد والبصمة من البايتات نفسها. تطابق البصمة دليل عن المحتوى ولا يحدّد بمفرده المؤلف أو وقت الاكتساب."),
      syntax: p("from pathlib import Path imports the Path class. Path('code.bin') represents a relative path; .name returns its last component. .read_bytes() reads a small known file and closes it. hashlib.sha256(data) creates a hash object, and .hexdigest() represents the digest as lowercase hex. Larger or changing files require a separate acquisition policy.", "تستورد from pathlib import Path الصنف Path. يمثّل Path('code.bin') مساراً نسبياً وتعيد .name جزأه الأخير. تقرأ .read_bytes() ملفاً صغيراً معلوماً وتغلقه. تنشئ hashlib.sha256(data) كائن تجزئة وتمثّل .hexdigest() البصمة بخانات ست عشرية صغيرة. تتطلّب الملفات الأكبر أو المتغيرة سياسة اكتساب مستقلة."),
      build (i) {
        return example([
          [
            "from pathlib import Path",
            "Use path objects to locate the named fixture.",
            "استعمل كائنات المسارات لتحديد العيّنة المسمّاة."
          ],
          [
            "import hashlib",
            "Use Python's standard digest implementation.",
            "استخدم التنفيذ القياسي للتجزئة في بايثون."
          ],
          [
            "path = Path('code.bin')",
            "Select the original four-byte code section.",
            "اختر قسم الشيفرة الأصلي ذا البايتات الأربع."
          ],
          [
            "data = path.read_bytes()",
            "Acquire the bytes once for this observation.",
            "اقرأ البايتات مرة واحدة لهذه المشاهدة."
          ],
          [
            "digest = hashlib.sha256(data).hexdigest()",
            "Calculate the digest of those same bytes.",
            "احسب بصمة البايتات نفسها."
          ],
          [
            [
              "print(path.name)",
              "print(len(data))",
              "print(len(digest))"
            ][i],
            "Report the selected identity component.",
            "اعرض بند الهوية المختار."
          ]
        ], [
          "code.bin",
          "4",
          "64"
        ][i], p("The file length and the printed digest length use different units. Preserve the full digest in an actual manifest.", "لطول الملف وطول البصمة المطبوعة وحدتان مختلفتان. احفظ البصمة كاملة في سجل فعلي."));
      },
      fault: "import hashlib\nhashlib.sha256('code.bin')",
      diagnosis: p("TypeError means the digest routine expects bytes. Encoding the path string would hash a name, still the wrong observation. Read the intended bytes and trace them into the hash operation.", "تعني TypeError أن دالة التجزئة تتوقّع بايتات. ترميز نص المسار سيحسب بصمة الاسم ويظل مشاهدة خاطئة. اقرأ البايتات المقصودة وتتبّعها إلى عملية التجزئة."),
      task: p("Compute the section's digest and report its number of hex digits. Compare with its four-byte input length.", "احسب بصمة القسم واعرض عدد خاناتها الست عشرية وقارنه بطول المدخل ذي البايتات الأربع."),
      starter: "from pathlib import Path\nimport hashlib\n",
      hints: [
        p("Read bytes only once.", "اقرأ البايتات مرة واحدة."),
        p("Measure the string from hexdigest().", "قِس السلسلة الناتجة من hexdigest().")
      ],
      independent: p("Copy the fixture with a new name. Change one byte in a second copy without changing length. Predict which of name, length and digest distinguish each pair before collecting them.", "انسخ العينة باسم جديد وعدّل بايتاً واحداً في نسخة ثانية دون تغيير الطول. تنبّأ بعناصر الاسم والطول والبصمة التي تميز كل زوج قبل جمعها."),
      question: p("How many bytes are represented by a 64-character SHA-256 hex digest?", "كم بايتاً تمثّل بصمة SHA-256 ذات 64 خانة ست عشرية؟"),
      answer: "32",
      why: p("Two hexadecimal characters encode one byte.", "تمثّل خانتان ست عشريتان بايتاً واحداً."),
      reference: "https://docs.python.org/3/library/hashlib.html"
    }),
    workshop({
      id: "py-order",
      title: p("Keep batch evidence deterministic", "الحفاظ على ثبات ترتيب الأدلة الدُفعيّة"),
      minutes: 24,
      concept: p("A directory listing or caller may supply files in different orders across runs. Two valid reports could then look different despite identical evidence. Define ordering as part of the output contract: for this tool sort the exact basenames before reporting. Sorting alone cannot remove ambiguity if two paths share a basename. Reject such a collision while still preserving different names that happen to contain the same bytes.", "قد تعرض قائمة مجلد أو مستدعٍ الملفات بترتيبات مختلفة بين التشغيلات. عندها قد يبدو تقريران صحيحان مختلفين رغم تطابق الأدلة. حدّد الترتيب جزءاً من عقد الخرج: رتّب هنا الأسماء الأخيرة الدقيقة قبل العرض. لا يزيل الترتيب وحده الالتباس عند اشتراك مسارين في الاسم الأخير. ارفض التصادم مع حفظ الأسماء المختلفة ذات المحتوى المتطابق."),
      syntax: p("sorted returns a new ordered list. Passing key=basename asks it to call a function once per element to obtain a comparison value. Define basename(path) to return path.name. A set called seen can track names already encountered. A generator or a list of files should produce the same manifest for the same selections.", "تُعيد sorted قائمة مرتبة جديدة. يطلب key=basename منها استدعاء دالة لكل عنصر للحصول على قيمة مقارنة. عرّف basename(path) لتعيد path.name. تستطيع مجموعة باسم seen تتبّع الأسماء التي سبق ورودها. ينبغي لقائمة ملفات أو مولّد لها إنتاج السجل نفسه للاختيارات نفسها."),
      build (i) {
        const a = [
          "sample.o",
          "code.bin",
          "reading.rdx"
        ][i], b = [
          "code.bin",
          "sample.o",
          "code.bin"
        ][i];
        return example([
          [
            "from pathlib import Path",
            "Import the path abstraction.",
            "استورد تمثيل المسار."
          ],
          [
            "def basename(path):",
            "Define an explicit ordering rule.",
            "عرّف قاعدة صريحة للترتيب."
          ],
          [
            "    return path.name",
            "Compare only last components under this contract.",
            "قارن الأجزاء الأخيرة فقط وفق هذا العقد."
          ],
          [
            "paths = [Path('" + a + "'), Path('" + b + "')]",
            "Supply an ordered input of known study paths.",
            "زوّد مدخلاً مرتّباً من مسارات الدراسة المعلومة."
          ],
          [
            "for entry in sorted(paths, key=basename):",
            "Visit entries by their declared key.",
            "زُر المدخلات حسب مفتاحها المعلن."
          ],
          [
            "    print(entry.name)",
            "Report the selected source identity.",
            "اعرض هوية المصدر المختار."
          ]
        ], [
          a,
          b
        ].sort().join("\n"), p("Reverse the incoming list by hand. The output order is determined by the key in both runs.", "اعكس ترتيب قائمة المدخلات يدوياً. يحدّد المفتاح ترتيب الخرج في التشغيلين."));
      },
      fault: "from pathlib import Path\nprint(Path('missing-fieldkit-fixture').read_bytes())",
      diagnosis: p("FileNotFoundError is a failed acquisition. Silently omitting it would change the membership of the report. Fail the collection or apply an explicitly documented partial-result policy.", "تشير FileNotFoundError إلى إخفاق الاكتساب. حذف الملف بصمت يغيّر مجموعة التقرير. أوقف الجمع أو اتبع سياسة صريحة موثّقة للنتائج الجزئية."),
      task: p("Order reading.rdx and code.bin using a named key function. Show that reversing the supplied list preserves the output.", "رتّب reading.rdx وcode.bin باستخدام دالة مفتاح مسمّاة وبيّن أن عكس القائمة المزوّدة يحفظ الخرج."),
      starter: "from pathlib import Path\ndef basename(path):\n    ",
      hints: [
        p("Return a text value from the key.", "أعد قيمة نصية من المفتاح."),
        p("Pass the function name without calling it yourself.", "مرّر اسم الدالة دون استدعائها بنفسك.")
      ],
      independent: p("Implement duplicate-name rejection before reporting. Test two paths named sample.o in different directories and two differently named copies of the same bytes. Explain why the two cases need different outcomes.", "نفّذ رفض الأسماء المكررة قبل إصدار التقرير. اختبر مسارين باسم sample.o في مجلدين مختلفين ونسختين مختلفتَي الاسم للبايتات نفسها، وعلّل اختلاف القرار."),
      question: p("Of code.bin and sample.o, which name sorts first under the stated rule?", "بين code.bin وsample.o أيهما يأتي أولاً وفق القاعدة المذكورة؟"),
      answer: "code.bin",
      why: p("The initial c sorts before s in Python's ordinary string ordering.", "يسبق c الحرف s في ترتيب سلاسل بايثون المعتاد."),
      reference: "https://docs.python.org/3/howto/sorting.html"
    })
  ],
  assessment: {
    id: "assess-evidence-tool",
    toolpack: true,
    title: p("Deliver a research evidence collector", "تسليم جامع أدلة بحثية"),
    brief: p("Implement collect_evidence(paths) for explicitly chosen small files. Return sorted triples of basename, length and full SHA-256 digest. Reject ambiguous names and preserve the membership of the collection. Compare the manifest against independently hashed originals.", "نفّذ collect_evidence(paths) لملفات صغيرة مختارة صراحة. أعد ثلاثيات مرتّبة من الاسم الأخير والطول وبصمة SHA-256 الكاملة. ارفض الأسماء الملتبسة واحفظ مجموعة الملفات وقارن السجل ببصمات مستقلة للأصول."),
    criteria: p("Submit Projects.test_6_evidence, a changed-byte control, an input permutation and a brief acquisition note covering stable small files. Explain what a matching digest can establish.", "سلّم نتيجة Projects.test_6_evidence وحالة تغيير بايت وتبديل ترتيب المدخلات وملاحظة اكتساب عن الملفات الصغيرة الثابتة. اشرح ما يستطيع تطابق البصمة إثباته."),
    example: "from pathlib import Path\nprint(Path('code.bin').name, len(Path('code.bin').read_bytes()))",
    output: "code.bin 4",
    prompt: p("How many source bytes belong in the length field for code.bin?", "كم بايتاً من المصدر يجب تسجيله في حقل طول code.bin؟"),
    answer: "4",
    reason: p("The manifest measures the original two two-byte instructions.", "يقيس السجل التعليمتين الأصليتين، كل منهما من بايتين.")
  }
};
export const toolkitBook = {
  course: "python",
  id: "py-toolkit-study",
  title: p("Compose small tools behind explicit contracts", "تركيب أدوات صغيرة بعقود صريحة"),
  lessons: [
    workshop({
      id: "py-adapter",
      title: p("Separate acquisition from interpretation", "فصل الاكتساب عن التفسير"),
      minutes: 26,
      concept: p("An independent tool is easier to test if the component that opens files has one responsibility and the component that interprets bytes has another. A pure parser accepts bytes and returns a value or a documented exception. An adapter obtains those bytes from an operating-system file and calls the parser. A module is an appropriate boundary for the parser when several commands share it. Keep top-level demonstrations out of importable modules so that importing functions does not start collection.", "يسهل اختبار الأداة المستقلة حين تكون للمكوّن الذي يفتح الملفات مسؤولية وللمكوّن الذي يفسّر البايتات مسؤولية أخرى. يقبل المحلّل النقي بايتات ويعيد قيمة أو استثناءً موثّقاً. يجلب المهايئ البايتات من ملف نظام التشغيل ويستدعي المحلّل. الوحدة حدّ مناسب للمحلّل عندما تتشاركه أوامر عدة. أبقِ العروض التشغيلية خارج مستوى الوحدة المستوردة حتى لا يبدأ الجمع عند استيراد دوالها."),
      syntax: p("Define a function that knows only its data argument. At the application boundary, Path.read_bytes() supplies the actual bytes. For a separate file named fields.py, from fields import first selects that public function. Keep the caller in a second file. These small worked cases use the same definition in one listing so you can trace every line before splitting it.", "عرّف دالة لا تعرف إلا وسيط البيانات. عند حد التطبيق توفّر Path.read_bytes() البايتات الفعلية. لملف مستقل اسمه fields.py تختار from fields import first الدالة العامة. احتفظ بالمستدعي في ملف ثانٍ. تستخدم الأمثلة الصغيرة التعريف نفسه في قائمة واحدة لتتبّع جميع الأسطر قبل الفصل."),
      build (i) {
        const arg = [
          "bytes([0])",
          "bytes([255])",
          "Path('code.bin').read_bytes()"
        ][i];
        return example([
          [
            "from pathlib import Path",
            "Only the application layer needs a path.",
            "لا تحتاج إلى المسار إلا طبقة التطبيق."
          ],
          [
            "def first(data):",
            "The parser receives bytes, with no filename dependency.",
            "يستقبل المحلّل بايتات بلا اعتماد على اسم ملف."
          ],
          [
            "    if not data:",
            "An empty byte sequence is false in a condition.",
            "التتابع البايتي الفارغ خطأ في الشرط."
          ],
          [
            "        raise ValueError('empty')",
            "Reject when there is no first byte.",
            "ارفض عند غياب البايت الأول."
          ],
          [
            "    return data[0]",
            "Return the observed integer.",
            "أعد العدد المشاهد."
          ],
          [
            "print(first(" + arg + "))",
            "Use the same parser for the chosen source.",
            "استعمل المحلّل نفسه للمصدر المختار."
          ]
        ], [
          "0",
          "255",
          "176"
        ][i], p("Replace the data provider while keeping the interpretation rule fixed. A zero byte is a nonempty sequence.", "بدّل مصدر البيانات مع تثبيت قاعدة التفسير. تسلسل يحوي بايتاً صفرياً واحداً غير فارغ."));
      },
      fault: "def first(data):\n    return data[0]\nprint(first(bytes()))",
      diagnosis: p("IndexError exposes a missing public contract for empty input. Decide and test the rejection at the parser boundary, independent of filesystem behavior.", "تكشف IndexError غياب عقد عام للمدخل الفارغ. حدّد الرفض واختبره عند مدخل المحلّل مستقلاً عن سلوك نظام الملفات."),
      task: p("Read the first byte of code.bin by composing a file adapter with a pure function. Keep the file path out of first.", "اقرأ البايت الأول من code.bin بتركيب مهايئ ملفات ودالة نقية وأبقِ المسار خارج first."),
      starter: "from pathlib import Path\ndef first(data):\n    ",
      hints: [
        p("Test empty before indexing.", "افحص الفراغ قبل الفهرسة."),
        p("Read the file in the caller.", "اقرأ الملف في المستدعي.")
      ],
      independent: p("Move the function to fields.py and test it with both in-memory bytes and the original file. Add a change to printing in the caller and verify the parser tests stay identical.", "انقل الدالة إلى fields.py واختبرها ببايتات الذاكرة والملف الأصلي. غيّر العرض في المستدعي وتحقّق من بقاء اختبارات المحلّل كما هي."),
      question: p("If the adapter supplies bytes([0]), what integer does first return?", "إذا زوّد المهايئ الدالة بـbytes([0]) فأي عدد تعيد first؟"),
      answer: "0",
      why: p("The container has one element whose numeric value is zero.", "للحاوية عنصر واحد قيمته العددية صفر."),
      reference: "https://docs.python.org/3/tutorial/modules.html"
    }),
    workshop({
      id: "py-report-object",
      title: p("Test a report object against independent controls", "اختبار كائن تقرير بضوابط مستقلة"),
      minutes: 26,
      concept: p("A report may belong to one acquisition and hold a name and measured bytes together. An instance can express that ownership. Decide whether an object needs mutable state: if its bytes never change, computing summaries from that one input is easier to reason about than keeping a second manually updated length. Use at least two instances to detect accidental shared state and a changed input to reveal a hardcoded result.", "قد يخص التقرير عملية اكتساب واحدة ويجمع الاسم والبايتات المقاسة. تستطيع نسخة من صنف التعبير عن الملكية. قرّر هل يحتاج الكائن إلى حالة قابلة للتغيير: إذا ظلت البايتات ثابتة يسهل استنتاج الملخصات منها على حفظ طول ثانٍ يحدَّث يدوياً. استخدم نسختين على الأقل لكشف حالة مشتركة سهواً ومدخلاً معدّلاً لكشف نتيجة مثبّتة."),
      syntax: p("class Observation defines the type. __init__ attaches the supplied bytes to self.data when a new instance is created. The method length receives the instance as self and returns len(self.data). In assert, compare the measured result with a number calculated separately. Changing the input should change the expected result when the contract calls for it.", "تعرّف class Observation النوع وتربط __init__ البايتات المزوّدة بـself.data عند إنشاء نسخة. تستقبل الطريقة length النسخة باسم self وتعيد len(self.data). في assert قارن النتيجة المقاسة بعدد حُسب مستقلاً. ينبغي أن يغيّر تعديل المدخل النتيجة المتوقعة عندما يقتضي العقد ذلك."),
      build (i) {
        const vals = [
          "[]",
          "[0]",
          "[0, 1]"
        ][i];
        return example([
          [
            "class Observation:",
            "Group one input and its derived measurement.",
            "اجمع مدخلاً واحداً وقياسه المشتق."
          ],
          [
            "    def __init__(self, data):",
            "Receive this instance's bytes at construction.",
            "استقبل بايتات هذه النسخة عند البناء."
          ],
          [
            "        self.data = data",
            "Keep the immutable bytes on this instance.",
            "احفظ البايتات غير القابلة للتعديل على النسخة."
          ],
          [
            "    def length(self):",
            "Define a query about the stored observation.",
            "عرّف استعلاماً عن المشاهدة المخزّنة."
          ],
          [
            "        return len(self.data)",
            "Compute from the current input in one place.",
            "احسب من المدخل الحالي في موضع واحد."
          ],
          [
            "sample = Observation(bytes(" + vals + "))",
            "Create a fresh observation for the control.",
            "أنشئ مشاهدة جديدة للحالة الضابطة."
          ],
          [
            "assert sample.length() == " + i,
            "Check the independently counted fixture length.",
            "افحص الطول المحسوب للعيّنة بصورة مستقلة."
          ],
          [
            "print(sample.length())",
            "Publish the verified measurement.",
            "اعرض القياس الذي اجتاز الفحص."
          ]
        ], String(i), p("Keep the expected number independent of the method under test. Calling the same method on both sides proves very little.", "افصل العدد المتوقع عن الطريقة تحت الاختبار. استدعاء الطريقة نفسها في طرفي المقارنة لا يثبت إلا القليل."));
      },
      fault: "class Observation:\n    def length(self):\n        return len(self.data)\nprint(Observation().length())",
      diagnosis: p("AttributeError points to the absent data attribute. Define the constructor contract and ensure every instance acquires its bytes before a query is permitted.", "تشير AttributeError إلى غياب السمة data. عرّف عقد المُنشئ وتأكد من حصول كل نسخة على بايتاتها قبل السماح بالاستعلام."),
      task: p("Construct an observation for two bytes and check its length using a hand-counted expectation.", "أنشئ مشاهدة من بايتين وافحص طولها باستخدام توقع محسوب يدوياً."),
      starter: "class Observation:\n    def __init__(self, data):\n        ",
      hints: [
        p("Use an instance attribute.", "استعمل سمة خاصة بالنسخة."),
        p("Call the method to obtain the number.", "استدعِ الطريقة لتحصل على العدد.")
      ],
      independent: p("Design one observation that reports both length and digest. Test distinct objects with equal lengths and different content. Explain which responsibilities stay in the toolkit coordinator.", "صمّم مشاهدة تعرض الطول والبصمة معاً. اختبر كائنين متساويَي الطول مختلفَي المحتوى واشرح المسؤوليات التي تبقى في منسّق مجموعة الأدوات."),
      question: p("For bytes([4, 4, 4]) what length must a new observation report?", "لـbytes([4, 4, 4]) ما الطول الذي ينبغي أن تعرضه مشاهدة جديدة؟"),
      answer: "3",
      why: p("Repeated values still occupy separate positions.", "تشغل القيم المتكررة مواضع مستقلة."),
      reference: "https://docs.python.org/3/tutorial/classes.html"
    })
  ],
  assessment: {
    id: "assess-fieldkit",
    toolpack: true,
    title: p("Deliver the binary analysis toolkit", "تسليم مجموعة أدوات التحليل الثنائي"),
    brief: p("Compose the six tools in toolkit(folder). Return one structured report using the exact keys and artifacts in PROJECTS.md. Make the coordinator delegate interpretation instead of reimplementing it. Transfer the disassembly contract from the Assembly chapter. State the stable-file acquisition assumption and handle rejected input consistently.", "ركّب الأدوات الست في toolkit(folder). أعد تقريراً منظّماً واحداً بالمفاتيح والعيّنات الدقيقة المحددة في PROJECTS.md. فوّض التفسير من المنسّق إلى الأدوات بدل إعادة تنفيذه. انقل عقد فك التعليمات من فصل التجميع. اذكر افتراض ثبات الملفات وعالج المدخل المرفوض باتساق."),
    criteria: p("Deliver your modules, all seven acceptance results, two inputs that disprove a hardcoded report and one rejected input. Annotate one field back to its source bytes and another back to the measured traceback. Explain the two-opcode and ELF-header-only scope.", "سلّم وحداتك ونتائج فحوص القبول السبعة ومدخلين يدحضان تقريراً مثبّتاً ومدخلاً مرفوضاً. تتبّع حقلاً إلى بايتات مصدره وآخر إلى التتبّع المقاس. اشرح حصر فك التعليمات برمزين وفحص ELF بالترويسة فقط."),
    example: "from pathlib import Path\ninputs = [Path('code.bin'), Path('reading.rdx')]\nfor path in inputs:\n    print(path.name, len(path.read_bytes()))",
    output: "code.bin 4\nreading.rdx 8",
    prompt: p("In the project contract, how many original input files does the final evidence manifest identify?", "في عقد المشروع كم ملف مدخل أصلياً يعيّن سجل الأدلة النهائي؟"),
    answer: "4",
    reason: p("The report consumes one RD record, one code section, one ELF object and one diagnostic.", "يستهلك التقرير قيد RD وقسم شيفرة وملف ELF كائنياً وتشخيصاً واحداً.")
  }
};
