import { studyTitles } from "../../education/reader/resources.js";
import { p } from "../../education/textbook/content.js";
import { extensionInfo, investigate } from "../../education/textbook/paths-model.js";
import { pages } from "../../education/reader/catalog.js";
import { escape } from "../../design/ui.js";
import { codeBox } from "./codebox.js";
export function mountExtension(host, t, lang) {
  const c = (v)=>escape(v[lang === "ar" ? 1 : 0]), info = extensionInfo[t.course];
  let choice = 0, position = 0, data = investigate(t.course, 0), timer;
  const stop = ()=>{
    clearInterval(timer);
    timer = undefined;
  };
  const btn = (id, label, disabled)=>'<button type="button" data-path="' + id + '" ' + (disabled ? "disabled" : "") + ">" + c(label) + "</button>";
  host.innerHTML = "<p>" + c(info.intro) + "</p><p>" + c(p("Read first", "اقرأ أولاً")) + " · " + info.prereqs.map((id)=>'<a href="#inside/' + id + '">' + c(pages.get(id)?.entry.title ?? studyTitles.get(id)) + "</a>").join(" · ") + '</p><div class="path-demo"></div>';
  const area = host.querySelector(".path-demo");
  function draw() {
    const v = data.visits[position], focus = document.activeElement?.dataset.path;
    const prior = data.visits[position - 1], next = data.visits[position + 1];
    area.innerHTML = "<label>" + c(p("Model input", "مدخل النموذج")) + ' <select name="path-input">' + info.options.map((n, i)=>'<option value="' + i + '" ' + (choice === i ? "selected" : "") + ">" + c(n) + "</option>").join("") + '</select></label><ol class="branch-route">' + [
      prior,
      v,
      next
    ].map((s, i)=>'<li class="' + (i === 1 ? "current" : "") + '"><small>' + c([
        p("From", "من"),
        p("Active instruction", "التعليمة النشطة"),
        p("Next", "التالي")
      ][i]) + "</small><b>" + (s ? c(s.node) : "—") + "</b>" + (s ? "<span>" + c(p("Line", "السطر")) + " " + s.line + "</span>" : "") + "</li>").join("") + "</ol>" + codeBox(data.source, t.course, t.file, lang, v.line - 1) + "<p><strong>" + c(p("Active frame", "الإطار النشط")) + "</strong> <bdi>" + escape(v.scope) + '</bdi></p><dl class="path-state" dir="ltr">' + Object.entries(v.values).map(([k, val])=>"<div><dt>" + escape(k) + "</dt><dd>" + escape(val) + "</dd></div>").join("") + '</dl><p aria-live="' + (timer ? "off" : "polite") + '">' + c(v.why) + '</p><div class="sim-controls">' + btn("back", p("Back", "السابق"), position === 0) + btn("next", p("Next step", "الخطوة التالية"), position === data.visits.length - 1) + btn("play", timer ? p("Pause", "إيقاف مؤقت") : p("Play", "تشغيل"), position === data.visits.length - 1) + btn("reset", p("Reset", "البداية"), !position && !timer) + "</div>";
    if (focus) {
      (area.querySelector('[data-path="' + focus + '"]:not(:disabled)') ?? area.querySelector("[data-path]:not(:disabled)"))?.focus({
        preventScroll: true
      });
    }
  }
  function advance() {
    position = Math.min(data.visits.length - 1, position + 1);
    if (position === data.visits.length - 1) stop();
    draw();
  }
  area.onclick = (e)=>{
    const id = e.target.closest("[data-path]")?.dataset.path;
    if (id === "play") {
      if (timer) stop();
      else timer = window.setInterval(advance, 1600);
      draw();
    } else if (id === "next") {
      stop();
      advance();
    } else if (id === "back" || id === "reset") {
      stop();
      position = id === "reset" ? 0 : Math.max(0, position - 1);
      draw();
    }
  };
  area.onchange = (e)=>{
    const s = e.target;
    if (s.name === "path-input") {
      stop();
      choice = Number(s.value);
      position = 0;
      data = investigate(t.course, choice);
      draw();
      area.querySelector("select")?.focus({
        preventScroll: true
      });
    }
  };
  const hide = ()=>{
    if (document.hidden && timer) {
      stop();
      draw();
    }
  };
  document.addEventListener("visibilitychange", hide);
  draw();
  return ()=>{
    stop();
    document.removeEventListener("visibilitychange", hide);
  };
}
