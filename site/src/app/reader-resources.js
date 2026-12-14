import { modelTitle } from "./reader-model.js";
import { escape } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
import { pages } from "../education/reader/catalog.js";
import { glossaryTitle, languageNames, practiceId, practiceTitle, referenceCourse, referenceTitle, resourceTitle, searchResources } from "../education/reader/resources.js";
const local = (lang, value)=>escape(translate(lang, value));
export const resourceLink = (id, label)=>'<a href="#inside/' + escape(id) + '">' + label + "</a>";
export function resourceNav(lang, course) {
  const items = [
    resourceLink("course-practice", local(lang, practiceTitle)),
    resourceLink("course-glossary", local(lang, glossaryTitle))
  ];
  if (course) {
    items.unshift(resourceLink("course-reference-" + course, local(lang, referenceTitle) + " · " + languageNames[course]));
  }
  return '<nav class="reader-resource-nav" aria-label="' + local(lang, [
    "Study resources",
    "موارد الدراسة"
  ]) + '">' + items.join("") + "</nav>";
}
export function results(id, query, lang) {
  const rows = searchResources(id, query), c = (x)=>local(lang, x);
  const count = '<p role="status">' + (rows.length ? c([
    "Matches",
    "النتائج"
  ]) + " · <bdi>" + rows.length + "</bdi>" : c([
    "No matches. Try a technical term or instruction in either language.",
    "لا نتائج. جرّب مصطلحاً تقنياً أو تعليمة بإحدى اللغتين."
  ])) + "</p>";
  return count + '<ul class="reader-resource-list">' + rows.map((e)=>{
    const detail = id === "course-glossary" ? "<p>" + c(e.description) + "</p>" : "";
    const dest = id === "course-practice" ? practiceId(e.id) : e.id;
    return '<li><small dir="ltr">' + languageNames[e.course] + "</small>" + resourceLink(dest, c(e.title)) + (lang === "ar" && id === "course-glossary" ? ' · <bdi lang="en">' + escape(e.title[0]) + "</bdi>" : "") + detail + "</li>";
  }).join("") + "</ul>";
}
export function directory(id, query, lang) {
  if (id !== "course-glossary" && id !== "course-practice" && !referenceCourse(id)) return undefined;
  const c = (x)=>local(lang, x);
  const title = c(resourceTitle(id));
  const caption = id === "course-glossary" ? [
    "Look up a term in English or Arabic. Open it to work through an example.",
    "ابحث عن مصطلح بالعربية أو الإنجليزية وافتحه لدراسة مثال."
  ] : id === "course-practice" ? [
    "Choose a concept to predict, edit, diagnose and design an independent investigation.",
    "اختر مفهوماً لتتوقّع وتعدّل وتشخّص وتصمّم تحقيقاً مستقلاً."
  ] : [
    "Search by operation, syntax or term. Each entry links to worked notation, interpretation and common errors.",
    "ابحث بالعملية أو الصياغة أو المصطلح. يصل كل مدخل بصياغة مشروحة وتفسير وأخطاء شائعة."
  ];
  const parent = referenceCourse(id);
  return '<article class="reader"><header class="reader-head">' + resourceLink(parent ? "course-" + parent : "", parent ? languageNames[parent] : c([
    "Academy",
    "الأكاديمية"
  ])) + "<h1>" + title + "</h1><p>" + c(caption) + "</p>" + (id === "course-practice" ? resourceLink("course-byte-model", c(modelTitle)) : "") + '</header><section class="reader-section"><label for="resource-search">' + c([
    "Search entries",
    "ابحث في المداخل"
  ]) + '</label><input type="search" id="resource-search" name="resource-search" dir="auto" autocomplete="off" value="' + escape(query) + '"><div id="resource-results">' + results(id, query, lang) + "</div></section></article>";
}
export function prerequisiteLink(id, lang) {
  const entry = pages.get(id).entry;
  return resourceLink(id, local(lang, entry.title));
}
