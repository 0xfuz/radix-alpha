import { pair as p } from "./chapter.js";
export const hints = {
  programming: [
    p("Try the counting rule on a desk with nothing on it. Which step must still happen?", "اختبر قاعدة العدّ على مكتب فارغ. أيّ خطوة ينبغي أن تتم حتى في هذه الحالة؟"),
    p("For each envelope, ask a yes-or-no question before changing the count. Decide which answer changes it.", "اطرح سؤالاً إجابته نعم أو لا لكل ظرف قبل تغيير العدد. حدّد أيّ الإجابتين تغيّره.")
  ],
  execution: [
    p("Separate what is written on the page from what has happened so far.", "ميّز بين ما كُتب في الصفحة وما حدث حتى الآن."),
    p("Cover the next instruction. List the visible results before and after you uncover it.", "غطِّ التعليمة التالية. دوّن النتائج المرئية قبل كشفها وبعده.")
  ],
  python: [
    p("A file can remain on a device while no program is running. Find the item that names a file.", "قد يبقى الملف محفوظاً على الجهاز من دون تشغيله. ابحث عمّا يسمّي ملفاً."),
    p("The editor changes saved instructions. The interpreter carries them out. Decide which job you need at each step.", "يتيح المحرّر تغيير التعليمات المحفوظة، وينفّذها المفسّر. حدّد أيّ المهمّتين تحتاج في كل خطوة.")
  ],
  "first-line": [
    p("Keep the action name and both parentheses. Locate the pair of marks surrounding the label.", "أبقِ اسم الفعل والقوسين. حدّد علامتي الاقتباس المحيطتين بالتسمية."),
    p("Trace one call at a time. Text between quotes is displayed without its enclosing quotes; a second call starts a new displayed line.", "تتبّع كل استدعاء على حدة. يظهر النص من دون علامتي الاقتباس المحيطتين به، ويبدأ الاستدعاء الثاني سطر عرض جديداً.")
  ],
  indentation: [
    p("Line up the first visible character on each line. Which instructions start farther in?", "قارن موضع أول محرف ظاهر في كل سطر. أيّ التعليمات تبدأ بعد إزاحة أكبر؟"),
    p("False skips the entire indented group. Search for the first instruction that returns to the left edge.", "يتجاوز False الكتلة المزاحة بأكملها. ابحث عن أول تعليمة تبدأ ثانيةً عند الحافة اليسرى.")
  ],
  comments: [
    p("Find the opening and closing quotes before looking for a comment.", "ابحث عن علامتي بداية النص ونهايته قبل البحث عن التعليق."),
    p("A hash inside quotes belongs to the text. A hash outside a string begins a comment that ends with the line.", "تنتمي علامة # داخل علامتي الاقتباس إلى النص. وخارج السلسلة تبدأ تعليقاً ينتهي بانتهاء السطر.")
  ],
  assignment: [
    p("Write down what count refers to when Python reaches saved = count.", "دوّن ما يشير إليه count لحظة وصول بايثون إلى saved = count."),
    p("At the next assignment cross out only the old link belonging to the name on the left. Read the names in the order used by print.", "عند الإسناد التالي اشطب الرابط القديم للاسم الواقع يسار علامة الإسناد وحده. اقرأ الأسماء بترتيبها داخل print.")
  ],
  types: [
    p("Ask whether the original value represents a label or an amount you plan to count.", "اسأل إن كانت القيمة الأصلية تمثّل تسمية أم كمية تنوي عدّها."),
    p("Compare the string before conversion with the integer returned by int. Leading zeros can be meaningful characters in the first value.", "قارن السلسلة قبل التحويل بالعدد الذي يعيده int. قد تكون الأصفار في بداية القيمة الأولى محارف مهمّة.")
  ],
  operators: [
    p("Record the starting quantity before changing the name used for the running count.", "سجّل الكمية الابتدائية قبل تغيير ارتباط الاسم المستخدم للعدد الجاري."),
    p("Evaluate the right side with the old value. Keep the text label in quotes so its leading zeros survive when displayed.", "قيّم الطرف الأيمن بالقيمة القديمة. أبقِ التسمية النصية بين علامتي اقتباس لتظل أصفارها البادئة ظاهرة عند العرض.")
  ]
};
