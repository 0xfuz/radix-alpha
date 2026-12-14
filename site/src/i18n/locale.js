export function translate(lang, pair) {
  return pair[lang === "ar" ? 1 : 0];
}
export const labels = {
  workspace: [
    "Workspace",
    "مساحة العمل"
  ],
  simulations: [
    "Simulation lab",
    "مختبر المحاكاة"
  ],
  modules: [
    "Simulators",
    "المحاكيات"
  ],
  library: [
    "Field manual",
    "الدليل التقني"
  ],
  resources: [
    "Resources",
    "الموارد"
  ],
  register: [
    "Register lab",
    "مختبر السجلات"
  ],
  stack: [
    "Stack lab",
    "مختبر المكدس"
  ],
  heap: [
    "Heap lab",
    "مختبر الكومة"
  ],
  arena: [
    "Evidence desk",
    "مكتب الأدلة"
  ],
  local: [
    "Local session",
    "جلسة محلية"
  ],
  engine: [
    "Simulation engine",
    "محرك المحاكاة"
  ],
  ready: [
    "Ready",
    "جاهز"
  ],
  view: [
    "State viewport",
    "عارض الحالة"
  ],
  spatial: [
    "3D view",
    "عرض ثلاثي"
  ],
  table: [
    "Table",
    "جدول"
  ],
  orbit: [
    "Rotate camera",
    "تدوير الكاميرا"
  ],
  zoom: [
    "Zoom in",
    "تكبير"
  ],
  home: [
    "Reset camera",
    "استعادة زاوية العرض"
  ],
  inspect: [
    "State inspector",
    "فاحص الحالة"
  ],
  registerInspect: [
    "Register inspector",
    "فاحص السجل"
  ],
  bits: [
    "Bit editor",
    "محرر البتات"
  ],
  sequence: [
    "Instruction sequence",
    "تسلسل التعليمات"
  ],
  scenario: [
    "Guided scenario",
    "تجربة موجّهة"
  ],
  free: [
    "Free exploration",
    "استكشاف حر"
  ],
  step: [
    "Step forward",
    "خطوة للأمام"
  ],
  back: [
    "Step back",
    "خطوة للخلف"
  ],
  run: [
    "Run sequence",
    "تشغيل التسلسل"
  ],
  pause: [
    "Pause",
    "إيقاف مؤقت"
  ],
  reset: [
    "Reset simulation",
    "إعادة ضبط المحاكاة"
  ],
  apply: [
    "Apply",
    "تطبيق"
  ],
  live: [
    "Current state",
    "الحالة الحالية"
  ],
  note: [
    "Lab notes",
    "ملاحظات المختبر"
  ],
  guide: [
    "Open field manual",
    "فتح الدليل التقني"
  ],
  on: [
    "Nonzero byte",
    "بايت غير صفري"
  ],
  off: [
    "Zero byte",
    "بايت صفري"
  ],
  occupied: [
    "In use",
    "مستخدم"
  ],
  empty: [
    "Available",
    "متاح"
  ],
  flags: [
    "Status flags",
    "أعلام الحالة"
  ],
  selected: [
    "Selected byte",
    "البايت المحدد"
  ],
  select: [
    "Select",
    "تحديد"
  ],
  write: [
    "Write byte",
    "كتابة بايت"
  ],
  value: [
    "Value",
    "القيمة"
  ],
  operation: [
    "Operation",
    "العملية"
  ],
  size: [
    "Bytes",
    "بايتات"
  ],
  owner: [
    "Owner",
    "المالك"
  ],
  alias: [
    "Register alias",
    "اسم السجل"
  ],
  completed: [
    "Exercise verified",
    "تم التحقق من التمرين"
  ],
  validate: [
    "Verify outcome",
    "تحقق من النتيجة"
  ],
  next: [
    "Next",
    "التالية"
  ],
  applied: [
    "Applied",
    "مطبّقة"
  ],
  waiting: [
    "Queued",
    "في الانتظار"
  ],
  reference: [
    "Technical reference",
    "المرجع التقني"
  ],
  objective: [
    "Learning objective",
    "هدف التعلم"
  ],
  prereq: [
    "Prerequisites",
    "المتطلبات السابقة"
  ],
  why: [
    "How it works",
    "آلية العمل"
  ],
  expected: [
    "Expected observation",
    "الملاحظة المتوقعة"
  ],
  misconception: [
    "Common misconception",
    "فهم خاطئ شائع"
  ],
  criteria: [
    "Validation criteria",
    "معايير التحقق"
  ],
  experiment: [
    "Experiment",
    "التجربة"
  ],
  returnLab: [
    "Open simulator",
    "فتح المحاكي"
  ],
  mode: [
    "Mode",
    "النمط"
  ],
  address: [
    "Address",
    "العنوان"
  ],
  contents: [
    "Contents",
    "المحتوى"
  ],
  bytes: [
    "Bytes",
    "بايتات"
  ],
  language: [
    "العربية",
    "English"
  ],
  progress: [
    "Verified lessons",
    "الدروس المتحقق منها"
  ],
  close: [
    "Close",
    "إغلاق"
  ],
  unsigned: [
    "Unsigned decimal",
    "عشري بلا إشارة"
  ],
  signed: [
    "Signed decimal",
    "عشري بإشارة"
  ],
  memory: [
    "Little-endian bytes",
    "بايتات بترتيب النهاية الصغرى"
  ],
  state: [
    "State",
    "الحالة"
  ],
  manualOnly: [
    "Use free exploration to edit the model.",
    "استخدم الاستكشاف الحر لتعديل النموذج."
  ],
  validated: [
    "The observed state meets the lesson criteria.",
    "الحالة المرصودة تحقق معايير الدرس."
  ],
  incomplete: [
    "Complete the guided experiment and compare its final state.",
    "أكمل التجربة الموجّهة وقارن الحالة النهائية."
  ],
  saved: [
    "Saved on this device",
    "محفوظ على هذا الجهاز"
  ],
  storage: [
    "Device storage unavailable. Progress is kept for this session.",
    "تخزين الجهاز غير متاح. يُحفظ التقدم لهذه الجلسة."
  ],
  noWords: [
    "The active stack is empty. CALL or PUSH adds a word.",
    "المكدس النشط فارغ. تضيف CALL أو PUSH كلمة."
  ],
  nav: [
    "Navigation",
    "التنقل"
  ],
  sketch: [
    "Orthographic projection",
    "إسقاط متوازٍ"
  ]
};
export const errors = {
  verifierUnavailable: [
    "Automatic checking is unavailable here. Your answers remain on this page and have not been graded.",
    "التحقّق التلقائي غير متاح هنا. بقيت إجاباتك في الصفحة ولم تُقيّم."
  ],
  immediate: [
    "ADD RAX accepts a sign-extended 32-bit immediate.",
    "تقبل ADD RAX قيمة فورية بعرض 32 بت ممددة الإشارة."
  ],
  number: [
    "Enter a decimal, 0x hex or 0b binary integer.",
    "أدخل عدداً عشرياً أو سداسياً يبدأ بـ 0x أو ثنائياً يبدأ بـ 0b."
  ],
  width: [
    "The value exceeds the selected width.",
    "القيمة تتجاوز العرض المحدد."
  ],
  range: [
    "Index outside the model.",
    "الفهرس خارج النموذج."
  ],
  stackFull: [
    "The 16-word stack is full.",
    "المكدس ممتلئ."
  ],
  stackEmpty: [
    "The active stack is empty.",
    "المكدس فارغ."
  ],
  alignment: [
    "Align RSP to 16 bytes before the modeled CALL.",
    "يجب محاذاة RSP إلى 16 بايت قبل CALL."
  ],
  pushRange: [
    "Use a positive imm32 or zero (up to 0x7fffffff).",
    "استخدم قيمة بين صفر و0x7fffffff."
  ],
  owner: [
    "Use a short ASCII identifier starting with a letter.",
    "استخدم اسماً لاتينياً قصيراً يبدأ بحرف."
  ],
  duplicate: [
    "This owner already has a block.",
    "للمالك كتلة مخصصة بالفعل."
  ],
  size: [
    "Choose 1 to 64 bytes.",
    "اختر من 1 إلى 64 بايت."
  ],
  space: [
    "No contiguous free block fits the request.",
    "لا توجد كتلة حرة متصلة تكفي للطلب."
  ],
  unknownOwner: [
    "This owner has no active block.",
    "لا توجد كتلة نشطة لهذا المالك."
  ],
  historyFull: [
    "History is full. Reset to begin again.",
    "سجل الخطوات ممتلئ. أعد الضبط للمتابعة."
  ]
};
