import { escape } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
import { lookupBytes, lookupCode, lookupIndices, lookupTrace } from "../education/reader/lookup-model.js";
export const modelTitle = [
  "Trace a bounded byte lookup",
  "تتبّع قراءة بايت ضمن الحدود"
];
export class LookupReader {
  index = 0;
  position = 0;
  action(action) {
    const preset = lookupIndices.find((i)=>action === "lookup-index-" + i);
    if (preset !== undefined) {
      this.index = preset;
      this.position = 0;
      return true;
    }
    if (action !== "lookup-next" && action !== "lookup-back") return false;
    this.position = Math.max(0, Math.min(lookupTrace(this.index).length - 1, this.position + (action === "lookup-next" ? 1 : -1)));
    return true;
  }
  view(lang) {
    const c = (x)=>escape(translate(lang, x)), trace = lookupTrace(this.index), now = trace[this.position];
    const state = (label, value)=>"<div><dt>" + c(label) + '</dt><dd dir="ltr">' + escape(value) + "</dd></div>";
    return '<article class="reader"><header class="reader-head"><a href="#inside/course-practice">' + c([
      "Practice center",
      "مركز التمارين"
    ]) + "</a><h1>" + c(modelTitle) + "</h1><p>" + c([
      "This educational Python model traces a fixed byte lookup. Choose an index, predict the branch and follow the return to the caller. Each offset counts bytes from the start of the fixture.",
      "يتتبّع نموذج بايثون التعليمي هذا قراءة بايت محدّدة. اختر فهرساً وتوقّع الفرع ثم تتبّع العودة إلى المستدعي. تحسب كل إزاحة البايتات من بداية العيّنة."
    ]) + '</p></header><section class="reader-section"><h2>' + c([
      "Input index",
      "فهرس المدخل"
    ]) + '</h2><div class="reader-actions">' + lookupIndices.map((i)=>'<button aria-pressed="' + (i === this.index) + '" data-action="lookup-index-' + i + '"><bdi>' + i + "</bdi></button>").join("") + '</div><figure class="reader-trace"><figcaption>' + c([
      "Model step",
      "خطوة النموذج"
    ]) + " <bdi>" + (this.position + 1) + " / " + trace.length + '</bdi></figcaption><pre dir="ltr"><code>' + lookupCode.map((line, i)=>i + 1 === now.line ? "<mark>" + escape(line) + "</mark>" : escape(line)).join("\n") + '</code></pre><dl class="reader-states">' + state([
      "Active frames",
      "الأطر النشطة"
    ], now.frames) + state([
      "Index",
      "الفهرس"
    ], String(this.index)) + state([
      "Condition",
      "الشرط"
    ], now.test) + state([
      "Caller result",
      "نتيجة المستدعي"
    ], now.result) + "</dl><p>" + c([
      "Fixture bytes at offsets 0 and 1 (hex)",
      "بايتا العيّنة عند الإزاحتين 0 و1 (ست عشري)"
    ]) + ' <code dir="ltr">' + lookupBytes.map((b, i)=>i === now.offset ? "<mark>" + b.toString(16) + "</mark>" : b.toString(16)).join(" ") + '</code></p><p aria-live="polite">' + c(now.note) + '</p><div class="reader-actions"><button data-action="lookup-back" ' + (this.position === 0 ? "disabled" : "") + ">" + c([
      "Previous step",
      "الخطوة السابقة"
    ]) + '</button><button data-action="lookup-next" ' + (this.position === trace.length - 1 ? "disabled" : "") + ">" + c([
      "Next step",
      "الخطوة التالية"
    ]) + '</button></div></figure><p><a href="#inside/learn-function">' + c([
      "Review function calls",
      "مراجعة استدعاء الدوال"
    ]) + '</a> · <a href="#inside/learn-py-octets">' + c([
      "Review byte representation",
      "مراجعة تمثيل البايتات"
    ]) + "</a></p></section></article>";
  }
}
