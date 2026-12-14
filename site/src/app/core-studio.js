import { translate } from "../i18n/locale.js";
import { escape, icon } from "../design/ui.js";
import { limits, sceneState } from "../simulation/studio.js";
import { planar, studio, teaching } from "../education/simulations.js";
import { byteCamera, cameraControls } from "./textbook/byte-camera.js";
export function studioView(id, lang, embedded = false) {
  const c = (p)=>escape(translate(lang, p)), d = teaching[id], meta = studio[id], depth = !planar(id);
  const [min, max, start] = limits[id];
  return `<article class="core-studio" data-studio="${id}"><div class="hero"><div class="eyebrow">RADIX CORE · ${planar(id) ? "2D" : "3D"}</div><${embedded ? "h3" : "h1"}>${c(meta.title)}</${embedded ? "h3" : "h1"}><p>${c(d.intro)}</p></div>
 <div class="studio-tune"><label>${c(d.input)} <input dir="ltr" type="range" min="${min}" max="${max}" value="${start}"><output></output></label>
 <label><input type="checkbox"> ${c(d.alternate)}</label>
 ${depth ? `<button class="btn" data-flat aria-pressed="false">${c([
    "Flat view",
    "عرض مسطّح"
  ])}</button>` : ""}</div>
 <div class="studio-body"><section class="cm-deck"><div class="studio-space ${id}" dir="ltr"><div class="studio-world">${d.inspect.map((_, i)=>`<button data-part="${i}"><b></b><span></span></button>`).join("")}</div></div>
 ${id === "image" ? '<div class="studio-bytes" dir="ltr"></div>' : ""}
 ${depth ? cameraControls(lang) : ""}<div class="studio-inspect" aria-live="polite"></div></section>
 <section><small>${c(id === "handover" || id === "signedness" ? [
    "Model · Intel syntax",
    "نموذج · صياغة Intel"
  ] : [
    "Model · Pseudocode",
    "نموذج · شيفرة وصفية"
  ])}</small><ol dir="ltr"></ol><p data-story aria-live="polite"></p>
 <div class="studio-actions">${[
    [
      "Previous",
      "السابق"
    ],
    [
      "Next",
      "التالي"
    ],
    [
      "Reset",
      "إعادة الضبط"
    ]
  ].map((pair, i)=>`<button class="btn" data-move="${i}">${c(pair)}</button>`).join("")}</div>
 <p>${c(d.question)}</p></section></div>
 <nav class="path-links"><a href="#core">${icon("core")} Core</a><a href="${meta.lesson}">${c([
    "Related lesson or lab",
    "الدرس أو المختبر المرتبط"
  ])}</a><a href="#${d.related}">${c([
    "Continue the investigation",
    "تابع التحقيق"
  ])}</a></nav></article>`;
}
export function mountStudioScene(root, id, lang) {
  const c = (p)=>escape(translate(lang, p)), d = teaching[id];
  const host = root.querySelector(".core-studio"), deck = host.querySelector(".cm-deck");
  const slider = host.querySelector("input[type=range]"), check = host.querySelector("input[type=checkbox]"), flat = host.querySelector("[data-flat]");
  const moves = host.querySelectorAll("[data-move]"), parts = host.querySelectorAll("[data-part]");
  const bytePanel = host.querySelector(".studio-bytes");
  const camera = byteCamera(host);
  const world = host.querySelector(".studio-world");
  const saved = history.state?.scenes?.[id];
  let i = saved?.i ?? 0, selected = saved?.selected ?? sceneState(id, i, slider.valueAsNumber, check.checked).focus;
  if (saved) {
    slider.value = saved.n;
    check.checked = saved.alternate;
    deck.classList.toggle("flat", saved.flat);
    deck.querySelectorAll("[data-camera]").forEach((e, j)=>e.value = saved.camera[j]);
  }
  function draw() {
    const n = slider.valueAsNumber, state = sceneState(id, i, n, check.checked);
    world.classList.toggle("alternate", check.checked);
    world.dataset.step = String(i);
    world.style.setProperty("--amount", String(n));
    if (state.translation) {
      world.style.setProperty("--lane", String(state.translation.lane));
      world.style.setProperty("--frame", String(state.translation.frame));
    }
    camera();
    flat?.setAttribute("aria-pressed", String(deck.classList.contains("flat")));
    const localized = (s)=>lang === "en" ? s : ({
        SLOT: "الموضع",
        REF: "المرجع",
        HEAP: "الكومة",
        CHECK: "الفحص",
        pending: "انتظار",
        reject: "رفض",
        assert: "فشل التوكيد",
        pass: "نجاح",
        seed: "البذرة",
        mutate: "تغيير",
        classify: "تصنيف",
        replay: "إعادة",
        stack: "المكدّس",
        gap: "فجوة",
        mean: "متوسط",
        count: "عدد",
        input: "مدخل",
        used: "مستخدم",
        room: "متاح",
        need: "طلب"
      })[s] ?? s;
    host.querySelector("output").textContent = id === "permissions" ? [
      "R",
      "W",
      "X"
    ][n] : String(n);
    parts.forEach((button, j)=>{
      const p = state.parts[j];
      button.querySelector("b").textContent = localized(p.name);
      button.querySelector("span").textContent = localized(p.value);
      button.setAttribute("aria-pressed", String(selected === j));
      button.classList.toggle("lit", p.active);
      button.classList.toggle("current", state.focus === j);
    });
    if (bytePanel && state.bytes) {
      bytePanel.innerHTML = state.bytes.map((cell, j)=>`<button aria-label="${cell.address} · ${cell.value}" title="${cell.address}" data-byte="${j}" aria-pressed="${selected === cell.part}"><small>+${j}</small><b>${cell.value}</b></button>`).join("");
      bytePanel.querySelectorAll("button").forEach((b, j)=>b.onclick = ()=>{
          selected = state.bytes[j].part;
          draw();
          bytePanel.querySelectorAll("button")[j].focus({
            preventScroll: true
          });
        });
    }
    const chosen = state.parts[selected];
    host.querySelector(".studio-inspect").innerHTML = `<bdi dir="ltr">${escape(chosen.detail)}</bdi><p>${c(d.inspect[selected])}</p>`;
    if (bytePanel) {
      host.querySelector(".studio-inspect").innerHTML += `<small>${c([
        "RW · Example bytes in hex. Dashes mark pending writes. Select a byte to inspect its region.",
        "RW · بايتات توضيحية بالست عشري. تشير الشرطة إلى كتابة معلّقة. اختر بايتاً لفحص منطقته."
      ])}</small>`;
    }
    host.querySelector("ol").innerHTML = state.code.map((s, j)=>`<li ${j === i ? 'aria-current="step"' : ""}>${escape(s)}</li>`).join("");
    host.querySelector("[data-story]").innerHTML = `<strong><bdi dir="ltr">${i + 1} / 4 · ${escape(localized(state.verdict))}</bdi></strong><br>${c(d.notes[i])}`;
    moves[0].disabled = i === 0;
    moves[1].disabled = i === 3;
    const scene = {
      i,
      selected,
      n,
      alternate: check.checked,
      flat: deck.classList.contains("flat"),
      camera: Array.from(deck.querySelectorAll("[data-camera]"), (e)=>e.value)
    };
    history.replaceState({
      ...history.state,
      scenes: {
        ...history.state?.scenes,
        [id]: scene
      }
    }, "");
  }
  slider.oninput = check.onchange = ()=>{
    selected = sceneState(id, i, slider.valueAsNumber, check.checked).focus;
    draw();
  };
  deck.addEventListener("input", draw);
  if (flat) {
    flat.onclick = ()=>{
      deck.classList.toggle("flat");
      draw();
    };
  }
  parts.forEach((b, j)=>b.onclick = ()=>{
      selected = j;
      draw();
    });
  moves.forEach((b, j)=>b.onclick = ()=>{
      if (j === 2) {
        i = 0;
        slider.value = slider.defaultValue;
        check.checked = false;
        deck.classList.remove("flat");
        camera(true);
      } else i += j === 1 ? 1 : -1;
      selected = sceneState(id, i, slider.valueAsNumber, check.checked).focus;
      draw();
    });
  draw();
}
export function embedScene(id, lang) {
  return '<details class="atlas-embed"><summary>Core · ' + escape(translate(lang, studio[id].title)) + "</summary>" + studioView(id, lang, true) + "</details>";
}
