import { cBook, cReadings } from "../../education/foundation/c-course.js";
import { briefs, projectFile } from "../../education/foundation/course-projects.js";
import { projectView } from "../textbook/chapter-project.js";
import { hints } from "../../education/foundation/hints.js";
import { bookById as readingById, readings as chapter } from "../../education/foundation/python-course.js";
import { chapterRoute, pair } from "../../education/foundation/chapter.js";
import { tutorialById } from "../../education/textbook/content.js";
import { escape, icon } from "../../design/ui.js";
import { translate } from "../../i18n/locale.js";
import { fileLanguage, projectDraftKey, Projects } from "../../persistence/ide-projects.js";
import { guidedDocument, mountSourceEditor } from "../textbook/workspace.js";
import { transferredExample } from "../textbook/example-transfer.js";
import { language } from "../textbook/codebox.js";
import { sourceNames } from "./source-index.js";
import { mountPython } from "./python.js";
const tracks = {
  python: "learn-names",
  c: "learn-c-local",
  assembly: "learn-asm-alias"
};
const projectURL = (id, file = "main.py")=>"#ide/project/" + id + "/" + file;
function resolve(path, projects) {
  const [, course, id, file] = path.split("/");
  if (!course || course === "project") {
    const p = projects.find((p)=>p.id === (id || "scratch")), name = file || "main.py";
    if (!p?.files.includes(name)) return;
    return {
      personal: true,
      doc: {
        course: fileLanguage(name),
        file: name,
        key: projectDraftKey(p.id, name),
        starter: "",
        expected: "",
        mode: "project",
        check: ()=>[],
        fragment: false
      }
    };
  }
  if (course === "chapter") {
    if (!Object.hasOwn(briefs, id)) return;
    return {
      origin: chapterRoute(id) + "?view=project",
      doc: {
        course: cBook.has(id) ? "c" : "python",
        file: projectFile(id),
        key: "radix-alpha.ide.chapter." + id,
        starter: "",
        expected: "",
        mode: "project",
        fragment: false,
        check: ()=>[]
      }
    };
  }
  if (course === "exercise") {
    const lesson = readingById.get(id) ?? cBook.get(id);
    if (!lesson?.examples.length) return;
    return {
      origin: chapterRoute(id),
      instructions: lesson.independent,
      hints: [
        ...lesson.help ?? hints[id]
      ],
      doc: {
        course: cBook.has(id) ? "c" : "python",
        file: id + (cBook.has(id) ? "-exercise.c" : "-exercise.py"),
        key: "radix-alpha.ide.exercise." + id,
        starter: "",
        expected: "",
        mode: "project",
        fragment: false,
        check: ()=>[]
      }
    };
  }
  if (Object.hasOwn(tracks, course)) {
    const t = tutorialById.get(tracks[course]);
    return {
      doc: guidedDocument(t, "guided"),
      origin: "#inside/" + t.id,
      instructions: t.challenge,
      hints: t.hints
    };
  }
  const example = (readingById.get(course) ?? cBook.get(course))?.examples.find((_, i)=>String(i) === id);
  const snippet = course === "snippet" ? transferredExample(id) : undefined;
  const source = snippet ?? example;
  if (!source) return;
  return {
    origin: snippet?.origin ?? chapterRoute(course),
    instructions: example?.input ? pair("Supply standard input when running locally with the following text " + JSON.stringify(example.input), "عند التشغيل المحلي قدّم للإدخال القياسي النص " + JSON.stringify(example.input)) : undefined,
    doc: {
      course: snippet?.course ?? (cBook.has(course) ? "c" : "python"),
      file: source.file,
      key: "radix-alpha.ide.v1." + course + "." + id,
      starter: source.source,
      expected: example?.output ?? "",
      mode: snippet && !source.source ? "project" : "example",
      fragment: false,
      check: (edited)=>{
        const a = source.source.split("\n"), b = edited.split("\n");
        return Array.from({
          length: Math.max(a.length, b.length)
        }, (_, i)=>({
            line: i + 1,
            ok: a[i] === b[i],
            note: a[i] === b[i] ? pair("Same source line.", "السطر مطابق للأصل.") : pair("Source differs here. Compare the spelling, spacing and order.", "يختلف المصدر هنا. قارن الكتابة والمسافات والترتيب.")
          }));
      }
    }
  };
}
const activeTabs = new Map();
function saved(key) {
  try {
    return localStorage.getItem("radix-alpha.studio.ui." + key) ?? "";
  } catch  {
    return "";
  }
}
function remember(key, value) {
  try {
    localStorage.setItem("radix-alpha.studio.ui." + key, value);
  } catch  {}
}
export function mountStudio(host, path, lang) {
  const l = (en, ar)=>translate(lang, [
      en,
      ar
    ]), copy = (v)=>escape(translate(lang, v));
  let store, projects = [];
  try {
    store = new Projects(localStorage);
    projects = store.list();
  } catch  {
    projects = [
      {
        id: "scratch",
        name: "",
        files: [
          "main.py"
        ]
      }
    ];
  }
  const [, , pid] = path.split("/");
  const chosen = path === "ide" && projects.some((p)=>p.id === saved("project")) ? saved("project") : pid || "scratch";
  const route = path === "ide" ? "ide/project/" + chosen + "/" + (projects.find((p)=>p.id === chosen)?.files.includes(saved("file." + chosen)) ? saved("file." + chosen) : "main.py") : path;
  const source = resolve(route, projects);
  if (!source) {
    host.innerHTML = "<p>" + l("This file is unavailable on this device.", "هذا الملف غير متاح على هذا الجهاز.") + ' <a href="#ide">' + l("Open workspace", "افتح مساحة العمل") + "</a></p>";
    return;
  }
  const { doc, personal } = source, blank = doc.mode === "project", project = projects.find((p)=>p.id === chosen), title = personal ? project?.name || l("My workspace", "مساحتي") : l("Academy examples", "أمثلة الأكاديمية");
  if (personal) {
    remember("project", chosen);
    remember("file." + chosen, doc.file);
  }
  const group = personal ? chosen : "academy", tabKey = "tabs." + group;
  let restored = [];
  try {
    const data = JSON.parse(saved(tabKey));
    if (Array.isArray(data)) {
      restored = data.filter((v)=>typeof v === "string");
    }
  } catch  {}
  const tabs = (activeTabs.get(group) ?? restored).filter((v)=>!!resolve(v, projects) && (!personal || v.startsWith("ide/project/" + chosen + "/")));
  if (!tabs.includes(route)) tabs.push(route);
  const persistTabs = ()=>{
    activeTabs.set(group, tabs);
    remember(tabKey, JSON.stringify(tabs));
  };
  persistTabs();
  const links = (href, label, active = false)=>'<a href="' + escape(href) + '" ' + (active ? 'aria-current="page"' : "") + ">" + label + "</a>";
  const choices = [
    ...chapter,
    ...cReadings
  ].flatMap((r)=>r.examples.map((e, i)=>({
        path: "ide/" + r.id + "/" + i,
        file: e.file
      })));
  const files = personal ? project.files.map((file)=>({
      path: projectURL(chosen, file).slice(1),
      file
    })) : [
    ...Object.keys(briefs).map((id)=>({
        path: "ide/chapter/" + id,
        file: projectFile(id)
      })),
    ...choices
  ];
  const projectOptions = projects.map((p)=>'<option value="' + p.id + '" ' + (personal && p.id === chosen ? "selected" : "") + ">" + escape(p.name || l("My workspace", "مساحتي")) + "</option>").join("");
  host.innerHTML = '<header class="studio-head">' + icon("code") + '<h1>RADIX IDE</h1><button data-toggle-files aria-expanded="true">' + icon("layers") + l("Files", "الملفات") + '</button><label class="studio-project"><span>' + l("Project", "المشروع") + '</span><select name="studio-project">' + (!personal ? '<option selected value="">' + title + "</option>" : "") + projectOptions + '</select></label><button data-create="project">' + l("New project", "مشروع جديد") + "</button></header>" + '<form class="studio-create" hidden><label></label><input required maxlength="60"><button>' + l("Create", "إنشاء") + '</button><button type="button" data-cancel>' + l("Cancel", "إلغاء") + '</button><span role="alert"></span></form>' + '<div class="studio-layout"><aside class="studio-explorer"><div class="studio-caption">' + icon("layers") + l("Explorer", "مستكشف الملفات") + "</div><strong>" + escape(title) + "</strong>" + (personal ? '<button data-create="file">+ ' + l("New file", "ملف جديد") + "</button>" : "") + '<nav class="studio-files">' + files.map((f)=>links("#" + f.path, icon("file") + "<bdi>" + escape(f.file) + "</bdi>", f.path === route)).join("") + "</nav>" + '<details class="study-tools" open><summary>' + l("Academy", "الأكاديمية") + '</summary><nav class="ide-tabs">' + Object.keys(tracks).map((k)=>links("#ide/" + k, language[k])).join("") + "</nav><label>" + l("Open example", "افتح مثالاً") + '<select name="open-example"><option value="">' + l("Choose a file…", "اختر ملفاً…") + "</option>" + choices.map((f)=>'<option value="#' + f.path + '">' + f.file + "</option>").join("") + "</select></label></details></aside>" + '<div class="studio-split column-split" role="separator" aria-orientation="vertical" tabindex="0" aria-label="' + l("Explorer width", "عرض مستكشف الملفات") + '"></div>' + '<div class="studio-desk"><nav class="studio-tabs" aria-label="' + l("Open files", "الملفات المفتوحة") + '">' + tabs.map((r, i)=>"<span " + (r === route ? 'class="selected"' : "") + ">" + links("#" + r, icon("file") + "<bdi>" + escape(resolve(r, projects).doc.file) + "</bdi>", r === route) + (tabs.length > 1 ? '<button data-close="' + i + '" aria-label="' + l("Close tab", "أغلق التبويب") + " " + escape(resolve(r, projects).doc.file) + '">×</button>' : "") + "</span>").join("") + "</nav>" + '<div class="studio-context"><span>' + escape(title) + " / <bdi>" + escape(doc.file) + "</bdi></span>" + (source.origin ? links(source.origin, l("Return to lesson", "عُد إلى الدرس")) : "") + "</div>" + (route.startsWith("ide/chapter/") ? projectView(route.split("/")[2], lang, true) : "") + (source.instructions ? '<details class="studio-task"><summary>' + l("Assignment and hints", "التمرين وتلميحاته") + "</summary><p>" + copy(source.instructions) + "</p>" + source.hints?.map((h, i)=>"<details><summary>" + l("Hint", "تلميح") + " " + (i + 1) + "</summary><p>" + copy(h) + "</p></details>").join("") + "</details>" : "") + '<div class="standalone-editor"></div>' + '<div tabindex="0" class="studio-split row-split" role="separator" aria-orientation="horizontal" aria-label="' + l("Inspector height", "ارتفاع لوحة الفحص") + '"></div><section class="studio-dock"><div class="dock-tabs">' + [
    "output",
    "problems",
    "variables"
  ].map((v, i)=>'<button data-panel="' + v + '">' + [
      l("Output", "المخرجات"),
      l("Problems", "المشكلات"),
      l("Variables", "المتغيّرات")
    ][i] + "</button>").join("") + "</div>" + '<div data-pane="output"><p>' + l("Execution is disabled. No program output has been collected.", "التنفيذ معطّل. لم تُجمع أي مخرجات من تشغيل البرنامج.") + "</p>" + (doc.expected ? "<strong>" + l("Expected for the original example", "المتوقّع للمثال الأصلي") + '</strong><pre dir="ltr">' + escape(doc.expected) + "</pre>" : "") + "<details><summary>" + l("Using the downloaded file", "استخدام الملف المُنزّل") + "</summary><p>" + l("Check the source before using it in your isolated local workspace. For C and Assembly these commands create object files. A complete program also needs a linking step.", "راجع الشيفرة قبل استخدامها في بيئة محلية معزولة. في C ولغة التجميع تُنشئ الأوامر ملفات كائنات، ويحتاج البرنامج الكامل إلى خطوة الربط أيضاً.") + '</p><code dir="ltr">' + escape(doc.course === "python" ? "python3 " + doc.file : doc.course === "c" ? "cc -std=c17 -c " + doc.file : "as --64 " + doc.file + " -o readings.o") + "</code></details></div>" + '<div data-pane="problems" hidden><p>' + (blank ? l("Source hygiene · checks trailing whitespace on each line.", "تنسيق المصدر · فحص الفراغات الزائدة في نهاية كل سطر.") : doc.fragment ? l("The exercise check compares your statements with the requested steps.", "يقارن فحص التمرين عباراتك بالخطوات المطلوبة.") : l("Compare with original reports line differences. They may be intentional.", "تُظهر المقارنة بالأصل اختلافات الأسطر، وقد تكون مقصودة.")) + '</p><div class="studio-issues"></div></div>' + '<div data-pane="variables" hidden><p>' + l("Source index · simple assignments, declarations or assembly labels. Locations refer to source lines. Runtime values are unavailable.", "فهرس المصدر · الإسنادات أو التصريحات البسيطة أو تسميات التجميع. تشير المواقع إلى أسطر الشيفرة. قيم وقت التنفيذ غير متاحة.") + '</p><div class="studio-names"></div></div></section></div></div>' + '<div class="studio-status"><span>' + language[doc.course] + '</span><span class="studio-position"></span><span>' + l("Editing only", "تحرير فقط") + "</span></div>";
  const select = (s)=>host.querySelector(s);
  const form = select(".studio-create"), entry = form.querySelector("input");
  const setFiles = (show)=>{
    host.classList.toggle("files-hidden", !show);
    select("[data-toggle-files]").setAttribute("aria-expanded", String(show));
  };
  setFiles(!matchMedia("(max-width:760px)").matches && saved("files") !== "hidden");
  select("[data-toggle-files]").onclick = ()=>{
    const show = host.classList.contains("files-hidden");
    setFiles(show);
    remember("files", show ? "open" : "hidden");
  };
  let creating = "project";
  for (const b of host.querySelectorAll("[data-create]")){
    b.onclick = ()=>{
      creating = b.dataset.create;
      const label = creating === "file" ? l("File name with .py, .c, .h or .s", "اسم الملف مع الامتداد ‎.py أو ‎.c أو ‎.h أو ‎.s") : l("Project name", "اسم المشروع");
      entry.id = "studio-name";
      form.querySelector("label").htmlFor = entry.id;
      form.querySelector("label").textContent = label;
      entry.value = "";
      form.querySelector("[role=alert]").textContent = "";
      form.hidden = false;
      entry.focus();
    };
  }
  form.onsubmit = (e)=>{
    e.preventDefault();
    try {
      if (!store) throw Error("storage");
      if (creating === "file") {
        store.add(chosen, entry.value.trim());
        location.hash = projectURL(chosen, entry.value.trim());
      } else location.hash = projectURL(store.create(entry.value));
    } catch (err) {
      form.querySelector("[role=alert]").textContent = err instanceof Error && err.message === "file" ? l("Choose a unique source filename using letters A–Z, digits, underscores, dots or hyphens. Start with a letter or underscore.", "اختر اسماً فريداً يبدأ بحرف لاتيني أو شرطة سفلية ويحتوي على أحرف لاتينية أو أرقام أو شرطات أو نقاط.") : l("Could not save. Check the name and local storage.", "تعذّر الحفظ. تحقّق من الاسم والتخزين المحلي.");
    }
  };
  select("[data-cancel]").onclick = ()=>{
    form.hidden = true;
    select('[data-create="' + creating + '"]').focus();
  };
  select('[name="studio-project"]').onchange = (e)=>{
    location.hash = projectURL(e.target.value);
  };
  select('[name="open-example"]').onchange = (e)=>{
    const v = e.target.value;
    if (v) location.hash = v;
  };
  host.querySelectorAll("[data-close]").forEach((b)=>b.onclick = ()=>{
      const i = Number(b.dataset.close), closing = tabs[i];
      tabs.splice(i, 1);
      persistTabs();
      if (closing === route) location.hash = tabs[Math.min(i, tabs.length - 1)];
      else {
        b.parentElement.remove();
        host.querySelectorAll("[data-close]").forEach((x, n)=>{
          x.dataset.close = String(n);
          if (tabs.length === 1) x.remove();
        });
      }
    });
  function panel(key) {
    host.querySelectorAll("[data-pane]").forEach((n)=>n.hidden = n.dataset.pane !== key);
    host.querySelectorAll("button[data-panel]").forEach((b)=>b.setAttribute("aria-pressed", String(b.dataset.panel === key)));
  }
  host.querySelectorAll("[data-panel]").forEach((b)=>b.onclick = ()=>panel(b.dataset.panel));
  panel("output");
  const editor = select(".standalone-editor");
  let python;
  mountSourceEditor(editor, doc, lang, {
    personal: blank,
    showProblems: ()=>panel("problems"),
    change: (text)=>{
      python?.changed(text);
      const names = sourceNames(text, doc.course);
      select(".studio-names").innerHTML = names.length ? "<table><thead><tr><th>" + l("Name", "الاسم") + "</th><th>" + l("Source line", "سطر المصدر") + "</th></tr></thead><tbody>" + names.map((r)=>'<tr><td><code dir="ltr">' + escape(r.name) + "</code></td><td><bdi>" + r.line + "</bdi></td></tr>").join("") + "</tbody></table>" : l("No supported names found in this source.", "لم يُعثر على أسماء من الأنماط المدعومة في هذا المصدر.");
      const lines = text.split("\n");
      select(".studio-position").textContent = lines.length + " " + l("lines", "أسطر");
      if (blank) {
        const issues = lines.flatMap((line, i)=>/[ \t]+$/.test(line) ? [
            l("Trailing whitespace on line ", "فراغات زائدة في نهاية السطر ") + (i + 1)
          ] : []);
        select(".studio-issues").textContent = issues.join(" · ") || l("No trailing whitespace found.", "لم يُعثر على فراغات زائدة في نهايات الأسطر.");
      }
    }
  });
  select('[data-pane="problems"]').append(select(".draft-result"));
  if (doc.course === "python") python = mountPython(host, lang, panel);
  const column = split(host, select(".column-split"), true, lang);
  const row = split(host, select(".row-split"), false, lang);
  for (const selector of [
    ".studio-tabs .selected",
    ".studio-files [aria-current]"
  ]){
    host.querySelector(selector)?.scrollIntoView({
      block: "nearest",
      inline: "center"
    });
  }
  return ()=>{
    python?.dispose();
    column();
    row();
  };
}
function split(host, handle, horizontal, lang) {
  const key = horizontal ? "explorer" : "dock", min = horizontal ? 150 : 76;
  const max = ()=>horizontal ? Math.max(min, Math.min(440, host.clientWidth * .48)) : Math.max(min, Math.min(420, host.clientHeight * .52));
  let current = 0;
  const apply = (n)=>{
    current = Math.round(Math.max(min, Math.min(max(), n)));
    host.style.setProperty("--studio-" + key, current + "px");
    handle.setAttribute("aria-valuenow", String(current));
    handle.setAttribute("aria-valuemin", String(min));
    handle.setAttribute("aria-valuemax", String(Math.floor(max())));
  };
  apply(Number(saved(key)) || (horizontal ? 218 : 175));
  let drag;
  const finish = ()=>{
    if (drag) {
      drag.abort();
      drag = undefined;
      remember(key, String(current));
    }
  };
  handle.onpointerdown = (e)=>{
    if (e.button !== 0) return;
    e.preventDefault();
    finish();
    drag = new AbortController();
    const opts = {
      signal: drag.signal,
      capture: true
    };
    const start = horizontal ? e.clientX : e.clientY, base = current, pointer = e.pointerId;
    window.addEventListener("pointermove", (event)=>{
      if (event.pointerId === pointer) {
        apply(base + ((horizontal ? event.clientX : event.clientY) - start) * (horizontal && lang === "en" ? 1 : -1));
      }
    }, opts);
    const release = (event)=>{
      if (event.pointerId === pointer) finish();
    };
    window.addEventListener("pointerup", release, opts);
    window.addEventListener("pointercancel", release, opts);
    window.addEventListener("blur", finish, opts);
    handle.setPointerCapture(pointer);
  };
  handle.onkeydown = (e)=>{
    const delta = horizontal ? (({
      "ArrowLeft": -16,
      "ArrowRight": 16
    })[e.key] ?? 0) * (lang === "ar" ? -1 : 1) : ({
      "ArrowUp": 16,
      "ArrowDown": -16
    })[e.key] ?? 0;
    if (delta || e.key === "Home" || e.key === "End") {
      e.preventDefault();
      apply(e.key === "Home" ? min : e.key === "End" ? max() : current + delta);
      remember(key, String(current));
    }
  };
  return finish;
}
