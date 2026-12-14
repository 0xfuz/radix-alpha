import { filters } from "./catalog.js";
import { groups, searchTerms, simulations } from "../education/simulations.js";
import { escape } from "../design/ui.js";
import { icon } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
import { captureBuffer } from "./evidence.js";
const benches = [
  {
    lab: "register",
    name: [
      "Register laboratory",
      "مختبر السجلات"
    ],
    spec: "x86-64 / RAX",
    lesson: "#inside/learn-asm-alias",
    description: [
      "Inspect byte lanes, register aliases, and instruction writes.",
      "افحص مسارات البايت وأسماء السجل وأثر الكتابة."
    ]
  },
  {
    lab: "stack",
    name: [
      "Stack laboratory",
      "مختبر المكدس"
    ],
    spec: "SYSV / AMD64",
    lesson: "#inside/learn-asm-stack-pair",
    description: [
      "Trace a call frame from function entry through return.",
      "تتبّع إطار الاستدعاء من دخول الدالة حتى العودة."
    ]
  },
  {
    lab: "heap",
    name: [
      "Heap laboratory",
      "مختبر الكومة"
    ],
    spec: "MEM / FIRST-FIT",
    lesson: "#academy/c/c-heap",
    description: [
      "Follow block ownership, alignment, and reuse.",
      "تتبّع ملكية الكتل والمحاذاة وإعادة الاستخدام."
    ]
  }
];
function diagram(lab) {
  // Each diagram represents the layout of its respective teaching model.
  let paths = "";
  if (lab === "register") {
    for(let i = 0; i < 8; i++){
      const x = 27 + i * 25;
      paths += '<g transform="translate(' + x + ' 0)"><path class="' + (i >= 6 ? "metal-hot" : "metal") + '" d="M0 26 10 18h20l-10 8z M0 26h20v24H0z M20 26l10-8v24l-10 8z"/><path d="M4 41h11m-11 4h7"/></g>';
    }
  } else if (lab === "stack") {
    for(let i = 0; i < 3; i++){
      paths += '<g transform="translate(0 ' + -i * 10 + ')"><path class="' + (i === 2 ? "metal-hot" : "metal") + '" d="m53 52 52-25 80 16-52 26z M53 52l80 17v5L53 57z M133 69l52-26v5l-52 26z"/><path d="m71 50 50 10m-38-16 24 5"/></g>';
    }
  } else {
    for (const [x, w, hot] of [
      [
        24,
        44,
        1
      ],
      [
        69,
        26,
        0
      ],
      [
        96,
        61,
        1
      ],
      [
        158,
        45,
        0
      ]
    ]){
      paths += '<g transform="translate(' + x + ' 0)"><path class="' + (hot ? "metal-hot" : "metal") + '" d="M0 33l19-12h' + w + "l-19 12z M0 33h" + w + "v18H0z M" + w + ' 33l19-12v18l-19 12z"/></g>';
    }
  }
  return '<svg class="bench-drawing" viewBox="0 0 250 80" aria-hidden="true"><g>' + paths + "</g></svg>";
}
function preview(id, source) {
  const mini = {
    signedness: [
      "FF",
      "→",
      "−1",
      "255"
    ],
    handover: [
      "CALL",
      "→",
      "RET"
    ],
    generation: [
      "A",
      "→",
      "∅",
      "→",
      "B"
    ],
    datapath: [
      "RIP",
      "→",
      "ALU",
      "→",
      "AL"
    ],
    paging: [
      "VA",
      "→",
      "PTE",
      "→",
      "RAM"
    ],
    sections: [
      ".text",
      "gap",
      ".rodata"
    ],
    stride: [
      "[0]",
      "[1]",
      "[2]",
      "[3]"
    ],
    capacity: [
      "05",
      "07",
      "≤"
    ],
    average: [
      "00",
      "00",
      "00"
    ],
    image: [
      "ELF",
      "→",
      "RX",
      "RW",
      "00"
    ],
    permissions: [
      "R-X",
      "RW-",
      "→",
      "R--"
    ],
    mutations: [
      "03",
      "→",
      "04",
      "×",
      "↻"
    ],
    octet: [
      "0",
      "0",
      "0",
      "0",
      "0",
      "1",
      "0",
      "1"
    ],
    daybreak: [
      "2C",
      "01",
      "→",
      "2C"
    ],
    beacon: [
      "0/0",
      "→",
      "…",
      "↻"
    ],
    "c-layout": [
      "1 B",
      "3 B",
      "4 B"
    ],
    "c-text": [
      "B",
      "00",
      "S",
      "00"
    ],
    "bytes": [
      "01",
      "02",
      "⇄",
      "02",
      "01"
    ]
  };
  if (!Object.hasOwn(mini, id)) return "<code>" + escape(source) + "</code>";
  return '<div class="mini ' + (id === "octet" ? "byte" : "") + '" aria-label="' + escape(source) + '">' + mini[id].map((v, j)=>v === "→" || v === "⇄" ? v : '<i class="' + (v === "3 B" ? "pad" : j === mini[id].length - 1 || id === "octet" && v === "1" ? "focus" : "") + '">' + v + "</i>").join("") + "</div>";
}
export function coreHome(lang) {
  const t = (v)=>translate(lang, v);
  const resource = (path, glyph, name, desc)=>'<a class="resource-row" href="#' + path + '">' + icon(glyph) + "<div><strong>" + name + "</strong><span>" + t(desc) + "</span></div>" + icon("arrow") + "</a>";
  return '<section class="core-hero"><img class="processor" src="/radix-alpha/media/processor.webp" alt="" fetchpriority="high"><div class="core-copy"><div class="eyebrow"><i></i>RADIX CORE</div><h1>' + t([
    "Binary research<br>workstation",
    "مساحة عمل<br>البحث الثنائي"
  ]) + "<em>.</em></h1><p>" + t([
    "Explore machine state, study computer architecture, and investigate binary evidence in one local workspace.",
    "استكشف حالة الآلة وادرس معمارية الحاسوب وحلّل الأدلة الثنائية في مساحة عمل محلية واحدة."
  ]) + '</p><a href="#register" class="btn primary">' + icon("cpu") + t([
    "Launch register lab",
    "افتح مختبر السجلات"
  ]) + icon("arrow") + "</a></div></section>" + '<section class="bench-section core-lessons" data-shelf><div class="section-title"><h2>' + t([
    "Simulation library",
    "مكتبة المحاكاة"
  ]) + "</h2><p>" + t([
    "Choose a model and step through one change at a time. The previews show sample values. Each model explains what it assumes.",
    "اختر نموذجاً وتتبّع التغيّرات خطوة بخطوة. تعرض المعاينات قيماً توضيحية ويشرح كل نموذج افتراضاته."
  ]) + "</p></div>" + filters(lang, groups, true) + '<div class="benches">' + benches.map((b, i)=>{
    const category = i === 0 ? "cpu" : "memory";
    return '<article class="core-bench" data-group="' + category + '" data-search="' + escape([
      b.spec,
      ...b.name,
      ...b.description,
      ...groups[category]
    ].join(" ")) + '"><a href="#' + b.lab + '" class="bench-card"><div class="bench-art"><span>' + b.spec + "</span>" + diagram(b.lab) + '</div><div class="bench-copy"><h3>' + t(b.name) + icon("arrow") + "</h3><p>" + t(b.description) + '</p></div></a><a class="bench-lesson" href="' + b.lesson + '">' + t([
      "Related study",
      "دراسة مرتبطة"
    ]) + "</a></article>";
  }).join("") + simulations.map((s)=>`<article class="sim-card" data-group="${s.group}" data-search="${escape([
      s.kind,
      s.id,
      searchTerms[s.id] ?? "",
      ...s.name,
      ...groups[s.group],
      s.source,
      s.result
    ].join(" "))}">
      <a href="${s.url}"><div class="sim-preview" dir="ltr"><small>${s.kind}</small>${preview(s.id, s.source)}<strong>${escape(s.result.replaceAll("\n", " · "))}</strong></div>
      <h3>${escape(t(s.name))} ${icon("arrow")}</h3></a>
      <div><span>${t(groups[s.group])}${s.steps ? " · " + t([
      "Steps",
      "الخطوات"
    ]) + " " + s.steps : ""}</span><a href="${s.lesson}">${t([
      "Related study",
      "دراسة مرتبطة"
    ])}</a></div></article>`).join("") + "</div></section>" + '<div class="resource-list">' + resource("academy", "book", "RADIX Academy", [
    "Study programming from first principles to research tools",
    "ادرس البرمجة من المبادئ الأولى إلى تطوير أدوات البحث"
  ]) + resource("inside/tools", "layers", "RADIX Arsenal", [
    "Find a research tool by task",
    "ابحث عن أداة بحث بحسب المهمّة"
  ]) + resource("inside/arena", "focus", "RADIX Arena", [
    "Solve independent binary challenges",
    "حلّ تحدّيات ثنائية مستقلة"
  ]) + "</div>";
}
export function arsenal(lang, d) {
  const t = (v)=>translate(lang, v);
  return '<div class="hero"><div class="eyebrow"><i></i>RADIX ARSENAL</div><h1>' + t([
    "Artifact library",
    "مكتبة الملفات"
  ]) + "</h1><p>" + t([
    "Original local artifacts for analysis in RADIX Arena.",
    "ملفات محلية أصلية للتحليل في RADIX Arena."
  ]) + '</p></div><article class="panel artifact"><header><h2>' + icon("file") + 'accumulator.rdx</h2><code>RDX1</code></header><div class="pad"><h3>' + t([
    "Accumulator capture",
    "لقطة سجل المجمّع"
  ]) + "</h3><p>" + t([
    "Three little-endian snapshots of RAX in a 32-byte binary record. Compare consecutive values to reconstruct the register writes.",
    "ثلاث لقطات لسجل RAX بترتيب النهاية الصغرى في ملف ثنائي حجمه 32 بايت. قارن القيم المتتابعة لتحديد عمليات الكتابة."
  ]) + "</p><h4>" + t([
    "Capture buffer",
    "بيانات اللقطة"
  ]) + "</h4>" + captureBuffer(lang, d) + '<div class="artifact-links"><a class="btn primary" href="#arena">' + t([
    "Open investigation",
    "افتح التحقيق"
  ]) + icon("arrow") + '</a><a class="btn" href="/radix-alpha/fixtures/accumulator.rdx" download>' + icon("file") + t([
    "Download capture",
    "نزّل اللقطة"
  ]) + "</a></div></div></article>";
}
