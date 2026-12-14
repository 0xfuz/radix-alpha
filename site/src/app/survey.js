import { downloads, investigations as cases } from "../education/inside/survey.js";
import { translate } from "../i18n/locale.js";
import { escape } from "../design/ui.js";
import { embedScene, studioView } from "./core-studio.js";
import { notebook } from "../education/inside/pulse.js";
export function study(id, lang, library = false) {
  const d = cases[id], t = (p)=>escape(translate(lang, p));
  return `<article class="advisory-reading survey-study" id="study-${id}"><div class="eyebrow" dir="ltr">CWE-${d.cwe} · ${d.cve}</div><h2>${t(d.title)}</h2>
 <p>${t(d.context)}</p><p>${t([
    "The correction described here is a design rule. The following RADIX model reconstructs the weakness in original software and does not reproduce the CVE.",
    "التصحيح الموصوف قاعدة تصميم. يمثّل نموذج راديكس الآتي فئة الضعف ببرنامج أصلي ولا يعيد إنتاج الثغرة التاريخية."
  ])}</p>
 ${library ? "<p>" + t(d.contract) + "</p><p>" + t(d.why) + "</p>" + embedScene(d.model, lang) : ""}
 <footer><a class="ref-link" href="https://cwe.mitre.org/data/definitions/${d.cwe}.html">MITRE · CWE-${d.cwe}</a>
 <a class="ref-link" href="https://www.cve.org/CVERecord?id=${d.cve}">${d.cve}</a>${id === "frost" ? '<a class="ref-link" href="https://ubuntu.com/security/CVE-2025-27363">Ubuntu · FreeType</a>' : ""}</footer>
 <nav class="path-links"><a href="#${d.topic}?view=program">${t([
    "Academy program",
    "برنامج الأكاديمية"
  ])}</a>
 <a href="#core/${d.model}">Core</a>${library ? '<a href="#inside/' + id + '">' + t(downloads[id].title) + "</a>" : '<a href="#inside/library?view=' + id + '">' + t([
    "Research library",
    "مكتبة البحث"
  ]) + "</a>"}
 <a href="#inside/${d.arena}">${t([
    "Arena",
    "الساحة"
  ])} · ${t(downloads[d.arena].title)}</a></nav></article>`;
}
export function investigation(id, lang, verified) {
  const d = cases[id], t = (p)=>escape(translate(lang, p)), code = (s)=>'<pre dir="ltr" tabindex="0"><code>' + escape(s) + "</code></pre>";
  const commands = `file ${id} ${id}-fixed
od -An -tx1 case2.bin
for f in case?.bin; do
  echo "$f"
  ./${id} < "$f"
  echo "$?"
  ./${id}-fixed < "$f"
  echo "$?"
done`;
  return `<section class="pulse-case"><h2>${t([
    "1 · Predict before running",
    "1 · توقّع قبل التشغيل"
  ])}</h2><p>${t(d.contract)}</p></section>
 <div id="model">${studioView(d.model, lang, true)}</div>
 <section class="pulse-step"><h2>${t([
    "2 · Record both builds",
    "2 · سجّل نتيجتَي البناء"
  ])}</h2>
 <p>${t([
    "In the verified extraction directory compare the same inputs in file order. Record the printed word and the exit code on the next line. A status of two indicates malformed input.",
    "في مجلّد الاستخراج بعد التحقّق قارن المدخلات نفسها بترتيب الملفات. سجّل الكلمة المطبوعة ورمز الخروج في السطر التالي. تدلّ الحالة اثنان على مدخل غير صالح."
  ])}</p>${code(commands)}
 <details><summary>${t([
    "Measured under QEMU · hex input, original output and exit status, corrected output and exit status",
    "قياسات QEMU · المدخل بالست عشري ثم ناتج الأصل وحالة خروجه ثم ناتج التصحيح وحالة خروجه"
  ])}</summary>${code(d.results)}</details></section>
 <section class="pulse-step"><h2>${t([
    "3 · Locate the decision in GDB",
    "3 · حدّد القرار في GDB"
  ])}</h2><p>${t(d.diagnose)}</p>
 ${code(`gdb -q ./${id}\nbreak ${d.fn}\nrun < case2.bin\ninfo args\nnext\ninfo locals\n${id === "frost" ? "p (int)value\n" : ""}finish\nquit`)}
 <details><summary>${t([
    "4 · Compare the correction",
    "4 · قارن التصحيح"
  ])}</summary>${code("− " + d.fault + "\n+ " + d.repair)}<p>${t(d.why)}</p><p>${t([
    "Repeat with the -fixed build. Compare both controls before accepting the change. The lines above summarize the decision. Inspect the CORRECTED branch in the supplied C file for the actual implementation.",
    "كرّر التجربة مع النسخة المصحّحة وقارن العيّنتين الضابطتين قبل قبول التغيير. يلخّص السطران القرار. افحص فرع CORRECTED في ملف C المرفق لمعرفة التنفيذ الفعلي."
  ])}</p></details></section>
 <div class="pulse-columns"><div><section class="pulse-notes"><h2>${t([
    "Lab notebook",
    "دفتر المختبر"
  ])}</h2><p>${t([
    "Optional notes stay in this tab. Export before refreshing.",
    "الملاحظات اختيارية وتبقى في علامة التبويب هذه. صدّرها قبل التحديث."
  ])}</p>
 ${notebook.map((p)=>"<label>" + t(p) + '<textarea dir="auto" rows="2" maxlength="3000"></textarea></label>').join("")}
 <button type="button" class="btn">${t([
    "Export notes",
    "صدّر الملاحظات"
  ])}</button></section></div>
 <aside><section class="pulse-check"><h2>${t([
    "Check your prediction",
    "تحقّق من توقّعك"
  ])}</h2><form id="survey-check"><label>${t(d.quiz)}<select required dir="ltr"><option value="">—</option>${d.choices.map((x)=>"<option>" + x + "</option>").join("")}</select></label>
 <button class="btn primary">${t([
    "Check",
    "تحقّق"
  ])}</button><p role="status">${verified ? t([
    "Prediction verified",
    "تمّ التحقّق من التوقّع"
  ]) : ""}</p></form></section></aside></div>
 ${study(id, lang)}`;
}
