import { topicHref, topicList, tutorials } from "../education/foundation/tutorials.js";
import { translate } from "../i18n/locale.js";
import { escape } from "../design/ui.js";
const names = {
  python: [
    "Python Tutorial",
    "دروس بايثون"
  ],
  c: [
    "C Tutorial",
    "دروس لغة C"
  ],
  assembly: [
    "x86-64 Tutorial",
    "دروس تجميع x86-64"
  ]
};
export function tutorialNav(course, lang, read, current, project) {
  const c = (v)=>escape(translate(lang, v));
  const list = topicList(course);
  const count = list.filter((t)=>read(t.id)).length;
  const filter = c([
    "Find a topic",
    "ابحث عن موضوع"
  ]);
  const topics = tutorials[course].map((g, index)=>{
    const links = g.topics.map((t)=>{
      const chosen = t.id === current;
      return '<li data-terms="' + escape(t.title.join(" ")) + '"><a href="' + topicHref(course, t.id) + '"' + (chosen ? ' aria-current="page"' : "") + ">" + c(t.title) + (read(t.id) ? ' <span aria-label="' + c([
        "Read",
        "مقروء"
      ]) + '">✓</span>' : "") + "</a>" + (chosen && project ? '<a class="chapter-work" href="' + topicHref(course, t.id) + '?view=project">' + c([
        "Project · ",
        "مشروع · "
      ]) + c(project) + "</a>" : "") + "</li>";
    }).join("");
    const groupId = "topics-" + course + "-" + index;
    return '<section data-category="' + escape(g.category.join(" ")) + '"><h3><button type="button" aria-controls="' + groupId + '" aria-expanded="true">' + c(g.category) + '</button></h3><ol id="' + groupId + '">' + links + "</ol></section>";
  }).join("");
  return '<details class="f-map tutorial-map" data-language=' + course + " open><summary>" + c(names[course]) + '</summary><div><div class="tutorial-tools"><div><a href="#academy/' + course + '">' + c([
    "Topic directory",
    "فهرس الموضوعات"
  ]) + '</a><small><bdi dir="ltr">' + count + " / " + list.length + "</bdi> " + c([
    "read",
    "مقروء"
  ]) + '</small></div><input type="search" aria-label="' + filter + '" placeholder="' + filter + '"></div><nav class="chapters" aria-label="' + c(names[course]) + '">' + topics + '<p role="status" hidden>' + c([
    "No matching topics",
    "لا توجد موضوعات مطابقة"
  ]) + '</p></nav><a class="book-link" href="#academy/' + course + '/roadmap">' + c([
    "Learning roadmap",
    "خارطة التعلّم"
  ]) + "</a></div></details>";
}
export function adjacent(course, id, lang) {
  const all = topicList(course), i = all.findIndex((t)=>t.id === id);
  if (i < 0) return;
  const c = (v)=>escape(translate(lang, v));
  const link = (step)=>{
    const topic = all[i + step];
    const dest = topic ? topicHref(course, topic.id) : "#academy/" + course + (step === 1 ? "/roadmap" : "");
    const label = step === -1 ? c([
      "Previous",
      "السابق"
    ]) : topic ? c([
      "Next lesson",
      "الدرس التالي"
    ]) : c([
      "Learning roadmap",
      "خارطة التعلّم"
    ]);
    return '<a rel="' + (step === 1 ? "next" : "prev") + '" class="' + (step === 1 ? "f-button" : "") + '" href="' + dest + '">' + label + (topic ? " · " + c(topic.title) : "") + "</a>";
  };
  return '<nav class="tutorial-pager">' + link(-1) + link(1) + "</nav>";
}
function normalized(s) {
  return s.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase().trim();
}
export function mountTutorial(root) {
  const map = root.querySelector(".tutorial-map");
  if (!map) return;
  const media = matchMedia("(max-width:1000px)");
  const mobile = media.matches;
  const key = "radix-alpha.foundation.contents." + (mobile ? "mobile" : "desktop");
  const overview = !!root.querySelector(".tutorial-intro");
  let open = !mobile;
  try {
    open = localStorage.getItem(key) ? localStorage.getItem(key) === "open" : open;
  } catch  {}
  map.open = overview ? !mobile : open;
  const rail = map.querySelector(".chapters");
  const scope = "radix-alpha.tutorial." + map.dataset.language + (mobile ? ".mobile" : ".desktop");
  const input = map.querySelector("input");
  const groups = Array.from(rail.querySelectorAll("section"), (section)=>{
    const button = section.querySelector("button"), list = section.querySelector("ol");
    const name = scope + "." + list.id;
    const active = !!list.querySelector("[aria-current]");
    let folded = false;
    try {
      folded = !active && localStorage.getItem(name) === "closed";
    } catch  {}
    const expand = (open)=>{
      button.setAttribute("aria-expanded", String(open));
      list.hidden = !open;
    };
    expand(!folded);
    button.onclick = ()=>{
      const open = !!list.hidden;
      expand(open);
      if (!input.value.trim()) {
        folded = !open;
        try {
          localStorage.setItem(name, open ? "open" : "closed");
        } catch  {}
      }
    };
    const terms = normalized(section.dataset.category);
    const rows = Array.from(list.querySelectorAll("li"), (item)=>({
        item,
        text: normalized(item.dataset.terms)
      }));
    return (q)=>{
      let found = false;
      for (const { item, text } of rows){
        item.hidden = !!q && !terms.includes(q) && !text.includes(q);
        if (!item.hidden) found = true;
      }
      section.hidden = !found;
      expand(q ? found : active || !folded);
      return found;
    };
  });
  let scroll = 0;
  try {
    scroll = Number(sessionStorage.getItem(scope)) || 0;
  } catch  {}
  function remember() {
    if (rail.isConnected && map?.open && !input.value.trim()) {
      scroll = rail.scrollTop;
      try {
        sessionStorage.setItem(scope, String(scroll));
      } catch  {}
    }
  }
  rail.onscroll = remember;
  function restore() {
    if (!map?.open) return;
    rail.scrollTop = scroll;
    reveal();
  }
  function reveal() {
    if (!map?.open) return;
    const active = map.querySelector("[aria-current]");
    if (!active || !active.getClientRects().length) return;
    const y = active.getBoundingClientRect().top - rail.getBoundingClientRect().top;
    if (y + active.offsetHeight > rail.clientHeight || y < 0) {
      rail.scrollTop += y - rail.clientHeight * .45;
    }
  }
  restore();
  document.fonts.ready.then(()=>{
    if (rail.isConnected) reveal();
  });
  map.ontoggle = ()=>{
    if (!map.isConnected) return;
    if (!overview) {
      try {
        localStorage.setItem(key, map.open ? "open" : "closed");
      } catch  {}
    }
    restore();
  };
  map.addEventListener("click", (e)=>{
    if (e.target.closest("a")) remember();
    if (media.matches && e.target.closest("a")) {
      map.open = false;
      try {
        localStorage.setItem(key, "closed");
      } catch  {}
    }
  });
  input.oninput = ()=>{
    const query = normalized(input.value);
    const found = groups.map((filter)=>filter(query)).some(Boolean);
    rail.querySelector("[role=status]").hidden = found;
    if (query) rail.scrollTop = 0;
    else restore();
  };
}
