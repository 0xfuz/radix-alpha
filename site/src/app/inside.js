import { fieldGuide, researchShelf } from "./catalog.js";
import { pulseView } from "./pulse.js";
import { isPulse, pulse } from "../education/inside/pulse.js";
import { flowView } from "./flow.js";
import { isFlow, investigations } from "../education/inside/flow.js";
import { directoryView } from "./directory.js";
import { courseTitles } from "../education/reader/titles.js";
import { button, escape, icon } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
import { course, toolById, toolPages, unitById } from "../education/inside/catalog.js";
import { exhibits } from "../education/inside/exhibits.js";
import { admission, stationSegments, journalRows, captureBytes, experimentFor, inspectWord, releaseMatrix, replayCampaign, reportGroups } from "../education/inside/experiments.js";
import { observations, labObservations } from "../education/inside/observations.js";
import { correctPrediction, programmingById, programmingSteps, researchEntry } from "../education/inside/fundamentals.js";
import { guidedPractice, reportHints, lessonPosition, stageNames, trackStages, workshopById } from "../education/inside/progression.js";
import { controls } from "../education/inside/tool-practice.js";
import { chapters, nativeFields, wireFields } from "../education/inside/chapters.js";
const copy = (lang)=>(en, ar)=>escape(translate(lang, [
      en,
      ar
    ]));
const translated = (lang, p)=>escape(translate(lang, p));
function accessLabel(lang) {
  return copy(lang)("Free", "مجاني");
}
function link(target, caption, cls = "") {
  return '<a class="' + cls + '" href="#' + escape(target) + '">' + caption + "</a>";
}
function readerPortal(lang) {
  const t = copy(lang);
  return section(t("Programming courses", "دورات البرمجة"), '<div class="reader-portal">' + Object.entries(courseTitles).map(([id, title])=>link("inside/course-" + id, icon("book") + '<strong>' + translated(lang, title) + '</strong>' + icon("arrow"))).join("") + '</div><nav class="reader-resource-nav">' + link("inside/learn-names", t("Start with Python names", "ابدأ بأسماء بايثون")) + link("inside/learn-c-local", t("Explore C memory", "استكشف ذاكرة C")) + link("inside/learn-asm-alias", t("Trace your first MOV", "تتبّع أول تعليمة MOV")) + link("inside/course-practice", t("Practice center", "مركز التمارين")) + link("inside/course-glossary", t("Technical glossary", "المعجم التقني")) + '</nav>');
}
function evidenceDiagram(id, lang, diagram) {
  const t = copy(lang);
  const map = (label, fields)=>'<p>' + label + '</p><ol dir="ltr" class="byte-map">' + fields.map((f)=>'<li class="' + (f.width === 2 ? 'byte-pair' : 'byte-single') + '"><bdi>' + f.start + (f.width === 2 ? '–' + (f.start + 1) : '') + '</bdi><span>' + translated(lang, f.name) + '</span></li>').join('') + '</ol>';
  const body = id === "wire" || id === "layout" ? map(t("ITB1 record · byte offsets", "سجل ITB1 · إزاحات البايتات"), wireFields) + (id === "layout" ? map(t("Native object · byte offsets", "الكائن الأصلي · إزاحات البايتات"), nativeFields) : "") : '<pre dir="auto">' + translated(lang, diagram) + '</pre>';
  return '<figure class="research-diagram"><figcaption>' + t("Evidence model", "نموذج الدليل") + '</figcaption>' + body + '</figure>';
}
function references(list) {
  return list.map(([title, url])=>'<a class="ref-link" href="' + escape(url) + '" target="_blank" rel="noreferrer">' + escape(title) + icon("external") + "</a>").join("");
}
function downloads(packs, lang) {
  return packs.map((p)=>'<a class="btn" href="/radix-alpha/fixtures/inside/' + p + '.zip" download>' + icon("file") + "<bdi>" + p + '.zip</bdi><span class="sr">' + copy(lang)("Download", "تنزيل") + "</span></a>").join("");
}
function hintsPanel(hints, lang) {
  const t = copy(lang);
  return section(t("Progressive hints", "تلميحات متدرّجة"), hints.map((hint, i)=>"<details><summary>" + t("Hint", "تلميح") + " " + (i + 1) + "</summary><p>" + translated(lang, hint) + "</p></details>").join(""));
}
function measuredRecord(ids, lang) {
  if (!ids.length) return "";
  const t = copy(lang);
  const entries = ids.map((id)=>{
    const item = observations[id];
    return "<h3><bdi>" + escape(item.label) + "</bdi></h3>" + (item.listing ? '<pre class="dump" dir="ltr">' + escape(item.listing) + "</pre>" : "") + "<p>" + translated(lang, item.result) + "</p><p>" + translated(lang, item.interpretation) + "</p>";
  });
  return section(t("Recorded static observations", "مشاهدات ساكنة مسجّلة"), entries.join("") + '<a class="btn" href="/radix-alpha/fixtures/tool-observations.zip" download>' + icon("file") + t("Download evidence and input hashes", "تنزيل الأدلة وبصمات المدخلات") + "</a>");
}
function hero(product, title, description) {
  return '<div class="hero"><div class="eyebrow"><i></i>' + product + "</div><h1>" + title + "</h1><p>" + description + "</p></div>";
}
function section(title, body) {
  return '<section class="panel"><header><h2>' + title + '</h2></header><div class="pad">' + body + "</div></section>";
}
const listNames = {
  modules: [
    "Academy modules",
    "وحدات الأكاديمية"
  ],
  labs: [
    "Research laboratories",
    "مختبرات البحث"
  ],
  arena: [
    "Arena challenges",
    "تحديات الساحة"
  ],
  tools: [
    "Research tool directory",
    "دليل أدوات البحث"
  ],
  library: [
    "Research library",
    "مكتبة البحث"
  ]
};
function selectLinks(lang) {
  return '<nav class="path-links" aria-label="' + copy(lang)("Course sections", "أقسام المسار") + '">' + Object.entries(listNames).map(([id, name])=>link("inside/" + (id === "modules" ? "" : id), translated(lang, name))).join("") + "</nav>";
}
export function pathEntry(lang, sectionId) {
  const t = copy(lang);
  return '<nav class="path-entry">' + link("inside", icon("book") + t("Inside the Binary", "داخل الملف الثنائي")) + "<span>/</span>" + link("inside/" + (sectionId === "modules" ? "" : sectionId), translated(lang, listNames[sectionId]) + icon("arrow")) + (sectionId === "modules" ? link("inside/course-python", t("Start programming", "ابدأ تعلّم البرمجة")) + link("inside/py-values", t("Practice byte offsets", "تمارين إزاحات البايتات")) : "") + "</nav>";
}
const noteLabels = [
  [
    "Observation and artifact offset or row",
    "الملاحظة وإزاحة الملف أو الصف"
  ],
  [
    "Hypothesis and distinguishing control",
    "الفرضية والحالة الضابطة الفاصلة"
  ],
  [
    "Verification, limitations and conclusion",
    "التحقق والقيود والاستنتاج"
  ]
];
const entryLink = (u, lang)=>link("inside/" + u.id, translated(lang, u.title));
function groupLabel(group, lang) {
  const ar = {
    Easy: "سهل",
    Medium: "متوسط",
    Hard: "صعب",
    Insane: "بالغ الصعوبة",
    Research: "بحث",
    Assembly: "لغة التجميع"
  };
  return escape(lang === "ar" ? ar[group] ?? group : group);
}
export class ResearchPath {
  drafts = new Map();
  experiments = new Map();
  progress;
  constructor(progress){
    this.progress = progress;
  }
  draft(id) {
    if (!this.drafts.has(id)) this.drafts.set(id, {
      answers: [],
      notes: [],
      status: "",
      hints: 0,
      file: 0
    });
    return this.drafts.get(id);
  }
  title(id, lang) {
    if (isPulse(id)) return translate(lang, pulse[id].title);
    if (isFlow(id)) return translate(lang, investigations[id].title);
    if (id === "account") return copy(lang)("Account", "الحساب");
    const u = unitById.get(id), tool = toolById.get(id);
    const step = programmingById.get(id);
    if (step) return translate(lang, step.title);
    const workshop = workshopById.get(id);
    if (workshop) return translate(lang, workshop.title);
    if (u) return translate(lang, u.title);
    if (tool) return tool.title;
    if (Object.hasOwn(listNames, id)) return translate(lang, listNames[id]);
    return translate(lang, course.title);
  }
  product(id) {
    if (isPulse(id)) return [
      "daybreak",
      "tide",
      "margin",
      "frost"
    ].includes(id) ? "Labs" : "Arena";
    if (isFlow(id)) return id === "beacon" ? "Labs" : "Arena";
    if (toolById.has(id) || id === "tools") return "Arsenal";
    const kind = unitById.get(id)?.kind;
    if (id === "labs" || kind === "lab") return "Labs";
    if (id === "arena" || kind === "challenge") return "Arena";
    return "Academy";
  }
  rows(items, lang) {
    const t = copy(lang);
    return '<div class="path-list">' + items.map((u)=>'<a href="#inside/' + u.id + '"><div>' + (u.kind === "module" ? "" : "<small>" + groupLabel(u.group, lang) + "</small>") + "<strong>" + translated(lang, u.title) + "</strong><span>" + translated(lang, u.objective) + "</span></div>" + (this.progress.marks.has("inside." + u.id) ? "<b>" + t("Verified", "تم التحقق") + "</b>" : "") + icon("arrow") + "</a>").join("") + "</div>";
  }
  index(id, lang) {
    const t = copy(lang), has = (u)=>this.progress.marks.has(`inside.${u.id}`);
    if (id === "tools") return directoryView(lang);
    if (id === "labs" || id === "arena") {
      return researchShelf(id === "labs", lang, this.progress);
    }
    const ordered = course.modules.map((key)=>unitById.get(key));
    return hero("RADIX ACADEMY", translated(lang, course.title), translated(lang, course.synopsis)) + selectLinks(lang) + readerPortal(lang) + '<h2>' + t("Applied research pathway", "مسار البحث التطبيقي") + '</h2>' + '<div class="course-status"><span>' + accessLabel(lang) + "</span><span>" + t("Self-review · Server grading disabled", "مراجعة ذاتية · التصحيح عبر الخادم معطّل") + "</span></div>" + '<div class="path-stack">' + Object.entries(trackStages).map(([track, stages])=>section(groupLabel(track, lang), stages.map((ids, i)=>"<h3><bdi>" + (i + 1) + "</bdi> · " + translated(lang, stageNames[i]) + '</h3><div class="path-list">' + ids.map((id)=>{
          const item = programmingById.get(id) ?? workshopById.get(id) ?? unitById.get(id);
          const mark = this.progress.marks.has(`inside.${id}`) ? "<b>" + (programmingById.has(id) ? t("Prediction checked", "تم التحقق من التنبؤ") : t("Verified", "تم التحقق")) + "</b>" : "";
          return link("inside/" + id, "<div><strong>" + translated(lang, item.title) + "</strong><span>" + translated(lang, item.objective) + "</span></div>" + mark + icon("arrow"));
        }).join("") + "</div>").join(""))).join("") + "</div>";
  }
  courseNavigation(id, lang, shortcut) {
    const pos = lessonPosition(id);
    if (!pos) return "";
    const t = copy(lang);
    const next = pos.next ? link("inside/" + pos.next, escape(this.title(pos.next, lang)) + icon("arrow"), "btn") : "";
    return section(t("Continue learning", "تابع التعلّم"), '<div class="related">' + (pos.previous ? link("inside/" + pos.previous, t("Previous lesson", "الدرس السابق")) : "") + next + (shortcut && shortcut !== pos.next ? link("inside/" + shortcut, escape(this.title(shortcut, lang))) : "") + link("inside", t("Course outline", "مخطط المسار")) + "</div>");
  }
  workshopView(w, lang) {
    const t = copy(lang), tr = (p)=>translated(lang, p);
    const pos = lessonPosition(w.id);
    return hero("RADIX ACADEMY / " + groupLabel(pos.track, lang), tr(w.title), tr(w.objective)) + selectLinks(lang) + '<div class="course-status"><span>' + accessLabel(lang) + " · " + tr(stageNames[pos.stage]) + '</span><bdi>' + (pos.stage + 1) + ' / 6</bdi></div>' + '<div class="workgrid course-workgrid"><div class="maincol">' + section(t("Method", "المنهج"), "<p>" + tr(w.mechanism) + "</p><ol>" + w.steps.map((step)=>"<li><p>" + tr(step) + "</p></li>").join("") + '</ol><pre class="dump" dir="ltr">' + escape(w.example) + "</pre>") + section(t("Evidence to submit", "الأدلة المطلوب تقديمها"), "<p>" + tr(w.evidence) + "</p>") + '</div><aside class="sidecol">' + hintsPanel(w.hints, lang) + section(t("Project files", "ملفات المشروع"), '<a class="btn" href="/radix-alpha/fixtures/academy-projects.zip" download>' + icon("file") + t("Download projects and checks", "تنزيل المشاريع واختباراتها") + "</a>") + this.courseNavigation(w.id, lang) + section(t("Technical reference", "المرجع التقني"), references([
      w.reference
    ])) + "</aside></div>";
  }
  programmingView(step, lang) {
    const t = copy(lang), tr = (pair)=>translated(lang, pair);
    const pos = lessonPosition(step.id);
    const draft = this.draft(step.id);
    return hero("RADIX ACADEMY / " + groupLabel(step.track, lang), tr(step.title), tr(step.objective)) + selectLinks(lang) + '<div class="course-status"><span>' + accessLabel(lang) + " · " + tr(stageNames[pos.stage]) + '</span><bdi>' + (pos.stage + 1) + " / 6" + '</bdi></div><div class="workgrid course-workgrid"><div class="maincol">' + section(t("Worked example", "مثال محلول"), "<p>" + tr(step.theory) + '</p><pre class="dump" dir="ltr">' + escape(step.code) + "</pre><p>" + tr(step.trace) + "</p>") + (guidedPractice[step.id] ? section(t("Write it step by step", "اكتبها خطوة بخطوة"), "<ol>" + guidedPractice[step.id].map((action)=>"<li><p>" + tr(action) + "</p></li>").join("") + "</ol>") : "") + section(t("Try a change", "جرّب تعديلاً"), '<form id="programming-check" class="op-form"><label>' + tr(step.task) + '<input name="prediction" id="prediction" dir="ltr" required maxlength="16" value="' + escape(draft.answers[0] ?? "") + '"></label><button class="btn primary">' + t("Check prediction", "تحقّق من التنبؤ") + '</button><p role="status">' + (draft.status === "verified" ? tr(step.reason) : draft.status === "retry" ? tr(step.hint) : "") + "</p></form>") + '</div><aside class="sidecol">' + ([
      "py-files",
      "py-cli",
      "py-report"
    ].includes(step.id) ? section(t("Practice files", "ملفات التطبيق"), '<a href="/radix-alpha/fixtures/programming.zip" class="btn" download>' + icon("file") + t("Download the Python exercise", "تنزيل تمرين بايثون") + "</a>") : "") + (step.id === "py-report" ? hintsPanel(reportHints, lang) : "") + this.courseNavigation(step.id, lang, researchEntry[step.track]) + section(t("Technical reference", "المرجع التقني"), references([
      step.reference
    ])) + "</aside></div>";
  }
  checkPrediction(id, answer) {
    const step = programmingById.get(id);
    if (!step) return;
    const draft = this.draft(id);
    draft.answers[0] = answer.slice(0, 16);
    const passed = correctPrediction(answer, step.answer);
    draft.status = passed ? "verified" : "retry";
    if (passed) this.progress.mark(`inside.${id}`);
  }
  toolView(p, lang) {
    const t = copy(lang), block = (label, body)=>"<h3>" + label + "</h3><p>" + translated(lang, body) + "</p>";
    return hero("RADIX ARSENAL", p.title, translated(lang, p.objective)) + '<nav class="path-links">' + link("inside/tools", t("All research tools", "كل أدوات البحث")) + '</nav>' + '<div class="workgrid course-workgrid"><div class="maincol">' + section(t("Field guide", "الدليل التقني"), "<p>" + translated(lang, p.concept) + "</p>" + block(t("Platform", "المنصة"), p.platform) + block(t("Installation in your analysis environment", "التثبيت في بيئة التحليل"), p.install) + "<h3>" + t("Practical inspection", "الفحص العملي") + '</h3><pre class="dump" dir="ltr">' + escape(p.example) + "</pre>" + block(t("Expected observation", "الملاحظة المتوقعة"), p.observation) + block(t("Control and interpretation", "الحالة الضابطة وتفسيرها"), controls[p.id]) + block(t("Limits and common mistakes", "القيود والأخطاء الشائعة"), p.caution)) + measuredRecord(observations[p.id] ? [
      p.id
    ] : [], lang) + '</div><aside class="sidecol">' + section(t("Original artifact", "العيّنة الأصلية"), downloads(p.id === "checksec" ? [
      p.pack,
      "station"
    ] : [
      p.pack
    ], lang)) + section(t("Apply the technique", "تطبيق التقنية"), '<div class="related">' + [
      p.module,
      p.lab
    ].map((k)=>entryLink(unitById.get(k), lang)).join("") + "</div>") + section(t("Official documentation", "التوثيق الرسمي"), references(p.references)) + "</aside></div>";
  }
  experiment(u, lang) {
    const t = copy(lang), v = this.experiments.get(u.id) ?? {};
    const select = (name, label, items, initial)=>"<label>" + label + '<select id="xp-' + name + '" data-xp="' + name + '">' + items.map(([k, desc])=>'<option value="' + k + '" ' + ((v[name] ?? initial) === k ? "selected" : "") + ">" + escape(desc) + "</option>").join("") + "</select></label>";
    const nums = (arr)=>arr.map((n)=>[
          String(n),
          String(n)
        ]);
    const mode = experimentFor[u.id];
    let controls = "", result = "";
    if (mode === "journal") {
      const side = v.side === "west" ? "west" : "east", rows = journalRows(side);
      const row = rows[Number(v.record ?? 0)], lane = Number(v.lane ?? 0);
      controls = select("side", t("Journal", "السجل"), [
        [
          "east",
          "east"
        ],
        [
          "west",
          "west"
        ]
      ], "east") + select("record", t("Record index", "فهرس السجل"), nums(rows.map((_, i)=>i)), "0") + select("lane", t("Mask byte", "بايت القناع"), nums(Array.from({
        length: 12
      }, (_, i)=>i)), "0");
      const octet = parseInt(row.mask.slice(2 * lane, 2 * lane + 2), 16);
      result = "id = " + row.id + "    parity = " + row.parity + "\nmask[" + lane + "] (bit 7 … 0) = " + octet.toString(2).padStart(8, "0");
    } else if (mode === "segments") {
      const build = v.build === "south" ? "south" : "north";
      const rows = stationSegments(build), index = Number(v.segment ?? 0), r = rows[index];
      controls = select("build", t("Build", "البناء"), [
        [
          "north",
          "north"
        ],
        [
          "south",
          "south"
        ]
      ], "north") + select("segment", "PT_LOAD", nums(rows.map((_, i)=>i)), "0");
      const hex = (n)=>"0x" + n.toString(16);
      result = "file [" + hex(r.offset) + ", " + hex(r.offset + r.fileSize) + ")\n" + "image [" + hex(r.address) + ", " + hex(r.address + r.memorySize) + ")\n" + "file-backed end (VA) = " + hex(r.address + r.fileSize);
    } else if (mode === "bytes") {
      const data = captureBytes(u.packs[0]), offset = Number(v.offset ?? 12), little = v.endian !== "big", signed = v.sign === "signed";
      controls = select("offset", t("File offset", "إزاحة الملف"), nums(Array.from({
        length: data.length - 1
      }, (_, i)=>i)), "12") + select("endian", t("Byte order", "ترتيب البايتات"), [
        [
          "little",
          t("Little endian", "النهاية الصغرى")
        ],
        [
          "big",
          t("Big endian", "النهاية الكبرى")
        ]
      ], "little") + select("sign", t("Interpretation", "التفسير"), [
        [
          "unsigned",
          "u16"
        ],
        [
          "signed",
          "i16"
        ]
      ], "unsigned");
      result = "[" + offset + ".." + (offset + 1) + "]  " + Array.from(data.slice(offset, offset + 2), (n)=>n.toString(16).padStart(2, "0")).join(" ") + "  →  " + inspectWord(data, offset, little, signed);
    } else if (mode === "buckets") {
      const triple = v.key !== "pc";
      controls = select("key", t("Grouping key", "مفتاح التجميع"), [
        [
          "triple",
          "build / category / frame"
        ],
        [
          "pc",
          "pc"
        ]
      ], "triple");
      result = Array.from(reportGroups(triple), ([k, n])=>k + "  × " + n).join("\n");
    } else if (mode === "layout") {
      const index = Number(v.index ?? 0);
      controls = select("index", t("Record index", "فهرس السجل"), nums([
        0,
        1,
        2,
        3
      ]), "0");
      result = "native.flags  +" + (8 * index + 6) + "\nwire.flags    @" + (12 + 6 * index + 5);
    } else if (mode === "address" || mode === "compare") {
      const a = BigInt(v.a ?? "0"), b = BigInt(v.b ?? "1");
      controls = select("a", "EDI", [
        "0",
        "1",
        "0xfffffff0",
        "0xffffffff"
      ].map((s)=>[
          s,
          s
        ]), "0") + select("b", "ESI", nums([
        0,
        1,
        2,
        5
      ]), "1");
      result = mode === "address" ? "EAX = 0x" + BigInt.asUintN(32, a + 4n * b + 3n).toString(16).padStart(8, "0") : "CF = " + Number(a < b) + "   ZF = " + Number(a === b) + "   AL = " + Number(a < b);
    } else if (mode === "matrix") {
      const matrix = releaseMatrix();
      controls = select("row", t("Recorded case", "الحالة المسجلة"), nums(matrix.map((r)=>r.id)), "1");
      const row = matrix.find((r)=>r.id === Number(v.row ?? 1)) ?? matrix[0];
      result = "span = " + row.span + " B    records = " + row.records + "\noracle = " + row.expected + "    amber = " + row.amber + "    slate = " + row.slate;
    } else {
      const span = Number(v.span ?? 12), count = Number(v.count ?? 2), live = v.gen !== "stale";
      controls = select("span", t("Span in bytes", "النطاق بالبايت"), nums([
        0,
        5,
        6,
        11,
        12,
        13,
        17,
        18,
        19,
        24,
        36
      ]), "12") + select("count", t("Requested records", "السجلات المطلوبة"), nums([
        0,
        1,
        2,
        3,
        4,
        5,
        6,
        7
      ]), "2");
      if (mode === "lifetime") {
        controls += select("gen", t("Generation", "الجيل"), [
          [
            "live",
            t("Current", "حالي")
          ],
          [
            "stale",
            t("Expired", "منتهي")
          ]
        ], "live");
      }
      const d = admission(span, count, live);
      result = mode === "lifetime" ? "slots = " + d.slots + "   extent = " + Number(d.fits) + "   live = " + Number(live) + "   admit = " + Number(d.accepted) : "oracle = " + Number(count * 6 <= span) + "   before = " + Number(d.before) + "   after = " + Number(d.accepted);
      if (mode === "capacity") {
        controls += select("corpus", t("Replay domain", "نطاق إعادة الاختبار"), [
          [
            "archive",
            t("Archived campaign", "الحملة المؤرشفة")
          ],
          [
            "sweep",
            t("All spans 0–24 × counts 0–5", "كل النطاقات ٠–٢٤ × الأعداد ٠–٥")
          ]
        ], "archive");
        const replay = replayCampaign(v.corpus === "sweep" ? "sweep" : "archive");
        result += "\n" + t("Cases", "الحالات") + " = " + replay.cases + "    Δ before = " + replay.before + "    Δ after = " + replay.after;
      }
    }
    return '<div class="xp-controls">' + controls + '</div><output class="xp-result" dir="ltr">' + escape(result) + "</output>";
  }
  exhibits(u, d, lang) {
    const files = u.packs.flatMap((p)=>exhibits[p].filter((e)=>e.name !== "provenance.txt").map((e)=>({
          pack: p,
          ...e
        })));
    const file = files[d.file] ?? files[0];
    const caption = copy(lang)("Exhibit", "العيّنة");
    const origin = exhibits[file.pack].find((e)=>e.name === "provenance.txt");
    const sourceNote = origin ? "<p>" + escape(origin.text.split("\n")[lang === "ar" ? 1 : 0]) + "</p>" : "";
    let view = '<pre class="dump" dir="ltr">' + escape(file.text) + "</pre>";
    if (file.name.endsWith(".csv")) {
      const [headers, ...rows] = file.text.trim().split("\n").map((l)=>l.split(","));
      view = '<div class="tablewrap exhibit-scroll" dir="ltr" tabindex="0" role="region" aria-label="' + escape(file.name) + '"><table dir="ltr"><caption class="sr">' + escape(file.name) + "</caption><thead><tr>" + headers.map((h)=>'<th scope="col">' + escape(h) + "</th>").join("") + "</tr></thead><tbody>" + rows.map((row)=>"<tr>" + row.map((x)=>"<td>" + escape(x) + "</td>").join("") + "</tr>").join("") + "</tbody></table></div>";
    }
    return '<label class="exhibit-label">' + caption + '<select id="inside-file">' + files.map((f, i)=>'<option value="' + i + '" ' + (i === d.file ? "selected" : "") + ">" + escape(f.pack + " / " + f.name) + "</option>").join("") + "</select></label>" + sourceNote + view + '<div class="artifact-links">' + downloads(u.packs, lang) + "</div>";
  }
  unitView(u, lang) {
    const t = copy(lang), tr = (p)=>translated(lang, p), d = this.draft(u.id);
    const block = (title, txt)=>"<h3>" + title + "</h3><p>" + tr(txt) + "</p>";
    const prerequisite = u.prerequisites.length ? u.prerequisites.map((k)=>entryLink(unitById.get(k), lang)).join(" · ") : link("inside/py-values", t("Start with programming fundamentals", "ابدأ بأساسيات البرمجة"));
    const chapter = chapters[u.id];
    const detail = chapter ? block(t("Mechanism", "آلية العمل"), chapter.mechanism) + evidenceDiagram(u.id, lang, chapter.diagram) + block(t("Research interpretation", "تفسير الدليل البحثي"), chapter.interpretation) : "";
    const study = section(t("Research brief", "موجز البحث"), "<p>" + tr(u.concept) + "</p>" + detail + block(t("Experiment", "التجربة"), u.method) + (u.example ? '<pre class="dump" dir="ltr">' + escape(u.example) + "</pre>" : "") + (chapter ? block(t("Reading the example", "قراءة المثال"), chapter.annotation) : "") + block(t("Expected observation", "الملاحظة المتوقعة"), u.observation) + block(t("Interpretation limits", "حدود التفسير"), u.caution));
    const hints = u.hints.length ? section(t("Progressive hints", "تلميحات متدرّجة"), u.hints.slice(0, d.hints).map((h, i)=>"<p>" + String(i + 1) + ". " + tr(h) + "</p>").join("") + button("inside-hint", t("Reveal hint", "اعرض تلميحاً") + " · " + d.hints + "/" + u.hints.length, "notes", "", d.hints === u.hints.length)) : "";
    const checks = section(t("Evidence for self-review", "أدلّة للمراجعة الذاتية"), '<div class="op-form"><p>' + t("Server grading is disabled in this alpha. Record your answers and export them with your notes.", "التصحيح عبر الخادم معطّل في هذه النسخة. دوّن إجاباتك وصدّرها مع ملاحظاتك.") + "</p>" + u.fields.map((f, i)=>"<label>" + tr(f.label) + '<input dir="ltr" maxlength="60" name="answer-' + i + '" value="' + escape(d.answers[i] ?? "") + '"></label>').join("") + "</div>");
    const notes = section(t("Research report", "تقرير البحث"), "<p>" + t("Drafts stay in this tab as you navigate. Export your notes and evidence before refreshing or closing the tab.", "تبقى المسودات ما دامت الصفحة مفتوحة. صدّر ملاحظاتك وأدلتك قبل تحديث الصفحة أو إغلاق التبويب.") + '</p><div class="op-form">' + noteLabels.map((p, i)=>"<label>" + tr(p) + '<textarea name="note-' + i + '" maxlength="3000">' + escape(d.notes[i] ?? "") + "</textarea></label>").join("") + button("inside-export", t("Export report", "صدّر التقرير"), "file") + "</div>");
    const related = u.related.map((k)=>entryLink(unitById.get(k), lang));
    if (u.kind === "module") {
      const start = programmingSteps.find((step)=>step.track === u.group);
      related.unshift(link("inside/" + start.id, tr(start.title)));
    }
    if (u.group === "Assembly" || u.id === "lifetime") {
      related.push(link(u.id === "effective-address" ? "register" : "stack", t("Open simulator", "افتح المحاكي")));
    }
    if (u.id === "lifetime") related.push(link("heap", t("Heap simulator", "محاكي الكومة")));
    for (const p of toolPages.filter((p)=>p.module === u.id || p.lab === u.id)){
      related.push(link("inside/" + p.id, p.title));
    }
    return hero("RADIX " + this.product(u.id).toUpperCase() + (u.kind === "challenge" ? t(" · Evidence practice", " · تمرين أدلّة") : "") + " / " + groupLabel(u.group, lang), tr(u.title), tr(u.objective)) + selectLinks(lang) + '<div class="course-status"><span>' + accessLabel(lang) + " · " + (this.progress.marks.has(`inside.${u.id}`) ? t("Verified", "تم التحقق") : t("Open study", "متاح للدراسة")) + "</span><span>" + t("Prerequisites", "المتطلبات السابقة") + " · " + prerequisite + "</span></div>" + '<div class="workgrid course-workgrid"><div class="maincol">' + fieldGuide(u.id, lang) + study + section(t("Evidence workbench", "منضدة الأدلة"), this.exhibits(u, d, lang)) + section(t("Controlled comparison", "مقارنة مضبوطة"), this.experiment(u, lang)) + measuredRecord(labObservations[u.id] ?? [], lang) + notes + '</div><aside class="sidecol">' + checks + hints + this.courseNavigation(u.id, lang) + section(t("Related work", "دراسة مرتبطة"), '<div class="related">' + related.join("") + "</div>") + section(t("Technical references", "المراجع التقنية"), references(u.references)) + "</aside></div>";
  }
  view(id, lang) {
    if (isPulse(id)) return pulseView(id, lang, this.progress);
    if (isFlow(id)) return flowView(id, lang);
    const step = programmingById.get(id);
    if (step) return this.programmingView(step, lang);
    const workshop = workshopById.get(id);
    if (workshop) return this.workshopView(workshop, lang);
    const u = unitById.get(id), tool = toolById.get(id);
    return u ? this.unitView(u, lang) : tool ? this.toolView(tool, lang) : this.index(id, lang);
  }
  input(id, field) {
    if (field.name === "prediction" && programmingById.has(id)) {
      const draft = this.draft(id);
      draft.answers[0] = field.value.slice(0, 16);
      draft.status = "";
      const feedback = field.form?.querySelector('[role="status"]');
      if (feedback) feedback.textContent = "";
      return;
    }
    const u = unitById.get(id);
    if (!u) return;
    const match = /^(answer|note)-(\d+)$/.exec(field.name);
    if (!match) return;
    const d = this.draft(id), i = Number(match[2]);
    if (match[1] === "answer" && i < u.fields.length) {
      d.answers[i] = field.value.slice(0, 60);
      d.status = "";
      const message = field.form?.querySelector('[role="status"]');
      if (message) message.textContent = "";
    }
    if (match[1] === "note" && i < noteLabels.length) d.notes[i] = field.value.slice(0, 3000);
  }
  change(id, target) {
    if (!unitById.has(id)) return false;
    if (target.id === "inside-file") {
      this.draft(id).file = target.selectedIndex;
      return true;
    }
    if (!target.dataset.xp) return false;
    const settings = this.experiments.get(id) ?? {};
    settings[target.dataset.xp] = target.value;
    this.experiments.set(id, settings);
    return true;
  }
  reveal(id) {
    const u = unitById.get(id);
    if (u) {
      const d = this.draft(id);
      d.hints = Math.min(d.hints + 1, u.hints.length);
    }
  }
  report(id, lang) {
    const u = unitById.get(id);
    if (!u) return "";
    const t = copy(lang), d = this.draft(id);
    return [
      "RADIX / " + translate(lang, u.title),
      u.packs.map((p)=>p + ".zip").join(", "),
      t("Self-review · Ungraded", "مراجعة ذاتية · دون تصحيح"),
      ...u.fields.map((f, i)=>translate(lang, f.label) + " = " + (d.answers[i] ?? "")),
      ...noteLabels.map((label, i)=>translate(lang, label) + "\n" + (d.notes[i] ?? ""))
    ].join("\n\n");
  }
}
