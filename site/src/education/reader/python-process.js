import { pair as p } from "./model.js";
import { example, workshop } from "./construction.js";
export const processLesson = workshop({
  id: "py-process-result",
  title: p("Record a process result without confusing its streams", "تسجيل نتيجة عملية دون خلط مجريَي خرجها"),
  minutes: 27,
  concept: p("A process is an operating-system instance of a running program. A parent process can start a known child and wait for a result. Three observations answer different questions: the numeric exit status, ordinary output and diagnostic output. The original collector recorded a child that exited with status one. Zero bytes of ordinary output did not mean success; the diagnostic stream contained the explanation. Keep the streams separate in a research record.", "العملية نسخة برنامج قيد التشغيل يديرها نظام التشغيل. تستطيع عملية أصل بدء عملية فرعية معلومة وانتظار نتيجتها. تجيب ثلاث مشاهدات عن أسئلة مختلفة: حالة الخروج العددية والخرج العادي وخرج التشخيص. سجّل الجامع الأصلي عملية فرعية خرجت بالحالة واحد. لم يعن غياب بايتات الخرج العادي النجاح، فقد احتوى مجرى التشخيص التفسير. احفظ المجريين منفصلين في السجل البحثي."),
  syntax: p("subprocess.run receives a list containing a program and its arguments. sys.executable identifies the active Python interpreter. -I uses Python's isolated interpreter mode and -B suppresses bytecode cache files. A single '-' tells it to read source from standard input. input supplies only the fixed original fixture from this pack. capture_output stores both streams; timeout caps waiting time and check=False lets the caller inspect a nonzero status. Interpreter isolation is not a sandbox for submitted programs.", "تتلقّى subprocess.run قائمة بالبرنامج ووسائطه. يحدّد sys.executable مفسّر بايثون النشط. يستخدم -I نمط المفسّر المعزول ويمنع -B ملفات التخزين المؤقّت للبايت كود. تعني '-' المفردة قراءة المصدر من المدخل القياسي. يزوّد input فقط مصدر العينة الأصلية الثابتة من الحزمة. تحفظ capture_output مجريَي الخرج وتحدّ timeout زمن الانتظار وتتيح check=False فحص حالة غير صفرية. لا يشكّل عزل المفسّر صندوقاً آمناً لبرامج يقدّمها المستخدم."),
  build (i) {
    const expr = [
      "run.returncode",
      "len(run.stdout)",
      "run.stderr.startswith(b'Traceback')"
    ][i];
    return example([
      [
        "from pathlib import Path",
        "Identify the fixed original source file.",
        "عيّن ملف المصدر الأصلي الثابت."
      ],
      [
        "import subprocess",
        "Use the process-management library.",
        "استعمل مكتبة إدارة العمليات."
      ],
      [
        "import sys",
        "Locate this Python interpreter.",
        "حدّد مسار المفسّر الحالي."
      ],
      [
        "source = Path('import_note.py').read_bytes()",
        "Read the reviewed fixture supplied with the course.",
        "اقرأ العينة المراجعة المرفقة مع الدورة."
      ],
      [
        "run = subprocess.run([sys.executable, '-I', '-B', '-'],",
        "Invoke that interpreter directly with a fixed argument list.",
        "استدعِ المفسّر مباشرة بقائمة وسائط ثابتة."
      ],
      [
        "                     input=source, capture_output=True, timeout=3, check=False)",
        "Capture the fixed trial's streams and status separately.",
        "احفظ مجريَي التجربة الثابتة وحالتها منفصلة."
      ],
      [
        "print(" + expr + ")",
        "Report only the selected observation from the child.",
        "اعرض المشاهدة المختارة وحدها من العملية الفرعية."
      ]
    ], [
      "1",
      "0",
      "True"
    ][i], p("The reference checks run this original Python specimen externally. The reader displays the verified observations. The teaching example provides no facility to execute a learner's draft.", "تشغّل فحوص المرجع عيّنة بايثون الأصلية خارجياً ويعرض القارئ المشاهدات المتحقق منها. لا يوفر المثال وسيلة لتنفيذ مسوّدة المتعلم."));
  },
  fault: "import subprocess\nsubprocess.run(['./missing-fieldkit-command'], check=False)",
  diagnosis: p("FileNotFoundError here occurs before a child starts. There is no child exit status to interpret. Distinguish failure to launch from the supplied fixture's nonzero status after launch.", "تحدث FileNotFoundError هنا قبل بدء عملية فرعية فلا توجد حالة خروج لتفسيرها. ميّز إخفاق الإطلاق عن حالة العينة غير الصفرية بعد بدء العملية."),
  task: p("Repeat the reviewed fixture and test whether the captured stderr begins with the traceback heading. Keep its stdout length separate.", "أعد تشغيل العينة المراجعة وافحص هل يبدأ خرج الخطأ بترويسة التتبّع وسجّل طول الخرج العادي منفصلاً."),
  starter: "from pathlib import Path\nimport subprocess\nimport sys",
  hints: [
    p("Use the supplied source without modifying it.", "استعمل المصدر المرفق كما هو."),
    p("Inspect run.stderr as bytes.", "افحص run.stderr كبايتات.")
  ],
  independent: p("Write a one-page acquisition record for this fixed specimen with interpreter version, exit status, stdout length and the final diagnostic category. Explain how a reader could still analyze the archived traceback without starting a process.", "اكتب سجل اكتساب من صفحة لهذه العينة الثابتة يشمل الإصدار وحالة الخروج وطول الخرج العادي والفئة النهائية. اشرح كيف يمكن تحليل التتبّع المؤرشف دون بدء عملية."),
  question: p("How many ordinary-output bytes did the original child produce?", "كم بايت خرج عادي أنتجت العملية الفرعية الأصلية؟"),
  answer: "0",
  why: p("Its uncaught conversion exception was written to the diagnostic stream.", "كُتب استثناء التحويل غير المعالج على مجرى التشخيص."),
  reference: "https://docs.python.org/3/library/subprocess.html#subprocess.run"
});
