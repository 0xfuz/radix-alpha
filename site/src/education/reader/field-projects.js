import { pair as p } from "./model.js";
export const fieldProjects = [
  {
    id: "assess-hex-viewer",
    hints: [
      p("Write the row starting offsets before formatting any text.", "اكتب إزاحات بدايات الصفوف قبل تنسيق النص."),
      p("A slice that ends beyond the file naturally gives a short final row. Preserve that length.", "يعطي الاقتطاع المنتهي بعد الملف صفاً أخيراً قصيراً بصورة طبيعية. احفظ طوله.")
    ]
  },
  {
    id: "assess-record-tool",
    hints: [
      p("Write down what each of the four header positions contributes.", "دوّن ما يضيفه كل موضع من مواضع الترويسة الأربعة."),
      p("Compare the decoded length with the measured remainder before interpreting the payload.", "قارن الطول المفكوك بالباقي المقاس قبل تفسير الحمولة.")
    ]
  },
  {
    id: "assess-elf-tool",
    hints: [
      p("Separate identification checks from typed fields in your offset table.", "افصل فحوص التعريف عن الحقول ذات الأنواع في جدول الإزاحات."),
      p("Compare the two version fields independently; matching a signature cannot validate either one.", "قارن حقلي الإصدار بصورة مستقلة؛ لا يثبت تطابق التوقيع صحة أيّ منهما.")
    ]
  },
  {
    id: "assess-asm-listing",
    hints: [
      p("Treat the next undecoded byte as an opcode only at an instruction boundary.", "عامل البايت التالي غير المفكوك كرمز عملية فقط عند حد تعليمة."),
      p("After the opcode require one immediate byte. Only then append a row and advance by two.", "بعد الرمز اشترط بايتاً فورياً واحداً. عندها فقط أضف الصف وتقدّم باثنين.")
    ]
  },
  {
    id: "assess-crash-tool",
    hints: [
      p("Separate validation of the heading, frame headers and final line.", "افصل التحقق من الترويسة وترويسات الإطارات والسطر الأخير."),
      p("Split the final line at the first colon-space. Preserve later punctuation inside the message.", "اقسم السطر الأخير عند أول نقطتين ومسافة واحتفظ بالترقيم اللاحق داخل الرسالة.")
    ]
  },
  {
    id: "assess-evidence-tool",
    hints: [
      p("Record the data used to calculate both length and digest.", "حدّد البيانات التي تحسب منها الطول والبصمة معاً."),
      p("Use a separate set of basenames to detect collisions independently of matching contents.", "استخدم مجموعة منفصلة للأسماء الأخيرة لكشف التصادم بمعزل عن تطابق المحتوى.")
    ]
  },
  {
    id: "assess-fieldkit",
    hints: [
      p("Draw one edge from each report key to the parser or collector that owns it.", "ارسم وصلة من كل مفتاح في التقرير إلى المحلّل أو الجامع المسؤول عنه."),
      p("Test the coordinator on a modified copy of the fixture directory to detect accidental reads from the original location.", "اختبر المنسّق بنسخة معدّلة من مجلد العينات لكشف القراءة العرضية من الموقع الأصلي.")
    ]
  }
];
