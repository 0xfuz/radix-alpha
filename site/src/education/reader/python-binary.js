import { pair as p } from "./model.js";
import { example, workshop } from "./construction.js";
const bytesRef = "https://docs.python.org/3/library/stdtypes.html#bytes";
export const hexBook = {
  course: "python",
  id: "py-hex-study",
  title: p("Build a hex viewer from individual bytes", "بناء عارض ست عشري من بايتات مفردة"),
  lessons: [
    workshop({
      id: "py-octets",
      title: p("Keep bytes distinct from text", "تمييز البايتات عن النص"),
      minutes: 22,
      concept: p("A file stores bytes. A byte can represent any of 256 patterns. Its meaning depends on a format: the integer 65 and the character A can correspond to the same byte, yet require different operations. Python bytes stores an immutable sequence of integers in the range 0 through 255. Indexing retrieves one integer; slicing retains a byte sequence. Keep raw evidence in that form until a documented encoding or field rule justifies a conversion.", "يحفظ الملف بايتات ولكل بايت 256 نمطاً. يحدّد التنسيق المعنى: قد يقابل العدد 65 والمحرف A البايت نفسه مع اختلاف العمليات المطلوبة. يخزّن bytes في بايثون تتابعاً غير قابل للتعديل من الأعداد 0 حتى 255. تستخرج الفهرسة عدداً واحداً ويعيد الاقتطاع تتابع بايتات. احفظ الدليل الخام بتلك الهيئة حتى يبرّر ترميز موثّق أو قاعدة حقل تحويله."),
      syntax: p("bytes([65, 0]) builds two bytes from a list. data[i] retrieves the value at a zero-based position. data[start:stop] selects positions beginning at start and ending just before stop. The .hex() method converts each byte to two lowercase hex digits, preserving leading zeros. Adding a space argument separates byte pairs in a display.", "تبني bytes([65, 0]) بايتين من قائمة. تستخرج data[i] القيمة عند موضع يبدأ عدّه بالصفر. تختار data[start:stop] المواضع من start إلى ما قبل stop. تحوّل الطريقة .hex() كل بايت إلى خانتين ست عشريتين صغيرتين وتحفظ الأصفار البادئة. يفصل وسيط مسافة أزواج الخانات في العرض."),
      build (i) {
        const values = [
          [
            65,
            0
          ],
          [
            0,
            15
          ],
          [
            255,
            4
          ]
        ][i];
        return example([
          [
            "data = bytes([" + values.join(", ") + "])",
            "Keep two raw byte values in order.",
            "احتفظ بقيمتَي بايت خام بالترتيب."
          ],
          [
            "print(data[0])",
            "Index one integer and display its decimal value.",
            "استخرج عدداً واحداً واعرض قيمته العشرية."
          ],
          [
            "print(data[0:2].hex(' '))",
            "Slice a byte sequence; format each byte as a separate hex pair.",
            "اقتطع تتابع بايتات ونسّق كل بايت في زوج خانات مستقل."
          ]
        ], values[0] + "\n" + values.map((v)=>v.toString(16).padStart(2, "0")).join(" "), p("The first output line is a numeric interpretation. The second preserves both positions, including zero.", "سطر الخرج الأول تفسير عددي ويحفظ الثاني كلا الموضعين بما فيهما الصفر."));
      },
      fault: "print(bytes([256]))",
      diagnosis: p("ValueError identifies an integer outside the byte range. Do not silently truncate a source measurement. Decide whether to reject it or whether the format specifies a wider field.", "تشير ValueError إلى عدد خارج مجال البايت. لا تقتطع القياس بصمت. حدّد هل ينبغي رفضه أم يحدّد التنسيق حقلاً أوسع."),
      task: p("Construct bytes for 255 and 4. Display the first integer and then the full pair.", "كوّن بايتين للقيمتين 255 و4 واعرض العدد الأول ثم الزوج كاملاً."),
      starter: "data = bytes([])",
      hints: [
        p("Keep both source values inside the list.", "ضع القيمتين في القائمة."),
        p("Use a slice when you need a bytes method.", "استخدم اقتطاعاً عند الحاجة إلى طريقة من bytes.")
      ],
      independent: p("Compare two three-byte inputs containing the same values in different orders. Report one index and one two-byte span that distinguish them. Include at least one zero byte.", "قارن مدخلين من ثلاثة بايتات لهما القيم نفسها بترتيب مختلف. اعرض فهرساً ونطاقاً من بايتين يميّزان بينهما وضمّن بايتاً صفرياً."),
      question: p("How many hex digits, excluding spaces, display three bytes?", "كم خانة ست عشرية تعرض ثلاثة بايتات دون المسافات؟"),
      answer: "6",
      why: p("Each eight-bit value maps to two four-bit digits.", "تتحوّل كل قيمة من ثمانية بتات إلى خانتين من أربعة بتات."),
      reference: bytesRef
    }),
    workshop({
      id: "py-hex-rows",
      title: p("Lay out rows without dropping the tail", "تنظيم الصفوف دون إسقاط الذيل"),
      minutes: 24,
      concept: p("A hex viewer must tell the reader both what bytes exist and where each row starts. Decide on a contract before formatting. Our row width is positive; offsets count from the beginning of this byte sequence. Slicing the final partial row naturally yields only the bytes present. Padding it with zero values would invent evidence. An empty input has no rows, while a real zero byte has a visible row.", "يجب أن يبيّن العارض البايتات الموجودة وبداية كل صف. حدّد عقداً قبل التنسيق. عرض الصف موجب والإزاحات تُحسب من بداية هذا التتابع. يعطي اقتطاع الصف الجزئي الأخير البايتات الموجودة فقط. حشوه بأصفار يختلق دليلاً. للمدخل الفارغ صفر صفوف أما البايت الصفري الحقيقي فله صف مرئي."),
      syntax: p("range(0, len(data), width) supplies starting positions from zero up to but excluding the length, advancing by width. In a for loop each start is used once. print(start, row.hex(' ')) passes two arguments; print separates their displays with a space. Keep formatting outside the logic that determines the next position.", "تزوّد range(0, len(data), width) مواضع البداية من صفر حتى ما قبل الطول بزيادة عرض الصف. تستعمل حلقة for كل بداية مرة واحدة. تمرّر print(start, row.hex(' ')) وسيطين تفصل print عرضيهما بمسافة. افصل التنسيق عن منطق تحديد الموضع التالي."),
      build (i) {
        const width = [
          3,
          2,
          1
        ][i];
        return example([
          [
            "data = bytes([0, 16, 255])",
            "Three positions make an uneven final row for width two.",
            "ثلاثة مواضع تعطي صفاً أخيراً جزئياً عند العرض اثنين."
          ],
          [
            "width = " + width,
            "Choose how many bytes fit in a full row.",
            "اختر عدد البايتات في الصف الكامل."
          ],
          [
            "for start in range(0, len(data), width):",
            "Visit each row start in increasing order.",
            "زُر بدايات الصفوف تصاعدياً."
          ],
          [
            "    row = data[start:start + width]",
            "Take at most width bytes from this start.",
            "خذ من هذه البداية عرض صف على الأكثر."
          ],
          [
            "    print(start, row.hex(' '))",
            "Print the offset separately from the byte values.",
            "اطبع الإزاحة منفصلة عن قيم البايتات."
          ]
        ], [
          "0 00 10 ff",
          "0 00 10\n2 ff",
          "0 00\n1 10\n2 ff"
        ][i], p("Draw a bracket around each slice. The brackets meet exactly once between neighboring rows.", "ارسم قوساً حول كل اقتطاع. تلتقي الأقواس مرة واحدة بالضبط بين الصفوف المتجاورة."));
      },
      fault: "list(range(0, 3, 0))",
      diagnosis: p("ValueError means the step is zero. A viewer cannot advance to the next row at that width. Check width at the public function boundary, even for an empty file.", "تعني ValueError أن الخطوة صفر. لا يستطيع العارض التقدم للصف التالي بهذا العرض. افحص العرض عند مدخل الدالة العامة حتى للملف الفارغ."),
      task: p("Build the width-one view and record the offset of the last byte.", "ابنِ عرضاً ببايت لكل صف وسجّل إزاحة البايت الأخير."),
      starter: "data = bytes([0, 16, 255])\nwidth = 1",
      hints: [
        p("Step by width, not by the value of a byte.", "تقدّم بالعرض لا بقيمة البايت."),
        p("Start the next slice where the previous slice ended.", "ابدأ الاقتطاع التالي عند نهاية السابق.")
      ],
      independent: p("Return structured rows from a pure function. Make the display a separate loop. Compare an empty input, one zero and a final short row; explain how another tool can reuse the structured rows.", "أعد صفوفاً منظّمة من دالة نقية واجعل العرض حلقة منفصلة. قارن مدخلاً فارغاً وصفراً واحداً وصفاً أخيراً قصيراً واشرح كيف تعيد أداة أخرى استخدام الصفوف."),
      question: p("For seven bytes and width three, what is the last row's decimal starting offset?", "لسبعة بايتات وعرض ثلاثة ما إزاحة بداية الصف الأخير بالعشري؟"),
      answer: "6",
      why: p("The row starts are zero, three and six.", "تبدأ الصفوف عند صفر وثلاثة وستة."),
      reference: "https://docs.python.org/3/library/functions.html#func-range"
    })
  ],
  assessment: {
    id: "assess-hex-viewer",
    toolpack: true,
    title: p("Deliver the hex viewer", "تسليم العارض الست عشري"),
    brief: p("Implement hex_rows(data, width) for the toolkit. Return (offset, lower-case spaced hex) pairs for widths 1 through 16. Reject an invalid width with ValueError. Open the pack and predict two rows of reading.rdx by hand before testing stage one.", "نفّذ hex_rows(data, width) لمجموعة الأدوات. أعد أزواج الإزاحة والنص الست عشري الصغير المفصول بمسافات للعروض من 1 إلى 16. ارفض العرض غير الصالح بـValueError. افتح الحزمة وتنبّأ يدوياً بصفين من reading.rdx قبل اختبار المرحلة الأولى."),
    criteria: p("Submit your own implementation, a tail-row case, an empty case and the observed result of Projects.test_1_hex. Explain why an offset and a byte value have different units of meaning.", "سلّم تنفيذك وحالة صف جزئي وحالة فارغة والنتيجة المشاهدة لفحص Projects.test_1_hex. اشرح اختلاف معنى الإزاحة وقيمة البايت."),
    example: "data = bytes([82, 68, 4])\nprint(data[:2].hex(' '))\nprint(data[2:].hex(' '))",
    output: "52 44\n04",
    prompt: p("At width two, at which decimal offset does the second row start?", "عند عرض اثنين ما الإزاحة العشرية لبداية الصف الثاني؟"),
    answer: "2",
    reason: p("The first row consumes two actual bytes.", "يستهلك الصف الأول بايتين فعليين.")
  }
};
export const recordBook = {
  course: "python",
  id: "py-record-study",
  title: p("Read a bounded binary record", "قراءة قيد ثنائي محدود"),
  lessons: [
    workshop({
      id: "py-binary-file",
      title: p("Read a file as bounded bytes", "قراءة ملف كبايتات محدودة"),
      minutes: 23,
      concept: p("A file opened in text mode decodes its contents to characters. A binary reader needs the original byte values and offsets, including zero and values that are invalid in text encodings. Binary mode reads bytes directly. Requesting up to a limit plus one byte lets a small inspection tool reject a larger file without accepting a truncated prefix. A short read at end of a regular file can be an ordinary observation.", "يفكّ الوضع النصي محتوى الملف إلى محارف. يحتاج القارئ الثنائي إلى القيم والإزاحات الأصلية بما فيها الصفر وقيم لا تصلح في ترميزات نصية. يقرأ الوضع الثنائي البايتات مباشرة. يتيح طلب بايت زائد على الحد لأداة صغيرة رفض الملف الأكبر دون قبول بادئة مبتورة. وقد تكون القراءة القصيرة عند نهاية ملف عادي مشاهدة طبيعية."),
      syntax: p("Use with open('reading.rdx', 'rb') as src to close the stream on exit; b selects binary mode. src.read(n) requests at most n bytes. The downloadable RD fixture contains eight bytes. Print the number obtained to distinguish a request from its actual result.", "استخدم with open('reading.rdx', 'rb') as src لإغلاق المجرى عند الخروج؛ تختار b الوضع الثنائي. تطلب src.read(n) ما لا يتجاوز n بايتات. تحوي عيّنة RD القابلة للتنزيل ثمانية بايتات. اطبع العدد المستلم لتمييز الطلب عن نتيجته الفعلية."),
      build (i) {
        const n = [
          2,
          4,
          9
        ][i];
        return example([
          [
            "with open('reading.rdx', 'rb') as src:",
            "Open the original fixture as binary data.",
            "افتح العيّنة الأصلية كبيانات ثنائية."
          ],
          [
            "    prefix = src.read(" + n + ")",
            "Read a bounded prefix at the current position.",
            "اقرأ بادئة محدودة من الموضع الحالي."
          ],
          [
            "print(len(prefix))",
            "Measure the returned object, even after the file closes.",
            "قِس الكائن المعاد حتى بعد إغلاق الملف."
          ],
          [
            "print(prefix.hex(' '))",
            "Preserve exact byte positions in the display.",
            "احفظ مواضع البايتات الدقيقة في العرض."
          ]
        ], [
          "2\n52 44",
          "4\n52 44 04 00",
          "8\n52 44 04 00 09 00 ff 04"
        ][i], p("A request for nine yields only eight in this fixture. Count the displayed pairs.", "يعطي طلب تسعة ثمانية فقط في هذه العينة. عُدّ أزواج الخانات الظاهرة."));
      },
      fault: "with open('reading.rdx', 'rb') as src:\n    data = src.read(2)\nprint(data + 'RD')",
      diagnosis: p("TypeError signals incompatible binary and text operands. Compare or combine bytes with bytes. Decoding is a separate operation that needs a documented encoding.", "تشير TypeError إلى عدم توافق معاملين ثنائي ونصي. قارن البايتات ببايتات وادمجها بمثلها. فك الترميز عملية مستقلة تحتاج ترميزاً موثّقاً."),
      task: p("Request nine bytes from the supplied eight-byte fixture. Record the actual length and exact bytes.", "اطلب تسعة بايتات من عينة الثمانية وسجّل الطول الفعلي والبايتات الدقيقة."),
      starter: "with open('reading.rdx', 'rb') as src:\n    ",
      hints: [
        p("Keep the returned bytes under a name.", "احتفظ بالبايتات المعادة في اسم."),
        p("Measure the returned data, not the request size.", "قِس البيانات المعادة لا حجم الطلب.")
      ],
      independent: p("Design a maximum-eight-byte file reader. Test it with the fixture, an empty file and a nine-byte file you create. Specify how a missing file differs from a rejected oversized input.", "صمّم قارئاً بحد ثمانية بايتات. اختبره بالعيّنة وملف فارغ وملف من تسعة بايتات تنشئه. حدّد كيف يختلف غياب الملف عن رفض ملف كبير."),
      question: p("To distinguish eight bytes from more than eight in one bounded read, how many bytes should you request?", "لتمييز ثمانية بايتات عن أكثر من ثمانية بقراءة محدودة واحدة كم بايتاً ينبغي أن تطلب؟"),
      answer: "9",
      why: p("The extra byte witnesses overflow of the application limit.", "يشهد البايت الإضافي على تجاوز حد التطبيق."),
      reference: "https://docs.python.org/3/library/functions.html#open"
    }),
    workshop({
      id: "py-wire-length",
      title: p("Decode a declared length and compare it with the file", "فكّ طول معلن ومقارنته بالملف"),
      minutes: 28,
      concept: p("A length field is a claim made by a file. The parser needs independent evidence from the observed byte count. RD uses two marker bytes, then a two-byte unsigned little-endian count, then exactly that many payload bytes. Little-endian assigns the first byte the smaller weight. A correct-looking marker alone says nothing about completeness. Validate the four-byte header before interpreting either length byte.", "حقل الطول ادّعاء يقدّمه الملف ويحتاج المحلّل إلى دليل مستقل من عدد البايتات المشاهد. يستخدم RD بايتَي علامة ثم عدّاً بلا إشارة من بايتين صغير النهاية ثم حمولة بذلك العدد بالضبط. يعطي ترتيب النهاية الصغيرة البايت الأول الوزن الأصغر. لا تكفي علامة صحيحة لإثبات الاكتمال. افحص الترويسة ذات البايتات الأربع قبل تفسير الطول."),
      syntax: p("b'RD' denotes the two ASCII bytes for the letters. int.from_bytes(data[2:4], 'little') interprets just those two bytes. The slice data[4:] means from offset four through the end. Raise ValueError with a short reason when the stated contract fails. Never use slice length alone to presume the requested bytes were all present.", "ترمز b'RD' إلى بايتَي ASCII للحرفين. تفسّر int.from_bytes(data[2:4], 'little') هذين البايتين وحدهما. يعني data[4:] من الإزاحة أربعة إلى النهاية. ارفع ValueError بسبب مختصر عند فشل العقد. لا تفترض من صيغة الاقتطاع وحدها وجود جميع البايتات المطلوبة."),
      build (i) {
        const source = [
          "b'RD' + bytes([0, 0])",
          "b'RD' + bytes([1, 0, 9])",
          "b'RD' + bytes([2, 0, 9, 4])"
        ][i];
        return example([
          [
            "data = " + source,
            "Build a fixed sample under the published RD contract.",
            "ابنِ عيّنة ثابتة وفق عقد RD المنشور."
          ],
          [
            "if len(data) < 4 or data[:2] != b'RD':",
            "Check header extent and identity; or accepts either rejection reason.",
            "افحص امتداد الترويسة وهويتها؛ تقبل or أيّاً من سببي الرفض."
          ],
          [
            "    raise ValueError('header')",
            "Reject before decoding an incomplete field.",
            "ارفض قبل فك حقل ناقص."
          ],
          [
            "declared = int.from_bytes(data[2:4], 'little')",
            "Decode the two low-to-high length bytes.",
            "فكّ بايتَي الطول من الأقل أهمية إلى الأعلى."
          ],
          [
            "if declared != len(data) - 4:",
            "Compare declared length with the observed remainder.",
            "قارن الطول المعلن بالباقي المشاهد."
          ],
          [
            "    raise ValueError('length')",
            "Reject both missing and surplus bytes.",
            "ارفض البايتات الناقصة والزائدة معاً."
          ],
          [
            "print(declared)",
            "Report only after validation succeeds.",
            "اعرض بعد نجاح التحقق فقط."
          ]
        ], String(i), p("Separate the header and payload with a vertical line on paper. An empty payload can pass if the header declares zero.", "افصل الترويسة والحمولة بخط عمودي على الورق. يمكن لحمولة فارغة اجتياز الفحص إذا أعلنت الترويسة صفراً."));
      },
      fault: "data = b'RD' + bytes([2, 0, 9])\nif int.from_bytes(data[2:4], 'little') != len(data)-4:\n    raise ValueError('length')",
      diagnosis: p("The diagnostic correctly rejects this fixture: two bytes are claimed, only one follows. Preserve the rejected bytes and distinguish that rejection from an empty valid record.", "يرفض التشخيص هذه العينة كما ينبغي: المعلن بايتان والموجود بعدها واحد. احتفظ بالبايتات المرفوضة وميّز الرفض عن قيد صالح فارغ."),
      task: p("Build a valid two-byte payload and verify the independent length comparison.", "ابنِ حمولة صالحة من بايتين وتحقّق من مقارنة الطول المستقلة."),
      starter: "data = b'RD' + bytes([2, 0, 9, 4])",
      hints: [
        p("Check identity and extent before slicing fields.", "افحص الهوية والامتداد قبل اقتطاع الحقول."),
        p("The payload starts at four.", "تبدأ الحمولة عند أربعة.")
      ],
      independent: p("Create an exact, a short and a trailing-byte variant from one input. Add a 256-byte control that would fail under reversed byte order. Write predictions before reading your parser output.", "أنشئ من مدخل واحد نسخة تامة وأخرى قصيرة وثالثة ببايت زائد. أضف حالة 256 بايتاً تفشل عند عكس ترتيب البايتات. اكتب التوقعات قبل قراءة خرج المحلّل."),
      question: p("What unsigned length do bytes 00 01 declare in RD?", "ما الطول بلا إشارة الذي يعلنه البايتان 00 01 في RD؟"),
      answer: "256",
      why: p("The second byte has weight 256.", "وزن البايت الثاني 256."),
      reference: "https://docs.python.org/3/library/stdtypes.html#int.from_bytes"
    })
  ],
  assessment: {
    id: "assess-record-tool",
    toolpack: true,
    title: p("Deliver the RD binary inspector", "تسليم فاحص ملفات RD"),
    brief: p("Implement inspect_record(data) as a pure function. On success return length and contiguous lowercase payload hex. Validate the complete envelope and feed it both an in-memory sample and the supplied file. Keep opening files outside the parser.", "نفّذ inspect_record(data) كدالة نقية. أعد عند النجاح الطول والحمولة بنص ست عشري صغير متصل. تحقّق من الغلاف كاملاً ومرّر عينة من الذاكرة والملف المرفق. أبقِ فتح الملفات خارج المحلّل."),
    criteria: p("Use the stage-two acceptance checks; submit outputs for an empty record, a changed payload and a rejected length. Show that the hex viewer and parser can consume the same bytes without modifying them.", "استخدم فحوص قبول المرحلة الثانية وسلّم نتائج قيد فارغ وحمولة معدلة وطول مرفوض. أظهر أن العارض والمحلّل يستهلكان البايتات نفسها دون تعديل."),
    example: "with open('reading.rdx','rb') as src:\n    data = src.read(9)\nprint(data[4:].hex())",
    output: "0900ff04",
    prompt: p("How many payload bytes are displayed by eight hex digits?", "كم بايت حمولة تعرض ثماني خانات ست عشرية؟"),
    answer: "4",
    reason: p("Two digits describe each byte.", "تصف خانتان كل بايت.")
  }
};
