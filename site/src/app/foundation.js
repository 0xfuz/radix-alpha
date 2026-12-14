import { fieldProgram } from "./textbook/field-program.js";
import { topicHref, topicList, tutorials } from "../education/foundation/tutorials.js";
import { adjacent, mountTutorial, tutorialNav } from "./tutorial-nav.js";
import { cDiagnostics } from "../education/foundation/c-diagnostics.js";
import { cBook, cReadings } from "../education/foundation/c-course.js";
import { cModels, mountCModel } from "./textbook/c-model.js";
import { briefs as projects } from "../education/foundation/course-projects.js";
import { projectView } from "./textbook/chapter-project.js";
import { repairs } from "../education/foundation/repairs.js";
import { referenceRun } from "../education/foundation/reference-run.js";
import { chapters } from "./chapters.js";
import { bookById as readingById, parts, readings } from "../education/foundation/python-course.js";
import { systems } from "../education/foundation/systems.js";
import { courseTitles } from "../education/reader/titles.js";
import { canExplore, mountExperiment } from "./textbook/experiment.js";
import { pulse } from "../education/inside/pulse.js";
import { flowIds, investigations } from "../education/inside/flow.js";
import { units } from "../education/inside/catalog.js";
import { diagnoses } from "../education/foundation/diagnosis.js";
import { diagnosisView } from "./textbook/diagnosis.js";
import { chapterRoute, pair } from "../education/foundation/chapter.js";
import { translate } from "../i18n/locale.js";
import { escape, icon } from "../design/ui.js";
import { mountStudio } from "./ide/studio.js";
import { annotations } from "../education/foundation/annotations.js";
import { hints } from "../education/foundation/hints.js";
import { codeBox } from "./textbook/codebox.js";
import { mountDiagram } from "./textbook/foundation-diagram.js";
const lastKey = "radix-alpha.foundation.last", mark = (id)=>"radix-alpha.foundation.read." + id;
const memory = new Map();
let unavailable = false;
function read(key) {
  try {
    return localStorage.getItem(key) ?? memory.get(key);
  } catch  {
    unavailable = true;
    return memory.get(key);
  }
}
function write(key, v) {
  memory.set(key, v);
  try {
    localStorage.setItem(key, v);
  } catch  {
    unavailable = true;
  }
}
const systemResume = "radix-alpha.academy.system";
function readResume() {
  const key = read(systemResume);
  const recentC = cBook.get(key ?? "");
  if (recentC) return {
    title: recentC.title,
    route: chapterRoute(recentC.id)
  };
  for (const language of [
    "c",
    "assembly"
  ]){
    for (const ch of systems[language]){
      for (const topic of ch.topics){
        const dest = topic.lessons.find((e)=>e.route === key && key?.startsWith("learn-"));
        if (dest) {
          return {
            title: dest.title,
            route: "#inside/" + key
          };
        }
      }
    }
  }
}
const marked = (id)=>read(mark(id)) === "1";
const last = ()=>readingById.get(read(lastKey) ?? "");
const complete = ()=>parts[0].items.filter((r)=>read(mark(r.id)) === "1").length;
const a = (href, text, cls = "")=>'<a href="' + escape(href) + '" class="' + cls + '">' + text + "</a>";
const choice = (href, title, desc, glyph)=>a(href, icon(glyph) + "<span><strong>" + title + "</strong><small>" + desc + "</small></span>" + icon("arrow"), "course-choice");
export function portalTitle(path, lang) {
  const [section, course, id] = path.split("/");
  if (section === "academy" && id === "roadmap" && (course === "python" || course === "c" || course === "assembly")) return translate(lang, [
    "Learning roadmap",
    "خارطة التعلّم"
  ]);
  if (section === "academy" && (course === "c" || course === "assembly")) {
    if (course === "c" && id === "earlier") {
      return translate(lang, [
        "Earlier C lessons",
        "دروس C السابقة"
      ]);
    }
    return translate(lang, (course === "c" ? cBook.get(id)?.title : undefined) ?? courseTitles[course]);
  }
  if (section === "academy" && course === "python") {
    return translate(lang, readingById.get(id)?.title ?? courseTitles.python);
  }
  const titles = {
    home: pair("Home", "الرئيسية"),
    academy: pair("Academy", "الأكاديمية"),
    ide: pair("Programming IDE", "محرّر البرمجة"),
    progress: pair("My Progress", "تقدّمي"),
    settings: pair("Settings", "الإعدادات"),
    search: pair("Search RADIX", "ابحث في RADIX")
  };
  return translate(lang, titles[section] ?? pair("Page unavailable", "الصفحة غير متاحة"));
}
function lessonNav(r, lang) {
  return tutorialNav(cBook.has(r.id) ? "c" : "python", lang, marked, r.id, projects[r.id]?.title);
}
export function portalView(path, lang, progress) {
  const [section, course, id, index] = path.split("/"), r = (course === "c" ? cBook : readingById).get(id), back = last(), count = complete();
  const l = (en, ar)=>translate(lang, [
      en,
      ar
    ]), c = (v)=>escape(translate(lang, v));
  const prose = (v)=>translate(lang, v).split("`").map((chunk, i)=>i % 2 ? '<code class="inline-term" dir="ltr">' + escape(chunk) + "</code>" : escape(chunk)).join("");
  const title = (k, h, desc)=>'<header class="foundation-heading"><div class="eyebrow">' + k + "</div><h1>" + h + "</h1><p>" + desc + "</p></header>";
  const recent = readResume();
  const resume = recent && course !== "python" ? a(recent.route, l("Resume learning", "تابع التعلّم") + " · " + c(recent.title), "f-button") : back ? a(chapterRoute(back.id), l("Resume learning", "تابع التعلّم") + " · " + c(back.title), "f-button") : "";
  const archive = a("#inside", l("Inside the Binary · research learning path", "داخل الملف الثنائي · مسار التعلّم البحثي"));
  const missing = "<h1>" + l("Page unavailable", "الصفحة غير متاحة") + "</h1>" + a("#academy", l("Return to Academy", "عُد إلى الأكاديمية"));
  let html = "";
  if (section === "home") {
    html = title("RADIX", l("Security Research Academy", "أكاديمية البحث الأمني"), l("Write your first program, follow what changes in memory and investigate a small Linux program. All lessons and downloads are free. No account required.", "اكتب برنامجك الأول وتتبع ما يتغيّر في الذاكرة ثم افحص برنامج لينكس صغيراً. كل الدروس والتنزيلات مجانية ولا تحتاج إلى حساب.")) + '<p class="path-links"><bdi>v0.1.0-alpha</bdi> ' + l("Public test · Browser storage only. Accounts and server grading are disabled.", "نسخة اختبار عامة · الحفظ في المتصفّح فقط. الحسابات والتصحيح عبر الخادم معطّلان.") + ' <a href="https://github.com/0xfuz/radix-alpha/issues/new/choose" rel="noreferrer">' + l("Public feedback", "ملاحظات علنية") + '</a> · <a href="https://github.com/0xfuz/radix-alpha/security/advisories/new" rel="noreferrer">' + l("Private security report", "بلاغ أمني خاص") + '</a></p>' + (resume || a("#academy", l("Explore Academy", "استكشف الأكاديمية") + icon("arrow"), "f-button")) + '<div class="home-path">' + choice("#academy/python", l("Start with Python", "ابدأ ببايثون"), l("Your first programming chapter. No experience required.", "فصلك البرمجي الأول. لا تحتاج إلى خبرة."), "book") + choice("#core", l("Explore computer architecture", "استكشف معمارية الحاسوب"), l("See how a processor stores values and how a program uses memory.", "شاهد كيف يحتفظ المعالج بالقيم وكيف يستخدم البرنامج الذاكرة."), "cpu") + "</div>";
  } else if (section === "academy" && !course) {
    html = title("RADIX ACADEMY", l("Learn programming", "تعلّم البرمجة"), l("New to programming? Start with Python. Choose C to study memory or Assembly to follow instructions inside the processor.", "هل تتعلّم البرمجة لأول مرّة؟ ابدأ ببايثون. اختر C لدراسة الذاكرة أو لغة التجميع لتتبّع التعليمات داخل المعالج.")) + resume + '<div class="course-list">' + choice("#academy/python", l("Python for Security Research", "بايثون للبحث الأمني"), l("Begin here · Follow a value from your first line of code to a small file comparison tool.", "ابدأ هنا · تتبّع قيمة من أوّل سطر تكتبه إلى أداة صغيرة لمقارنة البيانات."), "code") + choice("#academy/c", l("C for Binary Security", "لغة C للأمن الثنائي"), l("Follow a value from source code into memory.", "تتبّع قيمة من الشيفرة المصدرية إلى الذاكرة."), "chip") + choice("#academy/assembly", l("x86-64 Assembly", "لغة التجميع x86-64"), l("Trace registers, flags and function calls one instruction at a time.", "تتبّع السجلات والأعلام واستدعاءات الدوال تعليمةً تلو الأخرى."), "cpu") + '</div><nav class="path-links">' + archive + a("#inside/library", l("Research library", "مكتبة البحث")) + "</nav>";
  } else if (section === "academy" && course === "c" && id === "earlier" && !index) {
    html = title("C", l("Earlier C lessons", "دروس C السابقة"), l("Return to earlier worked cases, simulations and assessments.", "عُد إلى الحالات المشروحة والمحاكاة والتقييمات السابقة.")) + a("#academy/c", l("C chapters", "فصول C"), "f-button") + chapters("c", lang, (key)=>read("radix-alpha.progress.inside.read-" + key) === "1" || !!progress?.marks.has(`inside.read-${key}`), read("radix-alpha.last.c"), true);
  } else if (section === "academy" && (course === "python" || course === "assembly" || course === "c") && (!id || id === "roadmap") && !index) {
    const py = course === "python", list = topicList(course);
    const active = list.find((x)=>x.id === (py ? back?.id : read(course === "c" ? "radix-alpha.cbook.last" : "radix-alpha.last.assembly")))?.id;
    const first = topicHref(course, list[0].id), start = active ? topicHref(course, active) : first;
    const done = (key)=>py || course === "c" ? marked(key) : read("radix-alpha.progress.inside.read-" + key) === "1" || !!progress?.marks.has(`inside.read-${key}`);
    if (id === "roadmap") {
      html = title(c(courseTitles[course]), l("Learning roadmap", "خارطة التعلّم"), l("Six levels group the readings and projects by skill. Check marks show the lessons you’ve marked as read.", "تجمع ستة مستويات الدروس والمشروعات بحسب المهارات. تُظهر علامة الصح الدروس التي حدّدتها كمقروءة.")) + a("#academy/" + course, l("Back to tutorial", "العودة إلى الدروس"), "f-button") + chapters(course, lang, done, active);
    } else {
      html = '<div class="foundation-grid">' + tutorialNav(course, lang, done) + '<article class="f-prose tutorial-intro">' + title(l("ACADEMY / FREE", "الأكاديمية / مجاني"), c(courseTitles[course]), py ? l("Begin with an everyday counting problem. Learn to write and debug small programs, then build a tool that compares two sets of readings.", "ابدأ بمسألة عدّ من الحياة اليومية. تعلّم كتابة برامج صغيرة وتصحيحها ثم ابنِ أداة تقارن بين مجموعتين من القراءات.") : course === "c" ? l("Learn how a source file becomes a running program, then follow the data it stores and reads.", "تعلّم كيف يصبح الملف المصدري برنامجاً يعمل، ثم تتبّع البيانات التي يخزّنها ويقرؤها.") : l("Build a number from bits and follow it through the processor, one instruction at a time.", "كوّن عدداً من البتّات ثم تتبّعه داخل المعالج تعليمةً تلو الأخرى.")) + a(start, (active ? l("Resume learning", "تابع التعلّم") : l("Start first lesson", "ابدأ الدرس الأول")) + icon("arrow"), "f-button") + (active ? " " + a(first, l("Start from the beginning", "ابدأ من البداية")) : "") + '<div class="topic-index"><h2>' + l("Tutorial topics", "موضوعات الدروس") + "</h2>" + tutorials[course].map((g)=>"<section><h3>" + c(g.category) + "</h3><div>" + g.topics.map((t)=>a(topicHref(course, t.id), c(t.title) + (done(t.id) ? " ✓" : ""))).join("") + "</div></section>").join("") + "</div>" + '<nav class="path-links">' + a("#academy/" + course + "/roadmap", l("Six-level learning roadmap", "خارطة التعلّم بمستوياتها الستة")) + (course === "c" ? a("#academy/c/earlier", l("Earlier C chapter map", "فهرس فصول C السابق")) : "") + a("#inside/course-" + course, l("Projects, reference and earlier lessons", "المشروعات والمرجع والدروس السابقة")) + a("#academy", l("All languages", "كل اللغات")) + "</nav></article></div>";
    }
  } else if (section === "academy" && (course === "python" || course === "c") && r && !index) {
    const isC = course === "c", items = topicList(course), pos = items.findIndex((x)=>x.id === r.id), topic = items[pos], diag = cModels.includes(r.id) || canExplore(r.id) || [
      "programming",
      "assignment",
      "indentation",
      "operators"
    ].includes(r.id);
    const jump = (key, label)=>'<button type="button" data-section="' + key + '">' + label + "</button>";
    const headings = r.sections.map((s, i)=>[
        "part-" + i,
        c(s.title)
      ]);
    if (r.examples.length) {
      headings.push([
        "examples",
        l("Worked examples", "أمثلة مشروحة")
      ]);
    }
    if (diag) headings.push([
      "model",
      l("Trace the logic", "تتبّع المنطق")
    ]);
    const extra = fieldProgram(r.id, lang);
    if (extra) headings.push([
      "field-program",
      l("Practical program", "برنامج تطبيقي")
    ]);
    const diagnosis = diagnoses.get(r.id) ?? repairs.get(r.id) ?? cDiagnostics.get(r.id);
    if (diagnosis) headings.push([
      "diagnosis",
      c(diagnosis.title)
    ]);
    headings.push([
      "practice",
      l("Practice", "تدريب")
    ], [
      "review",
      l("Review", "مراجعة")
    ]);
    if (projects[r.id]) {
      headings.push([
        "project",
        l("Chapter project", "مشروع الفصل")
      ]);
    }
    html = '<div class="foundation-grid">' + lessonNav(r, lang) + '<article class="f-prose">' + title((isC ? "C · " : "Python · ") + c(topic.category) + " / " + c(topic.title) + " · " + String(pos + 1).padStart(2, "0"), c(r.title), c(r.lead)) + '<p class="prereq">' + (pos ? l("Previous topic · ", "الموضوع السابق · ") + a(chapterRoute(items[pos - 1].id), c(items[pos - 1].title)) : l("Prerequisites · none. Begin here.", "المتطلّبات السابقة · لا شيء. ابدأ من هنا.")) + "</p>" + '<details class="f-context"><summary>' + l("On this page", "في هذه الصفحة") + "</summary><div>" + headings.map(([key, v])=>jump(key, v)).join("") + "<dl><dt>" + c(r.term) + "</dt><dd>" + prose(r.definition) + "</dd></dl></div></details>" + r.sections.map((s, i)=>'<section id="part-' + i + '"><h2>' + c(s.title) + "</h2>" + s.paragraphs.map((p)=>"<p>" + prose(p) + "</p>").join("") + "</section>").join("") + (r.examples.length ? '<section id="examples"><h2>' + l("Worked examples", "أمثلة مشروحة") + "</h2>" + r.examples.map((e, i)=>"<h3>" + c(e.title) + "</h3>" + codeBox(e.source.split("\n"), isC ? "c" : "python", e.file, lang, -1, "#ide/" + r.id + "/" + i) + (e.input ? '<div class="modeled-output"><small>' + l("Standard input · escaped text", "الإدخال القياسي · مع رموز الإفلات") + '</small><pre dir="ltr">' + escape(JSON.stringify(e.input)) + "</pre></div>" : "") + "<p>" + c(e.explanation) + '</p><ol class="line-notes" aria-label="' + l("Line by line", "شرح الأسطر") + '">' + (e.notes ?? annotations[e.file]).map((note, n)=>"<li><b>" + l("Line", "السطر") + " " + (n + 1) + "</b><span>" + c(note) + "</span></li>").join("") + '</ol><div class="modeled-output"><small>' + (isC ? l("Expected output · verified with GCC and Clang · Linux x86-64", "الناتج المتوقّع · تحقّقنا منه باستخدام GCC وClang على Linux x86-64") : l("Expected output · checked with CPython ", "المخرجات المتوقعة · فُحصت باستخدام CPython ") + referenceRun.version) + '</small><pre dir="ltr">' + escape(e.output) + "</pre></div>").join("") + "</section>" : "") + (diag ? '<section id="model"><h2>' + l("Trace the logic", "تتبّع المنطق") + '</h2><div class="foundation-model"></div></section>' : "") + extra + (diagnosis ? diagnosisView(r.id, diagnosis, lang) : "") + '<section id="practice"><h2>' + l("Practice", "تدريب") + "</h2><h3>" + l("Recognize a mistake", "تعرّف على خطأ") + "</h3><p>" + c(r.mistake) + "</p><h3>" + l("Work through it", "طبّق بإرشاد") + "</h3><p>" + c(r.guided) + "</p>" + (r.examples.length ? a("#ide/" + r.id + "/" + (isC ? [
      "c-start",
      "c-syntax",
      "c-casting",
      "c-switch",
      "c-arithmetic",
      "c-repeat",
      "c-array",
      "c-link",
      "c-review"
    ].includes(r.id) ? 1 : 0 : [
      "first-line",
      "operators",
      "booleans",
      "numbers",
      "recursion",
      "encapsulation"
    ].includes(r.id) ? 0 : 1), l("Practice in IDE", "تدرّب في المحرّر"), "f-button") : "") + "<h3>" + l("On your own", "جرّب بمفردك") + "</h3><p>" + c(r.independent) + "</p>" + (r.examples.length ? a("#ide/exercise/" + r.id, l("Open independent exercise", "افتح التمرين المستقل"), "independent-link") : "") + '<div class="practice-hints">' + (r.help ?? hints[r.id]).map((hint, i)=>"<details><summary>" + l("Hint", "تلميح") + " " + (i + 1) + "</summary><p>" + c(hint) + "</p></details>").join("") + "</div></section>" + '<section id="review"><h2>' + l("What to take away", "ما الذي تعلّمته؟") + "</h2><p>" + c(r.summary) + "</p>" + a(r.reference, isC ? l("Technical reference", "مرجع تقني") : l("Python documentation", "توثيق بايثون")) + " · " + a("#inside/" + r.original, l("Related course material", "مادة مرتبطة من الدورة")) + (r.id === "c-frames" ? " · " + a("#stack", l("Explore the stack in Core", "استكشف المكدّس في Core")) : r.id === "c-heap" ? " · " + a("#heap", l("Explore allocation in Core", "استكشف الحجز في Core")) : r.id === "c-width" ? " · " + a("#register", l("Inspect register bytes", "افحص بايتات المسجّل")) : r.id === "c-link" ? " · " + a("#academy/assembly", l("Next track · x86-64 Assembly", "المسار التالي · لغة التجميع x86-64")) : r.id === "c-review" ? " · " + a("#academy/python/records", l("Compare with Python", "قارن مع بايثون")) + " · " + a("#academy/assembly", l("Explore x86-64 Assembly", "استكشف لغة التجميع x86-64")) : "") + "</section>" + projectView(r.id, lang) + '<div class="f-end"><button data-mark="' + r.id + '" aria-pressed="' + (read(mark(r.id)) === "1") + '">' + (read(mark(r.id)) === "1" ? l("Marked as read ✓", "مقروء ✓") : l("Mark as read", "أشّر كمقروء")) + "</button>" + adjacent(course, r.id, lang) + "</div></article>" + "</div>";
  } else if (section === "ide") {
    html = '<div class="studio"></div>';
  } else if (section === "progress") {
    html = title("RADIX", l("My Progress", "تقدّمي"), l("Reading marks are saved on this device. They record your reading, separately from assessed projects.", "تُحفظ علامات القراءة على هذا الجهاز. تسجّل ما قرأته بصورة مستقلة عن المشروعات المقيّمة.")) + (resume || a("#academy", l("Choose a course", "اختر دورة"), "f-button")) + "<h2>Python</h2><p>" + l("Foundation", "الأساسيات") + ' · <bdi dir="ltr">' + count + " / " + parts[0].items.length + "</bdi> · " + l("All chapters", "كل الفصول") + ' · <bdi dir="ltr">' + readings.filter((r)=>marked(r.id)).length + " / " + readings.length + "</bdi></p>" + chapters("python", lang, marked);
    html += "<h2>C</h2><p>" + c(courseTitles.c) + ' · <bdi dir="ltr">' + cReadings.filter((r)=>marked(r.id)).length + " / " + cReadings.length + "</bdi></p>" + chapters("c", lang, marked);
    for (const language of [
      "c",
      "assembly"
    ]){
      const ids = new Set(systems[language].flatMap((b)=>b.topics.flatMap((t)=>t.lessons.flatMap((x)=>x.route?.startsWith("learn-") ? [
              x.route
            ] : []))));
      const done = Array.from(ids).filter((key)=>read("radix-alpha.progress.inside.read-" + key) === "1" || progress?.marks.has(`inside.read-${key}`)).length;
      html += "<p>" + a("#academy/" + language, c(courseTitles[language])) + " · " + (language === "c" ? l("Earlier readings marked", "الدروس السابقة المقروءة") : l("Readings marked", "دروس مقروءة")) + ' <bdi dir="ltr">' + done + " / " + ids.size + "</bdi></p>";
      if (language === "assembly") {
        html += a("#academy/assembly/roadmap", l("Assembly learning roadmap", "خارطة تعلّم التجميع"));
      }
    }
    if (progress) {
      const evidence = [
        ...Object.entries(pulse).map(([id, { title }])=>({
            id,
            title
          })),
        ...flowIds.map((id)=>({
            id,
            title: investigations[id].title
          })),
        ...units.map(({ id, title })=>({
            id,
            title
          }))
      ];
      html += "<h2>" + l("Research evidence", "الأدلّة البحثية") + "</h2><p>" + l("A check mark records a correct prediction or browser-checked answer on this device. Review your own notes and tool observations separately.", "تعني العلامة أن الجهاز سجّل توقّعاً صحيحاً أو إجابة تحقّق منها المتصفّح. راجع ملاحظاتك ونتائج أدواتك بصورة مستقلة.") + '</p><ul class="course-toc">' + evidence.map(({ id, title })=>"<li>" + a("#inside/" + id, c(title)) + (progress.marks.has(`inside.${id}`) ? " ✓ " + l("Verified", "تم التحقّق") : "") + "</li>").join("") + "</ul>";
    }
  } else if (section === "settings") {
    html = title("RADIX", l("Settings", "الإعدادات"), l("Choose the language used throughout the workstation.", "اختر اللغة المستخدمة في أنحاء المنصّة.")) + "<p>" + l("Current language · English", "اللغة الحالية · العربية") + '</p><button data-action="lang">' + l("العربية", "English") + "</button>";
  } else if (section === "search") {
    html = title("RADIX", l("Search RADIX", "ابحث في RADIX"), l("Find a lesson, project, tool guide or investigation in either language.", "ابحث عن درس أو مشروع أو دليل أداة أو تحقيق بأيّ من اللغتين.")) + '<div class="global-search"><label>' + l("Search titles", "ابحث في العناوين") + ' <input type="search"></label><p role="status"></p><ul></ul></div>';
  } else html = missing;
  return '<div class="foundation ' + (section === "home" ? "foundation-home" : "") + '">' + html + (unavailable ? '<p role="status">' + l("Device storage is unavailable. Reading marks last for this session.", "التخزين المحلي غير متاح. تبقى علامات القراءة لهذه الجلسة فقط.") + "</p>" : "") + "</div>";
}
export function mountPortal(host, path, lang) {
  const [section, course, id] = path.split("/"), r = (course === "c" ? cBook : readingById).get(id), box = host.querySelector(".foundation");
  let clean;
  mountTutorial(box);
  if (section === "academy" && (course === "python" || course === "c") && r && box.querySelector(".f-map")) {
    if (course === "c") {
      write("radix-alpha.cbook.last", r.id);
      write(systemResume, r.id);
    } else {
      write(lastKey, r.id);
      write(systemResume, "");
    }
    const diagram = box.querySelector(".foundation-model");
    if (diagram && course === "c") clean = mountCModel(diagram, r, lang);
    else if (diagram && canExplore(r.id)) {
      clean = mountExperiment(diagram, r, lang);
    } else if (diagram && (r.id === "programming" || r.id === "indentation" || r.id === "assignment" || r.id === "operators")) clean = mountDiagram(diagram, r.id, lang);
  }
  if (section === "ide") {
    clean = mountStudio(box.querySelector(".studio"), path, lang);
  }
  if (section === "search") {
    const search = box.querySelector(".global-search");
    void import("./foundation-search.js").then((m)=>{
      if (search.isConnected) m.mountSearch(search, lang);
    }).catch(()=>{
      search.querySelector("[role=status]").textContent = lang === "ar" ? "تعذّر تحميل الفهرس." : "The index could not load.";
    });
  }
  box.onclick = async (e)=>{
    const target = e.target, button = target.closest("button");
    if (!button) return;
    if (button.dataset.section) {
      const dest = box.querySelector("#" + button.dataset.section);
      if (dest) {
        dest.tabIndex = -1;
        dest.focus();
        dest.scrollIntoView({
          block: "start"
        });
      }
    }
    if (button.dataset.mark && r) {
      const marked = read(mark(r.id)) !== "1";
      write(mark(r.id), marked ? "1" : "0");
      button.setAttribute("aria-pressed", String(marked));
      button.textContent = translate(lang, marked ? pair("Marked as read ✓", "مقروء ✓") : pair("Mark as read", "أشّر كمقروء"));
      const map = box.querySelector(".f-map");
      if (map) {
        const open = map.hasAttribute("open");
        map.outerHTML = lessonNav(r, lang);
        mountTutorial(box);
        box.querySelector(".f-map").open = open;
      }
    }
    if (button.dataset.book === "copy") {
      const lines = Array.from(button.closest("figure").querySelectorAll(".code-row>span"), (x)=>x.textContent);
      try {
        await navigator.clipboard.writeText(lines.join("\n"));
        button.textContent = lang === "ar" ? "تم النسخ" : "Copied";
      } catch  {
        button.textContent = lang === "ar" ? "حدّد النص وانسخه" : "Select and copy the code";
      }
    }
  };
  return ()=>clean?.();
}
