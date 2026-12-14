import { embedScene } from "./core-studio.js";
import { controls } from "../education/inside/research.js";
const workshop = {
  "binding-review": "sections",
  format: "stride",
  ownership: "paging",
  "campaign-review": "mutations"
};
import { escape, icon } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
import { ctfs, labs, levels, practice } from "../education/inside/research.js";
import { isolation, pulse } from "../education/inside/pulse.js";
export function filters(lang, options, core = false) {
  const t = (en, ar)=>lang === "ar" ? ar : en;
  return `<div class="shelf-controls"><label>${icon("search")}<input type="search" autocomplete="off" dir="auto" aria-label="${t("Search", "بحث")}" placeholder="${core ? t("Search simulations or topics", "ابحث عن محاكاة أو موضوع") : t("Search titles or categories", "ابحث في العناوين والفئات")}"></label><select aria-label="${core ? t("Category", "الفئة") : t("Difficulty", "الصعوبة")}"><option value="">${core ? t("All categories", "جميع الفئات") : t("All difficulties", "جميع المستويات")}</option>${Object.entries(options).map(([id, p])=>`<option value="${id}">${escape(translate(lang, p))}</option>`).join("")}</select><button class="btn" type="button">${t("Clear", "مسح")}</button><span role="status"></span></div>`;
}
export function mountCatalog(host, lang) {
  const bar = host.querySelector(".shelf-controls"), field = bar.querySelector("input"), filter = bar.querySelector("select");
  const saved = history.state?.shelf;
  if (saved) {
    field.value = saved.q;
    filter.value = saved.category;
  }
  const normalize = (s)=>s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
  function update() {
    const q = normalize(field.value);
    let count = 0;
    for (const card of host.querySelectorAll("[data-search]")){
      card.hidden = !!filter.value && filter.value !== card.dataset.group || !normalize(card.dataset.search).includes(q);
      if (!card.hidden) count++;
    }
    for (const group of host.querySelectorAll("[data-collection]"))group.hidden = !group.querySelector("[data-search]:not([hidden])");
    const challenges = host.querySelectorAll(".shelf-card:not([hidden])").length;
    const exercises = count - challenges;
    const arena = host.querySelector("[data-collection]");
    bar.querySelector("span").textContent = arena && count ? lang === "ar" ? "التحديات " + challenges + " · التمارين " + exercises : challenges + (challenges === 1 ? " challenge" : " challenges") + " · " + exercises + (exercises === 1 ? " exercise" : " exercises") : count ? lang === "ar" ? "النتائج " + count : count + (count === 1 ? " result" : " results") : lang === "ar" ? "لا نتائج. جرّب مسح التصفية." : "No results. Try clearing filters.";
    history.replaceState({
      ...history.state,
      shelf: {
        q: field.value,
        category: filter.value
      }
    }, "");
  }
  field.oninput = filter.onchange = update;
  bar.querySelector("button").onclick = ()=>{
    field.value = filter.value = "";
    update();
    field.focus();
  };
  update();
}
const visited = new Set();
export function rememberStudy(id) {
  if (!Object.hasOwn(labs, id) && !ctfs.some((c)=>c.id === id)) return;
  visited.add(id);
  try {
    localStorage.setItem("radix-alpha.started." + id, "1");
  } catch  {}
}
function started(id) {
  try {
    return visited.has(id) || localStorage.getItem("radix-alpha.started." + id) === "1";
  } catch  {
    return visited.has(id);
  }
}
function cover(id) {
  const bars = (values, x = 60)=>values.map((h, i)=>`<rect x="${x + 36 * i}" y="${98 - h}" width="20" height="${h}" class="${i % 3 === 1 ? "lit" : "slate"}"/>`).join("");
  const graphic = {
    margin: Array.from({
      length: 12
    }, (_, i)=>'<rect x="' + (46 + i * 26) + '" y="43" width="22" height="38" class="' + (i < 5 ? 'slate' : 'lit') + '"/>').join("") + '<text x="55" y="32">05</text><text x="190" y="32">07</text>',
    frost: '<path d="M45 60H355M200 18V100" stroke-dasharray="3 4"/><path class="hot" d="M60 82h95l45 -22 45 -22h95"/><circle class="lit" cx="155" cy="82" r="6"/><text x="60" y="42">FF · −1</text><text x="258" y="83">255</text>',
    solstice: bars([
      22,
      67,
      34,
      40,
      60,
      22,
      50,
      64,
      33,
      23
    ], 30) + '<path class="hot" d="M25 70Q200 -10 375 70"/>',
    tide: '<path d="M40 65H360" stroke-dasharray="4 5"/><path class="hot" d="M40 65Q80 0 120 65T200 65T280 65T360 65"/><circle class="slate" cx="200" cy="65" r="15"/>',
    horizon: bars([
      30,
      55,
      16,
      55,
      30,
      40,
      55,
      14
    ]) + '<path d="M36 43H365" stroke-dasharray="6 4"/>',
    delta: [
      0,
      1,
      2,
      3,
      4,
      5,
      6
    ].map((i)=>'<path class="' + (i % 3 ? 'slate' : 'lit') + '" d="M' + (46 + i * 43) + ' 92l18 -60 18 60z"/>').join(""),
    daybreak: '<path d="M40 91H365 M40 60H365" stroke-dasharray="4 5"/><path class="hot" d="M40 84h47l17-21 20 20h32l22-62 24 64h40l20-22 20 20h78"/><circle class="lit" cx="178" cy="21" r="5"/><text x="210" y="39">0x012C → 2C</text>',
    beacon: '<path class="hot" d="M56 64H141L224 24 324 64 224 103 141 64"/><path d="M224 24V103"/>' + [
      [
        56,
        64
      ],
      [
        141,
        64
      ],
      [
        224,
        24
      ],
      [
        324,
        64
      ],
      [
        224,
        103
      ]
    ].map(([x, y], i)=>`<circle class="${i === 1 ? "lit" : "slate"}" cx="${x}" cy="${y}" r="12"/>`).join(""),
    "binding-review": '<path class="slate" d="M77 35h78v57H77z M99 23h78v57h-15V30H99z"/><path d="M90 49h52m-52 12h36m-36 12h45 M179 56h60"/><rect class="lit" x="238" y="48" width="76" height="46" rx="4"/><path class="hot" d="M255 48v-9a21 21 0 0 1 42 0v9"/><path stroke="#141a22" d="M276 63v16"/>',
    format: [
      0,
      1,
      2
    ].map((i)=>`<rect class="${i === 1 ? "lit" : "slate"}" x="55" y="${20 + i * 30}" width="44" height="21"/><text x="112" y="${36 + 30 * i}">${[
        "49 54 42 31 01 06",
        ".. .. .. .. .. ..",
        ".. .. .. .. .. .."
      ][i]}</text>`).join(""),
    ownership: '<path class="slate" d="M56 29h68v27H56z M56 76h68v27H56z M255 37h80v60h-80z"/><path d="M124 41h65l66 25" stroke-dasharray="5 6"/><path class="hot" d="M124 90h65l66-22M180 31l20 20m0-20-20 20"/><text x="269" y="73">HEAP</text>',
    "campaign-review": bars([
      25,
      45,
      60,
      79,
      64,
      52,
      42,
      29
    ]) + '<path class="hot" d="M49 38H350" stroke-dasharray="4 6"/>',
    nightfall: bars([
      19,
      74,
      51,
      58,
      22,
      81
    ], 93) + '<path d="M45 99h309 M46 69h306 M46 39h306" stroke-dasharray="4 7"/>',
    meridian: '<ellipse cx="200" cy="62" rx="143" ry="37"/><ellipse class="hot" cx="200" cy="62" rx="103" ry="49" transform="rotate(-7 200 62)"/><path d="M200 7v110M40 62h320" stroke-dasharray="6 6"/><circle class="lit" cx="105" cy="92" r="7"/><circle class="lit" cx="279" cy="22" r="7"/>'
  };
  return `<div class="shelf-cover"><svg aria-hidden="true" viewBox="0 0 400 124">${graphic[id]}</svg></div>`;
}
export function researchShelf(guided, lang, progress) {
  const t = (en, ar)=>lang === "ar" ? ar : en, c = (p)=>escape(translate(lang, p));
  const done = (id)=>progress.marks.has(id === "capture" ? "capture" : `inside.${id}`);
  const cards = guided ? Object.entries(labs).map(([id, item])=>({
      id,
      ...item
    })) : ctfs.map((x)=>({
      ...pulse[x.id],
      ...x
    }));
  return `<div class="shelf" data-shelf><div class="hero"><div class="eyebrow"><i></i>RADIX ${guided ? "LABS" : "ARENA"}</div><h1>${guided ? t("Research laboratories", "مختبرات البحث") : t("Arena challenges", "تحديات الساحة")}</h1><p>${guided ? t("Start with Daybreak or Frost. Predict a result, test the supplied files in an isolated offline environment and compare your notes with the recorded observations.", "ابدأ بمختبر الفجر أو الصقيع. توقّع النتيجة ثم اختبر الملفات المرفقة في بيئة معزولة بلا شبكة وقارن ملاحظاتك بالقياسات المسجّلة.") : t("Analyze the downloaded Linux program in an offline lab. A correct answer makes it print a flag, a line beginning with RADIX. Keep it private. Flag verification and points are disabled in this alpha.", "حلّل برنامج لينكس المُنزّل في مختبر معزول بلا شبكة. عند الإجابة الصحيحة يطبع البرنامج سطراً يبدأ بكلمة RADIX يُسمّى العَلَم (flag). احتفظ به لنفسك. التحقّق من الأعلام والنقاط معطّلان في هذه النسخة.")}</p></div>
 ${filters(lang, guided ? {
    Easy: levels.Easy,
    Medium: levels.Medium,
    Hard: levels.Hard
  } : levels)}
 <div class="shelf-grid path-list">${cards.map((item)=>{
    const { id, title, brief, kind, level } = item, lab = labs[id], solved = done(id);
    const action = guided ? started(id) || solved ? t("Continue Lab", "تابع المختبر") : t("Start Lab", "ابدأ المختبر") : t("Open challenge", "افتح التحدّي");
    return `<article class="shelf-card" data-group="${level}" data-search="${escape([
      id,
      ...title,
      ...kind,
      ...brief,
      ...lab?.prep ?? [],
      ...levels[level],
      lab?.file ?? "Linux x86-64 ELF"
    ].join(" "))}">
 ${cover(id)}<div class="shelf-body"><div class="shelf-line"><small>${c(kind)}</small><b data-level="${level}">${c(levels[level])}</b></div>
 <h2>${c(title)}</h2><p>${c(brief)}</p>
 ${"points" in item ? `<div class="shelf-line"><bdi>Linux · x86-64 · ELF</bdi><strong>${t("Offline", "دون اتصال")}</strong></div>` : `<div class="shelf-prep">${t("Recommended", "يُنصح بدراسة")} · <a href="#${lab.topic}">${c(lab.prep)}</a></div>`}
 <div class="shelf-line shelf-bottom"><span>${solved ? icon("check") + t("Completed", "مكتمل") : started(id) ? t("In progress", "قيد العمل") : t("Not started", "لم يبدأ")}</span><a class="btn primary" href="#inside/${id}">${action}${icon("arrow")}</a></div></div></article>`;
  }).join("")}</div>
 ${guided ? "" : `<section data-collection><h2>${t("Evidence practice", "تمارين تحليل الأدلّة")}</h2><p>${t("Browser checks remain available where indicated. Other exercises are for self-review.", "تعمل الفحوص المحلية حيث يشار إليها. بقية التمارين للمراجعة الذاتية.")}</p><div class="shelf-grid">${practice.map(({ id, title, brief, format, level })=>`<a class="practice-card" href="#${id === "capture" ? "arena" : "inside/" + id}" data-group="${level}" data-search="${escape([
      format,
      ...title,
      ...brief,
      ...levels[level]
    ].join(" "))}"><small>${format} · ${c(levels[level])}</small><strong>${done(id) ? "✓ " : ""}${c(title)}</strong><span>${c(brief)}</span></a>`).join("")}</div></section>`}
 </div>`;
}
export function fieldGuide(id, lang) {
  const item = labs[id];
  if (!item) return "";
  const c = (p)=>escape(translate(lang, p)), t = (en, ar)=>lang === "ar" ? ar : en;
  return `<section class="field-guide"><div class="eyebrow">${c(item.kind)} · ${c(levels[item.level])}</div><h2>${t("Investigation plan", "خطة التحقيق")}</h2>
 <p>${c(item.method)}</p><p>${id === "beacon" ? c(isolation) : t("Use only these files in an isolated offline workspace. Check the archive hash before extraction.", "استخدم هذه الملفات وحدها في مساحة معزولة بلا شبكة. افحص بصمة الحزمة قبل فكّها.")}</p>
 <a class="btn primary" download href="/radix-alpha/fixtures/${item.file}">${icon("file")}${t("Download", "نزّل")} <bdi>${item.file.split("/").pop()}</bdi></a>
 <code dir="ltr">SHA-256 ${item.digest}</code>
 <details><summary>${t("Compare with your tools", "قارن باستخدام أدواتك")}</summary><pre dir="ltr" tabindex="0">${id === "beacon" ? "sha256sum -c SHA256SUMS\n" : ""}${escape(item.command)}</pre><p>${c(item.control)}</p></details>
 <nav class="path-links"><a href="#${item.topic}">${c(item.prep)}</a><a href="#${item.model}">${t("Open model", "افتح النموذج")}</a>${id === "beacon" ? '<a href="#inside/meridian">' + t("Arena · Meridian", "الساحة · خط الزوال") + "</a>" : ""}</nav>
 ${controls[id] ? '<p><strong>' + t("Cross-check", "تحقّق إضافي") + '</strong> · ' + c(controls[id]) + '</p>' : ""}
 ${workshop[id] ? embedScene(workshop[id], lang) : ""}</section>`;
}
