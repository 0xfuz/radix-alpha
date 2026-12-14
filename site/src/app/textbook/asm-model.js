import { fieldProgram } from "./field-program.js";
import { ranges, traceAssembly } from "../../simulation/asm-scenes.js";
import { byLesson, notes, studies } from "../../education/foundation/asm-notes.js";
import { faultFor } from "../../education/foundation/asm-errors.js";
import { escape } from "../../design/ui.js";
import { translate } from "../../i18n/locale.js";
import { savedFrame } from "../reading-position.js";
import { codeBox, highlighted } from "./codebox.js";
import { byteCamera, cameraControls } from "./byte-camera.js";
const hex = (n)=>n.toString(16).toUpperCase().padStart(2, "0");
const bits = (n)=>n.toString(2).padStart(8, "0");
export function assemblyStudy(id, lang) {
  if (!Object.hasOwn(byLesson, id)) return "";
  const key = byLesson[id];
  const t = (en, ar)=>lang === "ar" ? ar : en;
  return '<section class="reader-section asm-study" id="model"><h2>' + t("Instruction workshop", "ورشة التعليمات") + "</h2><p>" + t("Select either worked example. Change the input and step through the highlighted instructions. The model shows selected state after each step. It does not execute code.", "اختر أحد المثالين المشروحين. غيّر المدخل وتتبّع التعليمات المميّزة. يعرض النموذج أجزاء مختارة من الحالة بعد كل خطوة ولا ينفّذ الشيفرة.") + '</p><details class="asm-guide-notes"><summary>' + t("Read the source and model", "قراءة الشيفرة والنموذج") + "</summary><p>" + t("Linux x86-64, System V AMD64, GNU as in Intel syntax. A period starts a directive or a local symbol in these files. .intel_syntax noprefix selects names without a percent sign. .text selects code. .globl exports the name radix and the colon marks its entry. The last .section describes the stack requirement to the linker.", "تستخدم الأمثلة Linux x86-64 واتفاقية System V AMD64 ومجمّع GNU as بصياغة Intel. تبدأ النقطة توجيهاً أو اسماً محلياً هنا. يختار ‎.intel_syntax noprefix أسماء السجلّات دون علامة النسبة. يحدّد ‎.text قسم الشيفرة ويُظهر ‎.globl الاسم radix للربط، وتحدّد النقطتان موضع دخوله. يصف توجيه ‎.section الأخير متطلّب المكدّس للرابط.") + "</p><p>" + t("These are callable functions returning unsigned int. A separate caller reads EAX. The initial RSP is illustrated as 0x2008 with the caller’s return address at the top. Register lanes run high to low. File and memory bytes run in increasing offset order. Orange marks the current focus. A dash means a flag has not been established in this trace.", "هذه دوال قابلة للاستدعاء تعيد unsigned int. يقرأ مستدعٍ منفصل EAX. نفترض RSP بقيمة 0x2008 وعنوان عودة المستدعي في القمة. تظهر بايتات السجل من الأعلى وزناً إلى الأدنى وبايتات الملف والذاكرة حسب الإزاحة تصاعدياً. يميّز البرتقالي موضع التركيز وتشير الشرطة إلى علم لم تتحدّد قيمته في التتبّع.") + '</p><a href="https://www.intel.com/content/www/us/en/developer/articles/technical/intel-sdm.html">Intel SDM</a> · <a href="https://gitlab.com/x86-psABIs/x86-64-ABI">System V AMD64</a> · <a href="https://sourceware.org/binutils/docs/as/i386_002dVariations.html">GNU as</a> · <a href="https://refspecs.linuxfoundation.org/elf/gabi4+/ch4.eheader.html">ELF</a></details>' + '<div class="asm-host foundation-model c-model" data-routine="' + key + '"></div></section>' + fieldProgram(id, lang);
}
export function mountAssembly(host, lang) {
  const primary = host.dataset.routine;
  const saved = savedFrame();
  const t = (en, ar)=>lang === "ar" ? ar : en;
  const c = (pair)=>escape(translate(lang, pair));
  const choices = [
    primary,
    studies[primary].second
  ];
  let key = choices[Number(saved?.alternate ?? new URLSearchParams(location.hash.split("?")[1]).get("routine") === choices[1])], n = saved?.amount ?? ranges[key][2], i = saved?.index ?? 0;
  let selected = "";
  const el = (s)=>host.querySelector(s);
  const action = (k, v)=>'<button type="button" data-frame="' + k + '">' + v + "</button>";
  host.innerHTML = '<div class="asm-options">' + choices.map((k, j)=>'<button type="button" data-case="' + k + '">' + (j + 1) + " · " + c(studies[k].title) + "</button>").join("") + '</div><p class="asm-concept"></p>' + '<div class="asm-controls"><label class="scene-value">' + t("Input", "المدخل") + '<input dir="ltr" data-range="amount" type="range"><output dir="ltr"></output></label><div class="scene-controls">' + action("back", t("Back", "السابق")) + '<bdi dir="ltr"></bdi>' + action("next", t("Next step", "الخطوة التالية")) + action("reset", t("Reset", "إعادة")) + "</div></div>" + '<div class="asm-pair"><div class="asm-code"></div><div class="asm-state"><div class="asm-path" dir="ltr"></div><div aria-live="polite"><strong class="asm-flow" dir="ltr"></strong><p class="asm-note"></p></div><div class="asm-flags" dir="ltr"></div></div></div>' + '<div class="cm-deck"><header><small>' + t("Selected bytes · choose one to inspect", "بايتات مختارة · اختر بايتاً لفحصه") + '</small><button type="button" data-depth>' + t("3D view", "عرض ثلاثي الأبعاد") + "</button></header>" + '<div class="cm-banks" dir="ltr"></div><div class="cm-inspect" aria-live="polite"></div>' + cameraControls(lang) + '</div><p class="asm-task"></p><div class="asm-debug"></div>';
  const slider = el("[data-range]"), depth = el("[data-depth]"), deck = el(".cm-deck");
  const camera = byteCamera(host);
  function view(flat) {
    host.dataset.flat = String(flat);
    deck.classList.toggle("flat", flat);
    depth.setAttribute("aria-pressed", String(!flat));
    camera();
  }
  view(!!saved?.flat);
  depth.onclick = ()=>view(!deck.classList.contains("flat"));
  function draw() {
    const { lines, steps } = traceAssembly(key, n);
    i = Math.max(0, Math.min(i, steps.length - 1));
    const step = steps[i];
    Object.assign(host.dataset, {
      index: i,
      amount: n,
      alternate: key !== primary
    });
    slider.value = String(n);
    slider.nextElementSibling.textContent = String(n);
    el(".asm-code").innerHTML = codeBox(lines, "assembly", "radix-" + key + ".s", lang, step.line);
    const pre = el(".asm-code pre"), row = el(".is-active");
    pre.scrollTop = row.getBoundingClientRect().top - pre.getBoundingClientRect().top - pre.clientHeight / 2;
    el(".asm-note").textContent = translate(lang, notes[step.note]);
    el(".asm-flow").textContent = step.flow;
    el(".asm-path").innerHTML = steps.slice(0, i + 1).map((s)=>"L" + (s.line + 1)).join(" → ");
    el(".asm-flags").innerHTML = [
      "CF",
      "ZF",
      "SF",
      "OF"
    ].map((k)=>{
      const value = step.flags[k];
      return '<span class="' + (value ? "lit" : "") + '">' + k + " " + (value === undefined ? "–" : Number(value)) + "</span>";
    }).join("") + (step.rsp === undefined ? "" : "<span>RSP 0x" + hex(step.rsp) + "</span>");
    const values = new Map();
    el(".cm-banks").innerHTML = step.banks.map((bank)=>{
      const cells = bank.values.map((v, k)=>{
        const addr = bank.first === undefined ? "B" + k : "0x" + hex(bank.first + k);
        const id = bank.name + " " + addr;
        values.set(id, v);
        return '<button type="button" class="cm-cell' + (bank.hot.includes(k) ? " active" : "") + '" data-slot="' + escape(id) + '"><small>' + addr + '</small><span class="cm-byte"><b>' + hex(v) + "</b><i></i><em></em></span><small>" + bits(v) + "</small></button>";
      });
      if (bank.first === undefined) cells.reverse();
      return '<div class="cm-bank"><b>' + escape(bank.name) + '</b><div class="cm-strip">' + cells.join("") + "</div></div>";
    }).join("");
    const focus = values.has(selected) ? selected : (host.querySelector(".cm-cell.active[data-slot$=' B0']") ?? host.querySelector(".cm-cell.active") ?? el(".cm-cell")).dataset.slot;
    const inspect = (current = focus)=>{
      for (const b of host.querySelectorAll("[data-slot]")){
        b.setAttribute("aria-pressed", String(current === b.dataset.slot));
      }
      const value = values.get(current);
      el(".cm-inspect").innerHTML = '<bdi dir="ltr">' + escape(current) + " · " + bits(value) + " = 0x" + hex(value) + " = " + value + "</bdi> · " + t("signed", "موقّع") + ' <bdi dir="ltr">' + (value < 128 ? value : value - 256) + "</bdi>";
    };
    for (const b of host.querySelectorAll("[data-slot]")){
      b.onclick = ()=>{
        selected = b.dataset.slot;
        inspect(selected);
      };
    }
    inspect();
    el("[data-frame=back]").disabled = !i;
    el("[data-frame=next]").disabled = i === steps.length - 1;
    el(".scene-controls bdi").textContent = i + 1 + " / " + steps.length;
  }
  function start() {
    const [min, max] = ranges[key];
    slider.min = String(min);
    slider.max = String(max);
    for (const b of host.querySelectorAll("[data-case]")){
      b.setAttribute("aria-pressed", String(key === b.dataset.case));
    }
    el(".asm-concept").textContent = translate(lang, studies[key].concept);
    el(".asm-task").innerHTML = "<strong>" + t("Try a variation", "جرّب تغييراً") + "</strong> · " + c(studies[key].experiment);
    const f = faultFor(key);
    el(".asm-debug").innerHTML = "<details><summary>" + t("Debug an assembler error", "تشخيص خطأ في التجميع") + '</summary><pre dir="ltr">' + highlighted(f.bad, "assembly") + "</pre><small>" + t("Recorded GNU as diagnostic · excerpt", "مقتطف من تشخيص مسجّل من GNU as") + '</small><pre dir="ltr">' + escape(f.message) + "</pre><p>" + c(f.reason) + "</p><small>" + t("Corrected encoding · assembled only", "الترميز المصحّح · جُمّع فقط") + '</small><pre dir="ltr">' + highlighted(f.good, "assembly") + "</pre></details>";
    draw();
  }
  function reset() {
    i = 0;
    selected = "";
    n = ranges[key][2];
    view(false);
    camera(true);
    start();
  }
  for (const b of host.querySelectorAll("[data-case]")){
    b.onclick = ()=>{
      key = b.dataset.case;
      reset();
    };
  }
  slider.oninput = ()=>{
    n = slider.valueAsNumber;
    draw();
  };
  el("[data-frame=back]").onclick = ()=>{
    i--;
    draw();
  };
  el("[data-frame=next]").onclick = ()=>{
    i++;
    draw();
  };
  el("[data-frame=reset]").onclick = reset;
  start();
}
