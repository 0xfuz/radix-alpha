import { frame as f, lesson as l, pair as p } from "./model.js";
const gcc = "https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html";
const sdm = "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html";
const section = (lesson)=>({
    ...lesson,
    mode: "c-section"
  });
const paper = (lesson)=>({
    ...lesson,
    mode: "model"
  });
export const cStart = {
  course: "c",
  id: "c-translation",
  title: p("From source text to stored data", "من نص المصدر إلى البيانات المخزّنة"),
  lessons: [
    section(l("c-source", p("Give one stored value a C declaration", "تعريف قيمة مخزّنة بتصريح C"), 20, p("A computer stores information and carries out instructions. A source file is ordinary text in which a person specifies instructions or data. C is a language for writing such text with precise rules called syntax. A compiler translates it into a form a machine can use. Begin with data alone: on our x86-64 reference machine, a byte is eight binary digits, each either zero or one. A byte can distinguish 256 patterns.", "يخزّن الحاسوب المعلومات وينفّذ تعليمات. الملف المصدري نص عادي يحدّد فيه الإنسان تعليمات أو بيانات. وC لغة لكتابة هذا النص بقواعد دقيقة تُسمّى الصياغة. يترجمه المترجم إلى شكل تستعمله الآلة. ابدأ ببيانات وحدها: في معمارية x86-64 المرجعية يتكون البايت من ثمانية أرقام ثنائية كل منها صفر أو واحد، فيميّز البايت 256 نمطاً."), p("In unsigned char reading = 3; the first two words specify a type, the rule for interpreting storage as a nonnegative small integer. reading names the object, = supplies its initial value and ; ends the declaration. Save the text in a file ending in .c. Our diagrams show initialized bytes extracted from a compiled object in hexadecimal, a notation using digits 0–9 and letters a–f. Here 03 denotes the single byte for three.", "في unsigned char reading = 3; تحدّد الكلمتان الأوليان نوعاً أي قاعدة تفسير المخزون كعدد صحيح صغير غير سالب. يسمّي reading الكائن وتعطي = قيمته الابتدائية وتنهي ; التصريح. احفظ النص في ملف ينتهي بـ.c. تعرض مخططاتنا البايتات المهيّأة المستخرجة من ملف كائني مترجم بالست عشري، وهو تدوين يستعمل 0–9 والحروف a–f. هنا تدل 03 على بايت واحد قيمته ثلاثة."), [
      f("unsigned char reading = 3;", "03", "One named object occupies one byte. No program output is involved.", "يشغل كائن مسمّى واحد بايتاً واحداً بلا مخرجات تشغيل."),
      f("unsigned char reading = 9;", "09", "Changing only the initializer changes the stored byte.", "تغيير القيمة الابتدائية وحدها يغيّر البايت المخزّن.")
    ], "unsigned char reading = ;", p("The compiler expects an expression after =. Restore the initial value before the semicolon, then rebuild the object. An old build can retain the old value.", "يتوقّع المترجم تعبيراً بعد =. استعد القيمة قبل الفاصلة المنقوطة ثم أعد بناء الملف الكائني. قد يبقى في بناء قديم القياس السابق."), p("Write a declaration naming the observation count and initializing it to 7. Predict the stored byte.", "اكتب تصريحاً يسمّي المشاهدة count ويهيّئها بالعدد 7. تنبّأ بالبايت المخزّن."), "unsigned char count = ", "unsigned char count = 7;", "07", [
      p("Complete the initializer.", "أكمل القيمة الابتدائية."),
      p("Terminate the declaration with a semicolon.", "أنهِ التصريح بفاصلة منقوطة.")
    ], p("If the value is eight, supply the two hex digits for the byte.", "إذا كانت القيمة ثمانية فأعطِ رقمي البايت الست عشريين."), "08", p("Eight fits in one low digit. The leading zero pads the byte display.", "تتّسع خانة منخفضة للثمانية ويكمل الصفر البادئ عرض البايت."), "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf")),
    section(l("c-build", p("Follow a source file through the build", "تتبّع ملف مصدري خلال البناء"), 22, p("A build transforms source into an artifact that can be inspected. A compiler translates, an assembler encodes instructions and data in an object file, and a linker combines object files and resolves names they refer to. An object file can already contain evidence about declared data before there is a complete executable. Its sections group material with similar purposes. On this reference Linux build .data contains our initialized writable bytes.", "يحوّل البناء المصدر إلى ناتج يمكن فحصه. يترجم المترجم ويشفّر المجمّع التعليمات والبيانات في ملف كائني، ويجمع الرابط الملفات الكائنية ويحلّ الأسماء المشار إليها. قد يحتوي الملف الكائني أدلة عن البيانات المصرّح بها قبل وجود برنامج تنفيذي كامل. تجمع أقسامه مواد متشابهة الغرض. وفي بناء لينكس المرجعي يحوي .data بايتاتنا المهيّأة القابلة للكتابة."), p("After a name, [2] declares an array, two adjacent elements of the same type. Braces surround the initial values and a comma separates them. In a local build, cc -c sample.c -o sample.o means compile without linking and name the object sample.o. The check extracts .data using objcopy -O binary -j .data sample.o data.bin; -j chooses that section and -O chooses the output format. Read data.bin as bytes.", "بعد الاسم تصرّح [2] بمصفوفة، عنصرين متجاورين من النوع نفسه. يحيط القوسان المزخرفان بالقيم الأولية وتفصل الفاصلة بينها. في البناء المحلي تعني cc -c sample.c -o sample.o الترجمة دون ربط وتسمية الملف الكائني sample.o. يستخرج الفحص .data بالأمر objcopy -O binary -j .data sample.o data.bin حيث تختار -j القسم و-O صيغة الخرج. اقرأ data.bin كبايتات."), [
      f("unsigned char readings[2] = {2, 5};", "02 05", "Record the order by increasing position in the array.", "سجّل الترتيب بحسب ازدياد الموضع في المصفوفة."),
      f("unsigned char readings[2] = {5, 2};", "05 02", "Reversing two elements changes their locations. They remain two separate one-byte integers.", "يعكس تبديل العنصرين موضعيهما ويبقيهما عددين منفصلين من بايت واحد.")
    ], "unsigned char readings[2] = {5 2};", p("A parser diagnostic at the second value points to the missing separator. Compare with the successful declaration and rebuild before measuring.", "يشير تشخيص المحلّل عند القيمة الثانية إلى الفاصل المفقود. قارن التصريح بالتصريح الناجح وأعد البناء قبل القياس."), p("Declare three adjacent readings with values 1, 8 and 3. Predict the entire initialized section for this specimen.", "صرّح بثلاث قراءات متجاورة قيمها 1 و8 و3 وتنبّأ بالقسم المهيّأ كاملاً لهذه العيّنة."), "unsigned char readings[3] = ", "unsigned char readings[3] = {1, 8, 3};", "01 08 03", [
      p("One initializer per element.", "قيمة مهيّئة لكل عنصر."),
      p("Preserve left-to-right source order.", "احفظ ترتيب المصدر من اليسار إلى اليمين.")
    ], p("Which byte occupies index 1? Give two hex digits.", "أي بايت يشغل الفهرس 1؟ أعطِ رقمين ست عشريين."), "08", p("Indices start at zero, so position one contains the second element.", "تبدأ الفهارس من صفر فيحتوي الموضع واحد العنصر الثاني."), gcc))
  ],
  assessment: {
    id: "assess-c-build",
    title: p("Publish a matched build comparison", "إعداد مقارنة بين بناءين متكافئين"),
    brief: p("Design two three-element C arrays in separate source files that differ in exactly one initializer. Identify the changed index on paper. Compile each to an object and compare the extracted data bytes in your authorized workspace.", "صمّم مصفوفتين من ثلاثة عناصر في ملفين مصدريين منفصلين تختلفان في قيمة ابتدائية واحدة فقط. حدّد الفهرس المختلف على الورق. ترجم كلاً منهما إلى ملف كائني وقارن بايتات البيانات المستخرجة في بيئتك المصرّح بها."),
    criteria: p("Submit both sources, compiler identity, build commands and byte listings. Label predictions separately from extracted bytes. Explain why no executable is required.", "سلّم المصدرين وهوية المترجم وأوامر البناء وقائمتي البايتات. ميّز التوقعات عن البايتات المستخرجة. اشرح سبب كفاية الملف الكائني."),
    example: "unsigned char sample[3] = {2, 7, 3};",
    output: "02 07 03",
    prompt: p("Replace 7 with 9. Which zero-based byte index changes?", "غيّر القيمة الوسطى من 7 إلى 9. أي فهرس بايت بدءاً من الصفر يتغيّر؟"),
    answer: "1",
    reason: p("Each array element spans one byte on the reference target.", "يشغل كل عنصر بايتاً واحداً على الهدف المرجعي.")
  }
};
export const asmStart = {
  course: "assembly",
  id: "asm-representation",
  title: p("Before the first instruction", "قبل أول تعليمة"),
  lessons: [
    paper(l("asm-bits", p("Represent one choice with a bit", "تمثيل اختيار واحد ببت"), 14, p("A computer can distinguish physical states and use them to represent information. A bit is a unit with two possible values, written 0 and 1. A pattern has meaning only when someone specifies an interpretation. For a sensor, define a codebook: 0 means closed and 1 means open. Changing the codebook changes the interpretation without changing the stored digit.", "يميّز الحاسوب حالات فيزيائية ويستعملها لتمثيل المعلومات. البت وحدة لها قيمتان ممكنتان تكتبان 0 و1. لا يكتسب النمط معنى إلا بتحديد تفسير. عرّف لِمجسّ جدول ترميز يجعل 0 للمغلق و1 للمفتوح. يغيّر تبديل الجدول التفسير دون تغيير الرقم المخزّن."), p("Read the recorded digit, find the matching entry in the agreed table, then report its label. Spaces separate successive readings in this paper exercise. No machine instructions have been introduced.", "اقرأ الرقم المسجّل وطابقه مع الجدول المتفق عليه ثم اذكر تسميته. تفصل المسافات القراءات المتتابعة في هذا التمرين الورقي. لم تُستخدم بعد تعليمات آلة."), [
      f("0", "closed", "Consult the first entry.", "راجع المدخل الأول."),
      f("0 1", "closed open", "Read in chronological order. The second event changes state.", "اقرأ بترتيب زمني. يغيّر الحدث الثاني الحالة.")
    ], "2", p("There is no third single-bit value. Treat this mark as an invalid transcription and consult the original observation.", "لا توجد قيمة ثالثة للبت الواحد. عامل هذه العلامة كخطأ نسخ وراجع المشاهدة الأصلية."), p("Encode open, open, closed, then decode your record independently.", "شفّر مفتوحاً ثم مفتوحاً ثم مغلقاً وفكّ سجلك بصورة مستقلة."), "", "1 1 0", "open open closed", [
      p("One digit per reading.", "رقم لكل قراءة."),
      p("Use the same table for all three readings.", "استعمل الجدول نفسه للقراءات الثلاث.")
    ], p("Which digit denotes closed in this codebook?", "أي رقم يدل على مغلق في جدول الترميز هذا؟"), "0", p("The association follows the defined table.", "يتبع الارتباط الجدول المعرّف."), sdm)),
    paper(l("asm-byte", p("Give each bit a positional weight", "إعطاء كل بت وزناً موضعياً"), 18, p("A byte on x86-64 groups eight bits. As an unsigned number its value is the sum of the weights of the set bits. From right to left those weights are 1, 2, 4, 8, 16, 32, 64 and 128. Write these above the boxes before adding. The rightmost displayed bit is the least significant; this diagram describes positions within one byte. Memory byte order becomes a separate question when several bytes form a number.", "يجمع البايت في x86-64 ثمانية بتات. عند تفسيره كعدد بلا إشارة تكون قيمته مجموع أوزان البتات المضبوطة. من اليمين إلى اليسار أوزانها 1 و2 و4 و8 و16 و32 و64 و128. اكتبها فوق الخانات قبل الجمع. البت المعروض أقصى اليمين هو الأقل أهمية؛ يصف الرسم مواضع داخل بايت واحد. ويصبح ترتيب بايتات الذاكرة سؤالاً منفصلاً عندما تكوّن عدة بايتات عدداً."), p("Each written digit occupies one position even when zero. A 1 contributes its column weight; a 0 contributes nothing. Leading zeroes keep the displayed width explicit.", "يشغل كل رقم مكتوب موضعاً حتى إن كان صفراً. تسهم 1 بوزن عمودها ولا تسهم 0 بشيء. تحافظ الأصفار البادئة على عرض ظاهر صريح."), [
      f("00000001", "1", "Only the column of weight one is set.", "عمود الوزن واحد هو المضبوط وحده."),
      f("00000101", "5", "The third column from the right contributes four, the last contributes one.", "يسهم ثالث عمود من اليمين بأربعة والأخير بواحد.")
    ], "00000101 = 101", p("Reading these digits as decimal changes the column weights. Mark the base and annotate the two nonzero columns.", "قراءة هذه الأرقام كعشرية تغيّر أوزان الأعمدة. حدّد الأساس ودوّن وزني العمودين غير الصفريين."), p("Construct a byte for the unsigned number ten. In Core, inspect a register byte and compare the bit positions.", "ابنِ بايتاً للعدد عشرة بلا إشارة. افحص بايت سجل في Core وقارن مواضع البتات."), "00000000", "00001010", "10", [
      p("Start with the largest weight at most ten.", "ابدأ بأكبر وزن لا يتجاوز عشرة."),
      p("Eight plus two fills the target.", "ثمانية زائد اثنين يحقق الهدف.")
    ], p("What decimal value remains if the bit of weight two is cleared?", "ما القيمة العشرية الباقية إذا صُفّر بت الوزن اثنين؟"), "8", p("Clearing one column removes only its contribution.", "تصفير عمود يزيل مساهمته وحدها."), sdm)),
    paper(l("asm-hex", p("Read a byte in hexadecimal", "قراءة بايت بالست عشري"), 18, p("Long binary strings are hard to transcribe accurately. Hexadecimal is a base-sixteen notation. Each group of four bits has sixteen patterns, so one hex digit represents exactly one such group. Digits 0 through 9 retain their usual values; A, B, C, D, E and F denote ten through fifteen. Two digits preserve all eight bits of a byte.", "يصعب نسخ السلاسل الثنائية الطويلة بدقة. الست عشري نظام عد أساسه ستة عشر. لأربع بتات ستة عشر نمطاً، لذا يمثل رقم ست عشري واحد مجموعة منها تماماً. تحتفظ الأرقام 0 إلى 9 بقيمها وتدل A وB وC وD وE وF على عشرة حتى خمسة عشر. ويحفظ رقمان البتات الثمانية للبايت."), p("Split the displayed byte into a left group and a right group of four. Within each use weights 8, 4, 2, 1. Translate each group independently and concatenate the two digits. Such a group is sometimes called a nibble.", "اقسم البايت المعروض إلى مجموعة يسرى وأخرى يمنى من أربع بتات. استعمل داخل كل مجموعة الأوزان 8 و4 و2 و1. حوّل كل مجموعة بمفردها ثم صِل الرقمين. وتسمّى هذه المجموعة أحياناً نصف بايت (nibble)."), [
      f("0000 1111", "0F", "Zero high group, fifteen low group.", "المجموعة العليا صفر والدنيا خمسة عشر."),
      f("1010 0011", "A3", "Eight plus two gives A. Two plus one gives 3.", "ثمانية زائد اثنين تعطي A واثنان زائد واحد يعطي 3.")
    ], "1010 0011 = 3A", p("The groups were swapped. Byte order does not reverse the high and low digits in the written representation of one byte.", "عُكست المجموعتان. لا يقلب ترتيب البايتات خانتي الرقم العليا والدنيا في التمثيل المكتوب لبايت واحد."), p("Choose bit groups that display the byte C5. Predict the resulting hex digits then compare in the register simulator.", "اختر مجموعتي بتات تعرضان البايت C5. تنبّأ بالرقمين ثم قارن في محاكي السجلات."), "0000 0000", "1100 0101", "C5", [
      p("Convert twelve and five independently.", "حوّل اثني عشر وخمسة بشكل مستقل."),
      p("Twelve is eight plus four.", "اثنا عشر تساوي ثمانية زائد أربعة.")
    ], p("What two hex digits represent 1111 0000?", "ما الرقمان الست عشريان اللذان يمثّلان 1111 0000؟"), "F0", p("The high group is fifteen and the low group zero.", "المجموعة العليا خمسة عشر والدنيا صفر."), sdm))
  ],
  assessment: {
    id: "assess-asm-byte",
    title: p("Publish a byte interpretation sheet", "إعداد ورقة تفسير بايت"),
    brief: p("Choose a sensor codebook and encode three readings in distinct bit positions of a byte. Publish the weight row, binary record, hex representation and decoded statuses. Change exactly one reading and predict the numeric difference.", "اختر جدول ترميز لمجسّ وشفّر ثلاث قراءات في مواضع بتّية مختلفة من بايت. انشر صف الأوزان والسجل الثنائي والتمثيل الست عشري والحالات المفكوكة. غيّر قراءة واحدة بالضبط وتنبّأ بالفرق العددي."),
    criteria: p("A peer should recover all three readings using only the sheet. Label your paper prediction and any Core simulator observation separately.", "ينبغي أن يتمكن زميل من استعادة القراءات الثلاث باستعمال الورقة وحدها. ميّز توقعك الورقي عن أي مشاهدة من محاكي Core."),
    example: "0000 0101",
    output: "05",
    prompt: p("In the sample, set the bit of weight two. Supply the resulting two hex digits.", "في المثال اضبط البت ذا الوزن اثنين. أعطِ الرقمين الست عشريين الناتجين."),
    answer: "07",
    reason: p("The original five gains two without changing other columns.", "تكسب الخمسة الأصلية اثنين دون تغيّر الأعمدة الأخرى.")
  }
};
for (const lesson of asmStart.lessons.slice(1))lesson.simulator = "register";
