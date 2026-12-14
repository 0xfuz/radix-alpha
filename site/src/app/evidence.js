import { button, escape, heading, hex } from "../design/ui.js";
export const newDesk = ()=>({
    bytes: null,
    failed: false,
    hints: 0,
    verified: false,
    report: {
      observation: "",
      hypothesis: "",
      verification: ""
    },
    offset: "",
    alias: "AX",
    delta: ""
  });
export function captureBuffer(lang, { bytes, failed }) {
  if (!bytes) {
    return failed ? button("reload", lang === "en" ? "Retry capture" : "أعد تحميل اللقطة") : lang === "en" ? "Loading capture…" : "جارٍ تحميل اللقطة…";
  }
  return '<pre class="dump" dir="ltr">' + Array.from({
    length: Math.ceil(bytes.length / 8)
  }, (_, i)=>hex(i * 8, 4) + "   " + Array.from(bytes.subarray(i * 8, i * 8 + 8), (b)=>hex(b)).join(" ")).join("\n") + "</pre>";
}
export function evidence(lang, d) {
  const tr = (en, ar)=>lang === "en" ? en : ar;
  const title = tr("Accumulator capture", "لقطة سجل المجمّع");
  const hints = [
    tr("Group the payload into three records after the eight-byte header.", "قسّم الحمولة إلى ثلاثة سجلات بعد الترويسة ذات الثمانية بايتات."),
    tr("XOR the first two values. Locate the nonzero byte by its offset from the least significant end.", "طبّق XOR على القيمتين الأوليين وحدّد إزاحة البايت غير الصفري من الطرف الأقل أهمية."),
    tr("Compare the upper and lower 32 bits separately for the final pair.", "قارن كل نصف من البتات الـ64 على حدة في الزوج الأخير.")
  ];
  return '<div class="hero"><div class="eyebrow"><i></i>RADIX ARENA / RDX1 · ' + tr("Evidence practice", "تمرين أدلّة") + '</div><h1>' + title + "</h1><p>" + tr("Reconstruct a register transition from an original, read-only binary capture.", "أعد بناء انتقال السجل من لقطة ثنائية أصلية للقراءة فقط.") + '</p></div><div class="workgrid"><div class="maincol"><section class="panel"><header>' + heading(tr("Capture buffer", "بيانات اللقطة"), "file") + '<a href="/radix-alpha/fixtures/accumulator.rdx" download>RDX1 ↓</a></header><div class="pad"><p>' + tr("The capture contains three snapshots from a recorder. The first write changed one byte. The second was a MOV immediate to AX, EAX or RAX. Identify the narrowest destination consistent with the second change.", "تتضمن اللقطة ثلاث قيم متتالية. غيّرت الكتابة الأولى بايتاً واحداً. التعليمة الثانية MOV إلى AX أو EAX أو RAX. حدّد أضيق وجهة تتوافق مع التغيير الثاني.") + "</p><p>" + tr("Layout: magic RDX1, version u8, word size u8, count u16le, then count unsigned 64-bit little-endian samples. Prerequisites: register aliases, XOR and byte order.", "التنسيق: التوقيع RDX1، الإصدار u8، حجم الكلمة u8، العدد u16le ثم عينات 64 بت بلا إشارة وبترتيب النهاية الصغرى. المتطلبات: أسماء السجل وXOR وترتيب البايتات.") + "</p>" + captureBuffer(lang, d) + '</div></section><section class="panel"><header>' + heading(tr("Research record", "سجل البحث"), "notes") + '</header><div class="pad op-form">' + [
    "observation",
    "hypothesis",
    "verification"
  ].map((k, i)=>"<label>" + [
      tr("Observation", "الملاحظة"),
      tr("Hypothesis", "الفرضية"),
      tr("Independent check", "التحقق المستقل")
    ][i] + '<textarea name="' + k + '" maxlength="3000">' + escape(d.report[k]) + "</textarea></label>").join("") + button("export", tr("Export report", "تصدير التقرير"), "file") + "</div></section></div>" + '<aside class="sidecol"><section class="panel"><header>' + heading(tr("Evidence check", "التحقق من الدليل"), "focus") + '</header><form id="evidence-form" class="pad op-form"><label>' + tr("Changed byte offset (0–7)", "إزاحة البايت المتغير (0–7)") + '<input name="offset" type="number" required min="0" max="7" value="' + escape(d.offset) + '"></label><label>' + tr("XOR mask for the first transition", "قناع XOR للانتقال الأول") + '<input name="delta" dir="ltr" maxlength="66" required value="' + escape(d.delta) + '"></label><label>' + tr("Narrowest destination", "أضيق وجهة") + '<select name="evidenceAlias">' + [
    "AX",
    "EAX",
    "RAX"
  ].map((x)=>"<option " + (x === d.alias ? "selected" : "") + ">" + x + "</option>").join("") + '</select></label><button class="btn primary" ' + (!d.bytes ? "disabled" : "") + ">" + tr("Verify evidence", "تحقّق من الأدلة") + "</button>" + (d.verified ? "<p>" + tr("Evidence verified", "تم التحقق من الأدلة") + "</p>" : "") + '</form></section><section class="panel"><header>' + heading(tr("Field hints", "تلميحات البحث"), "book") + '</header><div class="pad">' + hints.slice(0, d.hints).map((s)=>"<p>" + s + "</p>").join("") + button("hint", tr("Reveal hint", "اعرض تلميحاً") + " · " + d.hints + "/3", "notes", "", d.hints === 3) + "</div></section></aside></div>";
}
