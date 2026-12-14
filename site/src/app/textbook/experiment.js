import { savedFrame } from "../reading-position.js";
import { bounds, valueFor } from "../../simulation/python-inputs.js";
import { inputs, notes, quantities } from "../../education/foundation/scene-notes.js";
import { experiments, simulate } from "../../simulation/python-scenes.js";
import { translate } from "../../i18n/locale.js";
import { escape } from "../../design/ui.js";
import { codeBox } from "./codebox.js";
export const canExplore = (id)=>experiments.includes(id);
export function mountExperiment(host, r, lang) {
  const t = (en, ar)=>translate(lang, [
      en,
      ar
    ]);
  const key = r.id;
  const saved = savedFrame();
  let alternate = saved?.alternate ?? false, i = saved?.index ?? 0;
  const range = bounds[key];
  let amount = saved?.amount;
  host.innerHTML = "<header><b>" + t("Step model", "نموذج الخطوات") + "</b><label>" + (range ? t("Preset", "مثال جاهز") : t("Input", "المدخل")) + ' <select dir="ltr">' + inputs[key].map((v, n)=>"<option " + (+alternate === n ? "selected" : "") + ">" + escape(v) + "</option>").join("") + (range ? "<option disabled>" + t("Custom", "مخصّص") + "</option>" : "") + "</select></label></header>" + (range ? '<label class="scene-value">' + translate(lang, quantities[key]) + '<input type="range" dir="ltr" min="' + range[0] + '" max="' + range[1] + '"><output dir="ltr"></output></label>' : "") + (key === "masks" ? '<div dir="ltr" class="scene-bits">' + Array.from({
    length: 8
  }, (_, j)=>'<button type="button" aria-label="' + t("Bit ", "البت ") + (7 - j) + '" data-bit="' + (7 - j) + '"><small>2<sup>' + (7 - j) + "</sup></small><b></b></button>").join("") + "</div>" : "") + '<div class="scene-body"></div>';
  const select = host.querySelector("select"), slider = host.querySelector("input"), body = host.querySelector(".scene-body");
  const bits = host.querySelectorAll("[data-bit]");
  const draw = (focus)=>{
    const { source, steps } = simulate(key, alternate, amount);
    i = Math.min(i, steps.length - 1);
    const step = steps[i];
    host.dataset.index = String(i);
    host.dataset.alternate = String(alternate);
    if (slider) {
      const n = valueFor(key, alternate, amount);
      host.dataset.amount = String(n);
      slider.value = String(n);
      host.querySelector("output").value = String(n);
      select.selectedIndex = n === valueFor(key, alternate) ? Number(alternate) : 2;
      bits.forEach((b)=>{
        const on = !!(n & 1 << Number(b.dataset.bit));
        b.setAttribute("aria-pressed", String(on));
        b.querySelector("b").textContent = on ? "1" : "0";
      });
    }
    const action = (key, label, off = false)=>'<button data-frame="' + key + '" ' + (off ? "disabled" : "") + ">" + label + "</button>";
    body.innerHTML = "<small>" + t("L marks a source line. This model follows selected steps without executing Python.", "يشير الحرف L إلى سطر الشيفرة. يوضّح النموذج خطوات مختارة دون تشغيل بايثون.") + "</small>" + codeBox(source.split("\n"), "python", key + "-trace.py", lang, step.line) + '<div class="scene-path" dir="ltr" aria-label="' + t("Lines visited", "الأسطر التي مررنا بها") + '">' + steps.slice(0, i + 1).map((s, n)=>(n ? " → " : "") + "<span " + (n === i ? 'aria-current="step"' : "") + ">L" + (s.line + 1) + "</span>").join("") + "</div>" + '<div aria-live="polite" aria-atomic="true"><div class="scene-cells" dir="ltr">' + (key === "nested" && step.line > 0 ? references(alternate, step.line >= 2) : "") + step.cells.map((v, j)=>"<code " + (j === step.focus ? 'aria-current="true"' : "") + ">" + ([
        "strings",
        "bytes",
        "loops",
        "records"
      ].includes(key) && !v.includes("=") ? "<small>[" + j + "]</small> " : "") + escape(v) + "</code>").join("") + "</div>" + "<p>" + escape(translate(lang, notes[step.reason])) + '</p><div class="modeled-output"><small>' + t("Model output", "مخرجات النموذج") + '</small><pre dir="ltr">' + (step.output ? escape(step.output) : t("No output yet", "لا مخرجات بعد")) + "</pre></div></div>" + '<div class="scene-controls">' + action("back", t("Back", "السابق"), !i) + '<bdi dir="ltr">' + (i + 1) + " / " + steps.length + "</bdi>" + action("next", t("Next step", "الخطوة التالية"), i === steps.length - 1) + action("reset", t("Reset", "إعادة"), !i) + "</div>";
    host.querySelectorAll("[data-frame]").forEach((b)=>b.onclick = ()=>{
        const f = b.dataset.frame;
        i = f === "back" ? i - 1 : f === "next" ? i + 1 : 0;
        draw('[data-frame="' + f + '"]:enabled');
      });
    if (focus) {
      (host.querySelector(focus) ?? host.querySelector(".scene-controls button:enabled"))?.focus({
        preventScroll: true
      });
    }
  };
  select.onchange = ()=>{
    alternate = select.selectedIndex === 1;
    amount = undefined;
    i = 0;
    draw();
  };
  if (slider) {
    slider.oninput = ()=>{
      amount = slider.valueAsNumber;
      draw();
    };
  }
  bits.forEach((b)=>b.onclick = ()=>{
      amount = valueFor(key, alternate, amount) ^ 1 << Number(b.dataset.bit);
      draw();
    });
  draw();
  return ()=>{
    host.replaceChildren();
  };
}
// A and B are conceptual list identities, never addresses.
function references(copy, edited) {
  const target = copy ? 82 : 32;
  return `<svg class="scene-ref" viewBox="0 0 320 110" aria-hidden="true" fill="currentColor">
    <defs><marker id="ref-tip" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill="#ff8a2a"/></marker></defs>
    <text x="10" y="19">log</text><text x="10" y="55">rows[0]</text><text x="10" y="91">rows[1]</text>
    <g stroke="#ff8a2a" stroke-width="2" fill="none" marker-end="url(#ref-tip)">
    <path d="M94 14 Q145 14 204 23"/><path d="M94 50 Q145 50 204 32"/><path d="M94 86 Q145 86 204 ${target}"/></g>
    <rect x="210" y="12" width="100" height="36" rx="4" fill="#282e38"/><text x="220" y="35">A  ${edited ? "[7]" : "[]"}</text>
    ${copy ? '<rect x="210" y="64" width="100" height="36" rx="4" fill="#282e38"/><text x="220" y="87">B  []</text>' : ""}
    </svg>`;
}
