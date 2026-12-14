import { pair as p } from "./model.js";
const trace = (title, columns, ...states)=>({
    title,
    columns,
    rows: states.map((s)=>s[0]),
    notes: states.map((s)=>s[1])
  });
const operation = p("Operation", "العملية"), value = p("Value", "القيمة"), before = p("Before", "قبل"), after = p("After", "بعد"), offset = p("Offset", "الإزاحة"), bytes = p("Bytes (hex)", "البايتات (ست عشري)"), field = p("Field", "الحقل"), result = p("Result", "النتيجة"), source = p("Source", "المصدر"), extent = p("Extent", "الامتداد");
export const fieldTraces = {
  "learn-c-convert": trace(p("Follow one sum through conversion", "تتبّع مجموع خلال التحويل"), [
    operation,
    value
  ], [
    [
      "raw",
      "255"
    ],
    p("The original byte holds its maximum value.", "يحمل البايت الأصلي قيمته القصوى.")
  ], [
    [
      "wide",
      "256"
    ],
    p("The promoted integer sum fits.", "يتّسع العدد الصحيح المرقّى للمجموع.")
  ], [
    [
      "stored",
      "0"
    ],
    p("Conversion to the narrow unsigned destination wraps.", "يلتفّ التحويل إلى الوجهة الضيقة بلا إشارة.")
  ]),
  "learn-c-call-frame": trace(p("Trace two active call frames", "تتبّع إطاري استدعاء نشطين"), [
    operation,
    p("Live count", "العدد الحي"),
    p("Target", "الهدف")
  ], [
    [
      "caller",
      "7",
      "—"
    ],
    p("The caller owns the integer.", "يملك المستدعي العدد.")
  ], [
    [
      "bump",
      "8",
      "→ count"
    ],
    p("The callee updates the live caller-owned object.", "تحدّث الدالة كائن المستدعي الحي.")
  ], [
    [
      "return",
      "8",
      "—"
    ],
    p("The borrowed parameter expires.", "ينتهي عمر الوسيط المستعير.")
  ]),
  "learn-c-patch-controls": trace(p("Compare decisions at neighboring inputs", "مقارنة القرارات عند مدخلات متجاورة"), [
    value,
    p("Old", "القديم"),
    p("Corrected", "المصحّح")
  ], [
    [
      "3",
      "1",
      "1"
    ],
    p("Preserve the below-limit acceptance.", "احفظ قبول ما دون الحد.")
  ], [
    [
      "4",
      "0",
      "1"
    ],
    p("The equality case distinguishes the repair.", "تميّز حالة التساوي الإصلاح.")
  ], [
    [
      "5",
      "0",
      "0"
    ],
    p("Preserve the outside-limit rejection.", "احفظ رفض ما فوق الحد.")
  ]),
  "learn-c-local": trace(p("Follow the counter at three instants", "تتبّع العدّاد في ثلاث لحظات"), [
    operation,
    before,
    after
  ], [
    [
      "int count = 2",
      "—",
      "2"
    ],
    p("Initialization gives the local its first value.", "تعطي التهيئة المتغيّر المحلي قيمته الأولى.")
  ], [
    [
      "count + 1",
      "2",
      "2"
    ],
    p("Evaluating the right side yields three; the object still holds two.", "ينتج تقييم الطرف الأيمن ثلاثة ولا يزال الكائن يحمل اثنين.")
  ], [
    [
      "count = …",
      "2",
      "3"
    ],
    p("Assignment commits the computed value.", "يخزّن الإسناد القيمة المحسوبة.")
  ]),
  "learn-c-branch": trace(p("Apply one admission policy", "تطبيق سياسة قبول واحدة"), [
    p("Width", "العرض"),
    p("Width ≤ 4", "العرض ≤ 4"),
    result
  ], [
    [
      "3",
      "1",
      "1"
    ],
    p("Below the limit enters the first branch.", "دون الحد يدخل الفرع الأول.")
  ], [
    [
      "4",
      "1",
      "1"
    ],
    p("Equality still enters that branch.", "التساوي يدخل الفرع نفسه.")
  ], [
    [
      "5",
      "0",
      "0"
    ],
    p("The alternative handles the first excessive size.", "يعالج البديل أول حجم يتجاوز الحد.")
  ]),
  "learn-c-loop": trace(p("Trace a two-field record before each test", "تتبّع قيد ذي حقلين قبل كل اختبار"), [
    p("Visited", "المُزار"),
    p("Accumulated width", "العرض المتراكم"),
    p("i < 2", "i < 2")
  ], [
    [
      "0",
      "0",
      "1"
    ],
    p("The invariant holds before any work.", "يصح الشرط الثابت قبل أي عمل.")
  ], [
    [
      "1",
      "2",
      "1"
    ],
    p("One visit contributes two units.", "تسهم زيارة واحدة بوحدتين.")
  ], [
    [
      "2",
      "4",
      "0"
    ],
    p("The final failed test adds no width.", "لا يضيف الاختبار الأخير الخاطئ أي عرض.")
  ]),
  "learn-c-parameter": trace(p("Cross the call boundary", "عبور حد الاستدعاء"), [
    operation,
    p("Caller count", "عدد المستدعي"),
    p("Parameter n", "الوسيط n"),
    result
  ], [
    [
      "call",
      "4",
      "4",
      "—"
    ],
    p("The value is copied into n.", "تُنسخ القيمة إلى n.")
  ], [
    [
      "1 + 2*n",
      "4",
      "4",
      "9"
    ],
    p("The rule includes one header.", "تشمل القاعدة ترويسة واحدة.")
  ], [
    [
      "return",
      "4",
      "—",
      "9"
    ],
    p("The parameter expires while the returned value survives.", "ينتهي عمر الوسيط وتبقى القيمة المعادة.")
  ]),
  "learn-c-scope": trace(p("Inspect nested lifetimes", "فحص الأعمار المتداخلة"), [
    operation,
    p("saved", "saved"),
    p("sample", "sample")
  ], [
    [
      "enter block",
      "0",
      "7"
    ],
    p("Both local objects are now alive.", "الكائنان المحليان حيّان الآن.")
  ], [
    [
      "copy",
      "7",
      "7"
    ],
    p("The two objects have equal values.", "للكائنين قيمتان متساويتان.")
  ], [
    [
      "leave block",
      "7",
      "—"
    ],
    p("Only the outer object remains accessible.", "يبقى الكائن الخارجي وحده متاحاً.")
  ]),
  "learn-c-array": trace(p("Index a three-element array", "فهرسة مصفوفة بثلاثة عناصر"), [
    p("Index", "الفهرس"),
    value,
    p("Visited elements", "العناصر المُزارة")
  ], [
    [
      "0",
      "2",
      "1"
    ],
    p("The first element starts at index zero.", "يبدأ العنصر الأول عند فهرس صفر.")
  ], [
    [
      "1",
      "9",
      "2"
    ],
    p("The second value occupies its own slot.", "تشغل القيمة الثانية موضعها الخاص.")
  ], [
    [
      "2",
      "2",
      "3"
    ],
    p("The repeated two still contributes an element.", "تظل الاثنان المتكررة عنصراً مستقلاً.")
  ]),
  "learn-c-string": trace(p("Scan the bytes of A, zero, B, zero", "مسح بايتات A وصفر وB وصفر"), [
    offset,
    bytes,
    p("Consumed text units", "وحدات النص المستهلكة")
  ], [
    [
      "0",
      "41",
      "1"
    ],
    p("The letter A extends the prefix.", "يزيد الحرف A طول البادئة.")
  ], [
    [
      "1",
      "00",
      "1"
    ],
    p("The first zero stops this text scan.", "يوقف الصفر الأول مسح النص.")
  ], [
    [
      "2–3",
      "42 00",
      "1"
    ],
    p("Two more slots exist but were never visited by the scan.", "يوجد موضعان إضافيان لم يزرهما المسح.")
  ]),
  "learn-c-pointer": trace(p("Follow one pointer", "تتبّع مؤشّر واحد"), [
    operation,
    p("reading", "reading"),
    p("view", "view")
  ], [
    [
      "initialize",
      "3",
      "—"
    ],
    p("The integer exists before taking its address.", "يوجد العدد قبل أخذ عنوانه.")
  ], [
    [
      "&reading",
      "3",
      "→ reading"
    ],
    p("An address designates that object.", "يعيّن العنوان ذلك الكائن.")
  ], [
    [
      "*view = *view + 2",
      "5",
      "→ reading"
    ],
    p("A write through the pointer changes the target's value.", "تغيّر الكتابة عبر المؤشّر قيمة الهدف.")
  ]),
  "learn-c-struct": trace(p("Map the reference object by byte offset", "رسم الكائن المرجعي بإزاحة البايت"), [
    offset,
    field,
    extent
  ], [
    [
      "0",
      "tag",
      "1"
    ],
    p("The character field is first.", "حقل المحرف هو الأول.")
  ], [
    [
      "1–3",
      "padding",
      "3"
    ],
    p("The next integer is aligned at four in this build.", "يحاذى العدد التالي عند أربعة في هذا البناء.")
  ], [
    [
      "4–7",
      "count",
      "4"
    ],
    p("The object extent is eight bytes.", "امتداد الكائن ثمانية بايتات.")
  ]),
  "learn-c-union": trace(p("Track the chosen union member", "تتبّع عضو الاتحاد المختار"), [
    operation,
    offset,
    p("Last written member", "آخر عضو مكتوب")
  ], [
    [
      "declare",
      "0",
      "—"
    ],
    p("Storage exists before assigning a payload.", "يوجد التخزين قبل إسناد الحمولة.")
  ], [
    [
      "item.code = 'A'",
      "0",
      "code"
    ],
    p("The character is the selected interpretation.", "المحرف هو التفسير المختار.")
  ], [
    [
      "item.number = 6",
      "0",
      "number"
    ],
    p("The integer replaces the earlier interpretation.", "يحلّ العدد الصحيح محلّ التفسير السابق.")
  ]),
  "learn-c-link": trace(p("Resolve one external symbol", "حل رمز خارجي واحد"), [
    source,
    p("Defines", "يعرّف"),
    p("Needs", "يحتاج")
  ], [
    [
      "caller.o",
      "study",
      "units"
    ],
    p("A declaration lets the call compile.", "يتيح التصريح ترجمة الاستدعاء.")
  ], [
    [
      "provider.o",
      "units",
      "—"
    ],
    p("The provider contains the definition.", "يحتوي المزوّد التعريف.")
  ], [
    [
      "combined.o",
      "study, units",
      "—"
    ],
    p("The relocatable link satisfies the reference.", "يلبّي الربط القابل لإعادة التموضع المرجع.")
  ]),
  "learn-c-allocate": trace(p("Account for ownership on the success path", "حساب الملكية في مسار النجاح"), [
    operation,
    p("Owned allocations", "التخصيصات المملوكة"),
    p("Saved integer", "العدد المنسوخ")
  ], [
    [
      "malloc ≠ NULL",
      "1",
      "—"
    ],
    p("Assume one successful request for this trace.", "افترض طلباً ناجحاً واحداً في هذا التتبّع.")
  ], [
    [
      "write then copy",
      "1",
      "7"
    ],
    p("Save the initialized value before release.", "احفظ القيمة المهيّأة قبل التحرير.")
  ], [
    [
      "free",
      "0",
      "7"
    ],
    p("Only the independent local copy is read afterward.", "تُقرأ بعد ذلك النسخة المحلية المستقلة وحدها.")
  ]),
  "learn-c-bound": trace(p("Test the end of a four-byte span", "اختبار نهاية نطاق من أربعة بايتات"), [
    offset,
    p("Requested length", "الطول المطلوب"),
    result
  ], [
    [
      "3",
      "1",
      "1"
    ],
    p("One byte remains at this offset.", "يبقى بايت واحد عند الإزاحة.")
  ], [
    [
      "4",
      "0",
      "1"
    ],
    p("An empty span at the end is valid.", "النطاق الفارغ عند النهاية صالح.")
  ], [
    [
      "4",
      "1",
      "0"
    ],
    p("No byte remains for a nonempty span.", "لا يبقى بايت لنطاق غير فارغ.")
  ]),
  "learn-asm-alias": trace(p("Compare writes from the same all-ones RAX", "مقارنة الكتابات من RAX كل بتاته مضبوطة"), [
    operation,
    p("Resulting RAX (hex)", "RAX الناتج ست عشرياً")
  ], [
    [
      "mov al, 1",
      "ffffffffffffff01"
    ],
    p("Replace one byte.", "استبدل بايتاً واحداً.")
  ], [
    [
      "mov ax, 1",
      "ffffffffffff0001"
    ],
    p("Replace the two low bytes.", "استبدل البايتين الأدنى.")
  ], [
    [
      "mov eax, 1",
      "0000000000000001"
    ],
    p("The high half clears as part of the architectural write.", "يتصفّر النصف الأعلى كجزء من الكتابة المعمارية.")
  ]),
  "learn-asm-sum": trace(p("Compare three additions in AL", "مقارنة ثلاث عمليات جمع في AL"), [
    before,
    after,
    p("CF / OF / ZF", "CF / OF / ZF")
  ], [
    [
      "01",
      "02",
      "0 / 0 / 0"
    ],
    p("Neither interpretation overflows.", "لا يتجاوز أي التفسيرين مجاله.")
  ], [
    [
      "7f",
      "80",
      "0 / 1 / 0"
    ],
    p("The signed range is exceeded.", "يُتجاوز المجال ذو الإشارة.")
  ], [
    [
      "ff",
      "00",
      "1 / 0 / 1"
    ],
    p("Unsigned carry and zero are both set.", "تُضبط رايتا الحمل بلا إشارة والصفر.")
  ]),
  "learn-asm-mask": trace(p("Overlay the two bit patterns", "تراكب نمطي البتات"), [
    before,
    operation,
    after
  ], [
    [
      "10100101",
      "AND 00001111",
      "00000101"
    ],
    p("Retain the low half.", "احتفظ بالنصف الأدنى.")
  ], [
    [
      "10100101",
      "AND 11110000",
      "10100000"
    ],
    p("Retain the high half.", "احتفظ بالنصف الأعلى.")
  ], [
    [
      "10100101",
      "OR 00010000",
      "10110101"
    ],
    p("Set bit four without clearing any bit.", "اضبط البت الرابع دون تصفير أي بت.")
  ]),
  "learn-asm-jump": trace(p("Trace the equal-input path", "تتبّع مسار المدخل المساوي"), [
    offset,
    operation,
    p("AL / ZF", "AL / ZF")
  ], [
    [
      "0",
      "mov al, 4",
      "4 / ?"
    ],
    p("The initial flag value is unspecified.", "قيمة الراية الابتدائية غير محددة.")
  ], [
    [
      "2",
      "cmp al, 4",
      "4 / 1"
    ],
    p("The comparison establishes equality.", "تثبت المقارنة التساوي.")
  ], [
    [
      "4 → 8",
      "je done",
      "4 / 1"
    ],
    p("The jump bypasses the zero write at offset six.", "تتخطّى القفزة كتابة الصفر عند الإزاحة ستة.")
  ]),
  "learn-asm-compiler": trace(p("Follow argument two through the compiled leaf", "تتبّع الوسيط اثنين عبر الدالة المترجمة"), [
    operation,
    p("EDI", "EDI"),
    p("EAX", "EAX")
  ], [
    [
      "entry",
      "2",
      "?"
    ],
    p("The ABI supplies the integer argument.", "يوفّر اصطلاح الاستدعاء الوسيط الصحيح.")
  ], [
    [
      "lea eax,[rdi+0x3]",
      "2",
      "5"
    ],
    p("The low 32 bits of the sum reach the return register.", "تصل بتات المجموع الدنيا الـ32 إلى سجل الإرجاع.")
  ], [
    [
      "ret",
      "2",
      "5"
    ],
    p("The caller receives the result.", "يتلقّى المستدعي النتيجة.")
  ]),
  "learn-asm-repeat": trace(p("Follow three countdown visits", "تتبّع زيارات العد التنازلي الثلاث"), [
    before,
    after,
    p("jne taken", "أُخذت jne")
  ], [
    [
      "3",
      "2",
      "1"
    ],
    p("Nonzero result repeats.", "تكرّر النتيجة غير الصفرية الحلقة.")
  ], [
    [
      "2",
      "1",
      "1"
    ],
    p("One unit remains.", "تبقى وحدة واحدة.")
  ], [
    [
      "1",
      "0",
      "0"
    ],
    p("Zero terminates the loop.", "ينهي الصفر الحلقة.")
  ]),
  "learn-asm-address": trace(p("Build the address from its terms", "بناء العنوان من حدوده"), [
    field,
    value,
    p("Running address", "العنوان المتراكم")
  ], [
    [
      "base",
      "100",
      "100"
    ],
    p("Use the base as origin.", "استعمل الأساس أصلاً.")
  ], [
    [
      "index × scale",
      "3 × 2",
      "106"
    ],
    p("Advance by three element widths.", "تقدم ثلاثة عروض عناصر.")
  ], [
    [
      "displacement",
      "4",
      "110"
    ],
    p("The address is known; its contents are unknown.", "العنوان معلوم ومحتوياته مجهولة.")
  ]),
  "learn-asm-stack-pair": trace(p("Balance a single eight-byte slot", "موازنة موضع واحد من ثمانية بايتات"), [
    operation,
    p("RSP (hex)", "RSP ست عشرياً"),
    p("Owned top slots", "المواضع الفعالة")
  ], [
    [
      "start",
      "8000",
      "0"
    ],
    p("Choose a known starting top.", "اختر قمة بداية معلومة.")
  ], [
    [
      "push rax",
      "7ff8",
      "1"
    ],
    p("The saved value occupies eight bytes.", "تشغل القيمة المحفوظة ثمانية بايتات.")
  ], [
    [
      "pop rcx",
      "8000",
      "0"
    ],
    p("RCX receives the saved value.", "يتلقى RCX القيمة المحفوظة.")
  ]),
  "learn-asm-abi": trace(p("Trace the first integer argument", "تتبّع الوسيط الصحيح الأول"), [
    operation,
    p("EDI", "EDI"),
    p("EAX", "EAX")
  ], [
    [
      "entry",
      "5",
      "?"
    ],
    p("Only the input is specified.", "المدخل وحده محدّد.")
  ], [
    [
      "mov eax, edi",
      "5",
      "5"
    ],
    p("Copy the input to the result register.", "انسخ المدخل إلى سجل النتيجة.")
  ], [
    [
      "add eax, 3",
      "5",
      "8"
    ],
    p("The caller observes eight on normal return.", "يرى المستدعي ثمانية عند العودة الطبيعية.")
  ]),
  "learn-py-octets": trace(p("Interpret the same two stored bytes", "تفسير البايتين نفسيهما"), [
    operation,
    value
  ], [
    [
      "data.hex(' ')",
      "00 0f"
    ],
    p("Both positions survive in the hex view.", "يبقى الموضعان في العرض الست عشري.")
  ], [
    [
      "data[0]",
      "0"
    ],
    p("Indexing yields the first integer.", "تعطي الفهرسة العدد الأول.")
  ], [
    [
      "data[1]",
      "15"
    ],
    p("The second byte represents fifteen.", "يمثّل البايت الثاني خمسة عشر.")
  ]),
  "learn-py-hex-rows": trace(p("Partition the input at width two", "تقسيم المدخل بعرض اثنين"), [
    offset,
    bytes,
    p("Next offset", "الإزاحة التالية")
  ], [
    [
      "0",
      "00 10",
      "2"
    ],
    p("Two bytes fill the first row.", "يملأ بايتان الصف الأول.")
  ], [
    [
      "2",
      "ff",
      "3"
    ],
    p("The final row contains one real byte.", "يحوي الصف الأخير بايتاً فعلياً واحداً.")
  ], [
    [
      "3",
      "—",
      "—"
    ],
    p("The exclusive end starts no row.", "لا يبدأ صف عند النهاية غير المشمولة.")
  ]),
  "learn-py-binary-file": trace(p("Read bounded prefixes from fresh opens", "قراءة بادئات محدودة بفتح جديد كل مرة"), [
    p("Requested bytes", "البايتات المطلوبة"),
    p("Returned bytes", "البايتات المُعادة")
  ], [
    [
      "2",
      "2"
    ],
    p("Read just the marker.", "اقرأ العلامة وحدها.")
  ], [
    [
      "4",
      "4"
    ],
    p("Include the length field.", "ضمّن حقل الطول.")
  ], [
    [
      "9",
      "8"
    ],
    p("The fixture ends before the request is filled.", "تنتهي العينة قبل اكتمال الطلب.")
  ]),
  "learn-py-wire-length": trace(p("Map the original RD record", "تخطيط قيد RD الأصلي"), [
    offset,
    field,
    bytes
  ], [
    [
      "0–1",
      "marker",
      "52 44"
    ],
    p("Identify the format.", "حدّد الصيغة.")
  ], [
    [
      "2–3",
      "length",
      "04 00"
    ],
    p("Decode little-endian four.", "فك العدد أربعة بترتيب صغير النهاية.")
  ], [
    [
      "4–7",
      "payload",
      "09 00 ff 04"
    ],
    p("Four real bytes agree with the declaration.", "توافق أربعة بايتات حقيقية القيمة المعلنة.")
  ]),
  "learn-py-elf-ident": trace(p("Walk the identification prefix", "تتبّع بادئة التعريف"), [
    offset,
    field,
    bytes
  ], [
    [
      "0–3",
      "magic",
      "7f 45 4c 46"
    ],
    p("Recognize the file family.", "تعرّف إلى عائلة الملف.")
  ], [
    [
      "4",
      "class",
      "02"
    ],
    p("Select the ELF64 layout.", "اختر تخطيط ELF64.")
  ], [
    [
      "5–6",
      "encoding / version",
      "01 01"
    ],
    p("Inspect byte order and identification version.", "افحص ترتيب البايتات وإصدار التعريف.")
  ]),
  "learn-py-elf-fields": trace(p("Measure the original ELF header", "قياس ترويسة ELF الأصلية"), [
    offset,
    bytes,
    value
  ], [
    [
      "16–17",
      "01 00",
      "1"
    ],
    p("Relocatable object type.", "نوع كائن قابل لإعادة التموضع.")
  ], [
    [
      "18–19",
      "3e 00",
      "62"
    ],
    p("x86-64 machine identifier.", "معرّف آلة x86-64.")
  ], [
    [
      "52–53",
      "40 00",
      "64"
    ],
    p("Declared header size in bytes.", "حجم الترويسة المعلن بالبايتات.")
  ]),
  "learn-py-process-result": trace(p("Separate the three process observations", "فصل مشاهدات العملية الثلاث"), [
    field,
    value
  ], [
    [
      "status",
      "1"
    ],
    p("The child exited after the uncaught exception.", "خرجت العملية بعد الاستثناء غير المعالج.")
  ], [
    [
      "stdout",
      "0 bytes"
    ],
    p("Nothing was printed on the ordinary stream.", "لم يُطبع شيء على المجرى العادي.")
  ], [
    [
      "stderr",
      "Traceback …"
    ],
    p("The diagnostic explains the conversion failure.", "يفسّر التشخيص إخفاق التحويل.")
  ]),
  "learn-py-traceback": trace(p("Separate call-chain evidence from the category", "فصل دليل سلسلة الاستدعاء عن الفئة"), [
    field,
    value
  ], [
    [
      "frame 1",
      "<module>"
    ],
    p("The top-level source calls the helper.", "يستدعي المصدر الأعلى الدالة المساعدة.")
  ], [
    [
      "frame 2",
      "station_number"
    ],
    p("The helper requests integer conversion.", "تطلب الدالة تحويل القيمة إلى عدد.")
  ], [
    [
      "category",
      "ValueError"
    ],
    p("The final line classifies the exception.", "يصنّف السطر الأخير الاستثناء.")
  ]),
  "learn-py-file-identity": trace(p("Track measurement units", "تتبّع وحدات القياس"), [
    field,
    value
  ], [
    [
      "source bytes",
      "4"
    ],
    p("Two two-byte instructions form the input.", "تشكّل تعليمتان من بايتين المدخل.")
  ], [
    [
      "digest bytes",
      "32"
    ],
    p("SHA-256 returns a fixed-size digest.", "تعيد SHA-256 بصمة ذات حجم ثابت.")
  ], [
    [
      "hex digits",
      "64"
    ],
    p("Each digest byte occupies two display digits.", "يشغل كل بايت بصمة خانتين عند العرض.")
  ]),
  "learn-py-order": trace(p("Order two independent identities", "ترتيب هويتين مستقلتين"), [
    operation,
    value
  ], [
    [
      "input[0]",
      "sample.o"
    ],
    p("Acquisition order is one possible order.", "ترتيب الاكتساب ترتيب ممكن.")
  ], [
    [
      "input[1]",
      "code.bin"
    ],
    p("The second basename sorts earlier.", "يسبق الاسم الثاني الأول في الترتيب.")
  ], [
    [
      "sorted names",
      "code.bin · sample.o"
    ],
    p("A fixed key makes this presentation repeatable.", "يجعل المفتاح الثابت هذا العرض قابلاً للتكرار.")
  ]),
  "learn-py-adapter": trace(p("Trace acquisition into a pure query", "تتبّع الاكتساب حتى الاستعلام النقي"), [
    operation,
    value
  ], [
    [
      "Path",
      "code.bin"
    ],
    p("Select the source by name.", "اختر المصدر بالاسم.")
  ], [
    [
      "read_bytes()",
      "b0 b0 04 04"
    ],
    p("Pass immutable bytes to the parser.", "مرّر البايتات غير القابلة للتعديل إلى المحلّل.")
  ], [
    [
      "first(data)",
      "176"
    ],
    p("Report the first value as an integer.", "اعرض القيمة الأولى عدداً صحيحاً.")
  ]),
  "learn-py-report-object": trace(p("Check three fresh observation instances", "فحص ثلاث نسخ مشاهدة مستقلة"), [
    source,
    p("Expected length", "الطول المتوقع"),
    p("Measured length", "الطول المقاس")
  ], [
    [
      "[]",
      "0",
      "0"
    ],
    p("Empty input has zero elements.", "للمدخل الفارغ صفر عناصر.")
  ], [
    [
      "[0]",
      "1",
      "1"
    ],
    p("One zero is an observation.", "الصفر المفرد مشاهدة.")
  ], [
    [
      "[0, 1]",
      "2",
      "2"
    ],
    p("A changed input distinguishes a hardcoded result.", "يميّز المدخل المعدّل النتيجة المثبّتة.")
  ])
};
