import { firstReading } from "./textbook/first-reading.js";
import { assemblyStudy, mountAssembly } from "./textbook/asm-model.js";
import { adjacent, tutorialNav, mountTutorial } from "./tutorial-nav.js";
import { topicList } from "../education/foundation/tutorials.js";
import { codeBox } from "./textbook/codebox.js";
import { learningMap } from "../education/textbook/path.js";
import { mountTextbook, textbookView } from "./textbook/reader.js";
import { tutorialById } from "../education/textbook/content.js";
import { LookupReader, modelTitle } from "./reader-model.js";
import { studies, studyById } from "../education/reader/studies.js";
import { practiceId, readingPath, resourceTitle, studyTitles } from "../education/reader/resources.js";
import { directory, prerequisiteLink, resourceNav, results } from "./reader-resources.js";
import { fieldProjects } from "../education/reader/field-projects.js";
import { escape, icon } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
import { courseByRoute, destination, normalizeAnswer, pages, readerMarks, relatedTitle } from "../education/reader/catalog.js";
import { assignments } from "../education/reader/studio.js";
import { walkthroughs } from "../education/reader/walkthroughs.js";
function previousAssembly(id, lang) {
  const topics = topicList("assembly");
  const n = topics.findIndex((topic)=>topic.id === id);
  if (n < 0) return undefined;
  const prev = topics[n - 1];
  return prev ? tr(lang)("Previous topic", "الموضوع السابق") + " · " + lessonLink(prev.id, local(lang)(prev.title)) : tr(lang)("Start here. No programming experience required.", "ابدأ هنا. لا تحتاج إلى خبرة سابقة في البرمجة.");
}
const extension = {
  python: ".py",
  c: ".c",
  assembly: ".s"
};
const tr = (lang)=>(en, ar)=>escape(translate(lang, [
      en,
      ar
    ]));
const local = (lang)=>(value)=>escape(translate(lang, value));
const pre = (s)=>'<pre dir="ltr"><code>' + escape(s) + "</code></pre>";
const link = (url, text, cls = "")=>'<a class="' + cls + '" href="' + escape(url) + '">' + text + "</a>";
const lessonLink = (id, label, cls = "")=>link("#inside/" + id, label, cls);
const section = (title, body)=>'<section class="reader-section"><h2>' + title + "</h2>" + body + "</section>";
const disclosure = (title, body)=>"<details><summary>" + title + "</summary>" + body + "</details>";
export class CourseReader {
  progress;
  lookup;
  drafts;
  queries;
  predictions;
  feedback;
  step;
  bytes;
  line;
  frame;
  constructor(progress){
    this.progress = progress;
    this.lookup = new LookupReader();
    this.drafts = new Map();
    this.queries = new Map();
    this.predictions = new Map();
    this.feedback = new Map();
    this.step = new Map();
    this.bytes = new Map();
    this.line = new Map();
    this.frame = new Map();
    progress.restore(readerMarks);
  }
  releaseBook;
  unmount() {
    this.releaseBook?.();
    this.releaseBook = undefined;
  }
  screen(id, lang, notes) {
    const body = (!notes ? textbookView(id, lang, this.progress) : undefined) ?? this.view(id, lang);
    if (!body || !topicList("assembly").some((t)=>t.id === id)) return body;
    return '<div class="foundation"><div class="foundation-grid asm-guide">' + tutorialNav("assembly", lang, (k)=>this.read(k), id) + '<div class="asm-reading">' + body + '</div></div></div>';
  }
  mount(root, lang) {
    mountTutorial(root);
    const asm = root.querySelector(".asm-host");
    if (asm) mountAssembly(asm, lang);
    const el = root.querySelector(".textbook");
    if (el) this.releaseBook = mountTextbook(el, lang);
  }
  title(id, lang) {
    const pilot = tutorialById.get(id);
    if (pilot) return translate(lang, pilot.title);
    if (id === "course-byte-model") return translate(lang, modelTitle);
    const title = courseByRoute.get(id)?.title ?? pages.get(id)?.entry.title ?? resourceTitle(id);
    return title ? translate(lang, title) : undefined;
  }
  languageFor(id) {
    return pages.get(id)?.chapter.course ?? studyById.get(id)?.course;
  }
  read(id) {
    return this.progress.marks.has(`inside.read-${id}`);
  }
  checked(id) {
    return this.progress.marks.has(`inside.check-${id}`);
  }
  overview(course, lang) {
    const t = tr(lang), c = local(lang), path = readingPath(course.id);
    const read = path.filter((p)=>this.read(p.entry.id)).length;
    const next = path.find((p)=>!this.read(p.entry.id));
    const heading = '<header class="reader-head">' + lessonLink("", t("Academy", "الأكاديمية")) + "<h1>" + c(course.title) + "</h1><p>" + t("Begin with the reading sequence below. The full syllabus links each topic to its lesson, worked case or applied practice.", "ابدأ بتسلسل القراءة أدناه. يصل المنهج الكامل كل موضوع بدرسه أو حالته المشروحة أو تطبيقه العملي.") + "</p>" + '<div class="reader-meta">' + t("Pages read", "صفحات مقروءة") + " <bdi>" + read + " / " + path.length + "</bdi></div>" + (next ? lessonLink(next.entry.id, t(read ? "Continue reading" : "Start reading", read ? "تابع القراءة" : "ابدأ القراءة"), "btn primary") : "") + "</header>";
    const list = learningMap(course.id).map((stage, i)=>"<details " + (i === 0 ? "open" : "") + "><summary>" + c(stage.title) + "</summary>" + stage.chapters.map((ch)=>"<section><h3>" + c(ch.chapter) + "</h3><ol>" + ch.items.map(({ entry, kind })=>"<li>" + lessonLink(entry.id, c(tutorialById.get(entry.id)?.title ?? entry.title)) + "<small>" + (kind === "lesson" ? entry.minutes + " " + t("min", "دقيقة") : kind === "case" ? t("Worked case", "حالة مشروحة") : t("Chapter project", "مشروع الفصل")) + (this.read(entry.id) ? " · " + t("Read", "مقروء") : "") + "</small></li>").join("") + "</ol></section>").join("") + "</details>").join("");
    const referencePage = Array.from(tutorialById.values()).find((t)=>t.course === course.id);
    const syllabusEntry = (e)=>{
      const dest = destination(e.route);
      if (!dest || !e.route) return c(e.title) + " <small>" + t("In preparation", "قيد الإعداد") + "</small>";
      if (pages.has(e.route) || studyById.has(e.route)) return link(dest, c(e.title));
      const title = relatedTitle(e.route, lang);
      return c(e.title) + "<small>" + link(dest, title ? t("Related practice", "تطبيق مرتبط") + " · " + escape(title) : t("Core field manual", "دليل Core المعماري")) + "</small>";
    };
    const outline = course.chapters.map((ch)=>disclosure(c(ch.title), ch.topics.map((topic)=>"<h3>" + c(topic.title) + "</h3><ul>" + topic.lessons.map((e)=>"<li>" + syllabusEntry(e) + "</li>").join("") + "</ul>").join(""))).join("");
    return '<article class="reader">' + heading + resourceNav(lang, course.id) + '<p class="pilot-entry">' + lessonLink(referencePage.id, t("Interactive foundation lesson", "درس تأسيسي تفاعلي") + " · " + c(referencePage.title), "btn") + "</p>" + section(t("Reading sequence", "تسلسل القراءة"), '<div class="reader-index">' + list + "</div>") + section(t("Complete course syllabus", "منهج الدورة الكامل"), outline) + "</article>";
  }
  input(id, name, value, lang = "en") {
    if (name === "resource-search") {
      this.queries.set(id, value);
      const area = document.getElementById("resource-results");
      if (area) area.innerHTML = results(id, value, lang);
      return;
    }
    const lessonKey = id.startsWith("course-practice-") ? id.slice("course-practice-".length) : id;
    if (!pages.has(lessonKey) && !studyById.has(id)) return;
    if (name === "reader-draft" || name === "reader-independent") this.drafts.set(name + id, value);
    if (name === "reader-answer") {
      this.predictions.set(lessonKey, value);
      this.feedback.delete(lessonKey);
    }
  }
  check(id, answer) {
    if (id.startsWith("course-practice-")) id = id.slice("course-practice-".length);
    const entry = pages.get(id)?.entry ?? studyById.get(id);
    if (!entry) return;
    this.predictions.set(id, answer);
    const correct = normalizeAnswer(answer) === entry.answer;
    this.feedback.set(id, correct);
    if (correct) this.progress.mark(`inside.check-${id}`);
  }
  action(id, action) {
    if (id === "course-byte-model") return this.lookup.action(action);
    const study = studyById.get(id);
    const key = id.startsWith("course-practice-") ? id.slice("course-practice-".length) : id;
    const entry = pages.get(key)?.entry ?? study;
    if (!entry) return false;
    if (study && (action === "study-next" || action === "study-back")) {
      const index = (this.step.get(id) ?? 0) + (action === "study-next" ? 1 : -1);
      this.step.set(id, Math.min(study.steps.length - 1, Math.max(0, index)));
      return true;
    }
    if (action === "reader-read") this.progress.mark(`inside.read-${id}`);
    else if (action === "reader-frame" && "frames" in entry) {
      this.frame.set(id, ((this.frame.get(id) ?? 0) + 1) % entry.frames.length);
      this.line.delete(id);
    } else if ((action === "reader-line" || action === "reader-line-back") && "frames" in entry) {
      const notes = entry.frames[this.frame.get(id) ?? 0].annotations;
      if (!notes?.length) return false;
      this.line.set(id, ((this.line.get(id) ?? 0) + (action === "reader-line" ? 1 : notes.length - 1)) % notes.length);
    } else if ((action === "reader-state" || action === "reader-state-back") && walkthroughs[id]) {
      this.step.set(id, ((this.step.get(id) ?? 0) + (action === "reader-state" ? 1 : walkthroughs[id].rows.length - 1)) % walkthroughs[id].rows.length);
    } else if (/^reader-bit-[0-7]$/.test(action) && entry.id.startsWith("learn-asm-") && entry.id !== "learn-asm-bits") {
      const bit = Number(action.slice(-1));
      this.bytes.set(id, (this.bytes.get(id) ?? 5) ^ 1 << bit);
    } else if (action === "reader-save" || action === "reader-save-independent") {
      const independent = action === "reader-save-independent";
      const source = this.drafts.get((independent ? "reader-independent" : "reader-draft") + id) ?? (!independent && "starter" in entry ? entry.starter : "");
      const url = URL.createObjectURL(new Blob([
        source
      ], {
        type: "text/plain;charset=utf-8"
      }));
      const a = document.createElement("a");
      a.href = url;
      a.download = "radix-" + id + (independent ? "-independent" : "") + ".txt";
      a.click();
      setTimeout(()=>URL.revokeObjectURL(url), 1000);
    } else return false;
    return true;
  }
  editor(id, starter, lang, independent = false) {
    const name = independent ? "reader-independent" : "reader-draft";
    const t = tr(lang);
    const page = pages.get(id);
    if (page && "frames" in page.entry) {
      const course = page.chapter.course;
      const draft = this.drafts.get(name + id) ?? starter;
      if (page.entry.mode === "model") return '<div id="' + name + '">' + (draft ? pre(draft) : "") + t("Trace the steps in the model or on paper.", "تتبّع الخطوات في النموذج أو على الورق.") + '</div>';
      const file = id + (independent ? "-independent" : "-guided") + extension[course];
      return '<div id="' + name + '">' + (draft ? codeBox(draft.split("\n"), course, file, lang) : '<button type="button" class="btn" data-blank="' + file + '" data-language="' + course + '">' + t("Start in the IDE", "ابدأ في المحرّر") + '</button>') + '</div>';
    }
    return '<label for="' + name + '">' + t("Your draft", "مسوّدتك") + '</label><textarea id="' + name + '" name="' + name + '" dir="ltr" spellcheck="false" rows="6">' + escape(this.drafts.get(name + id) ?? starter) + '</textarea><div class="reader-actions"><button data-action="' + (independent ? "reader-save-independent" : "reader-save") + '">' + icon("file") + t("Download draft", "تنزيل المسوّدة") + "</button><small>" + t("This editor saves plain text. Drafts stay in this tab until reload. Run your program in your own editor.", "يحفظ هذا المحرّر نصاً عادياً. تبقى المسوّدات في علامة التبويب حتى إعادة التحميل. شغّل برنامجك في محرّرك الخاص.") + "</small></div>";
  }
  trace(entry, lang) {
    const t = tr(lang), c = local(lang), i = this.frame.get(entry.id) ?? 0, frame = entry.frames[i];
    const currentLine = this.line.get(entry.id) ?? 0;
    const lines = frame.source.split("\n");
    const construction = frame.annotations ? '<div class="reader-construction"><h3>' + t("Build one line at a time", "البناء سطراً بعد سطر") + "</h3><small>" + t("Source line", "سطر المصدر") + " <bdi>" + (currentLine + 1) + " / " + lines.length + "</bdi></small>" + pre(lines.slice(0, currentLine + 1).join("\n")) + '<p aria-live="polite">' + c(frame.annotations[currentLine]) + '</p><button data-action="reader-line-back" ' + (currentLine === 0 ? "disabled" : "") + ">" + t("Previous line", "السطر السابق") + '</button> <button data-action="reader-line">' + (currentLine + 1 === lines.length ? t("Restart construction", "إعادة البناء") : t("Add the next line", "إضافة السطر التالي")) + "</button></div>" : "";
    const label = entry.mode === "c-disassembly" ? t("GCC -O2 object disassembly · x86-64 Linux", "قائمة تفكيك كائن GCC -O2 · لينكس x86-64") : entry.mode === "c-imports" ? t("Unresolved names in the object (nm -u)", "الأسماء غير المحلولة في الملف الكائني (nm -u)") : entry.mode === "c-folded" ? t("Constant returned in Clang's optimized listing (static evidence)", "الثابت المُعاد في قائمة Clang المحسّنة (دليل ساكن)") : entry.mode === "c-symbols" ? t("Defined object symbols", "الرموز المعرّفة في الملف الكائني") : entry.mode === "asm-section" ? t("Extracted .text bytes · x86-64 ELF", "بايتات .text المستخرجة · x86-64 ELF") : entry.mode === "register-model" ? t("Modeled RAX · hexadecimal", "سجل RAX في النموذج · ست عشري") : entry.mode === "model" ? t("Paper model result", "نتيجة النموذج الورقي") : entry.mode === "c-section" ? t("Extracted .data bytes · x86-64 ELF", "بايتات .data المستخرجة · x86-64 ELF") : t("Reference Python output", "مخرجات بايثون المرجعية");
    return '<figure class="reader-trace"><figcaption>' + t("Worked example", "مثال مشروح") + " <bdi>" + (i + 1) + " / " + entry.frames.length + "</bdi></figcaption>" + (frame.stdin === undefined ? "" : "<p>" + t("Supplied input", "المدخل المزوّد") + ' <code dir="ltr">' + escape(frame.stdin) + "</code></p>") + '<div class="trace-pair"><div><small>' + t("Instructions or data", "تعليمات أو بيانات") + "</small>" + (entry.mode === "model" ? pre(frame.source) : codeBox(lines, pages.get(entry.id).chapter.course, entry.id + "-" + (i + 1) + extension[pages.get(entry.id).chapter.course], lang)) + "</div>" + "<div><small>" + label + "</small>" + pre(frame.result) + "</div></div><p>" + c(frame.note) + "</p>" + construction + (frame.annotations ? disclosure(t("Trace each source line", "تتبّع كل سطر من المصدر"), "<ol>" + frame.annotations.map((line)=>"<li>" + c(line) + "</li>").join("") + "</ol>") : "") + '<button data-action="reader-frame">' + (i + 1 === entry.frames.length ? t("Return to first example", "العودة إلى المثال الأول") : t("Step to next example", "الانتقال إلى المثال التالي")) + "</button></figure>";
  }
  diagram(entry, lang) {
    const t = tr(lang), c = local(lang), walk = walkthroughs[entry.id];
    if (entry.id === "learn-asm-byte" || entry.id === "learn-asm-hex") {
      const byte = this.bytes.get(entry.id) ?? 5;
      return '<figure class="reader-trace"><figcaption>' + t("One byte, two interpretations", "بايت واحد بتفسيرين") + "</figcaption><p>" + t("Toggle a column to change its contribution. The top number is the weight.", "بدّل حالة عمود لتغيير مساهمته. العدد العلوي هو الوزن.") + '</p><div class="reader-bits" dir="ltr">' + Array.from({
        length: 8
      }, (_, i)=>{
        const bit = 7 - i, on = Boolean(byte & 1 << bit);
        return '<button aria-pressed="' + on + '" aria-label="' + t("Bit weight", "وزن البت") + " " + (1 << bit) + '" data-action="reader-bit-' + bit + '"><small>' + (1 << bit) + "</small><b>" + Number(on) + "</b></button>";
      }).join("") + '</div><p aria-live="polite">' + t("Unsigned decimal", "عشري بلا إشارة") + " <bdi>" + byte + "</bdi> · " + t("Hexadecimal", "ست عشري") + " <bdi>" + byte.toString(16).padStart(2, "0").toUpperCase() + "</bdi> · " + t("Signed", "بإشارة") + " <bdi>" + (byte >= 128 ? byte - 256 : byte) + "</bdi></p><p>" + t("In eight-bit two’s complement the leftmost bit contributes −128. Toggle it and compare the two decimal values. Both describe the same pattern. Each group of four bits gives one hexadecimal digit.", "في المتمّم الثنائي من ثمانية بتّات يكون وزن البتّ الأيسر ‎−128. بدّل حالته وقارن القيمتين العشريتين. يصف العددان النمط نفسه وتعطي كل مجموعة من أربعة بتّات خانة ست عشرية واحدة.") + "</p></figure>";
    }
    if (!walk) return "";
    const i = this.step.get(entry.id) ?? 0;
    return '<figure class="reader-trace"><figcaption>' + c(walk.title) + "</figcaption><small>" + t("Paper trace", "تتبّع ورقي") + " · <bdi>" + (i + 1) + " / " + walk.rows.length + '</bdi></small><dl class="reader-states">' + walk.columns.map((col, j)=>"<div><dt>" + c(col) + '</dt><dd dir="ltr">' + escape(walk.rows[i][j]) + "</dd></div>").join("") + '</dl><p aria-live="polite">' + c(walk.notes[i]) + '</p><button data-action="reader-state-back" ' + (i === 0 ? "disabled" : "") + ">" + t("Previous state", "الحالة السابقة") + '</button> <button data-action="reader-state">' + (i === walk.rows.length - 1 ? t("Reset trace", "إعادة التتبّع") : t("Advance one step", "التقدّم خطوة واحدة")) + "</button></figure>";
  }
  lesson(entry, lang) {
    const t = tr(lang), c = local(lang);
    return section(t("Understand the idea", "فهم الفكرة"), "<p>" + c(entry.concept) + "</p>") + section(t("Read the notation", "قراءة الرموز"), "<p>" + c(entry.syntax) + "</p>" + this.trace(entry, lang) + this.diagram(entry, lang) + ([
      "learn-function",
      "learn-py-octets",
      "learn-branch",
      "learn-scope"
    ].includes(entry.id) ? lessonLink("course-byte-model", c(modelTitle), "btn") : "") + (entry.simulator ? link("#" + entry.simulator, t("Explore in the Core simulator", "استكشف في محاكي Core"), "btn") : "")) + section(t("Diagnose a mistake", "تشخيص خطأ"), pre(entry.fault) + disclosure(t("Interpret the symptom", "تفسير العَرَض"), "<p>" + c(entry.diagnosis) + "</p>")) + section(t("Write and revise", "الكتابة والمراجعة"), "<p>" + c(entry.task) + "</p>" + this.editor(entry.id, entry.starter, lang) + disclosure(t("First hint", "التلميح الأول"), "<p>" + c(entry.hints[0]) + "</p>") + disclosure(t("Second hint", "التلميح الثاني"), "<p>" + c(entry.hints[1]) + "</p>") + disclosure(t("Expected result", "النتيجة المتوقعة"), pre(entry.expected)) + disclosure(t("Compare a worked solution", "مقارنة بحل مشروح"), pre(entry.referenceSolution))) + section(t("Independent exercise", "تمرين مستقل"), "<p>" + c(entry.independent ?? assignments[entry.id]) + "</p>" + this.editor(entry.id, "", lang, true)) + '<p class="reader-reference"><a href="' + escape(entry.reference) + '" rel="noreferrer">' + t("Technical reference", "المرجع التقني") + " · " + escape(new URL(entry.reference).hostname) + "</a></p>";
  }
  checkpoint(id, question, lang, explanation) {
    const c = local(lang), t = tr(lang);
    const status = this.feedback.get(id) ?? (this.checked(id) ? true : undefined);
    return '<form id="reader-check"><label for="reader-answer">' + c(question) + '</label><input id="reader-answer" name="reader-answer" dir="auto" required autocomplete="off" value="' + escape(this.predictions.get(id) ?? "") + '"><button>' + t("Check prediction", "افحص التوقع") + '</button></form><p role="status">' + (status === true ? t("Prediction verified.", "تم التحقق من التوقع.") + (explanation ? " " + c(explanation) : "") : status === false ? t("Try again. Trace the inputs and the stated rule.", "حاول مجدداً. تتبّع المدخلات والقاعدة المذكورة.") : "") + "</p>";
  }
  study(study, lang) {
    const t = tr(lang), c = local(lang), id = study.id, i = this.step.get(id) ?? 0;
    const cases = readingPath(study.course).map((p)=>p.entry);
    const n = cases.findIndex((e)=>e.id === study.id);
    const next = cases[n + 1], prev = cases[n - 1];
    const labels = studyTitles.get(id);
    const simulator = pages.get(study.prerequisite)?.entry;
    const core = simulator && "simulator" in simulator && simulator.simulator ? link("#" + simulator.simulator, t("Open the Core model", "فتح نموذج Core")) : "";
    return '<article class="reader"><header class="reader-head">' + lessonLink("course-" + study.course, c(courseByRoute.get("course-" + study.course).title)) + "<h1>" + c(labels) + '</h1><p class="reader-meta">' + (previousAssembly(id, lang) ?? t("Recommended first", "يُنصح أولاً بقراءة") + " · " + prerequisiteLink(study.prerequisite, lang)) + "</p></header>" + firstReading(id, lang) + section(c(study.term), "<p>" + c(study.meaning) + "</p>") + section(t("Trace the case", "تتبّع الحالة"), '<figure class="reader-trace"><figcaption>' + t("Educational state model", "نموذج تعليمي للحالة") + " · <bdi>" + (i + 1) + " / " + study.steps.length + "</bdi></figcaption>" + pre(study.steps[i].notation) + '<p aria-live="polite">' + c(study.steps[i].explanation) + '</p><div class="reader-actions"><button data-action="study-back" ' + (i === 0 ? "disabled" : "") + ">" + t("Previous step", "الخطوة السابقة") + '</button><button data-action="study-next" ' + (i === study.steps.length - 1 ? "disabled" : "") + ">" + t("Next step", "الخطوة التالية") + "</button></div></figure>" + core) + assemblyStudy(id, lang) + section(t("Interpret the evidence", "تفسير الأدلة"), "<p>" + c(study.mistake) + "</p>" + this.checkpoint(id, study.question, lang)) + section(t("Independent investigation", "تحقيق مستقل"), "<p>" + c(study.assignment) + "</p>" + disclosure(t("First hint", "التلميح الأول"), "<p>" + c(study.hints[0]) + "</p>") + disclosure(t("Second hint", "التلميح الثاني"), "<p>" + c(study.hints[1]) + "</p>") + this.editor(id, "", lang, true) + (id === "learn-study-stream" || id === "learn-study-message" || id === "learn-study-decode-origin" || id === "learn-study-rip" || id === "learn-study-control" ? link("/radix-alpha/fixtures/fieldkit.zip", t("Download original field toolkit fixtures (ZIP)", "تنزيل عيّنات مجموعة الأدوات الأصلية (ZIP)")) + " · " : "") + lessonLink(practiceId(study.prerequisite), t("Practise the prerequisite in six stages", "تدرّب على المتطلب السابق في ست مراحل"))) + '<p class="reader-reference">' + link(study.reference, t("Technical reference", "المرجع التقني") + " · " + escape(new URL(study.reference).hostname)) + "</p>" + resourceNav(lang, study.course) + '<footer class="reader-foot"><button data-action="reader-read" ' + (this.read(id) ? "disabled" : "") + ">" + (this.read(id) ? t("Marked as read", "مؤشّر كمقروء") : t("Mark as read", "تحديد كمقروء")) + "</button>" + (adjacent("assembly", id, lang) ?? "<nav>" + (prev ? lessonLink(prev.id, t("Previous", "السابق") + " · " + c(prev.title)) : "") + (next ? lessonLink(next.id, t("Next", "التالي") + " · " + c(next.title)) : "") + "</nav>") + "</footer></article>";
  }
  practice(id, lang) {
    const page = pages.get(id.slice("course-practice-".length));
    if (!page || !("frames" in page.entry)) return undefined;
    const e = page.entry, c = local(lang), t = tr(lang), project = page.chapter.assessment;
    const applied = studies.filter((s)=>s.prerequisite === e.id);
    return '<article class="reader"><header class="reader-head">' + lessonLink("course-practice", t("Practice center", "مركز التمارين")) + "<h1>" + c(e.title) + "</h1><p>" + prerequisiteLink(e.id, lang) + "</p></header>" + section(t("Understand", "افهم"), "<p>" + t("Explain what changes between the starting state and the observation in this example. Identify the operation responsible.", "اشرح ما يتغيّر بين الحالة الابتدائية والمشاهدة في هذا المثال، وحدّد العملية المسؤولة.") + "</p>" + pre(e.frames[0].source) + disclosure(t("Review the mechanism", "راجع الآلية"), "<p>" + c(e.concept) + "</p>")) + section(t("Predict", "توقّع"), "<p>" + c(e.task) + "</p>" + this.checkpoint(e.id, e.question, lang, e.why)) + section(t("Modify", "عدّل"), "<p>" + c(e.task) + "</p>" + this.editor(e.id, e.starter, lang) + disclosure(t("First hint", "التلميح الأول"), "<p>" + c(e.hints[0]) + "</p>") + disclosure(t("Second hint", "التلميح الثاني"), "<p>" + c(e.hints[1]) + "</p>") + disclosure(t("Compare expected observation", "قارن بالمشاهدة المتوقعة"), pre(e.expected))) + section(t("Debug", "شخّص الخطأ"), pre(e.fault) + "<p>" + t("Locate the first faulty assumption. Describe its symptom and propose a change before opening the diagnostic.", "عيّن أول افتراض خاطئ. صِف عَرَضه واقترح تعديلاً قبل فتح التشخيص.") + "</p>" + disclosure(t("Inspect diagnostic", "افحص التشخيص"), "<p>" + c(e.diagnosis) + "</p>")) + section(t("Implement independently", "نفّذ باستقلالية"), "<p>" + c(e.independent ?? assignments[e.id]) + "</p>" + this.editor(e.id, "", lang, true)) + section(t("Apply to research", "طبّق في البحث"), applied.length ? applied.map((s)=>"<p>" + c(s.assignment) + "</p>" + lessonLink(s.id, c(s.term))).join("") : "<p>" + c(project.brief) + "</p><p>" + c(project.criteria) + "</p>" + lessonLink(project.id, c(project.title))) + "</article>";
  }
  article(page, lang) {
    const { entry, chapter } = page, t = tr(lang), c = local(lang), course = courseByRoute.get("course-" + chapter.course);
    const path = readingPath(course.id), n = path.findIndex((p)=>p.entry.id === entry.id), prev = path[n - 1], next = path[n + 1];
    const assessment = !("frames" in entry);
    const activities = path.filter((p)=>p.chapterId === chapter.id && p.kind !== "project");
    const confirmed = activities.filter((p)=>this.checked(p.entry.id)).length;
    const readiness = assessment ? '<p class="reader-meta">' + t("Lesson and case predictions verified in this chapter", "توقعات الدروس والحالات المتحقّق منها في هذا الفصل") + " <bdi>" + confirmed + " / " + activities.length + "</bdi></p>" : "";
    const project = fieldProjects.find((item)=>item.id === entry.id);
    const projectGuide = project ? disclosure(t("First project hint", "التلميح الأول للمشروع"), "<p>" + c(project.hints[0]) + "</p>") + disclosure(t("Second project hint", "التلميح الثاني للمشروع"), "<p>" + c(project.hints[1]) + "</p>") + disclosure(t("Cumulative toolkit sequence", "تسلسل مشاريع مجموعة الأدوات"), "<ol>" + fieldProjects.map((item)=>{
      const name = c(pages.get(item.id).entry.title);
      return "<li>" + (item.id === entry.id ? name : lessonLink(item.id, name)) + "</li>";
    }).join("") + "</ol>") : "";
    const streamProject = entry.id === "assess-record-tool" || entry.id === "assess-fieldkit" ? section(t("Multi-record inspector extension", "توسعة مفتّش السجلات المتتابعة"), "<p>" + t("Extend your single-record parser to report ordered offsets in sequence.rdx. Download the pack for the bilingual contract and independent checks_stream.py tests.", "وسّع محلّل السجل المفرد ليعرض الإزاحات المرتّبة في sequence.rdx. نزّل الحزمة للحصول على العقد الثنائي اللغة واختبارات checks_stream.py المستقلة.") + "</p>" + lessonLink("learn-study-stream", t("Trace record boundaries", "تتبّع حدود السجلات"))) : "";
    const body = assessment ? section(t("Independent assignment", "المهمة المستقلة"), "<p>" + c(entry.brief) + "</p><h3>" + t("Evidence to submit", "الأدلة المطلوب تسليمها") + "</h3><p>" + c(entry.criteria) + "</p>" + projectGuide + this.editor(entry.id, "", lang) + disclosure(t("Study the reference example", "دراسة المثال المرجعي"), pre(entry.example) + pre(entry.output))) : this.lesson(entry, lang);
    const resources = chapter.assessment.toolpack ? '<p class="reader-reference"><a download href="/radix-alpha/fixtures/fieldkit.zip">' + t("Download original field toolkit fixtures, bilingual contracts and project checks (ZIP)", "تنزيل عيّنات مجموعة الأدوات الأصلية والعقود الثنائية اللغة وفحوص المشاريع (ZIP)") + "</a></p>" : "";
    const question = assessment ? entry.prompt : entry.question, why = assessment ? entry.reason : entry.why;
    return '<article class="reader"><header class="reader-head">' + link("#academy/" + course.id, c(course.title)) + '<p class="reader-meta">' + c(chapter.title) + "</p><h1>" + c(entry.title) + "</h1>" + '<div class="reader-meta">' + (assessment ? t("Chapter project", "مشروع الفصل") : t("Estimated study time", "وقت الدراسة التقديري") + " · " + entry.minutes + " " + t("minutes", "دقيقة")) + "</div>" + "<p>" + (previousAssembly(entry.id, lang) ?? (prev ? t("Recommended first", "يُنصح أولاً بقراءة") + " · " + lessonLink(prev.entry.id, c(prev.entry.title)) + " · " + (this.read(prev.entry.id) ? t("Read", "مقروء") : t("Unread", "غير مقروء")) : t("Start here. No programming experience required.", "ابدأ هنا. لا تحتاج إلى خبرة سابقة في البرمجة."))) + "</p>" + readiness + "</header>" + firstReading(entry.id, lang) + resources + streamProject + body + assemblyStudy(entry.id, lang) + (assessment ? "" : '<nav class="reader-resource-nav">' + lessonLink(practiceId(entry.id), t("Open staged practice", "فتح التدريب المتدرّج")) + studies.filter((s)=>s.prerequisite === entry.id).map((s)=>lessonLink(s.id, c(s.term))).join("") + "</nav>") + resourceNav(lang, course.id) + section(t("Check your prediction", "التحقق من توقعك"), this.checkpoint(entry.id, question, lang, why)) + '<footer class="reader-foot"><button data-action="reader-read" ' + (this.read(entry.id) ? "disabled" : "") + ">" + (this.read(entry.id) ? t("Marked as read", "مؤشَّر كمقروء") : t("Mark as read", "تحديد كمقروء")) + "</button>" + (adjacent("assembly", entry.id, lang) ?? "<nav>" + (prev ? lessonLink(prev.entry.id, t("Previous", "السابق") + " · " + c(prev.entry.title)) : "") + (next ? lessonLink(next.entry.id, t("Next", "التالي") + " · " + c(next.entry.title)) : lessonLink("course-" + course.id, t("Full syllabus", "المنهج الكامل"))) + "</nav>") + "</footer></article>";
  }
  view(id, lang) {
    if (id === "course-byte-model") return this.lookup.view(lang);
    const study = studyById.get(id);
    if (study) return this.study(study, lang);
    if (id.startsWith("course-practice-")) return this.practice(id, lang);
    const index = directory(id, this.queries.get(id) ?? "", lang);
    if (index) return index;
    const course = courseByRoute.get(id);
    if (course) return this.overview(course, lang);
    const page = pages.get(id);
    return page ? this.article(page, lang) : undefined;
  }
}
