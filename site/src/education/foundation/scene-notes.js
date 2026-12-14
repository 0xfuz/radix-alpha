export const inputs = {
  types: [
    "003",
    "000"
  ],
  conversion: [
    "007",
    "042"
  ],
  division: [
    "17",
    "20"
  ],
  logic: [
    "0",
    "3"
  ],
  iteration: [
    "4, 0, 0",
    "4, 2, 1"
  ],
  sets: [
    "E, E, W",
    "E, W, E"
  ],
  nested: [
    "log, log",
    "log, log[:]"
  ],
  stream: [
    "OK",
    "TRAIN"
  ],
  objects: [
    "a.add()",
    "b.add()"
  ],
  masks: [
    "5",
    "1"
  ],
  buffer: [
    "7",
    "8"
  ],
  headers: [
    "1",
    "0"
  ],
  controls: [
    "8",
    "7"
  ],
  debugging: [
    "n < 3",
    "n <= 3"
  ],
  encoding: [
    "Aم",
    "AM"
  ],
  "compare-captures": [
    "2, 7, 4",
    "2, 4, 7"
  ],
  "first-line": [
    "EAST, WEST",
    "WEST, EAST"
  ],
  scope: [
    "7",
    "4"
  ],
  exceptions: [
    '"0", "-"',
    '"-", "0"'
  ],
  dictionaries: [
    "E, W, E",
    "E, W, W"
  ],
  strings: [
    "EAST-07",
    "N-125"
  ],
  loops: [
    "[2, 3, 1]",
    "[]"
  ],
  while: [
    "2",
    "0"
  ],
  lists: [
    "view = readings",
    "view = readings[:]"
  ],
  decisions: [
    "3",
    "2"
  ],
  functions: [
    "2, 3",
    "7, 3"
  ],
  bytes: [
    "02 01",
    "01 02"
  ],
  records: [
    "03 08 09",
    "02 08 09"
  ]
};
export const notes = {
  digits: [
    "The quotes keep all three digits as text. Try zero and count the characters.",
    "تحفظ علامتا الاقتباس الأرقام الثلاثة كنص. جرّب الصفر وعدّ المحارف."
  ],
  number: [
    "int reads the digits as a decimal integer. Leading zeroes do not change its value. The text still exists.",
    "تقرأ int الأرقام كعدد صحيح عشري. لا تغيّر الأصفار في بدايته قيمته، ويبقى النص الأصلي كما هو."
  ],
  keepDigits: [
    "Compare the original identifier with the number. A printed number cannot tell you how many leading zeroes the label had.",
    "قارن المعرّف الأصلي بالعدد. لا يخبرك العدد المطبوع بعدد الأصفار التي سبقت المعرّف."
  ],
  combine: [
    "str supplies text for the join with +. The integer bound to count stays an integer.",
    "تنتج str نصاً يمكن وصله بعلامة +. يبقى العدد المرتبط بالاسم count عدداً صحيحاً."
  ],
  whole: [
    "Each full sheet holds five labels. The quotient counts only complete sheets.",
    "تتّسع الورقة لخمسة ملصقات. يحسب خارج القسمة الصحيح عدد الأوراق الممتلئة فقط."
  ],
  leftover: [
    "The remainder counts labels left after those sheets. It must be between zero and four.",
    "يمثّل الباقي الملصقات المتبقية بعد ملء الأوراق. تتراوح قيمته بين صفر وأربعة."
  ],
  rebuild: [
    "Multiply full sheets by five and add the loose labels. Check that the original count comes back even at zero.",
    "اضرب عدد الأوراق الممتلئة في خمسة وأضف الملصقات المتبقية. تأكّد من استعادة العدد الأصلي حتى عند الصفر."
  ],
  guard: [
    "The left test failed. Python skips the entire division on the right of and. Switch to one box at this step.",
    "لم يتحقّق الشرط الأيسر، فتتخطّى بايثون عملية القسمة كاملةً على يمين and. جرّب صندوقاً واحداً عند هذه الخطوة."
  ],
  secondTest: [
    "The divisor is nonzero. The left side alone cannot decide the answer, so evaluate the right side next.",
    "المقسوم عليه غير صفري. لا تكفي نتيجة الطرف الأيسر لحسم الإجابة، لذا نقيّم الطرف الأيمن الآن."
  ],
  sentinel: [
    "None marks an unanswered search. Zero would be ambiguous because it is a valid position.",
    "تعني None أن البحث لم يحدّد موقعاً بعد. لا يصلح الصفر لهذه المهمة لأنه موقع صحيح."
  ],
  pairIndex: [
    "enumerate supplies a position and the item at that position together.",
    "تقدّم enumerate الموقع والعنصر الموجود فيه معاً."
  ],
  miss: [
    "The value differs from zero. Skip the indented block and ask for the next pair.",
    "تختلف القيمة عن الصفر. تجاوز الأسطر المزاحة واطلب الزوج التالي."
  ],
  hit: [
    "Zero is the value we want. Now save its position.",
    "الصفر هو القيمة المطلوبة. سنحفظ موقعه الآن."
  ],
  holdIndex: [
    "Save the position, not the matching value. This lets us locate the first match later.",
    "احفظ الموقع كي نتمكّن من الرجوع إلى أوّل تطابق. حفظ القيمة وحدها لا يحدّد موقعها."
  ],
  stopLoop: [
    "break leaves the loop immediately. The second zero never gets a turn.",
    "تُنهي break الحلقة فوراً، فلا نصل إلى الصفر الثاني."
  ],
  emptySet: [
    "Start with no members. The diagram sorts names for readability only. A set promises no display order.",
    "ابدأ بمجموعة خالية. نرتّب الأسماء في الرسم لتسهيل القراءة فقط، فالمجموعة لا تضمن ترتيب العرض."
  ],
  nextName: [
    "Read one name. Membership depends on earlier iterations only until add runs.",
    "اقرأ اسماً واحداً. تتحدّد العضوية بما حدث في الدورات الماضية إلى أن ننفّذ add."
  ],
  member: [
    "Check membership before inserting. True means this name appeared earlier.",
    "افحص العضوية قبل الإضافة. تعني True أن الاسم ظهر من قبل."
  ],
  repeatMember: [
    "Adding a member again leaves the set unchanged.",
    "إضافة عنصر موجود مرّة أخرى تُبقي المجموعة كما هي."
  ],
  newMember: [
    "The set gains one member. The next check can now find it.",
    "انضمّ عنصر إلى المجموعة، وسيمكن العثور عليه في الفحص التالي."
  ],
  rowName: [
    "A labels a list object in this drawing. It is neither a Python variable nor a machine address.",
    "يشير الرمز A إلى كائن قائمة في هذا الرسم فقط. لا يمثّل متغيّراً في بايثون ولا عنواناً في الذاكرة."
  ],
  rowCopy: [
    "The slice makes another empty list B. The contents match now, but the arrows end at different objects.",
    "تنشئ الشريحة قائمة فارغة أخرى B. تتطابق المحتويات الآن لكن السهمين يصلان إلى كائنين مختلفين."
  ],
  rowShared: [
    "Both slots refer to A. Inserting the same name twice did not create a second list.",
    "تشير الخانتان إلى A. تكرار الاسم مرّتين لم ينشئ قائمة ثانية."
  ],
  oneRow: [
    "Only A receives the new item. Follow the arrow from the second slot to B to see why it stays empty.",
    "يُضاف العنصر إلى A وحدها. اتبع السهم من الخانة الثانية إلى B لتفهم سبب بقائها خالية."
  ],
  bothRows: [
    "One append changes A once. Both slots now show that same edit.",
    "تغيّر عملية إضافة واحدة القائمة A مرّة واحدة. يظهر التغيير نفسه من خلال الخانتين."
  ],
  identity: [
    "is tests whether the arrows meet at the same list. Compare both arrangements.",
    "تفحص is ما إذا كان السهمان يصلان إلى القائمة نفسها. قارن الترتيبين."
  ],
  io: [
    "Import the module that supplies the in-memory text stream.",
    "استورد الوحدة التي توفّر مجرى النص في الذاكرة."
  ],
  streamOpen: [
    "Open an empty stream. The vertical mark shows the next read or write position. It is not part of the text.",
    "افتح مجرى خالياً. تبيّن العلامة العمودية موضع القراءة أو الكتابة التالية وهي خارج النص نفسه."
  ],
  writeText: [
    "write returns the character count. The position advances past the last character.",
    "تُعيد write عدد المحارف ويتقدّم الموضع إلى ما بعد آخر محرف."
  ],
  atEnd: [
    "No characters remain ahead of the cursor. The read returns empty text even though the stream holds data.",
    "لا توجد محارف بعد المؤشّر. تعيد القراءة نصاً فارغاً مع أن المجرى يحتوي على بيانات."
  ],
  rewind: [
    "seek moves the cursor to the beginning without erasing anything.",
    "تنقل seek المؤشّر إلى البداية وتُبقي النص كاملاً."
  ],
  consume: [
    "Read from the new position to the end. This time every character is available.",
    "اقرأ من الموضع الجديد إلى النهاية. هذه المرّة تتاح جميع المحارف."
  ],
  closed: [
    "Leaving with closes this stream. The highlight returns to the line that arranged cleanup.",
    "يُغلق المجرى عند مغادرة كتلة with. نعود في الرسم إلى السطر المسؤول عن الإغلاق."
  ],
  classStart: [
    "Begin defining Desk. No individual desk exists yet.",
    "ابدأ تعريف الصنف Desk. لم ننشئ أيّ مكتب بعد."
  ],
  install: [
    "Define this method on the class. Its indented instructions wait for a call.",
    "عرّف هذه الدالة التابعة للصنف. تنتظر تعليماتها المزاحة أن نستدعيها."
  ],
  construct: [
    "A new desk is created. Its initializer receives that particular desk as self.",
    "أُنشئ مكتب جديد. تستقبل دالة التهيئة هذا المكتب تحديداً عبر self."
  ],
  field: [
    "Initialize the new desk’s own count. Any earlier desk keeps its value.",
    "هيّئ العدّاد الخاص بالمكتب الجديد. يحتفظ أيّ مكتب سابق بقيمته."
  ],
  instance: [
    "After initialization the name on the left refers to this desk.",
    "بعد التهيئة يشير الاسم على اليسار إلى هذا المكتب."
  ],
  receiver: [
    "The name before the dot chooses which desk becomes self for this call.",
    "يحدّد الاسم قبل النقطة أيّ مكتب سيُمرّر عبر self في هذا الاستدعاء."
  ],
  mutateField: [
    "Read that desk’s count, add one and store the result on the same desk. Compare the untouched count.",
    "اقرأ عدّاد ذلك المكتب وأضف واحداً ثم احفظ النتيجة في المكتب نفسه. قارنها بالعدّاد الآخر الذي بقي كما هو."
  ],
  bitWord: [
    "The rightmost switch contributes one. Each place to the left doubles the weight. Change any bit to recalculate status.",
    "يساهم المفتاح الأيمن بواحد. يتضاعف الوزن مع كل خانة نحو اليسار. بدّل أي بت لإعادة حساب قيمة status."
  ],
  shift: [
    "Shift the one left by two places. Only the position with weight four survives the mask.",
    "حرّك الواحد خانتين إلى اليسار. يختار القناع الخانة ذات الوزن أربعة وحدها."
  ],
  isolate: [
    "The result is four or zero. Toggle bit 2 and another bit separately. Only bit 2 can change this Boolean.",
    "الناتج أربعة أو صفر. بدّل البت رقم 2 ثم بتاً آخر على حدة. البت رقم 2 وحده يغيّر النتيجة المنطقية هنا."
  ],
  immutable: [
    "Read the bytes in hexadecimal pairs. raw keeps the original sequence.",
    "اقرأ كل بايت كزوج من الخانات الست عشرية. تحتفظ raw بالتسلسل الأصلي."
  ],
  newBuffer: [
    "bytearray makes an editable copy with its own contents.",
    "تنشئ bytearray نسخة قابلة للتعديل لها محتواها المستقل."
  ],
  editByte: [
    "Replace the middle byte in work. Set it to eight to restore the original contents.",
    "استبدل البايت الأوسط في work. اختر ثمانية لاستعادة المحتوى الأصلي."
  ],
  hexPair: [
    "Each byte contributes exactly two hexadecimal digits, including a leading zero when needed.",
    "يساهم كل بايت برقمين ست عشريين بالضبط، مع صفر بادئ عند الحاجة."
  ],
  struct: [
    "Import the module for reading fixed binary layouts.",
    "استورد وحدة قراءة البنى الثنائية ذات التخطيط المحدّد."
  ],
  format: [
    "With <, B occupies one byte and H occupies two, without padding between fields.",
    "مع الرمز < يشغل B بايتاً واحداً وH بايتين دون حشو بين الحقلين."
  ],
  wire: [
    "Group the bytes by field before interpreting the numbers.",
    "قسّم البايتات بحسب الحقول قبل تفسير الأعداد."
  ],
  weight: [
    "In this little-endian field the last byte counts groups of 256. Change it by one and compare the second value.",
    "في هذا الحقل ذي الترتيب الصغير أولاً يحسب البايت الأخير مجموعات من 256. زِده واحداً وقارن القيمة الثانية."
  ],
  baseline: [
    "Keep this reference sample unchanged.",
    "احتفظ بالعيّنة المرجعية دون تغيير."
  ],
  sample: [
    "Change the second byte only. The sample still occupies two bytes.",
    "غيّر البايت الثاني وحده. تظل العيّنة بطول بايتين."
  ],
  lengthOnly: [
    "Both lengths are two for every setting. This test misses edits that preserve size.",
    "الطولان يساويان اثنين مهما اخترت. يفوت هذا الاختبار التعديلات التي تحافظ على الحجم."
  ],
  sameBytes: [
    "Equality checks the complete sequence. Try seven as an unchanged control and eight as an edited control.",
    "تفحص المساواة التسلسل كاملاً. جرّب سبعة كحالة ضابطة بلا تعديل وثمانية كحالة معدّلة."
  ],
  excess: [
    "More bytes follow the header than it claims. Decide whether the format permits trailing data before accepting the record.",
    "يتجاوز عدد البايتات بعد الترويسة الطول المعلَن. راجع قواعد التنسيق قبل قبول بيانات زائدة في نهاية السجل."
  ],
  testInput: [
    "Each pair gives an input and the expected answer from the shelf rule.",
    "يحدّد كل زوج المدخل والإجابة المتوقّعة وفق قاعدة السعة."
  ],
  testOracle: [
    "Keep the expected answer separate from the decision we are testing.",
    "احتفظ بالتوقّع منفصلاً عن القرار الذي نختبره."
  ],
  testCall: [
    "Pause the comparison. Pass the count into the function as a local parameter.",
    "علّق المقارنة ومرّر العدد إلى الدالة عبر مُعامل محلّي."
  ],
  testObserved: [
    "Compute whether another item fits. We still need to compare this answer with our prediction.",
    "احسب إن كان هناك مكان لقطعة إضافية. ما زلنا بحاجة إلى مقارنة الجواب بتوقّعنا."
  ],
  testPassed: [
    "The result agrees with the requirement. Even a False decision can pass its test.",
    "توافق النتيجة المطلوب. حتى القرار الذي يُعيد False يمكن أن يجتاز اختباره."
  ],
  testFailed: [
    "The full tray was accepted. Switch the comparison and check the neighboring case as well.",
    "قُبلت الصينية الممتلئة. بدّل المقارنة وافحص الحالة المجاورة أيضاً."
  ],
  points: [
    "Both labels contain two Unicode code points. Watch the second one as you switch inputs.",
    "تتكوّن كل تسمية من نقطتَي ترميز في يونيكود. راقب الثانية عند تبديل المدخل."
  ],
  utf: [
    "Follow each character to its UTF-8 bytes. Two hexadecimal digits describe one byte.",
    "تتبّع كل محرف حتى بايتاته بترميز UTF-8. تصف خانتان ست عشريتان بايتاً واحداً."
  ],
  units: [
    "Compare the character count, byte count and joined hex digits. These count different units.",
    "قارن عدد نقاط الترميز وعدد البايتات والخانات الست عشرية المتجاورة. لكلّ منها وحدة عدّ مختلفة."
  ],
  layout: [
    "Align the two samples at the length byte. We illustrate the equality rule position by position, without assuming how CPython implements it.",
    "حاذِ العيّنتين عند بايت الطول. نشرح قاعدة المساواة موضعاً بموضع من دون افتراض آلية تنفيذها داخل CPython."
  ],
  allEqual: [
    "The lengths match and all corresponding bytes match. The two sequences are equal.",
    "يتطابق الطولان وكل بايتين متناظرين. إذن التسلسلان متساويان."
  ],
  oneEqual: [
    "This pair matches. It is too early to conclude that the entire sequences match.",
    "يتطابق هذان البايتان. من المبكر استنتاج تطابق التسلسلين كاملين."
  ],
  firstMismatch: [
    "One mismatch suffices to rule out equality. Even equal sums would miss this change in order.",
    "يكفي اختلاف واحد لنفي المساواة. الاعتماد على المجموعين المتساويين يفوّت هذا التغيير في الترتيب."
  ],
  first: [
    "The first call displays one label. The quotes tell Python where the text begins and ends. They are absent from the output.",
    "يعرض الاستدعاء الأوّل تسمية واحدة. تحدّد علامتا الاقتباس بداية النص ونهايته ولا تظهران في المخرجات."
  ],
  second: [
    "The second call adds a new line. Switch the input order to see why the first line is still there.",
    "يضيف الاستدعاء الثاني سطراً جديداً. بدّل الترتيب ولاحظ أن السطر الأوّل يبقى ظاهراً."
  ],
  outer: [
    "Bind the name n outside the function.",
    "اربط الاسم n بقيمته خارج الدالة."
  ],
  inner: [
    "The call supplies 2. Only the local n receives it. The outer binding is still shown on the left.",
    "يمرّر الاستدعاء 2. يتلقّاها n المحلّي وحده. ما زال الارتباط الخارجي ظاهراً على اليسار."
  ],
  outside: [
    "The call has finished. The second argument to print now reads the outer n.",
    "انتهى الاستدعاء. تقرأ وسيطة الطباعة الثانية الآن قيمة n الخارجية."
  ],
  takeText: [
    "Read the next string and try to convert it.",
    "اقرأ النص التالي وحاول تحويله."
  ],
  fail: [
    "A dash alone cannot become an integer. The assignment never completes. Any previous count remains unchanged.",
    "لا يمكن تحويل شرطة وحدها إلى عدد صحيح. لم يكتمل الإسناد. إن وُجد عدد سابق فيبقى كما هو."
  ],
  handle: [
    "ValueError matches this handler. Follow the indented recovery step.",
    "يطابق ValueError هذا المعالج. اتبع خطوة التعافي المزاحة."
  ],
  report: [
    "Report missing data without consulting count.",
    "أعلن غياب البيانات دون قراءة count."
  ],
  convert: [
    "The digit becomes the integer zero. The assignment succeeds.",
    "يتحوّل المحرف إلى العدد صفر وينجح الإسناد."
  ],
  success: [
    "Only a successful conversion reaches this print in the else block.",
    "لا نصل إلى الطباعة داخل else إلا عند نجاح التحويل."
  ],
  empty: [
    "The dictionary starts without any keys.",
    "يبدأ القاموس بلا مفاتيح."
  ],
  key: [
    "Read a name before looking up its current count.",
    "اقرأ الاسم قبل البحث عن عدده الحالي."
  ],
  increment: [
    "This key exists. Add one to the stored number.",
    "هذا المفتاح موجود. زِد القيمة المحفوظة واحداً."
  ],
  create: [
    "A new key has no count yet. Start at zero and store one.",
    "لا يوجد عدد للمفتاح الجديد. ابدأ بصفر ثم خزّن واحداً."
  ],
  lookup: [
    "Read only the entry whose key is E.",
    "اقرأ المدخل الذي مفتاحه E فقط."
  ],
  index: [
    "Read positions from zero, left to right.",
    "اقرأ المواضع من اليسار إلى اليمين بدءاً من صفر."
  ],
  exclude: [
    "The highlighted separator is the first character outside the place name.",
    "الفاصل المميّز أوّل محرف خارج اسم المكان."
  ],
  skip: [
    "Start the second slice just after the separator. Both parts are text.",
    "ابدأ الشريحة الثانية بعد الفاصل مباشرة. كلا الجزأين نصّ."
  ],
  init: [
    "Set the starting value once, before any other step.",
    "عيّن قيمة البداية مرّة واحدة قبل أي خطوة أخرى."
  ],
  take: [
    "The selected item becomes size. The running total has not changed yet.",
    "يرتبط الاسم size بالعنصر المميّز. لم يتغيّر المجموع بعد."
  ],
  add: [
    "Add size once. The total now covers every item visited so far.",
    "أضف size مرّة واحدة. يشمل المجموع الآن كل عنصر زرته حتى هذه اللحظة."
  ],
  end: [
    "No next item exists. Continue after the loop, even when the list began empty.",
    "نفدت العناصر. تابع بعد الحلقة حتى لو كانت القائمة فارغة منذ البداية."
  ],
  show: [
    "Read the current value and append one line to the model output.",
    "اقرأ القيمة الحالية وأضف سطراً إلى مخرجات النموذج."
  ],
  subtract: [
    "Subtract one, then return to the test before printing again.",
    "اطرح واحداً ثم عُد إلى الاختبار قبل الطباعة التالية."
  ],
  yes: [
    "The test is true. Enter the indented instructions.",
    "تحقّق الشرط. ادخل مجموعة التعليمات المزاحة."
  ],
  no: [
    "The test is false. Skip the body and continue at the left margin.",
    "لم يتحقّق الشرط. تخطّ الجسم وتابع من بداية السطر."
  ],
  else: [
    "The comparison is false. Follow the else path.",
    "لم يتحقّق شرط المقارنة. اتبع مسار else."
  ],
  branch: [
    "Only the selected branch contributes a message.",
    "يضيف الفرع المختار وحده رسالة."
  ],
  copy: [
    "The slice created a second list. Each name can now refer to a different sequence.",
    "أنشأت الشريحة قائمة ثانية. يمكن أن تختلف الآن عناصر القائمتين."
  ],
  share: [
    "Both names refer to one list. Two views here show the same object.",
    "يشير الاسمان إلى قائمة واحدة. ترى هنا عرضين للكائن نفسه."
  ],
  replace: [
    "Replace item 1 through readings. Compare what view now sees.",
    "استبدل العنصر ذي الفهرس 1 عبر readings. قارن بما تراه عبر view."
  ],
  append: [
    "Append through view. Did the length seen through readings change?",
    "أضف عبر view. هل تغيّر الطول الذي تراه عبر readings؟"
  ],
  define: [
    "Remember the function. Its body waits for a call.",
    "احفظ تعريف الدالة. ينتظر الجسم الاستدعاء."
  ],
  call: [
    "Pause the caller. Bind this pair to local names a and b.",
    "علّق عمل المستدعي واربط هذا الزوج بالاسمين المحلّيين a وb."
  ],
  give: [
    "Calculate the sum and return it to the waiting expression. The local names leave scope.",
    "احسب المجموع وأعده إلى التعبير المنتظر. ينتهي نطاق الاسمين المحلّيين."
  ],
  save: [
    "The first call is complete. Bind its result to first.",
    "اكتمل الاستدعاء الأوّل. اربط نتيجته بالاسم first."
  ],
  little: [
    "The second byte carries the weight of 256.",
    "وزن البايت الثاني هو 256."
  ],
  big: [
    "The bytes stayed in place. The first now carries the greater weight.",
    "بقي البايتان في موضعيهما. الوزن الأكبر الآن للأوّل."
  ],
  claim: [
    "The first byte states how many readings to expect.",
    "يحدّد البايت الأوّل عدد القراءات المتوقّعة."
  ],
  short: [
    "The available length is smaller than the claim. The record is incomplete.",
    "الطول المتاح أصغر من المعلَن. السجل ناقص."
  ],
  exact: [
    "The lengths agree. This checks size alone.",
    "الطولان متطابقان. يختبر هذا الحجم وحده."
  ]
};
export const quantities = {
  types: [
    "Label number",
    "رقم الملصق"
  ],
  conversion: [
    "Numeric code",
    "الرمز الرقمي"
  ],
  division: [
    "Labels",
    "عدد الملصقات"
  ],
  decisions: [
    "Count",
    "العدد"
  ],
  logic: [
    "Boxes",
    "عدد الصناديق"
  ],
  while: [
    "Start",
    "قيمة البداية"
  ],
  functions: [
    "First argument",
    "المُعطى الأوّل"
  ],
  scope: [
    "Outer n",
    "قيمة n الخارجية"
  ],
  masks: [
    "Status byte",
    "بايت الحالة"
  ],
  bytes: [
    "First byte",
    "البايت الأوّل"
  ],
  records: [
    "Declared size",
    "الطول المعلَن"
  ],
  buffer: [
    "Replacement byte",
    "البايت البديل"
  ],
  headers: [
    "High byte",
    "البايت الأعلى وزناً"
  ],
  controls: [
    "Sample byte",
    "بايت العيّنة"
  ]
};
