import { savedFrame } from "../reading-position.js";
import { walkthrough } from "../../education/foundation/trace.js";
import { translate } from "../../i18n/locale.js";
import { bindings, flowGraph } from "./flow-graph.js";
import { codeBox } from "./codebox.js";
export function mountDiagram(host, kind, lang) {
  const l = (en, ar)=>translate(lang, [
      en,
      ar
    ]);
  const saved = savedFrame();
  let alternate = saved?.alternate ?? false, index = saved?.index ?? 0, timer;
  let narrow = host.clientWidth < 510;
  const stop = ()=>{
    clearInterval(timer);
    timer = undefined;
  };
  function draw(action) {
    host.dataset.index = String(index);
    host.dataset.alternate = String(alternate);
    const { nodes, lines, frames } = walkthrough(kind, alternate), f = frames[index];
    const button = (key, en, ar, disabled)=>'<button type="button" data-step="' + key + '" ' + (disabled ? "disabled" : "") + ">" + l(en, ar) + "</button>";
    const choices = kind === "indentation" ? [
      "True",
      "False"
    ] : kind === "assignment" || kind === "operators" ? [
      "3",
      "7"
    ] : [
      l("3 marks", "٣ علامات"),
      l("Empty sheet", "ورقة فارغة")
    ];
    host.innerHTML = "<header><strong>" + l("Follow the steps", "تتبّع الخطوات") + "</strong><label>" + l("Input", "المُدخل") + ' <select dir="ltr">' + choices.map((v, i)=>"<option " + (!!i === alternate ? "selected" : "") + ">" + v + "</option>").join("") + "</select></label></header>" + "<p>" + l("Educational model of this example. Each step shows the state after the highlighted action.", "نموذج تعليمي لهذا المثال. تُظهر كل خطوة الحالة بعد الفعل المميّز.") + "</p>" + flowGraph(kind, nodes, frames, index, lang, narrow) + (lines.length ? codeBox(lines, "python", kind === "operators" ? "total.py" : kind === "assignment" ? "snapshot.py" : alternate ? "skip.py" : "block.py", lang, f.line ?? f.node, kind === "operators" && !alternate ? "#ide/operators/0" : kind === "assignment" && !alternate ? "#ide/assignment/1" : kind === "indentation" ? "#ide/indentation/" + Number(alternate) : undefined) : "") + '<div class="model-state">' + bindings(f, lang) + "</div>" + '<p aria-live="polite">' + index + " / " + (frames.length - 1) + " · " + translate(lang, f.note) + '</p><div class="modeled-output"><small>' + l("Model output", "مخرجات النموذج") + '</small><pre dir="ltr">' + (f.output || "—") + '</pre></div><div class="model-controls">' + button("back", "Back", "السابق", !index) + button("next", "Step forward", "خطوة للأمام", index === frames.length - 1) + button("play", timer ? "Pause" : "Play", timer ? "إيقاف مؤقت" : "تشغيل", index === frames.length - 1) + button("reset", "Reset", "إعادة", !index && !timer) + "</div>";
    if (action) {
      host.querySelector('[data-step="' + action + '"]:not(:disabled)')?.focus({
        preventScroll: true
      });
    }
  }
  host.onchange = ()=>{
    stop();
    alternate = host.querySelector("select").selectedIndex === 1;
    index = 0;
    draw();
    host.querySelector("select")?.focus();
  };
  const selectNode = (target)=>{
    const node = target.closest("[data-node]");
    if (!node) return false;
    const n = Number(node.dataset.node), next = walkthrough(kind, alternate).frames;
    stop();
    const previous = index;
    index = next.findIndex((f, i)=>i > previous && f.node === n);
    if (index < 0) index = next.findIndex((f)=>f.node === n);
    draw();
    host.querySelector('[data-node="' + n + '"]')?.focus();
    return true;
  };
  host.onkeydown = (e)=>{
    if ((e.key === "Enter" || e.key === " ") && selectNode(e.target)) e.preventDefault();
  };
  host.onclick = (e)=>{
    if (selectNode(e.target)) return;
    const key = e.target.closest("[data-step]")?.dataset.step;
    if (!key) return;
    if (key === "play" && !timer) {
      timer = window.setInterval(()=>{
        index++;
        if (index === walkthrough(kind, alternate).frames.length - 1) stop();
        draw();
      }, 1000);
    } else {
      stop();
      if (key === "next") index++;
      if (key === "back") index--;
      if (key === "reset") index = 0;
    }
    draw(key);
  };
  draw();
  const observer = new ResizeObserver(()=>{
    const next = host.clientWidth < 510;
    if (next !== narrow) {
      narrow = next;
      draw();
    }
  });
  observer.observe(host);
  return ()=>{
    stop();
    observer.disconnect();
  };
}
