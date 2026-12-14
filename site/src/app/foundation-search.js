import { programs } from "../education/foundation/field-programs.js";
import { simulations } from "../education/simulations.js";
import { topicHref, topicList } from "../education/foundation/tutorials.js";
import { cReadings } from "../education/foundation/c-course.js";
import { briefs as projects } from "../education/foundation/course-projects.js";
import { pulse } from "../education/inside/pulse.js";
import { flowIds, investigations } from "../education/inside/flow.js";
import { advisory, resources } from "../education/inside/library.js";
import { pages } from "../education/reader/catalog.js";
import { studies } from "../education/reader/studies.js";
import { programmingById } from "../education/inside/fundamentals.js";
import { workshopById } from "../education/inside/progression.js";
import { toolById, units } from "../education/inside/catalog.js";
import { readings as chapter } from "../education/foundation/python-course.js";
import { chapterRoute } from "../education/foundation/chapter.js";
import { translate } from "../i18n/locale.js";
import { escape } from "../design/ui.js";
export function mountSearch(host, lang) {
  const entries = [
    ...Object.entries(pulse).map(([id, { title }])=>({
        href: "#inside/" + id,
        title
      })),
    {
      href: "#inside/daybreak",
      title: [
        "CWE-197 · Numeric truncation · CVE-2009-0231",
        "CWE-197 · البتر العددي · CVE-2009-0231"
      ]
    },
    ...flowIds.map((id)=>({
        href: "#inside/" + id,
        title: investigations[id].title
      })),
    ...simulations.map((s)=>({
        href: s.url,
        title: [
          "Core · " + s.name[0],
          "محاكاة · " + s.name[1]
        ]
      })),
    ...Array.from(programs, ([id, p])=>({
        href: (p.course === "assembly" ? "#inside/" + id : "#academy/" + p.course + "/" + id) + "?view=program",
        title: p.name
      })),
    {
      href: "#inside/library?view=frost",
      title: [
        "CWE-195 · CVE-2025-27363 · Signed conversion",
        "CWE-195 · CVE-2025-27363 · تحويل الإشارة"
      ]
    },
    {
      href: "#inside/library?view=margin",
      title: [
        "CWE-193 · CVE-2002-1745 · Off by one",
        "CWE-193 · CVE-2002-1745 · خطأ بمقدار واحد"
      ]
    },
    {
      href: "#inside/library?view=tide",
      title: [
        "CWE-369 · CVE-2007-2237 · Division by zero",
        "CWE-369 · CVE-2007-2237 · القسمة على صفر"
      ]
    },
    ...resources.map(({ title })=>({
        href: "#inside/library",
        title
      })),
    {
      href: "#inside/library",
      title: advisory.title
    },
    {
      href: "#inside/library",
      title: [
        "CVE-2022-0778 · CWE-835",
        "CVE-2022-0778 · CWE-835"
      ]
    },
    ...Object.entries(projects).map(([id, p])=>({
        href: chapterRoute(id) + "?view=project",
        title: p.title
      })),
    ...[
      ...chapter,
      ...cReadings
    ].map((r)=>({
        href: chapterRoute(r.id),
        title: r.title
      })),
    ...Array.from(pages.values(), (r)=>({
        href: "#inside/" + r.entry.id,
        title: r.entry.title
      })),
    ...studies.map((r)=>({
        href: "#inside/" + r.id,
        title: r.term
      })),
    ...[
      ...units,
      ...programmingById.values(),
      ...workshopById.values()
    ].map((r)=>({
        href: "#inside/" + r.id,
        title: r.title
      })),
    ...Array.from(toolById.values(), (t)=>({
        href: "#inside/" + t.id,
        title: [
          t.title,
          t.title
        ]
      })),
    ...[
      [
        "core",
        "Core",
        "المحاكيات"
      ],
      [
        "academy",
        "Academy",
        "الأكاديمية"
      ],
      [
        "academy/python",
        "Python chapters",
        "فصول بايثون"
      ],
      [
        "academy/c",
        "C chapters",
        "فصول لغة C"
      ],
      [
        "academy/assembly",
        "x86-64 Assembly chapters",
        "فصول لغة التجميع"
      ],
      [
        "ide",
        "IDE",
        "محرّر الشيفرة"
      ],
      [
        "inside/tools",
        "Arsenal",
        "الأدوات"
      ],
      [
        "inside/library",
        "Research library",
        "مكتبة البحث"
      ],
      [
        "inside/labs",
        "Labs",
        "المختبرات"
      ],
      [
        "inside/arena",
        "Arena",
        "التحديات"
      ]
    ].map(([id, en, ar])=>({
        href: "#" + id,
        title: [
          en,
          ar
        ]
      }))
  ];
  const aliases = new Map([
    "python",
    "c",
    "assembly"
  ].flatMap((course)=>topicList(course).map((t)=>[
        topicHref(course, t.id),
        t.title
      ])));
  const input = host.querySelector("input"), list = host.querySelector("ul"), status = host.querySelector("[role=status]");
  const previous = history.state?.search;
  if (typeof previous === "string") input.value = previous;
  input.oninput = ()=>{
    if (history.state?.search !== input.value) {
      history.replaceState({
        ...history.state,
        search: input.value
      }, "");
    }
    const q = input.value.trim().toLocaleLowerCase();
    const hits = q ? entries.filter((e)=>[
        ...e.title,
        ...aliases.get(e.href) ?? []
      ].some((s)=>s.toLocaleLowerCase().includes(q))) : [];
    list.innerHTML = hits.map((e)=>'<li><a href="' + e.href + '">' + escape(translate(lang, e.title)) + "</a></li>").join("");
    status.textContent = q ? lang === "en" ? hits.length + " results" : "عدد النتائج " + hits.length : "";
  };
  if (input.value) input.dispatchEvent(new Event("input"));
  input.focus({
    preventScroll: true
  });
}
