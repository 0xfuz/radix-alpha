import { secondProgram } from "./paired.js";
import { embedScene } from "../core-studio.js";
const experiments = {
  "learn-asm-byte": "signedness",
  "learn-study-call-site": "handover",
  "learn-asm-abi": "handover",
  "learn-study-return": "handover",
  "learn-study-cmp": "signedness",
  "c-casting": "signedness",
  "learn-asm-cpu": "datapath",
  "learn-asm-encode": "sections",
  "c-link": "sections",
  "c-array": "stride",
  "c-pointer": "paging",
  "c-branch": "capacity",
  "division": "average",
  "c-bounds": "mutations",
  "learn-asm-address": "stride",
  "c-heap": "generation"
};
import { programs } from "../../education/foundation/field-programs.js";
import { translate } from "../../i18n/locale.js";
import { escape } from "../../design/ui.js";
import { codeBox } from "./codebox.js";
export function fieldProgram(id, lang) {
  const item = programs.get(id);
  if (!item) return "";
  const { course, file, body, output, name, task, project, fault, related } = item;
  const c = (p)=>escape(translate(lang, p)), t = (en, ar)=>c([
      en,
      ar
    ]);
  const source = body.map((l)=>l[0]);
  const command = course === "python" ? "python3 " + file : "gcc " + (course === "c" ? "-std=c17 " : "") + file + " -o sample && ./sample";
  return '<section class="field-program" id="field-program"><div class="eyebrow">' + t("Practical program", "برنامج تطبيقي") + "</div><h2>" + c(name) + "</h2><p>" + t("Predict the output, then check it below. Try it Yourself opens a separate copy in the IDE. C and Assembly run only in your own local environment.", "توقّع الناتج ثم تحقّق منه أدناه. يفتح زر «جرّب بنفسك» نسخة مستقلة في المحرّر. شغّل برامج C ولغة التجميع في بيئتك المحلية فقط.") + "</p>" + codeBox(source, course, file, lang) + "<details><summary>" + t("Explain each line", "شرح كل سطر") + "</summary><ol>" + body.map(([, en, ar])=>"<li>" + t(en, ar) + "</li>").join("") + "</ol></details>" + "<details><summary>" + t("Check the expected output", "افحص الناتج المتوقّع") + '</summary><pre dir="ltr">' + escape(output) + "</pre><p>" + t("For an isolated local workspace", "لمساحة عمل محلية معزولة") + " · " + (course === "python" ? "Python 3" : "Linux x86-64 · GCC") + '</p><pre dir="ltr" tabindex="0">' + command + "</pre></details>" + (fault ? "<details><summary>" + t("Diagnose a change", "شخّص تعديلاً") + "</summary><p>" + t("Change only the marked expression. Identify the first difference, then restore the original and repeat.", "عدّل العبارة الموضّحة وحدها. حدّد أول اختلاف ثم أعد الأصل وكرّر التجربة.") + '</p><pre dir="ltr">− ' + escape(fault.replace) + "\n+ " + escape(fault.with) + "</pre><details><summary>" + t("Outcome and repair", "النتيجة والإصلاح") + '</summary><pre dir="ltr">' + escape(fault.observed) + "</pre><p>" + c(fault.reason) + "</p></details></details>" : "") + "<h3>" + t("Your turn", "دورك") + "</h3><p>" + c(task) + "</p>" + (project ? "<h3>" + t("Chapter project", "مشروع الفصل") + "</h3><p>" + c(project) + "</p>" : "") + (related ? '<a href="' + related + '">' + t("Explore the related investigation", "استكشف التحقيق المرتبط") + "</a>" : "") + secondProgram(id, lang) + (experiments[id] ? embedScene(experiments[id], lang) : "") + "</section>";
}
