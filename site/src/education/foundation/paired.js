export const paired = {
  bytes: {
    title: [
      "Read a winter log",
      "قراءة سجلّ شتوي"
    ],
    peer: "c-casting",
    brief: [
      "A sensor sends one signed byte per hour. Compare the value Python returns when you index a bytes object with the value the sensor intended.",
      "يرسل مستشعر بايتاً بإشارة كل ساعة. قارن ما تحصل عليه بفهرسة كائن bytes في بايثون بالقياس الذي قصده المستشعر."
    ],
    lines: [
      [
        'raw = bytes.fromhex("ff 00 65")',
        "Each pair of hex digits contributes one byte.",
        "يمثّل كل زوج من الخانات الست عشرية بايتاً."
      ],
      [
        "for i, unsigned in enumerate(raw):",
        "enumerate gives the position and an integer from 0 to 255.",
        "تُعطي enumerate الموضع وعدداً من 0 إلى 255."
      ],
      [
        "    sample = raw[i:i+1]",
        "A slice returns bytes. A single index would return an integer.",
        "تُعيد الشريحة (slice) بايتات بينما يعيد الفهرس المفرد عدداً."
      ],
      [
        '    value = int.from_bytes(sample, "little", signed=True)',
        "Ask for a signed result. Byte order has no effect on one byte.",
        "اطلب قيمة بإشارة. لا يؤثّر ترتيب البايتات في بايت واحد."
      ],
      [
        "    print(i, unsigned, value)",
        "Keep both readings alongside the position for comparison.",
        "اطبع القراءتين إلى جانب الموضع للمقارنة."
      ]
    ],
    expected: "0 255 -1\n1 0 0\n2 101 101",
    change: [
      "signed=True",
      "signed=False",
      "0 255 255\n1 0 0\n2 101 101"
    ],
    why: [
      "Only FF changes. Restore signed=True and add 80 and 7F to check both ends of the range.",
      "يتغيّر تفسير FF وحده. أعِد signed=True وأضف 80 و7F للتحقّق من طرفي المجال."
    ],
    task: [
      "Report the coldest hour. If two readings tie, keep the first. Define the answer for an empty file.",
      "حدّد الساعة الأبرد. عند تساوي قراءتين احتفظ بالأولى وحدّد الإجابة إذا كان الملف فارغاً."
    ]
  },
  "c-casting": {
    title: [
      "Decode without losing the sign",
      "فكّ الترميز مع الاحتفاظ بالإشارة"
    ],
    peer: "bytes",
    brief: [
      "A byte arrives as an unsigned number. Decode the file’s signed convention before comparing with 100. This is the arithmetic used by Frost.",
      "يصل البايت كعدد بلا إشارة. اقرأه وفق قاعدة الإشارة في الملف قبل مقارنته بـ 100. هذه هي العملية المستخدمة في مختبر الصقيع."
    ],
    lines: [
      [
        "#include <stdio.h>",
        "Declare printf.",
        "استورد تصريح printf."
      ],
      [
        "int main(void) {",
        "The program needs no arguments.",
        "لا يحتاج البرنامج إلى وسائط."
      ],
      [
        "    unsigned char raw[] = {255, 0, 101};",
        "Store the file bytes on a target with eight-bit bytes.",
        "خزّن بيانات الملف على جهاز يتكوّن البايت فيه من ثمانية بتات."
      ],
      [
        "    for (int i = 0; i < 3; ++i) {",
        "Visit each of the three positions once.",
        "زر كلّ موضع من المواضع الثلاثة مرّة واحدة."
      ],
      [
        "        int x = raw[i];",
        "int represents all the raw values and the negatives we need.",
        "يتّسع int لكل القيم الأصلية وللقيم السالبة المطلوبة."
      ],
      [
        "        if (x >= 128) x -= 256;",
        "Map the upper half to −128 through −1.",
        "حوّل النصف الأعلى إلى المجال من ‎−128 إلى ‎−1."
      ],
      [
        '        printf("%d %d %d\\n", i, raw[i], x);',
        "The byte argument is promoted to int for this call.",
        "يتحوّل وسيط البايت إلى int لهذا الاستدعاء."
      ],
      [
        "    }",
        "End the loop.",
        "أنه الحلقة."
      ],
      [
        "    return 0;",
        "Signal successful completion.",
        "أبلغ عن نجاح التنفيذ."
      ],
      [
        "}",
        "End main.",
        "نهاية main."
      ]
    ],
    expected: "0 255 -1\n1 0 0\n2 101 101",
    change: [
      "int x = raw[i];",
      "unsigned char x = raw[i];",
      "0 255 255\n1 0 0\n2 101 101"
    ],
    why: [
      "The subtraction yields −1 but the assignment converts it back to 255. Restore int and compare the original and decoded columns.",
      "ينتج الطرح ‎−1 لكن الإسناد يعيد تحويله إلى 255. أعِد النوع int وقارن العمودين."
    ],
    task: [
      "Write a function taking one byte. Verify all 256 results against the Python version and count false heat alarms above 100.",
      "اكتب دالة تأخذ بايتاً واحداً. طابق النتائج الـ256 مع نسخة بايثون وعُدّ إنذارات الحرارة الكاذبة فوق 100."
    ]
  },
  records: {
    title: [
      "Keep complete pairs",
      "الاحتفاظ بالأزواج المكتملة"
    ],
    peer: "c-bounds",
    brief: [
      "A record is two consecutive bytes, a station number followed by its reading. A trailing byte is an incomplete record. Keep it visible in the report.",
      "السجل بايتان متتاليان، رقم المحطّة ثم قياسها. إذا بقي بايت منفرد فالسجل ناقص. اذكر ذلك في التقرير."
    ],
    lines: [
      [
        "data = bytes([3, 9, 4, 8, 5])",
        "Two complete records and a station without a reading.",
        "سجلّان مكتملان ومحطة بلا قياس."
      ],
      [
        "count, tail = divmod(len(data), 2)",
        "Use both the quotient and the remainder.",
        "استخدم خارج القسمة والباقي معاً."
      ],
      [
        "for i in range(count):",
        "Only complete pairs can be unpacked.",
        "لا تفكّ إلا الأزواج المكتملة."
      ],
      [
        "    start = 2 * i",
        "Convert the record number to a byte offset.",
        "حوّل رقم السجل إلى إزاحة بالبايت."
      ],
      [
        "    station, value = data[start:start+2]",
        "The stop position is excluded.",
        "لا تشمل الشريحة موضع النهاية."
      ],
      [
        "    print(station, value)",
        "Keep the station identifier with its reading.",
        "أبقِ رقم المحطّة مع قياسها."
      ],
      [
        'print("tail", tail)',
        "Report unconsumed bytes outside the loop.",
        "أبلغ عن البايتات المتبقية خارج الحلقة."
      ]
    ],
    expected: "3 9\n4 8\ntail 1",
    change: [
      "start = 2 * i",
      "start = i",
      "3 9\n9 4\ntail 1"
    ],
    why: [
      "The second row starts one byte early. Restore the two-byte stride. A correct tail count alone cannot prove correct decoding.",
      "يبدأ الصف الثاني مبكّراً ببايت. أعِد الخطوة إلى بايتين. لا تكفي صحّة عدد البايتات المتبقية لإثبات صحة فكّ الترميز."
    ],
    task: [
      "Build a report for two chunks from the same file. Carry an incomplete pair across the boundary. Check every split position.",
      "اكتب تقريراً لجزأين من ملف واحد. احتفظ بالبايت المنفرد للجزء الثاني واختبر كل مواضع التقسيم."
    ]
  },
  "c-bounds": {
    peer: "records",
    title: [
      "Check the remaining length",
      "فحص الطول المتبقّي"
    ],
    brief: [
      "Read a two-byte record only when both bytes are present. Keep the starting position at or below the total length before subtracting.",
      "لا تقرأ السجلّ إلا بوجود البايتين. قبل الطرح تأكّد من أن موضع البداية لا يتجاوز الطول الكلّي."
    ],
    lines: [
      [
        "#include <stdio.h>",
        "Declare printf and size_t, a type for sizes.",
        "احصل على تصريح printf والنوع size_t لتمثيل الأحجام."
      ],
      [
        "int main(void) {",
        "Use a fixed input.",
        "استخدم مدخلاً ثابتاً."
      ],
      [
        "    unsigned char a[] = {3, 9, 4, 8};",
        "Each item occupies one byte.",
        "يشغل كل عنصر بايتاً."
      ],
      [
        "    size_t i = 0;",
        "Start at the first byte.",
        "ابدأ عند البايت الأول."
      ],
      [
        "    while (sizeof a - i >= 2) {",
        "Accept an exact final pair. Each accepted step keeps i within the length.",
        "اقبل الزوج الأخير إذا بقي بايتان بالضبط. تحافظ كل خطوة مقبولة على بقاء i ضمن الطول."
      ],
      [
        '        printf("%d %d\\n", a[i], a[i+1]);',
        "Read the two bytes only after checking their availability.",
        "اقرأ البايتين بعد التحقق من وجودهما."
      ],
      [
        "        i += 2;",
        "Move by a whole record.",
        "تقدّم بمقدار سجلّ كامل."
      ],
      [
        "    }",
        "Stop with zero or one byte left.",
        "توقّف عند بقاء صفر أو بايت واحد."
      ],
      [
        '    printf("tail %zu\\n", sizeof a - i);',
        "The zu conversion prints size_t.",
        "يُستخدم ‎%zu لطباعة size_t."
      ],
      [
        "    return 0;",
        "Finish successfully.",
        "أنه البرنامج بنجاح."
      ],
      [
        "}",
        "End main.",
        "نهاية main."
      ]
    ],
    expected: "3 9\n4 8\ntail 0",
    change: [
      ">= 2",
      "> 2",
      "3 9\ntail 2"
    ],
    why: [
      "The strict test drops a complete final pair. Restore equality and check both odd and even lengths.",
      "يُسقط الشرط الصارم الزوج الأخير رغم اكتماله. اسمح بالتساوي واختبر أطوالاً فردية وزوجية."
    ],
    task: [
      "Pass the data and length to a function. Test lengths 0 through 4 and check that twice the count plus the remainder equals the length.",
      "مرّر البيانات وطولها إلى دالة. اختبر الأطوال من 0 إلى 4 وتحقّق من أن ضعف عدد السجلّات مع الباقي يساوي الطول."
    ]
  }
};
