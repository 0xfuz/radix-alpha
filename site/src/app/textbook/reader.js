import { firstReading } from "./first-reading.js";
import { assemblyStudy } from "./asm-model.js";
import { adjacent } from "../tutorial-nav.js";
import { mountDiagnosis, mountPrimer } from "./primer.js";
import { mountPaper } from "./paper-view.js";
import { escape, icon } from "../../design/ui.js";
import { p, tutorialById } from "../../education/textbook/content.js";
import { learningMap } from "../../education/textbook/path.js";
import { readingPath } from "../../education/reader/resources.js";
import { courseTitles } from "../../education/reader/titles.js";
import { codeBox, language } from "./codebox.js";
import { mountVisualizer } from "./visualizer.js";
const sections = [
  [
    "problem",
    p("The problem", "المسألة")
  ],
  [
    "ideas",
    p("Build the idea", "تكوين الفكرة")
  ],
  [
    "trace",
    p("Build and trace", "البناء والتتبّع")
  ],
  [
    "diagnose",
    p("Diagnose a mistake", "تشخيص خطأ")
  ],
  [
    "practice",
    p("Write it yourself", "اكتب بنفسك")
  ]
];
const jump = (id, text)=>'<button type="button" data-jump="' + id + '">' + text + "</button>";
const route = (id, text)=>'<a href="#inside/' + escape(id) + '">' + text + "</a>";
export function stageNavigation(t, lang, progress) {
  const c = (v)=>escape(v[lang === "ar" ? 1 : 0]), path = readingPath(t.course);
  const read = path.filter((r)=>progress.marks.has(`inside.read-${r.entry.id}`)).length;
  const groups = learningMap(t.course).map((stage)=>{
    const active = stage.chapters.some((ch)=>ch.items.some((row)=>row.entry.id === t.id));
    return "<details " + (active ? "open" : "") + "><summary>" + c(stage.title) + "</summary>" + stage.chapters.map((ch)=>'<div class="chapter-links"><small>' + c(ch.chapter) + "</small>" + ch.items.map(({ entry })=>"<a " + (entry.id === t.id ? 'aria-current="page"' : "") + ' href="#inside/' + entry.id + '">' + c(tutorialById.get(entry.id)?.title ?? entry.title) + (progress.marks.has(`inside.read-${entry.id}`) ? " ✓" : "") + "</a>").join("") + "</div>").join("") + "</details>";
  }).join("");
  return '<aside class="book-left"><details class="map-toggle" open><summary>' + icon("book") + c(p("Course contents", "محتوى الدورة")) + '</summary><div class="book-tree"><p>' + route("course-" + t.course, c(courseTitles[t.course])) + "</p>" + jump("basics", c(p("Prerequisite: everyday reading and counting", "المتطلب السابق: القراءة والعدّ اليومي"))) + '<div class="book-progress"><progress value="' + read + '" max="' + path.length + '"></progress><small>' + c(p("Pages read", "صفحات مقروءة")) + " · <bdi>" + read + " / " + path.length + "</bdi></small></div>" + groups + "</div></details></aside>";
}
const state = new Map();
export function textbookView(id, lang, progress) {
  const t = tutorialById.get(id);
  if (!t) return undefined;
  const c = (v)=>escape(v[lang === "ar" ? 1 : 0]), path = readingPath(t.course), next = path[path.findIndex((r)=>r.entry.id === id) + 1];
  const heading = (key, title)=>'<h2 tabindex="-1" id="book-' + key + '">' + c(title) + "</h2>";
  const start = (mode)=>'<div data-work="' + mode + '"><button type="button" class="start-writing" data-book="edit">' + icon("file") + c(p("Open code workspace", "افتح مساحة كتابة الشيفرة")) + "</button></div>";
  const glossary = t.terms.map((v, i)=>'<div id="book-term-' + i + '" tabindex="-1"><dt>' + c(v.name) + "</dt><dd>" + c(v.definition) + " " + (v.lesson ? route(v.lesson, c(p("Read more", "اقرأ المزيد"))) : "") + "</dd></div>").join("");
  const platform = p("Programming foundations", "أساسيات البرمجة");
  const sidebar = '<aside class="book-right"><nav aria-label="' + c(p("On this page", "في هذه الصفحة")) + '"><h2>' + c(p("On this page", "في هذه الصفحة")) + "</h2>" + sections.map(([k, n])=>jump(k, c(n))).join("") + "</nav><h2>" + c(p("Learning objective", "هدف التعلّم")) + "</h2><p>" + c(t.objective) + "</p><h2>" + c(p("Key terms", "مصطلحات الدرس")) + "</h2><dl>" + glossary + "</dl></aside>";
  const linkedConcept = (paragraph)=>{
    const raw = paragraph[lang === "ar" ? 1 : 0];
    const phrases = t.course === "python" ? lang === "ar" ? [
      "الاسم",
      "نوعها"
    ] : [
      "A name",
      "type"
    ] : t.course === "c" ? lang === "ar" ? [
      "عنوانه",
      "كائن"
    ] : [
      "address",
      "object"
    ] : lang === "ar" ? [
      "وزن",
      "تتداخل"
    ] : [
      "weight",
      "overlap"
    ];
    const matches = phrases.map((phrase, term)=>({
        at: raw.indexOf(phrase),
        term,
        phrase
      })).filter((m)=>m.at >= 0).sort((a, b)=>a.at - b.at);
    let cursor = 0, html = "";
    for (const m of matches){
      html += escape(raw.slice(cursor, m.at)) + '<button class="inline-definition" type="button" data-jump="term-' + m.term + '">' + escape(m.phrase) + "</button>";
      cursor = m.at + m.phrase.length;
    }
    return "<p>" + html + escape(raw.slice(cursor)) + "</p>";
  };
  const spine = '<section class="book-spine">' + heading("basics", p("Before the first line", "قبل كتابة أول سطر")) + "<p>" + c(p("Take the plan from paper to a machine in three steps. Select each step to see what it means.", "انقل الخطة من الورق إلى الحاسوب في ثلاث خطوات. اختر كل خطوة لتتعرّف على معناها.")) + '</p><div class="concept-primer"></div></section>';
  return '<div class="textbook" data-course="' + t.course + '" data-book-id="' + id + '">' + (t.course === "assembly" ? "" : stageNavigation(t, lang, progress)) + '<article class="book-prose"><header class="book-head"><div class="book-track">' + icon(t.course === "assembly" ? "chip" : "book") + "<span>" + language[t.course] + "</span><i></i>" + c(platform) + "</div><h1>" + c(t.title) + '</h1><p class="book-question">' + c(t.question) + "</p></header>" + firstReading(id, lang) + "<section>" + heading("problem", p("Start with the problem", "ابدأ بالمسألة")) + "<p>" + c(t.problem) + "</p>" + '<figure class="logic-figure"><figcaption>' + icon("layers") + c(p("The logic, before the code", "المنطق قبل الشيفرة")) + '</figcaption><ol class="plain-flow">' + t.logic.map((n, i)=>"<li><small>" + c([
      p("Input", "المدخل"),
      p("Processing", "المعالجة"),
      p("Observation", "المشاهدة")
    ][i]) + "</small><b>" + c(n) + "</b></li>").join("") + '</ol><div class="paper-lab"></div></figure></section>' + spine + "<section>" + heading("ideas", t.conceptTitle) + t.concepts.map(linkedConcept).join("") + '<p class="inline-terms">' + c(p("Explore the terms", "استكشف المصطلحات")) + " " + t.terms.map((n, i)=>jump("term-" + i, c(n.name))).join(" · ") + "</p></section>" + '<section class="book-experiment">' + heading("trace", p("Build one instruction at a time", "ابنِ تعليمة تلو الأخرى")) + "<p>" + c(p("Choose a starting number. Before each step, point to the place you expect to change. Step forward to reveal the instruction and compare your prediction with the model.", "اختر عدداً ابتدائياً. قبل كل خطوة أشِر إلى الموضع الذي تتوقّع تغيّره. تقدّم لتكشف التعليمة وتقارن توقّعك بالنموذج.")) + '</p><div class="simulation"><div class="sim-caption">' + icon("cpu") + c(p("Educational state model", "نموذج تعليمي للحالة")) + '</div><div class="simulation-body"></div>' + (t.course === "assembly" ? '<details class="spatial-study"><summary>' + c(p("Inspect the register in 3D", "افحص السجل بالأبعاد الثلاثة")) + "</summary><p>" + c(p("Drag to rotate or use the controls. Select a byte to inspect its position.", "اسحب للتدوير أو استعمل الأزرار. اختر بايتاً لفحص موضعه.")) + '</p><canvas aria-label="' + c(p("Spatial RAX byte model", "نموذج مجسّم لبايتات RAX")) + '"></canvas><button data-sim="rotate">' + c(p("Rotate", "تدوير")) + '</button> <button data-sim="zoom">' + c(p("Change zoom", "تغيير التقريب")) + "</button> <output></output></details>" : "") + "<details><summary>" + c(p("What the model represents", "ماذا يمثّل النموذج؟")) + "</summary><p>" + c(t.assumption) + "</p></details></div></section>" + assemblyStudy(id, lang) + "<section>" + heading("diagnose", p("Find the first mistake", "اعثر على أول خطأ")) + "<p>" + c(t.symptom) + "</p>" + codeBox(t.mistake.split("\n"), t.course, t.file, lang) + '<div class="cause-check"></div><details><summary>' + c(p("Explain the symptom and repair", "فسّر العَرَض وتعلّم إصلاحه")) + "</summary><p>" + c(t.repair) + "</p></details></section>" + "<section>" + heading("practice", p("Write it yourself", "اكتب بنفسك")) + "<h3>" + c(p("Guided assignment", "تمرين موجّه")) + "</h3><p>" + c(t.challenge) + "</p>" + start("guided") + t.hints.map((h, i)=>"<details><summary>" + c(p("Hint", "تلميح")) + " " + (i + 1) + "</summary><p>" + c(h) + "</p></details>").join("") + "<h3>" + c(p("Independent assignment", "تمرين مستقل")) + "</h3><p>" + c(t.independent) + "</p>" + start("independent") + "</section><section><h2>" + c(p("Use it in a research note", "وظِّف الفكرة في ملاحظة بحثية")) + "</h2><p>" + c(t.application) + '</p><details class="course-extension"><summary>' + c(p("After the prerequisites: follow a complete execution path", "بعد المتطلبات السابقة: تتبّع مسار تنفيذ كامل")) + '</summary><div data-extension></div></details><a href="' + escape(t.reference) + '">' + c(p("Technical reference", "المرجع التقني")) + "</a> · " + route(id + "/notes", c(p("Original lesson and checkpoint", "مادة الدرس الأصلية وسؤال التحقّق"))) + "</section>" + '<footer class="book-foot"><button data-action="reader-read" ' + (progress.marks.has(`inside.read-${id}`) ? "disabled" : "") + ">" + c(progress.marks.has(`inside.read-${id}`) ? p("Marked as read", "تمّ تحديده كمقروء") : p("Mark as read", "حدّد كمقروء")) + "</button>" + (adjacent("assembly", id, lang) ?? (next ? route(next.entry.id, c(p("Next", "التالي")) + " · " + c(next.entry.title)) : "")) + "</footer></article>" + sidebar + "</div>";
}
export function mountTextbook(el, lang) {
  const t = tutorialById.get(el.dataset.bookId);
  const memory = state.get(t.id) ?? {
    step: 0,
    input: t.inputs[0]
  };
  state.set(t.id, memory);
  mountPrimer(el.querySelector(".concept-primer"), t, lang);
  mountDiagnosis(el.querySelector(".cause-check"), t, lang);
  mountPaper(el.querySelector(".paper-lab"), t, lang);
  const dispose = mountVisualizer(el.querySelector(".simulation"), t, lang, memory);
  const map = el.querySelector(".map-toggle");
  const mobile = matchMedia("(max-width: 980px)");
  const resize = ()=>{
    if (map) map.open = !mobile.matches;
  };
  resize();
  mobile.addEventListener("change", resize);
  let closeExtension, request = 0;
  const advanced = el.querySelector(".course-extension");
  const loadExtension = async ()=>{
    const version = ++request;
    closeExtension?.();
    closeExtension = undefined;
    const host = advanced.querySelector("[data-extension]");
    host.replaceChildren();
    if (!advanced.open) return;
    try {
      const { mountExtension } = await import("./extension.js");
      if (version === request && el.isConnected && advanced.open) {
        closeExtension = mountExtension(host, t, lang);
      }
    } catch  {
      host.textContent = lang === "ar" ? "تعذّر تحميل النموذج. أغلقه وافتحه مجدداً." : "The model could not load. Close and reopen to retry.";
    }
  };
  advanced.addEventListener("toggle", loadExtension);
  const observer = new IntersectionObserver((entries)=>{
    for (const e of entries){
      if (e.isIntersecting) {
        for (const btn of el.querySelectorAll(".book-right [data-jump]"))btn.removeAttribute("aria-current");
        el.querySelector('.book-right [data-jump="' + e.target.id.slice(5) + '"]')?.setAttribute("aria-current", "location");
      }
    }
  }, {
    rootMargin: "0px 0px -55% 0px"
  });
  for (const [key] of sections)observer.observe(el.querySelector("#book-" + key));
  const click = async (e)=>{
    const b = e.target.closest("[data-book],[data-jump]");
    if (!b) return;
    if (b.dataset.jump) {
      const target = el.querySelector("#book-" + b.dataset.jump);
      target?.scrollIntoView({
        block: "start"
      });
      target?.focus({
        preventScroll: true
      });
      return;
    }
    if (b.dataset.book === "copy") {
      const code = Array.from(b.closest("figure").querySelectorAll(".code-row > span"), (x)=>x.textContent).join("\n");
      try {
        await navigator.clipboard.writeText(code);
        b.textContent = lang === "ar" ? "نُسخ" : "Copied";
      } catch  {
        b.textContent = lang === "ar" ? "حدّد النص لنسخه" : "Select text to copy";
      }
      return;
    }
    if (b.dataset.book === "edit") {
      const host = b.closest("[data-work]");
      try {
        const { mountWorkspace } = await import("./workspace.js");
        if (host.isConnected) mountWorkspace(host, t, lang, host.dataset.work);
      } catch  {
        b.textContent = lang === "ar" ? "تعذّر التحميل. أعد المحاولة" : "Could not load editor. Retry";
      }
    }
  };
  el.addEventListener("click", click);
  return ()=>{
    request++;
    closeExtension?.();
    advanced.removeEventListener("toggle", loadExtension);
    dispose();
    mobile.removeEventListener("change", resize);
    observer.disconnect();
    el.removeEventListener("click", click);
  };
}
