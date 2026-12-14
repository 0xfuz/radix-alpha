import { categories, directory } from "../education/inside/directory.js";
import { toolPages } from "../education/inside/catalog.js";
import { translate } from "../i18n/locale.js";
import { escape } from "../design/ui.js";
export function directoryView(lang) {
  const text = (copy)=>escape(translate(lang, copy));
  const t = (en, ar)=>text([
      en,
      ar
    ]);
  return '<div class="hero"><div class="eyebrow">RADIX ARSENAL</div><h1>' + t("Research tool directory", "دليل أدوات البحث") + "</h1><p>" + t("Choose a task to find a tool, see what it can show and learn how to check the result. Use your own tools with RADIX samples in an isolated local environment.", "اختر المهمّة لتجد الأداة المناسبة وتعرف ما تكشفه وكيف تتحقّق من النتيجة. استخدم أدواتك مع عيّنات راديكس في بيئة محلية معزولة.") + '</p></div><section class="tool-directory"><div class="directory-filter"><label>' + t("Find a tool", "ابحث عن أداة") + '<input type="search" autocomplete="off" dir="auto" placeholder="' + t("Name or task", "الاسم أو المهمة") + '"></label><label>' + t("Category", "الفئة") + '<select><option value="">' + t("All tools", "كل الأدوات") + "</option>" + Object.entries(categories).map(([key, name])=>'<option value="' + key + '">' + text(name) + "</option>").join("") + '</select></label><button class="btn" type="button">' + t("Clear filters", "أزل التصفية") + "</button></div>" + '<p role="status"></p><div class="tool-index">' + toolPages.map((p)=>{
    const { category, task } = directory[p.id];
    return '<div class="directory-row" data-tool="' + p.id + '"><a href="#inside/' + p.id + '"><bdi>' + escape(p.title) + "</bdi></a><small>" + text(categories[category]) + "</small><span>" + text(task) + "</span></div>";
  }).join("") + '</div></section><nav class="path-links"><a href="#arsenal/accumulator">' + t("Inspect the RDX1 capture", "افحص لقطة RDX1") + "</a></nav>";
}
export function mountDirectory(host, lang) {
  const input = host.querySelector("input"), select = host.querySelector("select");
  const rows = host.querySelectorAll("[data-tool]");
  const saved = history.state?.directory;
  input.value = typeof saved?.q === "string" ? saved.q : "";
  select.value = Object.hasOwn(categories, saved?.category) ? saved.category : "";
  const normalize = (s)=>s.toLowerCase().replace(/[\u064b-\u065f]/g, "").trim();
  function filter() {
    const query = normalize(input.value);
    let found = 0;
    for (const row of rows){
      const id = row.dataset.tool, { category, task } = directory[id];
      row.hidden = !!(select.value && select.value !== category) || !normalize([
        id,
        row.textContent,
        ...task,
        ...categories[category]
      ].join(" ")).includes(query);
      if (!row.hidden) found++;
    }
    host.querySelector('[role="status"]').textContent = found ? (lang === "ar" ? "عدد النتائج " : "Results ") + found : translate(lang, [
      "No matching tools. Try a different task or clear the filters.",
      "لا توجد أداة مطابقة. جرّب مهمة أخرى أو أزل التصفية."
    ]);
  }
  function update() {
    filter();
    history.replaceState({
      ...history.state,
      directory: {
        q: input.value,
        category: select.value
      }
    }, "");
  }
  input.oninput = select.onchange = update;
  host.querySelector("button").onclick = ()=>{
    input.value = select.value = "";
    update();
    input.focus();
  };
  filter();
}
