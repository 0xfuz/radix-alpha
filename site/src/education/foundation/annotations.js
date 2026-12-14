import { pair as p } from "./chapter.js";
export const annotations = {
  "station.py": [
    p("Read from left to right. print names the display function. The opening parenthesis begins its argument. The quotes delimit the text EAST. The closing parenthesis ends the call. The visible result is EAST on one line.", "اقرأ من اليسار إلى اليمين. يسمّي print دالّة العرض. يبدأ القوس الأوّل وسيطها، وتحدّد علامتا الاقتباس النص EAST، وينهي القوس الأخير الاستدعاء. تظهر كلمة EAST في سطر واحد.")
  ],
  "sequence.py": [
    p("The first call displays EAST and ends that output line. Python then moves to the next instruction.", "يعرض الاستدعاء الأول EAST وينهي سطر العرض. ثم ينتقل بايثون إلى التعليمة التالية."),
    p("The second call supplies different text to the same function. WEST appears below EAST. Reversing the calls would reverse the displayed order.", "يمرّر الاستدعاء الثاني نصاً آخر إلى الدالّة نفسها. تظهر WEST تحت EAST. لو عكست ترتيب الاستدعاءين لانعكس ترتيب العرض.")
  ],
  "block.py": [
    p("Read the heading as “if the answer is yes”. True supplies that answer directly. The colon introduces the instructions governed by that answer.", "اقرأ العنوان بمعنى «إذا كانت الإجابة نعم». تعطي True تلك الإجابة مباشرة. تقدّم النقطتان التعليمات التابعة لذلك الجواب."),
    p("Four leading spaces place this call inside the group. Because the answer was True, the call displays Inside.", "تضع أربع مسافات في البداية هذا الاستدعاء داخل الكتلة. ولأن الجواب True، يُعرض النص Inside."),
    p("The call starts at the left edge again. It belongs to the surrounding sequence, so After appears once the group ends.", "يبدأ الاستدعاء من الحافة اليسرى ثانيةً. وهو جزء من التسلسل المحيط، فتظهر After بعد انتهاء الكتلة.")
  ],
  "skip.py": [
    p("False is the Boolean value for “no”. Python tests it and takes the path around the indented group.", "تمثّل False الجواب المنطقي «لا». يفحصها بايثون ويسلك المسار الذي يتجاوز الكتلة المزاحة."),
    p("This is a valid call, but the current path skips it. Having text in the source does not display it.", "هذا استدعاء صحيح، لكن مسار التنفيذ الحالي يتجاوزه. وجود النص في المصدر وحده لا يعرضه."),
    p("Indentation returns to the original column. Both paths reach this call, so After is the only displayed line in this example.", "تعود الإزاحة إلى العمود الأصلي. يصل المساران إلى هذا الاستدعاء، فتكون After السطر الوحيد المعروض في هذا المثال.")
  ],
  "label.py": [
    p("The hash begins a comment. A reader learns the reason for the spelling; Python carries out no display action on this line.", "تبدأ علامة # تعليقاً. يعرف القارئ سبب اختيار هذه الكتابة، ولا ينفّذ بايثون عملية عرض في هذا السطر."),
    p("The quotes make EAST a text value. Only this call writes to output.", "تجعل علامتا الاقتباس EAST قيمة نصية. هذا الاستدعاء وحده يكتب في المخرجات.")
  ],
  "marker.py": [
    p("The first hash lies between quotes and is a character in Station #2. The second lies after the closing parenthesis, outside the string. It introduces a comment that ends at the line break.", "تقع علامة # الأولى بين علامتي الاقتباس، فهي محرف من النص Station #2. وتقع الثانية بعد القوس الأخير خارج السلسلة، فتبدأ تعليقاً يمتد إلى نهاية السطر.")
  ],
  "count.py": [
    p("Evaluate the right side first: the digits represent the integer three. The equals sign binds the name on its left to that value. Assignment alone displays nothing.", "قيّم الطرف الأيمن أولاً: يمثّل الرقم العدد الصحيح ثلاثة. تربط علامة الإسناد الاسم على يسارها بتلك القيمة. لا يعرض الإسناد شيئاً بمفرده."),
    p("With no quotes around count, Python looks up the name and passes its value to print. The output is 3.", "لأن count غير محاط بعلامتي اقتباس، يبحث بايثون عن قيمته ويمرّرها إلى print. يظهر العدد 3.")
  ],
  "snapshot.py": [
    p("Create the first binding. From here, looking up count gives the integer three.", "أنشئ الارتباط الأول. من هذه النقطة يعطينا البحث عن count العدد الصحيح ثلاثة."),
    p("Look up count now, while it still refers to three. Bind saved to that same integer. The two names can be reassigned independently.", "ابحث عن count الآن بينما لا يزال يشير إلى ثلاثة. اربط saved بالعدد ذاته. يمكن بعد ذلك إعادة إسناد كل اسم بصورة مستقلة."),
    p("Change only the binding named count. It now refers to four; saved continues to refer to three.", "غيّر ارتباط الاسم count وحده. أصبح يشير إلى أربعة، وبقي saved يشير إلى ثلاثة."),
    p("The comma separates two arguments. print reads their values in order and inserts a space between them. The visible line is 3 4.", "تفصل الفاصلة بين وسيطين. يقرأ print قيمتيهما بالترتيب ويضع مسافة بينهما. يظهر السطر 3 4.")
  ],
  "kinds.py": [
    p("Evaluate the inner call first. type(3) identifies an integer, then print displays its type as int inside the class description.", "قيّم الاستدعاء الداخلي أولاً. يحدّد type(3) نوع عدد صحيح، ثم يعرض print اسم النوع int ضمن وصف الصنف."),
    p("The quotes make this 3 a one-character string. The printed type name changes to str even though the digit looks the same.", "تجعل علامتا الاقتباس 3 سلسلة من محرف واحد. يتغيّر اسم النوع المعروض إلى str مع أن شكل الرقم نفسه."),
    p("The decimal point in 2.5 forms a floating-point literal. The reported type is float.", "تجعل النقطة في 2.5 هذه الكتابة عدداً بفاصلة عائمة. النوع المعروض هو float."),
    p("False has no quotes. Python reads a Boolean value, so type reports bool.", "كُتبت False بلا علامتي اقتباس. يقرأ بايثون قيمة منطقية، ولذلك يعرض type النوع bool.")
  ],
  "identifier.py": [
    p("Bind label to three characters. Quotes preserve both leading zeros.", "اربط label بثلاثة محارف. تحفظ علامتا الاقتباس الصفرين في البداية."),
    p("int reads the decimal digits of label and returns the integer three. Bind that result to count. The original string stays available.", "يقرأ int الأرقام العشرية في label ويعيد العدد الصحيح ثلاثة. اربط الناتج بالاسم count. تبقى السلسلة الأصلية متاحة."),
    p("The first argument prints the label exactly as written; the second displays a quantity. Their different roles explain the output 003 3.", "يعرض الوسيط الأول التسمية كما كُتبت، ويعرض الثاني كمية. يفسّر اختلاف الدورين الناتج 003 3.")
  ],
  "total.py": [
    p("Record the starting quantity under the name count.", "احفظ الكمية الابتدائية تحت الاسم count."),
    p("Read the old value on the right, add two, then bind the result five to the name on the left. The old value is read before the new one is stored.", "اقرأ القيمة القديمة في اليمين وأضف اثنين، ثم اربط الناتج خمسة بالاسم في اليسار. تُقرأ القيمة القديمة قبل حفظ الجديدة."),
    p("Read the updated binding. This call displays five and leaves the binding unchanged.", "اقرأ الارتباط المحدّث. يعرض الاستدعاء خمسة ويظل الارتباط كما هو.")
  ],
  "groups.py": [
    p("Multiplication takes priority: three times four gives twelve. Add two and display fourteen. The outer parentheses belong to print.", "للضرب أولوية: ثلاثة في أربعة تساوي اثني عشر. أضف اثنين واعرض أربعة عشر. القوسان الخارجيان يخصّان print."),
    p("The extra inner parentheses group two plus three first. Multiply five by four, then display twenty.", "يجمع القوسان الداخليان الإضافيان اثنين وثلاثة أولاً. اضرب خمسة في أربعة ثم اعرض عشرين.")
  ]
};
