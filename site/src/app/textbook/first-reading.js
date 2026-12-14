import { compiled, first } from "../../education/foundation/assembly-first.js";
import { escape } from "../../design/ui.js";
import { highlighted } from "./codebox.js";
export function firstReading(id, lang) {
  const item = first[id];
  if (!item) return "";
  const t = (a)=>lang === "ar" ? escape(a[1]).replace(/[+−-]?[A-Za-z0-9_]+(?:[.\- ][A-Za-z0-9_]+)*(?:\([0-9, ]+\))?/g, '<bdi dir="ltr">$&</bdi>') : escape(a[0]);
  const rows = (r)=>"<ol>" + r.rows.map(([code, result, en, ar])=>'<li><div dir="ltr"><code>' + highlighted(code, "assembly") + "</code><bdi>" + escape(result) + "</bdi></div><p>" + t([
        en,
        ar
      ]) + "</p></li>").join("") + "</ol>";
  const obj = compiled[id];
  return '<section class="reader-section first-reading"><small>Linux x86-64 · Intel · System V AMD64</small><h2>' + t([
    "Start with one example",
    "لنبدأ بمثال"
  ]) + "</h2><p>" + t(item.idea) + "</p><small>" + t([
    "Worked model · Read each line, then check the result",
    "نموذج تعليمي · اقرأ كل سطر ثم تحقّق من نتيجته"
  ]) + "</small>" + rows(item) + "<details><summary>" + t([
    "How to read the notation",
    "كيف تقرأ الرموز؟"
  ]) + "</summary><p>" + t([
    "These are short examples on paper. The complete program further down can run separately. Linux is the operating system. x86-64 names the processor instruction set. Intel syntax places the destination first when there is one. The System V AMD64 ABI is the agreement that tells functions how to exchange values.",
    "هذه أمثلة قصيرة للتتبّع على الورق. يمكنك تشغيل البرنامج الكامل الوارد لاحقاً بصورة مستقلة. لينكس نظام التشغيل، وx86-64 اسم مجموعة تعليمات المعالج. نكتب الوجهة أولاً بصياغة Intel عند وجودها. تحدّد اتفاقية System V AMD64 ABI كيف تتبادل الدوال القيم."
  ]) + "</p><p>" + t([
    "A register is a named place in the processor. EAX is a 32-bit register, AL its lowest eight bits. An address locates a byte in memory. Square brackets describe an address calculation. Values with 0x or letters A–F use base sixteen.",
    "السجل (register) مكان له اسم داخل المعالج. يسع EAX ‏32 بتاً ويشير AL إلى أدنى ثمانية منها. يحدّد العنوان موقع بايت في الذاكرة. نكتب حساب العنوان بين قوسين مربّعين. الأعداد التي تبدأ بـ 0x أو تضم حروفاً من A إلى F مكتوبة بالنظام الست عشري."
  ]) + "</p></details>" + (obj ? '<details class="compiler-reading"><summary>' + t([
    "From C to machine bytes",
    "من لغة C إلى بايتات الآلة"
  ]) + '</summary><pre dir="ltr" tabindex="0">' + highlighted(obj.source, "c") + "</pre><p>" + t(obj.idea) + "</p><small>" + t([
    "Observed GCC 16.2 · Instruction and encoded bytes",
    "قياس باستخدام GCC 16.2 · التعليمة وبايتات ترميزها"
  ]) + "</small>" + rows(obj) + "<p>" + t([
    "Save the function as sample.c. An object file holds compiled code before linking. Use these commands to inspect it locally. Other compiler versions may choose different instructions.",
    "احفظ الدالة باسم sample.c. يحتوي ملف الكائن على الشيفرة المترجمة قبل الربط. افحصه محلياً بالأمرين التاليين. قد تختار إصدارات أخرى من المترجم تعليمات مختلفة."
  ]) + '</p><pre dir="ltr" tabindex="0">gcc -O2 -fcf-protection=none -fno-align-functions -c sample.c\nobjdump -d -Mintel sample.o</pre></details>' : "") + '<nav class="path-links"><a href="#inside/' + id + '?view=model">' + t([
    "Step through the workshop",
    "تتبّع مثال الورشة"
  ]) + '</a><a href="#inside/' + id + '?view=program">' + t([
    "Complete program",
    "البرنامج الكامل"
  ]) + "</a></nav></section>";
}
