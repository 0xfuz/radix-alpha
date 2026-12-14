export const faults = {
  width: {
    bad: "mov al, eax",
    good: "mov al, dl",
    message: "operand type mismatch for `mov'",
    reason: [
      "An ordinary register copy uses matching widths. AL takes eight bits. Select the low byte DL of the source register if you mean to copy that byte.",
      "يتطلّب النسخ العادي عرضين متطابقين. يستقبل AL ثمانية بتات. اختر DL لنسخ البايت الأدنى من سجل المصدر."
    ]
  },
  address: {
    bad: "lea eax, edi",
    good: "lea eax, [rdi+1]",
    message: "operand type mismatch for `lea'",
    reason: [
      "LEA requires an address expression. Brackets describe a calculation here. For a plain copy use MOV.",
      "تحتاج LEA إلى تعبير عنوان. تصف المعقوفتان هنا عملية حسابية. للنسخ المباشر استعمل MOV."
    ]
  },
  scale: {
    bad: "mov eax, [rdi+rsi*3]",
    good: "mov eax, [rdi+rsi*4]",
    message: "is not a valid base/index expression",
    reason: [
      "A hardware scale can be 1, 2, 4 or 8. Four fits an array of four-byte elements. For three-byte elements calculate the offset separately. This example is assembled only.",
      "يقبل معامل التحجيم 1 أو 2 أو 4 أو 8. يناسب أربعة مصفوفة عناصرها من أربعة بايتات. لعناصر من ثلاثة بايتات احسب الإزاحة منفصلة. هذا المثال للتجميع فقط."
    ]
  },
  stack: {
    bad: "push eax",
    good: "push rax",
    message: "operand type mismatch for `push'",
    reason: [
      "64-bit mode has no PUSH of a 32-bit general register. Push the full register and account for eight bytes when restoring the stack.",
      "لا يدعم نمط 64 بت دفع سجل عام بعرض 32 بت. ادفع السجل كاملاً واحسب ثمانية بايتات عند استرجاع المكدّس."
    ]
  },
  sum: {
    bad: "add [rdi], [rsi]",
    good: "mov eax, [rsi]\nadd [rdi], eax",
    message: "operand type mismatch for `add'",
    reason: [
      "This ADD cannot use two memory operands. Stage the source in a register. The example specifies a four-byte addition and assumes suitable addresses. It is assembled only.",
      "لا تقبل ADD هنا معاملي ذاكرة معاً. مرّر المصدر عبر سجل. يجمع المثال بعرض أربعة بايتات ويفترض عناوين مناسبة. يُجمّع فقط."
    ]
  },
  size: {
    bad: "mov [rdi], 1",
    good: "mov BYTE PTR [rdi], 1",
    message: "ambiguous operand size for `mov'",
    reason: [
      "The immediate alone cannot tell the assembler the store width. BYTE PTR makes a one-byte store explicit. This is an encoding check only.",
      "لا تحدّد القيمة المباشرة وحدها عرض التخزين. تحدّد BYTE PTR تخزين بايت واحد صراحةً. هذا فحص للترميز فقط."
    ]
  }
};
export function faultFor(id) {
  return faults[({
    load: "scale",
    extent: "size",
    call: "stack",
    saved: "stack",
    stack: "stack",
    scale: "address",
    elf: "size",
    add: "sum",
    sum: "sum",
    sub: "sum"
  })[id] ?? "width"];
}
