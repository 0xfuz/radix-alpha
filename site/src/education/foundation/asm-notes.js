export const notes = {
  literal: [
    "MOV copies the integer into EAX. The low byte is also visible as AL. Writing EAX clears the upper 32 bits. MOV leaves the arithmetic flags alone.",
    "تنسخ MOV العدد إلى EAX. يظهر البايت الأدنى أيضاً باسم AL. تصفّر الكتابة في EAX البتّات العليا البالغ عددها 32 ولا تغيّر أعلام الحساب."
  ],
  fill: [
    "Each pair of hexadecimal digits names one byte. Read the register from its most significant byte on the left to the least significant on the right.",
    "يمثّل كل زوج من الأرقام الست عشرية بايتاً. اقرأ السجل من البايت الأعلى وزناً يساراً إلى الأدنى وزناً يميناً."
  ],
  lanes: [
    "AH names bits 8–15 of RAX. The neighbouring AL still holds 88 in hexadecimal. The other six bytes survive too.",
    "يشير AH إلى البتّات من 8 إلى 15 في RAX. يبقى في AL المجاور العدد 88 بالنظام الست عشري وتبقى البايتات الستة الأخرى أيضاً."
  ],
  clear: [
    "The immediate fills EAX. In 64-bit mode this write also clears all four high bytes, even those that previously held nonzero digits.",
    "تملأ القيمة المباشرة EAX. في نمط 64 بت تمحو هذه الكتابة البايتات الأربعة العليا حتى إن كانت تحتوي قيماً غير صفرية."
  ],
  extend: [
    "MOVZX takes the 16 bits of AX and fills the remaining destination bits with zero. The caller can now read the pair as one unsigned count.",
    "تأخذ MOVZX بتّات AX الستة عشر وتملأ بقية الوجهة بالأصفار. يستطيع المستدعي الآن قراءة الزوج عدداً غير موقّع."
  ],
  finish: [
    "RET takes the saved return address from the stack. The caller reads EAX as an unsigned 32-bit result. Nothing was printed by this function.",
    "تأخذ RET عنوان العودة المحفوظ من المكدّس. يقرأ المستدعي EAX كناتج غير موقّع من 32 بت. لم تطبع الدالة شيئاً."
  ],
  add: [
    "ADD keeps eight result bits. CF records carry past bit 7. OF reports that the signed result would exceed the range −128 to 127. ZF tests for a zero byte and SF copies its high bit.",
    "تحتفظ ADD بثمانية بتّات. يسجّل CF الحمل بعد البت 7، ويشير OF إلى خروج الناتج الموقّع عن المجال من ‎−128 إلى 127. يفحص ZF كون البايت صفراً وينسخ SF البت الأعلى."
  ],
  sub: [
    "SUB keeps the low byte of the difference. CF indicates an unsigned borrow. Subtracting one from zero yields FF, while subtracting one from signed −128 sets OF.",
    "تحتفظ SUB بالبايت الأدنى للفرق. يشير CF إلى الاستلاف في الطرح غير الموقّع. طرح واحد من صفر يعطي FF، وطرحه من ‎−128 الموقّع يضبط OF."
  ],
  mask: [
    "AND retains a bit only where both inputs have a one. The mask 0F has four low ones and four high zeroes. CF and OF clear.",
    "تحتفظ AND بالبت إذا كان واحداً في المدخلين. يحتوي القناع 0F على أربعة آحاد دنيا وأربعة أصفار عليا. يُصفّر CF وOF."
  ],
  fields: [
    "OR sets a bit when either operand supplies a one. Here the low four bits come from the input and the high four come from A. The low field is restricted to 0…15.",
    "تضبط OR البت إذا كان واحداً في أيّ طرف. تأتي البتّات الأربع الدنيا من المدخل والعليا من A. نقيّد الحقل الأدنى بالمجال 0…15."
  ],
  compare: [
    "CMP sets flags as if it subtracted the right operand from AL. It discards the difference. Check that AL still contains the original byte.",
    "تضبط CMP الأعلام كما لو طرحت الطرف الأيمن من AL. تهمل الفرق. لاحظ أن AL لا يزال يحتفظ بالبايت الأصلي."
  ],
  jl: [
    "JL uses the signed comparison. It jumps when the sign flag differs from the overflow flag. A byte of FF represents −1 in this interpretation.",
    "تستخدم JL المقارنة الموقّعة وتقفز عندما يختلف علم الإشارة عن علم الفيض. يمثّل FF العدد ‎−1 في هذا التفسير."
  ],
  jb: [
    "JB jumps for an unsigned value strictly below the limit. A borrow sets CF. Equality sets ZF but leaves CF clear, so the jump is skipped.",
    "تقفز JB للقيم غير الموقّعة الأصغر تماماً من الحد. يضبط الاستلاف CF. يضبط التساوي ZF دون CF فلا يحدث القفز."
  ],
  yes: [
    "The branch landed on the label. Return one to represent a true comparison.",
    "وصل القفز إلى التسمية. جهّز الواحد لتمثيل نتيجة صحيحة."
  ],
  no: [
    "The branch fell through. Record zero for a false comparison.",
    "تابع التنفيذ دون قفز. سجّل صفراً لنتيجة خاطئة."
  ],
  skip: [
    "An unconditional jump bypasses the alternative assignment so the chosen value survives.",
    "يتخطّى القفز غير المشروط الإسناد البديل فيبقى الناتج المختار."
  ],
  count: [
    "ECX counts how many terms remain. EAX starts at zero because no terms have been added.",
    "يعدّ ECX الحدود المتبقية. يبدأ EAX بصفر لأننا لم نجمع أيّ حد بعد."
  ],
  test: [
    "TEST combines ECX with itself using bitwise AND and only records flags. ZF is one exactly when the count is zero.",
    "تجري TEST عملية AND بين ECX ونفسه وتسجّل الأعلام فقط. يساوي ZF واحداً عندما يكون العدّاد صفراً بالضبط."
  ],
  empty: [
    "JZ skips the body for an empty sum. Without the check, decrementing zero would wrap to a very large unsigned count.",
    "تتخطّى JZ الجسم للمجموع الفارغ. لولا الفحص لالتفّ الصفر بعد إنقاصه إلى عدد غير موقّع كبير جداً."
  ],
  accumulate: [
    "Add the current term to EAX. ECX still identifies the term just consumed.",
    "أضف الحدّ الحالي إلى EAX. لا يزال ECX يحدّد الحدّ الذي جمعناه للتو."
  ],
  decrement: [
    "Subtract one from ECX. These flags replace the flags from ADD, so the next branch tests the remaining count.",
    "اطرح واحداً من ECX. تحل هذه الأعلام محل أعلام ADD لذلك يفحص الفرع التالي العدد المتبقي."
  ],
  again: [
    "JNZ repeats only when ZF is clear. Trace the last pass and check that the value one was included exactly once.",
    "تكرّر JNZ الحلقة عندما يكون ZF صفراً. تتبّع آخر دورة وتحقّق من جمع الواحد مرة واحدة بالضبط."
  ],
  pack: [
    "PUSH reserves eight bytes and stores a sign-extended immediate. The lowest four addresses hold the four items in little-endian order. The other four bytes are outside our logical array.",
    "تحجز PUSH ثمانية بايتات وتخزّن قيمة مباشرة بعد تمديد الإشارة. تشغل عناصرنا الأربعة العناوين الدنيا بترتيب الأقل وزناً أولاً. البايتات الباقية خارج المصفوفة المنطقية."
  ],
  index: [
    "Writing ECX zero-extends into RCX. The index counts bytes because each element occupies one byte.",
    "تمدّ الكتابة في ECX القيمة بأصفار إلى RCX. يعدّ الفهرس بايتات لأن كل عنصر يشغل بايتاً واحداً."
  ],
  bound: [
    "Compare the unsigned index with the element count, four. The last valid index is three.",
    "قارن الفهرس غير الموقّع بعدد العناصر وهو أربعة. آخر فهرس صالح ثلاثة."
  ],
  reject: [
    "JAE means above or equal in an unsigned comparison. CF clear means no borrow, so the index is at least four and the load is bypassed.",
    "تعني JAE أكبر أو يساوي في المقارنة غير الموقّعة. إذا كان CF صفراً فلا استلاف، أي أن الفهرس أربعة فأكثر، فتُتخطّى القراءة."
  ],
  sentinel: [
    "Return 256 as a distinct failure code. No single byte can equal it. The invalid index never reached the load.",
    "أعد 256 رمزاً منفصلاً للفشل. يستحيل أن يساويه بايت واحد. لم يصل الفهرس المرفوض إلى تعليمة القراءة."
  ],
  address: [
    "LEA computes RSP plus the index. The highlighted location is the target, still unread. RDX holds an address.",
    "تحسب LEA مجموع RSP والفهرس. الموقع المميّز هو الهدف ولم نقرأه بعد. يحمل RDX عنواناً."
  ],
  load: [
    "BYTE PTR selects one byte at the address inside brackets. MOVZX reads that byte and fills the rest of EAX with zeroes.",
    "تحدّد BYTE PTR بايتاً واحداً عند العنوان بين المعقوفتين. تقرأه MOVZX وتملأ بقية EAX بأصفار."
  ],
  release: [
    "POP removes the temporary stack word into RDX. RSP is back at the caller’s return address. Releasing space does not erase it.",
    "تنقل POP كلمة المكدّس المؤقتة إلى RDX. عاد RSP إلى عنوان عودة المستدعي. تحرير الحيّز لا يمحو محتوياته."
  ],
  push: [
    "PUSH reduces RSP by eight and copies RAX to the new top. Changing RAX later cannot change the saved copy.",
    "تنقص PUSH قيمة RSP بمقدار ثمانية وتنسخ RAX إلى القمة الجديدة. تغيير RAX لاحقاً لا يغيّر النسخة المحفوظة."
  ],
  pop: [
    "POP restores the saved eight bytes to RAX and advances RSP by eight. The value now survives the intervening zero write.",
    "تستعيد POP البايتات الثمانية في RAX ثم تزيد RSP بثمانية. بقيت القيمة رغم كتابة الصفر بين العمليتين."
  ],
  save: [
    "RBX belongs to the caller across this call. Save all 64 bits before touching EBX. The caller’s value 55 hex is illustrative.",
    "يجب حفظ RBX للمستدعي. احفظ البتّات الـ64 كلها قبل تعديل EBX. قيمة المستدعي 55 بالست عشري افتراضية."
  ],
  scratch: [
    "Writing EBX clears the upper half of RBX too. This is why a full-width save was necessary.",
    "تصفّر الكتابة في EBX النصف الأعلى من RBX أيضاً. لهذا لزم حفظ السجل كاملاً."
  ],
  copy: [
    "Copy the working value into the result register before restoring any saved state.",
    "انسخ قيمة العمل إلى سجل الناتج قبل استرجاع الحالة المحفوظة."
  ],
  restore: [
    "Restore the caller’s RBX without touching EAX. The result and the preserved value have different destinations.",
    "استعد RBX الخاص بالمستدعي دون لمس EAX. للناتج والقيمة المحفوظة وجهتان مختلفتان."
  ],
  argument: [
    "For the small unsigned argument in this System V example, the caller sets EDI. Writing it also clears the high half of RDI.",
    "يضع المستدعي الوسيط الصحيح غير الموقّع في EDI في مثال System V هذا. تصفّر الكتابة أيضاً النصف الأعلى من RDI."
  ],
  align: [
    "At entry RSP ends in 8. Saving the example RBP value 2100 hex makes RSP divisible by 16 before the next call.",
    "ينتهي RSP عند الدخول بالرقم 8. حفظ قيمة RBP الافتراضية 2100 بالست عشري يجعل RSP يقبل القسمة على 16 قبل الاستدعاء التالي."
  ],
  call: [
    "CALL saves the address of the next instruction and transfers control to .scale. Here 5050 hex stands for the address of POP. It is not an argument.",
    "تحفظ CALL عنوان التعليمة التالية وتنقل التحكم إلى ‎.scale. يرمز 5050 بالست عشري إلى عنوان POP وليس وسيطاً."
  ],
  scale: [
    "LEA adds the base, twice the index and one. Using RDI twice computes 3x + 1 without reading memory. EAX takes the low 32 bits.",
    "تجمع LEA الأساس وضعف الفهرس وواحداً. استخدام RDI مرتين يحسب 3x + 1 دون قراءة الذاكرة. يستقبل EAX البتّات الـ32 الدنيا."
  ],
  resume: [
    "The helper’s RET consumes the top return address. Control resumes at POP, with the computed result still in EAX.",
    "تستهلك RET الخاصة بالدالة المساعدة عنوان العودة عند القمة. يُستأنف التنفيذ عند POP والناتج ما زال في EAX."
  ],
  popbp: [
    "Restore the saved RBP. The caller’s own return address is now at the top again.",
    "استرجع RBP المحفوظ. أصبح عنوان عودة المستدعي في القمة مجدداً."
  ],
  fourth: [
    "Stage an example fourth integer argument in ECX, the low half of RCX, as in a System V function call.",
    "جهّز مثالاً للوسيط الصحيح الرابع في ECX، النصف الأدنى من RCX، كما في استدعاء دالة وفق System V."
  ],
  kernel: [
    "Linux x86-64 uses R10 for the fourth system call argument. SYSCALL would overwrite RCX with a return address. This example only copies the value and never enters the kernel.",
    "يستخدم لينكس x86-64 السجل R10 للوسيط الرابع لنداء النظام. تكتب SYSCALL عنوان عودة في RCX. ينسخ هذا المثال القيمة فقط ولا يدخل النواة."
  ],
  magic: [
    "The first four file bytes identify ELF. The next two specify 64-bit layout and little-endian data. These are file offsets. No instruction has executed.",
    "تعرّف البايتات الأربعة الأولى صيغة ELF. يحدّد التاليان بنية 64 بت وترتيب الأقل وزناً أولاً. هذه إزاحات ملف ولم تُنفّذ أيّ تعليمة."
  ],
  section: [
    "01 00 identifies a relocatable object. 3E 00 selects x86-64. The section table locates the six bytes of .text at file offset 40 hex in this build.",
    "يحدّد 01 00 ملف كائن قابلًا لإعادة التموضع، ويحدّد 3E 00 معمارية x86-64. يحدّد جدول الأقسام موقع بايتات ‎.text الستة عند الإزاحة 40 بالست عشري في هذا البناء."
  ],
  decode: [
    "B8 selects MOV into EAX here. Read the next four bytes as one little-endian immediate. The register shows the effect if entered at this instruction.",
    "يحدّد B8 هنا تعليمة MOV إلى EAX. اقرأ البايتات الأربعة التالية قيمة مباشرة واحدة بالأقل وزناً أولاً. يعرض السجل الأثر عند البدء من هذه التعليمة."
  ],
  returnByte: [
    "C3 encodes a near RET. It follows all four bytes of the immediate, even when some are zero. Decoding from the wrong byte changes the interpretation.",
    "يرمّز C3 تعليمة RET قريبة. يأتي بعد بايتات القيمة المباشرة الأربعة حتى لو كان بعضها صفراً. البدء من بايت خاطئ يغيّر التفسير."
  ]
};
function study(title, concept, experiment, second) {
  return {
    title,
    concept,
    experiment,
    second
  };
}
export const studies = {
  lanes: study([
    "One register, overlapping names",
    "سجل واحد وأسماء متداخلة"
  ], [
    "A register is a small storage location inside the processor. RAX names 64 bits. AX selects the low sixteen, made of AH above AL. An alias names part of the same storage. Replacing the second byte changes the number by a multiple of 256.",
    "السجل موضع تخزين صغير داخل المعالج. يشير RAX إلى 64 بت ويحدّد AX الستة عشر الأدنى ويتكوّن من AH فوق AL. يشير الاسم البديل إلى جزء من التخزين نفسه. تغيير البايت الثاني يغيّر العدد بمضاعف للعدد 256."
  ], [
    "Set AH to zero. Predict which two digits remain in AX. Compare with a write to EAX.",
    "اجعل AH صفراً. توقّع الرقمين الباقيين في AX ثم قارن بكتابة في EAX."
  ], "clear"),
  clear: study([
    "Writing EAX",
    "الكتابة في EAX"
  ], [
    "Intel syntax puts the destination first. In mov eax, 42 the destination is a register and the source is an immediate, a number encoded in the instruction. A 32-bit general register write defines all 64 bits in long mode.",
    "تبدأ صياغة Intel بالوجهة. في mov eax, 42 الوجهة سجل والمصدر قيمة مباشرة مرمّزة داخل التعليمة. تحدّد الكتابة في سجل عام بحجم 32 بت البتات الـ64 كلها في نمط 64 بت."
  ], [
    "Start with nonzero high bytes. Compare a write of 60 to EAX with one to AH. Which write preserves AL?",
    "ابدأ ببايتات عليا غير صفرية. قارن كتابة 60 في EAX بكتابتها في AH. أيهما تحفظ AL؟"
  ], "lanes"),
  add: study([
    "Adding at a fixed width",
    "الجمع بعرض ثابت"
  ], [
    "Eight bits have 256 possible patterns. The same pattern can represent an unsigned quantity or a signed two’s complement integer. The adder produces the same bits in both cases. Choose the flag that answers your question.",
    "لثمانية بتات 256 نمطاً ممكناً. يمكن أن يمثّل النمط نفسه كمية غير موقّعة أو عدداً موقّعاً بمتمّم الاثنين. ينتج الجامع البتّات نفسها في الحالتين. اختر العلم الذي يجيب عن سؤالك."
  ], [
    "Compare 127 + 1 with 255 + 1. Describe the difference between signed overflow and an unsigned carry.",
    "قارن 127 + 1 مع 255 + 1. صف الفرق بين الفيض الموقّع والحمل غير الموقّع."
  ], "sub"),
  sub: study([
    "Subtract and borrow",
    "الطرح والاستلاف"
  ], [
    "The destination width limits what can be retained. Read the low eight bits after subtraction before interpreting the result as signed or unsigned. A cleared carry after subtraction means no unsigned borrow was needed.",
    "يحدّد عرض الوجهة ما يمكن حفظه. اقرأ البتّات الثمانية الدنيا بعد الطرح قبل تفسير الإشارة. يعني تصفير علم الحمل بعد الطرح عدم الحاجة إلى استلاف غير موقّع."
  ], [
    "Try 0, 1 and 128. Which result is zero? Which input crosses the signed boundary?",
    "جرّب 0 و1 و128. أي نتيجة تساوي صفراً؟ وأي مدخل يتجاوز الحدّ الموقّع؟"
  ], "add"),
  mask: study([
    "Extract a four-bit field",
    "استخراج حقل من أربعة بتّات"
  ], [
    "One hexadecimal digit represents four bits. A mask is a pattern used to keep or clear selected positions. Compare the high and low halves of AD before and after applying 0F.",
    "يمثّل الرقم الست عشري أربعة بتّات. القناع نمط يُبقي مواضع مختارة أو يمحوها. قارن نصفي AD قبل تطبيق القناع 0F وبعده."
  ], [
    "Find two different bytes that both yield 13. What information cannot be reconstructed?",
    "جد بايتين مختلفين يعطيان 13. ما المعلومات التي لا يمكن استعادتها؟"
  ], "fields"),
  fields: study([
    "Combine two fields",
    "دمج حقلين"
  ], [
    "Our byte carries a tag A in the high half and a count in the low half. OR combines them because no position has two owners. A count wider than four bits could change the tag.",
    "يحمل البايت الوسم A في النصف الأعلى والعدد في النصف الأدنى. تجمعهما OR لأن كل موضع يخصّ حقلاً واحداً. قد يغيّر عدد أكبر من أربعة بتّات الوسم."
  ], [
    "Pack 9 with tag A. Use the extraction example on the resulting byte and recover the count.",
    "اجمع 9 مع الوسم A ثم طبّق مثال الاستخراج على البايت الناتج واستعد العدد."
  ], "mask"),
  branch: study([
    "Follow an unsigned decision",
    "تتبّع قرار غير موقّع"
  ], [
    "An instruction pointer tells the processor where to fetch the next instruction. A label names a destination. Unless a branch redirects execution, it continues at the next instruction. Source line numbers here are navigation aids, not instruction addresses.",
    "يدل مؤشّر التعليمة المعالج على موضع جلب التعليمة التالية. تسمّي العلامة وجهة. يستمر التنفيذ إلى التعليمة التالية ما لم يغيّر الفرع المسار. أرقام الأسطر هنا للتتبّع وليست عناوين تعليمات."
  ], [
    "Trace inputs 3 and 4. Locate the last instruction common to both paths before they diverge.",
    "تتبّع 3 و4. حدّد آخر تعليمة مشتركة قبل افتراق المسارين."
  ], "signed"),
  signed: study([
    "Signed comparison",
    "مقارنة موقّعة"
  ], [
    "For a signed byte, values from 80 to FF in hexadecimal denote negative numbers. Subtract 256 from the unsigned reading to recover the signed value. The jump chooses how to interpret the flags left by CMP.",
    "في البايت الموقّع تمثّل القيم الست عشرية من 80 إلى FF أعداداً سالبة. اطرح 256 من القراءة غير الموقّعة لاستعادة القيمة الموقّعة. تختار تعليمة القفز كيف تفسّر الأعلام التي تركتها CMP."
  ], [
    "Test 127, 128 and 255. Change the question from negative to below four and choose the correct jump.",
    "اختبر 127 و128 و255. غيّر السؤال من سالب إلى أقل من أربعة واختر القفزة المناسبة."
  ], "branch"),
  sum: study([
    "A loop that can run zero times",
    "حلقة قد لا تنفّذ أي دورة"
  ], [
    "At the top of each pass ECX holds the next term and EAX contains the terms already processed. This statement remains true on every visit. The last instruction that sets flags before JNZ is SUB, so the branch follows the counter.",
    "في بداية كل دورة يحمل ECX الحدّ التالي ويحوي EAX مجموع الحدود السابقة. تبقى هذه العبارة صحيحة عند كل زيارة. آخر تعليمة تضبط الأعلام قبل JNZ هي SUB لذا يتبع الفرع العدّاد."
  ], [
    "Start at 3 and list the values of EAX at the loop entrance. Then test 0. Why is the first branch essential?",
    "ابدأ من 3 ودوّن قيم EAX عند مدخل الحلقة ثم اختبر 0. لماذا يلزم الفرع الأول؟"
  ], "branch"),
  load: study([
    "An address and its contents",
    "العنوان ومحتواه"
  ], [
    "Store four readings in order. Each address names one byte. LEA calculates a location. A later load reads from that location. A scaled index for wider elements multiplies the index by the element size before adding the base.",
    "خزّن أربع قراءات بالترتيب. يسمّي كل عنوان بايتاً. تحسب LEA الموقع ثم تقرأ تعليمة تحميل لاحقة منه. للعناصر الأعرض نضرب الفهرس بحجم العنصر قبل إضافته إلى الأساس."
  ], [
    "Move the index from 0 to 3. Compare the address difference with the difference between the values.",
    "غيّر الفهرس من صفر إلى 3. قارن فرق العنوانين بالفرق بين القيمتين."
  ], "extent"),
  extent: study([
    "Validate a logical bound",
    "التحقّق من حدّ منطقي"
  ], [
    "The stack word occupies eight bytes but only four belong to the record. A valid machine address alone cannot establish membership. The guard must run before using an index. This trace models the checked path only.",
    "تشغل كلمة المكدّس ثمانية بايتات لكن أربعة فقط تخصّ السجل. صلاحية العنوان وحدها لا تثبت انتماءه. يجب فحص الفهرس قبل استعماله. يحاكي هذا التتبّع المسار المحمي فقط."
  ], [
    "Check indices 3, 4 and 5. Write a regression test that fails if the equality case reaches MOVZX.",
    "افحص الفهارس 3 و4 و5. اكتب اختباراً يفشل إذا وصلت حالة التساوي إلى MOVZX."
  ], "load"),
  stack: study([
    "Keep a value across an overwrite",
    "حفظ قيمة عند استبدالها"
  ], [
    "The stack is a last-in, first-out region. Here RSP points at the occupied top and a 64-bit push moves toward smaller addresses. Saving a number makes a separate copy in memory.",
    "المكدّس منطقة يخرج منها آخر ما دخل أولاً. يشير RSP هنا إلى القمة المشغولة وتتحرّك عملية الدفع بحجم 64 بت نحو العناوين الأصغر. ينشئ حفظ العدد نسخة مستقلة في الذاكرة."
  ], [
    "Find the moment when RAX is zero but the saved value remains. Predict the register after POP.",
    "حدّد متى يكون RAX صفراً مع بقاء القيمة المحفوظة. توقّع السجل بعد POP."
  ], "saved"),
  saved: study([
    "The caller’s register",
    "سجل المستدعي"
  ], [
    "A calling convention assigns responsibilities to both sides of a call. System V AMD64 allows a function to use RBX if it restores the original value before returning. The caller expects no such promise for RAX.",
    "توزّع اتفاقية الاستدعاء المسؤوليات بين الطرفين. تسمح System V AMD64 باستعمال RBX إذا أُعيد إلى قيمته الأصلية قبل العودة. لا يتوقّع المستدعي الضمان نفسه للسجل RAX."
  ], [
    "Compare EAX and RBX immediately before RET. Which value is an answer and which is a promise kept?",
    "قارن EAX وRBX قبل RET مباشرة. أيهما إجابة وأيهما قيمة حُفظت وفق الاتفاق؟"
  ], "call"),
  call: study([
    "Through a call and back",
    "داخل استدعاء الدالة ثم العودة"
  ], [
    "The caller places one argument in EDI. CALL saves where to resume. The helper returns a value in EAX. Two RET instructions are needed because there are two calls including the external caller. Only selected stack words are shown.",
    "يضع المستدعي وسيطاً في EDI. تحفظ CALL موضع الاستئناف. تعيد الدالة المساعدة قيمة في EAX. نحتاج إلى تعليمتي RET لوجود استدعاءين يشملان المستدعي الخارجي. نعرض كلمات مختارة من المكدّس فقط."
  ], [
    "Mark RSP at entry, just before CALL, inside the helper and on return. Compare with the inlined calculation.",
    "دوّن RSP عند الدخول وقبل CALL وداخل الدالة المساعدة وعند العودة. قارن بحساب داخل الدالة نفسها."
  ], "scale"),
  scale: study([
    "Read compiler output",
    "قراءة ناتج المترجم"
  ], [
    "For unsigned scale(unsigned x) { return 3*x+1; } GCC 16.2 with -O2 -masm=intel emitted lea eax, 1[rdi+rdi*2] and ret. Our wrapper loads a chosen value into EDI before the equivalent calculation. Different builds may choose different instructions.",
    "للدالة unsigned scale(unsigned x) { return 3*x+1; } ولّد GCC 16.2 بالخيارين ‎-O2 -masm=intel التعليمتين lea eax, 1[rdi+rdi*2] ثم ret. يجهّز مثالنا EDI بقيمة مختارة قبل الحساب المكافئ. قد تختار إصدارات أخرى تعليمات مختلفة."
  ], [
    "Write the formula as x + x + x + 1. Check inputs 0 and 5. Explain why no memory read appears.",
    "اكتب الصيغة x + x + x + 1. افحص 0 و5 واشرح لماذا لا تظهر قراءة للذاكرة."
  ], "call"),
  interface: study([
    "Two ways to pass an argument",
    "طريقتان لتمرير وسيط"
  ], [
    "An ordinary function and the Linux kernel are different destinations with different register agreements. This rehearsal stages a small fourth argument only. It makes no system call and requests no service.",
    "الدالة العادية ونواة لينكس وجهتان باتفاقيتين مختلفتين للسجلّات. يحاكي هذا المثال إعداد وسيط رابع صغير فقط. لا ينفّذ نداء نظام ولا يطلب خدمة."
  ], [
    "Track the same number across three names. Identify the copy that would be needed before changing interfaces.",
    "تتبّع العدد نفسه عبر ثلاثة أسماء وحدّد النسخة اللازمة قبل تغيير الواجهة."
  ], "call"),
  elf: study([
    "From an ELF file to an instruction",
    "من ملف ELF إلى تعليمة"
  ], [
    "The assembler writes a relocatable object. Its header locates a table describing sections. Our GNU as build places .text at file offset 0x40. Other objects can place it elsewhere. Use the section’s offset and size before decoding. Header bytes describe the file and are never part of this routine.",
    "ينشئ المجمّع ملف كائن قابلًا لإعادة التموضع. تحدّد ترويسته مكان جدول يصف الأقسام. وضع GNU as في هذا البناء قسم ‎.text عند إزاحة الملف 0x40. قد يختلف المكان في ملفات أخرى. راجع إزاحة القسم وحجمه قبل التفكيك. تصف بايتات الترويسة الملف ولا تنتمي إلى الدالة."
  ], [
    "Compare 1 and 256. Locate the changed immediate bytes and prove that the instruction length stays fixed.",
    "قارن 1 و256. حدّد بايتات القيمة المباشرة التي تغيّرت وأثبت ثبات طول التعليمة."
  ], "clear")
};
export const byLesson = {};
for (const [routine, lessons] of Object.entries({
  lanes: "asm-alias study-operands",
  clear: "study-mnemonic asm-cpu study-units",
  add: "asm-sum study-overflow",
  sub: "study-sub",
  mask: "asm-bits asm-byte asm-mask",
  fields: "study-fields asm-hex",
  branch: "study-cmp study-rip asm-jump",
  signed: "study-fall",
  sum: "asm-repeat study-loop-proof",
  load: "asm-memory study-load asm-address",
  stack: "asm-stack-pair",
  call: "study-call-site study-align asm-abi",
  saved: "study-preserve-reg",
  scale: "study-return asm-compiler",
  interface: "study-kernel study-interfaces",
  elf: "asm-encode study-decode-origin"
})){
  for (const name of lessons.split(" ")){
    byLesson["learn-" + name] = routine;
  }
}
