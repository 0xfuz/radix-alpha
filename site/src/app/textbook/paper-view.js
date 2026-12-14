import { paper } from "../../education/textbook/paper.js";
import { p } from "../../education/textbook/content.js";
import { escape } from "../../design/ui.js";
export function mountPaper(host, t, lang) {
  const item = paper[t.course], c = (v)=>escape(v[lang === "ar" ? 1 : 0]);
  let step = 0, choice = "";
  const draw = ()=>{
    const focus = document.activeElement?.dataset.paper;
    host.innerHTML = '<div class="paper-state">' + item.places.map((n, i)=>"<div><small>" + c(n) + '</small><strong dir="ltr" class="' + (t.course === "assembly" ? "bitword" : "") + '">' + item.values[step][i] + "</strong></div>").join("") + '</div><p aria-live="polite">' + c(item.notes[step]) + "</p>" + '<div class="paper-actions"><button data-paper="back" ' + (step === 0 ? "disabled" : "") + ">" + c(p("Back", "السابق")) + "</button><span><bdi>" + (step + 1) + ' / 3</bdi></span><button data-paper="next" ' + (step === 2 ? "disabled" : "") + ">" + c(p("Next step", "الخطوة التالية")) + "</button></div>" + (step === 2 ? "<fieldset><legend>" + c(item.question) + "</legend>" + item.choices.map((v)=>'<button data-paper="' + v + '" aria-pressed="' + (v === choice) + '">' + v + "</button>").join("") + '<p role="status">' + (choice ? c(choice === item.answer ? item.reason : p("Trace which place received the last change, then try again.", "تتبّع الموضع الذي تلقّى التغيير الأخير، ثم حاول ثانية.")) : "") + "</p></fieldset>" : "");
    if (focus) {
      (host.querySelector('[data-paper="' + focus + '"]:not(:disabled)') ?? host.querySelector("[data-paper]:not(:disabled)"))?.focus({
        preventScroll: true
      });
    }
  };
  host.onclick = (e)=>{
    const key = e.target.closest("[data-paper]")?.dataset.paper;
    if (!key) return;
    if (key === "next") step = Math.min(2, step + 1);
    else if (key === "back") step = Math.max(0, step - 1);
    else choice = key;
    draw();
  };
  draw();
}
