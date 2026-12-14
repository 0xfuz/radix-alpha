import { briefs as projects, further } from "../../education/foundation/course-projects.js";
import { translate } from "../../i18n/locale.js";
import { escape } from "../../design/ui.js";
export function projectView(key, lang, inEditor = false) {
  const project = Object.hasOwn(projects, key) ? projects[key] : undefined;
  if (!project) return "";
  const c = (p)=>escape(translate(lang, p)), t = (en, ar)=>c([
      en,
      ar
    ]);
  const checks = '<div class="project-checks"><table><caption>' + t("Check your work by hand", "راجع عملك بنفسك") + "</caption><thead><tr><th>" + t("Input", "المدخل") + "</th><th>" + t("Expected result", "النتيجة المتوقّعة") + "</th></tr></thead><tbody>" + project.checks.map(([input, result])=>'<tr><td><code dir="ltr">' + escape(input) + '</code></td><td><code dir="ltr">' + escape(result) + "</code></td></tr>").join("") + "</tbody></table></div>";
  const body = "<p>" + c(project.brief) + "</p>" + checks + project.hints.map((hint, i)=>"<details><summary>" + t("Hint ", "تلميح ") + (i + 1) + "</summary><p>" + c(hint) + "</p></details>").join("") + "<p>" + c(project.review) + "</p>" + (further[key] ? "<details><summary>" + t("Extend the project", "طوّر المشروع") + "</summary><p>" + c(further[key]) + "</p></details>" : "");
  if (inEditor) {
    return '<details class="studio-task"><summary>' + c(project.title) + "</summary>" + body + "</details>";
  }
  return '<section id="project"><h2>' + t("Chapter summary", "خلاصة الفصل") + "</h2><p>" + c(project.recap) + "</p><h3>" + t("Chapter project · ", "مشروع الفصل · ") + c(project.title) + "</h3>" + body + '<a class="f-button" href="#ide/chapter/' + key + '">' + t("Open project in IDE", "افتح المشروع في المحرّر") + "</a></section>";
}
