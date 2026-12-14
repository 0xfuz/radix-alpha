export const label = {
  "c-bounds": [
    "Second index",
    "الفهرس الثاني"
  ],
  "c-review": [
    "Claimed size",
    "الحجم المعلَن"
  ],
  "c-values": [
    "Occupied",
    "المشغول"
  ],
  "c-width": [
    "Number",
    "العدد"
  ],
  "c-branch": [
    "Visitors",
    "الزوّار"
  ],
  "c-repeat": [
    "Last parcel",
    "الطرد الأخير"
  ],
  "c-calls": [
    "Trays",
    "الصواني"
  ],
  "c-array": [
    "Edit index",
    "فهرس التعديل"
  ],
  "c-text": [
    "NUL index",
    "فهرس النهاية"
  ],
  "c-pointer": [
    "Replacement",
    "القيمة البديلة"
  ],
  "c-layout": [
    "Count",
    "العدّاد"
  ],
  "c-frames": [
    "Price",
    "السعر"
  ],
  "c-heap": [
    "Stored value",
    "القيمة المخزّنة"
  ]
};
export const cNotes = {
  header: [
    "The first byte claims a length. The two following bytes exist independently of the claim.",
    "يعلن البايت الأول طولاً. وجود البايتين التاليين مستقلّ عن هذا الادّعاء."
  ],
  payload: [
    "Subtract only the known one-byte header. size_t occupies eight bytes in this model.",
    "اطرح حجم الترويسة المعروف وهو بايت واحد. يشغل size_t ثمانية بايتات في النموذج."
  ],
  exact: [
    "Both rules accept this exact length.",
    "تقبل القاعدتان هذا الطول المطابق."
  ],
  tail: [
    "The first rule overlooks trailing bytes. Equality rejects the extra data.",
    "تغفل القاعدة الأولى البايتات الزائدة. ترفض المساواة البيانات الإضافية."
  ],
  shortRecord: [
    "Both checks reject the incomplete payload. No missing bytes are read.",
    "يرفض الفحصان الحمولة الناقصة. لا نقرأ أي بايت غائب."
  ],
  control: [
    "The last valid index is two. We show the first argument first for comparison. C does not specify the order of these independent calls.",
    "آخر فهرس صالح اثنان. نعرض الوسيط الأول أولاً للمقارنة. لا تحدّد C ترتيب هذين الاستدعاءين المستقلّين."
  ],
  onePast: [
    "The original test accepts the excluded boundary. A strict less-than test rejects it. This program evaluates a predicate only and never accesses an array.",
    "يقبل الفحص الأصلي الحدّ المستثنى. يرفضه شرط الأصغر تماماً. يحسب البرنامج شرطاً فقط ولا يصل إلى مصفوفة."
  ],
  validIndex: [
    "Both rules accept a position strictly inside the three-element range.",
    "تقبل القاعدتان موضعاً داخل مجال العناصر الثلاثة."
  ],
  outside: [
    "Both rules reject this position. Testing only larger values would miss the equality error.",
    "ترفض القاعدتان هذا الموضع. اختبار القيم الأكبر وحدها يفوّت خطأ التساوي."
  ],
  decision: [
    "The calls have ended. Their local parameters are gone. Only the two results of the original rule are printed.",
    "انتهى الاستدعاءان وانتهى عمر المعاملات المحلية. يطبع البرنامج نتيجتَي القاعدة الأصلية فقط."
  ],
  init: [
    "Give the object its first value. Follow the same address into the next step.",
    "هيّئ الكائن بقيمته الأولى وتتبّع العنوان نفسه في الخطوة التالية."
  ],
  subtract: [
    "Read the previous value, subtract one and replace the contents at the original address.",
    "اقرأ القيمة السابقة واطرح واحداً واكتب النتيجة في العنوان الأصلي."
  ],
  show: [
    "The output call reads the current value. Its storage remains unchanged.",
    "يقرأ استدعاء الإخراج القيمة الحالية دون تغيير التخزين."
  ],
  order: [
    "The first byte holds the remainder after division by 256. Move from 255 to 256 and watch the carry.",
    "يحتفظ البايت الأوّل بباقي القسمة على 256. انتقل من 255 إلى 256 وراقب انتقال الواحد إلى الخانة التالية."
  ],
  size: [
    "All four bytes belong to one int here, including the high zero bytes.",
    "تتبع البايتات الأربعة هنا لعدد int واحد بما فيها البايتات العليا الصفرية."
  ],
  positive: [
    "A positive count makes the division reachable.",
    "يتيح العدد الموجب الوصول إلى القسمة."
  ],
  zero: [
    "The condition fails. No division will be evaluated.",
    "يفشل الشرط ولن تُقيّم القسمة."
  ],
  share: [
    "Integer division gives the complete portions per visitor.",
    "تعطي القسمة الصحيحة عدد الحصص الكاملة لكل زائر."
  ],
  wait: [
    "Only the alternative message is written.",
    "تُطبع الرسالة البديلة وحدها."
  ],
  test: [
    "The next parcel is within the limit. Enter the body.",
    "الطرد التالي ضمن الحدّ. ادخل جسم الحلقة."
  ],
  sum: [
    "The total now includes this parcel. The counter advances at the next header visit.",
    "يشمل المجموع هذا الطرد الآن. يتقدّم العدّاد عند العودة إلى رأس الحلقة."
  ],
  exit: [
    "The test fails. The counter’s lifetime ends as we leave the loop.",
    "يفشل الاختبار وينتهي عمر العدّاد عند الخروج من الحلقة."
  ],
  expired: [
    "Only the accumulated total is still needed and visible here.",
    "لا نحتاج هنا إلا إلى المجموع الذي ما زال ظاهراً."
  ],
  caller: [
    "The caller initializes its own object before passing a value.",
    "يهيّئ المستدعي كائنه قبل تمرير القيمة."
  ],
  copy: [
    "Suspend main and copy the argument to a separate parameter. The new frame has its own lifetime.",
    "علّق main وانسخ الوسيط إلى مُعامل مستقلّ. للإطار الجديد عمره الخاص."
  ],
  local: [
    "The active function owns this temporary total. The caller’s price is still intact.",
    "تملك الدالة النشطة هذا المجموع المؤقّت. يبقى سعر المستدعي كما كان."
  ],
  return: [
    "Evaluate the result while the local objects still exist. The arrow carries a number back.",
    "احسب النتيجة أثناء حياة الكائنات المحلّية. ينقل السهم عدداً إلى المستدعي."
  ],
  resume: [
    "The called frame is gone. The returned value now belongs to a new object in main.",
    "انتهى الإطار المستدعى وأصبحت القيمة المعادة في كائن جديد داخل main."
  ],
  letters: [
    "Three ASCII letters are followed by a zero byte. The displayed values are hexadecimal.",
    "تتبع أحرف ASCII الثلاثة نهاية صفرية. القيم المعروضة ست عشرية."
  ],
  elements: [
    "One element occupies one byte. Count from index zero and compare the addresses.",
    "يشغل كل عنصر بايتاً واحداً. عُدّ من الفهرس صفر وقارن العناوين."
  ],
  nul: [
    "Store zero at the selected index. A later letter may still exist beyond it.",
    "خزّن صفراً عند الفهرس المختار. قد يبقى حرف بعده."
  ],
  edit: [
    "Replace just the selected element with decimal 25, or hexadecimal 19.",
    "استبدل العنصر المختار وحده بالعدد العشري 25 أي 19 ست عشرياً."
  ],
  stop: [
    "puts stops at the first zero and adds a newline. Index zero gives a blank line.",
    "تتوقّف puts عند أوّل صفر وتضيف نهاية سطر. الفهرس صفر يعطي سطراً فارغاً."
  ],
  point: [
    "The eight bytes of p encode the address of count, low byte first. Its own address is different.",
    "ترمّز بايتات p الثمانية عنوان count بدءاً بالبايت الأقل وزناً. للمؤشّر نفسه عنوان مختلف."
  ],
  store: [
    "Follow p once and write to the four-byte integer. Compare the pointer bytes before and after.",
    "اتبع p مرّة واكتب في العدد ذي الأربعة بايتات. قارن بايتات المؤشّر قبل الكتابة وبعدها."
  ],
  alias: [
    "Both expressions designate the very same object. The output repeats its value.",
    "يحدّد التعبيران الكائن نفسه لذلك تتكرّر قيمته في الناتج."
  ],
  layout: [
    "The striped slots are padding. They have no specified field value. The count begins at the next four-byte boundary.",
    "الخانات المخطّطة حشو بلا قيمة حقل محدّدة. يبدأ العدّاد عند الحدّ التالي من مضاعفات أربعة بايتات."
  ],
  measure: [
    "The size includes three padding bytes. The offset stays fixed when the value changes.",
    "يشمل الحجم ثلاثة بايتات حشو وتظلّ الإزاحة ثابتة عند تغيير القيمة."
  ],
  fail: [
    "Assume the allocator returns NULL. No allocated object exists.",
    "نفترض أن الحجز أعاد NULL. لا يوجد كائن محجوز."
  ],
  reject: [
    "Report the failure and return early. The later write and release are skipped.",
    "أبلغ عن الفشل وعُد مبكّراً. تُتخطّى الكتابة والتحرير."
  ],
  request: [
    "Space exists, but its initial contents are indeterminate. The question marks are not stored characters.",
    "توجد مساحة لكن محتواها الأوّلي غير محدّد. علامات الاستفهام ليست محارف مخزّنة."
  ],
  available: [
    "The null check succeeds in establishing that storage was obtained. Do not read it yet.",
    "يؤكّد فحص المؤشّر نجاح الحجز. لا تقرأ المحتوى بعد."
  ],
  initialize: [
    "The first store supplies a definite integer value.",
    "تضع الكتابة الأولى قيمة صحيحة محدّدة."
  ],
  release: [
    "The allocation’s lifetime ends. Its old bytes are deliberately no longer shown or read.",
    "ينتهي عمر الحجز. نتعمّد عدم عرض البايتات القديمة أو قراءتها بعد التحرير."
  ],
  clear: [
    "Store a null pointer in p. No other pointer would be changed by this assignment.",
    "خزّن مؤشّراً فارغاً في p. لا يغيّر هذا الإسناد أيّ مؤشّر آخر."
  ]
};
