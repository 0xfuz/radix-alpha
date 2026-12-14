import { available, loadRuntime, supported, runPython } from "../../execution/browser-python.js";
import { translate } from "../../i18n/locale.js";
export function mountPython(host, lang, panel) {
  const l = (en, ar)=>translate(lang, [
      en,
      ar
    ]);
  const lifetime = new AbortController();
  const input = host.querySelector(".editor-track textarea");
  const output = host.querySelector('[data-pane="output"]');
  const problems = host.querySelector('[data-pane="problems"]');
  const context = host.querySelector(".studio-context");
  const button = document.createElement("button");
  button.type = "button";
  button.dataset.run = "python";
  button.setAttribute("aria-keyshortcuts", "Control+Enter Meta+Enter");
  const result = document.createElement("div");
  const diagnostic = document.createElement("div");
  result.className = diagnostic.className = "python-report";
  result.setAttribute("role", "status");
  const idle = l("Run this file in browser Python · 3 s · 32 MiB guest memory · 8 KiB output. No input, network or project imports.", "شغّل هذا الملف ببايثون في المتصفح · ٣ ثوانٍ · ذاكرة البرنامج ٣٢ ميبيبايت · المخرجات ٨ كيبيبايت. لا إدخال تفاعلي ولا شبكة ولا استيراد لملفات المشروع.");
  let active;
  let source = input.value;
  const label = ()=>{
    button.textContent = active ? l("■ Stop", "■ أوقف") : l("▶ Run", "▶ شغّل");
    button.title = button.textContent + " (Ctrl / ⌘ + Enter)";
  };
  function report(kind, message) {
    result.dataset.outcome = kind;
    result.textContent = message;
    diagnostic.replaceChildren();
  }
  function stream(box, name, text) {
    const title = document.createElement("small"), body = document.createElement("pre");
    title.textContent = name;
    body.dir = "ltr";
    body.textContent = text;
    box.append(title, body);
  }
  function display(r, elapsed) {
    if (!("code" in r) || r.kind === "invalid") {
      report(r.kind, r.kind === "timeout" ? l("Stopped at the 3 second limit.", "توقّف التشغيل عند حدّ ٣ ثوانٍ.") : r.kind === "cancelled" ? l("Run stopped.", "أُوقف التشغيل.") : l("Browser Python unavailable. Your draft is still editable.", "بايثون في المتصفح غير متاح. يمكنك مواصلة تحرير المسوّدة."));
      return;
    }
    const outcome = r.kind === "exit" ? l("Exit code ", "رمز الخروج ") + r.code : r.kind === "overflow" ? l("Stopped · output truncated at 8 KiB", "توقّف التشغيل · قُطعت المخرجات عند ٨ كيبيبايت") : l("WebAssembly stopped unexpectedly", "توقّف WebAssembly على نحو غير متوقّع");
    report(r.kind, "CPython 3.12 · " + outcome + " · " + elapsed + l(" ms", " مللي ثانية"));
    if (r.stdout) {
      stream(result, l("Program output · stdout", "مخرجات البرنامج · stdout"), r.stdout);
    }
    if (r.stderr) {
      const name = l("Diagnostic stream · stderr", "رسائل التشخيص · stderr");
      stream(result, name, r.stderr);
      const line = Number([
        ...r.stderr.matchAll(/File "<string>", line (\d+)/g)
      ].at(-1)?.[1]);
      const rows = source.split("\n");
      if (Number.isInteger(line) && line > 0 && line <= rows.length) {
        const jump = document.createElement("button");
        jump.textContent = l("Select line ", "حدّد السطر ") + line;
        jump.onclick = ()=>{
          const start = rows.slice(0, line - 1).reduce((n, row)=>n + row.length + 1, 0);
          input.focus();
          input.setSelectionRange(start, start + rows[line - 1].length);
          input.scrollTop = Math.max(0, (line - 1) * parseFloat(getComputedStyle(input).lineHeight) - input.clientHeight / 2);
        };
        diagnostic.append(jump);
        const link = document.createElement("button");
        link.textContent = l("Inspect in Problems", "افحص في المشكلات");
        link.onclick = ()=>{
          panel("problems");
          jump.focus();
        };
        result.insertBefore(link, result.childNodes[1]);
      }
      stream(diagnostic, name, r.stderr);
    }
    if (!r.stdout && !r.stderr && r.kind === "exit") {
      result.append(l(" · No output", " · لا مخرجات"));
    }
  }
  async function toggle() {
    if (active) {
      active.abort();
      return;
    }
    const run = active = new AbortController();
    label();
    panel("output");
    output.parentElement.scrollTop = 0;
    report("running", l("Running this file in the browser…", "جارٍ تشغيل هذا الملف في المتصفح…"));
    const start = performance.now();
    const r = await runPython(source, run.signal);
    if (active !== run) return;
    active = undefined;
    label();
    display(run.signal.aborted ? {
      kind: "cancelled"
    } : r, Math.round(performance.now() - start));
  }
  function enable() {
    if (!available() || lifetime.signal.aborted) return;
    output.querySelector("p").replaceWith(result);
    problems.prepend(diagnostic);
    host.querySelector(".studio-status span:last-child").textContent = l("Browser Python", "بايثون في المتصفح");
    context.append(button);
    label();
    report("idle", idle);
    button.onclick = toggle;
    input.addEventListener("keydown", (e)=>{
      if ((e.metaKey || e.ctrlKey) && e.key === "Enter" && !e.isComposing) {
        e.preventDefault();
        e.stopImmediatePropagation();
        if (!e.repeat) void toggle();
      }
    }, {
      capture: true,
      signal: lifetime.signal
    });
    const stop = ()=>active?.abort();
    window.addEventListener("pagehide", stop, {
      signal: lifetime.signal
    });
    document.addEventListener("visibilitychange", ()=>{
      if (document.hidden) stop();
    }, {
      signal: lifetime.signal
    });
  }
  if (available()) enable();
  else {
    const p = output.querySelector("p");
    p.textContent = l("Python execution is off. ", "تشغيل بايثون معطّل. ");
    if (supported()) {
      const link = document.createElement("a");
      link.href = "https://github.com/vmware-labs/webassembly-language-runtimes/releases/download/python/3.12.0%2B20231211-040d5a6/python-3.12.0.wasm";
      link.textContent = l("Download CPython 3.12.0 WASI from GitHub", "نزّل CPython 3.12.0 WASI من GitHub");
      link.target = "_blank";
      link.rel = "noreferrer";
      const pick = document.createElement("input");
      pick.type = "file";
      pick.accept = ".wasm";
      pick.style.maxWidth = "100%";
      pick.setAttribute("aria-label", l("Choose CPython WASM", "اختر ملف WASM لبايثون"));
      const note = document.createElement("span");
      note.setAttribute("role", "status");
      p.append(link, l(" and choose the file here for this tab only. This older runtime is for trusted practice code. The file stays in your browser. ", " ثم اختر الملف هنا لهذا التبويب فقط. هذا الإصدار القديم مخصّص لشيفرة تدريبية موثوقة. يبقى الملف في متصفّحك. "), pick, note);
      pick.onchange = async ()=>{
        const file = pick.files?.[0];
        if (!file || lifetime.signal.aborted) return;
        pick.disabled = true;
        if (await loadRuntime(file).catch(()=>false)) enable();
        else {
          note.textContent = l("Unexpected file. Execution remains off.", "ملف غير مطابق. يبقى التشغيل معطّلاً.");
          pick.disabled = false;
          pick.value = "";
        }
      };
    } else p.append(l("This browser lacks the required isolation features.", "لا يدعم هذا المتصفّح خصائص العزل المطلوبة."));
  }
  return {
    changed (text) {
      if (text === source) return;
      source = text;
      active?.abort();
      active = undefined;
      label();
      report("idle", idle);
    },
    dispose () {
      lifetime.abort();
      active?.abort();
      active = undefined;
    }
  };
}
