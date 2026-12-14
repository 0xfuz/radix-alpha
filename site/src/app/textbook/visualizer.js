import { escape } from "../../design/ui.js";
import { p } from "../../education/textbook/content.js";
import { program, trace } from "../../education/textbook/model.js";
import { codeBox } from "./codebox.js";
import { defaultCamera, Scene } from "../../rendering/scene.js";
const hex = (n)=>n.toString(16).toUpperCase().padStart(2, "0");
export function stateDiagram(t, row, lang) {
  const c = (v)=>escape(v[lang === "ar" ? 1 : 0]);
  if (t.course === "python") {
    const groups = [
      ...new Set(Object.values(row.bindings))
    ];
    return '<div class="binding-diagram">' + (groups.length ? groups.map((value)=>'<div class="binding-row"><div dir="ltr">' + Object.entries(row.bindings).filter(([, v])=>v === value).map(([k])=>"<code>" + k + "</code>").join("") + '</div><span class="wire" aria-label="' + c(p("refers to", "يشير إلى")) + '">→</span><div class="object-node"><small>int</small><strong>' + value + "</strong></div></div>").join("") : "<p>" + c(p("No names have been bound yet.", "لم يرتبط أي اسم بقيمة بعد.")) + "</p>") + "</div>";
  }
  if (t.course === "c") {
    return '<div class="memory-diagram" dir="ltr">' + (row.bytes ?? []).map((b, i)=>'<div class="' + (row.touched.includes(i) ? "written" : "") + '"><small>' + (i < 2 ? "first" : "saved") + " [" + i % 2 + "]</small><strong>" + (b === null ? "—" : hex(b)) + "</strong><small>@" + (100 + i) + "</small></div>").join("") + "</div><p>" + c(p("Each cell shows one byte in hexadecimal (base 16). @ marks its decimal model address. — means this object has no value here yet.", "تُعرض قيمة كل بايت بالست عشري (الأساس 16). تشير @ إلى عنوانه العشري في النموذج. تعني — أن الكائن لم يحصل على قيمة هنا بعد.")) + "</p>";
  }
  const reg = row.register.value;
  return '<div class="register-diagram" dir="ltr">' + [
    1,
    0
  ].map((i)=>{
    const b = Number(reg >> BigInt(i * 8) & 255n);
    return '<div class="' + (row.touched.includes(i) ? "written" : "") + '"><small>' + (i ? "AH · 15–8" : "AL · 7–0") + "</small><strong>" + b.toString(2).padStart(8, "0") + "</strong></div>";
  }).join("") + '</div><p dir="ltr">AX = ' + Number(reg & 65535n) + " · RAX = 0x" + reg.toString(16).padStart(16, "0") + "</p><p>" + c(p("Highlighted groups are the destination of this step. MOV preserves all arithmetic flags.", "المجموعات المميّزة هي وجهة هذه الخطوة. تحافظ MOV على الرايات الحسابية كلها.")) + "</p>";
}
export function mountVisualizer(el, t, lang, memory) {
  const c = (v)=>escape(v[lang === "ar" ? 1 : 0]);
  let rows = trace(t.course, memory.input), timer, scene, selected = 0;
  const camera = defaultCamera();
  const btn = (key, label, disabled = false)=>'<button type="button" data-sim="' + key + '" ' + (disabled ? "disabled" : "") + ">" + c(label) + "</button>";
  const region = el.querySelector(".simulation-body");
  const spatial = el.querySelector(".spatial-study");
  const paused = ()=>{
    window.clearInterval(timer);
    timer = undefined;
  };
  function lanes() {
    const s = rows[memory.step], before = rows[Math.max(0, memory.step - 1)];
    return Array.from({
      length: 8
    }, (_, index)=>{
      const shift = BigInt(index * 8), value = Number(s.register.value >> shift & 255n), previous = Number(before.register.value >> shift & 255n), written = s.touched.includes(index);
      return {
        index,
        value,
        inAlias: written,
        effect: !written ? "idle" : value === previous ? "written" : value === 0 ? "zeroed" : "modified"
      };
    });
  }
  function draw() {
    const { step, input } = memory, s = rows[step], lines = program(t.course, input), shown = lines.slice(0, Math.max(step, 1)), idx = Math.max(0, step - 1);
    const focus = document.activeElement?.closest("[data-sim]")?.dataset.sim;
    region.innerHTML = '<div class="sim-settings"><label>' + c(p("Starting number", "العدد الابتدائي")) + ' <select name="teaching-input">' + t.inputs.map((n)=>"<option " + (n === input ? "selected" : "") + ">" + n + "</option>").join("") + "</select></label><span>" + c(p("Model step", "خطوة النموذج")) + " <bdi>" + step + " / " + lines.length + "</bdi></span></div>" + '<ol class="logic-path">' + t.operations.map((n, i)=>'<li class="' + (i + 1 === step ? "active" : i + 1 < step ? "visited" : "") + '" ' + (i + 1 === step ? 'aria-current="step"' : "") + ">" + btn("to-" + (i + 1), n) + "</li>").join("") + "</ol>" + codeBox(shown, t.course, t.file, lang, step - 1) + '<p class="line-annotation"><b>' + c(p("Line", "السطر")) + " " + (idx + 1) + "</b> " + c(t.annotations[idx]) + "</p>" + '<div class="observations"><h3>' + c(t.course === "python" ? p("Names and values", "الأسماء والقيم") : t.course === "c" ? p("Byte locations", "مواضع البايتات") : p("Register state", "حالة السجل")) + "</h3>" + stateDiagram(t, s, lang) + '<p class="step-note" aria-live="' + (timer ? "off" : "polite") + '">' + c(s.note) + "</p>" + (t.course === "python" ? '<div class="sim-output"><small>' + c(p("Predicted display", "العرض المتوقّع")) + '</small><samp dir="auto">' + (s.output || c(p("No output yet", "لا مخرجات بعد"))) + "</samp></div>" : "<small>" + c(p("These lines change state without printing text.", "تغيّر هذه الأسطر الحالة دون طباعة نص.")) + "</small>") + "</div>" + '<div class="sim-controls">' + btn("back", p("Back", "السابق"), step === 0) + btn("next", p("Step forward", "الخطوة التالية"), step === lines.length) + btn("play", timer ? p("Pause", "إيقاف مؤقت") : p("Play", "تشغيل"), !timer && step === lines.length) + btn("reset", p("Reset", "البداية"), step === 0 && !timer) + "</div>";
    if (scene && s.register) scene.update(s.register, selected, lanes());
    if (focus) {
      const b = region.querySelector('[data-sim="' + focus + '"]:not(:disabled)');
      (b ?? region.querySelector("[data-sim]:not(:disabled)"))?.focus({
        preventScroll: true
      });
    }
  }
  function update(change) {
    memory.step = Math.max(0, Math.min(rows.length - 1, memory.step + change));
    if (memory.step === rows.length - 1) paused();
    draw();
  }
  const click = (e)=>{
    const b = e.target.closest("[data-sim]");
    if (!b) return;
    const node = t.operations.findIndex((_, i)=>b.dataset.sim === "to-" + (i + 1));
    if (node >= 0) {
      paused();
      memory.step = node + 1;
      draw();
      return;
    }
    switch(b.dataset.sim){
      case "back":
        paused();
        update(-1);
        break;
      case "next":
        paused();
        update(1);
        break;
      case "reset":
        paused();
        memory.step = 0;
        draw();
        break;
      case "play":
        if (timer) paused();
        else timer = window.setInterval(()=>update(1), 1450);
        draw();
        break;
      case "rotate":
        camera.angle += 0.35;
        if (scene) scene.update(rows[memory.step].register, selected, lanes());
        break;
      case "zoom":
        camera.zoom = camera.zoom >= 1.3 ? 1 : camera.zoom + 0.15;
        if (scene) scene.update(rows[memory.step].register, selected, lanes());
        break;
    }
  };
  const change = (e)=>{
    const input = e.target;
    if (input.name !== "teaching-input") return;
    const n = Number(input.value);
    if (!t.inputs.includes(n)) return;
    paused();
    memory.input = n;
    memory.step = 0;
    rows = trace(t.course, n);
    draw();
    region.querySelector("select")?.focus({
      preventScroll: true
    });
  };
  function toggle() {
    if (!spatial?.open) {
      scene?.dispose();
      scene = undefined;
      return;
    }
    if (scene) return;
    const canvas = spatial.querySelector("canvas");
    try {
      scene = new Scene(canvas, rows[memory.step].register, camera, selected, lanes(), (n)=>{
        selected = n;
        scene?.update(rows[memory.step].register, n, lanes());
        const out = spatial.querySelector("output");
        out.textContent = (lang === "ar" ? "بايت " : "Byte ") + n;
      });
    } catch  {
      spatial.querySelector("output").textContent = c(p("Use the byte diagram above; the spatial view is unavailable.", "استخدم مخطط البايتات أعلاه؛ العرض المجسّم غير متاح."));
    }
  }
  const hide = ()=>{
    if (document.hidden && timer) {
      paused();
      draw();
    }
  };
  el.addEventListener("click", click);
  el.addEventListener("change", change);
  spatial?.addEventListener("toggle", toggle);
  document.addEventListener("visibilitychange", hide);
  draw();
  return ()=>{
    paused();
    scene?.dispose();
    document.removeEventListener("visibilitychange", hide);
    el.removeEventListener("click", click);
    el.removeEventListener("change", change);
    spatial?.removeEventListener("toggle", toggle);
  };
}
