import { escape } from "../../design/ui.js";
import { assignment, checkDraft, program } from "../../education/textbook/model.js";
import { p } from "../../education/textbook/content.js";
import { highlighted, language } from "./codebox.js";
export function mountWorkspace(host, t, lang, mode) {
  return mountSourceEditor(host, guidedDocument(t, mode), lang);
}
export function guidedDocument(t, mode) {
  const goal = assignment(t.course, mode), starter = mode === "guided" ? program(t.course, goal.start)[0] + "\n" : "";
  return {
    course: t.course,
    file: t.file,
    key: "radix-alpha.academy.draft.v1." + t.id + "." + mode,
    starter,
    expected: goal.expected,
    mode,
    check: (source)=>checkDraft(t.course, mode, source),
    fragment: true
  };
}
export function mountSourceEditor(host, t, lang, studio) {
  const { key, starter, mode } = t;
  const c = (v)=>escape(v[lang === "ar" ? 1 : 0]);
  let saved = null, available = true;
  try {
    saved = localStorage.getItem(key);
  } catch  {
    available = false;
  }
  const initial = saved !== null && saved.length <= 12000 ? saved : starter;
  const history = [
    initial
  ];
  let position = 0;
  const action = (key, name)=>'<button type="button" data-edit="' + key + '">' + c(name) + "</button>";
  const feedback = available ? p("Draft saved on this device when edited.", "تُحفظ المسوّدة على هذا الجهاز عند التعديل.") : p("Device storage unavailable. Download your draft.", "التخزين المحلي غير متاح. نزّل مسوّدتك.");
  host.innerHTML = '<div class="work-editor"><div class="editor-head"><b dir="ltr">' + escape(t.file) + "</b><small>" + language[t.course] + '</small></div><label class="visually-hidden" for="draft-' + mode + '">' + c(p("Your source code", "الشيفرة التي تكتبها")) + '</label><div class="editor-surface" dir="ltr"><pre class="editor-lines" aria-hidden="true"></pre><div class="editor-track"><pre aria-hidden="true" class="editor-ink"></pre><textarea id="draft-' + mode + '" aria-describedby="draft-note-' + mode + '" wrap="off" spellcheck="false" autocapitalize="off" autocomplete="off" maxlength="12000"></textarea></div></div><div class="editor-bar">' + action("undo", p("Undo", "تراجع")) + action("redo", p("Redo", "إعادة")) + action("save", p("Save", "حفظ")) + action("find", p("Find", "بحث")) + action("reset", p("Reset draft", "استعد البداية")) + action("download", p("Download source", "نزّل المصدر")) + '</div><div class="source-find" hidden><label>' + c(p("Search this file", "ابحث في الملف")) + ' <input type="search"></label> ' + action("match", p("Next match", "التطابق التالي")) + '</div></div><p id="draft-note-' + mode + '" class="draft-note">' + c(feedback) + "</p>" + (t.expected ? "<details><summary>" + c(t.fragment ? p("Expected observation", "المشاهدة المتوقعة") : p("Expected output of the original example", "المخرجات المتوقّعة للمثال الأصلي")) + '</summary><samp dir="ltr">' + escape(t.expected) + "</samp></details>" : "") + "<p>" + c(!t.fragment ? p("Compare your draft to the original example, line by line. This comparison reports text differences. It does not execute or grade your program.", "قارن مسوّدتك بالمثال الأصلي سطراً سطراً. يكشف الفحص الاختلافات النصية فقط ولا ينفّذ البرنامج أو يقيّم صحته.") : p("The check compares your statements with this exercise’s required steps, names and values. It accepts spacing and comments. Other valid programs may use a different method. Native execution is disabled.", "يقارن الفحص عباراتك بالخطوات والأسماء والقيم المحددة لهذا التمرين ويقبل اختلاف المسافات والتعليقات. قد تستخدم برامج صحيحة أخرى طريقة مختلفة. التنفيذ الأصلي معطّل.")) + "</p>" + action("check", t.fragment ? p("Check my steps", "افحص خطواتي") : p("Compare with original", "قارن بالأصل")) + '<div class="draft-result" role="status"></div>';
  if (t.fragment && t.course !== "python") {
    const info = document.createElement("details");
    const label = t.course === "c" ? p("The downloaded .c file places your statements inside void readings(void) { … }. The first void means the function returns no value; (void) means it takes no arguments. Braces enclose the steps. This source can be compiled into an object file.", "يضع ملف ‎.c المُنزّل عباراتك داخل void readings(void) { … }. تعني void الأولى أن الدالة لا تعيد قيمة، وتعني (void) أنها لا تتلقّى وسائط. تحيط الأقواس المعقوفة بالخطوات. يمكن ترجمة هذا المصدر إلى ملف كائني.") : p("The downloaded .s file begins with .intel_syntax noprefix to select Intel operand order and register names without a prefix. The .text directive places your instructions in the code section. These two lines are instructions for the assembler itself.", "يبدأ ملف ‎.s المُنزّل بالتوجيه ‎.intel_syntax noprefix لاختيار ترتيب معاملات إنتل وكتابة أسماء السجلات من دون بادئة. يضع التوجيه ‎.text تعليماتك في قسم الشيفرة. هذان السطران موجّهان إلى المجمّع نفسه.");
    info.className = "source-format";
    info.innerHTML = "<summary>" + c(p("Download file format", "تنسيق الملف المُنزّل")) + "</summary><p>" + c(label) + "</p>";
    host.append(info);
  }
  if (studio) {
    const bar = host.querySelector(".editor-bar");
    const check = host.querySelector('[data-edit="check"]');
    if (!studio.personal) bar.append(check);
    const work = host.querySelector(".work-editor"), note = host.querySelector(".draft-note"), result = host.querySelector(".draft-result");
    note.setAttribute("role", "status");
    const format = host.querySelector(".source-format");
    if (format) {
      host.closest(".studio")?.querySelector('[data-pane="output"]')?.append(format);
    }
    host.replaceChildren(work, note, result);
  }
  const input = host.querySelector("textarea"), ink = host.querySelector(".editor-ink"), nums = host.querySelector(".editor-lines"), result = host.querySelector(".draft-result");
  input.value = initial;
  function paint() {
    const lines = input.value.split("\n");
    ink.innerHTML = lines.map((l)=>highlighted(l, t.course)).join("\n") + "\n";
    nums.textContent = lines.map((_, i)=>i + 1).join("\n");
    ink.scrollTop = input.scrollTop;
    ink.scrollLeft = input.scrollLeft;
    nums.scrollTop = input.scrollTop;
    host.querySelector('[data-edit="undo"]').disabled = position === 0;
    host.querySelector('[data-edit="redo"]').disabled = position === history.length - 1;
  }
  function persist() {
    try {
      localStorage.setItem(key, input.value);
    } catch  {
      available = false;
      host.querySelector(".draft-note").textContent = lang === "ar" ? "تعذّر حفظ المسوّدة. نزّل نسخة." : "Draft could not be saved. Download a copy.";
    }
    result.replaceChildren();
    studio?.change(input.value);
    paint();
  }
  function record() {
    if (history[position] !== input.value) {
      history.splice(position + 1);
      history.push(input.value);
      if (history.length > 100) history.shift();
      position = history.length - 1;
    }
    persist();
  }
  function move(delta) {
    position = Math.max(0, Math.min(history.length - 1, position + delta));
    input.value = history[position];
    persist();
    input.focus();
  }
  input.oninput = record;
  input.onscroll = ()=>{
    ink.scrollTop = input.scrollTop;
    ink.scrollLeft = input.scrollLeft;
    nums.scrollTop = input.scrollTop;
  };
  function find() {
    host.querySelector(".source-find").hidden = false;
    host.querySelector('[type="search"]').focus();
  }
  function save() {
    persist();
    if (available) {
      (studio ? host.querySelector(".draft-note") : result).textContent = c(p("Draft saved on this device.", "حُفظت المسوّدة على هذا الجهاز."));
    }
  }
  input.onkeydown = (e)=>{
    if ((e.ctrlKey || e.metaKey) && [
      "s",
      "f"
    ].includes(e.key.toLowerCase())) {
      e.preventDefault();
      if (e.key.toLowerCase() === "s") save();
      else find();
      return;
    }
    if (e.key === "Enter" && !e.isComposing) {
      const prefix = input.value.slice(0, input.selectionStart).split("\n").at(-1) ?? "";
      const indent = /^\s*/.exec(prefix)[0] + (t.course === "python" && prefix.trimEnd().endsWith(":") || t.course === "c" && prefix.trimEnd().endsWith("{") ? "    " : "");
      if (input.value.length - input.selectionEnd + input.selectionStart + indent.length + 1 <= input.maxLength) {
        e.preventDefault();
        input.setRangeText("\n" + indent, input.selectionStart, input.selectionEnd, "end");
        record();
      }
    }
    if ((e.ctrlKey || e.metaKey) && !e.altKey && [
      "z",
      "y"
    ].includes(e.key.toLowerCase())) {
      e.preventDefault();
      move(e.shiftKey || e.key.toLowerCase() === "y" ? 1 : -1);
    }
  };
  host.onclick = (e)=>{
    const button = e.target.closest("[data-edit]");
    if (!button) return;
    switch(button.dataset.edit){
      case "find":
        find();
        break;
      case "save":
        save();
        break;
      case "match":
        {
          const term = host.querySelector('[type="search"]').value;
          if (!term) break;
          let index = input.value.indexOf(term, input.selectionEnd);
          if (index < 0) index = input.value.indexOf(term);
          if (index >= 0) {
            input.focus();
            input.setSelectionRange(index, index + term.length);
          }
          (studio ? host.querySelector(".draft-note") : result).textContent = c(index >= 0 ? p("Match selected.", "حُدّد النص المطابق.") : p("No match.", "لا يوجد تطابق."));
          break;
        }
      case "undo":
        move(-1);
        break;
      case "redo":
        move(1);
        break;
      case "reset":
        input.value = starter;
        record();
        input.focus();
        break;
      case "check":
        {
          studio?.showProblems();
          const checks = t.check(input.value);
          result.innerHTML = "<strong>" + c(checks.every((r)=>r.ok) ? p("All required steps matched.", "تطابقت كل الخطوات المطلوبة.") : p("Review the indicated steps.", "راجع الخطوات المعيّنة.")) + "</strong><ol>" + checks.map((r)=>"<li><b>" + c(r.ok ? p("Matched", "مطابق") : p("Review", "راجع")) + "</b> · " + (r.line ?? "—") + " · " + c(r.note) + "</li>").join("") + "</ol>";
          break;
        }
      case "download":
        {
          const text = !t.fragment ? input.value : t.course === "c" ? "void readings(void) {\n" + input.value + "\n}\n" : t.course === "assembly" ? ".intel_syntax noprefix\n.text\n" + input.value + "\n" : input.value;
          const url = URL.createObjectURL(new Blob([
            text
          ], {
            type: "text/plain;charset=utf-8"
          }));
          const a = document.createElement("a");
          a.href = url;
          a.download = t.file;
          a.click();
          setTimeout(()=>URL.revokeObjectURL(url), 1000);
          break;
        }
    }
  };
  studio?.change(initial);
  paint();
  input.focus({
    preventScroll: true
  });
}
