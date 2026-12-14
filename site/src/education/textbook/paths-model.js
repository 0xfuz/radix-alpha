import { p } from "./content.js";
import { initialRegister, registerStep } from "../../simulation/register.js";
export const extensionInfo = {
  python: {
    title: p("Follow a function through a loop", "تتبّع دالة عبر حلقة"),
    prereqs: [
      "learn-list",
      "learn-dict",
      "learn-for",
      "learn-function",
      "learn-exceptions",
      "learn-py-octets"
    ],
    options: [
      p("One nonzero byte", "بايت واحد غير صفري"),
      p("Both bytes zero", "البايتان صفريان")
    ],
    intro: p("A caller supplies immutable bytes. The function takes each byte in order, keeps nonzero values in a mutable list, and uses a dictionary to find that list again. Compare the normal return with a handled lookup error. Local names belong to the call.", "يمرّر المستدعي بايتات لا تتغيّر. تأخذ الدالة كل بايت بالترتيب، وتحتفظ بالقيم غير الصفرية في قائمة قابلة للتغيير، ثم تستعمل قاموساً للعثور على تلك القائمة. قارن العودة العادية بخطأ فهرسة تعالجه الدالة. تنتمي الأسماء المحلية إلى الاستدعاء.")
  },
  c: {
    title: p("Follow a pointer until its storage is released", "تتبّع مؤشّراً حتى تحرير الذاكرة"),
    prereqs: [
      "learn-c-pointer",
      "learn-c-array",
      "learn-c-string",
      "learn-c-struct",
      "learn-c-allocate",
      "learn-study-invariant"
    ],
    options: [
      p("Last valid index", "آخر فهرس صالح"),
      p("Index beyond the end", "فهرس بعد النهاية"),
      p("Allocation fails", "إخفاق التخصيص")
    ],
    intro: p("Model a function with a small record in its call frame and a separately allocated buffer. In this x86-64 System V layout char occupies one byte and unsigned int four. A two-character array and two padding bytes precede the integer. The addresses are invented. malloc failure is an explicit input; no allocator or machine is running.", "نمذج دالة لها سجل صغير في إطار استدعائها ومخزن مخصّص منفصل. في هذا التخطيط وفق x86-64 System V يشغل char بايتاً وunsigned int أربعة. تسبق العددَ مصفوفةُ محرفين وبايتا حشو. العناوين توضيحية. فشل malloc مدخل محدّد للنموذج؛ لا يعمل هنا مخصّص أو معالج فعلي.")
  },
  assembly: {
    title: p("Follow a call, its stack and its return", "تتبّع استدعاءً ومكدسه وعودته"),
    prereqs: [
      "learn-asm-sum",
      "learn-study-cmp",
      "learn-asm-stack-pair",
      "learn-asm-abi"
    ],
    options: [
      p("Start with two", "ابدأ باثنين"),
      p("Start with five", "ابدأ بخمسة")
    ],
    intro: p("Read this fixed x86-64 Intel-syntax listing as a map. RIP is the next instruction address, RSP the stack top. Here the code base is modeled as 0x1000 and the initial stack top as 0x8000. A call stores its continuation, a push stores another value, and a memory operand reads the current top. Follow both branch outcomes.", "اقرأ قائمة x86-64 الثابتة بصياغة إنتل كخريطة. RIP عنوان التعليمة التالية وRSP قمة المكدس. نفترض قاعدة شيفرة 0x1000 وقمة ابتدائية 0x8000. يحفظ الاستدعاء عنوان تتمته، ويحفظ الدفع قيمة أخرى، ويقرأ معامل الذاكرة القمة الحالية. تتبّع نتيجتي القفزة.")
  }
};
function python(option) {
  const input = [
    0,
    option === 0 ? 7 : 0
  ], seen = [], visits = [];
  const source = [
    "def first_kept(data):",
    "    seen = []",
    "    for byte in data:",
    "        if byte != 0:",
    "            seen.append(byte)",
    '    report = {"items": seen}',
    "    try:",
    '        return report["items"][0]',
    "    except IndexError:",
    "        return None",
    "answer = first_kept(bytes(" + JSON.stringify(input) + "))"
  ];
  const frame = "module → first_kept";
  let byte = "—", report = "—";
  const visit = (line, node, why)=>visits.push({
      line,
      node,
      scope: frame,
      values: {
        data: JSON.stringify(input),
        seen: "[" + seen.join(", ") + "]",
        byte,
        report
      },
      why
    });
  visits.push({
    line: 1,
    node: p("Define", "عرّف"),
    scope: "module",
    values: {
      first_kept: "function"
    },
    why: p("Define a function. Its body waits until a call supplies an argument.", "عرّف الدالة. ينتظر جسمها استدعاءً يزوّده بوسيط.")
  });
  visits.push({
    line: 11,
    node: p("Call", "استدعِ"),
    scope: frame,
    values: {
      data: JSON.stringify(input)
    },
    why: p("Construct bytes from a list of integers. Bind the parameter data to those bytes in the new frame.", "أنشئ بايتات من قائمة أعداد. اربط المعلم data بتلك البايتات في الإطار الجديد.")
  });
  visit(2, p("Create list", "أنشئ القائمة"), p("Brackets create an empty list. The local name seen refers to it.", "ينشئ القوسان المربعان قائمة فارغة. يدلّ عليها الاسم المحلي seen."));
  for (const n of input){
    byte = String(n);
    visit(3, p("Next byte", "البايت التالي"), p("The loop obtains the next integer byte and binds byte. It will return here for another item.", "تأخذ الحلقة عدد البايت التالي وتربط به byte. ستعود إلى هنا للعنصر التالي."));
    visit(4, n ? p("True branch", "فرع الصواب") : p("False branch", "فرع الخطأ"), n ? p("!= means unequal. This byte is nonzero, so enter the indented action.", "تعني != عدم التساوي. البايت غير صفري ولذلك ندخل العبارة المزاحة.") : p("Zero fails this condition. Skip append and return to the loop header.", "لا يحقّق الصفر الشرط. تجاوز append وعُد إلى رأس الحلقة."));
    if (n) {
      seen.push(n);
      visit(5, p("Append", "ألحِق"), p("append changes the existing list in place. The bytes input is unchanged.", "تغيّر append القائمة نفسها في مكانها. يبقى مدخل البايتات كما هو."));
    }
  }
  visit(3, p("Loop exit", "اخرج من الحلقة"), p("No byte remains. Continue after the indented loop.", "لم يبقَ بايت. تابع بعد كتلة الحلقة المزاحة."));
  report = "items → seen";
  visit(6, p("Bind key", "اربط المفتاح"), p('The dictionary associates the text key "items" with that same list. It holds a reference, not another list of integers.', 'يربط القاموس المفتاح النصي "items" بالقائمة نفسها. يحتفظ بمرجع إليها؛ لا ينشئ قائمة أعداد أخرى.'));
  visit(8, seen.length ? p("Read index zero", "اقرأ الفهرس صفر") : p("IndexError", "خطأ الفهرس"), seen.length ? p("Look up items, then read the first list element as the return value.", "ابحث عن items ثم اقرأ أول عنصر كقيمة عودة.") : p("The list is empty. Index zero has no element, so evaluation raises IndexError before returning a value.", "القائمة فارغة وليس للفهرس صفر عنصر، فيثير التقييم IndexError قبل إرجاع قيمة."));
  if (!seen.length) {
    visit(10, p("Handle error", "عالج الخطأ"), p("except IndexError selects the handler. None records the absence of a first value.", "تختار except IndexError معالج الخطأ. تسجّل None غياب قيمة أولى."));
  }
  visits.push({
    line: 11,
    node: p("Return", "عُد"),
    scope: "module",
    values: {
      answer: seen.length ? String(seen[0]) : "None"
    },
    why: p("Bind the returned value in the caller. The call’s local names are now out of scope.", "اربط القيمة المعادة في المستدعي. خرجت الأسماء المحلية للاستدعاء من النطاق.")
  });
  return {
    source,
    visits
  };
}
function cMemory(option) {
  const index = option === 1 ? 2 : 1, visits = [];
  const source = [
    "#include <stdlib.h>",
    "struct Record { char tag[2]; unsigned int length; };",
    "void inspect(unsigned int index) {",
    '    struct Record r = {"R", 2};',
    "    unsigned char *buf = malloc(r.length);",
    "    if (buf == NULL) return;",
    "    buf[0] = 7;",
    "    if (index < r.length)",
    "        buf[index] = 9;",
    "    free(buf);",
    "}"
  ];
  let pointer = "—", heap = "—", record = "—";
  const visit = (line, node, why)=>visits.push({
      line,
      node,
      scope: "caller → inspect",
      values: {
        index: String(index),
        "r @ 100": record,
        buf: pointer,
        "heap @ 200": heap
      },
      why
    });
  visit(3, p("Enter frame", "ادخل الإطار"), p("The parameter receives an unsigned index. Local automatic objects live during this call.", "يتلقّى المعلم فهرساً بلا إشارة. تعيش الكائنات المحلية التلقائية خلال هذا الاستدعاء."));
  record = "52 00 ·· ·· 02 00 00 00";
  visit(4, p("Initialize record", "هيّئ السجل"), p('The string "R" supplies a character and a null terminator (52 00 in ASCII hex). Dots are padding with unspecified contents. At offset four is the little-endian length.', 'يمنح النص "R" محرفاً ومحرف نهاية صفرياً (52 00 بست عشري ASCII). تمثّل النقاط حشواً غير محدّد المحتوى. يبدأ الطول بترتيب الأقل أهمية أولاً عند الإزاحة أربعة.'));
  pointer = option === 2 ? "NULL" : "200";
  heap = option === 2 ? "—" : "?? ??";
  visit(5, p("Allocate", "خصّص"), p("Request two bytes. buf receives a pointer to the separate allocation on success, or NULL on failure. Question marks mean the bytes have no initialized value.", "اطلب بايتين. يتلقّى buf مؤشّراً للتخصيص المنفصل عند النجاح أو NULL عند الفشل. تعني علامات الاستفهام أن البايتات لم تُهيّأ."));
  visit(6, option === 2 ? p("Return early", "عُد مبكراً") : p("Continue", "تابع"), option === 2 ? p("Take the failure branch. No heap object exists to use or free.", "اسلك فرع الإخفاق. لا يوجد كائن كومة لاستعماله أو تحريره.") : p("The pointer is non-null. Continue to the initialized write.", "المؤشّر غير فارغ. تابع إلى كتابة القيمة الأولى."));
  if (option !== 2) {
    heap = "07 ??";
    visit(7, p("Write byte zero", "اكتب البايت صفر"), p("buf[0] designates the byte at address 200 in the model; the second byte is still uninitialized.", "يدل buf[0] على البايت عند العنوان 200 في النموذج؛ لم يُهيّأ البايت الثاني."));
    visit(8, index < 2 ? p("In bounds", "داخل الحدود") : p("Skip write", "تجاوز الكتابة"), p("Only indices zero and one identify allocated bytes. The guard excludes index two before access. Out-of-bounds C access has undefined behavior; there is no guaranteed resulting byte.", "الفهرسان صفر وواحد وحدهما يعيّنان بايتين مخصّصين. يستبعد الحارس الفهرس اثنين قبل الوصول. الوصول خارج الحدود سلوك غير معرّف في C، ولا توجد له قيمة بايت مضمونة."));
    if (index < 2) {
      heap = "07 09";
      visit(9, p("Write indexed byte", "اكتب البايت المفهرس"), p("For one-byte elements address 200 plus index one selects 201.", "للعناصر ذات البايت الواحد يختار العنوان 200 زائد الفهرس واحد العنوان 201."));
    }
    heap = "—";
    pointer = "—";
    visit(10, p("Release storage", "حرّر التخزين"), p("free ends the allocated object's lifetime. Stop inspecting its bytes and the old pointer value. Freeing storage promises no particular replacement byte pattern.", "تنهي free عمر الكائن المخصّص. توقّف عن فحص بايتاته وقيمة المؤشّر القديمة. لا يضمن التحرير نمطاً بديلاً معيناً للبايتات."));
  }
  visits.push({
    line: option === 2 ? 6 : 11,
    node: p("Leave frame", "غادر الإطار"),
    scope: "caller",
    values: {},
    why: p("The function returns without a value; its automatic objects are no longer live.", "تعود الدالة دون قيمة، وينتهي عمر كائناتها التلقائية.")
  });
  return {
    source,
    visits
  };
}
function asm(option) {
  const start = option === 0 ? 2 : 5, source = [
    "mov eax, " + start,
    "call bump",
    "cmp al, 3",
    "jne done",
    "mov ah, al",
    "done: jmp finish",
    "bump: push rax",
    "mov rdx, QWORD PTR [rsp]",
    "pop rcx",
    "add al, 1",
    "ret",
    "finish: nop"
  ];
  let reg = {
    ...initialRegister(),
    value: 0n
  }, rdx = 0n, rcx = 0n, flags = reg.flags;
  const stack = [], visits = [], hex = (v)=>"0x" + v.toString(16);
  const visit = (line, next, node, why)=>visits.push({
      line,
      node,
      why,
      scope: line === 2 || line >= 7 && line <= 10 ? "caller → bump" : "caller",
      values: {
        RAX: hex(reg.value),
        RDX: hex(rdx),
        RCX: hex(rcx),
        RIP: hex(4096 + next),
        RSP: hex(32768 - stack.length * 8),
        "[RSP]": stack.length ? hex(stack[0]) : "—",
        ...Object.fromEntries(Object.entries(flags).map(([name, v])=>[
            name,
            String(Number(v))
          ]))
      }
    });
  reg = registerStep(reg, {
    op: "MOV",
    alias: "EAX",
    value: BigInt(start)
  });
  visit(1, 5, p("Initialize", "هيّئ"), p("A 32-bit destination clears the upper half of RAX. RIP now points to CALL.", "تصفّر الوجهة بعرض 32 بت النصف الأعلى من RAX. يشير RIP الآن إلى CALL."));
  stack.unshift(0x100an);
  visit(2, 18, p("Call bump", "استدعِ bump"), p("Save the continuation at the new stack top and enter bump. The five-byte call begins at offset five.", "احفظ عنوان التتمة عند القمة الجديدة وادخل bump. يبدأ الاستدعاء ذو البايتات الخمسة عند الإزاحة خمسة."));
  stack.unshift(reg.value);
  visit(7, 19, p("Push", "ادفع"), p("Move RSP down eight bytes and store all of RAX above the saved continuation in the stack order.", "أنقص RSP ثمانية بايتات واحفظ RAX كاملاً فوق عنوان التتمة في ترتيب المكدس."));
  rdx = stack[0];
  visit(8, 23, p("Load memory", "اقرأ الذاكرة"), p("Brackets read memory at RSP. QWORD selects eight bytes; RDX gets the saved register value without changing the stack.", "تقرأ الأقواس المربعة الذاكرة عند RSP. يختار QWORD ثمانية بايتات، فيتلقّى RDX القيمة المحفوظة دون تغيير المكدس."));
  rcx = stack.shift();
  visit(9, 24, p("Pop", "اسحب"), p("Copy the top value to RCX and advance RSP. The continuation is visible again.", "انسخ قيمة القمة إلى RCX وقدّم RSP. يظهر عنوان التتمة مجدداً."));
  reg = registerStep(reg, {
    op: "ADD",
    alias: "AL",
    value: 1n
  });
  flags = reg.flags;
  visit(10, 26, p("Add", "اجمع"), p("Add one to the low byte and update the six arithmetic flags. Inspect AL through RAX.", "أضف واحداً للبايت الأدنى وحدّث الرايات الحسابية الست. افحص AL من خلال RAX."));
  const ret = stack.shift();
  visit(11, Number(ret) - 4096, p("Return", "عُد"), p("RET consumes the saved continuation. RIP resumes at the caller's comparison.", "تستهلك RET عنوان التتمة المحفوظ. يستأنف RIP عند مقارنة المستدعي."));
  const al = Number(reg.value & 255n), diff = al - 3 & 255;
  flags = {
    CF: al < 3,
    ZF: diff === 0,
    SF: !!(diff & 128),
    PF: diff.toString(2).replaceAll("0", "").length % 2 === 0,
    AF: !!((al ^ 3 ^ diff) & 16),
    OF: !!((al ^ 3) & (al ^ diff) & 128)
  };
  visit(3, 12, p("Compare", "قارن"), p("Compute flags for AL minus three while leaving AL unchanged. ZF records equality.", "احسب رايات طرح ثلاثة من AL مع إبقاء AL كما هو. تسجّل ZF التساوي."));
  visit(4, flags.ZF ? 14 : 16, flags.ZF ? p("Fall through", "تابع دون قفز") : p("Branch taken", "اقفز"), p("JNE reads ZF. Zero means unequal and takes the jump to done; one continues to MOV.", "تقرأ JNE الراية ZF. يعني صفر عدم التساوي والقفز إلى done، بينما يتابع واحد إلى MOV."));
  if (flags.ZF) {
    reg = registerStep(reg, {
      op: "MOV",
      alias: "AH",
      value: reg.value & 255n
    });
    visit(5, 16, p("Copy", "انسخ"), p("Copy AL to AH on the equality path only. Flags remain those from CMP.", "انسخ AL إلى AH على مسار التساوي وحده. تظل الرايات ناتجة عن CMP."));
  }
  visit(6, 27, p("Join paths", "اجمع المسارين"), p("Both paths reach done. Jump past the function body to finish.", "يصل المساران إلى done. اقفز فوق جسم الدالة إلى finish."));
  visit(12, 28, p("Finish", "أنهِ"), p("NOP advances the instruction pointer with no register data or flag change. This fixed trace stops here.", "تقدّم NOP مؤشّر التعليمات دون تغيير بيانات السجلات أو الرايات. ينتهي التتبّع المحدد هنا."));
  return {
    source,
    visits
  };
}
export function investigate(course, option) {
  if (!Number.isInteger(option) || option < 0 || option >= extensionInfo[course].options.length) {
    throw new RangeError("scenario");
  }
  return course === "python" ? python(option) : course === "c" ? cMemory(option) : asm(option);
}
