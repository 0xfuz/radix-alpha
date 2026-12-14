import { referenceRun } from "../../education/foundation/reference-run.js";
import { escape } from "../../design/ui.js";
import { translate } from "../../i18n/locale.js";
import { codeBox } from "./codebox.js";
export function diagnosisView(id, d, lang) {
  const c = id.startsWith("c-"), language = c ? "c" : "python", ext = c ? ".c" : ".py";
  const l = (en, ar)=>translate(lang, [
      en,
      ar
    ]);
  const copy = (v)=>escape(translate(lang, v));
  return '<section id="diagnosis"><h2>' + copy(d.title) + "</h2><p>" + copy(d.context) + "</p>" + codeBox(d.source.split("\n"), language, id + "-case" + ext, lang, d.line - 1) + '<div class="modeled-output"><small>' + (c ? l("Recorded compiler error · Clang 21.1.8", "خطأ مترجم مسجّل · Clang 21.1.8") : l("Recorded diagnostic · CPython ", "تشخيص مسجّل · CPython ") + referenceRun.version) + '</small><pre dir="ltr">' + escape(referenceRun.messages[id] ?? d.exception) + " · " + l("line", "السطر") + " " + d.line + "</pre><small>" + (c ? l("The program did not run.", "لم يبدأ تشغيل البرنامج.") : l("Output before the error", "المخرجات قبل الخطأ")) + '</small><pre dir="ltr">' + (escape(d.output) || l("No output", "لا مخرجات")) + "</pre></div>" + "<p>" + copy(d.explanation) + "</p><p>" + copy(d.investigate) + "</p><details><summary>" + l("Inspect the repair and check the result", "افحص الإصلاح وتحقّق من النتيجة") + "</summary><p>" + copy(d.repair) + "</p>" + codeBox(d.corrected.split("\n"), language, id + "-repaired" + ext, lang, d.corrected.split("\n").findIndex((s, i)=>s !== d.source.split("\n")[i])) + '<div class="modeled-output"><small>' + l("Expected output after repair", "المخرجات المتوقّعة بعد الإصلاح") + '</small><pre dir="ltr">' + escape(d.expected) + "</pre></div></details>" + (c ? "" : '<a href="https://docs.python.org/3/tutorial/errors.html">' + l("Python reference · errors and exceptions", "مرجع بايثون · الأخطاء والاستثناءات") + "</a>") + "</section>";
}
