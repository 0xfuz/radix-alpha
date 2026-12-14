import { studio, isStudio } from "../education/simulations.js";
import { mountStudioScene, studioView } from "./core-studio.js";
import { mountCatalog, rememberStudy } from "./catalog.js";
import { beginNavigation, restorePosition } from "./reading-position.js";
import { mountPulse } from "./pulse.js";
import { isPulse } from "../education/inside/pulse.js";
import { mountFlow } from "./flow.js";
import { flowIds, isFlow } from "../education/inside/flow.js";
import { mountDirectory } from "./directory.js";
import { Timeline } from "../simulation/machine.js";
import { aliases, unsigned } from "../simulation/register.js";
import { registerLanes } from "../rendering/register-view.js";
import { defaultCamera, Scene } from "../rendering/scene.js";
import { lessons } from "../education/lessons.js";
import { meetsObjective } from "../exercises/validate.js";
import { Progress } from "../persistence/progress.js";
import { errors, labels, translate } from "../i18n/locale.js";
import { button, escape, heading, icon, tool } from "../design/ui.js";
import { workbench } from "./workbench.js";
import { arsenal, coreHome } from "./core.js";
import { evidence, newDesk } from "./evidence.js";
import { decode, validateEvidence } from "../challenge/capture.js";
import { exportReport } from "../research/report.js";
import { ResearchPath, pathEntry } from "./inside.js";
import { transferExample } from "./textbook/example-transfer.js";
import { Library } from "./library.js";
import { programmingSteps } from "../education/inside/fundamentals.js";
const root = document.querySelector("#app"), status = document.querySelector("#status");
const labs = [
  "register",
  "stack",
  "heap"
];
const progress = new Progress(programmingSteps.map((u)=>`inside.${u.id}`)), desk = newDesk(), camera = defaultCamera();
let portal;
let portalPath = "home", portalPending = false, portalError = false, leavePortal;
async function loadPortal() {
  if (portal || portalPending) return;
  portalPending = true;
  portalError = false;
  try {
    portal = await import("./foundation.js");
  } catch  {
    portalError = true;
  } finally{
    portalPending = false;
    if (page === "portal") {
      render();
      restoreWhenMounted();
    }
  }
}
let reader;
let loadingReader = false, readerFailed = false;
const readerRoute = (id)=>/^(course|learn|assess)-/.test(id);
async function loadReader() {
  if (loadingReader || reader) return;
  loadingReader = true;
  readerFailed = false;
  try {
    const { CourseReader } = await import("./course-reader.js");
    reader = new CourseReader(progress);
  } catch  {
    readerFailed = true;
  } finally{
    loadingReader = false;
    if (page === "inside" && readerRoute(insideId)) {
      render();
      restoreWhenMounted();
    }
  }
}
progress.restore([
  "inside.frost",
  "inside.margin",
  "inside.tide",
  "inside.daybreak"
]);
progress.restore(flowIds.map((id)=>`inside.${id}`));
const research = new ResearchPath(progress);
const library = new Library();
let insideId = "";
let lang = "en";
try {
  if (localStorage.getItem("radix-alpha.locale") === "ar") lang = "ar";
} catch  {}
let lab = "register", page = "home", mode = "guided", alias = "RAX", spatial = true, selected = 0, menu = false;
const formDrafts = new Map();
const sessions = new Map();
function timeline() {
  const key = lab + "/" + mode;
  if (!sessions.has(key)) sessions.set(key, new Timeline(lab));
  return sessions.get(key);
}
let currentCanvas = null, sceneLab = null;
let scene = null, timer, notice = 0, loading = false;
const t = (k)=>translate(lang, labels[k]), tr = (p)=>translate(lang, p);
function announce(message) {
  clearTimeout(notice);
  status.textContent = message;
  notice = window.setTimeout(()=>{
    status.textContent = "";
  }, 5500);
}
function pause() {
  clearInterval(timer);
  timer = undefined;
}
function go(target) {
  menu = false;
  if (location.hash === "#" + target) route();
  else location.hash = target;
}
function route() {
  beginNavigation();
  clearTimeout(notice);
  status.textContent = "";
  pause();
  const rawPath = location.hash.slice(1).split("?")[0];
  const routePath = rawPath === "arsenal" ? "inside/tools" : rawPath === "labs" ? "inside/labs" : rawPath;
  insideId = "";
  const [item, sub] = routePath.split("/");
  if ([
    "",
    "home",
    "academy",
    "ide",
    "progress",
    "settings",
    "search"
  ].includes(item)) {
    portalPath = routePath || "home";
    page = "portal";
    void loadPortal();
  } else if (labs.includes(item)) {
    lab = item;
    page = "lab";
  } else if (item === "manual") {
    page = "manual";
    if (labs.includes(sub)) lab = sub;
  } else if (item === "inside") {
    page = "inside";
    insideId = sub ?? "";
    rememberStudy(insideId);
    if (readerRoute(insideId)) void loadReader();
  } else if (item === "arena") {
    page = "arena";
  } else {
    page = item === "arsenal" ? "arsenal" : "home";
    if (item === "core" && isStudio(sub)) insideId = sub;
  }
  if (page === "arena" || page === "arsenal") void loadCapture();
  selected = 0;
  menu = false;
  Object.assign(camera, defaultCamera());
  render();
  restoreWhenMounted();
}
function restoreWhenMounted() {
  if (page === "portal" && !portal && !portalError) return;
  if (page === "inside" && readerRoute(insideId) && !reader && !readerFailed) return;
  restorePosition();
}
async function loadCapture() {
  if (desk.bytes || loading) return;
  loading = true;
  desk.failed = false;
  try {
    const r = await fetch("/radix-alpha/fixtures/accumulator.rdx");
    if (!r.ok) throw Error("capture");
    const bytes = new Uint8Array(await r.arrayBuffer());
    decode(bytes);
    desk.bytes = bytes;
  } catch  {
    desk.failed = true;
  } finally{
    loading = false;
    if (page === "arena" || page === "arsenal") render();
  }
}
function nav(target, name, glyph, current) {
  return '<a href="#' + target + '" title="' + escape(name) + '" aria-label="' + escape(name) + '" class="navlink ' + (current ? "active" : "") + '" ' + (current ? 'aria-current="page"' : "") + ">" + icon(glyph) + "<span>" + name + "</span>" + (current ? "<i></i>" : "") + "</a>";
}
function manual() {
  const l = lessons[lab];
  return '<div class="hero"><div class="eyebrow"><i></i>' + t("library") + "</div><h1>" + tr(l.name) + "</h1><p>" + tr(l.objective) + '</p></div><section class="panel manual"><header>' + heading(t("library"), "book") + '<label><span class="sr">' + t("modules") + '</span><select id="manual-lab">' + labs.map((k)=>'<option value="' + k + '" ' + (lab === k ? "selected" : "") + ">" + t(k) + "</option>").join("") + '</select></label></header><div class="pad">' + [
    "prereq",
    "why",
    "experiment",
    "expected",
    "misconception",
    "criteria"
  ].map((k)=>"<h3>" + t(k) + "</h3><p>" + tr(l[k]) + "</p>").join("") + "<h3>" + t("reference") + '</h3><a href="' + l.reference[1] + '" target="_blank" rel="noreferrer">' + escape(l.reference[0]) + icon("external") + "</a><div>" + button("return", t("returnLab"), "arrow", "primary") + "</div></div></section>";
}
function showOperands(form, op) {
  for (const label of form.querySelectorAll("[data-if]")){
    label.hidden = label.dataset.if !== op;
    const input = label.querySelector("input");
    if (input) input.disabled = label.hidden;
  }
}
function readerLoadingView() {
  if (readerFailed) return '<p role="alert">' + tr([
    "Course material could not be loaded.",
    "تعذّر تحميل مادة الدورة."
  ]) + '</p>' + button("retry-reader", tr([
    "Retry",
    "أعد المحاولة"
  ]), "reset");
  return '<p role="status">' + tr([
    "Loading course material…",
    "جارٍ تحميل مادة الدورة…"
  ]) + '</p>';
}
function render() {
  leavePortal?.();
  leavePortal = undefined;
  reader?.unmount();
  const focus = document.activeElement instanceof HTMLElement ? document.activeElement : null;
  const focusAction = focus?.dataset.action, focusIndex = focus?.dataset.index, focusId = focus?.id;
  const keepScene = Boolean(scene && page === "lab" && spatial && sceneLab === lab && currentCanvas);
  if (!keepScene) {
    scene?.dispose();
    scene = null;
    currentCanvas = null;
  }
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
  const line = timeline(), count = line.state.kind === "heap" ? line.state.blocks.length : line.state.kind === "stack" ? line.state.words.length : 8;
  selected = Math.min(selected, Math.max(0, count - 1));
  const product = {
    portal: portalPath.startsWith("academy") ? "Academy" : "RADIX",
    inside: research.product(insideId),
    home: "Core",
    lab: "Core",
    manual: "Academy",
    arsenal: "Arsenal",
    arena: "Arena"
  }[page];
  const section = product === "Arsenal" ? [
    "inside/tools",
    tr([
      "Arsenal",
      "الأدوات"
    ])
  ] : product === "Labs" ? [
    "inside/labs",
    tr([
      "Labs",
      "المختبرات"
    ])
  ] : product === "Arena" ? [
    "inside/arena",
    tr([
      "Arena",
      "التحديات"
    ])
  ] : product === "Core" ? [
    "core",
    "Core"
  ] : product === "Academy" && insideId !== "account" ? [
    "academy",
    tr([
      "Academy",
      "الأكاديمية"
    ])
  ] : undefined;
  const parentLink = section && section[0] !== location.hash.slice(1).split("?")[0] && !(location.hash === "#arsenal" || location.hash === "#labs") ? '<a href="#' + section[0] + '"> / ' + section[1] + '</a>' : "";
  const systemLanguage = page === "inside" ? reader?.languageFor(insideId) : undefined;
  if (systemLanguage && systemLanguage !== "python" && insideId.startsWith("learn-")) {
    try {
      localStorage.setItem("radix-alpha.academy.system", insideId);
      localStorage.setItem("radix-alpha.last." + systemLanguage, insideId);
    } catch  {}
  }
  const courseCrumb = systemLanguage ? '<a href="#academy/' + systemLanguage + '"> / ' + ({
    c: "C",
    assembly: "x86-64",
    python: "Python"
  })[systemLanguage] + '</a>' : page === "portal" && portalPath.startsWith("academy/assembly/") ? '<a href="#academy/assembly"> / x86-64</a>' : page === "portal" && portalPath.startsWith("academy/c/") ? '<a href="#academy/c"> / C</a>' : page === "portal" && portalPath.split("/").length === 3 && portalPath.startsWith("academy/python/") ? '<a href="#academy/python"> / Python</a>' : "";
  const pageName = page === "portal" ? portal?.portalTitle(portalPath, lang) ?? "RADIX" : page === "inside" ? reader?.title(insideId, lang) ?? research.title(insideId, lang) : page === "lab" ? t(lab) : page === "home" ? isStudio(insideId) ? tr(studio[insideId].title) : tr([
    "Core · Simulation library",
    "Core · مكتبة المحاكاة"
  ]) : page === "arsenal" ? tr([
    "Artifact library",
    "مكتبة الملفات"
  ]) : t(page === "arena" ? "arena" : "library");
  document.title = "RADIX · " + pageName;
  root.innerHTML = '<a class="skip" href="#main">' + tr([
    "Skip to workspace",
    "انتقل إلى مساحة العمل"
  ]) + '</a><div class="shell ' + (menu ? "open" : "") + '"><aside id="navigation" class="sidebar"><a class="brand" href="#home" aria-label="RADIX"><img src="/radix-alpha/mark.svg" alt=""><strong dir="ltr">RADIX</strong></a><div class="sidebody"><div class="navlabel">' + tr([
    "Platform",
    "المنصة"
  ]) + '</div><nav aria-label="RADIX">' + nav("home", tr([
    "Home",
    "الرئيسية"
  ]), "core", page === "portal" && portalPath === "home") + nav("academy", tr([
    "Academy",
    "الأكاديمية"
  ]), "book", product === "Academy" && insideId !== "account" && insideId !== "library") + nav("core", "Core", "cpu", product === "Core") + nav("inside/tools", tr([
    "Arsenal",
    "الأدوات"
  ]), "layers", product === "Arsenal") + nav("inside/labs", tr([
    "Labs",
    "المختبرات"
  ]), "cube", product === "Labs") + nav("inside/arena", tr([
    "Arena",
    "التحديات"
  ]), "focus", product === "Arena") + nav("ide", "IDE", "code", page === "portal" && portalPath.startsWith("ide")) + '</nav><div class="navlabel">' + tr([
    "Personal",
    "شخصي"
  ]) + '</div><nav aria-label="' + tr([
    "Personal",
    "شخصي"
  ]) + '">' + nav("progress", tr([
    "My Progress",
    "تقدّمي"
  ]), "notes", page === "portal" && portalPath === "progress") + nav("settings", tr([
    "Settings",
    "الإعدادات"
  ]), "globe", page === "portal" && portalPath === "settings") + nav("inside/library", tr([
    "Research library",
    "مكتبة البحث"
  ]), "file", page === "inside" && insideId === "library") + '</nav></div><div class="sidefoot"><div class="machine-icon">' + icon("chip") + "</div><div><b>" + t("local") + '</b><small dir="ltr">v0.1.0-alpha</small></div><i class="online"></i></div></aside>' + '<div class="content"><header class="topbar">' + tool("menu", t("nav"), "menu") + '<a class="mobile-brand" href="#home" aria-label="RADIX"><img src="/radix-alpha/mark.svg" alt=""></a><div class="crumb">' + icon("core") + '<a href="#home">RADIX</a>' + parentLink + courseCrumb + icon("chevron") + "<b>" + pageName + '</b></div><div class="toptools"><a class="shell-search" href="#search" aria-label="' + tr([
    "Search RADIX",
    "ابحث في RADIX"
  ]) + '">' + icon("search") + '</a>' + '<button class="locale" data-action="lang">' + icon("globe") + t("language") + "</button></div></header>" + '<main id="main" tabindex="-1">' + (page === "portal" ? portal ? portal.portalView(portalPath, lang, progress) : portalError ? button("retry-portal", tr([
    "Reload page",
    "أعد تحميل الصفحة"
  ]), "reset") : '<p role="status">' + tr([
    "Loading…",
    "جارٍ التحميل…"
  ]) + '</p>' : page === "inside" ? insideId === "account" ? library.accountView(lang) : insideId === "library" ? library.view(lang) : readerRoute(insideId) && !reader ? readerLoadingView() : reader?.screen(insideId, lang, location.hash.split("/")[2] === "notes") ?? research.view(insideId, lang) : page === "home" ? isStudio(insideId) ? studioView(insideId, lang) : coreHome(lang) + pathEntry(lang, "modules") : page === "arsenal" ? arsenal(lang, desk) + pathEntry(lang, "tools") : page === "manual" ? pathEntry(lang, "modules") + manual() : page === "arena" ? pathEntry(lang, "arena") + evidence(lang, desk) : workbench({
    lab,
    lang,
    line,
    mode,
    alias,
    spatial,
    selected,
    playing: timer !== undefined,
    verified: progress.marks.has(lab)
  }) + pathEntry(lang, "labs")) + "</main>" + "<footer><span>RADIX <i>/</i> " + t("workspace") + '</span><a href="/radix-alpha/RIGHTS.txt" target="_blank" rel="noreferrer">' + tr([
    "Licenses",
    "التراخيص"
  ]) + '</a><span>' + (page !== "portal" ? t("progress") + " " + labs.filter((k)=>progress.marks.has(k)).length + " / 3" : "RADIX") + "</span></footer></div></div>";
  if (page === "portal" && portal) leavePortal = portal.mountPortal(root, portalPath, lang);
  if (page === "inside") reader?.mount(root, lang);
  if (page === "inside" && isPulse(insideId)) mountPulse(root, insideId, lang, progress);
  if (page === "inside" && isFlow(insideId)) leavePortal = mountFlow(root, insideId, lang, progress);
  for (const scene of root.querySelectorAll("[data-studio]")){
    const key = scene.dataset.studio;
    if (isStudio(key)) mountStudioScene(scene.parentElement, key, lang);
  }
  const shelf = root.querySelector("[data-shelf]");
  if (shelf) mountCatalog(shelf, lang);
  const directory = root.querySelector(".tool-directory");
  if (directory) mountDirectory(directory, lang);
  const navigation = root.querySelector('[data-action="menu"]');
  navigation?.setAttribute("aria-expanded", String(menu));
  navigation?.setAttribute("aria-controls", "navigation");
  const form = root.querySelector("#op-form");
  if (form) {
    for (const [name, value] of formDrafts.get(lab) ?? []){
      const field = form.elements.namedItem(name);
      if ((field instanceof HTMLInputElement || field instanceof HTMLSelectElement) && typeof value === "string") field.value = value;
    }
    const op = form.elements.namedItem("op");
    showOperands(form, op.value);
  }
  const canvas = page === "lab" ? root.querySelector("canvas") : null;
  if (canvas) {
    if (keepScene && scene && currentCanvas) {
      currentCanvas.setAttribute("aria-label", t("sketch"));
      canvas.replaceWith(currentCanvas);
      scene.update(line.state, selected, registerLanes(line, alias));
    } else {
      try {
        currentCanvas = canvas;
        sceneLab = lab;
        scene = new Scene(canvas, line.state, camera, selected, registerLanes(line, alias), (id)=>{
          selected = id;
          render();
        });
      } catch  {
        spatial = false;
        render();
        return;
      }
    }
  }
  if (focusId) document.getElementById(focusId)?.focus({
    preventScroll: true
  });
  else if (focusAction) {
    Array.from(root.querySelectorAll("[data-action]")).find((el)=>el.dataset.action === focusAction && el.dataset.index === focusIndex)?.focus({
      preventScroll: true
    });
  }
}
function step() {
  const line = timeline();
  if (mode === "free") line.forward();
  else if (line.position < lessons[lab].steps.length) line.apply(lessons[lab].steps[line.position].command);
  if (line.position === lessons[lab].steps.length && mode === "guided") pause();
}
function mark(id) {
  progress.mark(id);
  announce(t(progress.available ? "validated" : "storage"));
}
function failure(e) {
  announce(tr(errors[e instanceof Error ? e.message : ""] ?? [
    "Unable to apply this operation.",
    "تعذّر تطبيق هذه العملية."
  ]));
}
root.addEventListener("click", (e)=>{
  const el = e.target.closest("[data-action]");
  const target = e.target;
  const originLink = target.closest(".studio-context a");
  if (originLink && history.state?.from?.split("?")[0] === originLink.hash.split("?")[0] && !e.ctrlKey && !e.metaKey && !e.shiftKey && !e.altKey) {
    e.preventDefault();
    history.back();
    return;
  }
  const copy = target.closest('.reader [data-book="copy"]');
  if (copy) {
    const source = Array.from(copy.closest("figure").querySelectorAll(".code-row>span"), (r)=>r.textContent).join("\n");
    void navigator.clipboard?.writeText(source).then(()=>copy.textContent = tr([
        "Copied",
        "تم النسخ"
      ])).catch(()=>announce(tr([
        "Select and copy the code",
        "حدّد الشيفرة وانسخها"
      ])));
    return;
  }
  if (target.closest("[data-source-transfer],[data-blank]")) {
    const figure = e.target.closest("figure.codebox,[data-blank]");
    const language = figure?.dataset.language;
    if (figure && (language === "python" || language === "c" || language === "assembly")) {
      const source = Array.from(figure.querySelectorAll(".code-row>span"), (row)=>row.textContent).join("\n");
      const origin = location.hash;
      void transferExample({
        course: language,
        file: figure.dataset.blank ?? figure.dataset.file,
        source,
        origin: origin.split("?")[0]
      }).then((href)=>{
        if (location.hash === origin) location.hash = href;
      }).catch(()=>announce(tr([
          "Could not open this example.",
          "تعذّر فتح المثال."
        ])));
    }
    return;
  }
  if (!el) {
    const link = e.target.closest(".navlink,.brand");
    if (link && link.hash === location.hash && menu) {
      setMenu(false);
    }
    if (e.target.closest(".skip")) {
      e.preventDefault();
      document.getElementById("main")?.focus();
    }
    return;
  }
  try {
    if (el.dataset.action === "retry-portal") {
      void loadPortal();
      return;
    }
    if (page === "inside" && reader?.action(insideId, el.dataset.action ?? "")) {
      render();
      if (!progress.available) announce(t("storage"));
      return;
    }
    switch(el.dataset.action){
      case "retry-reader":
        void loadReader();
        break;
      case "lang":
        lang = lang === "en" ? "ar" : "en";
        try {
          localStorage.setItem("radix-alpha.locale", lang);
        } catch  {
          announce(t("storage"));
        }
        break;
      case "menu":
        setMenu(!menu);
        return;
      case "manual":
        go("manual/" + lab);
        return;
      case "return":
        go(lab);
        return;
      case "step":
        step();
        break;
      case "back":
        pause();
        timeline().back();
        break;
      case "reset":
        pause();
        sessions.set(lab + "/" + mode, new Timeline(lab));
        selected = 0;
        break;
      case "play":
        if (timer !== undefined) pause();
        else {
          timer = window.setInterval(()=>{
            step();
            render();
          }, 1000);
        }
        break;
      case "verify":
        if (timeline().position === lessons[lab].steps.length && meetsObjective(timeline().state)) mark(lab);
        else announce(t("incomplete"));
        break;
      case "spatial":
        spatial = true;
        break;
      case "table":
        spatial = false;
        break;
      case "orbit":
        camera.angle += Math.PI / 8;
        scene?.schedule();
        return;
      case "zoom":
        camera.zoom = camera.zoom >= 1.45 ? .8 : camera.zoom + .25;
        scene?.schedule();
        return;
      case "camera":
        Object.assign(camera, defaultCamera());
        scene?.schedule();
        return;
      case "bit":
        if (mode === "free") {
          timeline().apply({
            lab: "register",
            action: {
              op: "BIT",
              bit: Number(el.dataset.index)
            }
          });
        }
        break;
      case "lane":
      case "select":
        selected = Number(el.dataset.index);
        break;
      case "hint":
        desk.hints = Math.min(3, desk.hints + 1);
        break;
      case "reload":
        void loadCapture();
        break;
      case "inside-hint":
        research.reveal(insideId);
        break;
      case "inside-export":
      case "export":
        {
          const url = URL.createObjectURL(new Blob([
            page === "inside" ? research.report(insideId, lang) : exportReport(desk.report, desk.verified)
          ], {
            type: "text/plain"
          }));
          const a = document.createElement("a");
          a.href = url;
          a.download = page === "inside" ? "radix-" + insideId + ".txt" : "radix-research.txt";
          a.click();
          setTimeout(()=>URL.revokeObjectURL(url), 2000);
          return;
        }
      default:
        return;
    }
    render();
  } catch (err) {
    failure(err);
  }
});
root.addEventListener("change", (e)=>{
  const target = e.target;
  if (page === "inside" && research.change(insideId, target)) {
    render();
    return;
  }
  switch(target.id){
    case "mode":
      pause();
      mode = target.value;
      selected = 0;
      break;
    case "alias":
      alias = target.value;
      break;
    case "byte":
      selected = Number(target.value);
      break;
    case "manual-lab":
      go("manual/" + target.value);
      return;
    default:
      if (target.name === "op") {
        if (target.form) showOperands(target.form, target.value);
      }
      return;
  }
  render();
});
root.addEventListener("input", (e)=>{
  const target = e.target;
  if (page === "inside") {
    if (readerRoute(insideId)) {
      reader?.input(insideId, target.name, target.value, lang);
      if (target.name === "reader-answer") {
        const feedback = target.form?.parentElement?.querySelector('[role="status"]');
        if (feedback) feedback.textContent = "";
      }
    } else research.input(insideId, target);
    return;
  }
  if (target.form?.id === "op-form") formDrafts.set(lab, new FormData(target.form));
  const { name, value } = target;
  if (Object.hasOwn(desk.report, name)) desk.report[name] = value;
  if ([
    "offset",
    "delta",
    "evidenceAlias"
  ].includes(name)) {
    desk[name === "evidenceAlias" ? "alias" : name] = value;
    desk.verified = false;
    root.querySelector("#evidence-form p")?.remove();
  }
});
root.addEventListener("submit", async (e)=>{
  if (e.defaultPrevented) return;
  e.preventDefault();
  const form = e.target, f = new FormData(form), v = (key)=>String(f.get(key) ?? "");
  try {
    if (page === "inside" && form.id === "reader-check") {
      reader?.check(insideId, v("reader-answer"));
      render();
      document.getElementById("reader-answer")?.focus({
        preventScroll: true
      });
      if (!progress.available) announce(t("storage"));
      return;
    }
    if (form.id === "programming-check" && page === "inside") {
      research.checkPrediction(insideId, v("prediction"));
      render();
      document.getElementById("prediction")?.focus({
        preventScroll: true
      });
      if (!progress.available) announce(t("storage"));
      return;
    }
    if (form.id === "evidence-form") {
      if (!desk.bytes) return;
      desk.verified = validateEvidence(decode(desk.bytes), Number(v("offset")), v("evidenceAlias"), unsigned(v("delta"), 64));
      if (desk.verified) mark("capture");
      else {
        announce(tr([
          "Compare both transition masks with the record layout.",
          "قارن قناعي الانتقال مع تنسيق السجل."
        ]));
      }
    } else if (mode === "free") {
      let command;
      if (form.id === "byte-form") {
        command = {
          lab: "register",
          action: {
            op: "BYTE",
            byte: selected,
            value: unsigned(v("byteValue"), 8)
          }
        };
      } else if (lab === "register") {
        const a = v("alias");
        if (!Object.hasOwn(aliases, a) || ![
          "MOV",
          "ADD"
        ].includes(v("op"))) throw Error("model");
        command = {
          lab,
          action: {
            op: v("op"),
            alias: a,
            value: unsigned(v("value"), aliases[a].width)
          }
        };
      } else if (lab === "stack") {
        if (![
          "PUSH",
          "CALL",
          "FRAME",
          "SAVE_RBP",
          "RESTORE_RBP",
          "RET",
          "POP"
        ].includes(v("op"))) {
          throw Error("model");
        }
        command = {
          lab,
          action: v("op") === "PUSH" ? {
            op: "PUSH",
            value: unsigned(v("value"), 32)
          } : {
            op: v("op")
          }
        };
      } else {
        if (![
          "ALLOC",
          "FREE"
        ].includes(v("op"))) throw Error("model");
        command = {
          lab,
          action: v("op") === "FREE" ? {
            op: "FREE",
            owner: v("owner")
          } : {
            op: "ALLOC",
            size: Number(v("size")),
            owner: v("owner")
          }
        };
      }
      timeline().apply(command);
    }
    render();
  } catch (err) {
    failure(err);
  }
});
window.addEventListener("hashchange", ()=>{
  route();
  if (!root.querySelector(".global-search")) document.getElementById("main")?.focus({
    preventScroll: true
  });
});
window.addEventListener("pagehide", ()=>{
  leavePortal?.();
  leavePortal = undefined;
  reader?.unmount();
  pause();
  scene?.dispose();
  scene = null;
  currentCanvas = null;
});
window.addEventListener("pageshow", (e)=>{
  if (e.persisted) render();
});
document.addEventListener("visibilitychange", ()=>{
  if (document.hidden && timer !== undefined) {
    pause();
    render();
  }
});
function setMenu(open) {
  menu = open;
  root.querySelector(".shell")?.classList.toggle("open", open);
  const toggle = root.querySelector('[data-action="menu"]');
  toggle?.setAttribute("aria-expanded", String(open));
  if (open) (root.querySelector(".navlink.active") ?? root.querySelector(".navlink"))?.focus();
  else toggle?.focus({
    preventScroll: true
  });
}
document.addEventListener("keydown", (e)=>{
  if (e.key === "Escape" && menu) setMenu(false);
});
root.addEventListener("pointerdown", (e)=>{
  if (menu && matchMedia("(max-width:600px)").matches && !e.target.closest('#navigation,[data-action="menu"]')) setMenu(false);
});
route();
