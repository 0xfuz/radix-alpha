import { cParts } from "../education/foundation/c-course.js";
import { briefs as projects } from "../education/foundation/course-projects.js";
import { levels, parts } from "../education/foundation/python-course.js";
import { routeFor, systems } from "../education/foundation/systems.js";
import { chapterRoute } from "../education/foundation/chapter.js";
import { escape } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
export function chapters(language, lang, read, resume, earlier = false) {
  const c = (p)=>escape(translate(lang, p));
  const py = language === "python";
  const groups = py ? parts : language === "c" && !earlier ? cParts : systems[language];
  const link = (id, title, url)=>'<a href="' + escape(url) + '">' + c(title) + (read(id) ? " ✓" : "") + "</a>";
  const stages = levels.map(()=>({
      titles: [],
      body: "",
      ids: new Set()
    }));
  groups.forEach((group, i)=>{
    const stage = stages["level" in group ? group.level : i];
    stage.titles.push(c(group.title));
    if ("items" in group) {
      if (stage.titles.length > 1) {
        stage.body += "<h3>" + c(group.title) + "</h3>";
      }
      for (const r of group.items){
        stage.ids.add(r.id);
        stage.body += link(r.id, r.title, chapterRoute(r.id));
        const project = projects[r.id];
        if (project) {
          stage.body += '<a class="chapter-work" href="' + chapterRoute(r.id) + '?view=project">' + c([
            "Project · ",
            "مشروع · "
          ]) + c(project.title) + "</a>";
        }
      }
    } else {
      stage.body += "<p>" + c(group.intro) + "</p>";
      for (const t of group.topics){
        stage.body += "<h3>" + c(t.title) + "</h3>";
        for (const e of t.lessons){
          if (e.route?.startsWith("learn-")) stage.ids.add(e.route);
          stage.body += e.route ? link(e.route, e.title, routeFor(e.route)) : c(e.title);
        }
      }
    }
  });
  return '<div class="chapters">' + stages.map(({ titles, ids, body }, i)=>{
    const selected = resume ? ids.has(resume) : i === 0;
    const progress = ids.size ? ' · <bdi dir="ltr">' + [
      ...ids
    ].filter(read).length + " / " + ids.size + "</bdi>" : "";
    return "<details" + (selected ? " open" : "") + "><summary><small>" + c([
      "Level",
      "المستوى"
    ]) + " " + (i + 1) + " · " + c(levels[i]) + "</small>" + titles.join(" · ") + progress + "</summary>" + body + "</details>";
  }).join("") + "</div>";
}
