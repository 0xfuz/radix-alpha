import { courses } from "../reader/syllabus.js";
import { pair as p } from "./chapter.js";
function path(language, plan) {
  const all = courses.find((c)=>c.id === language).chapters.flatMap((c)=>c.topics);
  return plan.map(([title, intro, indices])=>({
      title,
      intro,
      topics: indices.map((i)=>all[i])
    }));
}
export const systems = {
  c: path("c", [
    [
      p("Your first source file", "ملفّك المصدري الأوّل"),
      p("Start with no programming experience. Read a short program from main, its starting function. Learn what the compiler translates and what the linker connects. A comment beginning with // runs to the end of the line and explains the source to a person.", "لا تحتاج إلى خبرة سابقة. ابدأ بقراءة برنامج صغير من دالة البداية main. تعرّف إلى ما يترجمه المترجم وما يجمعه الرابط. يبدأ التعليق بعلامة // ويستمر حتى نهاية السطر ليشرح الشيفرة للقارئ."),
      [
        0,
        1,
        2
      ]
    ],
    [
      p("Values, decisions and repetition", "القيم والقرارات والتكرار"),
      p("After reading a declaration, separate the type from the value. In const int limit = 3; the type is int and const prevents assignment through that name. Trace conversions before comparing numbers or repeating a step.", "بعد قراءة التصريح ميّز بين النوع والقيمة. في const int limit = 3; النوع هو int وتمنع const الإسناد من خلال الاسم. تتبّع تحويل الأنواع قبل المقارنة أو تكرار خطوة."),
      [
        3,
        4,
        5,
        6
      ]
    ],
    [
      p("Organize a small program", "نظّم برنامجاً صغيراً"),
      p("Use functions to work with arrays and strings. An address identifies a storage location. A pointer holds an address so another function can access an object. Learn to share declarations through a header file.", "استخدم الدوال لمعالجة المصفوفات والنصوص. يحدّد العنوان موضعاً في الذاكرة ويحتفظ المؤشّر بعنوان يتيح لدالة أخرى الوصول إلى كائن. تعلّم مشاركة التصريحات في ملف ترويسة."),
      [
        7,
        8,
        9,
        10,
        11,
        12
      ]
    ],
    [
      p("Storage, lifetime and file input", "التخزين والعمر وإدخال الملفات"),
      p("Once you can pass an address, ask how long its object exists. Scope tells where you may use a name. Storage duration tells how long storage lasts. Follow bytes from a file into a buffer and check how much input arrived before producing output.", "بعد تعلّم تمرير العنوان اسأل متى ينتهي عمر الكائن. يحدّد النطاق مواضع استخدام الاسم وتحدّد مدة التخزين زمن بقاء المساحة. تتبّع انتقال البايتات من الملف إلى مخزن وتحقّق من مقدار ما وصل قبل إصدار المخرجات."),
      [
        13,
        14,
        15,
        16,
        17,
        18
      ]
    ],
    [
      p("Debugging and memory safety", "التنقيح وسلامة الذاكرة"),
      p("Trace the first invalid assumption. Compare what the language permits with what a particular build reports.", "تتبّع أول افتراض خاطئ. قارن ما تسمح به اللغة بما يرصده بناء محدد للبرنامج."),
      [
        19,
        20,
        21,
        22,
        23
      ]
    ],
    [
      p("Review a repair", "راجع إصلاحاً"),
      p("Define the behavior to preserve, compare observations and document what remains uncertain.", "حدّد السلوك المطلوب الحفاظ عليه وقارن الملاحظات ودوّن ما لم تتأكّد منه."),
      [
        24,
        25,
        26
      ]
    ]
  ]),
  assembly: path("assembly", [
    [
      p("From bits to a processor", "من البتّ إلى المعالج"),
      p("No prerequisites. Start with two possible states. Group bits into a byte, read the same value in different number systems and locate it in a register or memory.", "لا متطلّبات سابقة. ابدأ بحالتين ممكنتين. اجمع البتّات في بايت واقرأ القيمة نفسها بأنظمة عد مختلفة وحدّد موضعها في سجلّ أو في الذاكرة."),
      [
        0,
        1,
        2,
        3,
        4
      ]
    ],
    [
      p("Read an instruction", "اقرأ تعليمة"),
      p("Identify the operation and the values it uses. Compare a copy with an addition. Track the destination and the status flags separately.", "حدّد العملية والقيم التي تستخدمها. قارن النسخ بالجمع وتتبّع الوجهة وأعلام الحالة كلّاً على حدة."),
      [
        5,
        6,
        7,
        8,
        9,
        10
      ]
    ],
    [
      p("Follow a decision", "تتبّع قراراً"),
      p("Use the flags left by a comparison to explain which instruction comes next. Then follow a loop to its exit.", "استعمل الأعلام الناتجة عن المقارنة لتفسير اختيار التعليمة التالية ثم تتبّع الحلقة حتى الخروج منها."),
      [
        11,
        12,
        13
      ]
    ],
    [
      p("Memory and calls", "الذاكرة واستدعاء الدوال"),
      p("Combine registers to calculate an address. Follow a call and its return using the stack.", "اجمع قيم السجلات لحساب عنوان. تتبّع استدعاء دالة والعودة منها باستخدام المكدّس."),
      [
        14,
        15,
        16,
        17,
        18
      ]
    ],
    [
      p("Read compiled bytes", "اقرأ البايتات بعد الترجمة"),
      p("Compare an instruction encoding with its printed form and the compiler’s source. Record the assumptions behind each interpretation.", "قارن ترميز التعليمة بشكلها المطبوع والشيفرة التي ترجمها المترجم. دوّن افتراضات كل تفسير."),
      [
        19,
        20,
        21
      ]
    ],
    [
      p("Independent interpretation", "التحليل المستقل"),
      p("Build a small mapping tool and test the limits of the conclusions its output supports.", "ابنِ أداة صغيرة لربط المواضع واختبر حدود ما يمكن استنتاجه من مخرجاتها."),
      [
        22,
        23
      ]
    ]
  ])
};
export function routeFor(route) {
  return route.startsWith("manual/") ? "#" + route : "#inside/" + route;
}
