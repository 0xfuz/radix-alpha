import { atlasCards, routes } from "./atlas.js";
export const planar = (id)=>[
    "mutations",
    "average",
    "capacity"
  ].includes(id);
import { tutorialById } from "./textbook/content.js";
import { program, trace } from "./textbook/model.js";
import { experiments, simulate } from "../simulation/python-scenes.js";
import { cRanges, cScene } from "../simulation/c-scenes.js";
import { ranges, traceAssembly } from "../simulation/asm-scenes.js";
import { studies } from "./foundation/asm-notes.js";
import { cReadings } from "./foundation/c-course.js";
import { walkthrough } from "./foundation/trace.js";
import { topicList } from "./foundation/tutorials.js";
export const groups = {
  bytes: [
    "Bits and representation",
    "البتّات والتمثيل"
  ],
  cpu: [
    "CPU and instructions",
    "المعالج والتعليمات"
  ],
  memory: [
    "Memory and lifetime",
    "الذاكرة وعمر الكائن"
  ],
  logic: [
    "Control flow and calls",
    "التحكم والاستدعاءات"
  ],
  data: [
    "Data and collections",
    "البيانات والمجموعات"
  ],
  binary: [
    "ELF and loading",
    "ELF والتحميل"
  ],
  safety: [
    "Safety and testing",
    "السلامة والاختبار"
  ]
};
const topic = (lang, id)=>topicList(lang).find((t)=>t.id === id).title;
export const studio = {
  ...atlasCards,
  image: {
    group: "binary",
    title: [
      "ELF to process memory",
      "من ELF إلى ذاكرة العملية"
    ],
    lesson: "#inside/learn-asm-encode",
    sample: "PT_LOAD",
    result: "file → RAM"
  },
  permissions: {
    group: "safety",
    title: [
      "Page permissions and RELRO",
      "أذونات الصفحات وRELRO"
    ],
    lesson: "#inside/binding-review",
    sample: "relocate → seal",
    result: "RW → R"
  },
  mutations: {
    group: "safety",
    title: [
      "Fuzzing and crash triage",
      "التشويش وفرز الأعطال"
    ],
    lesson: "#inside/campaign-review",
    sample: "length = 3",
    result: "mutate → replay"
  }
};
export function isStudio(id) {
  return Object.hasOwn(studio, id);
}
const assembly = {
  lanes: [
    "asm-alias",
    "cpu"
  ],
  clear: [
    "asm-cpu",
    "cpu"
  ],
  add: [
    "study-overflow",
    "cpu"
  ],
  sub: [
    "study-sub",
    "cpu"
  ],
  mask: [
    "asm-mask",
    "bytes"
  ],
  fields: [
    "study-fields",
    "bytes"
  ],
  branch: [
    "asm-jump",
    "logic"
  ],
  signed: [
    "study-fall",
    "logic"
  ],
  sum: [
    "asm-repeat",
    "logic"
  ],
  load: [
    "asm-address",
    "memory"
  ],
  extent: [
    "asm-address",
    "safety"
  ],
  stack: [
    "asm-stack-pair",
    "memory"
  ],
  saved: [
    "study-preserve-reg",
    "cpu"
  ],
  call: [
    "study-call-site",
    "logic"
  ],
  scale: [
    "asm-compiler",
    "cpu"
  ],
  interface: [
    "study-interfaces",
    "cpu"
  ],
  elf: [
    "asm-encode",
    "binary"
  ]
};
const categories = {
  "c-values": "bytes",
  "c-width": "bytes",
  "c-repeat": "logic",
  "c-calls": "logic",
  "c-branch": "logic",
  "c-bounds": "safety",
  "c-review": "safety",
  debugging: "safety",
  controls: "safety",
  exceptions: "safety",
  "compare-captures": "safety",
  records: "safety",
  logic: "logic",
  loops: "logic",
  while: "logic",
  iteration: "logic",
  decisions: "logic",
  functions: "logic",
  scope: "logic",
  types: "bytes",
  conversion: "bytes",
  encoding: "bytes",
  bytes: "bytes",
  masks: "bytes",
  headers: "bytes",
  nested: "memory"
};
export const searchTerms = {
  "c-heap": "heap lifetime ownership free malloc كومة عمر تحرير",
  "c-values": "types representation أنواع",
  "c-width": "integer width size representation حجم الأعداد",
  "c-layout": "struct structure fields padding حشو بنية",
  "c-bounds": "bounds safety حدود",
  "c-pointer": "pointer dereference pointers مؤشرات",
  "c-text": "strings array terminator محارف سلاسل",
  "permissions": "mitigations stack NX protection أذونات حماية",
  "image": "layout ELF segments virtual memory تحميل ذاكرة",
  "mutations": "testing crash replay failure fuzzing assertion أعطال اختبار",
  "add": "CF ZF OF SF overflow flags فيض",
  "lanes": "register aliases MOV data movement نقل البيانات سجلات",
  "daybreak": "integer truncation conversion cast بتر التحويل",
  "signed": "signed unsigned two’s complement المتمم الثنائي",
  "octet": "bits bytes hexadecimal decimal binary signed two's complement عشري ثنائي إشارة"
};
function inventory() {
  const list = Object.entries(studio).map(([id, m])=>({
      id,
      name: m.title,
      group: m.group,
      kind: planar(id) ? "2D" : "3D",
      source: m.sample,
      result: m.result,
      url: "#core/" + id,
      lesson: m.lesson,
      steps: 4
    }));
  list.push({
    id: "daybreak",
    name: [
      "Numeric truncation",
      "البتر العددي"
    ],
    group: "bytes",
    kind: "CWE-197",
    source: "2C 01",
    result: "300 → 44",
    url: "#inside/daybreak?view=model",
    lesson: "#academy/c/c-casting",
    steps: 3
  }, {
    id: "lookup",
    name: [
      "Guarded byte lookup",
      "قراءة بايت بشرط حدود"
    ],
    group: "safety",
    kind: "Python",
    source: "0 ≤ i < len",
    result: "read / return",
    url: "#inside/course-byte-model",
    lesson: "#inside/learn-py-octets"
  }, {
    id: "beacon",
    name: [
      "Route cycles",
      "دورات المسار"
    ],
    group: "logic",
    kind: "CWE-835",
    source: "(row, bank)",
    result: "→ next",
    url: "#inside/beacon?view=model",
    lesson: "#academy/python/sets"
  });
  list.push({
    id: "octet",
    group: "bytes",
    kind: "x86-64",
    name: [
      "Bits, hexadecimal and signed bytes",
      "البتّات والست عشري والبايتات ذات الإشارة"
    ],
    url: "#inside/learn-asm-hex?view=octet",
    lesson: "#inside/learn-asm-hex",
    source: "0000 0101",
    result: "0x05 = 5"
  });
  for (const { id, course, inputs, title } of tutorialById.values()){
    const rows = trace(course, inputs[0]), final = rows.at(-1);
    const lesson = "#inside/" + id;
    list.push({
      id,
      name: title,
      group: course === "assembly" ? "cpu" : course === "c" ? "memory" : "data",
      kind: course === "assembly" ? "x86-64" : course === "c" ? "C" : "Python",
      source: program(course, inputs[0])[0],
      result: final.output || Object.entries(final.bindings).map(([k, v])=>k + "=" + v).join("  "),
      url: lesson + "?view=trace",
      lesson,
      steps: rows.length - 1
    });
  }
  for (const [id, [topicId, group]] of Object.entries(assembly)){
    const lesson = "#inside/learn-" + topicId;
    const { lines, steps } = traceAssembly(id, ranges[id][2]);
    const name = id === "add" ? [
      "CPU flags and addition",
      "أعلام المعالج والجمع"
    ] : id === "lanes" ? [
      "Register aliases",
      "الأسماء المتداخلة للسجلّات"
    ] : studies[id].title;
    list.push({
      id,
      group,
      name,
      source: lines[steps[Math.min(1, steps.length - 1)].line].trim(),
      result: "EAX = " + steps.at(-1).result,
      kind: "x86-64",
      steps: steps.length,
      url: lesson + "?view=model" + (id === "extent" ? "&routine=extent" : ""),
      lesson
    });
  }
  for (const [id, [, , n]] of Object.entries(cRanges)){
    const lesson = "#academy/c/" + id;
    const { steps } = cScene(id, cReadings.find((r)=>r.id === id).examples[0].source, n);
    const slot = steps.find((s)=>s.slots.length)?.slots[0];
    const name = id === "c-layout" ? [
      "Structure alignment and padding",
      "محاذاة الهياكل والحشو"
    ] : id === "c-frames" ? [
      "Stack frames and scope",
      "إطارات المكدّس والنطاق"
    ] : topic("c", id);
    list.push({
      id,
      group: categories[id] ?? "memory",
      name,
      kind: "C",
      source: slot ? slot.name + " @ 0x" + slot.address.toString(16) : id,
      result: steps.at(-1).output,
      steps: steps.length,
      url: lesson + "?view=model",
      lesson
    });
  }
  for (const id of experiments){
    const { source, steps } = simulate(id);
    const lesson = "#academy/python/" + id;
    list.push({
      id,
      group: categories[id] ?? "data",
      kind: "Python",
      name: id === "bytes" ? [
        "Byte order and endianness",
        "ترتيب البايتات"
      ] : topic("python", id),
      source: source.split("\n")[0],
      result: steps.at(-1).output,
      steps: steps.length,
      url: lesson + "?view=model",
      lesson
    });
  }
  for (const id of [
    "programming",
    "assignment",
    "indentation",
    "operators"
  ]){
    const { frames, lines } = walkthrough(id, false);
    const lesson = "#academy/python/" + id;
    list.push({
      id,
      group: "logic",
      kind: "Python",
      name: topic("python", id),
      source: lines[0] ?? "0 → +1",
      result: frames.at(-1).output,
      steps: frames.length,
      url: lesson + "?view=model",
      lesson
    });
  }
  return list;
}
export const simulations = inventory();
export const teaching = {
  ...routes,
  image: {
    intro: [
      "Model of two ELF load segments, with selected bytes enlarged. File offsets stay fixed. The illustrative base shifts both addresses together. Page rounding, the loader and other segments are omitted.",
      "نموذج لمقطعَي تحميل في ELF مع تكبير بايتات مختارة. تبقى إزاحات الملف ثابتة ويغيّر الأساس التوضيحي العنوانين معاً. نهمل تقريب الصفحات والمحمّل والمقاطع الأخرى."
    ],
    input: [
      "Initialized bytes",
      "البايتات المهيّأة"
    ],
    alternate: [
      "Shift the base",
      "غيّر عنوان الأساس"
    ],
    notes: [
      [
        "Start with the program headers. PT_LOAD tells the loader which regions belong in memory.",
        "ابدأ بترويسات البرنامج. يحدّد PT_LOAD للمحمّل المناطق التي توضع في الذاكرة."
      ],
      [
        "Map the code at the base plus 0x1000. RX means readable and executable.",
        "اربط الشيفرة عند الأساس مضافاً إليه ‎0x1000. يعني RX السماح بالقراءة والتنفيذ."
      ],
      [
        "Copy the initialized part of the writable segment. Its size in the file is p_filesz.",
        "انسخ الجزء المهيّأ من المقطع القابل للكتابة. حجمه في الملف هو p_filesz."
      ],
      [
        "Zero the remaining bytes. Increasing the file contribution shrinks this tail without moving the last address.",
        "صفّر البايتات المتبقية. زيادة الجزء القادم من الملف تقلّص الذيل دون تغيير العنوان الأخير."
      ]
    ],
    inspect: [
      [
        "Metadata describes the mappings. This plate is a file header, outside the two illustrated ranges.",
        "تصف البيانات الوصفية الربط. هذه لوحة ترويسة الملف خارج النطاقين المرسومين."
      ],
      [
        "Selected instructions begin at this file offset and map to the shown virtual address.",
        "تبدأ التعليمات المختارة عند إزاحة الملف هذه وتُربط بالعنوان الافتراضي المعروض."
      ],
      [
        "First and last initialized addresses, inclusive.",
        "أول وآخر عنوان مهيّأ مع احتساب الطرفين."
      ],
      [
        "The tail has memory addresses but no corresponding payload bytes in the file.",
        "للذيل عناوين في الذاكرة ولا تقابلها بايتات حمولة في الملف."
      ]
    ],
    question: [
      "Set the initialized length to seven. Which single byte must be zero? Compare the two base addresses.",
      "ضع طول الجزء المهيّأ سبعة. أي بايت يجب تصفيره؟ قارن عنوانَي الأساس."
    ],
    related: "inside/mapping-case"
  },
  permissions: {
    intro: [
      "Simplified model of page permissions. Choose a hypothetical read, write or execute request. Both runs resolve the same slot early. Only the sealing step changes. Actual loader behavior requires separate measurement.",
      "نموذج مبسّط لأذونات الصفحات. اختر طلب قراءة أو كتابة أو تنفيذ افتراضياً. تحلّ الحالتان الخانة نفسها مبكراً ويتغيّر فقط تطبيق الحماية. يتطلّب سلوك المحمّل الفعلي قياساً مستقلاً."
    ],
    input: [
      "Request",
      "الطلب"
    ],
    alternate: [
      "Omit sealing",
      "تجاوز تثبيت الحماية"
    ],
    notes: [
      [
        "R, W and X mean read, write and execute. Each column is a different modeled page.",
        "تعني R وW وX القراءة والكتابة والتنفيذ. كل عمود صفحة مختلفة في النموذج."
      ],
      [
        "A relocation fills a slot before its page can become read-only.",
        "تملأ إعادة التموضع خانة قبل أن تصبح صفحتها للقراءة فقط."
      ],
      [
        "Compare a write with sealing on and off. The flag on a file alone does not prove runtime enforcement.",
        "قارن طلب الكتابة مع الحماية وبدونها. لا يثبت وجود الراية في الملف وحده تطبيقها وقت التشغيل."
      ],
      [
        "The stack remains writable here but lacks execute permission. This policy is independent of RELRO.",
        "تظلّ الكتابة على المكدّس ممكنة هنا لكنه يفتقر إلى إذن التنفيذ. هذه السياسة مستقلة عن RELRO."
      ]
    ],
    inspect: [
      [
        "Code page. A check mark means this request is allowed by the model.",
        "صفحة التعليمات. علامة الصح تعني أنّ النموذج يسمح بهذا الطلب."
      ],
      [
        "The selected relocation page can lose write permission after its final update.",
        "يمكن لصفحة إعادة التموضع أن تفقد إذن الكتابة بعد آخر تحديث."
      ],
      [
        "The stack holds temporary data. An absent X means execution is denied in this model.",
        "يحفظ المكدّس بيانات مؤقتة. غياب X يعني رفض التنفيذ في هذا النموذج."
      ]
    ],
    question: [
      "Select W at step three. Can you change the answer for the relocation page without changing the stack?",
      "اختر W عند الخطوة الثالثة. هل تغيّر نتيجة صفحة إعادة التموضع دون تغيير المكدّس؟"
    ],
    related: "core/image"
  },
  mutations: {
    intro: [
      "Synthetic test harness. The first byte counts requested items and three bytes are available. An assertion failure represents a simulated crash. No memory read, process or actual fuzzing tool is involved.",
      "بيئة اختبار اصطناعية. يحدّد البايت الأول عدد العناصر المطلوبة وتتوفر ثلاثة بايتات. يمثّل فشل التوكيد انهياراً محاكًى. لا تحدث قراءة ذاكرة ولا تشغيل عملية أو أداة تشويش فعلية."
    ],
    input: [
      "Mutated count",
      "العدد بعد التغيير"
    ],
    alternate: [
      "Validate first",
      "تحقّق أولاً"
    ],
    notes: [
      [
        "A seed is a known starting input. This one asks for exactly three items.",
        "البذرة مدخل ابتدائي معلوم. تطلب هذه البذرة ثلاثة عناصر بالضبط."
      ],
      [
        "Change just the first byte. A controlled mutation helps explain a change in behavior.",
        "غيّر البايت الأول فقط. يساعد ضبط التغيير على تفسير اختلاف السلوك."
      ],
      [
        "A failed assertion stops this model. With validation enabled the same oversized request is rejected cleanly.",
        "يوقف فشل التوكيد هذا النموذج. عند تفعيل التحقّق يُرفض الطلب الزائد نفسه بشكل سليم."
      ],
      [
        "Replay the same bytes and compare outcomes. Repetition establishes consistency here, without identifying a real crash cause.",
        "أعد تجربة البايتات نفسها وقارن النتائج. يثبت التكرار اتساق النموذج دون تحديد سبب انهيار حقيقي."
      ]
    ],
    inspect: [
      [
        "The control has a length of three.",
        "طول العيّنة الضابطة ثلاثة."
      ],
      [
        "The three payload bytes are unchanged.",
        "تبقى بايتات الحمولة الثلاثة كما هي."
      ],
      [
        "A false condition leads to rejection or assertion failure according to the selected policy.",
        "يؤدي عدم تحقّق الشرط إلى رفض أو فشل التوكيد وفق السياسة المختارة."
      ],
      [
        "Replay uses the same deterministic rule.",
        "تستخدم الإعادة القاعدة الحتمية نفسها."
      ]
    ],
    question: [
      "Find the smallest count that fails. Enable validation and check that the exact fit still passes.",
      "جد أصغر عدد يفشل. فعّل التحقّق وتأكد من استمرار قبول التطابق التام."
    ],
    related: "inside/daybreak"
  }
};
