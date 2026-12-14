import { escape } from "../../design/ui.js";
import { diagnoses, foundations, fromText, p, primerUnits } from "../../education/textbook/content.js";
export function mountPrimer(host, t, lang) {
  const c = (v)=>escape(v[lang === "ar" ? 1 : 0]);
  let selected = 0;
  const draw = ()=>{
    const item = primerUnits[selected];
    host.innerHTML = '<div class="primer-nav">' + primerUnits.map((u, i)=>'<button data-primer="' + i + '" aria-pressed="' + (i === selected) + '">' + c(u.title) + "</button>").join("") + "</div><p>" + c(item.story) + "</p><dl>" + item.terms.map((i)=>"<dt>" + c(foundations[i].name) + "</dt><dd>" + c(foundations[i].definition) + "</dd>").join("") + "</dl>" + (selected === 2 ? "<p>" + c(fromText[t.course]) + "</p>" : "");
  };
  host.onclick = (e)=>{
    const control = e.target.closest("[data-primer]");
    if (control) {
      selected = Number(control.dataset.primer);
      draw();
      host.querySelector('[data-primer="' + selected + '"]')?.focus({
        preventScroll: true
      });
    }
  };
  draw();
}
export function mountDiagnosis(host, t, lang) {
  const data = diagnoses[t.course], c = (v)=>escape(v[lang === "ar" ? 1 : 0]);
  host.innerHTML = "<fieldset><legend>" + c(p("Choose the cause", "اختر السبب")) + "</legend>" + data.options.map((x, i)=>'<button data-diagnosis="' + i + '" aria-pressed="false">' + c(x) + "</button>").join("") + '</fieldset><p role="status"></p>';
  host.onclick = (e)=>{
    const b = e.target.closest("[data-diagnosis]");
    if (!b) return;
    for (const choice of host.querySelectorAll("[data-diagnosis]")){
      choice.setAttribute("aria-pressed", String(choice === b));
    }
    host.querySelector('[role="status"]').textContent = (Number(b.dataset.diagnosis) === data.correct ? t.repair : data.clue)[lang === "ar" ? 1 : 0];
  };
}
