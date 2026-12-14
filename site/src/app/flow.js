import { fieldGuide } from "./catalog.js";
import { escape, hex, icon } from "../design/ui.js";
import { translate } from "../i18n/locale.js";
import { flowFields, flowIds, inspection, instructions, investigations } from "../education/inside/flow.js";
import { fields, verifyFlow } from "../exercises/flow.js";
import { parseFlow, traceFlow } from "../simulation/flow.js";
const url = (id)=>"/radix-alpha/fixtures/flow/" + id + ".rdx";
const drafts = new Map();
export function flowView(id, lang) {
  const c = (p)=>escape(translate(lang, p)), t = (en, ar)=>c([
      en,
      ar
    ]);
  const entry = investigations[id], lab = id === "beacon";
  const next = flowIds[flowIds.indexOf(id) + 1];
  return '<article class="flow-study"><div class="hero"><div class="eyebrow">' + c(entry.level) + (lab ? "" : t(" · Data exercise", " · تمرين بيانات")) + " · RFL1</div><h1>" + c(entry.title) + "</h1><p>" + c(entry.brief) + "</p></div>" + '<div class="flow-files"><a download class="btn primary" href="' + url(id) + '">' + icon("file") + t("Download", "نزّل") + " <bdi>" + id + '.rdx</bdi></a><code dir="ltr">SHA-256 ' + entry.digest + "</code></div>" + "<p>" + t("The .rdx download contains data only. Inspect it in an isolated local workspace. No installation or execution is required for the table exercise.", "يحتوي ملف ‎.rdx على بيانات فقط. افحصه بأدواتك داخل مساحة عمل محلية معزولة. لا يحتاج تمرين الجدول إلى تثبيت برامج أو تشغيل العيّنة.") + "</p>" + (lab ? fieldGuide(id, lang) + "<h2>" + t("What proves a cycle?", "ما الذي يثبت وجود دورة؟") + "</h2>" + instructions.slice(0, 2).map((p)=>"<p>" + c(p) + "</p>").join("") + "<p>" + t("The OpenSSL advisory below motivated the question about termination. RFL1 is a separate classroom model. It contains no OpenSSL code and does not reproduce that incident.", "ألهمتنا نشرة OpenSSL المذكورة هنا سؤال انتهاء الحساب. أمّا RFL1 فنموذج تعليمي مستقل يخلو من شيفرة OpenSSL ولا يعيد إنتاج الحادثة.") + "</p>" + '<nav class="path-links"><a href="#inside/library">' + t("Read the advisory analysis", "اقرأ تحليل النشرة") + '</a><a dir="ltr" href="https://openssl-library.org/news/secadv/20220315.txt">CVE-2022-0778</a><a dir="ltr" href="https://cwe.mitre.org/data/definitions/835.html">CWE-835</a></nav>' : "<p>" + t("Prerequisites · hexadecimal bytes, zero-based offsets and finite states. ", "المتطلّبات · البايتات بالست عشري والإزاحات من الصفر والحالات المحدودة. ") + '<a href="#inside/beacon">' + t("Practice in Beacon", "تدرّب في مختبر المنارة") + "</a></p>") + "<h2>" + t("Read the file", "اقرأ الملف") + "</h2><p>" + t("An offset counts bytes from the beginning, starting at zero. Each field occupies one unsigned byte (0–255). The first four spell RFL1. Offsets 4, 5, 6 and 7 give the row count N, entry row, starting bank and number of tables. The original comes first, followed by A and, if present, B. Each table has N rows of four bytes.", "الإزاحة هي عدد البايتات من بداية الملف بدءاً من الصفر. يشغل كل حقل بايتاً واحداً بلا إشارة (0–255). تكتب البايتات الأربعة الأولى RFL1. تعطي الإزاحات 4 و5 و6 و7 بالترتيب عدد الصفوف N وصفّ الدخول وبنك البداية وعدد الجداول. يأتي الأصل ثم A ثم B إن وُجد. لكل جدول N صفوف من أربعة بايتات.") + '</p><div class="flow-format" dir="ltr">' + [
    t("Bank 0 target", "وجهة البنك 0"),
    t("Bank 1 target", "وجهة البنك 1"),
    t("Switch", "التبديل"),
    t("Reading", "القراءة")
  ].map((label, i)=>"<span><b>+" + i + "</b><bdi>" + label + "</bdi></span>").join("") + "</div><p>" + t("Rows are numbered from zero. Use the formula below with table numbers 0, 1 and 2. Read the target at +0 or +1 using the incoming bank. Add the reading at +3 once. A target of FF in hexadecimal (255) ends the path. Otherwise go to the target row and switch banks if +2 is 1. A zero keeps the bank. The sum starts at zero and never wraps.", "تبدأ أرقام الصفوف من الصفر. احسب بداية الصفّ بالصيغة أدناه مستخدماً أرقام الجداول 0 و1 و2. اقرأ الوجهة عند ‎+0 أو ‎+1 بحسب البنك عند الدخول. أضف القراءة عند ‎+3 مرّة واحدة. تنهي الوجهة FF بالست عشري (255) المسار. وإلّا انتقل إلى صفّ الوجهة وبدّل البنك إن كان البايت ‎+2 يساوي 1 واحتفظ به عند الصفر. يبدأ المجموع من صفر بلا التفاف.") + "</p>" + '<code dir="ltr">8 + 4 × (table × N + row)</code>' + (lab ? "<details><summary>" + t("How to inspect the bytes with your own tools", "كيف تفحص البايتات بأدواتك؟") + "</summary>" + inspection.map((p)=>"<p>" + c(p) + "</p>").join("") + "</details>" : "") + (lab ? "<h3>" + t("Work one row by hand", "حلّل صفّاً بنفسك") + "</h3><p>" + t("The header gives five rows and starts you at row 0 in bank 0. At file offset 8 your viewer should show the four bytes below. The first byte sends you to row 2. FF is the unused destination for bank 1. The third byte keeps bank 0. The last byte, hexadecimal 0C, contributes twelve to the total. Check row 2 at offset 16 next. What changes before the third visit?", "تحدّد الترويسة خمسة صفوف وبدايةً عند الصفّ 0 في البنك 0. يفترض أن يعرض العارض البايتات الأربعة أدناه عند الإزاحة 8. ينقلك البايت الأوّل إلى الصفّ 2. أمّا FF فوجهة البنك 1 غير المستخدمة هنا. يبقي البايت الثالث البنك 0. ويضيف البايت الأخير، وهو 0C بالست عشري، اثني عشر إلى المجموع. افحص الآن الصفّ 2 عند الإزاحة 16. ما الذي يتغيّر قبل الزيارة الثالثة؟") + '</p><code dir="ltr">02 FF 00 0C</code><p>' + c(instructions[2]) + "</p><p>" + c(instructions[3]) + "</p>" : "") + "<h2>" + t("Review contract", "شروط المراجعة") + "</h2><p>" + c(entry.rule) + "</p>" + '<div data-flow-state role="status">' + t("Checking file integrity…", "جارٍ التحقّق من سلامة الملف…") + "</div>" + "<div id=model data-flow-model></div><h2>" + t("Record your evidence", "دوّن أدلّتك") + "</h2><p>" + t("Use decimal numbers. For the original, stop before processing the first repeated pair twice. Measure the changed byte from the beginning of the entire file, inside the selected revision.", "استخدم الأعداد العشرية. في الأصل توقّف قبل معالجة الزوج المتكرّر للمرّة الثانية. قِس موضع البايت المتغيّر داخل المراجعة المختارة انطلاقاً من بداية الملف كاملاً.") + "</p>" + entry.hints.map((p, i)=>"<details><summary>" + t("Hint ", "تلميح ") + (i + 1) + "</summary><p>" + c(p) + "</p></details>").join("") + '<form id="flow-check"><div class="flow-answers">' + fields.filter((k)=>(k !== "candidate" || !lab) && (k !== "cycles" || id === "harbor")).map((k)=>"<label>" + c(flowFields[k]) + (k === "candidate" ? '<select name="candidate" required dir="ltr"><option value="">—</option><option>A</option><option>B</option></select>' : '<input required inputmode="numeric" dir="ltr" maxlength="5" name="' + k + '">') + "</label>").join("") + "</div><label>" + t("Research notes · tool and version, observed offsets, hypothesis, comparison, rejected alternative and limitations. Notes are self-reviewed.", "ملاحظات البحث · الأداة وإصدارها والإزاحات المرصودة والفرضية والمقارنة والبديل المرفوض والقيود. راجع الملاحظات بنفسك.") + '<textarea dir="auto" maxlength="4000" name="notes" rows="4"></textarea></label>' + '<div class="flow-actions"><button type="submit" disabled class="btn primary">' + t("Check evidence", "تحقّق من الأدلّة") + '</button><button class="btn" type="button" data-export>' + t("Export report", "صدّر التقرير") + '</button></div><p role="status"></p></form>' + "<p>" + t("Export before refreshing. The verifier checks the numeric evidence and choice only. It cannot verify tool use or grade your reasoning.", "صدّر التقرير قبل إعادة تحميل الصفحة. يفحص التحقّق الأرقام والاختيار فقط ولا يثبت استخدام أداة أو يقيّم استدلالك.") + '</p><nav class="path-links"><a href="#inside/' + (lab ? "labs" : "arena") + '">' + (lab ? t("All labs", "كل المختبرات") : t("All challenges", "كل التحدّيات")) + "</a>" + (next ? '<a href="#inside/' + next + '">' + t("Next data exercise · ", "تمرين البيانات التالي · ") + c(investigations[next].title) + "</a>" : "") + "</nav></article>";
}
function mountModel(host, packet, lang) {
  const t = (en, ar)=>escape(translate(lang, [
      en,
      ar
    ]));
  let table = 0, i = 0;
  function show(focus) {
    const trace = traceFlow(packet, table), v = trace.visits[i], last = i === trace.visits.length - 1;
    const record = packet.tables[table].slice(v.row * 4, v.row * 4 + 4);
    const next = v.next ? v.next.row + " : " + v.next.bank : "FF";
    const status = last ? trace.repeat === null ? t("Stop after this reading.", "توقّف بعد هذه القراءة.") : t("The next pair repeats visit ", "الزوج التالي يكرّر الزيارة ") + trace.repeat + t(". Stop the model here. The sum is partial.", "، لذا نوقف النموذج هنا. المجموع جزئي.") : v.toggle ? t("Choose the destination first, then switch banks.", "اختر الوجهة أوّلاً ثم بدّل البنك.") : t("Keep the incoming bank.", "احتفظ ببنك الدخول.");
    host.innerHTML = "<h2>" + t("Step through the model", "تتبّع النموذج خطوة بخطوة") + "</h2><p>" + t("Educational model of the downloaded tables. Each visit shows the row and bank before the read and the sum after it. Visits start at zero. Read each pair as row : bank. The @ sign marks a decimal offset and 0x introduces a hexadecimal byte.", "نموذج تعليمي لجداول الملف. تعرض كل زيارة الصفّ والبنك قبل القراءة والمجموع بعدها. تبدأ الزيارات من الصفر. في كل زوج يظهر رقم الصفّ على اليسار والبنك على اليمين. تسبق العلامة @ الإزاحة العشرية وتسبق 0x قيمة البايت بالستّ عشري.") + "</p>" + "<label>" + t("Table", "الجدول") + " <select><option>" + t("Original", "الأصل") + "</option><option " + (table ? "selected" : "") + ">A</option></select></label>" + '<div class="flow-record" dir="ltr">' + Array.from(record, (b, j)=>"<span " + (j === v.bank ? 'aria-current="true"' : "") + ">@" + (v.offset - v.bank + j) + "<b>" + hex(b) + "</b></span>").join("") + "</div>" + '<div class="flow-route" dir="ltr"><strong>' + v.row + " : " + v.bank + "</strong> → <code>@" + v.offset + " = 0x" + hex(v.next?.row ?? 255) + "</code> → <strong>" + next + "</strong></div>" + '<p aria-live="polite">' + t("Visit ", "الزيارة ") + i + " · " + t("Reading ", "القراءة ") + v.value + " · " + t("Sum ", "المجموع ") + v.sum + "<br>" + status + "</p>" + '<div class="flow-actions">' + [
      "prev",
      "next",
      "reset"
    ].map((key, j)=>'<button class="btn" type="button" data-move="' + key + '" ' + ((j === 1 ? last : !i) ? "disabled" : "") + ">" + [
        t("Back", "السابق"),
        t("Next visit", "الزيارة التالية"),
        t("Reset", "أعِد الضبط")
      ][j] + "</button>").join("") + "</div>";
    const select = host.querySelector("select");
    select.onchange = ()=>{
      table = select.selectedIndex;
      i = 0;
      show("select");
    };
    host.querySelectorAll("button").forEach((b)=>b.onclick = ()=>{
        i = b.dataset.move === "reset" ? 0 : i + (b.dataset.move === "next" ? 1 : -1);
        show('[data-move="' + b.dataset.move + '"]');
      });
    if (focus) {
      (host.querySelector(focus + ":enabled") ?? select).focus({
        preventScroll: true
      });
    }
  }
  show();
}
export function mountFlow(host, id, lang, progress) {
  const t = (en, ar)=>translate(lang, [
      en,
      ar
    ]);
  const entry = investigations[id], form = host.querySelector("#flow-check");
  const info = host.querySelector("[data-flow-state]");
  const status = form.querySelector("[role=status]");
  const draft = drafts.get(id) ?? {
    answer: {},
    notes: ""
  };
  drafts.set(id, draft);
  let packet, verified = false;
  const controller = new AbortController();
  const submit = form.querySelector('[type="submit"]');
  const fieldsOnPage = fields.filter((k)=>form.elements.namedItem(k));
  for (const k of fieldsOnPage){
    form.elements.namedItem(k).value = draft.answer[k] ?? "";
  }
  const notes = form.querySelector("textarea");
  notes.value = draft.notes;
  form.oninput = (e)=>{
    draft.notes = notes.value;
    if (e.target === notes) return;
    verified = false;
    status.textContent = "";
    for (const k of fieldsOnPage){
      draft.answer[k] = form.elements.namedItem(k).value;
    }
  };
  form.onsubmit = (e)=>{
    e.preventDefault();
    if (!packet) return;
    verified = verifyFlow(packet, id, draft.answer);
    if (verified) progress.mark(`inside.${id}`);
    status.textContent = verified ? t("Evidence matches the file and contract.", "تطابق الأدلّة الملف وشروط المراجعة.") + (progress.available ? "" : t(" Progress could not be saved.", " تعذّر حفظ التقدّم.")) : t("Evidence does not match. Recheck the incoming bank, the cycle length and the file-relative offset.", "الأدلّة غير متطابقة. راجع بنك الدخول وطول الدورة والإزاحة من بداية الملف.");
  };
  form.querySelector("[data-export]").onclick = ()=>{
    const report = [
      "RADIX · " + translate(lang, entry.title),
      id + ".rdx",
      "SHA-256 " + entry.digest,
      verified ? t("Evidence verified", "تم التحقّق من الأدلّة") : t("Evidence unverified", "أدلّة غير متحقّق منها"),
      ...fieldsOnPage.map((k)=>translate(lang, flowFields[k]) + " = " + (draft.answer[k] ?? "—")),
      t("Learner notes", "ملاحظات المتعلّم"),
      draft.notes
    ].join("\n");
    const a = document.createElement("a");
    a.href = URL.createObjectURL(new Blob([
      report
    ], {
      type: "text/plain;charset=utf-8"
    }));
    a.download = "radix-" + id + ".txt";
    a.click();
    setTimeout(()=>URL.revokeObjectURL(a.href), 1000);
  };
  void (async ()=>{
    try {
      const response = await fetch(url(id), {
        signal: controller.signal,
        credentials: "omit",
        redirect: "error"
      });
      if (!response.ok) throw Error();
      const bytes = new Uint8Array(await response.arrayBuffer());
      const digest = await crypto.subtle.digest("SHA-256", bytes);
      if (Array.from(new Uint8Array(digest), (v)=>v.toString(16).padStart(2, "0")).join("") !== entry.digest) throw Error();
      if (controller.signal.aborted) return;
      packet = parseFlow(bytes);
      if (id === "beacon") {
        mountModel(host.querySelector("[data-flow-model]"), packet, lang);
      }
      submit.disabled = false;
      info.textContent = t("RADIX copy verified · ", "تم التحقّق من نسخة RADIX · ") + bytes.length + t(" bytes", " بايت");
    } catch  {
      if (controller.signal.aborted) return;
      info.textContent = t("The fixture could not be verified. Checking is disabled. Reload to retry.", "تعذّر التحقّق من العيّنة. الفحص معطّل. أعد تحميل الصفحة للمحاولة مجدداً.");
    }
  })();
  return ()=>controller.abort();
}
