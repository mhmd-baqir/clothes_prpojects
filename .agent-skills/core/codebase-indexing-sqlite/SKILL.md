---
name: codebase-indexing-sqlite
description: Index any software codebase locally with SQLite/FTS5 to locate files, symbols, components, routes, references, and relevant code before reading or changing it. Use from project initialization through MVP or simulation, frontend, backend, testing, release, incident response, and maintenance.
---

# Codebase Indexing with SQLite

Maintain one local, disposable SQLite/FTS5 index for the active project. Use it to reduce repeated full-tree searches and context load, while treating source files as the only source of truth. Re-open the returned source lines before making decisions or edits.

## Scope and activation

Activate this skill at the beginning of every repository-based task and keep it available throughout the project lifecycle: project discovery and initialization; MVP, simulation, and prototyping; frontend; backend; testing and quality; release; incident response; refactoring; upgrades; and maintenance.

Use one index per project root. In a monorepo, use one root index unless independent packages have separate ownership, policies, or toolchains that require separate roots. Do not create a sub-index merely to avoid inspecting the root index.

## المبدأ التشغيلي

**لا تبدأ تعديل الكود بالبحث النصي الشامل.** عند أول تعامل مع المشروع، هيّئ الفهرس، ثم استخدمه في كل طلب لاحق:

1. شغّل الفهرسة الأولية مرة واحدة.
2. قبل كل مهمة، حدّث الفهرس تفاضليًا للملفات المتغيرة أو نفّذ مزامنة سريعة.
3. ابحث في فهرس الرموز أولًا، ثم في مقاطع الكود عند الحاجة.
4. افتح فقط الملفات والأسطر التي أعادها الفهرس للتحقق.
5. بعد التعديل، أعد فهرسة الملفات المتأثرة فورًا.

## بدء الاستخدام

من جذر المشروع، شغّل:

```bash
python "<skill-root>/scripts/index_project.py" --root . --json
```

ينشئ ذلك `.code-index/index.sqlite3` مع WAL وفهارس FTS5. أضف `.code-index/` إلى `.gitignore` ما لم يكن الفريق يريد مشاركة الفهرس. استخدم المسار المطلق للسكربت الموجود داخل هذه المهارة.

للتحديث التفاضلي بعد تغييرات Git:

```bash
python "<skill-root>/scripts/index_project.py" --root . --changed --json
```

ولإعادة بناء ملف بعينه:

```bash
python "<skill-root>/scripts/index_project.py" --root . --paths src/auth.py app/routes.ts --json
```

## البحث قبل التعديل

ابدأ بالرمز أو اسم المسار المتوقع:

```bash
python "<skill-root>/scripts/search_index.py" "login" --db .code-index/index.sqlite3 --limit 12 --json
python "<skill-root>/scripts/search_index.py" "checkout route" --db .code-index/index.sqlite3 --limit 20
```

رتّب النتائج حسب الأولوية التالية:

1. تطابق اسم الدالة/الكلاس/المكون أو الاسم المؤهل.
2. تطابق المسار أو الصفحة أو الـroute.
3. تطابق توقيع الرمز والتوثيق.
4. تطابق محتوى الملف أو مقطع الرمز.

بعد نتيجة البحث، افتح نطاق الأسطر المحدد فقط، ثم تحقق من الاستيرادات والمتصلين المباشرين قبل التعديل. لا تُرجع عشرات الملفات إلى سياق الوكيل؛ يكفي أفضل النتائج ذات الصلة.

## ما الذي يفهرسه السكربت؟

- الملفات المدعومة ومعلومات الحجم والتعديل وSHA-256.
- دوال Python وكلاساته وثوابته عبر AST.
- دوال وكلاسات ومكونات وroutes في اللغات الأخرى عبر محللات نمطية آمنة.
- مقطع لكل ملف ومقطع لكل رمز، مع أرقام الأسطر.
- مراجع import/include/require وروابط شائعة.
- FTS5 مستقل للرموز وFTS5 للمقاطع، مع BM25 لترتيب النتائج.

اللغات الشائعة المدعومة تشمل Python وJavaScript/TypeScript وJSX/TSX و**Dart/Flutter** وJava وKotlin وGo وRust وPHP وRuby وC/C++ وC# وSwift وSQL وHTML/CSS/SCSS وVue وSvelte وShell وYAML وJSON. عند تعذر التحليل الدقيق، احتفظ بفهرسة الملف والمقطع ولا تخترع رموزًا.

### Flutter

يفهرس الامتداد `.dart` ويصنّف، عند ظهورها بوضوح، `flutter_widget` لـ `StatelessWidget` و`StatefulWidget` و`InheritedWidget` و`HookWidget` و`ConsumerWidget`، و`flutter_state` لفئات `State<T>`، و`flutter_build` لدوال `build`، و`flutter_route` لمصانع `GoRoute` و`MaterialPageRoute` و`CupertinoPageRoute` و`PageRouteBuilder`، و`flutter_provider` لأسماء Provider/Bloc/Cubit/Notifier. تُفهرس ملفات `lib/` و`test/` و`integration_test/` و`pubspec.yaml` كملفات ومقاطع، مع بقاء ملف `pubspec.lock` قابلًا للاستبعاد حسب السياسة.

## استراتيجية التحديث

- استخدم `mtime_ns + size + SHA-256` لتجاوز الملفات غير المتغيرة.
- استخدم `--changed` عندما يكون المشروع تحت Git؛ احذف الملفات التي اختفت من القرص في المزامنة الكاملة.
- أعد بناء FTS5 بعد دفعة تغييرات واحدة، لا بعد كل سطر.
- نفّذ المعاملة داخل transaction واحدة، مع `journal_mode=WAL` و`synchronous=NORMAL`.
- لا تفهرس `.git` و`node_modules` و`vendor` و`dist` و`build` و`target` والبيئات الافتراضية و`.code-index`.
- تجاهل الملفات الأكبر من الحد الآمن أو الثنائية، وسجّلها كغير مفهرسة عند الحاجة.
- بعد إنشاء ملف أو نقل/حذف ملف، نفّذ مزامنة قبل البحث التالي.

## التحديث التلقائي خارج الوكيل

لا تجعل الوكيل مسؤولًا عن المراقبة المستمرة. شغّل المراقب المستقل مرة واحدة في جلسة التطوير؛ فهو يستخدم polling محليًا متوافقًا مع Windows وLinux وmacOS، ويحدّث الملفات المتغيرة فقط، وينفّذ مزامنة كاملة عند اكتشاف حذف.

```bash
python "<skill-root>/scripts/watch_index.py" \
  --root . \
  --interval 1.5
```

اترك هذه العملية في نافذة طرفية أو خدمة تطوير منفصلة. للإيقاف استخدم `Ctrl+C`. لا تشغّل أكثر من مراقب واحد على نفس جذر المشروع حتى لا تتنافس عمليات SQLite. للاختبار لمرة واحدة استخدم:

```bash
python "<skill-root>/scripts/watch_index.py" --root . --once
```

المراقب لا يستبدل التحقق قبل التعديل: على الوكيل أن يستعلم عن الفهرس ثم يفتح المصدر الفعلي، لكنه لا يحتاج إلى تنفيذ أمر تحديث يدوي بعد كل تغيير لأن المراقب يتكفل بذلك.

## دورة الحياة الكاملة

### الاستكشاف والتهيئة

افهرس المستودع قبل إنشاء خريطة المشروع أو اختيار مواضع التنفيذ. حدّد نقاط الدخول، ملفات الحزم، جذور المصدر، الاختبارات، الإعدادات، حدود الكود المولد، ومجلدات الأسرار أو الاعتماديات المستبعدة.

### MVP والمحاكاة والنمذجة

أبقِ الفهرس على جذر المشروع أثناء تغير شاشات MVP أو المحاكاة. افهرس الصفحات والمسارات والحالات والبيانات الوهمية والخدمات المحاكية. قبل الانتقال للإنتاج، حدّث الفهرس وقارن مراجع MVP بمسارات الفرونت إند والباك إند المعتمدة، ولا تعتبر الفهرس دليلًا على جاهزية السلوك المحاكى للإنتاج.

### الفرونت إند

افهرس المكونات والصفحات والمسارات وhooks وحالة التطبيق والمخططات والأنماط والأصول واختبارات الوصول والمقارنة البصرية. بعد نقل route أو component، حدّث الفهرس قبل البحث عن المستوردين والمراجع.

### الباك إند

افهرس controllers وhandlers والخدمات وقواعد المجال والمخططات والترحيلات والمهام والطوابير والمحولات والإعدادات والاختبارات. استخدم المراجع لتتبع endpoint حتى التحقق والصلاحيات والتخزين وتشكيل الاستجابة.

### الاختبارات والجودة

استخدم الفهرس للوصول إلى أقرب اختبارات unit وintegration وcontract وbrowser وaccessibility وperformance وregression. الفهرس يساعد في اختيار التغطية لكنه لا يستبدل تشغيل الاختبارات. أعد الفهرسة بعد إضافة أو نقل الاختبارات والرموز.

### الإصدار والصيانة والحوادث

قبل الإصدار أو الترحيل أو إعادة الهيكلة أو التحقيق في حادثة أو ترقية اعتماديات، نفّذ مزامنة للفهرس. بعد التغيير البنيوي، تحقق من اختفاء المسارات المحذوفة ومن وصول المراجع إلى المسارات الحالية، وسجّل إحصاءات الفهرسة عند الحاجة.

## دورة العمل داخل الوكيل

### عند بداية المشروع

1. حدّد جذر المشروع.
2. افحص وجود `.code-index/index.sqlite3`.
3. إن لم يوجد، شغّل الفهرسة الأولية وانتظر نجاحها.
4. لا تنشئ فهرسًا ثانيًا لمسار فرعي إلا إذا كان المشروع monorepo وله قواعد مستقلة.

### عند كل طلب تغيير

1. شغّل مزامنة تفاضلية سريعة.
2. حوّل الطلب إلى أسماء محتملة: feature، route، component، service، table، endpoint، أو نص واجهة.
3. استعلم عن الرموز أولًا.
4. افتح أفضل 3–10 نتائج فقط، مع الأسطر المحيطة عند الضرورة.
5. افحص العلاقات الظاهرة: الاستيرادات، callers، routes، والمكونات المرتبطة.
6. عدّل أقل نطاق ممكن.
7. اختبر التغيير.
8. أعد فهرسة الملفات المتأثرة واذكر نتائج الفهرسة في ملخص المهمة.

### عند إنشاء كود جديد

1. ابحث عن النمط الأقرب: component/service/controller/test.
2. افحص conventions والمسار الذي يستخدمه المشروع.
3. أنشئ الملف أو الرمز في الموضع الناتج من الفهرس.
4. أعد الفهرسة فورًا حتى تصبح الإضافة قابلة للاكتشاف في الطلب التالي.

## مخطط SQLite

يحتوي الفهرس على جداول `meta`, `files`, `symbols`, `chunks`, و`refs`، وجدولي FTS5 هما `symbols_fts` و`chunks_fts`. لا تعتمد على رقم `id` خارج قاعدة الفهرس؛ استخدم `rel_path + line_start + qualname` كمرجع قابل للتفسير. يمكن قراءة المخطط عند الحاجة من السكربت `scripts/index_project.py`.

## قواعد الدقة والأمان

- لا تعدّل قاعدة البيانات المصدرية للمشروع؛ قاعدة الفهرس منفصلة داخل `.code-index`.
- لا تفهرس الأسرار أو ملفات `.env` أو مفاتيح الشهادات؛ أضفها إلى ignore قبل الفهرسة.
- لا تنفذ SQL أو كودًا مأخوذًا من نتيجة البحث.
- لا تعتبر نتيجة FTS دليلًا كافيًا؛ تحقق من الملف الفعلي قبل التعديل.
- عند وجود نتائج متعارضة، اعرض المسارات والأسطر واطلب تضييق النطاق بدل التخمين.

## التحقق من الأداء

استخدم مخرجات `--json` لتسجيل عدد الملفات والرموز والتغييرات. الهدف هو أن يكون الاستعلام محليًا ومحدودًا، وأن يعيد مواضع قابلة للفتح بدل محتوى المشروع كله. إذا أصبح الفهرس بطيئًا، تحقق من استبعاد مجلدات vendor/build، ومن استخدام `--changed` بدل إعادة الفهرسة الكاملة.

## موارد المهارة

- `scripts/index_project.py`: الإنشاء والتحديث التفاضلي والحذف وإعادة بناء FTS5.
- `scripts/search_index.py`: البحث المرتب وإخراج JSON مختصر للوكلاء.
- `scripts/watch_index.py`: مراقب polling مستقل للتحديث التلقائي خارج الوكيل.
- `templates/index-policy.md`: سياسة جاهزة لإضافتها إلى تعليمات المشروع.
