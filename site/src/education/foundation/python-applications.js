import { pair as p } from "./chapter.js";
function worked(file, title, output, explanation, ...lines) {
  return {
    file: file + ".py",
    title,
    output,
    explanation,
    source: lines.map((r)=>r[0]).join("\n"),
    notes: lines.map(([, en, ar])=>p(en, ar))
  };
}
export const practice = {
  strings: worked("slug", p("Read a label from the right", "قراءة تسمية من اليمين"), "07 07", p("The station names vary in length but the final two characters have a fixed meaning. A negative slice boundary counts from the end. Slicing tolerates short text, so the result alone cannot establish that the original label was well formed.", "يختلف طول اسم المحطة لكن للمحرفين الأخيرين معنى ثابتاً. يُحسب الحد السالب من النهاية. يتسامح الاقتطاع مع النص القصير فلا تكفي النتيجة وحدها لإثبات صحة التسمية."), [
    'near = "A-07"',
    "Start with a short name.",
    "ابدأ باسم قصير."
  ], [
    'far = "RIVER-07"',
    "Keep the suffix and change the prefix.",
    "غيّر المقدّمة واحتفظ باللاحقة."
  ], [
    "print(near[-2:], far[-2:])",
    "Start two places before each end and take the rest.",
    "ابدأ قبل نهاية كل نص بموضعين وخذ الباقي."
  ]),
  dictionaries: worked("tally", p("Count repeated labels", "عدّ التسميات المتكرّرة"), "{'A': 2, 'B': 1}", p("A dictionary holds one value per key. get(label, 0) supplies a fallback for a missing key without inserting it. The assignment performs the update. Trace the two visits to A and compare the old count before each one.", "يحتفظ القاموس بقيمة واحدة لكل مفتاح. تعطي get(label, 0) قيمة بديلة للمفتاح الغائب دون إدخاله. يُجري الإسناد التحديث. تتبّع زيارتي A وقارن العدّاد القديم في كل زيارة."), [
    "counts = {}",
    "Begin with no known labels.",
    "ابدأ بلا تسميات معروفة."
  ], [
    'for label in ["A", "B", "A"]:',
    "Visit the three observations in order.",
    "مُرّ بالملاحظات الثلاث بالترتيب."
  ], [
    "    old = counts.get(label, 0)",
    "Read the previous count or zero.",
    "اقرأ العدد السابق أو صفراً."
  ], [
    "    counts[label] = old + 1",
    "Store the increment under this key.",
    "احفظ العدد بعد زيادته تحت هذا المفتاح."
  ], [
    "print(counts)",
    "Print after the loop finishes.",
    "اطبع بعد انتهاء الحلقة."
  ]),
  functions: worked("first-gap", p("Return the first missing position", "إعادة أول موضع فارغ"), "0 None", p("The index zero is a real answer. None represents absence. return exits the entire function immediately, while the final return runs only after every item has been visited. Moving it inside the loop would reject later matches.", "الفهرس صفر إجابة فعلية، وتمثّل None الغياب. تنهي return الدالة فوراً، ولا تُنفّذ العودة الأخيرة إلا بعد زيارة كل العناصر. نقلها إلى داخل الحلقة يفوّت التطابقات اللاحقة."), [
    "def gap(fields):",
    "Accept a list of text fields.",
    "استقبل قائمة حقول نصية."
  ], [
    "    for i, field in enumerate(fields):",
    "Keep the index alongside each value.",
    "احتفظ بالفهرس بجوار كل قيمة."
  ], [
    '        if field == "":',
    "Test for empty text.",
    "افحص فراغ النص."
  ], [
    "            return i",
    "Stop at the first empty field.",
    "توقّف عند أول حقل فارغ."
  ], [
    "    return None",
    "Signal that no match exists.",
    "أشر إلى غياب التطابق."
  ], [
    'print(gap(["", "B"]), gap(["A"]))',
    "Compare an immediate match with no match.",
    "قارن التطابق الفوري بعدم وجود تطابق."
  ]),
  exceptions: worked("invalid-rows", p("Keep the line number on failure", "الاحتفاظ برقم السطر عند الفشل"), "2 x\n[4, 0]", p("The try block surrounds the conversion alone. With enumerate(..., 1), the first position is labelled one to match an editor. Every failure stays visible and the valid zero survives. Catching every exception could hide mistakes in unrelated statements.", "تحيط كتلة try بالتحويل وحده. تبدأ enumerate(..., 1) الترقيم من واحد ليتطابق مع المحرّر. يبقى كل فشل ظاهراً ويُحفظ الصفر الصالح. التقاط جميع الاستثناءات قد يخفي أخطاء في تعليمات أخرى."), [
    "valid = []",
    "Reserve a list for converted counts.",
    "خصّص قائمة للأعداد المحوّلة."
  ], [
    'for line, text in enumerate(["4", "x", "0"], 1):',
    "Pair each string with a line number.",
    "اربط كل نص برقم سطر."
  ], [
    "    try:",
    "Begin the guarded operation.",
    "ابدأ العملية التي نراقبها."
  ], [
    "        amount = int(text)",
    "Convert a single field.",
    "حوّل حقلاً واحداً."
  ], [
    "    except ValueError:",
    "Handle a non-integer spelling.",
    "عالج الصيغة غير الصحيحة للعدد."
  ], [
    "        print(line, text)",
    "Identify the input needing review.",
    "حدّد المدخل المطلوب مراجعته."
  ], [
    "        continue",
    "Do not append the previous amount again.",
    "لا تضف القيمة السابقة مرة أخرى."
  ], [
    "    valid.append(amount)",
    "Keep successful conversions.",
    "احتفظ بالتحويلات الناجحة."
  ], [
    "print(valid)",
    "Inspect the clean subset.",
    "افحص المجموعة الصالحة."
  ]),
  files: worked("line-break", p("Preserve leading spaces in a report", "الحفاظ على المسافات في بداية السطر"), "'  north'\n''", p("A blank line contains a newline before cleanup. End of stream supplies no more lines. Removing just the suffix keeps indentation. repr makes the quotes visible so you can distinguish an empty string from spaces. The stream is in memory.", "يحتوي السطر الفارغ محرف نهاية سطر قبل التنظيف. عند نهاية المجرى لا تصل أسطر أخرى. حذف اللاحقة وحدها يحفظ المسافة البادئة. تُظهر repr علامتي الاقتباس لتمييز الفراغ عن المسافات. المجرى هنا في الذاكرة."), [
    "import io",
    "Load the stream tools.",
    "حمّل أدوات المجاري."
  ], [
    'with io.StringIO("  north\\n\\n") as report:',
    "Create two lines and arrange automatic close.",
    "أنشئ سطرين ورتّب الإغلاق التلقائي."
  ], [
    "    for line in report:",
    "Visit each actual line once.",
    "مُرّ بكل سطر فعلي مرة واحدة."
  ], [
    '        name = line.removesuffix("\\n")',
    "Remove one trailing newline if present.",
    "احذف نهاية سطر واحدة إن وُجدت."
  ], [
    "        print(repr(name))",
    "Display the exact remaining text.",
    "اعرض النص المتبقي بدقة."
  ]),
  buffer: worked("buffer-window", p("A shared window and a snapshot", "نافذة مشتركة ولقطة مستقلة"), "09 03 02 03", p("memoryview exposes a region of the existing buffer. Slicing a view keeps sharing the storage. bytes copies the values at that moment. Keep the original owner alive and release views before resizing a bytearray.", "تعرض memoryview جزءاً من المخزن الموجود. يظل اقتطاع نافذة مرتبطاً بالتخزين نفسه. تنسخ bytes القيم في تلك اللحظة. أبقِ المالك الأصلي حيّاً وحرّر النوافذ قبل تغيير حجم مصفوفة البايتات."), [
    "data = bytearray([1, 2, 3])",
    "Create writable bytes.",
    "أنشئ بايتات قابلة للكتابة."
  ], [
    "view = memoryview(data)[1:]",
    "Start the window at the second byte.",
    "ابدأ النافذة عند البايت الثاني."
  ], [
    "before = bytes(view)",
    "Save an independent snapshot.",
    "احفظ لقطة مستقلة."
  ], [
    "data[1] = 9",
    "Change the first byte visible through the window.",
    "غيّر أول بايت مرئي عبر النافذة."
  ], [
    'print(view.hex(" "), before.hex(" "))',
    "Render each byte as two hex digits separated by spaces.",
    "اعرض كل بايت برقمين ست عشريين وافصل بمسافة."
  ], [
    "view.release()",
    "Finish using the shared window.",
    "أنهِ استعمال النافذة المشتركة."
  ]),
  headers: worked("packed-count", p("Check a header before unpacking", "فحص الترويسة قبل فكّها"), "3 True\nshort", p("The format <H describes one unsigned two-byte integer with the low byte first. A Struct stores the format and exposes its required size. unpack_from reads only the header and returns a tuple. Compare its first value with the remaining length independently.", "تصف الصيغة ‎<H عدداً غير موقّع ببايتين يبدأ بالأدنى وزناً. يحتفظ Struct بالصيغة ويبيّن حجمها اللازم. تقرأ unpack_from الترويسة فقط وتُعيد صفّاً. قارن أول قيمة فيه بطول المتبقي بصورة مستقلة."), [
    "import struct",
    "Use the standard binary layout library.",
    "استعمل مكتبة التخطيط الثنائي القياسية."
  ], [
    'header = struct.Struct("<H")',
    "Name the format once.",
    "سمِّ الصيغة مرة واحدة."
  ], [
    "for raw in [bytes([3, 0, 8, 0, 9]), bytes([3])]:",
    "Compare a complete record with a truncated header.",
    "قارن سجلاً كاملاً بترويسة مبتورة."
  ], [
    "    if len(raw) < header.size:",
    "Check capacity before reading.",
    "تحقّق من السعة قبل القراءة."
  ], [
    '        print("short")',
    "Report missing header bytes.",
    "أبلغ عن نقص بايتات الترويسة."
  ], [
    "        continue",
    "Skip decoding that input.",
    "تجاوز فكّ ذلك المدخل."
  ], [
    "    count = header.unpack_from(raw)[0]",
    "Read the first decoded field.",
    "اقرأ الحقل الأول بعد فكّه."
  ], [
    "    print(count, count == len(raw) - header.size)",
    "Require the declared payload exactly.",
    "اشترط مطابقة الحمولة المعلنة بالضبط."
  ]),
  controls: worked("offsets", p("Keep all changed offsets", "الاحتفاظ بكل الإزاحات المتغيّرة"), "[1, 3]\n4 5", p("zip pairs items only while both inputs have another byte. It cannot report the extra suffix. Record both lengths separately. The offsets refer to the complete inputs, starting at zero. A mismatch identifies a difference, without explaining its cause.", "تقرن zip العناصر ما دام كلا المدخلين يضم بايتاً تالياً. لا يمكنها الإبلاغ عن اللاحقة الزائدة. سجّل الطولين منفصلين. تشير الإزاحات إلى المدخلين كاملين بدءاً من صفر. يكشف الاختلاف تغيّراً دون أن يفسّر سببه."), [
    "a = bytes([1, 2, 3, 4])",
    "Create the original observation.",
    "أنشئ الملاحظة الأصلية."
  ], [
    "b = bytes([1, 0, 3, 8, 9])",
    "Include a change and a longer suffix.",
    "أدرج تغييرات ولاحقة أطول."
  ], [
    "changes = []",
    "Keep positions in reading order.",
    "احفظ المواضع بترتيب القراءة."
  ], [
    "for offset, pair in enumerate(zip(a, b)):",
    "Number the pairs that actually exist.",
    "رقّم الأزواج الموجودة فعلاً."
  ], [
    "    if pair[0] != pair[1]:",
    "Compare corresponding bytes.",
    "قارن البايتين المتناظرين."
  ], [
    "        changes.append(offset)",
    "Keep every mismatch.",
    "سجّل كل اختلاف."
  ], [
    "print(changes)",
    "Report differences in the common prefix.",
    "اعرض الفروق ضمن الجزء المتقابل."
  ], [
    "print(len(a), len(b))",
    "Expose the unmatched suffix through the lengths.",
    "أظهر اللاحقة غير المقابلة من خلال الطولين."
  ])
};
