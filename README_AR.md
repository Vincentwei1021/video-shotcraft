<div align="center">

<picture>
  <source media="(prefers-color-scheme: dark)" srcset="./assets/brand/logo-mark-reverse.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/brand/logo-mark.svg">
  <img alt="video-shotcraft logo" src="./assets/brand/logo-mark.svg" width="96" height="96">
</picture>

# video-shotcraft

<a href="#support"><img src="https://img.shields.io/badge/%E2%98%95%20Support%20author-16803C?style=for-the-badge" alt="☕ Support author" height="32"></a>

[English](README.md) | [中文](README_CN.md) | [繁體中文](README_TW.md) | [日本語](README_JA.md) | [Русский](README_RU.md) | [Türkçe](README_TR.md) | **العربية**

[![Gallery](https://img.shields.io/badge/Gallery-live%20previews-d3923c)](https://vincentwei1021.github.io/video-shotcraft/) <a href="#wechat-community"><img src="https://img.shields.io/badge/WeChat%20community-07C160?style=flat&amp;logo=wechat&amp;logoColor=white" alt="WeChat community" height="20"></a>
[![Showcase](https://img.shields.io/badge/Showcase-community%20videos-7c3aed)](https://vincentwei1021.github.io/video-shotcraft/showcase.html)

[![GitHub stars](https://img.shields.io/github/stars/Vincentwei1021/video-shotcraft)](https://github.com/Vincentwei1021/video-shotcraft/stargazers)
[![License](https://img.shields.io/badge/license-Apache--2.0-blue)](LICENSE)
[![Claude Code](https://img.shields.io/badge/Claude%20Code-skill-d97757)](SKILL.md)
[![Codex](https://img.shields.io/badge/Codex-skill-10a37f)](SKILL.md)
[![AtomGit Star](https://atomgit.com/VincentWei/video-shotcraft/star/badge.svg)](https://atomgit.com/VincentWei/video-shotcraft)

<a href="https://trendshift.io/repositories/88911?utm_source=repository-badge&amp;utm_medium=badge&amp;utm_campaign=badge-repository-88911" target="_blank" rel="noopener noreferrer"><img src="https://trendshift.io/api/badge/repositories/88911" alt="Vincentwei1021%2Fvideo-shotcraft | Trendshift" width="250" height="55"/></a>

<img src="./assets/readme/cover.webp" width="100%" alt="Six Gallery shots, left to right, top to bottom: graze-face-tour, logo-shrink-wordmark-lockup, panel-grid-moves, product-card-progressive-assemble, space-camera-moves · exploded-view, spotlight-hero-card">

[**▶ استعراض جميع 150 لقطة (shots) في المعرض (Gallery)**](https://vincentwei1021.github.io/video-shotcraft/) · [**🎬 مشاهدة معرض أعمال المجتمع (Showcase)**](https://vincentwei1021.github.io/video-shotcraft/showcase.html)

</div>

## ماذا يفعل

أخبر Claude Code أو Codex "اصنع فيديو ترويجياً لمنتجي". يلتقط الوكيل (agent) صفحاتك الحقيقية، يختار اللقطات (shots)
من مكتبة وصفات الحركة المعدة، يرسم القصة المصورة للفيلم، يحركه باستخدام
[Remotion](https://www.remotion.dev/)، يقطعه على الإيقاع، يضيف التصميم الصوتي، يفحص كل إطار ويسلمك
ملف MP4 جاهزاً يمكنك الاستمرار في تعديله.

إنه ليس مولد فيديو. كل إطار يُرسم بالكود من لقطات شاشتك ونصوصك الخاصة، لذا النتيجة حادة، متوافقة مع العلامة التجارية وقابلة للتعديل بالكامل.

**كيف يعمل**

![حلقة سير عمل مدتها ثماني ثوانٍ: المنتج → التقاط الصفحات الحقيقية → القصة المصورة (storyboard) مع بطاقات وصفات اللقطات → التحريك في Remotion → مزامنة الإيقاع والتصميم الصوتي → العرض وفحص جودة الإطارات → MP4 وMotion Workbench ومسودة JianYing](assets/readme/workflow.gif)

## ما الجديد

> [!IMPORTANT]
> ### 🎬 2026-10 · تحديث مكتبة اللقطات
> تم صقل جميع العروض التوضيحية البالغ عددها 216 ومراجعتها. أفضل الإصدارات تشكل الآن
> **124 بطاقة / 150 لقطة**، مع معاينات معرض جديدة وعلامة video-shotcraft التجارية.

- **2026-09 · [Motion Workbench](#motion-workbench).** استمر في تعديل الفيلم المسلم في محرر متصفح على نمط CapCut.
- **2026-08 · [video-talkcraft](https://github.com/Vincentwei1021/video-talkcraft)**، الشقيق المخصص لفيديوهات السرد: يدخل النص والتعليق الصوتي، وتُقفل كل نبضة حركة على الصوت
  ([78 معاينة سرد](https://vincentwei1021.github.io/video-talkcraft/)).
- **2026-08 · تصدير JianYing (CapCut CN).** يصبح الفيلم النهائي مسودة JianYing قابلة للتعديل: مقاطع لكل لقطة، مسارات ترجمة أصلية، مسارات SFX/BGM منفصلة. جرى التحقق منه على JianYing Pro 11.2 لنظام macOS
  ([دليل](references/jianying-export.md)).

## ❤️ الرعاة

<table>
<tr>
<td align="center" valign="middle" width="25%">
  <a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_ar"><picture>
    <source media="(prefers-color-scheme: dark)" srcset="./assets/readme/sponsors/hiapi-logo-dark.svg">
    <source media="(prefers-color-scheme: light)" srcset="./assets/readme/sponsors/hiapi-logo-light.svg">
    <img src="./assets/readme/sponsors/hiapi-logo-light.svg" width="180" alt="شعار HiAPI">
  </picture></a><br>
  <a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_ar"><b>HiAPI</b></a>
</td>
<td>
  <p><b>HiAPI | صور ولقطات إضافية وتعليق صوتي وموسيقى ومؤثرات صوتية للفيديو الترويجي بمفتاح API واحد</b></p>
  <p>يتولى video-shotcraft اللقطات والتحريك، ويوفر HiAPI المواد الناقصة. اربط <b>خادم MCP المستضاف</b> (<code>https://mcp.hiapi.sh/mcp</code>) مع Claude Code أو Codex وأنشئ المواد أثناء العمل، دون حسابات منفصلة لأدوات الصور والفيديو والصوت.</p>
  <p>🖼️ <b>الصور والخلفيات</b>: Seedream 5.5 (من &#36;0.0156/صورة)، Nano Banana 3 (من &#36;0.0286/صورة)، GPT Image 2.6<br>
  🎬 <b>اللقطات الإضافية</b>: Seedance 2.0-mini (من &#36;0.0177/ثانية)، Kling 4.5 (من &#36;0.0631/ثانية)، Veo 3.1<br>
  🎙️ <b>التعليق الصوتي والمؤثرات</b>: ElevenLabs (المؤثرات الصوتية &#36;0.0029/ثانية)<br>
  🎵 <b>الموسيقى</b>: MiniMax Music 3 (نحو &#36;0.16 للدقيقة)</p>
  <p>أكثر من 150 نموذجًا برصيد واحد. الدفع حسب الاستخدام دون رسوم شهرية، و<b>تُعاد تكلفة المهام الفاشلة تلقائيًا</b>.</p>
  <p>🎁 <b>حصريًا لمستخدمي video-shotcraft</b>: سجّل عبر <a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_ar">هذا الرابط</a> لتحصل على <b>200 نقطة رصيد مجانية</b>، و<b>5% إضافية على أول شحن للرصيد</b> (الجزء الإضافي حتى &#36;5) فوق المكافأة المعتادة التي تصل إلى 12%.</p>
  <p><a href="https://hiapi.ai/invite/shotcraft?utm_source=github&amp;utm_medium=sponsor&amp;utm_campaign=video-shotcraft&amp;utm_content=readme_ar">جرّب HiAPI ←</a></p>
</td>
</tr>
<tr>
<td align="center" valign="middle" width="25%">
  <a href="https://aws.amazon.com/"><img src="./assets/readme/sponsors/aws.svg" width="200" alt="AWS logo"></a><br>
  <a href="https://aws.amazon.com/"><b>AWS</b></a>
</td>
<td>
  <p>تقدم Amazon Web Services (AWS) خدمات حوسبة سحابية موثوقة وقابلة للتوسع، بما في ذلك الحوسبة والتخزين والذكاء الاصطناعي.</p>
  <p><a href="https://aws.amazon.com/">استكشف AWS →</a></p>
</td>
</tr>
</table>

## التثبيت

مصمم ومضبوط لـ Claude Code و Codex. أبسط طريقة هي إعطاء الوكيل الرابط:

```text
Install this skill for me: https://github.com/Vincentwei1021/video-shotcraft
```

أو باستخدام CLI الخاص بـ [skills](https://skills.sh/):

```bash
npx skills add Vincentwei1021/video-shotcraft
```

أو يدوياً:

```bash
git clone https://github.com/Vincentwei1021/video-shotcraft.git
cd video-shotcraft
ln -s "$(pwd)" ~/.claude/skills/video-shotcraft   # Claude Code
ln -s "$(pwd)" ~/.codex/skills/video-shotcraft    # Codex
```

في البر الرئيسي للصين، استنسخ من مرآة AtomGit إذا كان GitHub بطيئاً:
`git clone https://atomgit.com/VincentWei/video-shotcraft.git`.

## الاستخدام

صف الفيلم فقط. لا حاجة لأمر.

| قل | ما يحدث |
|---|---|
| `Use video-shotcraft to make a promo for my product.` | يقدم الوكيل قالب Ink Press ويسأل عما إذا كنت تريد استخدامه، ثم يلتقط صفحاتك ويبني الفيلم |
| `Make a launch film for this repo with the Ink Press template.` | أسرع مسار: لقطات شاشتك، نصوصك وشعارك موضوعة في قالب تم التحقق منه |
| `Use the deck-deal-flyin and row-embed shot cards to present this feature.` | تختار اللقطات بالاسم (انسخ الأسماء مباشرة من المعرض) |
| `Design a product close-up inspired by spotlight-hero-card.` | لقطة واحدة، معدلة لمنتجك |

## مكتبة اللقطات

124 بطاقة وصفة في 10 فئات، 150 لقطة إجمالاً. ابحث ورشِّح وانسخ أسماء البطاقات في
[المعرض](https://vincentwei1021.github.io/video-shotcraft/).

<table>
<tr>
<td align="center" width="50%"><b>الافتتاحية والعلامة التجارية</b> · 11 لقطة<br><img src="./assets/readme/examples/opening.webp" width="100%" alt="text-as-mask: لوحة تحكم تُرى من خلال حروف عملاقة"><br><sub>text-as-mask: المنتج يظهر من خلال العنوان</sub></td>
<td align="center" width="50%"><b>الكاميرا</b> · 13 لقطة<br><img src="./assets/readme/examples/camera.webp" width="100%" alt="exploded-view: صفحة تميل في 3D وأجزاؤها تطير بعيداً"><br><sub>exploded-view: الصفحة تميل وتتفكك</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>الانتقالات</b> · 19 لقطة<br><img src="./assets/readme/examples/transition.webp" width="100%" alt="card-flock-tumble: بطاقات تتدحرج لتصبح كلمة عملاقة"><br><sub>card-flock-tumble: سرب من البطاقات يصبح العنوان الرئيسي</sub></td>
<td align="center" width="50%"><b>الطباعة</b> · 25 لقطة<br><img src="./assets/readme/examples/typography.webp" width="100%" alt="flying-words: كلمات الميزات تطير عبر نفق"><br><sub>flying-words: نفق كلمات يتحول إلى الشعار</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>ظهور عناصر الواجهة</b> · 22 لقطة<br><img src="./assets/readme/examples/ui-entrance.webp" width="100%" alt="card-stack: مروحة من بطاقات الوصفات تُوزع"><br><sub>card-stack: مروحة من البطاقات تُوزع في مكانها</sub></td>
<td align="center" width="50%"><b>التفاعل</b> · 13 لقطة<br><img src="./assets/readme/examples/interaction.webp" width="100%" alt="palette-theme-ripple: تغيير سمة يتموج عبر التطبيق"><br><sub>palette-theme-ripple: سمة جديدة تتموج عبر واجهة المستخدم</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>البيانات</b> · 9 لقطات<br><img src="./assets/readme/examples/data.webp" width="100%" alt="axis-rescale-shock: رسم بياني يرتفع ومحوره يعاد قياسه"><br><sub>axis-rescale-shock: الارتفاع يكسر المحور</sub></td>
<td align="center" width="50%"><b>الضوء والتركيز</b> · 23 لقطة<br><img src="./assets/readme/examples/effects.webp" width="100%" alt="spotlight-sweep: ضوء كاشف يكشف العنوان"><br><sub>spotlight-sweep: ضوء مسرحي يجد العنوان</sub></td>
</tr>
<tr>
<td align="center" width="50%"><b>الإيقاع</b> · 8 لقطات<br><img src="./assets/readme/examples/rhythm.webp" width="100%" alt="paparazzi-flash: ثلاث ومضات تقطع بين قصات"><br><sub>paparazzi-flash: ثلاث ومضات، ثلاث قصات، رقم واحد</sub></td>
<td align="center" width="50%"><b>الخاتمة</b> · 7 لقطات<br><img src="./assets/readme/examples/outro.webp" width="100%" alt="input-morph-assemble: مربع إدخال يصبح الشعار"><br><sub>input-morph-assemble: مربع الدردشة يبني الشعار</sub></td>
</tr>
</table>

توجد كل بطاقة في `references/shots/<category>/<card>.md`، مع تنفيذ Remotion الخاص بها في
`demos/<category>/<card>/` (انظر [demos/README.md](demos/README.md) لكيفية توصيل واحدة بمشروعك).

## Motion Workbench

بعد التسليم تفتح المهارة (skill) محرراً على نمط CapCut في متصفحك
(`node workbench/scripts/open.mjs <project>`). يُقسم الفيلم إلى مسارات اللقطات، الانتقالات، الترجمة والمؤثرات الصوتية
تماماً كما تم تأليفها. حدد أي لقطة لتعديل نصها، أحجام الخطوط والألوان، نقل، قص أو تغيير سرعة المقاطع،
اسحب أياً من 150 لقطة من المكتبة، ثم صدِّر باستخدام Remotion. المعاينة والعرض متطابقان على مستوى الإطار.

![Motion Workbench](workbench/docs/overview.png)

[دليل Workbench، كل لوحة مع لقطات شاشة](workbench/GUIDE.md) (بالصينية) ·
[عقد التكامل](references/workbench.md)

## ما تحصل عليه

| المخرجات | التفاصيل |
|---|---|
| الفيلم النهائي | `MP4`، 1920×1080، 30 إطاراً في الثانية، h264، مع الموسيقى والتصميم الصوتي |
| مشروع Remotion | المصدر الكامل لفيلمك: كل لقطة هي مكون React يمكنك أنت أو الوكيل تغييره |
| Motion Workbench | تفتح بعد التسليم: المسارات، لوحة الخصائص (inspector)، إعادة التوقيت، تبديل اللقطات، التصدير ([التفاصيل](#motion-workbench)) |
| مسودة JianYing | اختياري: مشروع JianYing (CapCut CN) قابل للتعديل مع مقاطع لكل لقطة، ترجمة ومسارات صوتية |
| النشر الاجتماعي | اختياري، عند الطلب: انشر الفيلم النهائي عبر Upload-Post إلى TikTok و Instagram و YouTube و LinkedIn و X والمزيد. أكد الترجمة والمنصات، ثم نفّذ تشغيلاً تجريبياً (dry-run) قبل النشر ([دليل](references/publish-upload-post.md)). أو انشر من حساباتك عبر ViceVox ([دليل](references/publish-vicevox.md)) |

ضمن الحزمة أيضاً: مكونات Remotion قابلة لإعادة الاستخدام (كاميرا صفحة 2.5D، ترجمات، قطعات فلاش، عدّادات أرقام متدحرجة)، أدوات بحث وتنزيل المؤثرات الصوتية (SFX) من Freesound،
5 مسارات BGM، سكربتات التقاط الصفحات، وطريقة الإنتاج نفسها (التقاط، التوجيه المرئي، رسم القصة المصورة،
التصميم الصوتي، مزامنة الإيقاع، فحص الجودة النهائي) في [references/](references/pipeline.md).

## معرض أعمال المجتمع (Showcase)

**شارك فيلمك.** صنعت شيئاً باستخدام video-shotcraft؟
[أرسله](https://github.com/Vincentwei1021/video-shotcraft/issues/new?template=showcase.yml) مع
نموذج Issue الخاص بـ Showcase. بعد المراجعة يظهر على
[صفحة Showcase](https://vincentwei1021.github.io/video-shotcraft/showcase.html).

## المتطلبات

| يحتاج | لـ |
|---|---|
| Node.js و npm | عرض Remotion، القالب والمنضدة |
| ffmpeg / ffprobe | فحوصات الإطارات وفحص الجودة النهائي |
| [uv](https://docs.astral.sh/uv/) | فقط لتحليل إيقاع BGM (يشغل نص Python لمرة واحدة) |
| puppeteer | فقط لالتقاط الصفحة؛ نص الالتقاط يثبته عند الطلب |

يحمّل Remotion متصفح Chrome بلا واجهة (headless) الخاص به عند أول عملية عرض. تم الاختبار على macOS؛ يعمل Linux مع الملاحظات أدناه.

<details>
<summary><b>ملاحظات Linux بلا رأس / CI</b></summary>

العرض على صندوق Linux بلا رأس (مختبر: نواتان، Node 22) يصطدم بثلاثة جدران:

1. **حد التزامن.** يفشل `remotion still/render` مع "Maximum for --concurrency is 2" على أجهزة قليلة النوى. مرر `--concurrency=1`.
2. **إزالة وضع بلا رأس القديم.** أسقط Chrome/Chromium الحديث وضع بلا رأس القديم، لذا توجيه Remotion إلى Chromium النظام يفشل في الإطلاق. استخدم ملفاً تنفيذياً من chrome-headless-shell بدلاً من Chrome الكامل.
3. **CDN محظور.** إذا كان remotion.media غير قابل للوصول (شائع في البر الرئيسي للصين)، يفشل تنزيل headless-shell التلقائي. مرر `--browser-executable=<path-to-local chrome-headless-shell>`.

باستخدام هذه الأعلام الثلاثة، يعمل عرض الإطارات من القالب المدمج.

</details>

<details>
<summary><b>هيكل المستودع</b></summary>

```text
video-shotcraft/
├── SKILL.md                 # Agent entry point and core production rules
├── references/
│   ├── pipeline.md          # End-to-end production workflow
│   ├── shots/               # 124 shot recipe cards in 10 functional categories
│   ├── sequences/           # Reusable full-video structures and sequence patterns
│   ├── aesthetic-rules.md   # Visual QA criteria
│   ├── music-beat-sync.md   # BGM analysis and beat-sync methodology
│   ├── sound-design.md      # Sound-design guidance and examples
│   ├── sfx-sourcing.md      # Freesound search, download, analysis and credits
│   ├── jianying-export.md   # JianYing (CapCut CN) project-export guide
│   ├── publish-upload-post.md # Optional social publishing (Upload-Post API)
│   ├── publish-vicevox.md     # Optional social publishing (ViceVox API)
│   └── workbench.md         # Motion workbench: manifest contract + editability rules
├── demos/                   # Remotion reference implementations (same categories)
├── gallery/                 # Static motion-preview Gallery
├── template/                # Runnable complete video template
├── jianying-export/         # JianYing draft installers (mac tested / win untested)
├── publish/                 # Optional social publisher (stdlib-only Python) + offline tests
├── workbench/               # Post-delivery motion workbench (Vite + Remotion Player)
└── assets/
    ├── lib/                 # Reusable Remotion components
    ├── scripts/             # Page capture + Freesound CLI and offline tests
    └── audio/
        └── bgm/             # 5 BGM options; SFX downloaded per project
```

للاطلاع على سير العمل الكامل راجع [SKILL.md](SKILL.md)، و[خط الإنتاج](references/pipeline.md) و[معايير الجودة المرئية](references/aesthetic-rules.md).

</details>

## الصوت والأصول

تأتي المؤثرات الصوتية مباشرة من [Freesound](https://freesound.org)، ويتم تنزيلها في مشروع كل فيديو.
تمت إزالة مكتبة المؤثرات الصوتية المشتركة. يغطي [دليل التوريد](references/sfx-sourcing.md) البحث،
تصفية CC0 / CC BY، تنزيل معاينات MP3، القياسات، وبيانات المصدر/الاعتمادات. تعتمد أداة CLI المكتوبة بلغة Python
على المكتبة القياسية فقط؛ ويتطلب التنزيل والتحليل وجود FFmpeg. لا يلزم مفتاح API.
يغطي [تصميم الصوت](references/sound-design.md) التوقيت والمزج. يحتفظ القالب بصوته التاريخي الثابت
للتشغيل وفحوصات الانحدار؛ تستمد فيديوهات المنتجات الجديدة مؤثراتها الصوتية من Freesound.
تبقى خيارات الموسيقى الخلفية في `assets/audio/bgm/`.

لقطات الشاشة المدمجة مع القالب هي أصول توضيحية. استبدلها بلقطات شاشة منتجك
قبل النشر، وتحقق مما إذا كانت هناك حاجة لإخفاء هوية أي بيانات منتج أو عميل أو بيانات شخصية.

## الترخيص

- الكود والتوثيق: [Apache-2.0](LICENSE).
- صوت Freesound: كل ملف بموجب ترخيصه المسجل؛ احتفظ ببيان المشروع (manifest) وانشر اعتمادات CC BY المطلوبة.
- الموسيقى الخلفية: راجع [ATTRIBUTION.md](assets/audio/ATTRIBUTION.md). الصوت التاريخي للقالب: راجع [اعتمادات القالب](template/public/audio/ATTRIBUTION.md).
- لـ [Remotion](https://www.remotion.dev/)
  [ترخيصها](https://github.com/remotion-dev/remotion/blob/main/LICENSE.md) الخاص: مجاني للأفراد والفرق الصغيرة، وقد تحتاج الشركات إلى ترخيص مدفوع.

## الإشادات

تم استخلاص العديد من الوصفات من خلال دراسة لغة الحركة في أفلام المنتجات الرسمية المتميزة، بما في ذلك
العروض الترويجية من **ClickUp, Perplexity, Slack, Notion, Figma, Framer, Bear, Raycast, Pitch, Miro, Superhuman و
Loom**. توثق البطاقات التقنيات (التوقيت، منحنيات التسارع (easing)، تنسيق الحركة) المعاد تنفيذها من الصفر؛ لا توجد لقطات
أو أعمال فنية أو أصول علامات تجارية من هذه الأفلام. جميع العلامات التجارية تعود لأصحابها، ولا ترتبط أي من هذه
الشركات بهذا المشروع ولا تؤيده.

استلهم سير عمل توريد Freesound من **[vibe-motion/sound](https://github.com/vibe-motion/sound)**.
شكرًا لمؤلفيه على مشاركة نهج اختيار الأصوات حسب أوصاف المصدر، والمدة، وعدد التنزيلات، وعدد التقييمات، والتراخيص. تم تنفيذ CLI البحث/التنزيل في Video Shotcraft بشكل مستقل.

شكرًا أيضًا لـ **[Remotion](https://www.remotion.dev/)**، التي تشغل كل العروض التوضيحية والقوالب هنا؛
**[Freesound](https://freesound.org)** ومساهميها لمؤثرات المشروع الصوتية؛
**[Mixkit](https://mixkit.co/)** للموسيقى الخلفية والصوت التاريخي للقالب؛ مجتمعات إحساس اللعبة
والرسوم المتحركة التي أسهمت مبادئها المنشورة في إلهام عدة بطاقات؛ و **Claude Code**، التي بُنيت بها هذه
المكتبة، وتكررت، وخضعت لضمان الجودة باستخدام نفس سير العمل الذي تعلمه المهارة.

<a id="support"></a>

## ☕ دعم هذا المشروع

إذا ساعدك هذا المشروع، فأنت مرحب بك لشراء قهوة لي ودعم تطويره وصيانته المستمرة.

<a href="https://ko-fi.com/vincentwei"><img src="https://storage.ko-fi.com/cdn/kofi2.png?v=6" alt="Buy me a coffee on Ko-fi" height="40"></a>

إكرامية لمرة واحدة على Ko-fi ببطاقة أو PayPal. في البر الرئيسي للصين؟ استخدم WeChat أدناه:

<img src="assets/wechat-sponsor.jpg" alt="WeChat sponsorship QR code" width="280">

امسح باستخدام WeChat؛ أي مبلغ مُقدر. على الهاتف، احفظ الصورة واخترها من ألبومك في ميزة المسح في WeChat.

الرعاية اختيارية تمامًا. النجوم، الملاحظات، والمشاركة مرحب بها بنفس القدر. الرعاية لا تغير شروط ترخيص هذا المشروع.

## تابعني

<p>
  <a href="https://x.com/VincentWei93"><img alt="Follow Vincent on X" src="https://img.shields.io/badge/X-Follow_Me-000000?style=for-the-badge&logo=x&logoColor=white"></a>
  <a href="https://www.douyin.com/user/MS4wLjABAAAAK1pkjBxilk2Oi_9h_vFyD-lTAu9CTlvhmOtkosDvvxg"><img alt="Follow Vincent on Douyin" src="https://img.shields.io/badge/Douyin-Follow_Me-000000?style=for-the-badge&logo=tiktok&logoColor=white"></a>
  <a href="https://xhslink.cn/m/At9iP2d5C1V"><img alt="Follow Vincent on Red Note" src="https://img.shields.io/badge/Red_Note-Follow_Me-FF2442?style=for-the-badge&logo=xiaohongshu&logoColor=white"></a>
</p>

## سجل النجوم

<a href="https://www.star-history.com/?repos=Vincentwei1021%2Fvideo-shotcraft&type=date&legend=top-left">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=Vincentwei1021/video-shotcraft&type=date&theme=dark&legend=top-left&sealed_token=DQ8_yn0k8in6tP80CRd9Ghuk1fcdEW7poFh9ticGB3wMNO-E_i6g51sUiQWCAQYP0u0bjRweuIfGoRS8FnrIz86oFp1lcl5zu2vrEJrQOoNvwdUSwmm8XNPkAiln1o-EBAX0uU8k6ReIlSRufGLqpoxsWshMSZ9mmok6ox5XXIUO77b7zOgp2yRIH6yR" />
    <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=Vincentwei1021/video-shotcraft&type=date&legend=top-left&sealed_token=DQ8_yn0k8in6tP80CRd9Ghuk1fcdEW7poFh9ticGB3wMNO-E_i6g51sUiQWCAQYP0u0bjRweuIfGoRS8FnrIz86oFp1lcl5zu2vrEJrQOoNvwdUSwmm8XNPkAiln1o-EBAX0uU8k6ReIlSRufGLqpoxsWshMSZ9mmok6ox5XXIUO77b7zOgp2yRIH6yR" />
    <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=Vincentwei1021/video-shotcraft&type=date&legend=top-left&sealed_token=DQ8_yn0k8in6tP80CRd9Ghuk1fcdEW7poFh9ticGB3wMNO-E_i6g51sUiQWCAQYP0u0bjRweuIfGoRS8FnrIz86oFp1lcl5zu2vrEJrQOoNvwdUSwmm8XNPkAiln1o-EBAX0uU8k6ReIlSRufGLqpoxsWshMSZ9mmok6ox5XXIUO77b7zOgp2yRIH6yR" />
  </picture>
</a>

<a id="wechat-community"></a>

## 💬 مجتمع WeChat

للانضمام إلى مجتمع Vincent للذكاء الاصطناعي، امسح رمز QR أدناه باستخدام WeChat وأضف حساب «宇宙常数» إلى جهات اتصالك. سيدعوك هذا الحساب بعد ذلك إلى المجموعة لمناقشة تطبيقات الذكاء الاصطناعي والبرمجة وإنشاء الفيديو.

<a href="assets/wechat-group.png?v=contact-eb806142-v2"><img src="assets/wechat-group.png?v=contact-eb806142-v2" alt="رمز QR لإضافة حساب 宇宙常数 إلى جهات اتصال WeChat" width="400"></a>

هذا الرمز لإضافة جهة اتصال، وليس للانضمام المباشر إلى المجموعة. على الهاتف، احفظ الصورة، ثم افتح ميزة المسح في WeChat واخترها من ألبومك.

إذا واجهت مشكلة في إضافة الحساب أو الانضمام إلى المجموعة، [تواصل مع Vincent على X](https://x.com/VincentWei93).
