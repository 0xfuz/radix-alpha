import { investigation } from "./survey.js";
import { extraChallenges, investigations } from "../education/inside/survey.js";
import { embedScene } from "./core-studio.js";
import { labs } from "../education/inside/research.js";
import { escape, icon } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
import { caseStudy, challenge as nightfall, context, frames, isolation, meridian, notebook, pulse, sources, steps } from "../education/inside/pulse.js";
import { bright, meterState } from "../simulation/pulse.js";
const copy = (lang)=>(p)=>escape(translate(lang, p));
const code = (s)=>`<pre dir="ltr" tabindex="0"><code>${escape(s)}</code></pre>`;
const link = (route, label)=>`<a href="#${route}">${label}</a>`;
const byte = (n)=>n.toString(16).toUpperCase().padStart(2, "0");
function packet(id, lang) {
  const t = copy(lang), item = pulse[id];
  return `<aside class="pulse-download"><div class="eyebrow">${icon("file")} <bdi>ELF64 · Linux x86-64</bdi></div>
    <p>${t(item.contents)}</p>
    <a class="btn primary" href="/radix-alpha/fixtures/${id}.zip" download>${t([
    "Download",
    "نزّل"
  ])} <bdi>${id}.zip</bdi>${icon("file")}</a>
    <small dir="ltr">SHA-256</small><code dir="ltr">${item.digest}</code></aside>`;
}
function setup(id, lang) {
  const t = copy(lang);
  return `<section class="pulse-setup"><h2>${t([
    "Local isolation",
    "العزل المحلي"
  ])}</h2><p>${t(isolation)}</p>
    <details><summary>${t([
    "Verify and extract the download",
    "افحص الحزمة واستخرجها"
  ])}</summary>${code(`sha256sum ${id}.zip\n# ${t([
    "Only after a match",
    "بعد تطابق البصمة فقط"
  ])}\nunzip ${id}.zip -d ${id}-lab\ncd ${id}-lab\nsha256sum -c SHA256SUMS`)}</details></section>`;
}
function lab(lang) {
  const t = copy(lang);
  return `<section class="pulse-case"><h2>${t([
    "How can a bright reading look normal?",
    "كيف تبدو القراءة القوية عادية؟"
  ])}</h2>
    ${caseStudy.map((p)=>`<p>${t(p)}</p>`).join("")}
    <details><summary>${t([
    "Research context",
    "السياق البحثي"
  ])} · <bdi>CWE-197 / CVE-2009-0231</bdi></summary>
      <p>${t(context).replace(/C(?:WE|VE)-[0-9-]+/g, "<bdi>$&</bdi>")}</p>
      <nav class="path-links">${sources.map(([name, url])=>`<a href="${url}" dir="ltr" target="_blank" rel="noreferrer">${name}${icon("external")}</a>`).join("")}</nav>
    </details><p><strong>${t([
    "Prediction",
    "توقّع"
  ])}</strong> · ${t(labs.daybreak.method)}</p></section>
    <section class="pulse-model" id="model"></section>
    ${embedScene("datapath", lang)}
    <div class="pulse-columns"><div>
    ${setup("daybreak", lang)}
    <section><p>${t(labs.daybreak.control)}</p>${link("core/mutations", t([
    "Core · Controlled mutations",
    "المحاكاة · تغييرات مضبوطة"
  ]))}</section>
    ${steps.map((step, i)=>`<section class="pulse-step"><h2><span dir="ltr">0${i + 1}</span>${t(step.title)}</h2>
      <p>${t(step.text)}</p>${code(step.command)}
      <details><summary>${t([
      "Compare with recorded evidence",
      "قارن بالأدلّة المسجّلة"
    ])}</summary>${step.listing ? code(step.listing) : ""}<p>${t(step.observation)}</p></details></section>`).join("")}
    <section class="pulse-notes"><h2>${t([
    "Lab notebook",
    "دفتر المختبر"
  ])}</h2>
      <p>${t([
    "Optional, for self-review. Record only what you observed. Export before refreshing the page.",
    "اختياري للمراجعة الذاتية. سجّل ما رصدته بنفسك فقط وصدّر الملاحظات قبل إعادة تحميل الصفحة."
  ])}</p>
      ${notebook.map((label)=>`<label>${t(label)}<textarea rows="2" dir="auto" maxlength="3000"></textarea></label>`).join("")}
      <button type="button" class="btn">${icon("notes")}${t([
    "Export notes",
    "صدّر الملاحظات"
  ])}</button></section>
    <section class="pulse-check"><h2>${t([
    "Check your prediction",
    "تحقّق من توقّعك"
  ])}</h2>
      <p>${t([
    "For bytes C8 01, what will the original and corrected programs print, in that order? A match records a prediction only. Your tool observations need separate review.",
    "للبايتين ‎C8 01، ماذا تطبع النسختان الأصلية والمصحّحة بالترتيب؟ يسجّل التطابق صحة التوقّع فقط. تحتاج مشاهدات أدواتك إلى مراجعة مستقلة."
  ])}</p>
      <form id="pulse-question"><select required dir="ltr" aria-label="${t([
    "Original then corrected",
    "الأصلية ثم المصحّحة"
  ])}"><option value="">—</option>
      ${[
    "HIGH / HIGH",
    "NORMAL / NORMAL",
    "NORMAL / HIGH",
    "HIGH / NORMAL"
  ].map((v)=>`<option>${v}</option>`).join("")}</select>
      <button class="btn">${t([
    "Check",
    "تحقّق"
  ])}</button><p role="status"></p></form>
      ${link("inside/nightfall", t([
    "Next · Nightfall challenge",
    "التالي · تحدّي الغسق"
  ]) + icon("arrow"))}</section>
    </div><aside class="pulse-resources"><h2>${t([
    "Before you start",
    "قبل البدء"
  ])}</h2>
      <p>${t([
    "Review unsigned numbers, hexadecimal notation and how overlapping registers share bits.",
    "راجع الأعداد بلا إشارة والتمثيل الست عشري وكيف تتشارك السجلّات المتداخلة البتّات."
  ])}</p>
      ${link("academy/c/c-casting", t([
    "Academy · C type conversion",
    "الأكاديمية · تحويل الأنواع في C"
  ]))}
      ${link("inside/learn-asm-alias", t([
    "Academy · Register aliases",
    "الأكاديمية · أسماء السجلّات"
  ]))}
      ${link("academy/python/bytes", t([
    "Academy · Python bytes",
    "الأكاديمية · البايتات في بايثون"
  ]))}
      ${link("register", t([
    "Core · Register simulator",
    "المحاكيات · مختبر السجلّات"
  ]))}
      <p>${t([
    "In free mode, move 0x012C into AX. Read AL and AH separately, then compare AX with AL.",
    "في الوضع الحر انقل ‎0x012C إلى AX. اقرأ AL وAH كلّاً على حدة ثم قارن AX وAL."
  ])}</p>
      <h2>${t([
    "Tool guides",
    "أدلّة الأدوات"
  ])}</h2>
      ${link("inside/gdb", "GDB")}${link("inside/pwndbg", "Pwndbg")}${link("inside/ghidra", "Ghidra")}${link("inside/afl", "AFL++")}
      <p>${t([
    "The supplied sweep is deterministic. The AFL++ guide explains coverage feedback separately. These executables have no AFL++ instrumentation.",
    "الاختبارات المرفقة محدّدة مسبقاً. يشرح دليل AFL++ الاستفادة من تغطية الشيفرة بشكل منفصل. لا تتضمّن هذه البرامج تجهيزات AFL++."
  ])}</p>
    </aside></div>`;
}
const challenges = {
  nightfall,
  meridian,
  ...extraChallenges
};
const partners = {
  nightfall: "daybreak",
  meridian: "beacon",
  horizon: "margin",
  delta: "tide",
  solstice: "frost"
};
const classes = {
  nightfall: 197,
  meridian: 835,
  horizon: 193,
  delta: 369,
  solstice: 195
};
function arena(lang, id) {
  const challenge = challenges[id];
  const t = copy(lang);
  return `<div class="pulse-columns"><div>${setup(id, lang)}
    <section><h2>${id === "solstice" || id === "horizon" || id === "delta" ? t([
    "Recover the summary",
    "استخرج الملخّص"
  ]) : id === "meridian" ? t([
    "Reconstruct the route",
    "أعد بناء المسار"
  ]) : t([
    "Recover the reading",
    "استعد القراءة"
  ])}</h2><p>${t(challenge.task)}</p>${code(challenge.command)}
    <nav class="path-links">${t([
    "Recommended tools",
    "الأدوات المقترحة"
  ])} ${link("inside/ghidra", "Ghidra")} ${link("inside/gdb", "GDB")} <bdi>radare2 · Python 3</bdi></nav></section>
    <section><h2>${t([
    "Optional hints",
    "تلميحات اختيارية"
  ])}</h2>${challenge.hints.map((p, i)=>`<details><summary>${t([
      "Hint",
      "تلميح"
    ])} 0${i + 1}</summary><p>${t(p)}</p></details>`).join("")}</section>
    </div><aside><section class="pulse-check" data-offline><h2>${t([
    "Offline challenge",
    "تحدٍّ دون اتصال"
  ])}</h2>
    <p>${t([
    "Keep the printed flag private. Skip any submission step in the archive. This alpha cannot verify flags, award points or unlock solutions.",
    "احتفظ بالعَلَم المطبوع لنفسك وتجاوز أي خطوة إرسال داخل الحزمة. لا تتيح هذه النسخة التحقّق من الأعلام أو منح النقاط أو فتح الحلول."
  ])}</p></section>
    <section class="pulse-study"><h2>${t([
    "Related study",
    "دراسة مرتبطة"
  ])}</h2>${link("inside/" + partners[id], t(labs[partners[id]].title) + " · CWE-" + classes[id])} ${link("inside/library?view=" + partners[id], t([
    "Research library",
    "مكتبة البحث"
  ]))}</section>
    </aside></div>`;
}
export function pulseView(id, lang, progress) {
  const t = copy(lang), item = pulse[id], guided = id === "daybreak" || id === "margin" || id === "tide" || id === "frost";
  return `<article class="pulse"><header class="pulse-top"><div class="hero"><div class="eyebrow"><i></i>${t(item.category)}</div>
    <h1>${t(item.title)}</h1><p>${t(item.brief)}</p>
    <small>${t([
    "Original RADIX software · Offline investigation only",
    "برامج راديكس الأصلية · للفحص المحلي دون اتصال فقط"
  ])}</small></div>
    ${packet(id, lang)}</header>${id === "margin" || id === "tide" || id === "frost" ? setup(id, lang) + investigation(id, lang, progress.marks.has(`inside.${id}`)) : id === "daybreak" ? lab(lang) : arena(lang, id)}
    <nav class="path-links">${guided ? link("inside/labs", t([
    "All labs",
    "كل المختبرات"
  ])) : link("inside/arena", t([
    "All challenges",
    "كل التحديات"
  ]))}</nav></article>`;
}
let meter = bright;
function mountMeter(host, lang) {
  const t = copy(lang);
  host.innerHTML = `<div class="pulse-bar"><h2>${icon("chip")}${t([
    "Reading model",
    "نموذج القراءة"
  ])}</h2>
    <small>${t([
    "Synthetic input · No execution",
    "مدخل اصطناعي · بلا تشغيل"
  ])}</small></div>
    <small>${t([
    "Enter decimal bytes from 0 to 255. Tiles show hexadecimal in file order. A crossed-out byte is discarded.",
    "أدخل البايتات بالعشري بين 0 و255. تعرض المربّعات القيم بالست عشري بترتيب الملف. يُهمَل البايت المشطوب."
  ])}</small>
    <div class="pulse-bar pulse-input">
    ${[
    "low",
    "high"
  ].map((key, i)=>`<label><bdi>+${i}</bdi> ${i ? t([
      "High byte",
      "البايت الأعلى"
    ]) : t([
      "Low byte",
      "البايت الأدنى"
    ])}
      <input type="text" dir="ltr" required inputmode="numeric" maxlength="3" value="${meter[key]}" name="${key}"></label>`).join("")}
    <button class="btn" data-sample="0">${t([
    "Control",
    "الضابطة"
  ])}</button><button class="btn" data-sample="1">${t([
    "Bright",
    "المضيئة"
  ])}</button>
    <button class="btn" data-reset>${icon("reset")}${t([
    "Reset",
    "إعادة الضبط"
  ])}</button></div>
    <div class="pulse-bar pulse-phases">${frames.map((frame, i)=>`<button class="btn" data-frame="${i}">${i + 1} · ${t(frame.title)}</button>`).join("")}</div>
    <div data-state aria-live="polite"></div>
    <div class="pulse-bar"><button class="btn" data-step="-1">${t([
    "Previous",
    "السابق"
  ])}</button><button class="btn" data-step="1">${t([
    "Next",
    "التالي"
  ])}</button></div>`;
  const low = host.querySelector("[name=low]"), high = host.querySelector("[name=high]");
  const output = host.querySelector("[data-state]");
  const parseByte = (s)=>{
    const digits = s.replace(/[٠-٩۰-۹]/g, (c)=>String(c.charCodeAt(0) & 15));
    return /^\d{1,3}$/.test(digits) && Number(digits) <= 255 ? Number(digits) : null;
  };
  function paint() {
    const lowByte = parseByte(low.value), highByte = parseByte(high.value);
    const valid = lowByte !== null && highByte !== null;
    low.setAttribute("aria-invalid", String(lowByte === null));
    high.setAttribute("aria-invalid", String(highByte === null));
    host.querySelectorAll("[data-step]").forEach((b)=>b.disabled = !valid || !(meter.step + Number(b.dataset.step) in frames));
    host.querySelectorAll("[data-frame]").forEach((b)=>{
      b.disabled = !valid;
      b.setAttribute("aria-pressed", String(Number(b.dataset.frame) === meter.step));
    });
    if (!valid) {
      output.textContent = t([
        "Enter whole bytes from 0 to 255.",
        "أدخل أعداداً صحيحة من 0 إلى 255."
      ]);
      return;
    }
    meter = {
      low: lowByte,
      high: highByte,
      step: meter.step
    };
    const { reading, branches } = meterState(meter), frame = frames[meter.step];
    output.innerHTML = `<div class="pulse-decode"><bdi>${t([
      "File bytes",
      "بايتات الملف"
    ])}</bdi>
      <code dir="ltr">${byte(meter.low)} ${byte(meter.high)}</code><bdi dir="ltr">${meter.low} + 256 × ${meter.high} = <strong>${reading}</strong></bdi></div>
      <div class="pulse-lanes">${branches.map(({ dropped, value, label }, i)=>`<div>
        <strong>${i ? t([
        "Corrected",
        "المصحّحة"
      ]) : t([
        "Original",
        "الأصلية"
      ])}</strong>
        <code dir="ltr">${escape(frame.code[i])}</code>
        <div class="pulse-word" dir="ltr"><b>${byte(meter.low)}</b>${dropped ? `<s aria-label="${t([
        "Discarded",
        "مُهمَل"
      ])}">${byte(meter.high)}</s>` : `<b>${byte(meter.high)}</b>`}
        <span>→ ${value}</span>${label ? `<strong>${label}</strong>` : ""}</div>
      </div>`).join("")}</div>
      <p>${t(frame.note)}</p>`;
  }
  host.oninput = ()=>{
    paint();
  };
  host.onclick = (e)=>{
    const b = e.target.closest("button");
    if (!b) return;
    if (b.hasAttribute("data-reset") || b.dataset.sample !== undefined) {
      meter = {
        ...bright,
        high: Number(b.dataset.sample ?? 1),
        step: b.hasAttribute("data-reset") ? 0 : meter.step
      };
      low.value = String(meter.low);
      high.value = String(meter.high);
    } else {
      meter = {
        ...meter,
        step: b.dataset.frame !== undefined ? Number(b.dataset.frame) : meter.step + Number(b.dataset.step)
      };
    }
    paint();
  };
  paint();
}
const notebooks = new Map();
function mountNotebook(host, lang, id = "daybreak") {
  const notes = notebooks.get(id) ?? notebook.map(()=>"");
  notebooks.set(id, notes);
  host.querySelectorAll("textarea").forEach((area, i)=>{
    area.value = notes[i];
    area.oninput = ()=>notes[i] = area.value;
  });
  host.querySelector(".pulse-notes button").onclick = ()=>{
    const report = [
      "RADIX · " + translate(lang, pulse[id].title),
      id + ".zip · SHA-256 " + pulse[id].digest,
      translate(lang, [
        "Learner observations · Self-review",
        "مشاهدات المتعلّم · مراجعة ذاتية"
      ]),
      ...notebook.map((label, i)=>translate(lang, label) + "\n" + notes[i])
    ].join("\n\n");
    const a = document.createElement("a");
    a.download = "radix-" + id + ".txt";
    a.href = URL.createObjectURL(new Blob([
      report
    ], {
      type: "text/plain;charset=utf-8"
    }));
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
  };
}
export function mountPulse(root, id, lang, progress) {
  const t = copy(lang), host = root.querySelector(".pulse");
  if (host.querySelector("[data-offline]")) return;
  const form = host.querySelector("form"), status = form.querySelector("[role=status]");
  const button = form.querySelector("button");
  const problem = t([
    "Progress is only available in this tab.",
    "التقدّم متاح في علامة التبويب هذه فقط."
  ]);
  form.oninput = ()=>status.textContent = "";
  if (id === "margin" || id === "tide" || id === "frost") {
    mountNotebook(host, lang, id);
    const d = investigations[id];
    form.onsubmit = (e)=>{
      e.preventDefault();
      const correct = form.querySelector("select").value === d.choices[d.correct];
      if (correct) progress.mark(`inside.${id}`);
      status.textContent = correct ? t([
        "Correct",
        "صحيح"
      ]) + (progress.available ? "" : " " + problem) : t(id === "frost" ? [
        "Interpret 80 first as 128 and then as −128. Compare each with 100.",
        "اقرأ 80 أولاً كقيمة 128 ثم كقيمة ‎−128 وقارن كلّاً منهما مع 100."
      ] : id === "margin" ? [
        "Zero bytes fit in zero remaining space. Check equality.",
        "يتّسع المتبقي الصفري لطلب صفر بايت. افحص التساوي."
      ] : [
        "Discard the missing byte and use integer division.",
        "استبعد البايت المفقود واستخدم القسمة الصحيحة."
      ]);
    };
  } else if (id === "daybreak") {
    mountNotebook(host, lang);
    mountMeter(host.querySelector(".pulse-model"), lang);
    const select = form.querySelector("select");
    if (progress.marks.has("inside.daybreak")) {
      status.textContent = t([
        "Prediction verified",
        "تمّ التحقّق من التوقّع"
      ]);
    }
    form.onsubmit = (e)=>{
      e.preventDefault();
      const { branches } = meterState({
        low: 200,
        high: 1,
        step: 2
      });
      if (select.value !== branches.map((b)=>b.label).join(" / ")) {
        status.textContent = t([
          "Compare 200 itself with the first value above it. The rule uses a strict greater-than test.",
          "قارن 200 بأول عدد يفوقه. الشرط هو أكبر من حصراً."
        ]);
        return;
      }
      progress.mark("inside.daybreak");
      status.textContent = t([
        "Correct. The original compares 200, while the repair compares 456.",
        "صحيح. تقارن الأصلية 200 والمصحّحة 456."
      ]) + (progress.available ? "" : " " + problem);
    };
  }
}
