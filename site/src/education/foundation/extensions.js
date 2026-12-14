import { pair as p } from "./chapter.js";
export const extensions = {
  "conversion": [
    {
      id: "division",
      title: p("Divide a quantity into groups", "قسّم كمّية إلى مجموعات"),
      lead: p("You have seventeen labels and sheets that hold five each. A calculator gives 3.4. How many full sheets can you use, and how many labels still need a place?", "لديك سبعة عشر ملصقاً وأوراق تتّسع كل منها لخمسة ملصقات. تعطي الآلة الحاسبة 3.4. كم ورقة ستملأ تماماً وكم ملصقاً يتبقّى؟"),
      term: p("Quotient and remainder", "خارج القسمة والباقي"),
      definition: p("For positive whole numbers subtract the group size until another full group no longer fits. The number of subtractions is the whole quotient. What remains is smaller than one group. Python gives you both answers without writing out the subtractions.", "عند التعامل مع أعداد صحيحة موجبة، اطرح حجم المجموعة حتى لا يبقى ما يكفي لمجموعة كاملة. عدد مرات الطرح هو خارج القسمة الصحيح. والباقي أصغر من حجم المجموعة. تعطينا بايثون النتيجتين دون كتابة عمليات الطرح."),
      sections: [
        {
          title: p("Quotient and remainder", "خارج القسمة والباقي"),
          paragraphs: [
            p("For positive whole numbers subtract the group size until another full group no longer fits. The number of subtractions is the whole quotient. What remains is smaller than one group. Python gives you both answers without writing out the subtractions.", "عند التعامل مع أعداد صحيحة موجبة، اطرح حجم المجموعة حتى لا يبقى ما يكفي لمجموعة كاملة. عدد مرات الطرح هو خارج القسمة الصحيح. والباقي أصغر من حجم المجموعة. تعطينا بايثون النتيجتين دون كتابة عمليات الطرح."),
            p("One slash / gives ordinary division, yielding a floating-point number for two integers. Two slashes // round the quotient down. The percent sign % gives the remainder. In this expression it has nothing to do with a percentage.", "تعطي الشرطة المائلة الواحدة / قسمة عادية ناتجها عدد ذو فاصلة عائمة عند قسمة عددين صحيحين. وتقرّب // خارج القسمة إلى الأسفل. أمّا علامة % فتعطي الباقي ولا نحسب بها نسبة مئوية هنا.")
          ]
        },
        {
          title: p("Rebuild the starting amount", "استعد الكمية الأصلية"),
          paragraphs: [
            p("Multiply the complete groups by their size and add the remainder. You should recover the input. This is an independent check whenever you split a total into boxes, pages or units of time.", "اضرب عدد المجموعات الكاملة في السعة ثم أضف الباقي. يُفترض أن تستعيد الكمية الأصلية. يفيد هذا الفحص المستقل عند توزيع كمية على صناديق أو صفحات أو وحدات زمنية.")
          ]
        }
      ],
      examples: [
        {
          title: p("Separate full sheets from loose labels", "افصل الأوراق الممتلئة عن الملصقات الباقية"),
          source: "labels = 17\nfull = labels // 5\nloose = labels % 5\nprint(full, loose)",
          output: "3 2",
          file: "division.py",
          explanation: p("Three full sheets hold fifteen labels. Two labels need a fourth sheet.", "تتّسع ثلاث أوراق كاملة لخمسة عشر ملصقاً. يحتاج ملصقان إلى ورقة رابعة."),
          notes: [
            p("Name the starting quantity.", "سمّ الكمية الابتدائية."),
            p("Count groups of five.", "احسب المجموعات الكاملة من خمسة."),
            p("Save the remainder.", "احتفظ بالباقي."),
            p("Show both answers.", "اعرض الإجابتين.")
          ]
        },
        {
          title: p("Check elapsed seconds", "افحص الثواني المنقضية"),
          source: "seconds = 125\nminutes = seconds // 60\nextra = seconds % 60\nprint(minutes, extra, minutes * 60 + extra)",
          output: "2 5 125",
          file: "division-practice.py",
          explanation: p("Two minutes and five seconds reconstruct the original duration.", "تعيد الدقيقتان والثواني الخمس تكوين المدة الأصلية."),
          notes: [
            p("Start in seconds.", "ابدأ بالثواني."),
            p("One minute holds sixty seconds.", "في الدقيقة ستّون ثانية."),
            p("Keep fewer than sixty seconds.", "احتفظ بأقل من ستّين ثانية."),
            p("Multiply before adding to recover the input.", "اضرب قبل الجمع لاستعادة المدخل.")
          ]
        }
      ],
      mistake: p("Dividing by zero raises ZeroDivisionError. Also remember that // rounds down. For example -3 // 2 gives -2.", "تثير القسمة على صفر ZeroDivisionError. وتذكّر أن // تقرّب نحو الأصغر. فنتيجة -3 // 2 هي -2."),
      guided: p("Try 59, 60 and 61 seconds. Watch the remainder restart at zero.", "جرّب 59 و60 و61 ثانية وراقب عودة الباقي إلى الصفر."),
      independent: p("Split 3665 seconds into hours, minutes and seconds. Reconstruct the original duration.", "قسّم 3665 ثانية إلى ساعات ودقائق وثوانٍ وأعد تكوين المدة الأصلية."),
      help: [
        p("An hour contains 3600 seconds.", "في الساعة 3600 ثانية."),
        p("Compute minutes from what remains after counting hours.", "احسب الدقائق من المتبقّي بعد عدّ الساعات.")
      ],
      summary: p("Use / for a ratio, // for complete groups and % for the remainder.", "استخدم / للنسبة و// للمجموعات الكاملة و% للباقي."),
      original: "learn-operators",
      reference: "https://docs.python.org/3/tutorial/introduction.html"
    }
  ],
  "decisions": [
    {
      id: "logic",
      title: p("Combine conditions and check both boundaries", "اجمع الشروط واختبر الحدّين"),
      lead: p("A desk accepts one through five letters. A test against five alone admits zero. Say what is valid at both ends.", "يقبل المكتب من رسالة واحدة إلى خمس. اختبار الخمسة وحدها يسمح بالصفر. حدّد القيم المقبولة عند الطرفين."),
      term: p("Boolean operations", "العمليات المنطقية"),
      definition: p("For Boolean tests, and requires both to be true. With or one true answer suffices. The word not reverses a truth value. Use spaces around these words. The symbol >= includes equality, as does <= in the opposite direction.", "عند جمع اختبارين منطقيين تتطلّب and تحقّقهما معاً وتكتفي or بتحقّق أحدهما. تعكس not قيمة منطقية. اترك مسافات حول هذه الكلمات. تشمل >= حالة التساوي وكذلك <= في الاتجاه المقابل."),
      sections: [
        {
          title: p("Boolean operations", "العمليات المنطقية"),
          paragraphs: [
            p("For Boolean tests, and requires both to be true. With or one true answer suffices. The word not reverses a truth value. Use spaces around these words. The symbol >= includes equality, as does <= in the opposite direction.", "عند جمع اختبارين منطقيين تتطلّب and تحقّقهما معاً وتكتفي or بتحقّق أحدهما. تعكس not قيمة منطقية. اترك مسافات حول هذه الكلمات. تشمل >= حالة التساوي وكذلك <= في الاتجاه المقابل."),
            p("Python checks the left side first. With and, a false left side decides the result. With or, a true left side decides it. This is short-circuit evaluation. With other kinds of values these operators can return an operand itself. Our comparisons give Boolean values.", "تبدأ بايثون من اليسار. تحسم النتيجة الخاطئة في اليسار عملية and، وتحسم الصحيحة هناك عملية or. يسمّى ذلك التقييم المختصر. قد تعيد العمليتان أحد المعاملين نفسه مع أنواع أخرى. تعطي مقارناتنا قيماً منطقية.")
          ]
        },
        {
          title: p("Order can protect a calculation", "يحمي ترتيب الاختبارات عملية حسابية"),
          paragraphs: [
            p("Before dividing, check that the denominator differs from zero. The operator != asks about inequality. When this test fails, and skips the division. Reversing the parts would attempt division first.", "قبل القسمة افحص اختلاف المقام عن الصفر. تختبر != عدم التساوي. إذا فشل الاختبار تتخطّى and القسمة. عند عكس الترتيب تحاول بايثون إجراء القسمة أولاً.")
          ]
        }
      ],
      examples: [
        {
          title: p("Check an interval", "افحص مجالاً"),
          source: "n = 0\ninside = n >= 1 and n <= 5\nprint(inside, not inside)",
          output: "False True",
          file: "logic.py",
          explanation: p("The lower test fails. The second output answers whether to reject the batch.", "يفشل الحدّ الأدنى. وتجيب النتيجة الثانية عن سؤال رفض الدفعة."),
          notes: [
            p("Choose the value just below the interval.", "اختر القيمة التي تسبق المجال مباشرة."),
            p("Combine both requirements.", "اجمع الشرطين."),
            p("Display acceptance and its opposite.", "اعرض القبول وعكسه.")
          ]
        },
        {
          title: p("Guard a calculation", "احمِ عملية حسابية"),
          source: 'boxes = 0\nif boxes != 0 and 12 / boxes > 2:\n    print("busy")\nelse:\n    print("no alert")',
          output: "no alert",
          file: "logic-practice.py",
          explanation: p("No division occurs. This rule treats missing capacity and a low rate alike. Separate them if the distinction matters.", "لا تجري قسمة. تعامل القاعدة غياب السعة والمعدّل المنخفض بالطريقة نفسها. افصل الحالتين إن كان الفرق مهمّاً."),
          notes: [
            p("Model the absence of boxes.", "مثّل غياب الصناديق."),
            p("Check before dividing.", "تحقّق قبل القسمة."),
            p("Both tests must pass.", "يجب نجاح الاختبارين."),
            p("Either failed test leads here.", "يقود فشل أي اختبار إلى هنا."),
            p("Report no alert.", "أعلن عدم وجود تنبيه.")
          ]
        }
      ],
      mistake: p("Using or for the interval admits every integer. Try a value beyond each end.", "استعمال or في اختبار المجال يقبل كل عدد صحيح. جرّب قيمة خارج كل طرف."),
      guided: p("Try four boxes and then six. Explain why equality changes the branch.", "جرّب أربعة صناديق ثم ستّة. فسّر أثر المساواة على الفرع المختار."),
      independent: p("Warn when a temperature falls below 2 or exceeds 8. Treat the endpoints as normal.", "حذّر إذا انخفضت الحرارة عن 2 أو ارتفعت فوق 8. اعتبر الحدّين طبيعيّين."),
      help: [
        p("Name each reason to warn separately.", "سمّ سببي التحذير بشكل منفصل."),
        p("Test 1, 2, 8 and 9. Each pair must give different answers.", "اختبر 1 و2 و8 و9. يجب أن تختلف إجابتَا كل زوج.")
      ],
      summary: p("Place a prerequisite check before the operation that relies on it. Check both edges of an interval.", "ضع الشرط اللازم قبل العملية التي تعتمد عليه واختبر طرفي المجال."),
      original: "learn-branch",
      reference: "https://docs.python.org/3/tutorial/datastructures.html"
    }
  ],
  "lists": [
    {
      id: "split",
      title: p("Turn a line of text into fields", "حوّل سطراً نصّياً إلى حقول"),
      lead: p("A volunteer typed a name and a district separated by a comma. Different name lengths make a fixed position unreliable. A delimiter is a character chosen to separate fields.", "كتب متطوّع اسماً ومنطقة تفصل بينهما فاصلة. تختلف أطوال الأسماء فلا يصلح موضع ثابت للفصل. الفاصل محرف نختاره ليفصل بين الحقول."),
      term: p("Methods return new text", "طرق تعيد نصّاً جديداً"),
      definition: p("Calling a method uses a dot after the value and parentheses after its name. strip() removes surrounding whitespace by default. It keeps spaces inside a name. A string cannot change in place, so keep the returned text if you need it again.", "نستدعي الطريقة بنقطة بعد القيمة وقوسين بعد اسم الطريقة. تزيل strip() الفراغات المحيطة افتراضياً وتُبقي الفراغات داخل الاسم. لا يتغيّر النص في مكانه فاحتفظ بالنص المُعاد إن احتجته لاحقاً."),
      sections: [
        {
          title: p("Methods return new text", "طرق تعيد نصّاً جديداً"),
          paragraphs: [
            p("Calling a method uses a dot after the value and parentheses after its name. strip() removes surrounding whitespace by default. It keeps spaces inside a name. A string cannot change in place, so keep the returned text if you need it again.", "نستدعي الطريقة بنقطة بعد القيمة وقوسين بعد اسم الطريقة. تزيل strip() الفراغات المحيطة افتراضياً وتُبقي الفراغات داخل الاسم. لا يتغيّر النص في مكانه فاحتفظ بالنص المُعاد إن احتجته لاحقاً."),
            p('The call split(",") cuts at each comma and returns a list. Two consecutive commas preserve an empty field. Calling split() with no separator has a different rule. It groups consecutive whitespace and removes leading and trailing gaps.', 'يقطع الاستدعاء split(",") عند كل فاصلة ويعيد قائمة. تحافظ فاصلتان متتاليتان على حقل فارغ. أمّا split() دون فاصل فتجمع الفراغات المتتالية وتتجاهل ما في البداية والنهاية.')
          ]
        },
        {
          title: p("Separate structure from meaning", "افصل البنية عن المعنى"),
          paragraphs: [
            p("Check the number of fields before selecting an index. Two fields could still be missing a name. Keep the original line to explain a rejected entry. Our rule assumes commas never occur inside names. Quoted spreadsheet data needs a format-aware reader.", "تحقّق من عدد الحقول قبل اختيار فهرس. قد يتكوّن السطر من حقلين مع غياب الاسم. احتفظ بالأصل لتفسير رفض مدخل. نفترض ألا تقع فاصلة داخل الاسم. تحتاج بيانات الجداول ذات الاقتباس إلى قارئ يفهم صيغتها.")
          ]
        }
      ],
      examples: [
        {
          title: p("Clean only the edges", "نظّف الأطراف فقط"),
          source: 'raw = "  Al Noor , North "\nfields = raw.split(",")\nprint(fields[0].strip(), fields[1].strip())',
          output: "Al Noor North",
          file: "split.py",
          explanation: p("The space inside Al Noor survives.", "يبقى الفراغ داخل Al Noor."),
          notes: [
            p("Keep the original line.", "احتفظ بالسطر الأصلي."),
            p("Create two pieces.", "كوّن جزأين."),
            p("Clean each piece separately.", "نظّف كل جزء على حدة.")
          ]
        },
        {
          title: p("Preserve a missing measurement", "احتفظ بموضع القياس المفقود"),
          source: 'row = "8,,5"\nparts = row.split(",")\nprint(len(parts), parts[1] == "")',
          output: "3 True",
          file: "split-practice.py",
          explanation: p("The middle position exists even though its text has length zero.", "الموضع الأوسط موجود رغم أن طول نصّه صفر."),
          notes: [
            p("Two commas enclose no text.", "لا نصّ بين الفاصلتين."),
            p("Retain the empty item.", "أبقِ العنصر الفارغ."),
            p("Two quotes with nothing between them denote an empty string.", "علامتا اقتباس بلا شيء بينهما تمثّلان نصّاً فارغاً.")
          ]
        }
      ],
      mistake: p("Calling raw.strip() once leaves spaces around internal commas. Inspect each field separately.", "استدعاء raw.strip() مرّة يترك الفراغات حول الفواصل الداخلية. افحص كل حقل بمفرده."),
      guided: p("Remove one comma and check the length and second item.", "احذف فاصلة وأعد فحص الطول والعنصر الثاني."),
      independent: p("Accept exactly two fields separated by a vertical bar. Reject missing or whitespace-only fields.", "اقبل حقلين بالضبط يفصلهما خط رأسي. ارفض الحقول المفقودة أو التي لا تحمل إلا فراغات."),
      help: [
        p("Pass the vertical bar in quotes as the separator.", "مرّر الخط الرأسي كفاصل."),
        p("Check length first. Compare each trimmed field with empty text.", "افحص الطول أولاً ثم قارن كل حقل بعد تنظيفه بالنص الفارغ.")
      ],
      summary: p("A delimiter locates fields. A second check determines whether each field is usable.", "يحدّد الفاصل مواضع الحقول ثم يقرّر اختبار آخر صلاحية كل حقل."),
      original: "learn-text",
      reference: "https://docs.python.org/3/library/stdtypes.html"
    }
  ],
  "while": [
    {
      id: "iteration",
      title: p("Find the first match and stop", "اعثر على أول تطابق وتوقّف"),
      lead: p("A batch may contain a marker telling us where to stop. We need its position even when the same marker appears again. A loop lets us decide after each item.", "قد تضمّ الدفعة علامة تحدّد موضع التوقّف. نريد موضعها حتى إن تكرّرت. تمنحنا الحلقة فرصة لاتخاذ قرار بعد كل عنصر."),
      term: p("Indexes and ranges", "الفهارس والمجالات"),
      definition: p("range(stop) describes whole numbers from zero up to but excluding stop. For a list of length three these are 0, 1 and 2. Use items directly when position is irrelevant. When you need both, enumerate(items) supplies a position and an item on each pass.", "يصف range(stop) الأعداد الصحيحة من صفر حتى ما قبل stop. لقائمة طولها ثلاثة تكون 0 و1 و2. استعمل العناصر مباشرة إن لم يهمّك الموضع. عند الحاجة إلى الاثنين تعطي enumerate(items) موضعاً وعنصراً في كل دورة."),
      sections: [
        {
          title: p("Indexes and ranges", "الفهارس والمجالات"),
          paragraphs: [
            p("range(stop) describes whole numbers from zero up to but excluding stop. For a list of length three these are 0, 1 and 2. Use items directly when position is irrelevant. When you need both, enumerate(items) supplies a position and an item on each pass.", "يصف range(stop) الأعداد الصحيحة من صفر حتى ما قبل stop. لقائمة طولها ثلاثة تكون 0 و1 و2. استعمل العناصر مباشرة إن لم يهمّك الموضع. عند الحاجة إلى الاثنين تعطي enumerate(items) موضعاً وعنصراً في كل دورة."),
            p("In for i, item in enumerate(items) the comma separates two names. Python takes the next pair, binds the index to i and the value to item. This is called unpacking. The Tuples lesson explores how pairs are stored.", "في for i, item in enumerate(items) تفصل الفاصلة بين اسمين. تأخذ بايثون الزوج التالي وتربط الفهرس بـ i والقيمة بـ item. نسمّي ذلك فكّ الحزمة. سندرس تخزين الأزواج في درس الصفوف.")
          ]
        },
        {
          title: p("Skip one item or end the search", "تخطَّ عنصراً أو أنهِ البحث"),
          paragraphs: [
            p("continue skips the rest of this pass and asks for the next item. break leaves the nearest enclosing loop immediately. Neither ends the whole program. Choose a missing result before starting so an empty list is handled deliberately.", "تتخطّى continue بقية الدورة الحالية وتطلب العنصر التالي. تخرج break فوراً من أقرب حلقة محيطة. لا تنهي أيّ منهما البرنامج كله. حدّد منذ البداية نتيجة تعبّر عن الغياب كي تعالج القائمة الفارغة عن قصد.")
          ]
        }
      ],
      examples: [
        {
          title: p("Visit every position", "زُر كل موضع"),
          source: 'names = ["A", "", "B"]\nfor i in range(len(names)):\n    if names[i] == "":\n        continue\n    print(i, names[i])',
          output: "0 A\n2 B",
          file: "iteration.py",
          explanation: p("Skipping blanks preserves original numbering.", "يحافظ تخطّي الفراغ على الترقيم الأصلي."),
          notes: [
            p("Keep a gap.", "أبقِ فجوة."),
            p("Request exactly three indexes.", "اطلب ثلاثة فهارس بالضبط."),
            p("Check the indexed text.", "اختبر النص عند الفهرس."),
            p("Skip the print for a gap.", "تخطّ الطباعة عند الفجوة."),
            p("Show the original position.", "اعرض الموضع الأصلي.")
          ]
        },
        {
          title: p("Locate the first stop", "حدّد أول توقّف"),
          source: "found = None\nfor i, value in enumerate([4, 0, 0]):\n    if value == 0:\n        found = i\n        break\nprint(found)",
          output: "1",
          file: "iteration-practice.py",
          explanation: p("None records absence. Zero would be ambiguous because index zero is valid.", "تدلّ None على غياب التطابق. أمّا الصفر فملتبس لأنه فهرس صحيح."),
          notes: [
            p("Start without a result.", "ابدأ بلا نتيجة."),
            p("Read an index and value together.", "اقرأ الفهرس والقيمة معاً."),
            p("Look for the marker.", "ابحث عن العلامة."),
            p("Keep its position.", "احتفظ بموضعها."),
            p("Stop before the next zero.", "توقّف قبل الصفر التالي."),
            p("Report even for empty input.", "اعرض النتيجة حتى للمدخل الفارغ.")
          ]
        }
      ],
      mistake: p("Removing break gives the last match. A one-match test misses the bug.", "حذف break يعطي آخر تطابق. لن يكشف اختبار بتطابق واحد هذا الخطأ."),
      guided: p("Try an empty list and a list starting with zero.", "جرّب قائمة فارغة وأخرى تبدأ بصفر."),
      independent: p("Find the first negative temperature and report its original position, or None if all are nonnegative.", "اعثر على أول درجة حرارة سالبة واعرض موضعها الأصلي أو None إن لم توجد."),
      help: [
        p("Compare with zero and test repeated negatives.", "قارِن بالصفر ثم اختبر قيماً سالبة متكررة."),
        p("For [3, -2, -5] stop before inspecting the third value.", "في [3, -2, -5] توقّف قبل فحص القيمة الثالثة.")
      ],
      summary: p("Use continue for an irrelevant item and break once the question is answered.", "استخدم continue للعنصر غير المهم وbreak حين تجد الإجابة."),
      original: "learn-for",
      reference: "https://docs.python.org/3/tutorial/controlflow.html"
    }
  ],
  "sets": [
    {
      id: "nested",
      title: p("What a copy really keeps", "ماذا تحتفظ به النسخة؟"),
      lead: p("Two desks each have an empty log. After adding a letter to the first, a colleague sees it on both desks. Can the outer list have two positions but only one log?", "لكل مكتب سجلّ فارغ. بعد إضافة رسالة إلى الأوّل يراها زميلك في المكتبين. هل يمكن أن تحتوي القائمة الخارجية على موضعين لكن على سجلّ واحد فقط؟"),
      term: p("An object can refer to another object", "يمكن أن يشير كائن إلى آخر"),
      definition: p("A list can hold other lists. Think of a position as pointing at its item. In rows[0][1] the first brackets select a row. Only then do the next brackets select a value inside that row. Counting positions does not count distinct objects.", "يمكن أن تضم القائمة قوائم أخرى. تخيّل كل موضع يشير إلى عنصره. في rows[0][1] يختار القوسان الأولان صفّاً ثم يختار القوسان التاليان قيمة داخله. عدد المواضع لا يكشف عدد الكائنات المختلفة."),
      sections: [
        {
          title: p("An object can refer to another object", "يمكن أن يشير كائن إلى آخر"),
          paragraphs: [
            p("A list can hold other lists. Think of a position as pointing at its item. In rows[0][1] the first brackets select a row. Only then do the next brackets select a value inside that row. Counting positions does not count distinct objects.", "يمكن أن تضم القائمة قوائم أخرى. تخيّل كل موضع يشير إلى عنصره. في rows[0][1] يختار القوسان الأولان صفّاً ثم يختار القوسان التاليان قيمة داخله. عدد المواضع لا يكشف عدد الكائنات المختلفة."),
            p("The operator is asks whether two expressions refer to the very same object. The operator == asks whether their values compare equal. Two empty lists compare equal even though appending to one need not affect the other.", "تسأل is هل يشير تعبيران إلى الكائن ذاته. أما == فتختبر تساوي القيم. تتساوى قائمتان فارغتان حتى لو لم تؤثّر الإضافة إلى إحداهما في الأخرى.")
          ]
        },
        {
          title: p("Follow each arrow before editing", "تتبّع كل سهم قبل التعديل"),
          paragraphs: [
            p("A slice of the outer list makes a shallow copy. It creates new positions containing references to the same rows. For a table whose rows contain only numbers, copying every row gives independent rows. Deeper nesting would need a separate decision at each level.", "تُنشئ شريحة القائمة الخارجية نسخة سطحية. تنشأ مواضع جديدة تشير إلى الصفوف نفسها. لجدول تحوي صفوفه أعداداً فقط يكفي نسخ كل صف لاستقلال الصفوف. يحتاج التداخل الأعمق إلى قرار عند كل مستوى.")
          ]
        }
      ],
      examples: [
        {
          title: p("Two references to one log", "مرجعان لسجلّ واحد"),
          source: "log = []\nrows = [log, log]\nrows[0].append(7)\nprint(rows, rows[0] is rows[1])",
          output: "[[7], [7]] True",
          file: "nested.py",
          explanation: p("There was only one append. Both positions expose its effect.", "حدثت إضافة واحدة وأظهر الموضعان أثرها."),
          notes: [
            p("Create one log.", "أنشئ سجلّاً واحداً."),
            p("Use that object twice.", "استعمل الكائن مرتين."),
            p("Reach the shared object through position zero.", "صِل إلى الكائن المشترك عبر الموضع صفر."),
            p("Show values and identity together.", "اعرض القيم وتطابق الهوية معاً.")
          ]
        },
        {
          title: p("Preserve original readings", "احفظ القراءات الأصلية"),
          source: "table = [[2], [3]]\ncopy = []\nfor row in table:\n    copy.append(row[:])\ncopy[0][0] = 9\nprint(table, copy)",
          output: "[[2], [3]] [[9], [3]]",
          file: "nested-practice.py",
          explanation: p("The outer list and each row now have independent storage for their positions.", "بات لكل من القائمة الخارجية والصفوف مواضع مستقلة."),
          notes: [
            p("Start with two distinct rows.", "ابدأ بصفّين مختلفين."),
            p("Prepare a destination.", "جهّز وجهة."),
            p("Select one row at a time.", "اختر صفّاً في كل مرة."),
            p("Add a shallow copy of this row.", "أضف نسخة سطحية من هذا الصف."),
            p("Replace the first number in the first copied row.", "استبدل أوّل عدد في الصف المنسوخ الأوّل."),
            p("Compare the two tables.", "قارن الجدولين.")
          ]
        }
      ],
      mistake: p("An equality check immediately after copying cannot show whether two rows are shared. Test identity or edit a disposable copy.", "لا يكشف فحص التساوي بعد النسخ مباشرةً مشاركة الصفوف. افحص الهوية أو عدّل نسخة تجريبية."),
      guided: p("Append row without slicing and explain the change in table.", "أضف row دون اقتطاع وفسّر التغيّر في table."),
      independent: p("Build three independent empty logs. Add an item only to the middle one and demonstrate isolation.", "أنشئ ثلاثة سجلّات فارغة مستقلة. أضف عنصراً للأوسط فقط وأثبت الاستقلال."),
      help: [
        p("Evaluate [] separately for each new log.", "قيّم [] لكل سجلّ جديد على حدة."),
        p("Compare the lengths before and after editing the middle log.", "قارن الأطوال قبل تعديل السجلّ الأوسط وبعده.")
      ],
      summary: p("Copy the level that you intend to change. Equality alone cannot establish independence.", "انسخ المستوى الذي ستعدّله. لا يكفي التساوي وحده لإثبات الاستقلال."),
      original: "learn-list",
      reference: "https://docs.python.org/3/tutorial/datastructures.html"
    }
  ],
  "scope": [
    {
      id: "arguments",
      title: p("Design a function people can call correctly", "صمّم دالة يسهل استدعاؤها بشكل صحيح"),
      lead: p("When both arguments are numbers it is easy to reverse their meanings. A clear calling convention makes a function usable without reading its body.", "عندما تكون الوسيطتان عددين يسهل عكس المعنيين. تجعل طريقة الاستدعاء الواضحة الدالة قابلة للاستعمال دون قراءة جسمها."),
      term: p("Positional and keyword arguments", "الوسائط الموضعية والمسمّاة"),
      definition: p("An ordinary argument goes to the next parameter by position. A keyword argument spells out its destination with a name and = inside the call. This does not assign a variable in the caller. Positional arguments come first.", "ترتبط الوسيطة العادية بالمعامل التالي حسب موقعها. تحدّد الوسيطة المسمّاة وجهتها باسم ثم = داخل الاستدعاء. لا يُسنِد ذلك متغيّراً عند المستدعي. تسبق الوسائط الموضعية الوسائط المسمّاة."),
      sections: [
        {
          title: p("Positional and keyword arguments", "الوسائط الموضعية والمسمّاة"),
          paragraphs: [
            p("An ordinary argument goes to the next parameter by position. A keyword argument spells out its destination with a name and = inside the call. This does not assign a variable in the caller. Positional arguments come first.", "ترتبط الوسيطة العادية بالمعامل التالي حسب موقعها. تحدّد الوسيطة المسمّاة وجهتها باسم ثم = داخل الاستدعاء. لا يُسنِد ذلك متغيّراً عند المستدعي. تسبق الوسائط الموضعية الوسائط المسمّاة."),
            p("In a definition, = supplies a default for an omitted argument. Define required parameters first. Python evaluates each default when it executes the definition. The same default object can therefore be reused across calls.", "في التعريف تعطي = قيمة افتراضية لوسيطة محذوفة. ابدأ بالمعاملات المطلوبة. تقيّم بايثون كل قيمة افتراضية عند تنفيذ التعريف، لذا قد تعيد استعمال الكائن نفسه بين الاستدعاءات.")
          ]
        },
        {
          title: p("Give a new caller a fresh list", "امنح كل مستدعٍ جديد قائمة مستقلة"),
          paragraphs: [
            p("Use None to mean that no list was supplied. Test with is None and construct the list inside the call. An explicitly supplied empty list is a real destination and should receive the item.", "استخدم None للدلالة على عدم تمرير قائمة. اختبر باستخدام is None وأنشئ القائمة داخل الاستدعاء. القائمة الفارغة الممرّرة عمداً وجهة حقيقية ينبغي أن تستقبل العنصر.")
          ]
        }
      ],
      examples: [
        {
          title: p("Name a unit size", "سمّ حجم الوحدة"),
          source: "def places(rows, width=4):\n    return rows * width\nprint(places(3), places(width=2, rows=3))",
          output: "12 6",
          file: "arguments.py",
          explanation: p("Keyword order can change when each destination is explicit.", "يمكن تغيير ترتيب الوسائط المسمّاة لأن الوجهة صريحة."),
          notes: [
            p("Make only width optional.", "اجعل width وحده اختيارياً."),
            p("Compute using this call’s bindings.", "احسب بارتباطات الاستدعاء الحالي."),
            p("Compare the default with an explicit width.", "قارن القيمة الافتراضية بعرض محدّد.")
          ]
        },
        {
          title: p("Separate two reports", "افصل تقريرين"),
          source: "def record(value, log=None):\n    if log is None:\n        log = []\n    log.append(value)\n    return log\nprint(record(2), record(3))",
          output: "[2] [3]",
          file: "arguments-practice.py",
          explanation: p("Both omitted arguments take the creation path independently.", "يؤدّي حذف الوسيطة إلى إنشاء قائمة في كل استدعاء مستقل."),
          notes: [
            p("Use a distinct marker for absence.", "استخدم علامة واضحة للغياب."),
            p("Check identity before creating anything.", "افحص الهوية قبل إنشاء أي شيء."),
            p("Allocate one fresh list here.", "أنشئ هنا قائمة جديدة."),
            p("Append to the selected destination.", "أضف إلى الوجهة المختارة."),
            p("Return its reference.", "أعد مرجعها."),
            p("Observe two separate results.", "لاحظ نتيجتين مستقلّتين.")
          ]
        }
      ],
      mistake: p("A default of [] shares the same list when you omit log. The second call can even change the first result before print displays either.", "تؤدّي القيمة الافتراضية [] إلى مشاركة القائمة عند حذف log. قد يغيّر الاستدعاء الثاني نتيجة الأول قبل طباعة أيّ منهما."),
      guided: p("Supply one named log twice and compare it with two omitted logs.", "مرّر قائمة واحدة باسمها مرتين وقارنها بحذف الوسيطة مرتين."),
      independent: p("Design a function that returns a pair of quantity and unit with a default unit of items.", "صمّم دالة تعيد زوج الكمية والوحدة مع جعل items الوحدة الافتراضية."),
      help: [
        p("Decide which argument a caller must supply.", "حدّد الوسيطة التي يجب على المستدعي تمريرها."),
        p("Return the pair. Leave printing to the caller and test a keyword override.", "أعد الزوج واترك الطباعة للمستدعي واختبر تغيير الوحدة باسمها.")
      ],
      summary: p("A default expresses a choice about sharing and omission. Test a second call, not just the first.", "تحدّد القيمة الافتراضية سلوك الحذف والمشاركة. اختبر استدعاءً ثانياً بعد الأوّل."),
      original: "learn-function",
      reference: "https://docs.python.org/3/tutorial/controlflow.html"
    }
  ],
  "modules": [
    {
      id: "imports",
      title: p("Separate reusable code from an entry point", "افصل الشيفرة القابلة لإعادة الاستخدام عن نقطة البدء"),
      lead: p("A colleague wants to reuse your counting function. Importing the file should give them the function without printing yesterday’s demonstration.", "يريد زميلك استعمال دالة العدّ التي كتبتها. ينبغي أن يمنحه استيراد الملف الدالة دون طباعة مثال الأمس."),
      term: p("What an import binds", "ماذا يربط الاستيراد؟"),
      definition: p("A module has a namespace, a collection of names it owns. import math creates a name for the module. from math import ceil instead binds a selected name in your file. Both can reach the same function. Qualifying a call with its module makes the source of a common name visible.", "للوحدة نطاق أسماء يضم الأسماء التي تملكها. تنشئ import math اسماً للوحدة. وتربط from math import ceil اسماً مختاراً في ملفّك. يمكن للطريقتين الوصول إلى الدالة نفسها. كتابة اسم الوحدة مع الاستدعاء توضّح مصدر الاسم الشائع."),
      sections: [
        {
          title: p("What an import binds", "ماذا يربط الاستيراد؟"),
          paragraphs: [
            p("A module has a namespace, a collection of names it owns. import math creates a name for the module. from math import ceil instead binds a selected name in your file. Both can reach the same function. Qualifying a call with its module makes the source of a common name visible.", "للوحدة نطاق أسماء يضم الأسماء التي تملكها. تنشئ import math اسماً للوحدة. وتربط from math import ceil اسماً مختاراً في ملفّك. يمكن للطريقتين الوصول إلى الدالة نفسها. كتابة اسم الوحدة مع الاستدعاء توضّح مصدر الاسم الشائع."),
            p("On a first ordinary import Python runs the module’s top-level code. Defining a function makes it available. A print outside a function runs immediately. Later imports normally reuse the loaded module within that interpreter.", "عند أول استيراد عادي تنفّذ بايثون شيفرة المستوى الخارجي للوحدة. يتيح تعريف الدالة استعمالها، وتعمل الطباعة خارج الدالة فوراً. تعيد الاستيرادات اللاحقة عادةً استعمال الوحدة المحمّلة في المفسّر نفسه.")
          ]
        },
        {
          title: p("Choose when to demonstrate", "اختر متى تعرض المثال"),
          paragraphs: [
            p('Python sets __name__ to "__main__" for a directly run script. A normally imported file receives its module name instead. A conditional around the demonstration keeps it separate from the definitions. Each name has two underscores at each end.', 'تضبط بايثون __name__ على "__main__" للبرنامج المشغّل مباشرة. ويحصل الملف المستورد عادةً على اسم وحدته. يفصل شرط حول المثال بين العرض والتعريفات. تحيط بكل اسم شرطتان سفليتان من كل جانب.')
          ]
        }
      ],
      examples: [
        {
          title: p("Two paths to a function", "طريقان إلى دالة"),
          source: "import math\nfrom math import ceil\nprint(ceil is math.ceil)",
          output: "True",
          file: "imports.py",
          explanation: p("Both lookups refer to a single function object here.", "يصل البحثان هنا إلى كائن دالة واحد."),
          notes: [
            p("Bind a module.", "اربط الوحدة باسمها."),
            p("Bind one of its operations.", "اربط إحدى عملياتها باسم مباشر."),
            p("Compare identity without calling ceil.", "قارن الهوية دون استدعاء ceil.")
          ]
        },
        {
          title: p("Run a demonstration deliberately", "شغّل المثال عن قصد"),
          source: 'def sheets(n):\n    return (n + 4) // 5\nif __name__ == "__main__":\n    print(sheets(6))',
          output: "2",
          file: "imports-practice.py",
          explanation: p("For nonnegative integers, adding four pushes each incomplete group into the next block of five. A full group stays in its block.", "للأعداد الصحيحة غير السالبة ينقل جمع أربعة كل مجموعة ناقصة إلى الخماسية التالية. تبقى المجموعة الكاملة في خماسيّتها."),
          notes: [
            p("Define the reusable rule.", "عرّف القاعدة القابلة لإعادة الاستعمال."),
            p("Count even a partly filled sheet.", "احسب الورقة الممتلئة جزئياً أيضاً."),
            p("Check how this file was started.", "افحص كيفية بدء الملف."),
            p("Display only in direct use.", "اعرض عند التشغيل المباشر فقط.")
          ]
        }
      ],
      mistake: p("Naming your own file math.py may hide the module you intended. Choose a distinct file name.", "قد تحجب تسمية ملفّك math.py الوحدة المقصودة. اختر اسماً مختلفاً."),
      guided: p("Check sheet counts for zero, five and six labels.", "اختبر عدد الأوراق لصفر وخمسة وستّة ملصقات."),
      independent: p("Separate a temperature conversion function from its demonstration. State what should happen on import.", "افصل دالة تحويل الحرارة عن مثالها. حدّد ما ينبغي حدوثه عند الاستيراد."),
      help: [
        p("Leave the definition outside the condition.", "اترك التعريف خارج الشرط."),
        p("Keep all display calls inside the guard. The IDE pilot uses a single file. Test a real import separately in a trusted local project.", "ضع أوامر العرض داخل الشرط. يعمل المحرّر التجريبي بملف واحد. اختبر الاستيراد الفعلي في مشروع محلي موثوق منفصل.")
      ],
      summary: p("Importing a module executes its outer code. Keep reusable definitions independent of the demonstration.", "ينفّذ الاستيراد الشيفرة الخارجية للوحدة. افصل التعريفات عن المثال."),
      original: "learn-module",
      reference: "https://docs.python.org/3/tutorial/modules.html"
    }
  ],
  "files": [
    {
      id: "stream",
      title: p("Write, rewind and read a report", "اكتب تقريراً وأعد قراءته من البداية"),
      lead: p("A program writes a result and immediately reads an empty string. Before blaming missing data, locate the next read position.", "يكتب برنامج نتيجة ثم يقرأ نصّاً فارغاً على الفور. قبل أن تفترض ضياع البيانات، حدّد موضع القراءة التالية."),
      term: p("Position is part of the state", "الموضع جزء من الحالة"),
      definition: p("A stream has contents and a current position. In StringIO a successful write returns the number of characters written and advances the position. At the end of the stream there are no characters left for read. seek(0) moves back to the beginning without deleting anything.", "للدفق محتوى وموضع حالي. تعيد عملية write الناجحة في StringIO عدد المحارف المكتوبة وتقدّم الموضع. لا تبقى في نهاية الدفق محارف تقرؤها read. تعيد seek(0) الموضع إلى البداية دون حذف شيء."),
      sections: [
        {
          title: p("Position is part of the state", "الموضع جزء من الحالة"),
          paragraphs: [
            p("A stream has contents and a current position. In StringIO a successful write returns the number of characters written and advances the position. At the end of the stream there are no characters left for read. seek(0) moves back to the beginning without deleting anything.", "للدفق محتوى وموضع حالي. تعيد عملية write الناجحة في StringIO عدد المحارف المكتوبة وتقدّم الموضع. لا تبقى في نهاية الدفق محارف تقرؤها read. تعيد seek(0) الموضع إلى البداية دون حذف شيء."),
            p("readline() returns one line, keeping a trailing line break when present. A blank line can therefore contain one character. The empty string signals end of input when reading without a size limit.", "تعيد readline() سطراً واحداً وتُبقي محرف نهاية السطر إن وُجد. لذلك قد يحوي السطر الخالي محرفاً واحداً. يدلّ النص الفارغ على نهاية المدخل عند القراءة دون حدّ للحجم.")
          ]
        },
        {
          title: p("Move from memory to a real file carefully", "انتقل بحذر من الذاكرة إلى ملف حقيقي"),
          paragraphs: [
            p('The examples use memory. For a new disposable report in your own local folder, open("summary.txt", "x", encoding="utf-8") requests exclusive creation. Existing files cause FileExistsError. By contrast mode w truncates an existing file. Close the writer before reopening with r. A working memory example cannot establish permissions or disk space.', 'تعمل الأمثلة في الذاكرة. لإنشاء تقرير تجريبي جديد في مجلّدك المحلي يطلب open("summary.txt", "x", encoding="utf-8") إنشاءً حصرياً. يثير وجود الملف مسبقاً FileExistsError. أمّا النمط w فيفرّغ الملف الموجود. أغلق الكاتب قبل إعادة الفتح باستخدام r. لا يثبت نجاح مثال الذاكرة توافر الأذونات أو مساحة القرص.')
          ]
        }
      ],
      examples: [
        {
          title: p("Recover a just-written message", "استعد رسالة كُتبت للتو"),
          source: 'import io\nwith io.StringIO() as report:\n    print(report.write("OK"))\n    print(len(report.read()))\n    report.seek(0)\n    print(report.read())',
          output: "2\n0\nOK",
          file: "stream.py",
          explanation: p("Zero counts unread characters at the end. Both characters still exist.", "الصفر عدد المحارف المتبقية عند النهاية. ما زال المحرفان موجودين."),
          notes: [
            p("Load memory streams.", "حمّل أدوات الدفق."),
            p("Start with no text.", "ابدأ بلا نص."),
            p("Write two characters and display the count.", "اكتب محرفين واعرض العدد."),
            p("Read from the current end.", "اقرأ من النهاية الحالية."),
            p("Return to the start.", "عُد للبداية."),
            p("Read the complete message.", "اقرأ الرسالة كاملة.")
          ]
        },
        {
          title: p("Distinguish a blank line from the end", "ميّز السطر الخالي من النهاية"),
          source: 'import io\nwith io.StringIO("A\\n\\n") as log:\n    for i in range(3):\n        print(i, len(log.readline()))',
          output: "0 2\n1 1\n2 0",
          file: "stream-practice.py",
          explanation: p("The first line includes A and a line break. The second contains just the break. The third request reaches the end.", "يحوي السطر الأول A ونهاية سطر. يضم الثاني نهاية فقط. يبلغ الطلب الثالث نهاية الدفق."),
          notes: [
            p("Import the module.", "استورد الوحدة."),
            p("Prepare two lines.", "جهّز سطرين."),
            p("Make three numbered requests.", "أجرِ ثلاث قراءات مرقّمة."),
            p("Show the length of each returned string.", "أظهر طول كل نص مُعاد.")
          ]
        }
      ],
      mistake: p("Rewinding and writing over the start of a longer text leaves its old tail. Use a fresh stream for a replacement report.", "الكتابة فوق بداية نص أطول بعد إرجاع الموضع تترك ذيله القديم. استخدم دفقاً جديداً لتقرير بديل."),
      guided: p("Write ABC, seek to zero, write X and inspect the result from the beginning.", "اكتب ABC ثم عُد للصفر واكتب X وافحص النتيجة من البداية."),
      independent: p("Write two lines to an in-memory report, read them back and count nonblank lines.", "اكتب سطرين في تقرير بالذاكرة وأعد قراءتهما واحسب الأسطر غير الخالية."),
      help: [
        p("Move back to zero before iterating.", "عُد للصفر قبل التكرار."),
        p("Check each stripped line separately. Keep the original if its spacing matters.", "افحص كل سطر بعد إزالة الفراغات. احتفظ بالأصل إذا كان التباعد مهماً.")
      ],
      summary: p("A stream position describes what comes next. It does not measure all stored content.", "يصف موضع الدفق ما سيأتي ولا يقيس كل المحتوى المحفوظ."),
      original: "learn-file",
      reference: "https://docs.python.org/3/library/io.html"
    }
  ],
  "objects": [
    {
      id: "methods",
      title: p("Keep an object’s rules in one place", "اجمع قواعد الكائن في مكان واحد"),
      lead: p("A tray may hold at most two envelopes. A caller needs to know whether the last attempt succeeded. A rejected attempt must leave the count unchanged.", "لا تتّسع الصينية لأكثر من ظرفين. يحتاج المستدعي إلى معرفة نجاح المحاولة الأخيرة. ويجب ألا يغيّر الرفض العدد."),
      term: p("State and a rule that must stay true", "الحالة وقاعدة يجب أن تبقى صحيحة"),
      definition: p("An invariant is a statement that must hold at each agreed checkpoint. After construction and after every public operation, a tray’s count should lie between zero and its capacity. The constructor establishes the rule. Each method must preserve it.", "الثابت المنطقي شرط يجب تحقّقه عند نقاط محدّدة. بعد إنشاء الصينية وبعد كل عملية متاحة للمستدعي ينبغي أن يبقى العدد بين الصفر والسعة. تُنشئ التهيئة الحالة السليمة وعلى كل طريقة الحفاظ عليها."),
      sections: [
        {
          title: p("State and a rule that must stay true", "الحالة وقاعدة يجب أن تبقى صحيحة"),
          paragraphs: [
            p("An invariant is a statement that must hold at each agreed checkpoint. After construction and after every public operation, a tray’s count should lie between zero and its capacity. The constructor establishes the rule. Each method must preserve it.", "الثابت المنطقي شرط يجب تحقّقه عند نقاط محدّدة. بعد إنشاء الصينية وبعد كل عملية متاحة للمستدعي ينبغي أن يبقى العدد بين الصفر والسعة. تُنشئ التهيئة الحالة السليمة وعلى كل طريقة الحفاظ عليها."),
            p("A method receives the object through self. It can read current attributes, decide whether a change is allowed, then return a Boolean telling the caller what happened. Check before changing state to avoid undoing a partial operation.", "تستقبل الطريقة الكائن عبر self. تقرأ السمات الحالية وتقرّر جواز التعديل ثم تعيد قيمة منطقية تخبر المستدعي بالنتيجة. افحص قبل التعديل لتتجنب التراجع عن عملية جزئية.")
          ]
        },
        {
          title: p("Decide who owns a collection", "حدّد من يملك المجموعة"),
          paragraphs: [
            p("An attribute assigned to self in __init__ is initialized for each object. A list assigned directly in a class body is initially shared through the class. Put per-tray data inside the initializer. Our simple classes trust callers not to overwrite attributes directly.", "تُهيّأ السمة المسندة إلى self داخل __init__ لكل كائن. أمّا القائمة المسندة مباشرة داخل جسم الصنف فتكون مشتركة مبدئياً عبره. ضع بيانات كل صينية داخل التهيئة. تفترض أصنافنا البسيطة ألا يستبدل المستدعي السمات مباشرة.")
          ]
        }
      ],
      examples: [
        {
          title: p("Keep distinct logs", "احتفظ بسجلّات مستقلة"),
          source: "class Log:\n    def __init__(self):\n        self.items = []\na = Log()\nb = Log()\na.items.append(1)\nprint(a.items, b.items)",
          output: "[1] []",
          file: "methods.py",
          explanation: p("Two evaluations of [] produce separate lists.", "يُنتج تقييم [] مرّتين قائمتين مستقلّتين."),
          notes: [
            p("Define a log.", "عرّف سجلّاً."),
            p("Initialize one instance.", "هيّئ نسخة واحدة."),
            p("Create a list here.", "أنشئ قائمة هنا."),
            p("Make a first log.", "أنشئ السجل الأول."),
            p("Make another.", "أنشئ الآخر."),
            p("Write only to a.", "اكتب في a فقط."),
            p("Compare both logs.", "قارن السجلّين.")
          ]
        },
        {
          title: p("Reject a third item", "ارفض العنصر الثالث"),
          source: "class Tray:\n    def __init__(self):\n        self.count = 0\n    def accept(self):\n        if self.count >= 2:\n            return False\n        self.count = self.count + 1\n        return True\ntray = Tray()\nfor i in range(3):\n    print(tray.accept(), tray.count)",
          output: "True 1\nTrue 2\nFalse 2",
          file: "methods-practice.py",
          explanation: p("Python evaluates the arguments left to right. The displayed count is the state after each attempt.", "تقيّم بايثون الوسائط من اليسار لليمين. يُعرض العدد بعد كل محاولة."),
          notes: [
            p("Define a tray.", "عرّف الصينية."),
            p("Initialize a fresh tray.", "هيّئ صينية جديدة."),
            p("Set the initial count.", "اضبط العدد الابتدائي."),
            p("Define one attempt.", "عرّف محاولة واحدة."),
            p("Check the limit.", "افحص الحدّ."),
            p("Return without changing the object.", "عُد دون تعديل الكائن."),
            p("Record the accepted item.", "سجّل العنصر المقبول."),
            p("Confirm success.", "أكّد النجاح."),
            p("Make one instance.", "أنشئ نسخة واحدة."),
            p("Attempt three deliveries.", "جرّب ثلاث عمليات تسليم."),
            p("Read the result and the new count.", "اقرأ النتيجة والعدد الجديد.")
          ]
        }
      ],
      mistake: p("Moving Tray() into the loop creates three fresh trays. No attempt would test a full tray.", "نقل Tray() إلى داخل الحلقة يُنشئ ثلاث صوانٍ جديدة. لن تختبر أي محاولة صينية ممتلئة."),
      guided: p("Try capacity one. Which two attempts fail?", "جرّب سعة واحد. أي محاولتين تفشلان؟"),
      independent: p("Add a remove method. It must reject an empty tray and never produce a negative count.", "أضف طريقة remove ترفض السحب من صينية فارغة ولا تُنتج عدداً سالباً."),
      help: [
        p("Write an early return for the empty case.", "اكتب عودة مبكرة للحالة الفارغة."),
        p("Compare the count before and after two removals from a tray holding one item.", "قارن العدد قبل محاولتي سحب وبعدهما من صينية فيها عنصر واحد.")
      ],
      summary: p("Check the return value and the resulting state. A rejection must preserve both the rule and the previous count.", "افحص النتيجة والحالة اللاحقة. يجب أن يحافظ الرفض على القاعدة والعدد السابق."),
      original: "learn-object",
      reference: "https://docs.python.org/3/tutorial/classes.html"
    }
  ],
  "bytes": [
    {
      id: "masks",
      title: p("Read and change one bit", "اقرأ بتّاً واحداً وغيّره"),
      lead: p("A device stores several independent yes-or-no indicators in one byte. Its lowest bit says ready. Bit two says the reading has been checked. We must change one indicator without disturbing its neighbors.", "يخزّن جهاز مؤشّرات مستقلة بنعم أو لا في بايت واحد. يدلّ البت الأدنى على الجاهزية والبت رقم اثنين على مراجعة القراءة. نريد تغيير مؤشّر دون التأثير في جيرانه."),
      term: p("Bit positions and masks", "مواضع البتّات والأقنعة"),
      definition: p("Count positions from the right starting at zero. Their weights are 1, 2, 4, 8 and so on. The prefix 0b starts a binary integer literal. Thus 0b0101 has the weights four and one, giving five. A mask selects positions by putting ones there.", "عُدّ المواضع من اليمين بدءاً بالصفر. أوزانها 1 و2 و4 و8 وهكذا. تبدأ البادئة 0b كتابة عدد بالنظام الثنائي. يحمل 0b0101 وزني أربعة وواحد فيساوي خمسة. يحدّد القناع مواضع بوضع واحد فيها."),
      sections: [
        {
          title: p("Bit positions and masks", "مواضع البتّات والأقنعة"),
          paragraphs: [
            p("Count positions from the right starting at zero. Their weights are 1, 2, 4, 8 and so on. The prefix 0b starts a binary integer literal. Thus 0b0101 has the weights four and one, giving five. A mask selects positions by putting ones there.", "عُدّ المواضع من اليمين بدءاً بالصفر. أوزانها 1 و2 و4 و8 وهكذا. تبدأ البادئة 0b كتابة عدد بالنظام الثنائي. يحمل 0b0101 وزني أربعة وواحد فيساوي خمسة. يحدّد القناع مواضع بوضع واحد فيها."),
            p("The bitwise AND symbol & keeps a one where both input bits are one. Bitwise OR, written as a vertical bar, keeps a one wherever either bit is one. These operations combine corresponding positions in integers. They do different work from the logical words and and or.", "تُبقي عملية AND البتّية & الواحد حيث يتساوى البتّان في الواحد. وتضع OR البتّية التي نرمز لها بخط رأسي واحداً حيث يوجد واحد في أيّ المدخلين. تعمل العمليتان على المواضع المتقابلة في الأعداد، بخلاف الكلمتين المنطقيتين and وor.")
          ]
        },
        {
          title: p("Build a mask from a position", "ابنِ قناعاً من موضع"),
          paragraphs: [
            p("Shifting one left by two positions, written 1 << 2, gives four. Write the mask separately so the bit number is easy to review. These examples restrict inputs to a single unsigned byte. Python integers do not automatically wrap to eight bits.", "تؤدّي إزاحة الواحد يساراً موضعين، أي 1 << 2، إلى أربعة. اكتب القناع منفصلاً لتسهيل مراجعة رقم البتّ. نحصر المدخلات هنا في بايت واحد غير موقّع. لا تلتفّ أعداد بايثون تلقائياً عند ثمانية بتّات.")
          ]
        }
      ],
      examples: [
        {
          title: p("Check a flag", "افحص علماً"),
          source: "status = 0b0101\nmask = 1 << 2\nprint(status & mask, (status & mask) != 0)",
          output: "4 True",
          file: "masks.py",
          explanation: p("The isolated value retains its weight. A nonzero comparison turns it into a Boolean.", "تحتفظ القيمة المعزولة بوزنها. تحوّلها المقارنة بالصفر إلى قيمة منطقية."),
          notes: [
            p("Set bits two and zero.", "اضبط البتّين الثاني والصفر."),
            p("Choose bit two.", "اختر البت الثاني."),
            p("Display the weight and its presence.", "اعرض الوزن ووجوده.")
          ]
        },
        {
          title: p("Set the ready bit twice", "اضبط بتّ الجاهزية مرتين"),
          source: "status = 4\nready = status | 1\nprint(ready, ready | 1)",
          output: "5 5",
          file: "masks-practice.py",
          explanation: p("Repeating this operation preserves a bit that was already set.", "يُبقي التكرار البتّ المضبوط على حاله."),
          notes: [
            p("Begin with only bit two set.", "ابدأ بالبت الثاني وحده."),
            p("Include bit zero.", "أضف البت صفر."),
            p("Repeat and compare.", "كرّر وقارن.")
          ]
        }
      ],
      mistake: p("Adding one twice changes another bit. Setting a flag is different from incrementing a count.", "تغيّر إضافة واحد مرتين بتّاً آخر. يختلف ضبط علم عن زيادة عدّاد."),
      guided: p("Test the first example with 1 and 4.", "اختبر المثال الأوّل بالقيمتين 1 و4."),
      independent: p("Report positions of all set bits in an unsigned byte.", "اعرض مواضع البتّات المضبوطة في بايت غير موقّع."),
      help: [
        p("Visit range(8) in increasing order.", "تتبّع range(8) تصاعدياً."),
        p("For each index build a new mask and compare the result with zero.", "ابنِ قناعاً لكل فهرس وقارن الناتج بالصفر.")
      ],
      summary: p("A mask selects positions. Bit weights determine the numeric result.", "يختار القناع المواضع وتحدّد أوزان البتّات النتيجة العددية."),
      original: "learn-py-octets",
      reference: "https://docs.python.org/3/library/stdtypes.html"
    },
    {
      id: "encoding",
      title: p("Text on one side, bytes on the other", "النص من جهة والبايتات من جهة أخرى"),
      lead: p("An Arabic message may fit the character count of a field and exceed its byte capacity. Which length does the format specify?", "قد تناسب رسالة عربية عدد محارف حقل وتتجاوز سعته بالبايتات. أي طول تحدّده الصيغة؟"),
      term: p("Encoding and decoding", "الترميز وفكّه"),
      definition: p("Unicode assigns numbers called code points to text elements. Python measures a string in code points. A visible symbol may combine several of them. UTF-8 is a rule for writing each code point as one to four bytes.", "يخصّص يونيكود أرقاماً تسمّى نقاطاً رمزية لعناصر النص. تقيس بايثون النص بعدد نقاطه الرمزية. قد يجمع رمز مرئي واحد عدّة نقاط. يحدّد UTF-8 طريقة كتابة كل نقطة ببايت واحد إلى أربعة بايتات."),
      sections: [
        {
          title: p("Encoding and decoding", "الترميز وفكّه"),
          paragraphs: [
            p("Unicode assigns numbers called code points to text elements. Python measures a string in code points. A visible symbol may combine several of them. UTF-8 is a rule for writing each code point as one to four bytes.", "يخصّص يونيكود أرقاماً تسمّى نقاطاً رمزية لعناصر النص. تقيس بايثون النص بعدد نقاطه الرمزية. قد يجمع رمز مرئي واحد عدّة نقاط. يحدّد UTF-8 طريقة كتابة كل نقطة ببايت واحد إلى أربعة بايتات."),
            p("Use encode on a string to produce bytes. Use decode on bytes to reconstruct text with the agreed encoding. A pair of hexadecimal digits displays one byte, using digits 0 to 9 followed by a through f for ten through fifteen. The method hex returns that display as text.", "استعمل encode على نص لإنتاج بايتات وdecode على البايتات لاستعادة النص بالترميز المتّفق عليه. يمثّل كل زوج خانات ستّ عشرية بايتاً واحداً، بالأرقام من 0 إلى 9 ثم الحروف a إلى f للعشرة حتى الخمسة عشر. تعيد الطريقة hex هذا العرض نصّاً.")
          ]
        },
        {
          title: p("A byte boundary may split a letter", "قد يفصل حدّ البايتات أجزاء الحرف"),
          paragraphs: [
            p("Slicing bytes is legal even halfway through a character. Decoding that incomplete slice as a complete message fails under strict UTF-8 rules. Preserve the bytes and check the reported boundary before deciding that the original text was damaged.", "يمكن اقتطاع البايتات حتى في منتصف محرف. يفشل فكّ الشريحة الناقصة كرسالة كاملة وفق قواعد UTF-8 الصارمة. احتفظ بالبايتات وراجع الحدّ قبل استنتاج تلف النص الأصلي.")
          ]
        }
      ],
      examples: [
        {
          title: p("Measure a short label", "قِس تسمية قصيرة"),
          source: 'name = "Aم"\nraw = name.encode("utf-8")\nprint(len(name), len(raw), raw.hex())',
          output: "2 3 41d985",
          file: "encoding.py",
          explanation: p("The Latin A occupies one byte. The Arabic letter occupies two.", "يشغل الحرف اللاتيني A بايتاً واحداً والعربي بايتين."),
          notes: [
            p("Store two code points.", "احفظ نقطتين رمزيتين."),
            p("Convert to bytes once.", "حوّل إلى بايتات مرة واحدة."),
            p("Compare lengths and inspect the bytes.", "قارن الطولين وافحص البايتات.")
          ]
        },
        {
          title: p("Reassemble two fragments", "أعد جمع جزأين"),
          source: 'first = bytes([217])\nsecond = bytes([133])\njoined = first + second\nprint(joined.decode("utf-8"))',
          output: "م",
          file: "encoding-practice.py",
          explanation: p("The same plus sign concatenates two byte sequences here.", "تصل علامة الجمع تسلسلي البايتات هنا."),
          notes: [
            p("Keep the first byte.", "احفظ البايت الأول."),
            p("Keep the continuation byte.", "احفظ البايت المكمّل."),
            p("Join before decoding.", "اجمع قبل فك الترميز."),
            p("Decode a complete character.", "فك ترميز محرف كامل.")
          ]
        }
      ],
      mistake: p("Ignoring decoding errors may silently discard evidence. Keep a raw copy even if you make a readable preview.", "قد يتسبّب تجاهل أخطاء فك الترميز في إسقاط دليل بصمت. احتفظ بالأصل حتى إن أنشأت معاينة مقروءة."),
      guided: p("Compare the lengths of ABC and مرح after UTF-8 encoding.", "قارن طول ABC وطول مرح بعد الترميز."),
      independent: p("Report whether each label in a list fits a four-byte field without truncating it.", "حدّد لكل تسمية في قائمة هل تتّسع لها أربعة بايتات دون اقتطاعها."),
      help: [
        p("Encode each label separately.", "رمّز كل تسمية على حدة."),
        p("Include a two-letter Arabic label and a three-letter one in your test.", "اختبر تسمية عربية من حرفين وأخرى من ثلاثة.")
      ],
      summary: p("Measure bytes where a format limits bytes. Decode only under a known rule.", "قِس البايتات إذا كان القيد بالبايتات وفكّ الترميز حسب قاعدة معلومة فقط."),
      original: "learn-py-octets",
      reference: "https://docs.python.org/3/howto/unicode.html"
    },
    {
      id: "buffer",
      title: p("Edit a working byte buffer", "عدّل نسخة عمل من البايتات"),
      lead: p("You need to correct a field for an experiment and retain the original for comparison. Choose deliberately which object can change.", "تريد تصحيح حقل لتجربة مع الاحتفاظ بالأصل للمقارنة. اختر عن قصد الكائن الذي تسمح بتغييره."),
      term: p("An editable sequence", "تسلسل قابل للتعديل"),
      definition: p("A buffer holds data while work is in progress. bytes is immutable. bytearray(raw) builds an editable sequence initialized from raw. Reading one position gives an integer. Assign a number from 0 through 255 to replace one byte.", "يحتفظ المخزن المؤقّت بالبيانات أثناء العمل. لا تقبل bytes التعديل. تنشئ bytearray(raw) تسلسلاً قابلاً للتعديل يبدأ بمحتوى raw. تعطي قراءة موضع واحد عدداً صحيحاً. استبدل البايت بإسناد عدد من 0 إلى 255."),
      sections: [
        {
          title: p("An editable sequence", "تسلسل قابل للتعديل"),
          paragraphs: [
            p("A buffer holds data while work is in progress. bytes is immutable. bytearray(raw) builds an editable sequence initialized from raw. Reading one position gives an integer. Assign a number from 0 through 255 to replace one byte.", "يحتفظ المخزن المؤقّت بالبيانات أثناء العمل. لا تقبل bytes التعديل. تنشئ bytearray(raw) تسلسلاً قابلاً للتعديل يبدأ بمحتوى raw. تعطي قراءة موضع واحد عدداً صحيحاً. استبدل البايت بإسناد عدد من 0 إلى 255."),
            p("Assigning a second name to the bytearray shares the object. To keep a snapshot, call bytes on it. This distinction matters when comparing a baseline with a proposed change.", "ربط اسم ثانٍ بالكائن bytearray يشارك الكائن نفسه. لإنشاء لقطة ثابتة طبّق عليه bytes. يفيد هذا الفرق عند مقارنة الأصل بتغيير مقترح.")
          ]
        },
        {
          title: p("Choose a replacement width", "اختر عرض الاستبدال"),
          paragraphs: [
            p("Slice assignment replaces a range. Replacing two positions with one byte shortens the buffer and moves later offsets. If the format fixes the width, check the replacement length before assigning it.", "يستبدل إسناد الشريحة مجالاً. يؤدي استبدال موضعين ببايت واحد إلى تقصير المخزن وتغيير إزاحات العناصر اللاحقة. إذا ثبّتت الصيغة العرض فتحقّق من طول البديل قبل الإسناد.")
          ]
        }
      ],
      examples: [
        {
          title: p("Change one field", "غيّر حقلاً واحداً"),
          source: "raw = bytes([2, 8, 9])\nwork = bytearray(raw)\nwork[1] = 7\nprint(raw.hex(), work.hex())",
          output: "020809 020709",
          file: "buffer.py",
          explanation: p("The unchanged bytes on either side give two controls.", "يوفّر البايتان الثابتان على الطرفين حالتين للمقارنة."),
          notes: [
            p("Keep the baseline.", "احتفظ بالأصل."),
            p("Make a writable copy.", "أنشئ نسخة قابلة للكتابة."),
            p("Replace the second byte.", "استبدل البايت الثاني."),
            p("Compare the sequences in hexadecimal.", "قارن التسلسلين بالستّ عشري.")
          ]
        },
        {
          title: p("Watch an offset move", "راقب انتقال إزاحة"),
          source: "work = bytearray([1, 2, 3, 4])\nsaved = bytes(work)\nwork[1:3] = bytes([9])\nprint(saved.hex(), work.hex(), len(work))",
          output: "01020304 010904 3",
          file: "buffer-practice.py",
          explanation: p("The last byte moves from index three to two.", "ينتقل البايت الأخير من الفهرس ثلاثة إلى اثنين."),
          notes: [
            p("Prepare four bytes.", "جهّز أربعة بايتات."),
            p("Freeze a snapshot.", "ثبّت لقطة."),
            p("Replace two bytes with one.", "استبدل بايتين بواحد."),
            p("Check the final size.", "افحص الحجم النهائي.")
          ]
        }
      ],
      mistake: p("saved = work would expose the updated contents through both names. A second name cannot preserve history alone.", "يكشف saved = work التحديث عبر الاسمين. لا يحفظ الاسم الثاني وحده التاريخ."),
      guided: p("Replace two bytes with two and compare the last index.", "استبدل بايتين ببايتين وقارن الفهرس الأخير."),
      independent: p("Write a function returning a corrected copy only for a valid position and byte value. Preserve the original.", "اكتب دالة تعيد نسخة مصحّحة فقط عند صلاحية الموضع والقيمة. حافظ على الأصل."),
      help: [
        p("Reject negative indexes if your format counts from the start.", "ارفض الفهارس السالبة إذا كانت الصيغة تعدّ من البداية."),
        p("Test index equal to length, value 256 and an unchanged replacement.", "اختبر فهرساً يساوي الطول وقيمة 256 وبديلًا يطابق الأصل.")
      ],
      summary: p("Use an immutable baseline, a separate editable buffer and a deliberate width check.", "استعمل أصلاً ثابتاً ومخزناً مستقلاً للتعديل وافحص العرض عمداً."),
      original: "learn-py-binary-file",
      reference: "https://docs.python.org/3/library/stdtypes.html"
    }
  ],
  "records": [
    {
      id: "headers",
      title: p("Read a header with struct", "اقرأ ترويسة باستخدام struct"),
      lead: p("A second practice format stores a one-byte version followed by a two-byte unsigned payload length. Counting these three bytes by hand is simple. Encoding the agreement once keeps the reader and its checks consistent.", "تخزّن صيغة تدريبية ثانية رقم إصدار في بايت يليه طول بيانات غير موقّع في بايتين. يسهل عدّ البايتات الثلاثة يدوياً. كتابة الاتفاق مرة تجعل القارئ وفحوصه متّسقة."),
      term: p("A compact description of layout", "وصف موجز للتخطيط"),
      definition: p("The standard struct module translates between bytes and Python values according to a format string. In <BH the initial < specifies little-endian order with standard sizes and no automatic padding. B reads one unsigned byte. H reads a two-byte unsigned integer. Letter case matters.", "تحوّل وحدة struct المعيارية بين البايتات وقيم بايثون وفق نص يصف الصيغة. في <BH يحدّد الرمز < الترتيب الصغير بأحجام معيارية دون حشو تلقائي. تقرأ B بايتاً غير موقّع وH عدداً صحيحاً غير موقّع من بايتين. يهمّ حجم الحرف."),
      sections: [
        {
          title: p("A compact description of layout", "وصف موجز للتخطيط"),
          paragraphs: [
            p("The standard struct module translates between bytes and Python values according to a format string. In <BH the initial < specifies little-endian order with standard sizes and no automatic padding. B reads one unsigned byte. H reads a two-byte unsigned integer. Letter case matters.", "تحوّل وحدة struct المعيارية بين البايتات وقيم بايثون وفق نص يصف الصيغة. في <BH يحدّد الرمز < الترتيب الصغير بأحجام معيارية دون حشو تلقائي. تقرأ B بايتاً غير موقّع وH عدداً صحيحاً غير موقّع من بايتين. يهمّ حجم الحرف."),
            p("A Struct object saves this rule. Its size attribute gives the required number of bytes. unpack expects exactly that number and returns a tuple in field order. The variant unpack_from accepts a larger buffer and a starting byte offset.", "يحفظ كائن Struct هذه القاعدة. تعطي السمة size عدد البايتات اللازمة. تتوقّع unpack ذلك العدد بالضبط وتعيد صفّة بترتيب الحقول. تقبل unpack_from مخزناً أكبر وإزاحة بداية بالبايت.")
          ]
        },
        {
          title: p("Decoding is only the first check", "فك الحقول أوّل فحص فقط"),
          paragraphs: [
            p("A decoded length describes a claim. Confirm the version is supported, then compare that claim with the available bytes after the header. Decide from the specification whether trailing data is allowed. Here one input must hold exactly one record.", "يمثّل الطول المقروء ادّعاءً. تأكّد من دعم الإصدار ثم قارن الطول بالبايتات المتاحة بعد الترويسة. حدّد من المواصفات هل نسمح ببيانات إضافية. هنا يضم كل مدخل سجلاً واحداً بالضبط.")
          ]
        }
      ],
      examples: [
        {
          title: p("Check the byte order independently", "تحقّق من ترتيب البايتات بشكل مستقل"),
          source: 'import struct\nheader = struct.Struct("<BH")\nraw = bytes([1, 2, 1])\nprint(header.size, header.unpack(raw))',
          output: "3 (1, 258)",
          file: "headers.py",
          explanation: p("Recalculate the last field as 2 plus 256. This example only decodes a header.", "أعد حساب الحقل الأخير بجمع 2 و256. يفك هذا المثال الترويسة وحدها."),
          notes: [
            p("Import the layout tools.", "استورد أدوات التخطيط."),
            p("Choose explicit sizes and order.", "حدّد الأحجام والترتيب صراحة."),
            p("Use unequal length bytes to reveal a reversal.", "استعمل بايتين مختلفين لكشف الانعكاس."),
            p("Show the size and decoded tuple.", "اعرض الحجم والصفّة الناتجة.")
          ]
        },
        {
          title: p("Check a whole buffer", "افحص مخزناً كاملاً"),
          source: 'import struct\nheader = struct.Struct("<BH")\nraw = bytes([1, 2, 0, 7, 9])\nif len(raw) >= header.size:\n    version, size = header.unpack_from(raw, 0)\n    print(version == 1 and size == len(raw) - header.size)',
          output: "True",
          file: "headers-practice.py",
          explanation: p("A complete header is required before unpacking. The final comparison excludes its three bytes.", "نحتاج إلى ترويسة كاملة قبل الفك. تستبعد المقارنة الأخيرة بايتاتها الثلاثة."),
          notes: [
            p("Load struct.", "حمّل struct."),
            p("Define the agreed layout.", "عرّف التخطيط المتّفق عليه."),
            p("Supply a header and two readings.", "قدّم ترويسة وقراءتين."),
            p("Establish the minimum size.", "تحقّق من الحجم الأدنى."),
            p("Start at offset zero and name both fields.", "ابدأ عند صفر وسمّ الحقلين."),
            p("Check version and exact payload length.", "افحص الإصدار وطول البيانات بدقة.")
          ]
        }
      ],
      mistake: p("Omitting the prefix can introduce native alignment. Another machine may then interpret a different layout.", "قد يؤدّي حذف البادئة إلى محاذاة المنصّة المحلية فتفسّر آلة أخرى تخطيطاً مختلفاً."),
      guided: p("Change the version to 2 and check which condition fails.", "غيّر الإصدار إلى 2 وحدّد الشرط الفاشل."),
      independent: p("Return distinct results for a short header, unknown version, wrong length and a complete record.", "أعد نتائج متميّزة لترويسة ناقصة وإصدار مجهول وطول خاطئ وسجل كامل."),
      help: [
        p("Check the minimum before calling unpack_from.", "افحص الحد الأدنى قبل استدعاء unpack_from."),
        p("Test one defect at a time including a valid header with no payload.", "اختبر عيباً واحداً في كل مرة وضمّن ترويسة سليمة دون بيانات.")
      ],
      summary: p("An explicit layout makes byte interpretation repeatable. Validating the record requires a separate rule.", "يجعل التخطيط الصريح تفسير البايتات قابلاً للتكرار. يحتاج التحقّق من السجل إلى قاعدة مستقلة."),
      original: "learn-py-wire-length",
      reference: "https://docs.python.org/3/library/struct.html"
    },
    {
      id: "batch",
      title: p("Process a batch without hiding failures", "عالج دفعة دون إخفاء الإخفاقات"),
      lead: p("A colleague hands you three records in the original one-byte length format. The middle one is incomplete. If the report simply skips bad records the last row will appear to describe the wrong input.", "تسلّمت ثلاثة سجلات بصيغة الطول الأصلية ذات البايت الواحد. السجل الأوسط ناقص. إذا تخطّى التقرير السجلات السيئة سيبدو أن الصف الأخير يصف مدخلاً آخر."),
      term: p("One input, one result", "نتيجة لكل مدخل"),
      definition: p("Keep an identifier that does not depend on the number of successes. Here the zero-based position in a fixed input list works. A real collection that may be reordered needs a stable label recorded when it is collected.", "احتفظ بمعرّف لا يعتمد على عدد النجاحات. يصلح هنا موضع يبدأ من الصفر في قائمة ثابتة. تحتاج المجموعة التي قد يُعاد ترتيبها إلى تسمية ثابتة تسجَّل عند الجمع."),
      sections: [
        {
          title: p("One input, one result", "نتيجة لكل مدخل"),
          paragraphs: [
            p("Keep an identifier that does not depend on the number of successes. Here the zero-based position in a fixed input list works. A real collection that may be reordered needs a stable label recorded when it is collected.", "احتفظ بمعرّف لا يعتمد على عدد النجاحات. يصلح هنا موضع يبدأ من الصفر في قائمة ثابتة. تحتاج المجموعة التي قد يُعاد ترتيبها إلى تسمية ثابتة تسجَّل عند الجمع."),
            p("Separate classification from presentation. The classifier accepts bytes and returns a short status. The outer loop attaches the position. The order of checks prevents reading a nonexistent first byte.", "افصل التصنيف عن العرض. يقبل المصنّف بايتات ويعيد حالة موجزة. تضيف الحلقة الخارجية الموضع. يمنع ترتيب الفحوص قراءة بايت أول غير موجود.")
          ]
        },
        {
          title: p("Check that no cases disappeared", "تأكد من عدم ضياع الحالات"),
          paragraphs: [
            p("A summary must account for every input exactly once. Count by status and compare the sum with the original length. This necessary check still cannot detect two labels accidentally exchanged. Retain the detailed rows.", "يجب أن يشمل الملخّص كل مدخل مرة واحدة. عُدّ حسب الحالة وقارن المجموع بالطول الأصلي. هذا الفحص اللازم لا يكشف تبادل تسميتين خطأً. احتفظ بالصفوف التفصيلية.")
          ]
        }
      ],
      examples: [
        {
          title: p("Report a failure in place", "اعرض الإخفاق في موضعه"),
          source: "def matches(raw):\n    return len(raw) > 0 and raw[0] == len(raw) - 1\nbatch = [bytes([0]), bytes([2, 9]), bytes([1, 7])]\nfor i, raw in enumerate(batch):\n    print(i, matches(raw))",
          output: "0 True\n1 False\n2 True",
          file: "batch.py",
          explanation: p("The final sample keeps index two even after a mismatch.", "تحتفظ العيّنة الأخيرة بالفهرس اثنين رغم عدم التطابق."),
          notes: [
            p("Classify one record.", "صنّف سجلاً واحداً."),
            p("Use short-circuit evaluation before indexing.", "استخدم التقييم المختصر قبل الفهرسة."),
            p("Preserve the supplied order.", "حافظ على الترتيب المعطى."),
            p("Attach the original index.", "أرفق الفهرس الأصلي."),
            p("Emit one result per input.", "أصدِر نتيجة لكل مدخل.")
          ]
        },
        {
          title: p("Audit the summary", "راجع الملخّص"),
          source: "results = [True, False, True]\naccepted = 0\nfor ok in results:\n    if ok:\n        accepted = accepted + 1\nprint(accepted, len(results) - accepted)",
          output: "2 1",
          file: "batch-practice.py",
          explanation: p("Subtraction is justified because the classification is exactly two-way.", "يصحّ الطرح لأن التصنيف له احتمالان فقط."),
          notes: [
            p("Start from recorded decisions.", "ابدأ بالقرارات المسجّلة."),
            p("Count from zero.", "عُدّ من الصفر."),
            p("Read each Boolean.", "اقرأ كل قيمة منطقية."),
            p("Check for acceptance.", "افحص القبول."),
            p("Count one accepted result.", "أضف نتيجة مقبولة."),
            p("Derive the number rejected.", "استخرج عدد المرفوضات.")
          ]
        }
      ],
      mistake: p("A blanket exception handler could hide a bug in the classifier. Treat unexpected failures separately from an ordinary invalid record.", "قد يخفي معالج استثناءات شامل عيباً في المصنّف. افصل الفشل غير المتوقّع عن سجل عادي غير صالح."),
      guided: p("Insert an empty input in the first position. Check every index again.", "أضف مدخلاً فارغاً في البداية وأعد فحص الفهارس."),
      independent: p("Produce a list of index and status pairs with separate missing and mismatched categories.", "أنشئ قائمة أزواج من الفهرس والحالة مع فصل الغياب عن عدم التطابق."),
      help: [
        p("Use a separate missing-header test.", "استعمل اختباراً منفصلاً لغياب الترويسة."),
        p("Count all categories. In an empty batch the detail list and counters must agree.", "عُدّ كل الفئات. في الدفعة الفارغة يجب أن تتّفق التفاصيل والعدّادات.")
      ],
      summary: p("Preserve positions and record failures. Summary counts are a cross-check on the detailed evidence.", "احفظ المواضع وسجّل الإخفاقات. توفّر أعداد الملخّص فحصاً إضافياً للأدلّة التفصيلية."),
      original: "learn-py-order",
      reference: "https://docs.python.org/3/tutorial/datastructures.html"
    }
  ],
  "compare-captures": [
    {
      id: "controls",
      title: p("Test a comparison tool against counterexamples", "اختبر أداة المقارنة بأمثلة مضادّة"),
      lead: p("A report says every file matches after a change. Before trusting it, ask whether the tool would notice a known difference. Create one difference deliberately in a copy of your own teaching data.", "يقول تقرير إن كل الملفات تتطابق بعد تغيير. قبل تصديقه اسأل هل تكشف الأداة اختلافاً معلوماً. أدخل اختلافاً واحداً عمداً في نسخة من بياناتك التعليمية."),
      term: p("Controls and expected observations", "حالات المقارنة والمشاهدات المتوقّعة"),
      definition: p("A control is a case with a result established independently. Use a pair of identical sequences and a pair differing in one byte. These challenge opposite mistakes. Always returning true passes the first test. Always returning false passes the second.", "حالة المقارنة تجربة نعرف نتيجتها بشكل مستقل. استخدم زوجاً متطابقاً وزوجاً يختلف في بايت واحد. يختبر كل منهما خطأ معاكساً. تنجح الإجابة الدائمة بالصواب في الاختبار الأول والدائمة بالخطأ في الثاني."),
      sections: [
        {
          title: p("Controls and expected observations", "حالات المقارنة والمشاهدات المتوقّعة"),
          paragraphs: [
            p("A control is a case with a result established independently. Use a pair of identical sequences and a pair differing in one byte. These challenge opposite mistakes. Always returning true passes the first test. Always returning false passes the second.", "حالة المقارنة تجربة نعرف نتيجتها بشكل مستقل. استخدم زوجاً متطابقاً وزوجاً يختلف في بايت واحد. يختبر كل منهما خطأ معاكساً. تنجح الإجابة الدائمة بالصواب في الاختبار الأول والدائمة بالخطأ في الثاني."),
            p("Write the expectation before running your implementation. A test harness is a small program that supplies cases and compares returned values with those expectations. Give each case a short name so a failure tells you which assumption to review.", "اكتب التوقّع قبل تشغيل تطبيقك. برنامج الاختبار برنامج صغير يقدّم الحالات ويقارن النتائج المعادة بالتوقّعات. سمّ كل حالة باسم قصير ليدلّك الإخفاق على الافتراض الذي يحتاج إلى مراجعة.")
          ]
        },
        {
          title: p("A useful failing test", "اختبار فاشل مفيد"),
          paragraphs: [
            p("Try the harness with an intentionally inadequate rule such as comparing lengths alone. A good set of cases detects this fault. Preserve the failing pair as a regression test, a case you repeat after future changes.", "جرّب برنامج الاختبار بقاعدة ناقصة عمداً مثل مقارنة الأطوال فقط. تكشف مجموعة حالات جيّدة هذا العيب. احتفظ بالزوج الفاشل كاختبار انحدار تعيده بعد التغييرات اللاحقة.")
          ]
        }
      ],
      examples: [
        {
          title: p("Show the blind spot", "أظهر موضع القصور"),
          source: "a = bytes([1, 7])\nb = bytes([1, 8])\nprint(len(a) == len(b), a == b)",
          output: "True False",
          file: "controls.py",
          explanation: p("Both records satisfy the format and agree in size. Their readings differ.", "يستوفي السجلّان الصيغة ويتساويان في الحجم وتختلف قراءتاهما."),
          notes: [
            p("Set the baseline.", "عيّن الأصل."),
            p("Change one measurement.", "غيّر قياساً واحداً."),
            p("Compare size and then content.", "قارن الحجم ثم المحتوى.")
          ]
        },
        {
          title: p("Check the checker", "اختبر أداة الفحص"),
          source: 'base = bytes([1, 7])\ncases = [("same", base, True), ("edited", bytes([1, 8]), False)]\nfor name, sample, expected in cases:\n    observed = len(base) == len(sample)\n    print(name, observed == expected)',
          output: "same True\nedited False",
          file: "controls-practice.py",
          explanation: p("False means disagreement with an expectation. Here the teaching fault is in the size-only rule.", "تعني False اختلافاً عن التوقّع. العيب التعليمي هنا في قاعدة الاكتفاء بالحجم."),
          notes: [
            p("Choose a fixed reference.", "اختر مرجعاً ثابتاً."),
            p("State the two answers independently.", "حدّد الإجابتين بشكل مستقل."),
            p("Unpack a named test.", "فكّ حقول حالة مسمّاة."),
            p("Use the intentionally incomplete rule.", "استخدم القاعدة الناقصة عمداً."),
            p("Print agreement for each case.", "اطبع مدى التطابق لكل حالة.")
          ]
        }
      ],
      mistake: p("Building expected values with the function under test can make the same bug appear on both sides.", "استخراج التوقّعات بالدالة قيد الاختبار قد يكرّر الخطأ نفسه على الجانبين."),
      guided: p("Replace the size-only comparison with byte equality. Keep the same expected values.", "استبدل مقارنة الحجم بمساواة البايتات. أبقِ التوقّعات نفسها."),
      independent: p("Adapt this harness to your project’s first-difference report. Include invalid input and a difference at the final position.", "كيّف الاختبارات مع تقرير مشروعك لأوّل اختلاف. ضمّن مدخلاً غير صالح واختلافاً في الموضع الأخير."),
      help: [
        p("Represent each expected result using the same fields as the report.", "مثّل كل توقّع بحقول التقرير نفسها."),
        p("Manually count the expected offset from zero. Test a swapped pair with equal totals.", "احسب الإزاحة المتوقعة يدوياً من صفر. اختبر زوجاً متبادلاً متساوي المجموع.")
      ],
      summary: p("A repair should pass the case that exposed the defect and the controls that already worked.", "ينبغي أن ينجح الإصلاح في الحالة التي كشفت العيب وحالات المقارنة التي كانت ناجحة."),
      original: "learn-py-file-identity",
      reference: "https://docs.python.org/3/tutorial/controlflow.html"
    }
  ]
};
