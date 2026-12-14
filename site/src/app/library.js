import { investigations as studies } from "../education/inside/survey.js";
import { study } from "./survey.js";
import { escape } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
import { advisory, resources } from "../education/inside/library.js";
export class Library {
  accountView(lang) {
    return '<div class="hero"><h1>RADIX · v0.1.0-alpha</h1><p>' + escape(translate(lang, [
      "Accounts are disabled on GitHub Pages. All resources are free. Your drafts and progress stay in this browser.",
      "الحسابات معطّلة على GitHub Pages. جميع الموارد مجانية. تبقى مسوّداتك وتقدّمك في هذا المتصفّح."
    ])) + '</p><a class="btn" href="#inside/library">' + escape(translate(lang, [
      "Research library",
      "مكتبة البحث"
    ])) + '</a></div>';
  }
  view(lang) {
    const t = (pair)=>escape(translate(lang, pair));
    return '<div class="hero"><div class="eyebrow"><i></i>RADIX ACADEMY</div><h1>' + t([
      "Research library",
      "مكتبة البحث"
    ]) + "</h1><p>" + t([
      "Choose a case to see how a software error affected a real product. Each investigation uses original RADIX examples. You can also download the two study resources below.",
      "اختر حالة لتفهم أثر خطأ برمجي في منتج حقيقي. تستخدم التمارين أمثلة أصلية من راديكس. يمكنك أيضاً تنزيل المادتين التعليميتين أدناه."
    ]) + '</p></div><nav class="path-links study-index" aria-label="' + t([
      "Research cases",
      "دراسات الحالات"
    ]) + '">' + '<a href="#inside/library?view=daybreak"><bdi>CWE-197</bdi>' + t([
      "Truncation",
      "البتر العددي"
    ]) + '</a>' + '<a href="#inside/library?view=beacon"><bdi>CWE-835</bdi>' + t([
      "Loop termination",
      "انتهاء الحلقة"
    ]) + '</a>' + Object.entries(studies).map(([id, item])=>'<a href="#inside/library?view=' + id + '"><bdi>CWE-' + item.cwe + '</bdi>' + t(item.title) + '</a>').join("") + '</nav><div class="open-library">' + resources.map((item)=>'<section><div class="eyebrow" dir="ltr">' + item.format + "</div><h2>" + t(item.title) + "</h2><p>" + t(item.description) + '</p><div><a class="btn primary" href="/radix-alpha/library/' + item.id + (item.format === "Markdown" ? ".md" : ".zip") + '" download>' + t(item.action) + '</a><a class="ref-link" href="#inside/' + item.related + '">' + t(item.link) + "</a></div></section>").join("") + '</div><a class="ref-link" href="#inside/daybreak"><bdi>CWE-197</bdi> · ' + t([
      "Study numeric truncation in Daybreak",
      "ادرس البتر العددي في مختبر الفجر"
    ]) + '</a><article id="study-beacon" class="advisory-reading"><div class="eyebrow">' + t(advisory.evidence) + "</div><h2>" + t(advisory.title) + "</h2>" + advisory.paragraphs.map((text)=>"<p>" + t(text).replace(/(?:CVE-\d{4}-\d+|CWE-\d+)/g, '<bdi dir="ltr">$&</bdi>') + "</p>").join("") + "<h3>" + t(advisory.question) + "</h3><details><summary>" + t([
      "Compare your reasoning",
      "قارن استدلالك"
    ]) + "</summary><p>" + t(advisory.answer) + "</p></details><footer>" + advisory.references.map(([name, url])=>'<a class="ref-link" dir="ltr" href="' + escape(url) + '">' + escape(name) + "</a>").join("") + '</footer><p><a class="ref-link" href="#inside/beacon">' + t([
      "Investigate a repeating state in Beacon",
      "افحص حالة متكرّرة في مختبر المنارة"
    ]) + '</a></p><nav class="path-links"><a href="#academy/python/sets">Python</a><a href="#inside/beacon?view=model">Core</a><a href="#inside/meridian">Meridian</a></nav></article>' + '<article class="advisory-reading" id="study-daybreak"><div class="eyebrow" dir="ltr">CWE-197 · CVE-2009-0231</div><h2>' + t([
      "When a value loses its high byte",
      "حين يفقد العدد بايته الأعلى"
    ]) + '</h2><p>' + t([
      "MITRE links the historical issue to a truncated length. Daybreak reconstructs only the loss of information. It labels a reading incorrectly. A debugger can distinguish a bad conversion from bad input by comparing the incoming word and its stored copy. Keep the full width for the comparison and check 255, 256 and 257.",
      "تربط MITRE المشكلة التاريخية ببتر الطول. يعيد مختبر الفجر تمثيل فقدان المعلومات وحده فيخطئ في تصنيف القراءة. قارن الكلمة الواردة بنسختها المخزّنة في المنقّح لتمييز خطأ التحويل من خطأ المدخل. حافظ على العرض الكامل عند المقارنة واختبر 255 و256 و257."
    ]) + '</p><nav class="path-links"><a href="https://cwe.mitre.org/data/definitions/197.html">MITRE</a><a href="#academy/c/c-casting">C</a><a href="#inside/daybreak?view=model">Core</a><a href="#inside/daybreak">Daybreak</a><a href="#inside/nightfall">Nightfall</a></nav></article>' + study("margin", lang, true) + study("tide", lang, true) + study("frost", lang, true);
  }
}
