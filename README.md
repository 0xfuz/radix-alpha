# RADIX · Security Research Academy

**v0.1.0-alpha · Public testing in English and Arabic**

[Open RADIX](https://0xfuz.github.io/radix-alpha/) · [Share feedback](https://github.com/0xfuz/radix-alpha/issues/new/choose) · [Report a security concern privately](SECURITY.md) · [Alpha limits](ALPHA.md)

RADIX connects programming lessons to interactive computer models and original research artifacts. Every lesson and download is free. You can study without an account.

**نسخة ألفا للاختبار العام بالعربية والإنجليزية**

تربط راديكس دروس البرمجة بنماذج تفاعلية للحاسوب وملفات بحث أصلية. جميع الدروس والتنزيلات مجانية ومتاحة دون حساب. اختر «العربية» أعلى الصفحة للتبديل بين اللغتين.

[افتح راديكس](https://0xfuz.github.io/radix-alpha/) · [شارك ملاحظاتك](https://github.com/0xfuz/radix-alpha/issues/new/choose) · [أبلغ بسرّية عن مشكلة أمنية](SECURITY.md) · [حدود النسخة](ALPHA.md)

## Explore · ابدأ الاستكشاف

| Area · القسم | Try this · جرّب |
| --- | --- |
| [Academy](https://0xfuz.github.io/radix-alpha/#academy) | Read Python, C or Assembly examples line by line. اقرأ أمثلة بايثون وC والتجميع سطراً سطراً. |
| [Core](https://0xfuz.github.io/radix-alpha/#core/signedness) | Switch the interpretation of a byte, then step backward. غيّر تفسير البايت ثم ارجع خطوة. |
| [Labs](https://0xfuz.github.io/radix-alpha/#inside/labs) | Compare a prediction with the recorded Frost observations. قارن توقّعك بالقياسات المسجّلة في مختبر الصقيع. |
| [Arena](https://0xfuz.github.io/radix-alpha/#inside/arena) | Solve the five executable challenges offline. حلّ تحدّيات الملفات التنفيذية الخمسة دون اتصال. |
| [Arsenal](https://0xfuz.github.io/radix-alpha/#inside/tools) | Choose a tool for the evidence you need. اختر الأداة المناسبة للدليل المطلوب. |
| [Research Library](https://0xfuz.github.io/radix-alpha/#inside/library) | Explore five studies and download the notebook or review module. تصفّح خمس دراسات ونزّل الدفتر أو وحدة المراجعة. |
| [IDE](https://0xfuz.github.io/radix-alpha/#ide) | Edit and download a draft. Browser Python is optional. حرّر مسوّدة ونزّلها. تشغيل بايثون في المتصفّح اختياري. |

## Before opening a download · قبل فتح الملفات

Check the [29 SHA-256 digests](site/SHA256SUMS). Stop on a mismatch. Keep executable specimens in a disposable, offline Linux x86-64 VM without shared folders. Use an ordinary user, verify any enclosed checksums, then restore the snapshot. Use only the supplied examples. Models and historical case studies do not reproduce third-party vulnerabilities.

قارن الملفات [بالبصمات الـ٢٩](site/SHA256SUMS) وتوقّف عند أي اختلاف. افحص البرامج داخل آلة لينكس افتراضية مؤقتة بمعمارية x86-64 بلا شبكة أو مجلدات مشتركة. استخدم حساباً عادياً، وتحقّق من البصمات الداخلية إن وُجدت ثم استعد اللقطة. استخدم الأمثلة المرفقة وحدها. لا تعيد النماذج ودراسات الحالات التاريخية إنتاج ثغرات منتجات الغير.

## Feedback · الملاحظات

Tell us which step you tried, what you expected and what happened. The five bilingual forms cover lessons, bugs, language, simulations and labs or challenges. Public reports must omit personal data, credentials, flags and solutions. For sensitive findings use the [private channel](SECURITY.md).

اذكر الخطوة وما توقّعته وما حدث. تغطّي النماذج الخمسة الدروس والأعطال واللغة والمحاكاة والمختبرات أو التحدّيات. احذف من البلاغات العلنية البيانات الشخصية وبيانات الدخول والأعلام والحلول. استخدم [القناة الخاصة](SECURITY.md) للملاحظات الحسّاسة.

## Distribution · التوزيع

This repository contains a reviewed static build for `/radix-alpha/`. GitHub Actions checks [the file manifest](SITE.sha256) and publishes only `site/` on manual release. Verify a checkout with `sha256sum -c SITE.sha256` and `(cd site && sha256sum -c SHA256SUMS)`. A matching digest checks consistency with this revision. It cannot authenticate the revision itself.

يحتوي المستودع على نسخة ثابتة للمسار `/radix-alpha/`. يتحقّق سير النشر اليدوي من قائمة الملفات وينشر محتوى `site/` وحده. تطابق البصمات يثبت الاتساق مع النسخة ولا يثبت أصالة النسخة نفسها.

## Licensing · التراخيص

© 2026 [0xfuz](https://github.com/0xfuz) · Maintainer / المشرف

- Original software and example code · البرمجيات والشيفرة الأصلية — [MIT](LICENSE)
- Original educational materials · المواد التعليمية الأصلية — [CC BY 4.0](licenses/CC-BY-4.0.txt)
- [Attribution, mixed files and third-party terms · نسب العمل والملفات المختلطة وشروط الغير](NOTICES.md)
