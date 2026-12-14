import { pair as p } from "./chapter.js";
import { cBook } from "./c-course.js";
function broken(id, from, to, title, exception, explanation, investigate, repair, errorAt = from) {
  const example = cBook.get(id).examples[0], corrected = example.source;
  const line = corrected.split("\n").findIndex((s)=>s.includes(errorAt)) + 1;
  if (!line) throw Error("Missing diagnostic case " + id);
  return [
    id,
    {
      title,
      context: p("This file failed during translation. Read the first error, then match its location to the source.", "فشلت ترجمة الملف. اقرأ الخطأ الأوّل ثم طابق موضعه مع المصدر."),
      source: corrected.replace(from, to),
      line,
      exception,
      output: "",
      explanation,
      investigate,
      repair,
      corrected,
      expected: example.output
    }
  ];
}
export const cDiagnostics = new Map([
  broken("c-start", 'puts("Room A");', 'puts("Room A")', p("A missing end to a statement", "عبارة بلا نهاية"), "expected ';' after expression", p("The closing parenthesis ends the call’s argument list. The compiler still needs a semicolon to end the statement. Moving to the next line only adds whitespace.", "ينهي القوس قائمة وسائط الاستدعاء. ما زال المترجم يحتاج إلى فاصلة منقوطة لإنهاء العبارة. الانتقال لسطر جديد يضيف فراغاً فقط."), p("Would placing the semicolon inside the quotation marks work?", "هل تنجح إضافة الفاصلة المنقوطة داخل علامتي الاقتباس؟"), p("Put it after the closing parenthesis. Inside the quotes it would become part of the message.", "ضعها بعد قوس الإغلاق. لو كانت داخل الاقتباس لصارت جزءاً من الرسالة.")),
  broken("c-values", "int used", "const int used", p("Which value should have stayed fixed?", "أيّ قيمة كان ينبغي تثبيتها؟"), "cannot assign to variable 'used' with const-qualified type 'const int'", p("The error appears at the attempted update. The reason is one line earlier where we promised the count would never change.", "يظهر الخطأ عند محاولة التعديل. السبب في السطر السابق حيث تعهّدنا بألّا يتغيّر العدد."), p("Is occupied seating a property of the room or a changing observation?", "هل الإشغال خاصيّة ثابتة للقاعة أم ملاحظة متغيّرة؟"), p("Keep the count writable. Reserve const for the capacity. Deleting the subtraction would hide the error while losing the departure.", "أبقِ العدد قابلاً للتعديل واحجز const للسعة. حذف الطرح يخفي الخطأ ويفقدنا تسجيل المغادرة."), "used = used - 1"),
  broken("c-calls", "jars(order)", "jars()", p("A call without its input", "استدعاء ينقصه المدخل"), "too few arguments to function call, single argument 'trays' was not specified", p("The compiler knows the required input from the function definition. A local variable named order is never passed automatically.", "يعرف المترجم المدخل المطلوب من تعريف الدالة. لا يُمرّر المتغيّر المحلّي order تلقائياً."), p("Which value should initialize trays when this call begins?", "أيّ قيمة ينبغي أن تهيّئ trays عند بدء الاستدعاء؟"), p("Pass order inside the parentheses. Change the order and keep the function definition unchanged.", "مرّر order بين القوسين وغيّر الطلب مع إبقاء التعريف كما هو.")),
  broken("c-array", "a[1] = 25;", "a = 25;", p("Missing the destination index", "غياب فهرس الوجهة"), "array type 'unsigned char[3]' is not assignable", p("The left side names the entire array. C permits selecting a writable element here, but ordinary assignment to the array itself is forbidden.", "يسمّي الطرف الأيسر المصفوفة كلّها. تسمح C باختيار عنصر قابل للكتابة هنا ولا تسمح بالإسناد العادي إلى المصفوفة بأكملها."), p("Which index leaves the first and last readings alone?", "أيّ فهرس يترك القراءتين الأولى والأخيرة كما هما؟"), p("Use a[1] as the destination. Check that both neighbors keep their original values in the memory model.", "استخدم ‎a[1]‎ وجهةً وافحص بقاء قيمتي الجارين في نموذج الذاكرة.")),
  broken("c-pointer", "&count", "count", p("Address or value?", "عنوان أم قيمة؟"), "incompatible integer to pointer conversion", p("The integer four is a count. The variable p requires the address of a live int.", "العدد أربعة قيمة للعدّاد. يحتاج p إلى عنوان كائن حيّ من نوع int."), p("Which expression has type int *?", "أي تعبير نوعه int *؟"), p("Use &count to ask for the address. A cast cannot manufacture the missing object.", "استعمل &count للحصول على العنوان. التحويل الصريح لا ينشئ الكائن المفقود.")),
  broken("c-text", "tag[1]", "tag", p("Assign one element", "إسناد عنصر واحد"), "array type 'char[4]' is not assignable", p("An array name cannot be assigned a character. One element can.", "لا يمكن إسناد محرف إلى اسم مصفوفة. يمكن إسناده إلى عنصر منها."), p("Which byte should terminate the text?", "أي بايت ينبغي أن ينهي النص؟"), p("Use tag[1] for the second byte. The other bytes retain their values.", "حدّد البايت الثاني باستخدام tag[1]. تحتفظ بقية البايتات بقيمها.")),
  broken("c-frames", "fee(price)", "fee()", p("A missing argument", "وسيط مفقود"), "too few arguments to function call", p("The declaration requires one int. A local variable with a suitable name is never supplied automatically.", "يشترط التصريح عدداً صحيحاً واحداً. لا يُمرّر متغيّر محلي تلقائياً لمجرد ملاءمة اسمه."), p("Which caller value should initialise base?", "أي قيمة من المستدعي تهيّئ base؟"), p("Pass price between the parentheses. The parameter receives its value.", "مرّر price بين القوسين ليتلقّى المعامل قيمته.")),
  broken("c-layout", "s.count", "s->count", p("A structure or a pointer?", "بنية أم مؤشّر؟"), "member reference type 'struct Sample' is not a pointer", p("The arrow expects a pointer to a structure. Here s is the structure itself.", "يتطلّب السهم مؤشّراً إلى بنية. هنا s هي البنية نفسها."), p("Find the declaration of s before choosing the operator.", "ابحث عن تصريح s قبل اختيار المعامل."), p("Use a dot on the object. For a valid pointer p, p->count means (*p).count.", "استعمل النقطة مع الكائن. للمؤشّر الصالح p تكافئ p->count الصيغة (*p).count."))
]);
