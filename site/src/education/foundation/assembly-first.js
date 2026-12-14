export const first = {};
function explain(key, en, ar, ...rows) {
  first["learn-" + key] = {
    idea: [
      en,
      ar
    ],
    rows
  };
}
explain("asm-bits", "A bit is a place that holds 0 or 1. Starting on the right, places are worth 1, 2, 4, 8 and so on. Add only the places marked 1. These are numbers on paper, before any instructions.", "البت (bit) خانة تحمل صفراً أو واحداً. من اليمين تبدأ قيم الخانات بـ 1 ثم 2 ثم 4 ثم 8 وهكذا. اجمع قيم الخانات التي تحمل واحداً فقط. نبدأ بحساب على الورق قبل كتابة أي تعليمة.", [
  "0001",
  "1",
  "Only the rightmost place contributes.",
  "نأخذ قيمة الخانة الأولى من اليمين فقط."
], [
  "0101",
  "4 + 1 = 5",
  "Switch on the third place. The second stays off.",
  "ضع واحداً في الخانة الثالثة وأبقِ الثانية صفراً."
], [
  "0111",
  "4 + 2 + 1 = 7",
  "Changing one bit added two. Its position sets its value.",
  "غيّرنا بتاً واحداً فزاد العدد بمقدار اثنين. موضع البت يحدّد قيمته."
]);
explain("asm-byte", "Eight bits form a byte. Unsigned means we use all eight places for a value from 0 to 255. Signed means the same patterns can also represent negative numbers. Here the leftmost place counts as −128 instead of 128.", "يتكوّن البايت (byte) من ثمانية بتات. إذا قرأناه بلا إشارة (unsigned) كان عدداً بين 0 و255. وعند قراءته بإشارة (signed) نستطيع تمثيل الأعداد السالبة أيضاً، إذ تصبح قيمة الخانة اليسرى ‎−128 بدلاً من 128.", [
  "01111111",
  "127",
  "Both readings agree while the left bit is zero.",
  "تتفق القراءتان ما دام البت الأيسر صفراً."
], [
  "11111111",
  "255 / −1",
  "The other seven bits still contribute 127. Add 128 or subtract 128.",
  "يبقى مجموع البتات السبعة الأخرى 127. أضف 128 أو اطرحها بحسب نوع القراءة."
]);
explain("asm-hex", "Hexadecimal (hex) uses sixteen digits. After 9 come A through F for 10 through 15. The prefix 0x tells you which number system to read. Four bits fit in one hex digit.", "يستخدم النظام الست عشري (hex) ستة عشر رمزاً. بعد 9 تأتي الأحرف من A إلى F للقيم من 10 إلى 15. تدلّ البادئة 0x على هذا النظام. يمثّل كل رمز أربعة بتات.", [
  "0010 1101",
  "0x2D",
  "Split from the right. The groups are 2 and 13.",
  "قسّم العدد من اليمين إلى مجموعتين قيمتاهما 2 و13."
], [
  "0x2D",
  "2 × 16 + 13 = 45",
  "Moving one digit left multiplies its weight by sixteen.",
  "عند الانتقال خانة واحدة إلى اليسار تُضرب قيمة الخانة في 16."
]);
explain("study-units", "A processor (CPU) follows small commands called instructions. A register is a tiny named storage location inside it. EAX is one register name. An arithmetic and logic unit (ALU) calculates results. Read Intel instructions with the destination on the left.", "ينفّذ المعالج (CPU) أوامر صغيرة نسمّيها تعليمات. السجل (register) مكان صغير داخل المعالج نحفظ فيه قيمة، وEAX اسم أحد السجلات. تتولّى وحدة الحساب والمنطق (ALU) إجراء الحساب. نكتب الوجهة يساراً بصياغة Intel.", [
  "mov eax, 6",
  "EAX = 6",
  "MOV copies the number on the right into the named register.",
  "تنسخ MOV العدد المكتوب على اليمين إلى السجل."
], [
  "add eax, 4",
  "EAX = 10",
  "ADD reads the old 6 and writes the sum back to the same place.",
  "تقرأ ADD القيمة السابقة 6 وتضع المجموع في المكان نفسه."
]);
explain("asm-cpu", "The processor keeps a location for the next instruction and separate registers for working values. A machine instruction is a sequence of bytes. Assembly gives those bytes readable names. Here an instruction starts at the illustrative address 0x100.", "يحتفظ المعالج بموقع التعليمة التالية وبسجلات منفصلة للقيم التي يعالجها. تتكوّن تعليمة الآلة من بايتات ونكتبها بأسماء مقروءة في لغة التجميع (Assembly). يبدأ مثالنا عند العنوان التوضيحي 0x100.", [
  "B8 06 00 00 00",
  "mov eax, 6",
  "B8 selects a copy into EAX. The next four bytes encode 6, lowest byte first.",
  "يحدّد B8 النسخ إلى EAX. تمثّل البايتات الأربعة التالية العدد 6 بدءاً بالبايت الأقل وزناً."
], [
  "mov eax, 6",
  "EAX = 6 · RIP = 0x105",
  "RIP is the instruction pointer. Five bytes put the next instruction at 0x105.",
  "سجلّ RIP هو مؤشّر التعليمات. بعد خمسة بايتات تبدأ التعليمة التالية عند 0x105."
]);
explain("asm-memory", "An address is a number identifying a byte in memory. An offset is a distance in bytes. Assume two bytes at addresses 0x40 and 0x41. Little-endian order puts the least significant byte at the lower address.", "العنوان (address) رقم يحدّد بايتاً في الذاكرة، والإزاحة (offset) مسافة بالبايت. افترض بايتين عند العنوانين 0x40 و0x41. في ترتيب Little-endian يُحفظ البايت الأقل وزناً عند العنوان الأصغر.", [
  "[0x40] = 34   [0x41] = 12",
  "0x34 + 0x12 × 256",
  "Here the digits are hexadecimal. Brackets mean contents at an address.",
  "الأرقام هنا ست عشرية. القوسان المربّعان يشيران إلى المحتوى عند العنوان."
], [
  "mov ax, [rdi]",
  "AX = 0x1234",
  "With RDI holding 0x40, AX requests two bytes. The bytes stay in memory.",
  "إذا كان RDI يحمل 0x40 فإن AX يحدّد قراءة بايتين. تبقى البايتات في الذاكرة."
]);
explain("asm-alias", "An alias is another name for part of the same storage. RAX holds 64 bits. EAX covers the low 32, AX the low 16, AL the low eight and AH the next eight. A write to EAX also clears the top half of RAX.", "الاسم البديل (alias) يتيح التعامل مع جزء من السجل نفسه. يسع RAX ‏64 بتاً. يحدّد EAX أدنى 32 بتاً وAX أدنى 16 وAL أدنى ثمانية وAH الثمانية التي تليها. عند الكتابة في EAX يُصفّر النصف الأعلى من RAX أيضاً.", [
  "mov rax, -1",
  "RAX = FFFFFFFFFFFFFFFF",
  "All 64 bits become ones. We show hex digits.",
  "تصبح البتات كلها آحاداً. نعرض النتيجة بالست عشري."
], [
  "mov ah, 0x12",
  "RAX = FFFFFFFFFFFF12FF",
  "The second byte from the right changes. AL is still FF.",
  "يتغيّر البايت الثاني من اليمين ويبقى AL بقيمة FF."
], [
  "mov eax, 5",
  "RAX = 0000000000000005",
  "The upper half is now zero even though the name was EAX.",
  "أصبح النصف الأعلى صفراً رغم أننا كتبنا في EAX."
]);
explain("study-mnemonic", "A mnemonic is the short name of an operation. Operands name the values or places involved. In Intel syntax the comma separates the destination from the source. Read SUB as left minus right.", "اسم العملية المختصر (mnemonic) يحدّد العمل المطلوب. تحدّد المعاملات (operands) القيم أو الأماكن المعنيّة. تفصل الفاصلة بين الوجهة والمصدر بصياغة Intel. في SUB نطرح الأيمن من الأيسر.", [
  "mov eax, 9",
  "EAX = 9",
  "Copy a literal number.",
  "انسخ العدد المكتوب في التعليمة."
], [
  "sub eax, 4",
  "EAX = 5",
  "Only the left operand receives the difference.",
  "يتلقّى المعامل الأيسر وحده ناتج الطرح."
]);
explain("study-operands", "An immediate is a number written in an instruction. A register operand names storage inside the CPU. A memory operand names an address in brackets. Assume RDI points to four readable bytes containing the integer 7.", "القيمة الفورية (immediate) عدد مكتوب داخل التعليمة. قد يكون المعامل اسم سجل داخل المعالج، أو عنواناً بين قوسين مربّعين للوصول إلى الذاكرة. نفترض أن RDI يشير إلى أربعة بايتات يمكن قراءتها وتحمل العدد 7.", [
  "mov ecx, 2",
  "ECX = 2",
  "The source is immediate.",
  "المصدر قيمة فورية."
], [
  "mov eax, ecx",
  "EAX = 2 · ECX = 2",
  "Copying leaves the source intact.",
  "تبقى قيمة المصدر بعد النسخ."
], [
  "add eax, [rdi]",
  "EAX = 9 · [RDI] = 7",
  "The memory value is read once. The sum goes to EAX.",
  "نقرأ القيمة من الذاكرة مرّة ونضع المجموع في EAX."
]);
explain("study-load", "A load copies data from memory. A store copies data into memory. BYTE PTR tells the assembler, the program that turns instructions into bytes, to use one byte. RDI here points to a writable byte.", "التحميل (load) نسخ من الذاكرة، والتخزين (store) نسخ إليها. المجمّع (assembler) يحوّل التعليمات إلى بايتات. نكتب BYTE PTR لنطلب منه التعامل مع بايت واحد. يشير RDI هنا إلى بايت قابل للكتابة.", [
  "mov BYTE PTR [rdi], 0xfe",
  "[RDI] = FE",
  "A store changes the byte at the address. The address stays fixed.",
  "تغيّر الكتابة البايت المخزّن ويبقى عنوانه ثابتاً."
], [
  "movzx eax, BYTE PTR [rdi]",
  "EAX = 000000FE",
  "Zero extension fills the remaining bits with zeros. The value is 254.",
  "التمديد بالأصفار (zero extension) يملأ البتات المتبقية بأصفار. القيمة 254."
]);
explain("asm-sum", "A flag is one bit that records a property of a result. CF is the carry flag. It tells us when unsigned addition needs an extra bit. ZF tells us whether the stored result is zero.", "العَلَم (flag) بت واحد يصف نتيجة عملية. يدلّ عَلَم الحمل CF على حاجة الجمع بلا إشارة إلى بت إضافي. يبيّن عَلَم الصفر ZF هل النتيجة المخزّنة صفر.", [
  "mov al, 255",
  "AL = FF",
  "Fill the eight available places with ones.",
  "املأ الخانات الثماني بالآحاد."
], [
  "add al, 1",
  "AL = 00 · CF = 1 · ZF = 1",
  "The sum 256 needs nine bits. AL keeps the low eight.",
  "يحتاج المجموع 256 إلى تسعة بتات ويحتفظ AL بالثمانية الدنيا."
]);
explain("study-sub", "A borrow means the unsigned value on the left was smaller than the amount subtracted. SUB records a borrow in CF. SF, the sign flag, copies the highest bit of the result.", "نحتاج إلى استلاف (borrow) عندما يكون العدد الأيسر بلا إشارة أصغر مما نطرحه. تسجّل SUB الاستلاف في CF. ينسخ عَلَم الإشارة SF أعلى بت في الناتج.", [
  "mov al, 0",
  "AL = 00",
  "MOV leaves earlier flags alone.",
  "لا تغيّر MOV الأعلام السابقة."
], [
  "sub al, 1",
  "AL = FF · CF = 1 · SF = 1",
  "The same result byte reads as 255 unsigned or −1 signed.",
  "نقرأ البايت نفسه 255 بلا إشارة أو ‎−1 بإشارة."
]);
explain("asm-mask", "A mask is a pattern that selects bit positions. AND keeps a one only where both operands have a one. A hexadecimal F represents four ones.", "القناع (mask) نمط يختار مواضع بتات معيّنة. تُبقي AND الواحد فقط حيث يوجد واحد في كلا المعاملين. يمثّل F في الست عشري أربعة آحاد.", [
  "mov al, 0xB6",
  "1011 0110",
  "Write out both groups before applying the mask.",
  "اكتب المجموعتين قبل تطبيق القناع."
], [
  "and al, 0x0F",
  "0000 0110",
  "The upper four places are cleared. The lower four keep 6.",
  "تُصفّر الخانات الأربع العليا وتحتفظ السفلى بالقيمة 6."
]);
explain("study-fields", "A field is a group of bits with one meaning. Suppose bits 4 and 5 store a mode. We number from zero at the right. A logical right shift moves bits right and fills the left with zeros.", "الحقل (field) مجموعة بتات تعبّر عن قيمة واحدة. لنفترض أن البتّين 4 و5 يحدّدان وضع التشغيل، ونبدأ العدّ من الصفر يميناً. تنقل الإزاحة المنطقية إلى اليمين البتات وتملأ اليسار بأصفار.", [
  "mov al, 0xE5",
  "1110 0101",
  "Find the pair 10 in the upper group.",
  "حدّد الزوج 10 في المجموعة العليا."
], [
  "shr al, 4",
  "0000 1110",
  "Move the pair to positions zero and one.",
  "انقل الزوج إلى الموضعين صفر وواحد."
], [
  "and al, 3",
  "0000 0010",
  "Keep just that pair. The mode is 2.",
  "احتفظ بالزوج وحده. قيمة الوضع 2."
]);
explain("study-overflow", "Signed overflow means the mathematical result lies outside the signed range. OF records this. For a signed byte the range is −128 to 127. CF asks a different question about unsigned carry.", "يحدث التجاوز بإشارة (signed overflow) عندما يخرج الناتج الرياضي عن المجال المسموح به، ويسجّله OF. مجال البايت ذي الإشارة من ‎−128 إلى 127. أمّا CF فيبيّن الحمل عند الحساب بلا إشارة.", [
  "mov al, 127",
  "AL = 7F",
  "This is the greatest positive signed byte.",
  "هذه أكبر قيمة موجبة لبايت بإشارة."
], [
  "add al, 1",
  "AL = 80 · OF = 1 · CF = 0",
  "Unsigned 128 fits. Signed 128 does not. The stored pattern reads as −128 when signed.",
  "يتّسع البايت لـ 128 بلا إشارة، لكن بإشارة نقرأ البتات المخزّنة ‎−128."
]);
explain("study-rip", "RIP holds an instruction address. A label gives an address a name. A relative jump adds a signed distance to the address just after the jump. All addresses in this example are hexadecimal.", "يحمل RIP عنوان تعليمة. نعطي العنوان اسماً يسمّى وسماً (label). تضيف القفزة النسبية (relative jump) مسافة بإشارة إلى العنوان الذي يلي القفزة مباشرةً. العناوين هنا ست عشرية.", [
  "0100   EB 02   jmp .done",
  "0102 + 02 = 0104",
  "The jump occupies two bytes. Start counting at 0102.",
  "تشغل القفزة بايتين. ابدأ حساب المسافة عند 0102."
], [
  "0104   .done: nop",
  "RIP = 0105",
  "NOP takes one byte here and leaves data unchanged. Bytes 0102 and 0103 were skipped.",
  "تشغل NOP بايتاً هنا وتترك البيانات كما هي. تجاوزنا البايتين عند 0102 و0103."
]);
explain("study-cmp", "A comparison asks how two values relate. CMP computes flags for left minus right and discards the difference. The zero flag ZF records equality. The carry flag CF records an unsigned borrow.", "تحدّد المقارنة (comparison) العلاقة بين قيمتين. تضبط CMP الأعلام لطرح الأيمن من الأيسر دون حفظ الفرق. يدلّ ZF على التساوي وCF على الاستلاف في الطرح بلا إشارة.", [
  "mov eax, 4",
  "EAX = 4",
  "Choose a value below the limit.",
  "اختر قيمة دون الحد."
], [
  "cmp eax, 6",
  "EAX = 4 · CF = 1 · ZF = 0",
  "Four stays in EAX. The flags say below and unequal.",
  "يبقى العدد أربعة في EAX وتدلّ الأعلام على أنه أصغر وغير مساوٍ."
], [
  "cmp eax, 4",
  "EAX = 4 · CF = 0 · ZF = 1",
  "The new comparison replaces the earlier flags.",
  "تحلّ أعلام المقارنة الجديدة محلّ السابقة."
]);
explain("asm-jump", "A conditional branch chooses the next instruction using flags. JB means jump if below for unsigned values. JL means jump if less for signed values. A label names the destination.", "يختار التفرّع الشرطي (conditional branch) التعليمة التالية وفق الأعلام. تقفز JB إذا كانت القيمة أصغر بلا إشارة، وJL إذا كانت أصغر بإشارة. يحدّد الوسم وجهة القفزة.", [
  "mov al, 0xff",
  "255 / −1",
  "One pattern has two possible readings.",
  "للنمط نفسه قراءتان."
], [
  "cmp al, 1",
  "CF = 0 · SF = 1 · OF = 0",
  "No unsigned borrow. The signed difference is −2.",
  "لا استلاف بلا إشارة. الفرق بإشارة ‎−2."
], [
  "jb .small",
  "→ JL",
  "255 is above 1. Continue to the following instruction.",
  "العدد 255 أكبر من 1. تابع إلى التعليمة التالية."
], [
  "jl .small",
  "→ .small",
  "−1 is less than 1. JL takes the branch because SF differs from OF.",
  "العدد ‎−1 أصغر من 1. تقفز JL لأن SF يختلف عن OF."
]);
explain("study-fall", "Fall-through is the path to the next instruction when a jump is skipped. TEST combines bits as AND would, updates flags and discards the combined value. JE jumps when ZF is one.", "المتابعة بالتسلسل (fall-through) تعني تنفيذ التعليمة التالية عندما لا تحدث القفزة. تفحص TEST البتات مثل AND وتضبط الأعلام دون حفظ الناتج. تقفز JE إذا كان ZF واحداً.", [
  "mov eax, 3",
  "EAX = 3",
  "Try zero on paper for the opposite path.",
  "جرّب الصفر على الورق لتتبع المسار الآخر."
], [
  "test eax, eax",
  "ZF = 0",
  "Combining a value with itself gives the same bits. Three is nonzero.",
  "تعطي عملية AND للقيمة مع نفسها البتات ذاتها، والعدد 3 ليس صفراً."
], [
  "je .empty",
  "→ ADD",
  "The jump is skipped.",
  "لا تحدث القفزة."
], [
  "add eax, 2",
  "EAX = 5",
  "Only the nonempty path reaches this line in this fragment.",
  "لا يصل إلى هذا السطر هنا إلا مسار القيمة غير الصفرية."
]);
explain("asm-repeat", "A loop returns to an earlier instruction while a condition holds. Here ECX counts remaining visits. DEC subtracts one and updates ZF. JNZ jumps if the result was nonzero.", "الحلقة (loop) تعيد التنفيذ إلى تعليمة سابقة ما دام الشرط متحقّقاً. نعدّ الزيارات المتبقية في ECX. تطرح DEC واحداً وتحدّث ZF. تقفز JNZ إذا كان الناتج غير صفري.", [
  "mov ecx, 2",
  "ECX = 2",
  "This loop assumes a positive initial count.",
  "تفترض هذه الحلقة أن العدّاد يبدأ بعدد موجب."
], [
  ".again: dec ecx",
  "ECX = 1 · ZF = 0",
  "A label marks where to return.",
  "يحدّد الوسم نقطة الرجوع."
], [
  "jnz .again",
  "→ .again",
  "One visit remains.",
  "بقيت زيارة واحدة."
], [
  ".again: dec ecx",
  "ECX = 0 · ZF = 1",
  "This is the second execution of the same instruction.",
  "هذا هو التنفيذ الثاني للتعليمة نفسها."
], [
  "jnz .again",
  "→ next",
  "Execution continues past the loop.",
  "يستمر التنفيذ بعد الحلقة."
]);
explain("study-loop-proof", "A loop invariant is a statement that stays true at the same point on every visit. Suppose EAX counts finished tasks and ECX counts pending ones. Their sum should be three at the end of every visit.", "ثابت الحلقة (invariant) عبارة تبقى صحيحة عند النقطة نفسها في كل دورة. نفترض أن EAX يعدّ المهام المنجزة وECX المهام المتبقية. يجب أن يكون مجموعهما ثلاثة عند نهاية كل دورة.", [
  "EAX = 0   ECX = 3",
  "0 + 3 = 3",
  "Check the claim before entering.",
  "تحقّق من العبارة قبل الدخول."
], [
  "inc eax",
  "1 + 3 = 4",
  "INC adds one. Halfway through the update the sum may differ.",
  "تضيف INC واحداً. قد يختلف المجموع في منتصف التحديث."
], [
  "dec ecx",
  "1 + 2 = 3",
  "The pair of operations restores the sum. The pending count moves toward zero.",
  "تعيد العمليتان المجموع إلى ثلاثة ويقترب عدد المهام المتبقية من الصفر."
]);
explain("asm-address", "A pointer holds an address. Indexed addressing adds a starting address, an index multiplied by the item size, and an optional fixed distance. LEA calculates an address. A memory MOV reads or writes the value there.", "المؤشّر (pointer) يحمل عنواناً. في العنونة المفهرسة (indexed addressing) نجمع عنوان البداية وحاصل ضرب الفهرس في حجم العنصر وإزاحة ثابتة اختيارية. تحسب LEA العنوان، وتُستخدم MOV للقراءة منه أو الكتابة إليه.", [
  "RDI = 0x1000   RSI = 2",
  "[0x1008] = 07 00 00 00",
  "The third four-byte integer is 7. Indexing starts at zero.",
  "العدد الثالث 7 ويشغل أربعة بايتات. نبدأ الفهرسة من الصفر."
], [
  "lea rcx, [rdi+rsi*4]",
  "RCX = 0x1008",
  "Twice four gives a distance of eight bytes.",
  "اثنان في أربعة يساوي ثمانية بايتات."
], [
  "mov eax, [rcx]",
  "EAX = 7",
  "The 32-bit destination sets the read width.",
  "تحدّد الوجهة ذات 32 بتاً حجم القراءة."
]);
explain("asm-stack-pair", "The stack is memory for temporary values, used last in, first out. RSP points to its top. In this 64-bit pair PUSH makes space at a lower address and POP takes the most recent value back.", "المكدّس (stack) مساحة في الذاكرة للقيم المؤقتة، وآخر ما نضعه فيها هو أول ما نسترجعه. يشير RSP إلى القمّة. هنا تحجز PUSH مكاناً عند عنوان أصغر وتسترجع POP أحدث قيمة.", [
  "RSP = 0x2000   RAX = 42",
  "42 = 0x2A",
  "The addresses are illustrative.",
  "العناوين توضيحية."
], [
  "push rax",
  "RSP = 0x1FF8",
  "Subtract eight then store 2A 00 00 00 00 00 00 00 at the new top.",
  "اطرح ثمانية ثم خزّن 2A 00 00 00 00 00 00 00 عند القمّة الجديدة."
], [
  "pop rcx",
  "RCX = 42 · RSP = 0x2000",
  "Read first, then add eight. POP does not erase the bytes.",
  "اقرأ أولاً ثم أضف ثمانية. لا تمحو POP البايتات."
]);
explain("study-call-site", "A function is a named piece of code you can call. The caller is the code requesting the work. CALL saves the address where the caller should resume, then transfers control to the function.", "الدالة (function) جزء من الشيفرة يمكن استدعاؤه باسمه. المستدعي (caller) هو الجزء الذي يطلب العمل. تحفظ CALL عنوان استئناف التنفيذ ثم تنتقل إلى الدالة.", [
  "0x1000   call .twice",
  "[0x1FF8] = 0x1005",
  "Assume RSP was 0x2000 and this direct call occupies five bytes.",
  "افترض أن RSP كان 0x2000 وأن هذا الاستدعاء المباشر يشغل خمسة بايتات."
], [
  ".twice: add eax, eax",
  "EAX = 6",
  "The function doubles an initial 3.",
  "تضاعف الدالة القيمة الابتدائية 3."
], [
  "ret",
  "RIP = 0x1005 · RSP = 0x2000",
  "RET takes the saved address and resumes the caller.",
  "تأخذ RET العنوان المحفوظ وتستأنف تنفيذ شيفرة المستدعي."
]);
explain("study-return", "A return value is the data a function gives back. A return address is where execution continues. For this integer result the caller reads EAX. RET uses the address saved on the stack.", "القيمة المعادة (return value) هي البيانات التي تقدّمها الدالة للمستدعي. أمّا عنوان العودة (return address) فهو موضع استئناف التنفيذ. يقرأ المستدعي الناتج الصحيح من EAX، وتستخدم RET العنوان المحفوظ على المكدّس.", [
  "mov eax, 8",
  "EAX = 8",
  "Prepare the result inside the function.",
  "جهّز النتيجة داخل الدالة."
], [
  "ret",
  "EAX = 8 · RIP = 0x1040",
  "Assume the saved address is 0x1040. RET leaves EAX alone.",
  "افترض أن العنوان المحفوظ هو 0x1040. تترك RET قيمة EAX كما هي."
], [
  "add eax, 1",
  "EAX = 9",
  "The caller can now use the result.",
  "يستطيع المستدعي الآن استخدام النتيجة."
]);
explain("asm-abi", "An application binary interface (ABI) is an agreement between compiled pieces of a program. Its calling convention says where to put inputs and find results. For two ordinary 32-bit integers here, the inputs arrive in EDI and ESI.", "واجهة التطبيق الثنائية (ABI) اتفاق بين أجزاء البرنامج المترجمة. تحدّد اتفاقية الاستدعاء (calling convention) أين نضع المدخلات وأين نجد النتيجة. هنا يصل عددان صحيحان بعرض 32 بتاً في EDI وESI.", [
  "EDI = 9   ESI = 4",
  "f(9, 4)",
  "For ordinary integer arguments the first six register positions are RDI, RSI, RDX, RCX, R8 and R9. We use their low 32 bits here.",
  "تُمرّر أول ستة معاملات صحيحة عادية في RDI وRSI وRDX وRCX وR8 وR9 بالترتيب. نستخدم هنا أدنى 32 بتاً."
], [
  "mov eax, edi",
  "EAX = 9",
  "Copy the first input to the result register.",
  "انسخ المدخل الأول إلى سجلّ النتيجة."
], [
  "sub eax, esi",
  "EAX = 5",
  "Subtract the second input.",
  "اطرح المدخل الثاني."
], [
  "ret",
  "EAX = 5",
  "Resume the caller with the result ready.",
  "عُد إلى المستدعي والنتيجة جاهزة."
]);
explain("study-preserve-reg", "A preserved register must have its incoming value when the function returns. Under System V AMD64 these include RBX, RBP and R12 through R15. A caller that needs a temporary such as RCX across a call must arrange to save it.", "السجل المحفوظ (callee-saved register) يجب أن يعود بقيمته الأصلية بعد انتهاء الدالة. من هذه السجلات RBX وRBP ومن R12 إلى R15. إذا احتاج المستدعي إلى قيمة سجل مؤقت مثل RCX بعد الاستدعاء فعليه حفظها.", [
  "push rbx",
  "[RSP] = 91",
  "Assume the caller left 91 in RBX. Save the entire register.",
  "افترض أن المستدعي وضع 91 في RBX. احفظ السجل كاملاً."
], [
  "mov ebx, 2",
  "RBX = 2",
  "A 32-bit write also clears the upper half.",
  "تُصفّر الكتابة بعرض 32 بتاً النصف الأعلى أيضاً."
], [
  "mov eax, ebx",
  "EAX = 2",
  "Copy the result before restoring.",
  "انسخ الناتج قبل الاستعادة."
], [
  "pop rbx",
  "RBX = 91 · EAX = 2",
  "Restore the caller’s value without losing the result.",
  "استعد قيمة المستدعي مع الاحتفاظ بالناتج."
]);
explain("study-align", "Alignment means the address is a multiple of a chosen size. For this ordinary System V call, RSP must be a multiple of 16 immediately before CALL. A saved eight-byte address changes the alignment at entry.", "المحاذاة (alignment) تعني أن العنوان من مضاعفات حجم محدّد. في هذا الاستدعاء العادي يجب أن يكون RSP من مضاعفات 16 قبل CALL مباشرة. يغيّر حفظ عنوان من ثمانية بايتات المحاذاة عند الدخول.", [
  "sub rsp, 8",
  "0x2008 → 0x2000",
  "Reserve eight bytes to align the stack.",
  "احجز ثمانية بايتات لمحاذاة المكدّس."
], [
  "call .helper",
  "0x2000 → 0x1FF8",
  "CALL saves the return address.",
  "تحفظ CALL عنوان العودة."
], [
  "ret",
  "0x1FF8 → 0x2000",
  "The helper returns.",
  "تعود الدالة المساعدة."
], [
  "add rsp, 8",
  "0x2000 → 0x2008",
  "The caller releases its own reservation.",
  "يحرّر المستدعي المساحة التي حجزها."
]);
explain("study-kernel", "The kernel is the part of the operating system that manages resources. A system call requests one of its services. A raw Linux result can encode an error as a negative number. Here we model a read result without requesting input.", "النواة (kernel) هي الجزء من نظام التشغيل الذي يدير الموارد. نداء النظام (system call) طلب خدمة منها. قد تعبّر النتيجة المباشرة في لينكس عن خطأ بعدد سالب. نحاكي هنا نتيجة قراءة دون طلب إدخال.", [
  "mov rax, -9",
  "RAX = −9",
  "Use a supplied result for this example.",
  "نستخدم نتيجة معطاة للمثال."
], [
  "test rax, rax",
  "SF = 1",
  "The sign bit is set. Inspect it before treating the result as a count.",
  "بت الإشارة واحد. افحصه قبل استخدام الناتج عدداً للبايتات."
], [
  "js .error",
  "→ .error",
  "JS takes the branch if the sign flag is set.",
  "تقفز JS إذا كان عَلَم الإشارة واحداً."
]);
explain("study-interfaces", "An argument is an input to a call. The raw Linux x86-64 system call interface uses RDI, RSI, RDX, R10, R8 and R9 for six arguments. The fourth position differs from an ordinary function call. This example models only a byte count.", "الوسيط (argument) قيمة نمرّرها عند الاستدعاء. تستخدم واجهة نداءات نظام لينكس x86-64 السجلات RDI وRSI وRDX وR10 وR8 وR9 للوسائط الستة. يختلف موضع الوسيط الرابع عن استدعاء دالة عادية. نحاكي هنا عدد البايتات فقط.", [
  "mov edx, 8",
  "RDX = 8",
  "Use eight as the third argument of a modeled write.",
  "استخدم ثمانية وسيطاً ثالثاً لعملية كتابة افتراضية."
], [
  "mov eax, 5",
  "RAX = 5",
  "Assume a successful partial result.",
  "افترض نجاح كتابة جزء من البيانات."
], [
  "sub rdx, rax",
  "RDX = 3",
  "Three bytes remain. A negative result would need its own path before subtraction.",
  "بقيت ثلاثة بايتات. النتيجة السالبة تحتاج إلى مسار مستقل قبل الطرح."
]);
explain("asm-encode", "Encoding is the conversion of an instruction to machine bytes. An opcode identifies the operation. An immediate supplies a value within the instruction. Instruction lengths vary.", "الترميز (encoding) تحويل التعليمة إلى بايتات تفهمها الآلة. يحدّد رمز العملية (opcode) ما سيُنفَّذ، وتَرِد القيمة الفورية ضمن التعليمة نفسها. تختلف أطوال التعليمات.", [
  "mov eax, 0x1234",
  "B8 34 12 00 00",
  "B8 selects EAX. The four-byte immediate starts with 34 because the low byte comes first.",
  "يحدّد B8 السجل EAX. تبدأ القيمة الفورية ذات البايتات الأربعة بـ 34 لأن البايت الأقل وزناً يأتي أولاً."
], [
  "ret",
  "C3",
  "The next instruction starts five bytes later and occupies one byte.",
  "تبدأ التعليمة التالية بعد خمسة بايتات وتشغل بايتاً واحداً."
]);
explain("study-decode-origin", "Disassembly turns bytes into instruction text. The decoder needs a starting position and a machine mode. Here we know where 64-bit code starts. A byte can belong to a number inside an instruction even if it also names an operation.", "التفكيك (disassembly) تحويل البايتات إلى تعليمات مقروءة. يحتاج مفكّك التعليمات إلى نقطة بداية ونمط تشغيل. نعرف هنا موضع بداية شيفرة 64 بتاً. قد يكون البايت جزءاً من عدد داخل تعليمة حتى لو كان يصلح رمزاً لعملية.", [
  "00   B8 C3 00 00 00",
  "mov eax, 195",
  "At offset one, C3 belongs to the immediate. Its decimal value is 195.",
  "عند الإزاحة واحد ينتمي C3 إلى القيمة الفورية. قيمته العشرية 195."
], [
  "05   C3",
  "ret",
  "At offset five a new instruction begins. Only this C3 is a return.",
  "عند الإزاحة خمسة تبدأ تعليمة جديدة. هنا فقط يمثّل C3 عودة."
]);
explain("asm-compiler", "A compiler translates source code into machine instructions. Optimization chooses a sequence with the same required behavior. Several instructions can implement one expression, or one instruction can combine several operations.", "يحوّل المترجم (compiler) الشيفرة المصدرية إلى تعليمات آلة. عند التحسين (optimization) يختار سلسلة تحافظ على السلوك المطلوب. قد يحتاج التعبير الواحد إلى عدّة تعليمات، وقد تجمع تعليمة واحدة عدّة عمليات.", [
  "unsigned x = 4;",
  "EDI = 4",
  "Imagine passing x as the first 32-bit integer argument.",
  "تخيّل تمرير x وسيطاً صحيحاً أول بعرض 32 بتاً."
], [
  "lea eax, [rdi+rdi*2+1]",
  "EAX = 4 + 8 + 1 = 13",
  "LEA uses the arithmetic of an address without reading memory. The result uses only the low 32 bits.",
  "تستخدم LEA حساب العنوان من دون قراءة الذاكرة. يقتصر الناتج على أدنى 32 بتاً."
], [
  "ret",
  "EAX = 13",
  "The caller receives 13. Compare the actual compiler listing below.",
  "يتلقّى المستدعي 13. قارن ذلك بقائمة المترجم الفعلية أدناه."
]);
export const compiled = {
  "learn-asm-compiler": {
    source: "unsigned quote(unsigned count) { return 3u * count + 1u; }",
    idea: [
      "The u suffix makes an integer constant unsigned. For count = 4, the expression gives 13. The compiler uses an address calculation to combine a multiplication and addition.",
      "تعني اللاحقة u أن الثابت بلا إشارة. عندما يكون count مساوياً لـ 4 يعطينا التعبير 13. يستخدم المترجم حساب العنوان ليجمع الضرب والجمع في تعليمة واحدة."
    ],
    rows: [
      [
        "lea eax,[rdi+rdi*2+0x1]",
        "8D 44 7F 01",
        "The low 32 bits hold count + twice count + one. No data is loaded.",
        "تحمل البتات الـ32 الدنيا العدد مع ضعفه مضافاً إليهما واحد. لا تُحمّل بيانات من الذاكرة."
      ],
      [
        "ret",
        "C3",
        "Return with EAX equal to 13.",
        "عُد والقيمة 13 في EAX."
      ]
    ]
  },
  "learn-study-cmp": {
    source: "unsigned full(unsigned room, unsigned need) { return need >= room; }",
    idea: [
      "In C a true comparison yields 1 and a false comparison yields 0. Follow full(7, 7). The first argument arrives in EDI, the second in ESI. The order in CMP follows the expression.",
      "في C تعطي المقارنة الصحيحة 1 والخاطئة 0. تتبّع ‎full(7, 7)‎. يصل الوسيط الأول في EDI والثاني في ESI. تتبع CMP ترتيب التعبير."
    ],
    rows: [
      [
        "xor eax,eax",
        "31 C0",
        "XOR sets a bit when its inputs differ. With identical inputs this clears EAX.",
        "تضع XOR واحداً حيث يختلف البتان. مع تطابق المدخلين تصفّر EAX."
      ],
      [
        "cmp esi,edi",
        "39 FE",
        "Compare need with room. Equality clears CF.",
        "قارن المطلوب بالمتاح. عند التساوي يكون CF صفراً."
      ],
      [
        "setae al",
        "0F 93 C0",
        "Set AL to one for unsigned above or equal. The other bits of EAX remain zero.",
        "تضع SETAE واحداً في AL إذا كانت القيمة أكبر أو مساوية بلا إشارة. تبقى بتات EAX الأخرى أصفاراً."
      ],
      [
        "ret",
        "C3",
        "Return 1. Try full(7, 6) to get 0.",
        "أعِد 1. جرّب ‎full(7, 6)‎ لتحصل على 0."
      ]
    ]
  },
  "learn-asm-address": {
    source: "unsigned at(const unsigned *a, unsigned i) { return a[i]; }",
    idea: [
      "The star declares a pointer. The pointed-to values are read-only through a. Assume a contains 3, 5 and 7, and i is 2. The caller must check that the index exists first.",
      "تعلن النجمة عن مؤشّر. نقرأ القيم عبر a دون تعديلها. افترض أن العناصر هي 3 و5 و7 وأن i يساوي 2. على المستدعي التحقّق من وجود العنصر أولاً."
    ],
    rows: [
      [
        "mov esi,esi",
        "89 F6",
        "Writing ESI clears the high half of RSI, making the unsigned index usable in a 64-bit address.",
        "تصفّر الكتابة في ESI النصف الأعلى من RSI ليصلح الفهرس بلا إشارة لحساب عنوان بعرض 64 بتاً."
      ],
      [
        "mov eax,DWORD PTR [rdi+rsi*4]",
        "8B 04 B7",
        "DWORD means four bytes. Read at the base plus eight bytes, giving 7.",
        "تعني DWORD أربعة بايتات. اقرأ عند عنوان البداية مضافاً إليه ثمانية بايتات لتحصل على 7."
      ],
      [
        "ret",
        "C3",
        "The caller reads the result in EAX.",
        "يقرأ المستدعي النتيجة في EAX."
      ]
    ]
  }
};
