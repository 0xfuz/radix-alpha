# RADIX · Controlled build review
# RADIX · مراجعة بناء بتجربة مضبوطة

## Establish what can change

Two executables built from the same source can differ in compiler inputs, object files, linker arguments and library selection. Prepare a three-column record for each claim: input held fixed, input changed, observable consequence. Preserve the object checksum as well as the final artifact checksum. If only the source checksum matches, separate compilation drift from link drift before attributing a property to a linker flag.

قد يختلف ملفان مبنيان من مصدر واحد بسبب مدخلات المترجم أو ملفات الكائن أو معاملات الرابط أو اختيار المكتبات. خصّص لكل ادعاء ثلاثة أعمدة: المدخل الثابت، والمدخل المتغيّر، والأثر القابل للرصد. احتفظ ببصمة ملف الكائن وبصمة الناتج النهائي. إذا تطابقت بصمة المصدر وحدها فافصل أثر الترجمة عن أثر الربط قبل نسبة الخاصية إلى خيار في الرابط.

## Worked control · symbol extent

Consider an object of 12 bytes at image address 0x3018 in a fictitious segment starting at 0x3000. The segment has 32 file-backed bytes. The object starts 24 bytes into the segment but ends at displacement 36. Only its first eight bytes are file-backed. A test of the start address alone overstates how much can be read from disk. Record both endpoints and repeat the calculation on a symbol which ends exactly at the boundary.

افترض كائناً من 12 بايتاً عند عنوان الصورة 0x3018 في مقطع افتراضي يبدأ عند 0x3000 ويحمل 32 بايتاً من الملف. يبدأ الكائن عند الإزاحة 24 لكنه ينتهي عند 36، فتأتي بايتاته الثمانية الأولى فقط من الملف. يعطي فحص عنوان البداية وحده تقديراً زائداً لما يمكن قراءته من القرص. دوّن الطرفين وكرّر الحساب لرمز ينتهي عند الحد تماماً.

## Evaluate the release memo

1. Identify the exact files and tools, including target ABI. Keep a copy of the command line.
2. Give one observation, with units and a file-relative location another reviewer can recover.
3. Show a control that would also succeed in a build missing the policy. Explain its limited discrimination.
4. Derive a prediction for the changed policy before inspecting its output.
5. Distinguish a recorded header from an inferred loader decision. Name the runtime evidence needed to extend the conclusion.
6. Record an alternative cause, a discriminating measurement and a decision about release scope.

١. عرّف الملفات والأدوات واتفاقية الهدف بدقة واحتفظ بسطر الأوامر.
٢. أعط ملاحظة بوحدتها وموضعها نسبةً للملف ليتمكن مراجع آخر من استعادتها.
٣. اعرض حالة ضابطة كانت ستنجح حتى في بناء يفتقد السياسة وفسّر محدودية قدرتها على التمييز.
٤. اشتق تنبؤاً للسياسة المتغيّرة قبل فحص خرجها.
٥. افصل ترويساً مقروءاً عن قرار مستنتج للمحمّل. سمِّ دليل التشغيل المطلوب لتوسيع الاستنتاج.
٦. دوّن سبباً بديلاً وقياساً فاصلاً وقراراً يحدد نطاق الإصدار.
