import { pair as p } from "./model.js";
import { example, workshop } from "./construction.js";
const intel = "https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html";
export const asmLesson = (spec)=>workshop({
    mode: "asm-section",
    reference: intel,
    ...spec
  });
export function assembly(lines, bytes, note) {
  return example([
    [
      ".intel_syntax noprefix",
      "Select Intel operand order and unprefixed register names.",
      "اختر ترتيب معاملات إنتل وأسماء سجلات بلا بادئة."
    ],
    [
      ".text",
      "Select the code section whose bytes we inspect.",
      "اختر قسم الشيفرة الذي نفحص بايتاته."
    ],
    ...lines
  ], bytes, note);
}
export const arithmetic = {
  id: "asm-arithmetic",
  course: "assembly",
  title: p("Trace register lanes and decisions", "تتبّع أجزاء السجل والقرارات"),
  lessons: [
    asmLesson({
      id: "asm-alias",
      title: p("Determine the width of a register write", "تحديد عرض الكتابة في سجل"),
      minutes: 23,
      simulator: "register",
      concept: p("RAX names a 64-bit architectural register. AL names bits 0–7, AH bits 8–15, and AX bits 0–15. These are overlapping names for the same stored value. Writes of eight or sixteen bits preserve the other bits. In 64-bit mode writing EAX, the 32-bit name, also clears the upper 32 bits of RAX. Mark the starting register with nonzero high bits so that clearing and preserving give different predictions.", "يسمّي RAX سجلاً معمارياً من 64 بتاً. يسمّي AL البتات 0–7 وAH البتات 8–15 وAX البتات 0–15. هذه أسماء متداخلة للقيمة المخزنة نفسها. تحفظ الكتابة بعرض ثمانية أو ستة عشر بتاً سائر البتات. في نمط 64 بتاً تؤدي الكتابة في EAX ذي 32 بتاً إلى تصفير النصف العلوي من RAX. ضع بتات عليا غير صفرية في البداية لتمييز التصفير عن الحفظ."),
      syntax: p("In mov ax, 1 the destination spelling selects the width; 1 is the immediate source. The listing is read from low file offset to high offset. A multi-byte immediate stores its least significant byte first on x86. That ordering describes file bytes and is separate from which register lanes change.", "في mov ax, 1 تحدّد تهجئة الوجهة عرضها والقيمة 1 مصدر فوري. تُقرأ القائمة من إزاحة الملف المنخفضة إلى العالية. يُخزّن المعامل الفوري متعدد البايتات بايته الأقل أهمية أولاً على x86. يخص هذا الترتيب بايتات الملف ويختلف عن تحديد الأجزاء المتغيّرة من السجل."),
      build (i) {
        const dst = [
          "al",
          "ax",
          "eax"
        ][i];
        return assembly([
          [
            "mov " + dst + ", 1",
            "Select the named destination and write one.",
            "اختر الوجهة المسمّاة واكتب واحداً فيها."
          ]
        ], [
          "b0 01",
          "66 b8 01 00",
          "b8 01 00 00 00"
        ][i], p("Assuming RAX starts with all bits set, sketch the preserved lanes first. Then use Core to compare the register result. The bytes above come from assembly.", "بافتراض أن كل بتات RAX مضبوطة ارسم الأجزاء المحفوظة أولاً ثم قارن النتيجة في Core. البايتات أعلاه ناتج التجميع."));
      },
      fault: ".intel_syntax noprefix\n.text\nmov ax, al",
      diagnosis: p("The operands have different widths and this mov form cannot select a conversion policy. State the intended destination width before choosing an instruction.", "للمعاملين عرضان مختلفان ولا يحدّد هذا الشكل من mov سياسة تحويل. حدّد عرض الوجهة المقصود قبل اختيار تعليمة."),
      task: p("Write one to EAX and predict both instruction bytes and the high half of RAX from an all-ones start.", "اكتب واحداً في EAX وتنبّأ ببايتات التعليمة والنصف العلوي من RAX بدءاً من سجل كل بتاته واحد."),
      starter: ".intel_syntax noprefix\n.text\nmov ",
      hints: [
        p("Use the 32-bit alias.", "استعمل اسم 32 بتاً."),
        p("The immediate occupies four bytes in this form.", "يشغل الفوري أربعة بايتات في هذا الشكل.")
      ],
      independent: p("Choose a starting RAX with distinct bytes. Repeat the same immediate write to AH, AX and EAX in separate Core trials. Supply initial value, changed lanes and a symbol key for cleared versus preserved lanes.", "اختر RAX ابتدائياً ببايتات مميزة. كرّر كتابة القيمة الفورية نفسها في AH وAX وEAX في تجارب Core منفصلة. قدّم القيمة الابتدائية والأجزاء المتغيرة ومفتاحاً يميّز المُصفّر عن المحفوظ."),
      question: p("After mov eax, 1, how many one-bits remain in bits 32–63?", "بعد mov eax, 1 كم بتاً مضبوطاً يبقى في البتات 32–63؟"),
      answer: "0",
      why: p("A 32-bit general-register write clears that half in 64-bit mode.", "تُصفّر كتابة سجل عام بعرض 32 بتاً ذلك النصف في نمط 64 بتاً.")
    }),
    asmLesson({
      id: "asm-sum",
      title: p("Interpret fixed-width addition and its flags", "تفسير الجمع محدد العرض وأعلامه"),
      minutes: 28,
      simulator: "register",
      concept: p("An eight-bit destination can hold 256 bit patterns. Adding one to ff leaves 00 in the destination and a carry out of the unsigned range. The carry flag CF records that event. The overflow flag OF answers a different question: would the exact sum fit the signed eight-bit range from −128 through 127? ZF is set when the stored result is zero. Use the operand width and interpretation together when describing an observation.", "للبايت 256 نمطاً ممكناً. إذا أضفنا واحداً إلى FF بقي في البايت 00 وسجّل عَلَم الحمل CF البتّ الزائد. أمّا عَلَم التجاوز OF فيبيّن هل تجاوز المجموع مجال الأعداد ذات الإشارة من ‎−128 إلى 127. يصبح ZF واحداً إذا كان الناتج المخزّن صفراً. لتفسير الأعلام حدّد أولاً عرض العملية وهل تقرأ الأعداد بإشارة أم بلا إشارة."),
      syntax: p("mov establishes the initial byte and leaves arithmetic flags unchanged. add al, 1 reads AL, adds the immediate and writes the low eight result bits back. The instruction also sets the arithmetic flags from this operation. A later flag-writing instruction can erase that evidence.", "تنسخ MOV البايت الأول دون تغيير الأعلام. تقرأ التعليمة ‎add al, 1‎ قيمة AL وتضيف إليها واحداً ثم تكتب أدنى ثمانية بتات من الناتج في AL وتحدّث الأعلام. افحصها قبل أن تغيّرها تعليمة لاحقة."),
      build (i) {
        const x = [
          "01",
          "7f",
          "ff"
        ][i];
        return assembly([
          [
            "mov al, 0x" + x,
            "Load the documented starting byte.",
            "حمّل البايت الابتدائي المحدّد."
          ],
          [
            "add al, 1",
            "Add one at eight-bit width and update the flags.",
            "أضف واحداً بعرض ثمانية بتات وحدّث الأعلام."
          ]
        ], "b0 " + x + " 04 01", [
          p("01 → 02. Both signed and unsigned answers fit.", "من 01 إلى 02. تتّسع النتيجة بتفسيريها."),
          p("7f → 80. Signed 127 plus one is outside range: OF=1, CF=0.", "من 7f إلى 80. يتجاوز 127 زائد واحد مجال الإشارة: OF=1 وCF=0."),
          p("ff → 00. Unsigned 255 plus one carries: CF=1, ZF=1, OF=0.", "من ff إلى 00. ينتج حمل من 255 زائد واحد بلا إشارة: CF=1 وZF=1 وOF=0.")
        ][i]);
      },
      fault: ".intel_syntax noprefix\n.text\nadd al, ax",
      diagnosis: p("This add expects operands of compatible widths. Choose eight-bit input for this experiment so the calculation and the flag predictions use the same width.", "يتطلّب هذا الجمع معاملات متوافقة العرض. اختر مدخلاً من ثمانية بتات كي يعتمد الحساب وتوقّع الأعلام العرض نفسه."),
      task: p("Construct the ff-plus-one trial. Record expected instruction bytes, result, CF, OF and ZF separately.", "أنشئ تجربة ff زائد واحد وسجّل بايتات التعليمة المتوقعة والنتيجة وCF وOF وZF منفصلة."),
      starter: ".intel_syntax noprefix\n.text\nmov al, 0xff\n",
      hints: [
        p("Keep the destination spelling AL.", "حافظ على تهجئة الوجهة AL."),
        p("Compare both signed and unsigned interpretations.", "قارن تفسيري العدد بإشارة وبلا إشارة.")
      ],
      independent: p("Choose a pair of additions where only one sets OF. Use the Core register simulator and explain why reading CF alone cannot identify signed overflow.", "اختر عمليتي جمع تضبط إحداهما فقط OF. استخدم محاكي السجل في Core وعلّل عجز CF وحدها عن تحديد التجاوز بإشارة."),
      question: p("For 7f plus one in AL, what is CF?", "ما قيمة CF عند جمع 7f وواحد في AL؟"),
      answer: "0",
      why: p("128 fits the unsigned eight-bit range, even though the signed result overflows.", "يتّسع مجال الثمانية بتات بلا إشارة للعدد 128 رغم تجاوز نتيجة التفسير ذي الإشارة.")
    }),
    asmLesson({
      id: "asm-mask",
      title: p("Select a field with a bit mask", "انتقاء حقل بقناع بتّي"),
      minutes: 22,
      concept: p("A field may occupy only a few bits of a status byte. A mask is another pattern assigning each position a rule. Bitwise AND keeps a one only where both inputs have one; OR sets a bit where either has one. Work column by column. A mask defines which information a derived observation retains, so keep the original byte alongside an extracted field.", "قد يشغل الحقل بضعة بتات فقط من بايت حالة. القناع نمط آخر يحدد قاعدة لكل موضع. يحتفظ AND بواحد حيث يكون كلا المدخلين واحداً، ويضع OR واحداً حيث يكون أحدهما واحداً. اعمل عموداً عموداً. يحدد القناع المعلومات التي تحتفظ بها المشاهدة المشتقة فاحفظ البايت الأصلي بجانب الحقل المستخرج."),
      syntax: p("and al, 0x0f uses 00001111 as its mask, clearing the high half of AL. or al, 0x10 sets bit four and preserves the others. Both update the destination in place. The prefix 0x selects hexadecimal notation; it is absent from the encoded bytes.", "تستخدم and al, 0x0f القناع 00001111 فتمحو النصف الأعلى من AL. وتضبط or al, 0x10 البت الرابع وتحفظ الباقي. تحدّث العمليتان الوجهة في موضعها. تدلّ البادئة 0x على التدوين الست عشري ولا تدخل في البايتات المشفّرة."),
      build (i) {
        const op = [
          "and al, 0x0f",
          "and al, 0xf0",
          "or al, 0x10"
        ][i];
        return assembly([
          [
            "mov al, 0xa5",
            "Start from 10100101 in every trial.",
            "ابدأ من 10100101 في كل تجربة."
          ],
          [
            op,
            "Align the mask and the starting byte by their least significant bits.",
            "حاذِ القناع والبايت الابتدائي بحسب بتّيهما الأقل أهمية."
          ]
        ], "b0 a5 " + [
          "24 0f",
          "24 f0",
          "0c 10"
        ][i], [
          p("a5 AND 0f retains 05.", "يحتفظ a5 AND 0f بالقيمة 05."),
          p("a5 AND f0 retains a0.", "يحتفظ a5 AND f0 بالقيمة a0."),
          p("a5 OR 10 sets bit four, producing b5.", "يضبط a5 OR 10 البت الرابع فينتج b5.")
        ][i]);
      },
      fault: ".intel_syntax noprefix\n.text\nand al",
      diagnosis: p("This form lacks the source operand. Supply the mask explicitly and label which bit positions it selects.", "يفتقد هذا الشكل معامل المصدر. زوّد القناع صراحةً وسمِّ مواضع البتات التي ينتقيها."),
      task: p("Set bit four of a5 while retaining all other bits. Draw the inputs and result as three aligned rows.", "اضبط البت الرابع من a5 مع حفظ سائر البتات وارسم المدخلين والنتيجة في ثلاثة صفوف محاذاة."),
      starter: ".intel_syntax noprefix\n.text\nmov al, 0xa5\n",
      hints: [
        p("Use a mask with one set bit.", "استعمل قناعاً فيه بت مضبوط واحد."),
        p("OR preserves existing set bits.", "تحفظ OR البتات المضبوطة أصلاً.")
      ],
      independent: p("Define a status layout with a two-bit field and a separate validity bit. Write a mask for each. Find two original bytes that yield the same field but different validity.", "عرّف تخطيط حالة بحقل من بتّين وبت صلاحية مستقل. اكتب قناعاً لكل منهما واعثر على بايتين يعطيان الحقل نفسه وصلاحية مختلفة."),
      question: p("What two lowercase hex digits remain after a5 AND 0f?", "ما الخانتان الست عشريتان الصغيرتان الباقيتان بعد a5 AND 0f؟"),
      answer: "05",
      why: p("Only the low four bits survive.", "تبقى البتات الأربع الدنيا فقط.")
    }),
    asmLesson({
      id: "asm-jump",
      title: p("Read a comparison and a conditional jump", "قراءة مقارنة وقفزة مشروطة"),
      minutes: 26,
      concept: p("A comparison computes the flags of a subtraction without storing its numeric result. A conditional jump reads selected flags to choose the next instruction. For equality, cmp al, 4 sets ZF when AL equals four. The next instruction in file order is called the fall-through path. A label gives the assembler a named destination. Reading a listing requires tracing both the condition and the target.", "تضبط المقارنة الأعلام كما لو أجرينا عملية طرح، من دون حفظ الفرق. مثلاً يصبح ZF واحداً بعد ‎cmp al, 4‎ إذا كانت قيمة AL أربعة. تفحص القفزة الشرطية هذه الأعلام لتقرّر هل تنتقل إلى الوسم المحدّد أم تتابع إلى التعليمة التالية بالتسلسل. عند قراءة الشيفرة حدّد الشرط والوجهة معاً."),
      syntax: p("je means jump if equal (ZF=1). In je done the assembler encodes a displacement from the end of the jump instruction to done. A colon defines the label and emits no byte here. The two-byte mov following the jump is skipped when equality holds. No branch in this example leaves the supplied sequence.", "تعني je اقفز إذا تساوى الطرفان (ZF=1). في je done يشفّر المجمّع إزاحة من نهاية تعليمة القفز إلى done. تعرّف النقطتان التسمية ولا تصدران بايتاً هنا. تُتخطّى mov التالية ذات البايتين عند التساوي. لا تخرج أي قفزة في المثال عن التسلسل المعطى."),
      build (i) {
        const n = [
          3,
          4,
          5
        ][i];
        return assembly([
          [
            "mov al, " + n,
            "Choose the fixed input.",
            "حدّد المدخل الثابت."
          ],
          [
            "cmp al, 4",
            "Compare; leave the byte itself unchanged.",
            "قارن واترك البايت نفسه دون تغيير."
          ],
          [
            "je done",
            "Skip the next write if the values match.",
            "تخطّ الكتابة التالية إذا تطابقت القيمتان."
          ],
          [
            "mov al, 0",
            "On the fall-through path replace AL with zero.",
            "في مسار التتابع استبدل AL بالصفر."
          ],
          [
            "done:",
            "Both paths meet at this location.",
            "يلتقي المساران في هذا الموضع."
          ]
        ], "b0 0" + n + " 3c 04 74 02 b0 00", p("Circle the two bytes covered by the jump displacement. Predict AL separately from the measured instruction bytes.", "حدّد البايتين اللذين تتجاوزهما إزاحة القفز. تنبّأ بـAL منفصلاً عن بايتات التعليمات المقاسة."));
      },
      fault: ".intel_syntax noprefix\n.text\ncmp al, ax",
      diagnosis: p("The comparison widths disagree. Compare two one-byte operands before drawing conclusions from ZF.", "يختلف عرضا المقارنة. قارن معاملين من بايت واحد قبل استنتاج معنى ZF."),
      task: p("Build the five-versus-four trial with je. Predict whether zero is written and inspect the encoded jump distance.", "ابنِ تجربة خمسة مقابل أربعة باستخدام je. تنبّأ هل يُكتب صفر وافحص مسافة القفز المشفّرة."),
      starter: ".intel_syntax noprefix\n.text\nmov al, 5\n",
      hints: [
        p("Place cmp immediately before je.", "ضع cmp قبل je مباشرةً."),
        p("Place the target after the fallback write.", "ضع الهدف بعد الكتابة البديلة.")
      ],
      independent: p("Design two inputs that distinguish je from jne (jump when ZF is zero). Keep target and fallback action fixed. Submit predicted paths and assembled bytes for both versions.", "صمّم مدخلين يميّزان je عن jne (القفز عند ZF صفر). ثبّت الهدف والفعل البديل وسلّم المسارات المتوقعة والبايتات المجمّعة للنسختين."),
      question: p("Which decimal value remains in AL for the input four?", "أي قيمة عشرية تبقى في AL للمدخل أربعة؟"),
      answer: "4",
      why: p("The comparison preserves AL and the equality jump skips its replacement.", "تحفظ المقارنة AL وتتجاوز قفزة التساوي استبداله.")
    })
  ],
  assessment: {
    id: "assess-asm-listing",
    mode: "asm-section",
    title: p("Construct a small disassembly viewer", "بناء عارض صغير لفك التعليمات"),
    toolpack: true,
    brief: p("Decode only the teaching vocabulary mov al, imm8 and add al, imm8 from the supplied code.bin fixture. Specify opcode, operand width and byte count first. Print one row per instruction with section offset, exact bytes and mnemonic. Stop with a diagnostic on an unknown or truncated instruction. Compare the rows with an independent assembler listing.", "فكّ من عيّنة code.bin فقط تعليمتَي التعليم mov al, imm8 وadd al, imm8. حدّد رمز العملية وعرض المعامل وعدد البايتات أولاً. اطبع صفاً لكل تعليمة يضم الإزاحة والبايتات الدقيقة والاسم. توقّف بتشخيص عند تعليمة مجهولة أو مبتورة. قارن الصفوف بقائمة مجمّع مستقلة."),
    criteria: p("Use record order, not a search for opcode-looking bytes. Test an immediate that equals a supported opcode, an incomplete final instruction and an empty section. Label the architecture and the two-instruction subset in the report.", "احترم ترتيب السجل دون البحث عن قيم تشبه رموز العمليات. اختبر فورياً يساوي رمز عملية مدعوماً وتعليمة أخيرة ناقصة وقسماً فارغاً. سمِّ المعمارية ومجموعة التعليمتين في التقرير."),
    example: ".intel_syntax noprefix\n.text\nmov al, 4\nadd al, 1",
    output: "b0 04 04 01",
    prompt: p("At which decimal section offset does the add begin?", "عند أي إزاحة عشرية في القسم يبدأ الجمع؟"),
    answer: "2",
    reason: p("The mov consumes its opcode and immediate byte.", "تستهلك mov بايت رمز العملية وبايت القيمة الفورية.")
  }
};
