import { paired } from "../../education/foundation/paired.js";
import { escape } from "../../design/ui.js";
import { codeBox } from "./codebox.js";
export function secondProgram(id, lang) {
  const p = paired[id];
  if (!p) return "";
  const c = (a)=>escape(a[lang === "ar" ? 1 : 0]), course = id.startsWith("c-") ? "c" : "python";
  const [before, after, result] = p.change;
  return '<section class="field-project"><h3>' + c(p.title) + "</h3><p>" + c(p.brief) + "</p>" + codeBox(p.lines.map((r)=>r[0]), course, "pair-" + id + (course === "c" ? ".c" : ".py"), lang) + "<details><summary>" + c([
    "Explain the program and check its output",
    "شرح البرنامج والتحقّق من الناتج"
  ]) + "</summary><ol>" + p.lines.map(([, en, ar])=>"<li>" + c([
      en,
      ar
    ]) + "</li>").join("") + '</ol><pre dir="ltr">' + escape(p.expected) + "</pre></details>" + "<details><summary>" + c([
    "Debug one change",
    "تتبّع أثر تعديل واحد"
  ]) + '</summary><pre dir="ltr">− ' + escape(before) + "\n+ " + escape(after) + "</pre><p>" + c([
    "Predict the first line that changes. Compare your output and restore the original line.",
    "توقّع أول سطر يتغيّر. قارن الناتج ثم أعِد السطر الأصلي."
  ]) + '</p><pre dir="ltr">' + escape(result) + "</pre><p>" + c(p.why) + "</p></details><h3>" + c([
    "Independent project",
    "مشروع مستقل"
  ]) + "</h3><p>" + c(p.task) + '</p><a href="#academy/' + (course === "c" ? "python" : "c") + "/" + p.peer + '?view=pair">' + c([
    "Compare the other language",
    "قارن مع اللغة الأخرى"
  ]) + "</a></section>";
}
