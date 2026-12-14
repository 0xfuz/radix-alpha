import { byteCamera, cameraControls } from "./byte-camera.js";
import { cRanges, cScene } from "../../simulation/c-scenes.js";
import { cNotes, label } from "../../education/foundation/c-notes.js";
import { translate } from "../../i18n/locale.js";
import { escape } from "../../design/ui.js";
import { savedFrame } from "../reading-position.js";
import { codeBox } from "./codebox.js";
export const cModels = Object.keys(cRanges);
export function mountCModel(host, lesson, lang) {
  const id = lesson.id, [min, max, start] = cRanges[id], saved = savedFrame();
  let inspected;
  let n = saved?.amount ?? start, i = saved?.index ?? 0, fail = saved?.alternate ?? false;
  const t = (en, ar)=>translate(lang, [
      en,
      ar
    ]);
  const el = (s)=>host.querySelector(s);
  const range = (key, title, a, b, val)=>'<label class="scene-value">' + title + '<input type="range" data-range="' + key + '" min="' + a + '" max="' + b + '" value="' + val + '" dir="ltr"><output dir="ltr">' + val + "</output></label>";
  const action = (key, text)=>'<button type="button" data-frame="' + key + '">' + text + "</button>";
  host.classList.add("c-model");
  host.innerHTML = "<header><b>" + t("Memory model", "نموذج الذاكرة") + '</b><button type="button" aria-pressed="true" data-depth>' + t("3D view", "العرض الثلاثي") + "</button></header><small>" + t("Selected steps only · Linux x86-64, System V, 8-bit bytes, little-endian. Addresses and call frames are illustrative. No C is executed.", "خطوات مختارة · Linux x86-64 وفق System V ببايتات من 8 بتات والأقل وزناً أوّلاً. العناوين والإطارات توضيحية. لا يجري تشغيل C.") + "</small>" + range("amount", translate(lang, label[id]), min, max, n) + (id === "c-heap" ? '<label><input type="checkbox" data-failure ' + (fail ? "checked" : "") + "> " + t("Model allocation failure", "نمذج فشل الحجز") + "</label>" : "") + '<div class="cm-source"></div><div class="cm-deck"><div class="cm-address">' + t("Hex bytes · increasing address →", "بايتات ست عشرية · العناوين تزداد نحو اليمين") + '</div><div class="cm-banks" dir="ltr"></div>' + '<div aria-live="polite" class="cm-inspect"></div>' + range("angle", t("Tilt", "الميل"), 0, 42, saved?.angle ?? 24) + cameraControls(lang) + "</div>" + '<div class="cm-story" aria-live="polite"></div><div class="scene-controls">' + action("back", t("Back", "السابق")) + '<bdi dir="ltr"></bdi>' + action("next", t("Next step", "الخطوة التالية")) + action("reset", t("Reset", "إعادة")) + "</div>";
  const amount = el('[data-range="amount"]'), angle = el('[data-range="angle"]'), depth = el("[data-depth]"), failure = host.querySelector("[data-failure]");
  if (saved?.flat) depth.setAttribute("aria-pressed", "false");
  const refreshCamera = byteCamera(host);
  const tilt = ()=>{
    const flat = depth.getAttribute("aria-pressed") === "false";
    host.dataset.angle = angle.value;
    host.dataset.flat = String(flat);
    el(".cm-deck").classList.toggle("flat", flat);
    refreshCamera();
    angle.disabled = flat;
    el(".cm-deck").style.setProperty("--cm-angle", (flat ? 0 : angle.value) + "deg");
    angle.nextElementSibling.textContent = (flat ? "0" : angle.value) + "°";
  };
  depth.onclick = ()=>{
    depth.setAttribute("aria-pressed", String(depth.getAttribute("aria-pressed") === "false"));
    tilt();
  };
  angle.oninput = tilt;
  const draw = ()=>{
    const { source, steps } = cScene(id, lesson.examples[0].source, n, fail);
    i = Math.min(i, steps.length - 1);
    const step = steps[i];
    Object.assign(host.dataset, {
      index: i,
      amount: n,
      alternate: fail
    });
    amount.disabled = fail;
    amount.value = String(n);
    amount.nextElementSibling.textContent = String(n);
    el(".cm-source").innerHTML = codeBox(source.split("\n"), "c", id + "-model.c", lang, step.line);
    el(".cm-banks").innerHTML = step.slots.map((slot)=>'<div class="cm-bank"><b>' + escape(slot.name) + '</b><div class="cm-strip">' + slot.data.map((value, k)=>{
        const hex = typeof value === "number" ? value.toString(16).toUpperCase().padStart(2, "0") : value;
        const binary = typeof value === "number" ? value.toString(2).padStart(8, "0") : "";
        const address = slot.address + k;
        return '<button type="button" data-byte="' + address + '" class="cm-cell' + (slot.active === k ? " active" : "") + (hex === "pad" ? " cm-pad" : "") + '"><small>0x' + (slot.address + k).toString(16) + '</small><span class="cm-byte"><b>' + hex + "</b><i></i><em></em></span><small>" + escape(slot.labels?.[k] ?? binary) + "</small></button>";
      }).join("") + "</div></div>").join("") || '<p dir="auto">' + (id === "c-bounds" ? t("The calls have returned", "انتهى الاستدعاءان") : t("No live allocation", "لا يوجد حجز حيّ")) + "</p>";
    const cells = host.querySelectorAll("[data-byte]");
    const inspect = ()=>{
      let info = cells.length ? t("Select a byte to inspect its value.", "اختر بايتاً لفحص قيمته.") : "";
      cells.forEach((b)=>{
        const addr = Number(b.dataset.byte);
        b.setAttribute("aria-pressed", String(inspected === addr));
        if (inspected !== addr) return;
        const slot = step.slots.find((s)=>addr >= s.address && addr < s.address + s.data.length);
        const v = slot.data[addr - slot.address];
        info = '<bdi dir="ltr">0x' + addr.toString(16) + "</bdi> · " + (typeof v === "number" ? t("Unsigned byte", "بايت غير موقّع") + ' <bdi dir="ltr">' + v + " = 0x" + v.toString(16).toUpperCase().padStart(2, "0") + " = 0b" + v.toString(2).padStart(8, "0") + "</bdi>" : v === "pad" ? t("Padding · no field value", "حشو · لا توجد قيمة حقل") : t("Indeterminate · do not read", "غير محدّد · لا تقرأه"));
      });
      el(".cm-inspect").innerHTML = info;
    };
    cells.forEach((b)=>b.onclick = ()=>{
        inspected = Number(b.dataset.byte);
        inspect();
      });
    inspect();
    el(".cm-story").innerHTML = '<div class="scene-path" dir="ltr">' + steps.slice(0, i + 1).map((s, j)=>"<span " + (j === i ? 'aria-current="step"' : "") + ">L" + (s.line + 1) + "</span>").join(" → ") + '</div><div dir="ltr" class="cm-flow">' + step.flow.map(escape).join(" · ") + "</div><p>" + escape(translate(lang, cNotes[step.reason])) + '</p><div class="modeled-output"><small>' + t("Model output", "مخرجات النموذج") + '</small><pre dir="ltr">' + (step.output ? escape(step.output) : id === "c-text" && step.line === 4 ? t("Blank line", "سطر فارغ") : t("No output yet", "لا مخرجات بعد")) + "</pre></div>";
    el("[data-frame=back]").disabled = i === 0;
    el("[data-frame=next]").disabled = i === steps.length - 1;
    el(".scene-controls bdi").textContent = i + 1 + " / " + steps.length;
  };
  amount.oninput = ()=>{
    n = amount.valueAsNumber;
    draw();
  };
  if (failure) {
    failure.onchange = ()=>{
      fail = failure.checked;
      i = 0;
      draw();
    };
  }
  el("[data-frame=back]").onclick = ()=>{
    i--;
    draw();
  };
  el("[data-frame=next]").onclick = ()=>{
    i++;
    draw();
  };
  el("[data-frame=reset]").onclick = ()=>{
    inspected = undefined;
    i = 0;
    n = start;
    fail = false;
    if (failure) failure.checked = false;
    angle.value = "24";
    refreshCamera(true);
    depth.setAttribute("aria-pressed", "true");
    tilt();
    draw();
  };
  tilt();
  draw();
  return ()=>host.replaceChildren();
}
