import { pair as p } from "./chapter.js";
export const diagnoses = new Map([
  [
    "indentation",
    {
      title: p("Why a false condition can still lead to an error", "لماذا قد يظهر خطأ مع أن الشرط غير متحقق؟"),
      context: p("Imagine writing the same station display in a file. The first instruction should display Ready. You want to keep the welcome message hidden for now. You set the condition to False and accidentally align the following instruction with the heading.", "تخيّل أنك تكتب برنامج لوحة المحطة في ملف. يُفترض أن تعرض التعليمة الأولى كلمة Ready. تريد إخفاء رسالة الترحيب مؤقتاً، فتكتب False في الشرط وتحاذي التعليمة التالية مع سطر الشرط سهواً."),
      source: 'print("Ready")\nif False:\nprint("Welcome")\nprint("After")',
      line: 3,
      exception: "IndentationError",
      output: "",
      explanation: p("Python must be able to group the instructions in the whole file before it starts following them. On line 3 it expects the first instruction controlled by if. The missing indentation leaves the group empty. Even the first print has yet to happen. Changing False to True would leave the same grouping error.", "يحتاج بايثون إلى تحديد مجموعات التعليمات في الملف كله قبل بدء التنفيذ. عند السطر الثالث يتوقع أول تعليمة تخضع للشرط if. وبغياب الإزاحة تبقى المجموعة فارغة. لذلك لم يُنفّذ حتى استدعاء print الأول. ولو بدّلت False إلى True لبقي خطأ تجميع التعليمات نفسه."),
      investigate: p("Which single line needs to move if After must appear regardless of the answer?", "أي سطر وحده يحتاج إلى إزاحة إذا أردت ظهور After في الحالتين؟"),
      repair: p("Indent line 3 by four spaces and keep line 4 at the left edge. Python can now determine the group. It displays Ready, skips the welcome message and displays After. If you indent both lines, the file becomes valid but the false condition hides both messages.", "أزح السطر الثالث أربع مسافات وأبقِ الرابع عند الحافة اليسرى. يستطيع بايثون الآن تمييز المجموعة، فيعرض Ready ويتجاوز الترحيب ثم يعرض After. إذا أزحت السطرين معاً فستصبح الصياغة صحيحة، لكن الشرط غير المتحقق سيُخفي الرسالتين."),
      corrected: 'print("Ready")\nif False:\n    print("Welcome")\nprint("After")',
      expected: "Ready\nAfter"
    }
  ],
  [
    "assignment",
    {
      title: p("Find the last successful instruction", "حدّد آخر تعليمة اكتمل تنفيذها"),
      context: p("An error during execution is called an exception. Python reports its kind and the location where it occurred. The list of locations leading to the error is called a traceback. In this short file, follow the names from the first line down to the line that failed.", "يُسمّى الخطأ الذي يقع أثناء التنفيذ استثناءً (Exception). يذكر بايثون نوعه والموضع الذي وقع فيه. وتُسمّى قائمة المواضع التي قادت إلى الخطأ سجلّ التتبّع (Traceback). في هذا الملف القصير تتبّع الأسماء من السطر الأول حتى السطر الذي تعثّر فيه التنفيذ."),
      source: "count = 3\nprint(count)\nsaved = Count\nprint(saved)",
      line: 3,
      exception: "NameError",
      output: "3",
      explanation: p("The number 3 is evidence that the first two lines finished. On line 3 Python needs the value on the right before it can bind saved. The capital C makes Count a different name. Python cannot find a binding for it, so that assignment fails. The final print is never reached.", "ظهور العدد 3 دليل على اكتمال السطرين الأول والثاني. يحتاج بايثون في السطر الثالث إلى قيمة الطرف الأيمن قبل ربط saved بها. يجعل الحرف الكبير C الاسم Count مختلفاً عن count. لا يجد بايثون قيمة مرتبطة بهذا الاسم فيفشل الإسناد، ولا يصل التنفيذ إلى استدعاء print الأخير."),
      investigate: p("Would putting quotes around Count fix the record? Decide which value saved should refer to.", "هل يصلح وضع Count بين علامتي اقتباس السجل؟ حدّد القيمة التي ينبغي أن يشير إليها saved."),
      repair: p("Use the original spelling count. Quotes would create the text Count, so a program could finish successfully and still report the wrong thing. Compare both output lines with the original count to check the repair.", "استعمل الكتابة الأصلية count. تنشئ علامتا الاقتباس النص Count، وبذلك قد يكتمل التنفيذ ويظل التقرير خاطئاً. قارن سطري المخرجات بالعدد الأصلي للتحقّق من الإصلاح."),
      corrected: "count = 3\nprint(count)\nsaved = count\nprint(saved)",
      expected: "3\n3"
    }
  ],
  [
    "types",
    {
      title: p("Follow a failed conversion back to its input", "تتبّع التحويل الذي أخفق حتى تصل إلى مدخله"),
      context: p("A station record has two fields, a location and a count. A field is one piece of the record with a particular meaning. Both arrive as text. The program needs to display the location and use the count as an integer. Start by identifying which name holds each field.", "يحتوي سجل المحطة على حقلين، هما الموقع والعدد. الحقل جزء من السجل له معنى محدّد. يصل الحقلان في صورة نصّ. يحتاج البرنامج إلى عرض الموقع واستخدام العدد كعدد صحيح. ابدأ بتحديد الاسم الذي يحمل كل حقل."),
      source: 'station = "EAST"\nreading = "003"\nprint(station)\ncount = int(station)\nprint(count)',
      line: 4,
      exception: "ValueError",
      output: "EAST",
      explanation: p("The printed location tells us execution reached line 3. On line 4 the inner call receives the text EAST. The function int accepts strings, but these characters cannot be read as an integer in ordinary decimal notation. ValueError describes this problem with the supplied value. The assignment cannot finish, so the final print has no opportunity to display a count.", "يبيّن ظهور الموقع أن التنفيذ بلغ السطر الثالث. في السطر الرابع يتلقى الاستدعاء الداخلي النص EAST. تقبل الدالة int سلاسل نصية، لكن هذه المحارف لا تمثّل عدداً صحيحاً بالنظام العشري المعتاد. يشير ValueError إلى هذه المشكلة في القيمة المُمرَّرة. لا يكتمل الإسناد، فلا يصل التنفيذ إلى طباعة العدد."),
      investigate: p("Suppose the station is named 007. Could this same mistake silently produce a plausible count?", "لنفترض أن اسم المحطة 007. هل يمكن للخطأ نفسه أن ينتج عدداً يبدو معقولاً من دون ظهور رسالة خطأ؟"),
      repair: p("With the station named 007 the wrong call succeeds and yields seven. The record says there are three readings. Pass reading to int instead. To check the fix, keep the count fixed and vary only the station between EAST and 007. The first output line should change and the second should stay at 3. This is a controlled test: one input changes while the other stays fixed.", "إذا كان اسم المحطة 007 فسينجح الاستدعاء الخاطئ ويعطي سبعة، بينما يذكر السجل ثلاث قراءات. مرّر reading إلى int. للتحقّق من الإصلاح ثبّت العدد وغيّر اسم المحطة وحده بين EAST و007. ينبغي أن يتغيّر سطر العرض الأول ويظل الثاني 3. هذا اختبار مُنضبط، إذ نغيّر مدخلاً واحداً ونثبّت الآخر."),
      corrected: 'station = "EAST"\nreading = "003"\nprint(station)\ncount = int(reading)\nprint(count)',
      expected: "EAST\n3"
    }
  ],
  [
    "operators",
    {
      title: p("A program that finishes can still report the wrong count", "قد يكتمل البرنامج ويعرض عدداً خاطئاً"),
      context: p("The first group sent a count as text. The second sent an integer. Both groups counted arrivals. Decide what the combined quantity should mean before choosing how to make the types agree.", "أرسلت المجموعة الأولى عددها نصّاً وأرسلته الثانية عدداً صحيحاً. أحصت المجموعتان الوافدين. حدّد معنى العدد الإجمالي المطلوب قبل اختيار طريقة توحيد النوعين."),
      source: 'first = "3"\nsecond = 2\nprint(first + second)',
      line: 3,
      exception: "TypeError",
      output: "",
      explanation: p("Before print can display anything, Python must evaluate its argument. The left operand is text, so + asks for another string to append. The right operand is an integer. Python stops at the unsupported combination. TypeError identifies a problem with the kinds of values used in the operation.", "قبل أن تعرض print أي شيء، يحتاج بايثون إلى تقييم وسيطها. الطرف الأيسر نصّ، ولذلك تطلب العملية + سلسلة أخرى لوصلها به. الطرف الأيمن عدد صحيح. يتوقف بايثون عند هذا الجمع غير المدعوم. يدلّ TypeError على مشكلة في نوعَي القيمتين المستخدمتين في العملية."),
      investigate: p("Why would placing quotes around 2 remove the error and still spoil the report?", "لماذا يؤدي وضع 2 بين علامتي اقتباس إلى اختفاء الخطأ مع بقاء التقرير خاطئاً؟"),
      repair: p("Both operands would be strings, so joining them produces 32. Convert the first count to an integer before adding. The inner call int(first) produces three, addition gives five, and the outer print displays 5. Repeat with a second count of zero. A correct total should then equal the first count.", "سيصبح الطرفان سلسلتين نصيّتين، ويعطي وصلهما 32. حوّل العدد الأول إلى عدد صحيح قبل الجمع. يعطي الاستدعاء الداخلي int(first) ثلاثة، وينتج عن الجمع خمسة، ثم يعرض الاستدعاء الخارجي print العدد 5. كرّر الاختبار بعد جعل العدد الثاني صفراً. ينبغي أن يساوي المجموع الصحيح حينئذٍ العدد الأول."),
      corrected: 'first = "3"\nsecond = 2\nprint(int(first) + second)',
      expected: "5"
    }
  ]
]);
