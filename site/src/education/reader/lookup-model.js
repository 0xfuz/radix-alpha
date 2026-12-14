import { pair as p } from "./model.js";
// A fixed teaching program, with byte offsets into its fixture (never host addresses).
export const lookupCode = [
  "def lookup(buf, index):",
  "    if 0 <= index < len(buf):",
  "        return buf[index]",
  "    return None",
  "sample = bytes([82, 68])",
  "result = lookup(sample, index)"
];
export const lookupBytes = [
  82,
  68
];
export const lookupIndices = [
  0,
  1,
  2,
  -1
];
export function lookupTrace(index) {
  if (!lookupIndices.some((i)=>i === index)) throw new RangeError("unsupported teaching input");
  const valid = index >= 0 && index < lookupBytes.length;
  const value = valid ? String(lookupBytes[index]) : "None";
  return [
    {
      line: 5,
      frames: "module",
      test: "—",
      result: "—",
      note: p("The function is defined. Construct two bytes in the caller; result has no binding yet.", "عُرّفت الدالة. أنشئ بايتين في المستدعي؛ لم يرتبط اسم result بعد.")
    },
    {
      line: 6,
      frames: "module → lookup",
      test: "—",
      result: "—",
      note: p("Enter a new call frame. Its local name buf refers to the caller's same bytes; index receives the selected integer.", "ادخل إطار استدعاء جديداً. يشير الاسم المحلي buf إلى بايتات المستدعي نفسها، ويتلقّى index العدد المختار.")
    },
    {
      line: 2,
      frames: "module → lookup",
      test: valid ? "True" : "False",
      result: "—",
      note: p("Check both bounds. The exclusive upper bound equals the number of bytes. No byte has been read by the lookup yet.", "افحص الحدّين. يساوي الحد الأعلى غير المشمول عدد البايتات. لم تقرأ الدالة أي بايت حتى الآن.")
    },
    {
      line: valid ? 3 : 4,
      frames: "module → lookup",
      test: valid ? "True" : "False",
      offset: valid ? index : undefined,
      result: "—",
      note: valid ? p("Take the true branch. Read the highlighted byte and pass its integer back.", "اسلك الفرع الصحيح. اقرأ البايت المميّز وأعد قيمته الصحيحة.") : p("Take the rejection branch. Return None without indexing the buffer.", "اسلك فرع الرفض. أعد None دون فهرسة المخزن.")
    },
    {
      line: 6,
      frames: "module",
      test: "—",
      result: value,
      note: p("The function frame has returned. Bind result in the caller; the original bytes are intact.", "عاد إطار الدالة. اربط result في المستدعي؛ تبقى البايتات الأصلية سليمة.")
    }
  ];
}
