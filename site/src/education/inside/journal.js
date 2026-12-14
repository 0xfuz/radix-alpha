import { numeric, refs } from "./model.js";
export const journalCase = {
  id: "journal-case",
  kind: "challenge",
  group: "Insane",
  access: "Free",
  title: [
    "Recover what two damaged journals can prove",
    "استعادة ما يمكن إثباته من سجلين تالفين"
  ],
  objective: [
    "Identify one inconsistent observation, establish the rank of the corrected evidence, and recover only the calibration properties that are uniquely determined.",
    "حدّد الملاحظة غير المتسقة ورتبة الأدلة بعد التصحيح ثم استعد خصائص المعايرة التي تتحدد بصورة وحيدة."
  ],
  prerequisites: [
    "mapping-case",
    "triage"
  ],
  packs: [
    "journal"
  ],
  references: [
    refs.struct,
    [
      "MIT OCW · elimination and rank",
      "https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/"
    ],
    [
      "Python · integer bit operations",
      "https://docs.python.org/3/library/stdtypes.html#bitwise-operations-on-integer-types"
    ]
  ],
  concept: [
    "Two original binary journals record parity measurements of a missing 96-bit calibration vector. The published acquisition contract guarantees exactly one erroneous parity observation. Each 12-byte mask selects bits from the same vector. A measured parity is their sum modulo two. Stacking rows gives A·x=b over GF(2). The bytes are reproducible educational measurements generated from an authored vector. No external incident or process dump is implied.",
    "يسجّل ملفان ثنائيان أصليان قياسات تكافؤ لمتجه معايرة مفقود من 96 بت. يضمن عقد القياس المنشور وجود ملاحظة تكافؤ خاطئة واحدة بالضبط. يحدد كل قناع من 12 بايتاً بتات من المتجه نفسه ويمثّل التكافؤ مجموعها بترديد اثنين. تشكّل الصفوف النظام A·x=b على الحقل الثنائي. القياسات التعليمية قابلة لإعادة الإنتاج من متجه مؤلّف ولا تصف حادثة خارجية أو تفريغ عملية."
  ],
  method: [
    "Decode east.bin and west.bin. Keep the observation ID through elimination. XORing one augmented row into another preserves its solutions. A zero mask with parity one is a contradiction. Check which single omission restores consistency and whether any other omission also does. For the repaired system give its coefficient rank, the numeric XOR of endpoint octets (indices 0 and 11), and the count of octets whose complete values are uniquely determined. In your report prove that each reported bit functional is invariant across all solutions.",
    "فكّ east.bin وwest.bin واحتفظ بمعرّفات الملاحظات خلال الحذف. لا يغير جمع صفين موسّعين باستخدام XOR مجموعة الحلول. القناع الصفري مع تكافؤ واحد تناقض. تحقّق من الحذف الوحيد الذي يعيد الاتساق واختبر بدائله. قدّم رتبة معاملات النظام المصحّح والقيمة العددية لناتج XOR للبايتين الطرفيين (الفهرسان 0 و11) وعدد البايتات التي تتحدد جميع بتاتها بصورة وحيدة. أثبت في التقرير ثبات كل تركيب خطّي أبلغت عنه عبر جميع الحلول."
  ],
  example: "from pathlib import Path\nfrom struct import Struct\nentry = Struct('<H12sB')\ndata = Path('east.bin').read_bytes()\n# Mask byte j selects calibration byte j.\nident, raw_mask, parity = next(entry.iter_unpack(data))\nprint(ident, int.from_bytes(raw_mask, 'little').bit_count(), parity)",
  observation: [
    "A consistent system can have many solutions. An individual byte may be ambiguous while a relation involving that byte is fixed. For a miniature example, x₀ XOR x₁ = 1 permits (0,1) and (1,0); both agree on the XOR. Reducing a query mask against the row basis tests whether the same reasoning applies to a reported property.",
    "قد يقبل النظام المتسق حلولاً عديدة. قد يبقى بايت بعينه مبهماً وتثبت علاقة تخصّه. في المثال المصغّر x₀ XOR x₁ = 1 يصلح الزوجان (0،1) و(1،0) ويتفقان على XOR. اختزال قناع الاستعلام بأساس الصفوف يختبر إمكان تطبيق الاستدلال نفسه على الخاصية المرصودة."
  ],
  caution: [
    "A free variable set to zero produces a representative solution. It supplies no evidence that the lost bit was zero. Rank counts independent equations, even when multiple rows report the same relation.",
    "تعيين المتغير الحر صفراً يعطي حلاً تمثيلياً ولا يثبت أن البت المفقود كان صفراً. تقيس الرتبة عدد المعادلات المستقلة حتى عندما تسجّل عدة صفوف العلاقة نفسها."
  ],
  hints: [
    [
      "Try the reduction on two or three short masks first. Carry the right-hand parity through every XOR.",
      "جرّب الاختزال أولاً بقناعين أو ثلاثة قصيرة، وانقل قيمة الطرف الأيمن في كل XOR."
    ],
    [
      "Separate inconsistency from underdetermination. Evaluate each candidate omission against all surviving rows.",
      "ميّز التناقض عن نقص التحديد. اختبر كل حذف مرشح مقابل جميع الصفوف المتبقية."
    ],
    [
      "A bit query is fixed when its mask lies in the row space. Test endpoint-pair masks as well as individual coordinate masks.",
      "تثبت قيمة استعلام حين ينتمي قناعه إلى فضاء الصفوف. اختبر أقنعة أزواج البتات الطرفية وأقنعة البتات المنفردة."
    ]
  ],
  fields: [
    numeric("Inconsistent observation ID", "معرّف الملاحظة غير المتسقة"),
    numeric("Corrected coefficient rank", "رتبة المعاملات المصححة"),
    numeric("XOR of endpoint octets", "ناتج XOR للبايتين الطرفيين"),
    numeric("Uniquely determined whole octets", "عدد البايتات المحددة بالكامل")
  ],
  related: [
    "mapping-case",
    "triage"
  ]
};
