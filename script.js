(function () {
  'use strict';

  /* ================= Content (Arabic default / English) ================= */
  var UI = {
    ar: {
      dir: 'rtl', title: 'Ragheb Mostafa | مقدم أنظمة وحلول رقمية',
      meta: 'Ragheb Mostafa — مقدم أنظمة وحلول رقمية: أنظمة عيادات وأعمال، بوتات Telegram، تطبيقات، وتقارير ولوحات متابعة.',
      sidebarRole: 'مقدم أنظمة وحلول رقمية\nأنظمة عيادات وأعمال · بوتات · تقارير',
      nav: { home: 'الرئيسية', about: 'عني', services: 'خدماتي', projects: 'المشاريع', experience: 'الخبرة', process: 'طريقة الشغل', contact: 'تواصل معي' },
      menuOpen: 'فتح القائمة', menuClose: 'إغلاق القائمة',
      themeToLight: '☀ الوضع الفاتح', themeToDark: '☾ الوضع الليلي',
      themeLabel: 'تبديل الوضع الليلي والنهاري',
      langToggle: 'English', langLabel: 'Switch to English',
      ownerEntry: 'إدارة المشاريع', addMedia: 'إضافة صور وفيديو لهذا المشروع', adminBadge: 'وضع المالك', previewAsClient: 'معاينة كعميل', galleryPrev: 'الصورة السابقة', galleryNext: 'الصورة التالية', galleryOf: 'من', enlargeImage: 'تكبير الصورة', closeImage: 'إغلاق الصورة',
      greeting: 'أهلًا، أنا', heroRole: 'مقدم أنظمة وحلول رقمية',
      heroValue: 'سيستم يسهّل عليك شغلك', heroValueSub: 'ابني شغلك وموقعك بالطريقة اللي تريحك',
      heroTagline: 'أقدم أنظمة عملية تحل مشكلة حقيقية في الشغل اليومي، بمنطق واضح وأمان ودقة، وتكون جاهزة للاستخدام الفعلي مش مجرد شكل حلو.',
      roles: ['أنظمة عيادات وأعمال', 'بوتات Telegram وأتمتة', 'تطبيقات عملية وآمنة', 'تقارير ولوحات متابعة'],
      whatsapp: 'واتساب', call: 'اتصال', viewProjects: 'شوف المشاريع',
      heroPoints: [
        ['منطق قبل الشكل', 'أبدأ من طريقة الشغل الحقيقية، وبعدين أبني النظام حواليها.'],
        ['أمان ودقة', 'صلاحيات واضحة وحماية للبيانات وحسابات مدروسة.'],
        ['جاهز للاستخدام', 'منتج عملي ينفع يتطور بعد التسليم من غير ما يبدأ من الصفر.']
      ],
      aboutTitle: 'عني',
      about: [
        'أقدم أنظمة وحلولًا رقمية مبنية بلغات برمجة وتقنيات حديثة، مع اهتمام خاص بمنطق العمل والأمان والدقة وسهولة الاستخدام. هدفي إن النظام يخدم الشغل اليومي فعلًا: يقلل اللخبطة، يحفظ البيانات، ويخلي كل خطوة واضحة للي بيستخدمه.',
        'أستعين بأدوات AI كمساعد لتسريع التنفيذ، بينما أتولى أنا فهم المشكلة وتصميم منطق النظام ومراجعة النتائج واختبارها، حتى يخرج المنتج قويًا وجاهزًا للاستخدام الحقيقي.',
        'خلفيتي في إدارة العمليات وتحليل البيانات بتساعدني أفهم الشغل من ناحية صاحب العمل والمستخدم في نفس الوقت. درست جزءًا كبيرًا من دبلومة Data Analysis، وأعمل بـ Excel وPower Query وPower BI، ولدي معرفة بـ Tableau، وأطوّر مهاراتي في SQL وPython.',
        'اشتغلت قرابة خمس سنين في مراكز الاتصال، منها سنتين في قيادة فريق من عشرة أفراد، وده علّمني أقرأ الأرقام ومؤشرات الأداء وأحوّلها لقرارات عملية داخل أي نظام أقدمه.'
      ],
      skillsTitle: 'مهارات وأدوات',
      skills: ['تصميم منطق الأنظمة', 'أنظمة عيادات وأعمال', 'Telegram Bots', 'أتمتة وتنبيهات', 'Excel & Power Query', 'Power BI', 'Tableau', 'تحليل بيانات وتقارير', 'CRM Systems', 'قيادة فرق', 'KPI Reporting', 'أطوّر مهاراتي في SQL وPython'],
      servicesTitle: 'خدماتي',
      servicesIntro: 'كل خدمة تبدأ من فهم الشغل اليومي، وبعدين تتحول لنظام واضح يقدر فريقك يستخدمه بثقة.',
      services: [
        { icon: '✚', title: 'أنظمة إدارة للعيادات والأعمال', text: 'حجز وتنظيم انتظار وملفات وروشتات وتقارير ومصروفات، مع صلاحيات منفصلة لكل دور وحماية للبيانات. النظام يتصمم على طريقة شغلك، مش قالب جاهز يفرض عليك طريقة جديدة.', items: ['استقبال وحجز وقوائم انتظار', 'ملفات ومتابعة وتقارير', 'صلاحيات وحماية بيانات'] },
        { icon: '➤', title: 'بوتات Telegram وأتمتة', text: 'بوتات بأزرار سهلة للمتابعة والتنبيهات والطلبات وخدمة العملاء، بدل الشغل اليدوي المتكرر. المنطق يتصمم على شرطك أنت: إمتى ينبه، وإمتى يسكت، وإيه اللي يعتبر نتيجة صحيحة.', items: ['مراقبة وتنبيهات ذكية', 'أزرار سهلة بدل الأوامر', 'تحكم في الفئات والحدود'] },
        { icon: '▯', title: 'تطبيقات وأنظمة ويب عملية', text: 'منتج كامل بمنطق مدروس: حسابات وتنبيهات ونسخ احتياطي وحماية، وبنية تسمح بالتطوير وإضافة مزايا بعد كده من غير إعادة بناء من الصفر.', items: ['حسابات وتنبيهات دقيقة', 'نسخ احتياطي وحماية', 'قابلية تطوير مستمرة'] },
        { icon: '▥', title: 'تقارير ولوحات متابعة Dashboard', text: 'تحويل البيانات المبعثرة لتقارير واضحة بـ Excel وPower BI تساعد صاحب الشغل يشوف الصورة ويقرر بسرعة، بدل جداول طويلة محدش بيقرأها.', items: ['تقارير مبيعات وربحية', 'مؤشرات أداء واضحة', 'لوحات متابعة دورية'] }
      ],
      projectsTitle: 'المشاريع',
      projectsIntro: 'مشاريع حقيقية بمنطق مدروس. افتح «تفاصيل المشروع» تحت كل مشروع عشان تشوف المشكلة والحل ونقاط القوة.',
      details: 'تفاصيل المشروع', problem: 'المشكلة', solution: 'الحل والمنطق', strengths: 'نقاط القوة',
      techLabel: 'التقنيات', visit: 'زيارة المشروع', watchVideo: 'تشغيل الفيديو',
      videosTitle: 'فيديوهات المشروع', watchOnYouTube: 'شاهد على يوتيوب',
      videoTypes: { promo: 'برومو', explainer: 'شرح كامل', update: 'تحديث' },
      videoDescriptions: { promo: 'نظرة سريعة في دقيقتين', explainer: 'جولة كاملة في السيستم خطوة بخطوة', update: 'آخر تحديثات السيستم' },
      youtubeChannel: 'قناة يوتيوب Ragheb Systems',
      experienceTitle: 'الخبرة',
      experienceIntro: 'خبرة العمليات وقيادة الفرق هي الأساس اللي ببني عليه منطق الأنظمة: أفهم الشغل اليومي والأرقام قبل ما أحوّلها لنظام.',
      experience: [
        { date: 'يونيو 2024 — يونيو 2026', title: 'قائد فريق — Diamond Group', text: 'قيادة فريق من عشرة أفراد على أهداف مبيعات: متابعة العمولات والأهداف وتقارير الجودة وسير العمل على أنظمة CRM، والأرقام اليومية اللي بتحرك نسبة التحويل.' },
        { date: 'نوفمبر 2023 — أبريل 2024', title: 'خدمة عملاء ثم مرشد للجدد — Vodafone Egypt', text: 'التعامل مع مكالمات العملاء، ثم إرشاد الموظفين الجدد خلال أسابيعهم الأولى في الشغل.' },
        { date: 'نوفمبر 2021 — أكتوبر 2023', title: 'أخصائي خدمة عملاء — Xceed', text: 'الحفاظ على التزام بمؤشرات الأداء أكثر من 90% لسنتين متتاليتين، وتدريب الموظفين الجدد اعتمادًا على أداء ثابت وجودة موثوقة عبر مؤشرات متعددة.' }
      ],
      educationTitle: 'التعليم والتطوير',
      education: 'خلفية أكاديمية في نظم المعلومات الإدارية (MIS). درست جزءًا كبيرًا من دبلومة Data Analysis وتشمل Excel وPower BI ومعرفة بـ Tableau، وأطوّر مهاراتي في SQL وPython.',
      processTitle: 'طريقة الشغل',
      processIntro: 'أربع خطوات واضحة من أول كلامنا لحد ما النظام يبقى شغال في إيد فريقك.',
      process: [
        ['نفهم المشكلة', 'نسمع الشغل اليومي زي ما بيحصل فعلًا: مين بيعمل إيه، وإيه اللي بيضيع وقت أو بيسبب لخبطة.'],
        ['نصمم المنطق', 'نرسم منطق النظام قبل الشكل: الخطوات والصلاحيات والحسابات والحالات الاستثنائية.'],
        ['ننفذ ونختبر', 'التنفيذ بلغات برمجة وتقنيات حديثة، مع مراجعة واختبار على حالات حقيقية من شغلك.'],
        ['نسلم ونطوّر', 'تستلم منتجًا جاهزًا للاستخدام، مبني بطريقة تسمح بإضافة مزايا وتطويره بعد كده.']
      ],
      contactTitle: 'تواصل معي',
      contactIntro: 'عندك عيادة أو شغل محتاج نظام يرتبه؟ ابعتلي وصفًا بسيطًا للمشكلة، ونبدأ من فهم الشغل اليومي.',
      contact: { whatsapp: 'واتساب', call: 'اتصال', email: 'البريد الإلكتروني', youtube: 'يوتيوب', location: 'الموقع', locationValue: 'الجيزة، مصر' },
      footer: 'Ragheb Mostafa — مقدم أنظمة وحلول رقمية',
      owner: {
        title: 'إدارة المشاريع (وضع المالك)',
        notice: 'تنبيه مهم: التعديلات هنا بتتحفظ كمسودة في المتصفح ده بس، ومش بتتنشر لباقي الزوار. عشان تنشرها للكل، صدّر ملف JSON من هنا وابعه/ارفعه مع ملفات الصور والفيديو عشان يتحط في الموقع. الموقع الثابت على GitHub/Vercel ما يقدرش ينشر من المتصفح بأمان من غير خادم وتسجيل دخول. رابط ?admin=1 بيظهر أدوات التعديل المحلية بس؛ أي حد يعرف الرابط يقدر يفتح المحرر، لكن تعديلاته تفضل في متصفحه ومش بتتنشر للكل.',
        add: '+ مشروع جديد', exportBtn: 'تصدير JSON', importBtn: 'استيراد JSON', reset: 'رجوع للمشاريع الأصلية',
        listTitle: 'مشاريعك (رتّب بالأسهم)', edit: 'تعديل', del: 'حذف', up: '↑', down: '↓',
        newTitle: 'مشروع جديد', editTitle: 'تعديل مشروع', save: 'حفظ المشروع', cancel: 'إلغاء',
        saved: 'اتحفظت المسودة في المتصفح ده.', deleted: 'اتحذف المشروع من المسودة.',
        exported: 'تم تصدير ملف JSON. ابعه عشان يتنشر للكل.',
        imported: 'تم الاستيراد وحفظه كمسودة في المتصفح ده.',
        importError: 'ملف الاستيراد مش صالح. اتأكد إنه ملف JSON صدّرته من هنا.',
        resetDone: 'رجعنا للمشاريع الأصلية في المسودة.',
        confirmDelete: 'تحذف المشروع ده من المسودة؟', confirmReset: 'ترجع للمشاريع الأصلية وتلغي تعديلات المسودة؟',
        needTitle: 'اكتب عنوان المشروع بالعربي أو الإنجليزي على الأقل.',
        badUrl: 'فيه رابط مش صالح. الروابط لازم تبدأ بـ https:// أو http://',
        labels: {
          kickerAr: 'تصنيف المشروع (عربي)', kickerEn: 'Project category (English)',
          titleAr: 'عنوان المشروع (عربي) *', titleEn: 'Project title (English)',
          descAr: 'وصف قصير (عربي)', descEn: 'Short description (English)',
          problemAr: 'المشكلة (عربي)', problemEn: 'The problem (English)',
          solutionAr: 'الحل والمنطق (عربي)', solutionEn: 'Solution & logic (English)',
          strengthsAr: 'نقاط القوة (عربي — كل نقطة في سطر)', strengthsEn: 'Strengths (English — one per line)',
          tags: 'وسوم (افصل بفاصلة)', tech: 'التقنيات / Technologies',
          link: 'رابط المشروع أو التجربة (اختياري)',
          gallery: 'معرض صور المشروع', galleryUpload: 'ارفع صورة أو أكثر من جهازك', galleryUrl: 'أو أضف صورة برابط', addGalleryUrl: 'إضافة الصورة', galleryHelp: 'اختار أكثر من صورة مرة واحدة، رتّبها بالأسهم، وحدد صورة الغلاف اللي هتظهر أول صورة للعميل. العميل يقدر يقلب بين الصور بالسحب أو الأسهم.', galleryEmpty: 'لسه مفيش صور في المعرض.', captionAr: 'تعليق الصورة (عربي)', captionEn: 'Image caption (English)', cover: 'الغلاف', setCover: 'تعيين كغلاف', removeImage: 'حذف الصورة', moveImageUp: 'تقديم الصورة', moveImageDown: 'تأخير الصورة',
          video: 'فيديو المشروع', videoUrl: 'رابط فيديو: YouTube أو Vimeo أو MP4/WebM', videoUpload: 'أو ارفع فيديو MP4/WebM من جهازك',
          featured: 'مشروع مميز', clearImage: 'حذف الصورة', clearVideo: 'حذف الفيديو'
        }
      }
    },
    en: {
      dir: 'ltr', title: 'Ragheb Mostafa | Digital Systems & Solutions Provider',
      meta: 'Ragheb Mostafa — Digital Systems & Solutions Provider: clinic and business systems, Telegram bots, apps, reports and dashboards.',
      sidebarRole: 'Digital Systems & Solutions Provider\nClinic & business systems · Bots · Reports',
      nav: { home: 'Home', about: 'About', services: 'Services', projects: 'Projects', experience: 'Experience', process: 'How I Work', contact: 'Contact' },
      menuOpen: 'Open menu', menuClose: 'Close menu',
      themeToLight: '☀ Light mode', themeToDark: '☾ Dark mode',
      themeLabel: 'Toggle dark and light mode',
      langToggle: 'العربية', langLabel: 'التبديل إلى العربية',
      ownerEntry: 'Manage projects', addMedia: 'Add images & video to this project', adminBadge: 'Owner mode', previewAsClient: 'Preview as client', galleryPrev: 'Previous image', galleryNext: 'Next image', galleryOf: 'of', enlargeImage: 'Enlarge image', closeImage: 'Close image',
      greeting: "Hello, I'm", heroRole: 'Digital Systems & Solutions Provider',
      heroValue: 'A system that makes your work easier', heroValueSub: 'Build your work and website the way that suits you',
      heroTagline: 'I deliver practical systems that solve a real problem in daily work — with clear logic, security, and accuracy — ready for real use, not just a nice-looking screen.',
      roles: ['Clinic & business systems', 'Telegram bots & automation', 'Practical, secure apps', 'Reports & dashboards'],
      whatsapp: 'WhatsApp', call: 'Call', viewProjects: 'View projects',
      heroPoints: [
        ['Logic before looks', 'I start from how the work actually happens, then build the system around it.'],
        ['Security & accuracy', 'Clear permissions, protected data, and carefully designed calculations.'],
        ['Ready to use', 'A practical product that can keep evolving after delivery instead of starting over.']
      ],
      aboutTitle: 'About',
      about: [
        'I deliver digital systems and solutions built with programming languages and modern technologies, with special attention to business logic, security, accuracy, and ease of use. My goal is a system that truly serves daily work: less confusion, protected data, and every step clear to the person using it.',
        'I use AI tools as an assistant to speed up execution, while I personally own understanding the problem, designing the system logic, and reviewing and testing the results — so the product comes out strong and ready for real use.',
        'My background in operations management and data analysis helps me see the work from both the owner’s and the user’s side. I completed a large part of a Data Analysis diploma, I work with Excel, Power Query, and Power BI, I have working knowledge of Tableau, and I am developing my SQL and Python skills.',
        'I spent nearly five years in call centers, including two years leading a team of ten. That taught me to read numbers and performance indicators and turn them into practical decisions inside every system I deliver.'
      ],
      skillsTitle: 'Skills & Tools',
      skills: ['System logic design', 'Clinic & business systems', 'Telegram Bots', 'Automation & alerts', 'Excel & Power Query', 'Power BI', 'Tableau', 'Data analysis & reporting', 'CRM Systems', 'Team leadership', 'KPI Reporting', 'Developing SQL & Python skills'],
      servicesTitle: 'Services',
      servicesIntro: 'Every service starts with understanding the daily work, then becomes a clear system your team can use with confidence.',
      services: [
        { icon: '✚', title: 'Clinic & Business Management Systems', text: 'Booking, waiting queues, files, prescriptions, reports, and expenses, with separate permissions for each role and protected data. The system is designed around how you work — not a ready-made template forcing a new way on you.', items: ['Reception, booking & waiting queues', 'Files, follow-up & reports', 'Permissions & data protection'] },
        { icon: '➤', title: 'Telegram Bots & Automation', text: 'Bots with easy buttons for monitoring, alerts, requests, and customer service instead of repetitive manual work. The logic follows your rules: when to alert, when to stay silent, and what counts as a correct result.', items: ['Smart monitoring & alerts', 'Easy buttons instead of commands', 'Control over categories & limits'] },
        { icon: '▯', title: 'Practical Apps & Web Systems', text: 'A complete product with well-designed logic: calculations, alerts, backups, and protection, on a foundation that allows new features later without rebuilding from scratch.', items: ['Accurate calculations & alerts', 'Backup & protection', 'Built to keep evolving'] },
        { icon: '▥', title: 'Reports & Dashboards', text: 'Turning scattered data into clear reports with Excel and Power BI, so the business owner can see the picture and decide quickly instead of reading long tables nobody opens.', items: ['Sales & profitability reports', 'Clear performance indicators', 'Recurring follow-up dashboards'] }
      ],
      projectsTitle: 'Projects',
      projectsIntro: 'Real projects with carefully designed logic. Open “Project details” under any project to see the problem, the solution, and its strengths.',
      details: 'Project details', problem: 'The problem', solution: 'Solution & logic', strengths: 'Strengths',
      techLabel: 'Technologies', visit: 'Visit project', watchVideo: 'Play video',
      videosTitle: 'Project videos', watchOnYouTube: 'Watch on YouTube',
      videoTypes: { promo: 'Promo', explainer: 'Full explainer', update: 'Update' },
      videoDescriptions: { promo: 'A quick two-minute look', explainer: 'A complete step-by-step tour of the system', update: 'The latest system updates' },
      youtubeChannel: 'Ragheb Systems on YouTube',
      experienceTitle: 'Experience',
      experienceIntro: 'Operations and team-leadership experience is the foundation I build system logic on: I understand the daily work and the numbers before turning them into a system.',
      experience: [
        { date: 'Jun 2024 — Jun 2026', title: 'Team Leader — Diamond Group', text: 'Led a team of ten on sales targets: commission and target tracking, QA reporting, and CRM workflows, plus the daily numbers that kept conversion moving.' },
        { date: 'Nov 2023 — Apr 2024', title: 'Customer Service, then Pre-Mentor — Vodafone Egypt', text: 'Handled customer calls, then mentored new agents through their first weeks on the floor.' },
        { date: 'Nov 2021 — Oct 2023', title: 'Customer Service Specialist — Xceed', text: 'Maintained over 90% KPI adherence for two consecutive years and trained new hires, recognized for consistent quality and reliability across multiple service metrics.' }
      ],
      educationTitle: 'Education & Development',
      education: 'Academic background in Management Information Systems (MIS). I completed a large part of a Data Analysis diploma covering Excel and Power BI with working knowledge of Tableau, and I am developing my SQL and Python skills.',
      processTitle: 'How I Work',
      processIntro: 'Four clear steps, from our first conversation until the system is running in your team’s hands.',
      process: [
        ['Understand the problem', 'We look at the daily work as it really happens: who does what, and what wastes time or causes confusion.'],
        ['Design the logic', 'We map the system logic before the look: steps, permissions, calculations, and edge cases.'],
        ['Build & test', 'Built with programming languages and modern technologies, reviewed and tested on real cases from your work.'],
        ['Deliver & evolve', 'You receive a product ready to use, built so new features can be added and developed later.']
      ],
      contactTitle: 'Contact',
      contactIntro: 'Do you run a clinic or a business that needs a system to organize it? Send me a simple description of the problem, and we will start from the daily work.',
      contact: { whatsapp: 'WhatsApp', call: 'Call', email: 'Email', youtube: 'YouTube', location: 'Location', locationValue: 'Giza, Egypt' },
      footer: 'Ragheb Mostafa — Digital Systems & Solutions Provider',
      owner: {
        title: 'Manage Projects (Owner Mode)',
        notice: 'Important: edits here are saved as a draft in this browser only and are not published to other visitors. To publish them for everyone, export the JSON file here and send/commit it together with the image/video files so they can be added to the site. A static GitHub/Vercel site cannot securely publish from the browser without a backend and sign-in. The ?admin=1 link only reveals the local editor; anyone who knows it can open the editor, but their edits stay in their own browser and are not published for everyone.',
        add: '+ New project', exportBtn: 'Export JSON', importBtn: 'Import JSON', reset: 'Reset to original projects',
        listTitle: 'Your projects (reorder with arrows)', edit: 'Edit', del: 'Delete', up: '↑', down: '↓',
        newTitle: 'New project', editTitle: 'Edit project', save: 'Save project', cancel: 'Cancel',
        saved: 'Draft saved in this browser.', deleted: 'Project removed from the draft.',
        exported: 'JSON exported. Send it to publish for everyone.',
        imported: 'Imported and saved as a draft in this browser.',
        importError: 'That import file is not valid. Make sure it is a JSON file exported from here.',
        resetDone: 'Draft reset to the original projects.',
        confirmDelete: 'Delete this project from the draft?', confirmReset: 'Reset to the original projects and discard draft edits?',
        needTitle: 'Enter a project title in Arabic or English at least.',
        badUrl: 'One of the links is not valid. Links must start with https:// or http://',
        labels: {
          kickerAr: 'Project category (Arabic)', kickerEn: 'Project category (English)',
          titleAr: 'Project title (Arabic)', titleEn: 'Project title (English) *',
          descAr: 'Short description (Arabic)', descEn: 'Short description (English)',
          problemAr: 'The problem (Arabic)', problemEn: 'The problem (English)',
          solutionAr: 'Solution & logic (Arabic)', solutionEn: 'Solution & logic (English)',
          strengthsAr: 'Strengths (Arabic — one per line)', strengthsEn: 'Strengths (English — one per line)',
          tags: 'Tags (comma-separated)', tech: 'Technologies',
          link: 'Project or demo link (optional)',
          gallery: 'Project image gallery', galleryUpload: 'Upload one or more images from your device', galleryUrl: 'Or add an image by URL', addGalleryUrl: 'Add image', galleryHelp: 'Choose several images at once, reorder them with the arrows, and choose the cover image clients see first. Clients can swipe or use arrows to move through the gallery.', galleryEmpty: 'No gallery images yet.', captionAr: 'Image caption (Arabic)', captionEn: 'Image caption (English)', cover: 'Cover', setCover: 'Set as cover', removeImage: 'Remove image', moveImageUp: 'Move image earlier', moveImageDown: 'Move image later',
          video: 'Project video', videoUrl: 'Video link: YouTube, Vimeo, or MP4/WebM', videoUpload: 'Or upload an MP4/WebM video from your device',
          featured: 'Featured project', clearImage: 'Remove image', clearVideo: 'Remove video'
        }
      }
    }
  };

  UI.ar.heroName = 'Ragheb Mostafa';
  UI.en.heroName = 'Ragheb Mostafa';
  UI.ar.ownerEntry = 'إدارة الموقع';
  UI.en.ownerEntry = 'Site admin';
  function bi(ar, en) { return { ar: ar, en: en }; }
  function proj(o) {
    o.images = Array.isArray(o.images) ? o.images : (o.image ? [o.image] : []);
    o.coverImageId = o.coverImageId || (o.images[0] && o.images[0].id) || '';
    o.image = o.images.filter(function (img) { return img.id === o.coverImageId; })[0] || o.images[0] || null;
    o.video = o.video || null; o.videos = Array.isArray(o.videos) ? o.videos : []; o.link = o.link || '';
    o.featured = !!o.featured; return o;
  }

  var DEFAULT_PROJECTS = [
    proj({
      id: 'pediatric-clinic', featured: true, visual: 'clinic',
      visualLabel: bi('عيادة أطفال · عربي · أوفلاين', 'Pediatric clinic · Arabic · Offline'),
      kicker: bi('نظام إدارة عيادة', 'Clinic Management System'),
      title: bi('سيستم إدارة عيادة أطفال', 'Pediatric Clinic Management System'),
      desc: bi('نظام عربي كامل لعيادة أطفال: استقبال وحجز وانتظار وكشف وروشتة وحساب جرعات ونمو وتطعيمات وتقارير، ويشتغل حتى لو الإنترنت قطع.',
               'A complete Arabic system for a pediatric clinic: reception, booking, waiting queue, examination, prescriptions, dose calculation, growth, vaccinations, and reports — and it keeps working even if the internet drops.'),
      problem: bi('العيادة محتاجة نظام سريع بالعربي يشتغل حتى مع ضعف الإنترنت أو انقطاعه، من غير ما البيانات تضيع أو تختلط بين شغل الدكتور وشغل السكرتارية، ومن غير ما الروشتة أو المتابعة الطبية تبقى عبء إضافي.',
                  'The clinic needs a fast Arabic system that works even with a weak or dropped internet connection, without losing data or mixing up the doctor’s work with the secretary’s, and without prescriptions or medical follow-up becoming an extra burden.'),
      solution: bi('صممت النظام حوالين يوم العيادة الحقيقي: تسجيل وحجز داخل العيادة أو بالتليفون أو لموعد مستقبلي، قائمة انتظار واضحة، ثم شاشة كشف فيها العلامات والأعراض والتشخيص وتنبيه الحساسية قبل اختيار الدواء. حساب الجرعة مرتبط بوزن الطفل، والروشتة لها معاينة مباشرة وطباعة A5 وإمكانية إرسالها، مع ملاحظات خاصة بالدكتور لا تظهر في الروشتة. بعد الكشف، الملف بيكمل في الأرشيف مع النمو والتطعيمات والمصروفات والتقارير المالية والطبية.',
                   'I designed the system around the real clinic day: registration and booking in-clinic, by phone, or for a future date, a clear waiting queue, then an examination screen with vitals, symptoms, diagnosis, and an allergy warning before choosing medication. Dose calculation is tied to the child’s weight, the prescription has a live preview with A5 printing and sending, and the doctor’s private notes never appear on the prescription. After the visit, the file continues in the archive with growth, vaccinations, expenses, and financial and clinical reports.'),
      strengths: bi(['شغل أوفلاين مع مزامنة عند رجوع الإنترنت، فالعيادة ما تقفش.', 'صلاحيات منفصلة للدكتور والسكرتارية وحماية قوية للبيانات.', 'متابعة نمو وتطعيمات وحساب جرعات بمنطق طبي مدروس.', 'تصميم يناسب الموبايل واللابتوب ووضع ليلي.'],
                    ['Works offline and syncs when the internet returns, so the clinic never stops.', 'Separate doctor/secretary permissions with strong data protection.', 'Growth and vaccination tracking with carefully designed dose logic.', 'Responsive design for mobile and laptop, with dark mode.']),
      tags: ['Arabic RTL', 'Offline-first', 'Permissions & Security', 'A5 Prescription'],
      tech: 'React · TypeScript · Supabase · PWA'
    }),
    proj({
      id: 'neuro-clinic', featured: true, visual: 'neuro',
      visualLabel: bi('مخ وأعصاب وعمود فقري · أكثر من فرع', 'Neurosurgery & spine · Multi-branch'),
      kicker: bi('نظام إدارة عيادة تخصصية', 'Specialist Clinic System'),
      title: bi('سيستم عيادة جراحة مخ وأعصاب وعمود فقري', 'Neurosurgery & Spine Clinic System'),
      desc: bi('نظام لإدارة عيادة استشارية في جراحة المخ والأعصاب والعمود الفقري، بأكثر من فرع وملف موحد للمريض ومتابعة للزيارات والعمليات.',
               'A system for managing a consultant neurosurgery and spine clinic across multiple branches, with one unified patient file and follow-up for visits and operations.'),
      problem: bi('عيادة تخصصية شغالة في أكثر من فرع محتاجة المريض يبقى له ملف واحد مهما راح أي فرع، وفي نفس الوقت كل فرع يعرف حجوزاته وانتظاره وإيراده ومصروفاته من غير لخبطة بين الفروع.',
                  'A specialist clinic operating across several branches needs each patient to have one file no matter which branch they visit, while each branch still knows its own bookings, queue, revenue, and expenses without branches getting mixed up.'),
      solution: bi('المنطق الأساسي إن الحجز هو نقطة البداية اللي بتحدد الفرع، وكل خطوة بعدها — الانتظار والزيارة والعملية — ترث نفس الفرع تلقائيًا، فمفيش بيانات مكررة ولا تناقض. لكل مريض رقم ملف دائم واحد عبر كل الفروع، وترقيم الانتظار مستقل لكل فرع ولكل يوم عمل. شاشة الطبيب فيها التشخيص وملاحظات الفحص وتعليمات للمريض وملاحظات خاصة لا تظهر في الطباعة أو الرسائل، وروشتة إلكترونية وموعد استشارة، مع تسجيل العمليات وأدوية ما بعد العملية ومتابعتها.',
                   'The core logic is that the appointment is the starting point that determines the branch, and every step after it — queue, visit, operation — inherits that same branch automatically, so there is no duplicated or contradictory data. Each patient has one permanent file number across all branches, and queue numbering is independent per branch and per working day. The doctor’s screen includes diagnosis, examination notes, patient instructions, private notes that never appear in printing or messages, an electronic prescription, and consultation booking, with operations, post-operation medication, and follow-up recorded.'),
      strengths: bi(['ملف موحد للمريض عبر الفروع برقم دائم واحد.', 'منطق فروع صارم يمنع تكرار البيانات أو اختلاطها.', 'متابعة زيارات وعمليات واستشارات في مكان واحد.', 'تقارير ومصروفات وإعدادات منفصلة لكل فرع.'],
                    ['One unified patient file across branches with a single permanent number.', 'Strict branch logic that prevents duplicated or mixed-up data.', 'Visits, operations, and consultations followed up in one place.', 'Separate reports, expenses, and settings per branch.']),
      tags: ['Multi-branch', 'Unified Patient File', 'Operations & Follow-up', 'Reports & Expenses'],
      tech: 'JavaScript · Supabase (PostgreSQL) · PWA'
    }),
    proj({
      id: 'my-life', visual: 'life',
      visualLabel: bi('My Life · الخصوصية أولًا', 'My Life · Privacy-first'),
      kicker: bi('تطبيق موبايل', 'Mobile App'),
      title: bi('My Life', 'My Life'),
      desc: bi('تطبيق لتنظيم جوانب الحياة اليومية في مكان واحد، باهتمام كبير بالخصوصية والحماية والنسخ الاحتياطي.',
               'An app for organizing daily life in one place, with serious attention to privacy, protection, and backup.'),
      problem: bi('تنظيم جوانب الحياة اليومية — ومنها بيانات حساسة زي الأمور المالية والصور والتسجيلات — في مكان واحد من غير تعقيد، ومن غير ما الخصوصية تبقى هي التمن.',
                  'Organizing daily life — including sensitive data such as finances, photos, and recordings — in one place without complexity, and without privacy being the price.'),
      solution: bi('بنيت التطبيق بمنطق «الخصوصية أولًا»: قاعدة بيانات محلية مشفرة، تخزين آمن لجلسة الدخول، قفل للتطبيق، ونسخ احتياطي مشفر على Google Drive. الخدمات الخلفية ماشية عبر Supabase Edge Functions مع حدود استخدام وحماية للبيانات، فالمفاتيح الحساسة ما تعيشش جوه التطبيق نفسه.',
                   'I built the app with a “privacy-first” logic: an encrypted local database, secure session storage, an app lock, and encrypted backup to Google Drive. Backend services run through Supabase Edge Functions with usage limits and data protection, so sensitive keys do not live inside the app itself.'),
      strengths: bi(['تشفير وحماية على أكثر من مستوى، مش مجرد كلمة مرور.', 'نسخ احتياطي مشفر يقدر المستخدم يرجع له.', 'بنية تسمح بالتطوير وإضافة مزايا من غير إعادة بناء من الصفر.'],
                    ['Encryption and protection on several levels, not just a password.', 'Encrypted backup the user can restore from.', 'An architecture that allows new features without rebuilding from scratch.']),
      tags: ['Encryption & Protection', 'Encrypted Backup', 'App Lock', 'Flutter'],
      tech: 'Flutter · Supabase'
    }),
    proj({
      id: 'deals-bot', visual: 'bot',
      visualLabel: bi('تنبيه خصم حقيقي · أزرار سهلة', 'Genuine-discount alerts · Easy buttons'),
      kicker: bi('بوت وأتمتة', 'Bot & Automation'),
      title: bi('بوت عروض Telegram', 'Telegram Deals Bot'),
      desc: bi('بوت يراقب منتجات وأسعارًا يختارها المستخدم، وينبه فقط لما الخصم يكون حقيقيًا مقارنة بالسعر المعتاد في السوق.',
               'A bot that watches products and prices the user chooses, and alerts only when the discount is genuinely real compared with the usual market price.'),
      problem: bi('الخصومات المعلنة كتير، وجزء كبير منها وهمي لما تقارنه بالسعر المعتاد في السوق. المستخدم محتاج حد يراقب بداله وينبهه بس لما الفرصة تبقى حقيقية فعلًا.',
                  'Advertised discounts are everywhere, and much of them is fake once compared with the usual market price. The user needs something watching on their behalf, alerting only when the opportunity is truly real.'),
      solution: bi('المستخدم يحدد اللي يهمه بطريقتين: منتج بسعر مستهدف ينبهه البوت أول ما يوصل له، أو شرط عام زي كمية وخصم وبراند محترم من غير سعر محدد. الحكم على أي عرض مش بالرقم المعلن، لكن بمقارنة السعر الحالي بالسعر المعتاد في السوق، فالخصم الوهمي ما يعديش. التنبيه قصير وواضح بالعربي: المنتج والسعر والتوفير الحقيقي والكمية أو المقاسات والرابط، وبأزرار سهلة بدل الأوامر، مع تحكم في الفئات والحدود اليومية ومنع تكرار نفس التنبيه.',
                   'The user defines what matters in two ways: a product with a target price, alerted the moment it is reached, or a general condition such as quantity, discount, and a respectable brand with no fixed price. Every deal is judged not by the advertised number but by comparing the current price with the usual market price, so fake discounts do not pass. Alerts are short and clear: product, price, genuine saving, quantity or sizes, and the link — with easy buttons instead of commands, control over categories and daily limits, and no repeated alerts.'),
      strengths: bi(['حكم على التوفير الحقيقي، مش نسبة الخصم المعلنة.', 'مراقبة مرنة: سعر مستهدف أو شرط خصم وكمية وبراند.', 'تنبيهات عربية قصيرة وتحكم كامل في الفئات والحدود.'],
                    ['Judges the genuine saving, not the advertised discount percentage.', 'Flexible watches: a target price, or discount/quantity/brand conditions.', 'Short, clear alerts with full control over categories and limits.']),
      tags: ['Genuine Discounts', 'Target-Price Watches', 'Custom Conditions', 'Arabic Alerts'],
      tech: 'Python · Telegram Bot API · SQLite'
    }),
    proj({
      id: 'telecom-bundles', visual: 'telecom',
      visualLabel: bi('تجار باقات · موبايل أولًا · أوفلاين', 'Bundle merchants · Mobile-first · Offline'),
      kicker: bi('نظام أعمال', 'Business System'),
      title: bi('نظام إدارة تجار الباقات', 'Telecom Bundle Merchant System'),
      desc: bi('نظام عربي مصمم للموبايل أولًا لإدارة شغل تجار باقات الاتصالات في مصر، يشتغل أوفلاين ويزامن بعد كده.',
               'An Arabic, mobile-first system for managing telecom bundle merchants’ work in Egypt, working offline and syncing afterwards.'),
      problem: bi('تاجر الباقات شغله سريع ومتحرك وبيعتمد على الموبايل، والإنترنت مش مضمون طول الوقت. النظام لازم يبقى عربي وبسيط وسريع، وما يوقفش الشغل لو الاتصال قطع.',
                  'A bundle merchant’s work is fast, mobile, and phone-based, and the internet is not guaranteed all the time. The system must be Arabic, simple, and fast, and must not stop the work if the connection drops.'),
      solution: bi('صممت النظام كتطبيق ويب تقدمي PWA عربي بالكامل ومصمم للموبايل أولًا، بمنطق أوفلاين: الشغل يتحفظ محليًا الأول وبعدين يتزامن، مع فصل واضح بين بيانات كل تاجر وصلاحيات حسب الدور. البنية متقسمة طبقات واضحة بين منطق العمل والبيانات والواجهة، وفيه اختبارات آلية تحمي المنطق مع كل تطوير.',
                   'I designed it as a fully Arabic, mobile-first progressive web app (PWA) with offline logic: work is saved locally first and synced afterwards, with clear separation between each merchant’s data and role-based permissions. The architecture is layered between business logic, data, and interface, with automated tests protecting the logic as it evolves.'),
      strengths: bi(['يشتغل أوفلاين ومصمم لشغل الموبايل اليومي.', 'فصل بيانات وصلاحيات بين التجار والأدوار.', 'بنية منظمة واختبارات تسمح بالتطوير بأمان.'],
                    ['Works offline, designed for daily mobile work.', 'Data and permission separation between merchants and roles.', 'Organized architecture and tests that allow safe development.']),
      tags: ['Arabic RTL', 'Offline-first', 'Multi-merchant', 'PWA'],
      tech: 'React · TypeScript · Supabase · PWA'
    }),
    proj({
      id: 'eco-med', visual: 'eco',
      visualLabel: bi('Eco Med · موقع شركة', 'Eco Med · Business Website'),
      kicker: bi('موقع شركة', 'Business Website'),
      title: bi('Eco Med Group Website', 'Eco Med Group Website'),
      desc: bi('موقع تجاري لشركة خدمات بيئية، يعرض خدماتها ويحوّل الزائر لعميل محتمل يتواصل مع الشركة.',
               'A commercial website for an environmental services company that presents its services and turns visitors into leads who contact the company.'),
      problem: bi('شركة خدمات محتاجة حضورًا واضحًا على الإنترنت يشرح شغلها بسرعة ويخلي التواصل وطلب الخدمة خطوة سهلة، مش مجرد صفحة تعريفية.',
                  'A services company needs a clear online presence that explains its work quickly and makes contacting it and requesting a service an easy step — not just an informational page.'),
      solution: bi('بنيت موقعًا تجاريًا سريعًا ومتجاوبًا مع الموبايل، بترتيب محتوى يقود الزائر من فهم الخدمة لطلب التواصل، مع ربط لاستقبال طلبات العملاء المحتملين ومراجعة دقيقة للمحتوى والشكل قبل النشر.',
                   'I built a fast, mobile-responsive commercial website with content ordered to lead the visitor from understanding the service to requesting contact, connected to receive customer leads, with careful review of content and presentation before publishing.'),
      strengths: bi(['رسالة واضحة وطريق قصير لطلب الخدمة.', 'سريع ومتجاوب مع كل الشاشات.'],
                    ['A clear message and a short path to requesting the service.', 'Fast and responsive on every screen.']),
      tags: ['HTML/CSS/JS', 'Lead Requests', 'Netlify'],
      tech: 'HTML · CSS · JavaScript · Netlify',
      link: 'https://eco-med-group.netlify.app/#contact'
    }),
    proj({
      id: 'sales-analysis', visual: 'data',
      visualLabel: bi('مبيعات وربحية · قرارات تسعير', 'Sales & profitability · Pricing decisions'),
      kicker: bi('تحليل بيانات', 'Data Analysis'),
      title: bi('تحليل مبيعات وربحية', 'Sales & Profitability Analysis'),
      desc: bi('تحليل بيانات مبيعات كبيرة لاكتشاف المنتجات والفترات اللي بتخسر، وتحويل النتيجة لتوصيات تسعير عملية.',
               'Analyzing a large sales dataset to find which products and periods lose money, and turning the result into practical pricing recommendations.'),
      problem: bi('بيانات مبيعات أكثر من عشرة آلاف سجل، والصورة مش واضحة: إيه اللي بيكسب فعلًا وإيه اللي بيخسر من غير ما يبان في الإجمالي.',
                  'A sales dataset of more than ten thousand records, with an unclear picture: what actually makes money, and what loses money without showing in the total.'),
      solution: bi('نظفت البيانات وجهزتها بـ Power Query، وبنيت جداول محورية ورسومًا توضح اتجاهات الربح السلبية حسب المنتج والفترة، وبعدين حولت النتائج لتوصيات تسعير محددة بدل أرقام معزولة.',
                   'I cleaned and prepared the data with Power Query, built pivot tables and charts showing negative-profit trends by product and period, then turned the findings into specific pricing recommendations instead of isolated numbers.'),
      strengths: bi(['من بيانات خام لقرار تسعير واضح.', 'تقارير يقدر صاحب الشغل يقرأها بسرعة.'],
                    ['From raw data to a clear pricing decision.', 'Reports a business owner can read quickly.']),
      tags: ['Excel', 'Power Query', 'Pivot Tables', 'Data Visualization'],
      tech: 'Advanced Excel · Power Query · Pivot Tables'
    })
  ];


  function showcaseImage(id, file, ar, en) {
    return { id: id, kind: 'url', url: 'assets/projects/' + file + '.svg', caption: bi(ar, en) };
  }
  var SHOWCASE_IMAGES = {
    'pediatric-clinic': [
      showcaseImage('pediatric-cover', 'pediatric-cover', 'شاشة الكشف وحاسبة الجرعات حسب الوزن', 'Examination screen and weight-based dose calculator'),
      showcaseImage('pediatric-reception', 'pediatric-reception', 'الاستقبال وطابور يوم العيادة والحجوزات', 'Reception, clinic-day queue, and bookings'),
      showcaseImage('pediatric-growth', 'pediatric-growth', 'النمو والتطعيمات وروشتة A5', 'Growth, vaccinations, and A5 prescription')
    ],
    'neuro-clinic': [
      showcaseImage('neuro-cover', 'neuro-cover', 'استقبال العيادة والفروع وملف المريض الموحد', 'Clinic reception, branches, and unified patient file'),
      showcaseImage('neuro-visit', 'neuro-visit', 'ملف المريض والزيارة والروشتة والملاحظات الخاصة', 'Patient file, visit, prescription, and private notes'),
      showcaseImage('neuro-operations', 'neuro-operations', 'العمليات والمتابعة بعد العملية وتقارير الفروع', 'Operations, post-operation follow-up, and branch reports')
    ],
    'my-life': [
      showcaseImage('my-life-cover', 'my-life-cover', 'الرئيسية والملخص المالي والتنبيهات', 'Home, financial summary, and notifications'),
      showcaseImage('my-life-memories', 'my-life-memories', 'الذكريات والملاحظات بصورها وتفاصيلها', 'Memories and notes with photos and details'),
      showcaseImage('my-life-reminders', 'my-life-reminders', 'التنبيهات ومركز التذكيرات والموجز اليومي', 'Notifications, reminder center, and daily digest'),
      showcaseImage('my-life-ai', 'my-life-ai', 'مساعد حياتي الذكي والتأكيد قبل التنفيذ', 'Smart life assistant with confirmation before action')
    ],
    'deals-bot': [
      showcaseImage('bot-cover', 'bot-cover', 'تنبيه خصم حقيقي بأزرار واضحة', 'Genuine-discount alert with clear buttons'),
      showcaseImage('bot-watch', 'bot-watch', 'إنشاء مراقبة بشرطك أو بسعر مستهدف', 'Create a condition or target-price watch'),
      showcaseImage('bot-status', 'bot-status', 'الحالة والإعدادات وقائمة المراقبات', 'Status, settings, and watch list')
    ],
    'telecom-bundles': [
      showcaseImage('telecom-cover', 'telecom-cover', 'لوحة تحكم تجار الباقات من الموبايل', 'Bundle-merchant dashboard on mobile'),
      showcaseImage('telecom-customers', 'telecom-customers', 'العملاء والخطوط الفرعية والتفعيلات', 'Customers, sub-lines, and activations'),
      showcaseImage('telecom-renewal', 'telecom-renewal', 'توقعات التجديد والتسويات والمزامنة', 'Renewal forecasts, settlements, and sync')
    ],
    'eco-med': [
      showcaseImage('eco-cover', 'eco-cover', 'الصفحة الرئيسية وخدمات Eco Med', 'Eco Med homepage and services'),
      showcaseImage('eco-services', 'eco-services', 'تفاصيل الخدمة وطلب مباشر عبر واتساب', 'Service details and direct WhatsApp request')
    ]
  };
  /* ===== Project videos (YouTube) =====
     إزاي تضيف فيديو لمشروع:
     1. ارفع الفيديو على قناة Ragheb Systems (https://www.youtube.com/@RaghebSystems)
        وخلّيه Public أو Unlisted، وفعّل السماح بالتضمين (Allow embedding).
     2. انسخ الـ ID من رابط الفيديو: الجزء اللي بعد watch?v= أو بعد youtu.be/
        (11 حرف/رقم بالظبط).
     3. حط سطر واحد جوه قائمة المشروع تحت، وكرر السطر لو فيه فيديو تاني وتالت:
        { youtubeVideoId: 'VIDEO_ID_HERE', type: 'promo', duration: '2:00',
          title: bi('عنوان الفيديو بالعربي', 'Video title in English') },
        type واحدة من: 'promo' (تعريفي) أو 'explainer' (شرح كامل) أو 'update' (تحديث).
        duration و title اختياريين.
     القائمة الفاضية [] معناها إن المشروع ده مش هيظهر له أي قسم فيديو.
     الفيديو بيشتغل جوه الصفحة بعد ما الزائر يدوس Play، من غير Backend. */
  var PROJECT_VIDEOS = {
    'pediatric-clinic': [
      { youtubeVideoId: 'fnLME7VN1ps', type: 'promo', duration: '2:00',
        title: bi('سيستم عيادة الأطفال | لسه ماشية بالورق؟', 'Pediatric Clinic System | Promo') },
      { youtubeVideoId: 'pwby5Si0ZbM', type: 'explainer', duration: '6:41',
        title: bi('شرح كامل | سيستم عيادة الأطفال', 'Pediatric Clinic System | Full explainer') }
    ],
    'neuro-clinic': [],
    'my-life': [
      { youtubeVideoId: 'dxTo2_7TEi0', type: 'explainer', duration: '5:47',
        title: bi('شرح كامل | تطبيق My Life — حياتي كلها في تطبيق واحد', 'My Life App | Full Explainer') }
    ],
    'deals-bot': [],
    'telecom-bundles': [
      { youtubeVideoId: 'KugAiNJIHA8', type: 'promo', duration: '3:01',
        title: bi('سيستم تجار باقات المحمول | كل شغلك في نظام واحد', 'Mobile Bundle Merchant System | Promo') },
      { youtubeVideoId: '4Zsuw3xMJJQ', type: 'explainer', duration: '5:46',
        title: bi('شرح كامل | سيستم تجار باقات المحمول — جولة خطوة بخطوة', 'Full Explainer | Mobile Bundle Merchant System') }
    ],
    'eco-med': [
      { youtubeVideoId: 'PGe1BIMl_ck', type: 'promo', duration: '1:18',
        title: bi('موقع Eco Med | بيئة نظيفة وآمنة', 'Eco Med Website | Promo') }
    ],
    'sales-analysis': []
  };

  DEFAULT_PROJECTS.forEach(function (project) {
    project.videos = clone(PROJECT_VIDEOS[project.id] || []);
    var images = SHOWCASE_IMAGES[project.id];
    if (images && images.length) {
      project.images = clone(images);
      project.coverImageId = images[0].id;
      project.image = clone(images[0]);
    }
  });

  /* ================= State & storage ================= */
  var LS_PROJECTS = 'portfolio-projects-v1';
  var LS_LANG = 'portfolio-lang';
  var LS_THEME = 'portfolio-theme';
  var params = new URLSearchParams(window.location.search);
  var lang = params.get('lang');
  if (lang !== 'ar' && lang !== 'en') {
    try { lang = localStorage.getItem(LS_LANG); } catch (e) { lang = null; }
  }
  if (lang !== 'ar' && lang !== 'en') lang = 'ar';
  var isAdmin = params.get('admin') === '1';

  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function t() { return UI[lang]; }
  function pick(field) {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field.ar || field.en || '';
  }
  function pickList(field) {
    var v = pick(field);
    if (Array.isArray(v)) return v;
    return v ? String(v).split('\n').filter(Boolean) : [];
  }
  function uid() { return 'p-' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8); }
  function safeUrl(u) {
    if (!u) return '';
    var raw = String(u).trim();
    if (/^(assets\/|profile\.jpg$|og-image\.jpg$|favicon\.svg$)/.test(raw)) return raw;
    try {
      var parsed = new URL(String(u).trim(), window.location.href);
      if (parsed.protocol === 'https:' || parsed.protocol === 'http:') return parsed.href;
    } catch (e) { /* invalid */ }
    return '';
  }
  function normalizeProject(p) {
    if (!p || typeof p !== 'object') return null;
    function field(v) {
      if (v && typeof v === 'object' && !Array.isArray(v)) return bi(String(v.ar || ''), String(v.en || ''));
      return bi(String(v || ''), '');
    }
    function listField(v) {
      if (v && typeof v === 'object' && !Array.isArray(v)) {
        return bi(Array.isArray(v.ar) ? v.ar.map(String) : String(v.ar || '').split('\n').filter(Boolean),
                  Array.isArray(v.en) ? v.en.map(String) : String(v.en || '').split('\n').filter(Boolean));
      }
      return bi(Array.isArray(v) ? v.map(String) : [], []);
    }
    function media(m) {
      if (!m || typeof m !== 'object') return null;
      var out = { id: String(m.id || uid()), kind: m.kind === 'upload' ? 'upload' : 'url', url: safeUrl(m.url || ''), mediaId: String(m.mediaId || ''), name: String(m.name || ''), type: String(m.type || ''), caption: field(m.caption) };
      if (m.mediaData) out.mediaData = String(m.mediaData);
      if (out.kind === 'url' && !out.url) return null;
      if (out.kind === 'upload' && !out.mediaId && !out.mediaData) return null;
      return out;
    }
    var title = field(p.title);
    if (!title.ar && !title.en) return null;
    return proj({
      id: String(p.id || uid()), featured: !!p.featured,
      visual: String(p.visual || 'generic'),
      visualLabel: field(p.visualLabel), kicker: field(p.kicker), title: title,
      desc: field(p.desc), problem: field(p.problem), solution: field(p.solution),
      strengths: listField(p.strengths),
      tags: Array.isArray(p.tags) ? p.tags.map(String).filter(Boolean) : String(p.tags || '').split(',').map(function (s) { return s.trim(); }).filter(Boolean),
      tech: String(p.tech || ''), link: safeUrl(p.link || ''),
      images: (Array.isArray(p.images) && p.images.length ? p.images : (p.image ? [p.image] : [])).map(media).filter(Boolean),
      coverImageId: String(p.coverImageId || ''),
      video: media(p.video),
      videos: normalizeVideos(p.videos, field)
    });
  }
  function loadProjects() {
    try {
      var raw = localStorage.getItem(LS_PROJECTS);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          var list = parsed.map(normalizeProject).filter(Boolean);
          list.forEach(function (project) {
            var defaults = DEFAULT_PROJECTS.filter(function (item) { return item.id === project.id; })[0];
            if (defaults && (!project.videos || !project.videos.length) && defaults.videos && defaults.videos.length) {
              project.videos = clone(defaults.videos);
            }
            if (defaults && (!project.images || !project.images.length) && defaults.images && defaults.images.length) {
              project.images = clone(defaults.images);
              project.coverImageId = defaults.coverImageId;
              project.image = clone(defaults.image);
            }
          });
          if (list.length) return list;
        }
      }
    } catch (e) { /* fall through to defaults */ }
    return clone(DEFAULT_PROJECTS);
  }
  var projects = clone(DEFAULT_PROJECTS);
  function saveProjects() { /* publishing now happens through Supabase admin */ }

  /* IndexedDB for uploaded image/video blobs */
  var idbPromise = null;
  function idb() {
    if (!('indexedDB' in window)) return Promise.reject(new Error('IndexedDB unavailable'));
    if (!idbPromise) {
      idbPromise = new Promise(function (resolve, reject) {
        var req = indexedDB.open('portfolio-owner-media', 1);
        req.onupgradeneeded = function () { req.result.createObjectStore('media'); };
        req.onsuccess = function () { resolve(req.result); };
        req.onerror = function () { reject(req.error); };
      });
    }
    return idbPromise;
  }
  function idbPut(key, blob) {
    return idb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var tx = db.transaction('media', 'readwrite');
        tx.objectStore('media').put(blob, key);
        tx.oncomplete = resolve; tx.onerror = function () { reject(tx.error); };
      });
    });
  }
  function idbGet(key) {
    return idb().then(function (db) {
      return new Promise(function (resolve, reject) {
        var req = db.transaction('media', 'readonly').objectStore('media').get(key);
        req.onsuccess = function () { resolve(req.result || null); };
        req.onerror = function () { reject(req.error); };
      });
    }).catch(function () { return null; });
  }
  function idbDelete(key) {
    return idb().then(function (db) {
      return new Promise(function (resolve) {
        var tx = db.transaction('media', 'readwrite');
        tx.objectStore('media').delete(key);
        tx.oncomplete = resolve; tx.onerror = resolve;
      });
    }).catch(function () { /* ignore */ });
  }
  var objectUrls = {};
  function mediaObjectUrl(mediaId) {
    if (!mediaId) return Promise.resolve('');
    if (objectUrls[mediaId]) return Promise.resolve(objectUrls[mediaId]);
    return idbGet(mediaId).then(function (blob) {
      if (!blob) return '';
      objectUrls[mediaId] = URL.createObjectURL(blob);
      return objectUrls[mediaId];
    });
  }
  function blobToDataUrl(blob) {
    return new Promise(function (resolve, reject) {
      var r = new FileReader();
      r.onload = function () { resolve(r.result); };
      r.onerror = reject; r.readAsDataURL(blob);
    });
  }
  function dataUrlToBlob(dataUrl) {
    var parts = String(dataUrl).split(',');
    var mime = (parts[0].match(/:(.*?);/) || [])[1] || 'application/octet-stream';
    var bin = atob(parts[1] || '');
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
    return new Blob([arr], { type: mime });
  }

  /* ================= DOM helpers ================= */
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function byId(id) { return document.getElementById(id); }
  /* Real inline SVG icons (no icon font / external dependency) */
  var PHONE_PATH = 'M6.6 10.8c1.4 2.8 3.8 5.1 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z';
  function svgIcon(inner) {
    return '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">' + inner + '</svg>';
  }
  var ICONS = {
    whatsapp: svgIcon('<path d="M12 2.2A9.8 9.8 0 0 0 3.6 17.3L2.2 21.8l4.6-1.3A9.8 9.8 0 1 0 12 2.2zm0 1.9a7.9 7.9 0 1 1-4 14.7l-.3-.2-2.7.8.8-2.6-.2-.3A7.9 7.9 0 0 1 12 4.1z"/><g transform="translate(6.4 6.4) scale(.47)"><path d="' + PHONE_PATH + '"/></g>'),
    youtube: svgIcon('<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.3 5 12 5 12 5s-6.3 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8c1.5.4 7.8.4 7.8.4s6.3 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15.2V8.8L15.5 12z"/>'),
    phone: svgIcon('<path d="' + PHONE_PATH + '"/>'),
    mail: svgIcon('<path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4-8 5-8-5V6l8 5 8-5v2z"/>'),
    grid: svgIcon('<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>'),
    linkedin: svgIcon('<path d="M20.45 20.45h-3.55v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56v11.45z"/>'),
    pin: svgIcon('<path d="M12 2a7 7 0 0 0-7 7c0 5.2 7 13 7 13s7-7.8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5z"/>')
  };

  function clear(node) { while (node && node.firstChild) node.removeChild(node.firstChild); }

  /* YouTube video IDs are exactly 11 characters: letters, digits, - and _. */
  function isValidYouTubeId(id) { return /^[A-Za-z0-9_-]{11}$/.test(String(id || '')); }
  function youtubeIdFromUrl(url) {
    var u = safeUrl(url); if (!u) return '';
    var parsed; try { parsed = new URL(u); } catch (e) { return ''; }
    var host = parsed.hostname.replace(/^(www\.|m\.)/, '');
    var id = '';
    if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
      if (parsed.pathname === '/watch') id = parsed.searchParams.get('v') || '';
      else if (parsed.pathname.indexOf('/shorts/') === 0) id = parsed.pathname.split('/')[2] || '';
      else if (parsed.pathname.indexOf('/embed/') === 0) id = parsed.pathname.split('/')[2] || '';
      else if (parsed.pathname.indexOf('/live/') === 0) id = parsed.pathname.split('/')[2] || '';
    } else if (host === 'youtu.be') {
      id = parsed.pathname.slice(1).split('/')[0];
    }
    return isValidYouTubeId(id) ? id : '';
  }
  function normalizeVideos(list, field) {
    if (!Array.isArray(list)) return [];
    return list.map(function (v) {
      if (!v || typeof v !== 'object') return null;
      var id = String(v.youtubeVideoId || v.videoId || v.youtubeId || '').trim();
      if (!isValidYouTubeId(id)) id = youtubeIdFromUrl(v.url || '');
      if (!isValidYouTubeId(id)) return null;
      var type = ['promo', 'explainer', 'update'].indexOf(v.type) >= 0 ? v.type : '';
      return {
        youtubeVideoId: id,
        type: type,
        duration: String(v.duration || '').trim().slice(0, 12),
        title: field(v.title)
      };
    }).filter(Boolean);
  }
  function videoEmbedUrl(url) {
    var ytId = youtubeIdFromUrl(url);
    if (ytId) return 'https://www.youtube-nocookie.com/embed/' + ytId + '?rel=0';
    var u = safeUrl(url); if (!u) return '';
    var parsed; try { parsed = new URL(u); } catch (e) { return ''; }
    var host = parsed.hostname.replace(/^www\./, '');
    if (host === 'vimeo.com' || host === 'player.vimeo.com') {
      var m = parsed.pathname.match(/(\d{5,})/);
      if (m) return 'https://player.vimeo.com/video/' + m[1];
    }
    return '';
  }

  /* Multi-video YouTube section for a project card.
     Renders nothing when the project has no valid videos. The player iframe
     is created only after the visitor clicks the thumbnail facade. */
  function buildProjectVideos(project) {
    var videos = normalizeVideos(project.videos, function (v) {
      if (v && typeof v === 'object' && !Array.isArray(v)) return bi(String(v.ar || ''), String(v.en || ''));
      return bi(String(v || ''), '');
    });
    if (!videos.length) return null;

    var section = el('section', 'project-videos');
    section.setAttribute('aria-label', t().videosTitle + ': ' + pick(project.title));
    var heading = el('h4', 'project-videos-title', '▶ ' + t().videosTitle);
    section.appendChild(heading);

    var selected = 0;
    var playing = false;
    var tabs = [];
    var tabList = null;
    if (videos.length > 1) {
      tabList = el('div', 'project-video-tabs');
      tabList.setAttribute('role', 'tablist');
      tabList.setAttribute('aria-label', t().videosTitle);
      section.appendChild(tabList);
    }
    var stage = el('div', 'project-video-stage');
    section.appendChild(stage);
    var footer = el('div', 'project-video-footer');
    var description = el('p', 'project-video-description');
    footer.appendChild(description);
    var fallback = el('a', 'project-video-fallback');
    fallback.target = '_blank'; fallback.rel = 'noopener noreferrer';
    footer.appendChild(fallback);
    section.appendChild(footer);

    function videoTitle(video) {
      return pick(video.title) || (video.type && t().videoTypes[video.type]) || t().watchVideo;
    }
    function chipLabel(video) {
      var label = (video.type && t().videoTypes[video.type]) || videoTitle(video);
      return video.duration ? label + ' · ' + video.duration : label;
    }
    function renderStage() {
      clear(stage);
      var video = videos[selected];
      var title = videoTitle(video);
      fallback.href = 'https://www.youtube.com/watch?v=' + video.youtubeVideoId;
      fallback.textContent = t().watchOnYouTube + (lang === 'ar' ? ' ←' : ' →');
      fallback.setAttribute('aria-label', t().watchOnYouTube + ': ' + title);
      description.textContent = (video.type && t().videoDescriptions[video.type]) || '';
      description.className = 'project-video-description' + (video.type ? ' is-' + video.type : '');
      stage.className = 'project-video-stage' + (video.type ? ' is-' + video.type : '');
      tabs.forEach(function (tab, i) {
        tab.classList.toggle('active', i === selected);
        tab.setAttribute('aria-selected', i === selected ? 'true' : 'false');
        tab.tabIndex = i === selected ? 0 : -1;
      });
      if (playing) {
        var frame = el('iframe', 'project-video-embed project-video-player');
        frame.src = 'https://www.youtube-nocookie.com/embed/' + video.youtubeVideoId + '?autoplay=1&rel=0';
        frame.title = title;
        frame.setAttribute('allow', 'accelerometer; autoplay; encrypted-media; picture-in-picture; fullscreen');
        frame.setAttribute('allowfullscreen', '');
        frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
        stage.appendChild(frame);
        return;
      }
      var facade = el('button', 'project-video-facade');
      facade.type = 'button';
      facade.setAttribute('aria-label', t().watchVideo + ': ' + title);
      var thumb = el('img', 'project-video-thumb');
      thumb.alt = ''; thumb.loading = 'lazy'; thumb.draggable = false;
      thumb.setAttribute('referrerpolicy', 'no-referrer');
      thumb.addEventListener('error', function () { thumb.hidden = true; });
      thumb.src = 'https://i.ytimg.com/vi/' + video.youtubeVideoId + '/hqdefault.jpg';
      if (thumb.complete && !thumb.naturalWidth) thumb.hidden = true;
      facade.appendChild(thumb);
      var play = el('span', 'project-video-play', '▶');
      play.setAttribute('aria-hidden', 'true');
      facade.appendChild(play);
      var meta = el('span', 'project-video-meta', video.duration ? title + ' · ' + video.duration : title);
      facade.appendChild(meta);
      facade.addEventListener('click', function () {
        playing = true;
        renderStage();
        var frame = stage.querySelector('iframe');
        if (frame) frame.focus();
      });
      stage.appendChild(facade);
    }
    videos.forEach(function (video, i) {
      if (!tabList) return;
      var tab = el('button', 'project-video-tab' + (video.type ? ' is-' + video.type : ''), chipLabel(video));
      tab.type = 'button';
      tab.setAttribute('role', 'tab');
      tab.setAttribute('aria-label', videoTitle(video));
      tab.addEventListener('click', function () {
        selected = i; playing = false; renderStage();
      });
      tab.addEventListener('keydown', function (ev) {
        var next = null;
        if (ev.key === 'ArrowRight') next = (i + (lang === 'ar' ? -1 : 1) + videos.length) % videos.length;
        else if (ev.key === 'ArrowLeft') next = (i + (lang === 'ar' ? 1 : -1) + videos.length) % videos.length;
        else if (ev.key === 'Home') next = 0;
        else if (ev.key === 'End') next = videos.length - 1;
        if (next === null) return;
        ev.preventDefault();
        selected = next; playing = false; renderStage();
        if (tabs[next]) tabs[next].focus();
      });
      tabs.push(tab);
      tabList.appendChild(tab);
    });
    renderStage();
    return section;
  }
  function isDirectVideo(url) { return /\.(mp4|webm)(\?|#|$)/i.test(String(url || '')); }

  function orderedImages(project) {
    var images = (project.images || []).slice();
    var coverIdx = images.findIndex(function (img) { return img.id === project.coverImageId; });
    if (coverIdx > 0) images.unshift(images.splice(coverIdx, 1)[0]);
    return images;
  }
  function imageSource(image, cb) {
    if (!image) return cb('');
    if (image.kind === 'upload') {
      if (image.mediaData) return cb(image.mediaData);
      return mediaObjectUrl(image.mediaId).then(cb);
    }
    cb(safeUrl(image.url));
  }

  /* Lightbox state */
  var lightboxState = { images: [], index: 0, title: '' };
  function showLightboxImage(index) {
    var total = lightboxState.images.length;
    if (!total) return;
    lightboxState.index = (index + total) % total;
    var image = lightboxState.images[lightboxState.index];
    var img = byId('lightboxImage');
    img.alt = pick(image.caption) || lightboxState.title;
    imageSource(image, function (src) { if (src) img.src = src; });
    byId('lightboxCaption').textContent = pick(image.caption) || lightboxState.title;
    byId('lightboxCounter').dir = lang === 'ar' ? 'rtl' : 'ltr';
    byId('lightboxCounter').textContent = (lightboxState.index + 1) + ' ' + t().galleryOf + ' ' + total;
    byId('lightboxPrev').hidden = total < 2;
    byId('lightboxNext').hidden = total < 2;
  }
  function openLightbox(images, index, title) {
    lightboxState = { images: images, index: index, title: title || '' };
    var lb = byId('lightbox');
    if (lightboxCloseTimer) { clearTimeout(lightboxCloseTimer); lightboxCloseTimer = null; }
    lb.hidden = false;
    document.body.classList.add('lightbox-open');
    requestAnimationFrame(function () { requestAnimationFrame(function () { lb.classList.add('open'); }); });
    byId('lightboxClose').setAttribute('aria-label', t().closeImage);
    byId('lightboxPrev').setAttribute('aria-label', t().galleryPrev);
    byId('lightboxNext').setAttribute('aria-label', t().galleryNext);
    showLightboxImage(index);
    byId('lightboxClose').focus();
  }
  var lightboxCloseTimer = null;
  function closeLightbox() {
    var lb = byId('lightbox');
    if (lb.hidden) return;
    lb.classList.remove('open');
    document.body.classList.remove('lightbox-open');
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) { lb.hidden = true; return; }
    if (lightboxCloseTimer) clearTimeout(lightboxCloseTimer);
    lightboxCloseTimer = setTimeout(function () { lb.hidden = true; lightboxCloseTimer = null; }, 230);
  }

  function buildVideoSlide(project) {
    var slide = el('div', 'gallery-slide gallery-slide-video');
    var v = project.video;
    var embed = v.kind === 'url' ? videoEmbedUrl(v.url) : '';
    if (embed) {
      var frame = el('iframe', 'project-video-embed');
      frame.src = embed; frame.loading = 'lazy'; frame.title = pick(project.title) || t().watchVideo;
      frame.setAttribute('allow', 'accelerometer; encrypted-media; picture-in-picture; fullscreen');
      frame.setAttribute('allowfullscreen', ''); frame.setAttribute('referrerpolicy', 'strict-origin-when-cross-origin');
      slide.appendChild(frame);
      return slide;
    }
    if (v.kind === 'upload' || isDirectVideo(v.url)) {
      var video = el('video', 'project-video');
      video.controls = true; video.preload = 'metadata'; video.playsInline = true;
      var cover = orderedImages(project)[0];
      if (cover) imageSource(cover, function (src) { if (src) video.poster = src; });
      if (v.kind === 'upload') mediaObjectUrl(v.mediaId).then(function (src) { if (src) video.src = src; });
      else video.src = safeUrl(v.url);
      slide.appendChild(video);
      return slide;
    }
    var linkWrap = el('div', 'gallery-video-link');
    var link = el('a', 'project-link', '▶ ' + t().watchVideo);
    link.href = safeUrl(v.url); link.target = '_blank'; link.rel = 'noopener noreferrer';
    linkWrap.appendChild(link); slide.appendChild(linkWrap);
    return slide;
  }

  function buildMedia(project) {
    var images = orderedImages(project);
    var hasVideo = !!project.video;
    if (!hasVideo && !images.length) return null;

    // Single image and no video: keep the simple elegant cover, click to enlarge.
    if (!hasVideo && images.length === 1) {
      var singleWrap = el('div', 'project-media');
      var singleBtn = el('button', 'gallery-single');
      singleBtn.type = 'button';
      singleBtn.setAttribute('aria-label', t().enlargeImage + ': ' + pick(project.title));
      var singleImg = el('img', 'project-image');
      singleImg.alt = pick(images[0].caption) || pick(project.title); singleImg.loading = 'lazy';
      imageSource(images[0], function (src) { if (src) singleImg.src = src; });
      singleBtn.appendChild(singleImg);
      singleBtn.addEventListener('click', function () { openLightbox(images, 0, pick(project.title)); });
      singleWrap.appendChild(singleBtn);
      if (pick(images[0].caption)) singleWrap.appendChild(el('p', 'gallery-caption', pick(images[0].caption)));
      return singleWrap;
    }

    var slides = [];
    if (hasVideo) slides.push({ type: 'video' });
    images.forEach(function (image, i) { slides.push({ type: 'image', image: image, imageIndex: i }); });

    var wrap = el('div', 'project-media project-gallery');
    wrap.tabIndex = 0;
    wrap.setAttribute('role', 'region');
    wrap.setAttribute('aria-roledescription', 'carousel');
    wrap.setAttribute('aria-label', pick(project.title));
    var viewport = el('div', 'gallery-viewport');
    var track = el('div', 'gallery-track');
    viewport.appendChild(track);
    wrap.appendChild(viewport);

    slides.forEach(function (slide) {
      if (slide.type === 'video') { track.appendChild(buildVideoSlide(project)); return; }
      var slideEl = el('div', 'gallery-slide');
      var btn = el('button', 'gallery-image-btn');
      btn.type = 'button';
      btn.setAttribute('aria-label', t().enlargeImage + ': ' + (pick(slide.image.caption) || pick(project.title)));
      var img = el('img', 'project-image');
      img.alt = pick(slide.image.caption) || pick(project.title); img.loading = 'lazy'; img.draggable = false;
      imageSource(slide.image, function (src) { if (src) img.src = src; });
      btn.appendChild(img);
      (function (imageIndex) {
        btn.addEventListener('click', function () { openLightbox(images, imageIndex, pick(project.title)); });
      })(slide.imageIndex);
      slideEl.appendChild(btn);
      track.appendChild(slideEl);
    });

    var caption = el('p', 'gallery-caption');
    var controls = el('div', 'gallery-controls');
    var prev = el('button', 'gallery-arrow', lang === 'ar' ? '›' : '‹');
    prev.type = 'button'; prev.setAttribute('aria-label', t().galleryPrev);
    var next = el('button', 'gallery-arrow', lang === 'ar' ? '‹' : '›');
    next.type = 'button'; next.setAttribute('aria-label', t().galleryNext);
    var dots = el('div', 'gallery-dots');
    var counter = el('span', 'gallery-counter'); counter.dir = lang === 'ar' ? 'rtl' : 'ltr';
    var thumbs = el('div', 'gallery-thumbs');

    var index = 0;
    function goTo(nextIndex) {
      index = (nextIndex + slides.length) % slides.length;
      track.style.transform = 'translateX(' + (-index * 100) + '%)';
      Array.prototype.forEach.call(dots.children, function (dot, i) {
        dot.classList.toggle('active', i === index);
        dot.setAttribute('aria-current', i === index ? 'true' : 'false');
      });
      Array.prototype.forEach.call(thumbs.children, function (thumb, i) {
        thumb.classList.toggle('active', i === index);
      });
      counter.textContent = (index + 1) + ' ' + t().galleryOf + ' ' + slides.length;
      var current = slides[index];
      caption.textContent = current.type === 'image' ? (pick(current.image.caption) || '') : '';
      caption.hidden = !caption.textContent;
    }
    slides.forEach(function (slide, i) {
      var dot = el('button', 'gallery-dot');
      dot.type = 'button';
      dot.setAttribute('aria-label', (i + 1) + ' ' + t().galleryOf + ' ' + slides.length);
      dot.addEventListener('click', function () { goTo(i); });
      dots.appendChild(dot);

      var thumb = el('button', 'gallery-thumb');
      thumb.type = 'button';
      thumb.setAttribute('aria-label', (i + 1) + ' ' + t().galleryOf + ' ' + slides.length);
      if (slide.type === 'video') {
        thumb.appendChild(el('span', 'gallery-thumb-video', '▶'));
      } else {
        var tImg = el('img'); tImg.alt = ''; tImg.loading = 'lazy'; tImg.draggable = false;
        imageSource(slide.image, function (src) { if (src) tImg.src = src; });
        thumb.appendChild(tImg);
      }
      thumb.addEventListener('click', function () { goTo(i); });
      thumbs.appendChild(thumb);
    });
    prev.addEventListener('click', function () { goTo(index - 1); });
    next.addEventListener('click', function () { goTo(index + 1); });
    controls.appendChild(prev); controls.appendChild(dots); controls.appendChild(counter); controls.appendChild(next);
    wrap.appendChild(caption);
    if (slides.length > 1) { wrap.appendChild(controls); wrap.appendChild(thumbs); }

    var startX = null, startY = null;
    viewport.addEventListener('pointerdown', function (ev) { startX = ev.clientX; startY = ev.clientY; });
    viewport.addEventListener('pointerup', function (ev) {
      if (startX === null) return;
      var dx = ev.clientX - startX, dy = ev.clientY - startY;
      startX = null; startY = null;
      if (Math.abs(dx) < 42 || Math.abs(dx) < Math.abs(dy)) return;
      // Physical swipe: dragging left reveals the next slide in LTR mechanics;
      // in Arabic RTL the natural gesture is mirrored.
      var forward = lang === 'ar' ? dx > 0 : dx < 0;
      goTo(index + (forward ? 1 : -1));
    });
    wrap.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); goTo(index + (lang === 'ar' ? 1 : -1)); }
      else if (ev.key === 'ArrowRight') { ev.preventDefault(); goTo(index + (lang === 'ar' ? -1 : 1)); }
      else if (ev.key === 'Home') { ev.preventDefault(); goTo(0); }
      else if (ev.key === 'End') { ev.preventDefault(); goTo(slides.length - 1); }
    });
    goTo(0);
    wrap._galleryGoTo = goTo;
    wrap._galleryIndex = function () { return index; };
    return wrap;
  }

  function buildMock(project) {
    var visual = el('div', 'project-visual visual-' + (project.visual || 'generic'));
    visual.setAttribute('aria-hidden', 'true');
    var kind = project.visual || 'generic';
    function bars(parent, widths) { widths.forEach(function (w) { parent.appendChild(el('i', 'w' + w)); }); }
    function row(parent, n) { var r = el('div', 'mock-row'); for (var i = 0; i < n; i++) r.appendChild(el('b')); parent.appendChild(r); }
    if (kind === 'life' || kind === 'telecom') {
      var phone = el('div', 'mock-phone'); phone.appendChild(el('div', 'mock-notch'));
      bars(phone, [70, 45]); row(phone, kind === 'telecom' ? 3 : 2); bars(phone, [85, 60]);
      visual.appendChild(phone);
    } else if (kind === 'bot') {
      var chat = el('div', 'mock-chat');
      chat.appendChild(el('div', 'bubble bubble-in w70'));
      chat.appendChild(el('div', 'bubble bubble-out w55'));
      chat.appendChild(el('div', 'bubble bubble-in w80'));
      row(chat, 3); visual.appendChild(chat);
    } else if (kind === 'data') {
      var chart = el('div', 'mock-chart');
      [38, 62, 48, 82, 70].forEach(function (h) { var s = el('span'); s.style.height = h + '%'; chart.appendChild(s); });
      visual.appendChild(chart);
    } else {
      var win = el('div', 'mock-window');
      var bar = el('div', 'mock-bar'); bar.appendChild(el('span')); bar.appendChild(el('span')); bar.appendChild(el('span'));
      win.appendChild(bar);
      var body = el('div', 'mock-body');
      if (kind !== 'eco') body.appendChild(el('div', 'mock-side'));
      var main = el('div', 'mock-main'); bars(main, [70, 45]); row(main, 3); bars(main, [85, 60]);
      body.appendChild(main); win.appendChild(body); visual.appendChild(win);
    }
    var label = pick(project.visualLabel);
    if (label) visual.appendChild(el('span', 'visual-label', label));
    return visual;
  }


  /* Scroll reveal: progressive enhancement, content stays visible without it */
  var revealObserver = null;
  function initReveal() {
    try {
      if (!('IntersectionObserver' in window)) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      if (!revealObserver) {
        revealObserver = new IntersectionObserver(function (entries) {
          entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            var node = entry.target;
            revealObserver.unobserve(node);
            node.classList.add('reveal-in');
            var delay = parseInt(node.getAttribute('data-reveal-delay') || '0', 10);
            setTimeout(function () {
              node.classList.remove('reveal-init', 'reveal-in');
              node.removeAttribute('data-reveal-delay');
              node.style.removeProperty('--reveal-delay');
            }, delay + 650);
          });
        }, { threshold: 0.12, rootMargin: '0px 0px -6% 0px' });
      }
      var nodes = document.querySelectorAll(
        '.project-card,.service-card,.process-card,.contact-card,.timeline-item,.education-card');
      var perParent = new Map();
      nodes.forEach(function (node) {
        if (node.dataset.revealDone) return;
        node.dataset.revealDone = '1';
        var idx = perParent.get(node.parentNode) || 0;
        perParent.set(node.parentNode, idx + 1);
        var delay = Math.min(idx, 5) * 70;
        node.setAttribute('data-reveal-delay', String(delay));
        node.style.setProperty('--reveal-delay', delay + 'ms');
        node.classList.add('reveal-init');
        revealObserver.observe(node);
      });
    } catch (e) {
      document.querySelectorAll('.reveal-init').forEach(function (n) {
        n.classList.remove('reveal-init', 'reveal-in');
      });
    }
  }


  /* About: sequential reveal. Each sharp line stays barely visible
     (opacity .06, no blur) until it crosses a narrow viewport band, then
     clarifies fully before the next line starts. Reversible on scroll up.
     Reduced motion: all clear. */
  var aboutReveal = { lines: [], current: new WeakMap(), target: new WeakMap(), raf: 0, snapped: false, bound: false };
  function aboutClamp01(v) { return Math.max(0, Math.min(1, v)); }
  function splitAboutParagraph(p) {
    if (!p.getClientRects().length || !p.clientWidth) return false;
    var original = p.dataset.aboutOriginal || p.textContent.replace(/\s+/g, ' ').trim();
    if (!original) return false;
    p.dataset.aboutOriginal = original;
    p.setAttribute('aria-label', original);
    p.textContent = '';
    var words = original.split(' ');
    var wordSpans = words.map(function (word, i) {
      var span = document.createElement('span');
      span.textContent = word;
      p.appendChild(span);
      if (i < words.length - 1) p.appendChild(document.createTextNode(' '));
      return span;
    });
    var grouped = [], lastTop = null;
    wordSpans.forEach(function (span, i) {
      var top = span.offsetTop;
      if (lastTop === null || Math.abs(top - lastTop) > 3) { grouped.push([]); lastTop = top; }
      grouped[grouped.length - 1].push(words[i]);
    });
    p.textContent = '';
    grouped.forEach(function (lineWords, i) {
      var line = el('span', 'about-line', lineWords.join(' '));
      line.setAttribute('aria-hidden', 'true');
      p.appendChild(line);
      if (i < grouped.length - 1) p.appendChild(document.createTextNode(' '));
    });
    p.dataset.aboutSplitWidth = String(p.clientWidth);
    return true;
  }
  function paintAboutLines() {
    aboutReveal.raf = 0;
    var moving = false;
    aboutReveal.lines.forEach(function (line) {
      var t = aboutReveal.target.get(line) || 0;
      var c = aboutReveal.current.has(line) ? aboutReveal.current.get(line) : t;
      c += (t - c) * 0.35;
      if (Math.abs(t - c) < 0.002) c = t; else moving = true;
      aboutReveal.current.set(line, c);
      line.style.setProperty('--about-p', c.toFixed(3));
    });
    if (moving) aboutReveal.raf = requestAnimationFrame(paintAboutLines);
  }
  function updateAboutReveal(snap) {
    if (!aboutReveal.lines.length) return;
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var vh = window.innerHeight || document.documentElement.clientHeight;
    var start = vh * 0.32, end = vh * 0.275;
    aboutReveal.lines.forEach(function (line) {
      if (reduced) { aboutReveal.target.set(line, 1); return; }
      var p = aboutClamp01((start - line.getBoundingClientRect().top) / (start - end));
      aboutReveal.target.set(line, p * p * (3 - 2 * p));
    });
    if (snap || reduced) {
      aboutReveal.lines.forEach(function (line) {
        aboutReveal.current.set(line, aboutReveal.target.get(line) || 0);
      });
      aboutReveal.snapped = true;
    }
    if (!aboutReveal.raf) aboutReveal.raf = requestAnimationFrame(paintAboutLines);
  }
  function initAboutReveal(force) {
    var section = byId('about'), text = byId('aboutText');
    if (!section || !text) return;
    if (!aboutReveal.bound) {
      aboutReveal.bound = true;
      var resizeTimer = 0;
      window.addEventListener('scroll', function () {
        if (byId('about').classList.contains('active')) updateAboutReveal(false);
      }, { passive: true });
      window.addEventListener('resize', function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () { initAboutReveal(true); }, 140);
      }, { passive: true });
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(function () { initAboutReveal(true); });
      }
      var mq = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)');
      if (mq && mq.addEventListener) mq.addEventListener('change', function () { updateAboutReveal(true); });
    }
    if (!section.classList.contains('active')) return;
    var changed = false;
    text.querySelectorAll('p').forEach(function (p) {
      var needs = force || !p.querySelector('.about-line') ||
        p.dataset.aboutSplitWidth !== String(p.clientWidth);
      if (needs && splitAboutParagraph(p)) changed = true;
    });
    aboutReveal.lines = Array.prototype.slice.call(text.querySelectorAll('.about-line'));
    updateAboutReveal(changed || !aboutReveal.snapped);
  }

  /* ================= Rendering ================= */
  var NAV = [
    ['home', '⌂'], ['about', '◉'], ['services', '▣'], ['projects', '▦'],
    ['experience', '↗'], ['process', '☑'], ['contact', '➤']
  ];
  var currentPage = 'home';
  var typeTimer = null;

  function renderProjects() {
    var grid = byId('projectsGrid'); clear(grid);
    projects.forEach(function (project) {
      var card = el('article', 'project-card' + (project.featured ? ' featured' : ''));
      var head = el('div', 'project-head');
      if (pick(project.kicker)) head.appendChild(el('p', 'project-kicker', pick(project.kicker)));
      var title = el('h3', 'project-title', pick(project.title));
      if (/^[\x00-\x7F\s·&.-]+$/.test(pick(project.title))) { title.dir = 'ltr'; title.lang = 'en'; }
      head.appendChild(title);
      card.appendChild(head);
      var media = buildMedia(project);
      card.appendChild(media || buildMock(project));
      var info = el('div', 'project-info');
      if (pick(project.desc)) info.appendChild(el('p', 'project-desc', pick(project.desc)));
      if (project.tags && project.tags.length) {
        var tags = el('div', 'project-tags');
        project.tags.forEach(function (tag) { tags.appendChild(el('span', 'project-tag', tag)); });
        info.appendChild(tags);
      }
      var videosSection = buildProjectVideos(project);
      if (videosSection) info.appendChild(videosSection);
      var hasDetails = pick(project.problem) || pick(project.solution) || pickList(project.strengths).length || project.tech || project.link;
      if (hasDetails) {
        var details = el('details', 'project-details');
        details.appendChild(el('summary', '', t().details));
        if (pick(project.problem)) { details.appendChild(el('h4', '', t().problem)); details.appendChild(el('p', '', pick(project.problem))); }
        if (pick(project.solution)) { details.appendChild(el('h4', '', t().solution)); details.appendChild(el('p', '', pick(project.solution))); }
        var strengths = pickList(project.strengths);
        if (strengths.length) {
          details.appendChild(el('h4', '', t().strengths));
          var ul = el('ul');
          strengths.forEach(function (s) { ul.appendChild(el('li', '', s)); });
          details.appendChild(ul);
        }
        if (project.tech) {
          var tech = el('p', 'project-tech', t().techLabel + ': ');
          var techVal = el('span', '', project.tech); techVal.dir = 'ltr'; techVal.lang = 'en';
          tech.appendChild(techVal); details.appendChild(tech);
        }
        if (project.link && safeUrl(project.link)) {
          var link = el('a', 'project-link', t().visit + (lang === 'ar' ? ' ←' : ' →'));
          link.href = safeUrl(project.link); link.target = '_blank'; link.rel = 'noopener noreferrer';
          details.appendChild(link);
        }
        info.appendChild(details);
      }
      if (isAdmin) {
        var mediaBtn = el('button', 'project-owner-media', '＋ ' + t().addMedia);
        mediaBtn.type = 'button';
        mediaBtn.addEventListener('click', function () { openAdminProject(project); });
        info.appendChild(mediaBtn);
      }
      card.appendChild(info);
      grid.appendChild(card);
    });
  }

  function renderAll() {
    var u = t();
    document.documentElement.lang = lang;
    document.documentElement.dir = u.dir;
    document.title = u.title;
    var meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute('content', u.meta);
    byId('sidebar').setAttribute('aria-label', lang === 'ar' ? 'التنقل الرئيسي' : 'Main navigation');
    byId('sidebarRole').textContent = u.sidebarRole;
    byId('sidebarRole').style.whiteSpace = 'pre-line';

    var nav = byId('navMenu'); clear(nav);
    NAV.forEach(function (item) {
      var li = el('li');
      var a = el('a', item[0] === currentPage ? 'active' : '');
      a.href = '#' + item[0]; a.setAttribute('data-page', item[0]);
      var icon = el('i', '', item[1]); icon.setAttribute('aria-hidden', 'true');
      a.appendChild(icon); a.appendChild(document.createTextNode(' ' + u.nav[item[0]]));
      a.addEventListener('click', function (ev) { ev.preventDefault(); showPage(item[0], true); });
      li.appendChild(a); nav.appendChild(li);
    });

    document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
      btn.textContent = '🌐 ' + u.langToggle;
      btn.setAttribute('aria-label', u.langLabel);
    });
    document.querySelectorAll('.mobile-controls [data-lang-toggle]').forEach(function (btn) {
      btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
    });
    document.querySelectorAll('[data-owner-open]').forEach(function (btn) { btn.textContent = '✎ ' + u.ownerEntry; });
    document.querySelectorAll('[data-youtube-link]').forEach(function (link) {
      link.setAttribute('aria-label', u.youtubeChannel);
      link.title = 'YouTube — Ragheb Systems';
    });
    document.body.classList.toggle('admin-mode', isAdmin);
    document.body.classList.toggle('viewer-mode', !isAdmin);
    byId('adminBanner').hidden = !isAdmin;
    byId('adminBadge').textContent = '● ' + u.adminBadge;
    byId('previewAsClient').textContent = u.previewAsClient;
    syncThemeButtons();

    byId('sidebarName').textContent = u.heroName || 'Ragheb Mostafa';
    byId('hero-name').textContent = u.heroName || 'Ragheb Mostafa';
    var heroPhoto = byId('heroPhoto');
    if (heroPhoto) heroPhoto.src = (typeof siteContent !== 'undefined' && siteContent.profilePhoto) || 'assets/profile-hero.svg';
    byId('heroGreeting').textContent = u.greeting;
    byId('heroRole').textContent = u.heroRole;
    byId('heroValue').textContent = u.heroValue;
    byId('heroValueSub').textContent = u.heroValueSub;
    byId('heroTagline').textContent = u.heroTagline;
    byId('typedRole').textContent = u.roles[0];

    var actions = byId('heroActions'); clear(actions);
    function action(href, cls, icon, label, page) {
      var a = el('a', 'btn-action ' + cls);
      a.href = href;
      if (href.indexOf('http') === 0) { a.target = '_blank'; a.rel = 'noopener noreferrer'; }
      a.innerHTML = ICONS[icon] || '';
      a.appendChild(document.createTextNode(' ' + label));
      if (page) a.addEventListener('click', function (ev) { ev.preventDefault(); showPage(page, true); });
      actions.appendChild(a);
    }
    action('#projects', 'btn-projects', 'grid', u.viewProjects, 'projects');
    action('https://wa.me/' + siteContent.contactLinks.whatsappNumber, 'btn-wa', 'whatsapp', u.whatsapp);
    action('tel:' + siteContent.contactLinks.callNumber, 'btn-call', 'phone', u.call);

    var points = byId('heroPoints'); clear(points);
    u.heroPoints.forEach(function (p) {
      var d = el('div'); d.appendChild(el('strong', '', p[0])); d.appendChild(el('span', '', p[1]));
      points.appendChild(d);
    });

    byId('about-title').textContent = u.aboutTitle;
    var about = byId('aboutText'); clear(about);
    u.about.forEach(function (p) { about.appendChild(el('p', '', p)); });
    byId('skillsTitle').textContent = u.skillsTitle;
    var skills = byId('skillsList'); clear(skills);
    u.skills.forEach(function (s) { skills.appendChild(el('span', 'skill-pill', s)); });

    byId('services-title').textContent = u.servicesTitle;
    byId('servicesIntro').textContent = u.servicesIntro;
    var sg = byId('servicesGrid'); clear(sg);
    u.services.forEach(function (s) {
      var card = el('article', 'service-card');
      var iconWrap = el('div', 'service-icon'); var icon = el('i', '', s.icon); icon.setAttribute('aria-hidden', 'true');
      iconWrap.appendChild(icon); card.appendChild(iconWrap);
      card.appendChild(el('h3', '', s.title));
      card.appendChild(el('p', '', s.text));
      var ul = el('ul');
      s.items.forEach(function (item) { ul.appendChild(el('li', '', item)); });
      card.appendChild(ul); sg.appendChild(card);
    });

    byId('projects-title').textContent = u.projectsTitle;
    byId('projectsIntro').textContent = u.projectsIntro;
    renderProjects();

    byId('experience-title').textContent = u.experienceTitle;
    byId('experienceIntro').textContent = u.experienceIntro;
    var exp = byId('experienceList'); clear(exp);
    u.experience.forEach(function (job) {
      var item = el('article', 'timeline-item');
      item.appendChild(el('span', 'timeline-date', job.date));
      item.appendChild(el('h3', 'timeline-title', job.title));
      item.appendChild(el('p', 'timeline-desc', job.text));
      exp.appendChild(item);
    });
    var edu = byId('educationCard'); clear(edu);
    edu.appendChild(el('h3', '', u.educationTitle));
    edu.appendChild(el('p', '', u.education));

    byId('process-title').textContent = u.processTitle;
    byId('processIntro').textContent = u.processIntro;
    var pg = byId('processGrid'); clear(pg);
    u.process.forEach(function (step, idx) {
      var card = el('li', 'process-card');
      card.appendChild(el('span', 'process-num', String(idx + 1)));
      card.appendChild(el('h3', '', step[0]));
      card.appendChild(el('p', '', step[1]));
      pg.appendChild(card);
    });

    byId('contact-title').textContent = u.contactTitle;
    byId('contactIntro').textContent = u.contactIntro;
    var cg = byId('contactGrid'); clear(cg);
    var links = siteContent.contactLinks;
    var contacts = [
      { href: 'https://wa.me/' + links.whatsappNumber, icon: 'whatsapp', cls: 'whatsapp', label: u.contact.whatsapp, value: links.whatsappDisplay, ltr: true },
      { href: 'tel:' + links.callNumber, icon: 'phone', cls: 'phone', label: u.contact.call, value: links.callDisplay, ltr: true },
      { href: 'mailto:' + links.email, icon: 'mail', cls: 'email', label: u.contact.email, value: links.email, ltr: true },
      { href: safeUrl(links.linkedin), icon: 'linkedin', cls: 'linkedin', label: 'LinkedIn', value: u.heroName || 'Ragheb Mostafa', ltr: true },
      { href: safeUrl(links.youtube), icon: 'youtube', cls: 'youtube', label: u.contact.youtube, value: 'Ragheb Systems', ltr: true },
      { href: '', icon: 'pin', cls: 'location', label: u.contact.location, value: u.contact.locationValue, ltr: false }
    ];
    contacts.forEach(function (c) {
      var card = c.href ? el('a', 'contact-card') : el('div', 'contact-card');
      if (c.href) { card.href = c.href; if (c.href.indexOf('http') === 0) { card.target = '_blank'; card.rel = 'noopener noreferrer'; } }
      var iconWrap = el('div', 'contact-icon ' + c.cls);
      iconWrap.innerHTML = ICONS[c.icon] || '';
      card.appendChild(iconWrap);
      var body = el('div');
      body.appendChild(el('div', 'contact-label', c.label));
      var value = el('div', 'contact-value', c.value);
      if (c.ltr) value.dir = 'ltr';
      body.appendChild(value); card.appendChild(body);
      cg.appendChild(card);
    });
    byId('footerText').textContent = u.footer;
    restartTyping();
    initReveal();
    initAboutReveal(false);
  }

  function restartTyping() {
    if (typeTimer) { clearTimeout(typeTimer); typeTimer = null; }
    var roleEl = byId('typedRole');
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var roles = t().roles;
    roleEl.textContent = roles[0];
    if (reduced) return;
    var roleIndex = 0, charIndex = roles[0].length, isDeleting = true;
    function tick() {
      var current = roles[roleIndex];
      if (isDeleting) {
        roleEl.textContent = current.substring(0, charIndex--);
        if (charIndex < 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; typeTimer = setTimeout(tick, 350); return; }
      } else {
        roleEl.textContent = current.substring(0, charIndex++);
        if (charIndex > current.length) { isDeleting = true; typeTimer = setTimeout(tick, 1900); return; }
      }
      typeTimer = setTimeout(tick, isDeleting ? 35 : 75);
    }
    typeTimer = setTimeout(tick, 2600);
  }

  /* Navigation */
  var sidebar = byId('sidebar');
  var mobileToggle = byId('mobileToggle');
  var sidebarScrim = byId('sidebarScrim');
  function syncDrawerChrome(open) {
    mobileToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
    mobileToggle.setAttribute('aria-label', open ? t().menuClose : t().menuOpen);
    mobileToggle.querySelector('i').textContent = open ? '✕' : '☰';
    document.body.classList.toggle('drawer-open', open && window.innerWidth <= 992);
    if (sidebarScrim) {
      if (open && window.innerWidth <= 992) {
        sidebarScrim.hidden = false;
        requestAnimationFrame(function () { sidebarScrim.classList.add('visible'); });
      } else {
        sidebarScrim.classList.remove('visible');
        sidebarScrim.style.opacity = '';
        sidebarScrim.hidden = true;
      }
    }
  }
  function openSidebar() {
    sidebar.style.transition = '';
    sidebar.style.transform = '';
    sidebar.classList.add('active');
    syncDrawerChrome(true);
  }
  function closeSidebar() {
    sidebar.style.transition = '';
    sidebar.style.transform = '';
    sidebar.classList.remove('active');
    syncDrawerChrome(false);
  }
  function showPage(pageId, updateHash) {
    var target = byId(pageId);
    if (!target || !target.classList.contains('page-section')) return false;
    currentPage = pageId;
    document.querySelectorAll('.page-section').forEach(function (sec) { sec.classList.toggle('active', sec === target); });
    document.querySelectorAll('.nav-menu a[data-page]').forEach(function (link) {
      link.classList.toggle('active', link.getAttribute('data-page') === pageId);
    });
    closeSidebar();
    window.scrollTo(0, 0);
    initReveal();
    requestAnimationFrame(function () { initAboutReveal(false); });
    if (updateHash && window.history && window.history.replaceState) {
      var qs = window.location.search || '';
      window.history.replaceState(null, '', qs + '#' + pageId);
    }
    return true;
  }
  mobileToggle.addEventListener('click', function () {
    if (sidebar.classList.contains('active')) closeSidebar(); else openSidebar();
  });
  if (sidebarScrim) sidebarScrim.addEventListener('click', closeSidebar);
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && sidebar.classList.contains('active')) closeSidebar();
  });

  /* Mobile drawer: swipe toward the closing edge to dismiss.
     RTL drawer sits on the right (close = drag right); LTR on the left (close = drag left).
     touch-action:pan-y keeps vertical scrolling inside the drawer working. */
  (function initDrawerSwipe() {
    var startX = 0, startY = 0, lastX = 0, lastT = 0, velocity = 0;
    var tracking = false, dragging = false, suppressClick = false;
    function closeSign() { return document.documentElement.getAttribute('dir') === 'rtl' ? 1 : -1; }
    function onDown(ev) {
      if (window.innerWidth > 992 || !sidebar.classList.contains('active')) return;
      if (ev.pointerType === 'mouse') return;
      tracking = true; dragging = false; velocity = 0;
      startX = lastX = ev.clientX; startY = ev.clientY; lastT = ev.timeStamp;
    }
    function onMove(ev) {
      if (!tracking) return;
      var dx = ev.clientX - startX, dy = ev.clientY - startY;
      if (!dragging) {
        if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
        if (Math.abs(dy) >= Math.abs(dx)) { tracking = false; return; } /* vertical scroll wins */
        dragging = true;
        sidebar.style.transition = 'none';
      }
      var offset = Math.max(0, dx * closeSign());
      offset = Math.min(offset, sidebar.offsetWidth);
      sidebar.style.transform = 'translateX(' + (offset * closeSign()) + 'px)';
      if (sidebarScrim) sidebarScrim.style.opacity = String(Math.max(0, 1 - offset / sidebar.offsetWidth));
      var dt = ev.timeStamp - lastT;
      if (dt > 0) velocity = ((ev.clientX - lastX) * closeSign()) / dt;
      lastX = ev.clientX; lastT = ev.timeStamp;
      if (ev.cancelable) ev.preventDefault();
    }
    function onUp(ev) {
      if (!tracking) return;
      tracking = false;
      if (!dragging) return;
      dragging = false;
      suppressClick = true;
      setTimeout(function () { suppressClick = false; }, 350);
      var offset = Math.max(0, (ev.clientX - startX) * closeSign());
      if (offset > 70 || (offset > 24 && velocity > 0.45)) {
        closeSidebar();
      } else {
        sidebar.style.transition = '';
        sidebar.style.transform = '';
        if (sidebarScrim) sidebarScrim.style.opacity = '';
      }
    }
    sidebar.addEventListener('pointerdown', onDown);
    sidebar.addEventListener('pointermove', onMove);
    sidebar.addEventListener('pointerup', onUp);
    sidebar.addEventListener('pointercancel', onUp);
    sidebar.addEventListener('click', function (ev) {
      if (suppressClick) { ev.preventDefault(); ev.stopPropagation(); }
    }, true);
  })();

  /* Theme + language */
  function currentTheme() { return document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark'; }
  function syncThemeButtons() {
    document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
      btn.textContent = currentTheme() === 'light' ? t().themeToDark : t().themeToLight;
      btn.setAttribute('aria-label', t().themeLabel);
    });
    document.querySelectorAll('.mobile-controls [data-theme-toggle]').forEach(function (btn) {
      btn.textContent = currentTheme() === 'light' ? '☾' : '☀';
    });
  }
  document.querySelectorAll('[data-theme-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      var next = currentTheme() === 'light' ? 'dark' : 'light';
      document.documentElement.setAttribute('data-theme', next);
      try { localStorage.setItem(LS_THEME, next); } catch (e) { /* private mode */ }
      syncThemeButtons();
    });
  });
  document.querySelectorAll('[data-lang-toggle]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      lang = lang === 'ar' ? 'en' : 'ar';
      try { localStorage.setItem(LS_LANG, lang); } catch (e) { /* private mode */ }
      renderAll();
      showPage(currentPage, false);
      closeSidebar();
    });
  });

  /* ================= Supabase admin (full editor) =================
     Public visitors read site_content/projects with the publishable key.
     Row Level Security allows public SELECT only; writes require the
     owner's Supabase Auth session. No service-role key exists in the site.
     If Supabase is empty or unreachable, the exact static content above
     remains on screen (fallback). */
  var SUPABASE_URL = 'https://xkqzabasatsuqprlowli.supabase.co';
  var SUPABASE_KEY = 'sb_publishable_bRXjVNYxPgUu2NxEwUt5ig_sgArp9F9';
  var LS_SESSION = 'portfolio-admin-session-v1';
  var DEFAULT_UI = clone(UI);
  var DEFAULT_CONTACT_LINKS = {
    whatsappNumber: '201146880558', whatsappDisplay: '0114 688 0558',
    callNumber: '01500029764', callDisplay: '0150 002 9764',
    email: 'raghebmostafa99@gmail.com',
    linkedin: 'https://www.linkedin.com/in/ragheb-mostafa-',
    youtube: 'https://www.youtube.com/@RaghebSystems'
  };
  var siteContent = { ui: null, profilePhoto: '', contactLinks: clone(DEFAULT_CONTACT_LINKS) };
  var remoteState = { loaded: false, contentEmpty: true, projectsEmpty: true, error: '' };
  var adminSession = null;
  var adminLang = lang;
  var adminTab = 'hero';
  var draftContent = null;
  var draftProjects = null;
  var editingSlug = null;
  var projectFormOpen = false;
  var originalSlug = null;
  var galleryDraft = [];
  var coverDraft = '';
  var videosDraft = [];
  var adminStatusMsg = '';
  var isLocalStub = (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1') &&
    params.get('stub') === '1';

  function deepMerge(target, source) {
    if (!source || typeof source !== 'object') return target;
    Object.keys(source).forEach(function (key) {
      var value = source[key];
      if (value && typeof value === 'object' && !Array.isArray(value) &&
          target[key] && typeof target[key] === 'object' && !Array.isArray(target[key])) {
        deepMerge(target[key], value);
      } else if (value !== undefined) {
        target[key] = clone(value);
      }
    });
    return target;
  }
  function extractEditableUi(source) {
    var skip = { dir: 1, menuOpen: 1, menuClose: 1, themeToLight: 1, themeToDark: 1,
      themeLabel: 1, langToggle: 1, langLabel: 1, owner: 1, ownerEntry: 1, addMedia: 1,
      adminBadge: 1, previewAsClient: 1, galleryPrev: 1, galleryNext: 1, galleryOf: 1,
      enlargeImage: 1, closeImage: 1 };
    var out = {};
    Object.keys(source).forEach(function (key) { if (!skip[key]) out[key] = clone(source[key]); });
    return out;
  }
  function currentContentData() {
    return {
      ui: { ar: extractEditableUi(UI.ar), en: extractEditableUi(UI.en) },
      profilePhoto: siteContent.profilePhoto || '',
      contactLinks: clone(siteContent.contactLinks || DEFAULT_CONTACT_LINKS)
    };
  }
  function staticContentData() {
    return {
      ui: { ar: extractEditableUi(DEFAULT_UI.ar), en: extractEditableUi(DEFAULT_UI.en) },
      profilePhoto: '',
      contactLinks: clone(DEFAULT_CONTACT_LINKS)
    };
  }
  function applySiteContent(data) {
    UI = clone(DEFAULT_UI);
    siteContent = { ui: null, profilePhoto: '', contactLinks: clone(DEFAULT_CONTACT_LINKS) };
    if (data && typeof data === 'object' && Object.keys(data).length) {
      if (data.ui) {
        if (data.ui.ar) deepMerge(UI.ar, data.ui.ar);
        if (data.ui.en) deepMerge(UI.en, data.ui.en);
        siteContent.ui = clone(data.ui);
      }
      siteContent.profilePhoto = safeUrl(data.profilePhoto || '') || '';
      if (data.contactLinks) deepMerge(siteContent.contactLinks, data.contactLinks);
    }
  }
  function supabaseFetch(path, options, useAuth) {
    options = options || {};
    var headers = Object.assign({
      apikey: SUPABASE_KEY,
      Authorization: 'Bearer ' + (useAuth && adminSession ? adminSession.access_token : SUPABASE_KEY)
    }, options.headers || {});
    var controller = window.AbortController ? new AbortController() : null;
    var timer = controller ? setTimeout(function () { controller.abort(); }, options.timeout || 12000) : null;
    return fetch(SUPABASE_URL + path, Object.assign({}, options, {
      headers: headers,
      signal: controller ? controller.signal : undefined
    })).then(function (res) {
      if (timer) clearTimeout(timer);
      return res.text().then(function (text) {
        var body = null;
        try { body = text ? JSON.parse(text) : null; } catch (e) { body = text; }
        if (!res.ok) {
          var msg = (body && (body.message || body.msg || body.error_description || body.error)) || ('HTTP ' + res.status);
          var err = new Error(String(msg));
          err.status = res.status; err.body = body;
          throw err;
        }
        return body;
      });
    }).catch(function (err) { if (timer) clearTimeout(timer); throw err; });
  }
  function loadRemoteContent() {
    if (isLocalStub) {
      remoteState = { loaded: true, contentEmpty: true, projectsEmpty: true, error: '' };
      return Promise.resolve(remoteState);
    }
    var contentReq = supabaseFetch('/rest/v1/site_content?id=eq.1&select=data', { timeout: 7000 })
      .then(function (rows) {
        var data = rows && rows[0] && rows[0].data;
        remoteState.contentEmpty = !(data && Object.keys(data).length);
        if (!remoteState.contentEmpty) applySiteContent(data);
      });
    var projectsReq = supabaseFetch('/rest/v1/projects?select=slug,sort,featured,data&order=sort.asc', { timeout: 7000 })
      .then(function (rows) {
        remoteState.projectsEmpty = !(rows && rows.length);
        if (!remoteState.projectsEmpty) {
          var list = rows.map(function (row) {
            var p = normalizeProject(Object.assign({}, row.data || {}, {
              id: row.slug, featured: !!row.featured
            }));
            return p;
          }).filter(Boolean);
          if (list.length) projects = list;
          else remoteState.projectsEmpty = true;
        }
      });
    return Promise.allSettled([contentReq, projectsReq]).then(function (results) {
      remoteState.loaded = true;
      var failed = results.filter(function (r) { return r.status === 'rejected'; });
      remoteState.error = failed.length ? String(failed[0].reason && failed[0].reason.message || failed[0].reason) : '';
      renderAll();
      showPage(currentPage, false);
      return remoteState;
    });
  }

  function saveSession(session) {
    adminSession = session;
    try {
      if (session) localStorage.setItem(LS_SESSION, JSON.stringify(session));
      else localStorage.removeItem(LS_SESSION);
    } catch (e) { /* private mode */ }
  }
  function loadSession() {
    if (isLocalStub) {
      adminSession = { access_token: 'local-stub', refresh_token: 'local-stub',
        expires_at: Math.floor(Date.now() / 1000) + 3600, user: { email: 'owner@local' } };
      return Promise.resolve(adminSession);
    }
    try { adminSession = JSON.parse(localStorage.getItem(LS_SESSION) || 'null'); }
    catch (e) { adminSession = null; }
    if (!adminSession || !adminSession.access_token) { adminSession = null; return Promise.resolve(null); }
    if (adminSession.expires_at && adminSession.expires_at * 1000 > Date.now() + 60000) {
      return Promise.resolve(adminSession);
    }
    if (!adminSession.refresh_token) { saveSession(null); return Promise.resolve(null); }
    return supabaseFetch('/auth/v1/token?grant_type=refresh_token', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: adminSession.refresh_token })
    }).then(function (data) {
      saveSession(normalizeSession(data));
      return adminSession;
    }).catch(function () { saveSession(null); return null; });
  }
  function normalizeSession(data) {
    return {
      access_token: data.access_token,
      refresh_token: data.refresh_token,
      expires_at: data.expires_at || Math.floor(Date.now() / 1000) + (data.expires_in || 3600),
      user: data.user || (adminSession && adminSession.user) || null
    };
  }
  function adminFetch(path, options) {
    if (isLocalStub) return Promise.resolve([]);
    return loadSession().then(function (session) {
      if (!session) throw new Error(lang === 'ar' ? 'سجل الدخول الأول' : 'Sign in first');
      return supabaseFetch(path, options, true);
    });
  }
  function uploadToStorage(file, folder) {
    if (isLocalStub) return Promise.resolve(URL.createObjectURL(file));
    var safeName = String(file.name || 'image').toLowerCase().replace(/[^a-z0-9._-]+/g, '-').slice(-80);
    var path = folder + '/' + Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 8) + '-' + safeName;
    return adminFetch('/storage/v1/object/portfolio/' + path, {
      method: 'POST',
      headers: { 'Content-Type': file.type || 'application/octet-stream', 'x-upsert': 'true' },
      body: file, timeout: 60000
    }).then(function () {
      return SUPABASE_URL + '/storage/v1/object/public/portfolio/' + path;
    });
  }
  /* Image cropper: owner previews, zooms and pans before upload.
     Output is resized/compressed in the browser, so Supabase storage
     receives a right-sized JPEG instead of the original camera file. */
  var IMAGE_PRESETS = {
    profile: { width: 800, height: 1000 },
    project: { width: 1280, height: 800 }
  };
  function loadImageSource(file) {
    if (window.createImageBitmap) {
      return createImageBitmap(file, { imageOrientation: 'from-image' }).catch(function () {
        return createImageBitmap(file);
      });
    }
    return new Promise(function (resolve, reject) {
      var img = new Image();
      var url = URL.createObjectURL(file);
      img.onload = function () { URL.revokeObjectURL(url); resolve(img); };
      img.onerror = function () { URL.revokeObjectURL(url); reject(new Error('image')); };
      img.src = url;
    });
  }
  function cropImageFile(file, presetName) {
    var preset = IMAGE_PRESETS[presetName] || IMAGE_PRESETS.project;
    return loadImageSource(file).then(function (source) {
      return new Promise(function (resolve) {
        var iw = source.width || source.naturalWidth;
        var ih = source.height || source.naturalHeight;
        var zoom = 1, offsetX = 0, offsetY = 0;
        var overlay = el('div', 'crop-overlay');
        overlay.setAttribute('role', 'dialog');
        overlay.setAttribute('aria-modal', 'true');
        overlay.setAttribute('aria-label', adminText('قص الصورة', 'Crop image'));
        var box = el('div', 'crop-box');
        box.appendChild(el('h3', '', adminText('ظبط الصورة قبل الرفع', 'Adjust image before upload')));
        box.appendChild(el('p', 'owner-notice', adminText(
          'اسحب الصورة لتحريكها، وكبّر أو صغّر بالشريط. المقاس النهائي ' + preset.width + '×' + preset.height + ' وبيتضغط تلقائيًا.',
          'Drag to move, use the slider to zoom. Final size ' + preset.width + '×' + preset.height + ', compressed automatically.')));
        var canvas = el('canvas', 'crop-canvas');
        canvas.width = 640;
        canvas.height = Math.round(640 * preset.height / preset.width);
        canvas.style.maxWidth = 'min(100%, ' + Math.round(600 * preset.width / preset.height) + 'px)';
        box.appendChild(canvas);
        var zoomRow = el('label', 'crop-zoom');
        zoomRow.appendChild(el('span', '', adminText('تكبير', 'Zoom')));
        var zoomInput = el('input');
        zoomInput.type = 'range'; zoomInput.min = '1'; zoomInput.max = '3'; zoomInput.step = '0.01'; zoomInput.value = '1';
        zoomRow.appendChild(zoomInput);
        box.appendChild(zoomRow);
        var actions = el('div', 'owner-form-actions crop-actions');
        var cancel = el('button', 'owner-btn', adminText('إلغاء', 'Cancel'));
        cancel.type = 'button';
        var reset = el('button', 'owner-btn', adminText('رجوع للوضع الأصلي', 'Reset'));
        reset.type = 'button';
        var confirm = el('button', 'owner-btn primary', adminText('استخدم الصورة دي', 'Use this image'));
        confirm.type = 'button';
        actions.appendChild(cancel); actions.appendChild(reset); actions.appendChild(confirm);
        box.appendChild(actions);
        overlay.appendChild(box);
        document.body.appendChild(overlay);
        function geometry(w, h) {
          var scale = Math.max(w / iw, h / ih) * zoom;
          var dw = iw * scale, dh = ih * scale;
          var maxX = Math.max(0, (dw - w) / 2), maxY = Math.max(0, (dh - h) / 2);
          var ox = Math.max(-maxX, Math.min(maxX, offsetX * w / canvas.width));
          var oy = Math.max(-maxY, Math.min(maxY, offsetY * h / canvas.height));
          return { dw: dw, dh: dh, x: (w - dw) / 2 + ox, y: (h - dh) / 2 + oy };
        }
        function draw(target, w, h) {
          var ctx = target.getContext('2d');
          ctx.fillStyle = '#ffffff'; ctx.fillRect(0, 0, w, h);
          var g = geometry(w, h);
          ctx.drawImage(source, g.x, g.y, g.dw, g.dh);
        }
        function render() { draw(canvas, canvas.width, canvas.height); }
        render();
        zoomInput.addEventListener('input', function () { zoom = Number(zoomInput.value) || 1; render(); });
        var dragging = null;
        canvas.addEventListener('pointerdown', function (ev) {
          dragging = { x: ev.clientX, y: ev.clientY, ox: offsetX, oy: offsetY };
          canvas.setPointerCapture(ev.pointerId);
        });
        canvas.addEventListener('pointermove', function (ev) {
          if (!dragging) return;
          var rect = canvas.getBoundingClientRect();
          offsetX = dragging.ox + (ev.clientX - dragging.x) * canvas.width / rect.width;
          offsetY = dragging.oy + (ev.clientY - dragging.y) * canvas.height / rect.height;
          render();
        });
        ['pointerup', 'pointercancel'].forEach(function (name) {
          canvas.addEventListener(name, function () { dragging = null; });
        });
        function close(value) {
          overlay.remove();
          if (source.close) source.close();
          resolve(value);
        }
        cancel.addEventListener('click', function () { close(null); });
        reset.addEventListener('click', function () {
          zoom = 1; offsetX = 0; offsetY = 0; zoomInput.value = '1'; render();
        });
        confirm.addEventListener('click', function () {
          var out = document.createElement('canvas');
          out.width = preset.width; out.height = preset.height;
          draw(out, preset.width, preset.height);
          out.toBlob(function (blob) {
            if (!blob) { close(null); return; }
            var base = String(file.name || 'image').replace(/\.[^.]+$/, '');
            close(new File([blob], base + '.jpg', { type: 'image/jpeg' }));
          }, 'image/jpeg', 0.82);
        });
        confirm.focus();
      });
    });
  }
  function uploadCroppedImage(file, folder, presetName) {
    return cropImageFile(file, presetName).then(function (cropped) {
      if (!cropped) return null;
      return uploadToStorage(cropped, folder);
    });
  }

  /* Backup: one JSON file with site content + every project.
     Restore replaces the published content after an explicit confirm. */
  function downloadBackup() {
    collectContentDraft(); ensureDrafts();
    var backup = {
      app: 'ragheb-portfolio', version: 1,
      exportedAt: new Date().toISOString(),
      site_content: clone(draftContent),
      projects: clone(draftProjects)
    };
    var blob = new Blob([JSON.stringify(backup, null, 2)], { type: 'application/json' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'ragheb-portfolio-backup-' + backup.exportedAt.slice(0, 10) + '.json';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
    setAdminStatus(adminText('اتنزلت النسخة الاحتياطية ✅', 'Backup downloaded ✅'));
  }
  function restoreBackup(file) {
    return file.text().then(function (text) {
      var backup = JSON.parse(text);
      if (!backup || backup.app !== 'ragheb-portfolio' || !backup.site_content ||
          !Array.isArray(backup.projects)) throw new Error('invalid');
      var restoredProjects = backup.projects.map(function (p) { return normalizeProject(clone(p)); }).filter(Boolean);
      if (!restoredProjects.length && backup.projects.length) throw new Error('invalid');
      var when = backup.exportedAt ? String(backup.exportedAt).slice(0, 10) : '';
      var ok = window.confirm(adminText(
        'استرجاع النسخة دي هيبدل المحتوى والمشاريع المنشورة حاليًا (' + restoredProjects.length + ' مشروع' + (when ? '، نسخة ' + when : '') + '). متأكد؟',
        'Restoring will replace the currently published content and projects (' + restoredProjects.length + ' projects' + (when ? ', backup ' + when : '') + '). Continue?'));
      if (!ok) return null;
      setAdminStatus(adminText('بنسترجع النسخة الاحتياطية…', 'Restoring backup…'));
      var nextContent = clone(backup.site_content);
      return adminFetch('/rest/v1/projects?select=slug', {}).then(function (rows) {
        var keep = {};
        restoredProjects.forEach(function (p) { keep[p.id] = true; });
        var deletions = (rows || []).filter(function (r) { return !keep[r.slug]; }).map(function (r) {
          return adminFetch('/rest/v1/projects?slug=eq.' + encodeURIComponent(r.slug), { method: 'DELETE' });
        });
        return Promise.all(deletions);
      }).then(function () {
        return Promise.all([
          adminFetch('/rest/v1/site_content?on_conflict=id', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=representation' },
            body: JSON.stringify({ id: 1, data: nextContent })
          }),
          restoredProjects.length ? saveProjectRows(restoredProjects) : Promise.resolve()
        ]);
      }).then(function () {
        draftContent = nextContent;
        draftProjects = restoredProjects;
        remoteState.contentEmpty = false; remoteState.projectsEmpty = !restoredProjects.length;
        applySiteContent(clone(draftContent));
        projects = clone(draftProjects);
        editingSlug = null; projectFormOpen = false;
        renderAll(); showPage(currentPage, false);
        setAdminStatus(adminText('اتسترجعت النسخة الاحتياطية واتنشرت ✅', 'Backup restored and published ✅'));
        renderAdmin();
      });
    }).catch(function (err) {
      setAdminStatus(adminText('الاسترجاع فشل، اتأكد إن الملف نسخة احتياطية من الأدمن ده. ', 'Restore failed; check the backup file. ') +
        (err && err.message !== 'invalid' ? err.message : ''));
    });
  }

  function deleteFromStorage(url) {
    var marker = '/storage/v1/object/public/portfolio/';
    var idx = String(url || '').indexOf(marker);
    if (idx < 0 || isLocalStub) return Promise.resolve();
    var path = String(url).slice(idx + marker.length);
    return adminFetch('/storage/v1/object/portfolio/' + path, { method: 'DELETE' }).catch(function () {});
  }

  function adminText(ar, en) { return adminLang === 'ar' ? ar : en; }
  function setAdminStatus(msg) {
    adminStatusMsg = msg || '';
    var node = byId('adminStatus');
    if (node) node.textContent = adminStatusMsg;
  }
  function fieldWrap(label, input, full) {
    var wrap = el('label', full ? 'full' : '');
    wrap.appendChild(el('span', '', label));
    wrap.appendChild(input);
    return wrap;
  }
  function textInput(value, attrs) {
    var input = el('input');
    input.type = 'text'; input.value = value == null ? '' : value;
    if (attrs) Object.keys(attrs).forEach(function (k) { input.setAttribute(k, attrs[k]); });
    if (adminLang === 'en') input.dir = 'ltr';
    return input;
  }
  function areaInput(value, rows, attrs) {
    var input = el('textarea');
    input.rows = rows || 3; input.value = value == null ? '' : value;
    if (attrs) Object.keys(attrs).forEach(function (k) { input.setAttribute(k, attrs[k]); });
    if (adminLang === 'en') input.dir = 'ltr';
    return input;
  }
  function getPath(obj, path) {
    return path.split('.').reduce(function (acc, key) { return acc == null ? acc : acc[key]; }, obj);
  }
  function setPath(obj, path, value) {
    var parts = path.split('.');
    var cur = obj;
    parts.slice(0, -1).forEach(function (key) {
      if (!cur[key] || typeof cur[key] !== 'object') cur[key] = {};
      cur = cur[key];
    });
    cur[parts[parts.length - 1]] = value;
  }
  function valueToText(value, type) {
    if (type === 'lines') return (value || []).join('\n');
    if (type === 'paragraphs') return (value || []).join('\n\n');
    if (type === 'pairs') return (value || []).map(function (p) { return (p[0] || '') + ' | ' + (p[1] || ''); }).join('\n');
    return value == null ? '' : String(value);
  }
  function textToValue(text, type) {
    text = String(text || '').trim();
    if (type === 'lines') return text.split('\n').map(function (s) { return s.trim(); }).filter(Boolean);
    if (type === 'paragraphs') return text.split(/\n\s*\n/).map(function (s) { return s.trim(); }).filter(Boolean);
    if (type === 'pairs') return text.split('\n').map(function (line) {
      var idx = line.indexOf('|');
      if (idx < 0) return [line.trim(), ''];
      return [line.slice(0, idx).trim(), line.slice(idx + 1).trim()];
    }).filter(function (p) { return p[0] || p[1]; });
    return text;
  }

  var CONTENT_TABS = [
    ['hero', 'الرئيسية', 'Hero'], ['about', 'عني', 'About'], ['services', 'خدماتي', 'Services'],
    ['projects', 'المشاريع', 'Projects'], ['experience', 'الخبرة', 'Experience'],
    ['process', 'طريقة الشغل', 'Process'], ['contact', 'تواصل', 'Contact']
  ];
  var CONTENT_FIELDS = {
    hero: [
      ['title', 'عنوان تبويب المتصفح', 'Browser title', 'text'],
      ['meta', 'وصف محركات البحث', 'Meta description', 'textarea'],
      ['heroName', 'الاسم', 'Name', 'text'],
      ['sidebarRole', 'الدور في الشريط الجانبي', 'Sidebar role', 'textarea'],
      ['greeting', 'التحية', 'Greeting', 'text'],
      ['heroRole', 'الدور تحت الاسم', 'Role under name', 'text'],
      ['heroValue', 'العنوان الرئيسي', 'Main headline', 'text'],
      ['heroValueSub', 'السطر تحت العنوان', 'Sub-headline', 'text'],
      ['heroTagline', 'النبذة', 'Tagline', 'textarea'],
      ['roles', 'الأدوار المتحركة (سطر لكل دور)', 'Typing roles (one per line)', 'lines'],
      ['viewProjects', 'زر المشاريع', 'Projects button', 'text'],
      ['whatsapp', 'زر واتساب', 'WhatsApp button', 'text'],
      ['call', 'زر الاتصال', 'Call button', 'text'],
      ['heroPoints', 'نقاط القوة (العنوان | الشرح)', 'Hero points (title | text)', 'pairs'],
      ['nav.home', 'قائمة: الرئيسية', 'Nav: Home', 'text'],
      ['nav.about', 'قائمة: عني', 'Nav: About', 'text'],
      ['nav.services', 'قائمة: خدماتي', 'Nav: Services', 'text'],
      ['nav.projects', 'قائمة: المشاريع', 'Nav: Projects', 'text'],
      ['nav.experience', 'قائمة: الخبرة', 'Nav: Experience', 'text'],
      ['nav.process', 'قائمة: طريقة الشغل', 'Nav: Process', 'text'],
      ['nav.contact', 'قائمة: تواصل', 'Nav: Contact', 'text']
    ],
    about: [
      ['aboutTitle', 'عنوان القسم', 'Section title', 'text'],
      ['about', 'الفقرات (سطر فاضي بين كل فقرة)', 'Paragraphs (blank line between)', 'paragraphs'],
      ['skillsTitle', 'عنوان المهارات', 'Skills title', 'text'],
      ['skills', 'المهارات (سطر لكل مهارة)', 'Skills (one per line)', 'lines']
    ],
    services: [
      ['servicesTitle', 'عنوان القسم', 'Section title', 'text'],
      ['servicesIntro', 'مقدمة القسم', 'Section intro', 'textarea']
    ],
    projects: [
      ['projectsTitle', 'عنوان القسم', 'Section title', 'text'],
      ['projectsIntro', 'مقدمة القسم', 'Section intro', 'textarea'],
      ['details', 'زر التفاصيل', 'Details label', 'text'],
      ['problem', 'عنوان المشكلة', 'Problem label', 'text'],
      ['solution', 'عنوان الحل', 'Solution label', 'text'],
      ['strengths', 'عنوان نقاط القوة', 'Strengths label', 'text'],
      ['techLabel', 'عنوان التقنيات', 'Tech label', 'text'],
      ['visit', 'رابط زيارة المشروع', 'Visit label', 'text'],
      ['videosTitle', 'عنوان الفيديوهات', 'Videos title', 'text']
    ],
    experience: [
      ['experienceTitle', 'عنوان القسم', 'Section title', 'text'],
      ['experienceIntro', 'مقدمة القسم', 'Section intro', 'textarea'],
      ['educationTitle', 'عنوان التعليم', 'Education title', 'text'],
      ['education', 'التعليم', 'Education', 'textarea']
    ],
    process: [
      ['processTitle', 'عنوان القسم', 'Section title', 'text'],
      ['processIntro', 'مقدمة القسم', 'Section intro', 'textarea'],
      ['process', 'الخطوات (العنوان | الشرح)', 'Steps (title | text)', 'pairs']
    ],
    contact: [
      ['contactTitle', 'عنوان القسم', 'Section title', 'text'],
      ['contactIntro', 'مقدمة القسم', 'Section intro', 'textarea'],
      ['contact.whatsapp', 'عنوان واتساب', 'WhatsApp label', 'text'],
      ['contact.call', 'عنوان الاتصال', 'Call label', 'text'],
      ['contact.email', 'عنوان الإيميل', 'Email label', 'text'],
      ['contact.youtube', 'عنوان يوتيوب', 'YouTube label', 'text'],
      ['contact.location', 'عنوان المكان', 'Location label', 'text'],
      ['contact.locationValue', 'المكان', 'Location value', 'text'],
      ['footer', 'نص أسفل الموقع', 'Footer text', 'text']
    ]
  };

  function ensureDrafts() {
    if (!draftContent) draftContent = currentContentData();
    if (!draftProjects) draftProjects = clone(projects);
  }
  function collectContentDraft() {
    ensureDrafts();
    document.querySelectorAll('[data-content-key]').forEach(function (input) {
      var key = input.getAttribute('data-content-key');
      var type = input.getAttribute('data-content-type') || 'text';
      setPath(draftContent.ui[adminLang], key, textToValue(input.value, type));
    });
    document.querySelectorAll('[data-link-key]').forEach(function (input) {
      draftContent.contactLinks[input.getAttribute('data-link-key')] = input.value.trim();
    });
    var photo = byId('adminProfilePhotoUrl');
    if (photo) draftContent.profilePhoto = photo.value.trim();
    var services = collectRepeater('services');
    if (services) draftContent.ui[adminLang].services = services;
    var experience = collectRepeater('experience');
    if (experience) draftContent.ui[adminLang].experience = experience;
  }
  function collectRepeater(kind) {
    var wrap = byId('adminRepeater-' + kind);
    if (!wrap) return null;
    var out = [];
    wrap.querySelectorAll('[data-repeat-item]').forEach(function (item) {
      var obj = {};
      item.querySelectorAll('[data-repeat-key]').forEach(function (input) {
        var key = input.getAttribute('data-repeat-key');
        obj[key] = key === 'items' ? textToValue(input.value, 'lines') : input.value.trim();
      });
      if (Object.keys(obj).some(function (k) { return Array.isArray(obj[k]) ? obj[k].length : obj[k]; })) out.push(obj);
    });
    return out;
  }
  function saveContent() {
    collectContentDraft();
    setAdminStatus(adminText('بننشر المحتوى…', 'Publishing content…'));
    return adminFetch('/rest/v1/site_content?on_conflict=id', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify({ id: 1, data: draftContent })
    }).then(function () {
      remoteState.contentEmpty = false;
      applySiteContent(clone(draftContent));
      renderAll(); showPage(currentPage, false);
      setAdminStatus(adminText('اتنشر المحتوى على الموقع ✅', 'Content published ✅'));
      renderAdmin();
    }).catch(function (err) {
      setAdminStatus(adminText('ما اتنشرش: ', 'Publish failed: ') + err.message);
      throw err;
    });
  }
  function projectRow(project, index) {
    var data = clone(project);
    delete data.image;
    data.images = (data.images || []).filter(function (img) { return img.kind === 'url' && img.url; });
    if (data.video && data.video.kind !== 'url') data.video = null;
    return { slug: project.id, sort: index, featured: !!project.featured, data: data };
  }
  function saveProjectRows(list) {
    return adminFetch('/rest/v1/projects?on_conflict=slug', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=representation' },
      body: JSON.stringify(list.map(projectRow))
    });
  }
  function importStaticContent() {
    ensureDrafts();
    var jobs = [];
    if (remoteState.contentEmpty) {
      draftContent = staticContentData();
      jobs.push(adminFetch('/rest/v1/site_content?on_conflict=id', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', Prefer: 'resolution=merge-duplicates,return=representation' },
        body: JSON.stringify({ id: 1, data: draftContent })
      }));
    }
    if (remoteState.projectsEmpty) {
      draftProjects = clone(DEFAULT_PROJECTS);
      jobs.push(saveProjectRows(draftProjects));
    }
    if (!jobs.length) { setAdminStatus(adminText('المحتوى موجود أصلًا في Supabase', 'Content already exists in Supabase')); return; }
    setAdminStatus(adminText('بنستورد المحتوى الحالي…', 'Importing current content…'));
    Promise.all(jobs).then(function () {
      remoteState.contentEmpty = false; remoteState.projectsEmpty = false;
      applySiteContent(clone(draftContent));
      projects = clone(draftProjects);
      renderAll(); showPage(currentPage, false);
      setAdminStatus(adminText('تم الاستيراد والنشر ✅ دلوقتي أي تعديل هيظهر للعملاء فورًا', 'Imported and published ✅'));
      renderAdmin();
    }).catch(function (err) {
      setAdminStatus(adminText('الاستيراد فشل: ', 'Import failed: ') + err.message);
    });
  }

  function renderRepeater(kind, items, fields) {
    var wrap = el('div', 'admin-repeater');
    wrap.id = 'adminRepeater-' + kind;
    (items || []).forEach(function (item, index) {
      var box = el('div', 'admin-repeat-item');
      box.setAttribute('data-repeat-item', '');
      var head = el('div', 'admin-repeat-head');
      head.appendChild(el('strong', '', (index + 1) + ''));
      var remove = el('button', 'owner-btn small danger-ghost', adminText('حذف', 'Remove'));
      remove.type = 'button';
      remove.addEventListener('click', function () { box.remove(); });
      head.appendChild(remove);
      box.appendChild(head);
      var grid = el('div', 'form-grid');
      fields.forEach(function (field) {
        var key = field[0], label = adminLang === 'ar' ? field[1] : field[2], type = field[3];
        var value = type === 'lines' ? valueToText(item[key], 'lines') : (item[key] || '');
        var input = type === 'textarea' || type === 'lines'
          ? areaInput(value, type === 'lines' ? 3 : 4, { 'data-repeat-key': key })
          : textInput(value, { 'data-repeat-key': key });
        grid.appendChild(fieldWrap(label, input, type !== 'text'));
      });
      box.appendChild(grid);
      wrap.appendChild(box);
    });
    var add = el('button', 'owner-btn', adminText('＋ إضافة', '＋ Add'));
    add.type = 'button';
    add.addEventListener('click', function () {
      collectContentDraft();
      var list = draftContent.ui[adminLang][kind] || [];
      var blank = {};
      fields.forEach(function (f) { blank[f[0]] = f[3] === 'lines' ? [] : ''; });
      list.push(blank);
      draftContent.ui[adminLang][kind] = list;
      renderAdmin();
    });
    var section = el('div', 'admin-subsection');
    section.appendChild(wrap);
    section.appendChild(add);
    return section;
  }

  function renderContentTab(panel) {
    var data = draftContent.ui[adminLang];
    var grid = el('div', 'form-grid');
    (CONTENT_FIELDS[adminTab] || []).forEach(function (field) {
      var key = field[0], label = adminLang === 'ar' ? field[1] : field[2], type = field[3];
      var value = valueToText(getPath(data, key), type);
      var input = type === 'text'
        ? textInput(value, { 'data-content-key': key, 'data-content-type': type })
        : areaInput(value, type === 'paragraphs' ? 10 : (type === 'pairs' || type === 'lines' ? 5 : 3),
            { 'data-content-key': key, 'data-content-type': type });
      grid.appendChild(fieldWrap(label, input, type !== 'text'));
    });
    panel.appendChild(grid);

    if (adminTab === 'hero') {
      var photoBox = el('div', 'admin-subsection');
      photoBox.appendChild(el('h3', '', adminText('صورة البروفايل', 'Profile photo')));
      var preview = el('img', 'admin-photo-preview');
      preview.alt = 'Ragheb Mostafa';
      preview.src = draftContent.profilePhoto || 'assets/profile-hero.svg';
      photoBox.appendChild(preview);
      var photoGrid = el('div', 'form-grid');
      var urlInput = textInput(draftContent.profilePhoto || '', { id: 'adminProfilePhotoUrl', dir: 'ltr' });
      urlInput.placeholder = 'https://…';
      photoGrid.appendChild(fieldWrap(adminText('رابط الصورة (فاضي = الصورة الحالية)', 'Photo URL (empty = current)'), urlInput, true));
      var fileInput = el('input'); fileInput.type = 'file'; fileInput.accept = 'image/*';
      fileInput.addEventListener('change', function () {
        var file = fileInput.files && fileInput.files[0];
        if (!file) return;
        collectContentDraft();
        uploadCroppedImage(file, 'profile', 'profile').then(function (url) {
          if (!url) return;
          draftContent.profilePhoto = url;
          setAdminStatus(adminText('بنرفع الصورة…', 'Uploading photo…'));
          return saveContent();
        }).catch(function (err) {
          setAdminStatus(adminText('رفع الصورة فشل: ', 'Photo upload failed: ') + err.message);
        });
      });
      photoGrid.appendChild(fieldWrap(adminText('أو ارفع صورة جديدة (هتظبط قصها ومقاسها قبل الرفع)', 'Or upload a new photo (crop/resize before upload)'), fileInput, true));
      photoBox.appendChild(photoGrid);
      panel.appendChild(photoBox);
    }
    if (adminTab === 'services') {
      panel.appendChild(renderRepeater('services', data.services, [
        ['icon', 'الأيقونة', 'Icon', 'text'], ['title', 'العنوان', 'Title', 'text'],
        ['text', 'الشرح', 'Text', 'textarea'], ['items', 'النقاط (سطر لكل نقطة)', 'Items (one per line)', 'lines']
      ]));
    }
    if (adminTab === 'experience') {
      panel.appendChild(renderRepeater('experience', data.experience, [
        ['date', 'الفترة', 'Date', 'text'], ['title', 'العنوان', 'Title', 'text'],
        ['text', 'الشرح', 'Text', 'textarea']
      ]));
    }
    if (adminTab === 'contact') {
      var linksBox = el('div', 'admin-subsection');
      linksBox.appendChild(el('h3', '', adminText('بيانات التواصل والروابط', 'Contact details & links')));
      var linkGrid = el('div', 'form-grid');
      [
        ['whatsappNumber', 'رقم واتساب الدولي', 'WhatsApp international number'],
        ['whatsappDisplay', 'رقم واتساب المعروض', 'WhatsApp display number'],
        ['callNumber', 'رقم الاتصال', 'Call number'],
        ['callDisplay', 'رقم الاتصال المعروض', 'Call display number'],
        ['email', 'الإيميل', 'Email'],
        ['linkedin', 'رابط LinkedIn', 'LinkedIn URL'],
        ['youtube', 'رابط يوتيوب', 'YouTube URL']
      ].forEach(function (field) {
        var input = textInput(draftContent.contactLinks[field[0]] || '',
          { 'data-link-key': field[0], dir: 'ltr' });
        linkGrid.appendChild(fieldWrap(adminLang === 'ar' ? field[1] : field[2], input, false));
      });
      linksBox.appendChild(linkGrid);
      panel.appendChild(linksBox);
    }
    var actions = el('div', 'owner-form-actions');
    var save = el('button', 'owner-btn primary', adminText('حفظ ونشر المحتوى', 'Save & publish content'));
    save.type = 'button';
    save.addEventListener('click', function () { saveContent().catch(function () {}); });
    actions.appendChild(save);
    panel.appendChild(actions);
  }

  function projectField(labelAr, labelEn, value, type, id, full) {
    var input = type === 'textarea' ? areaInput(value, 4, { id: id }) : textInput(value, { id: id });
    if (id.indexOf('-en') > 0 || id === 'p-slug' || id === 'p-tags' || id === 'p-tech' || id === 'p-link') input.dir = 'ltr';
    return fieldWrap(adminLang === 'ar' ? labelAr : labelEn, input, full);
  }
  function renderGalleryDraft(container) {
    clear(container);
    if (!galleryDraft.length) {
      container.appendChild(el('p', 'gallery-empty', adminText('مفيش صور لسه', 'No images yet')));
      return;
    }
    galleryDraft.forEach(function (image, index) {
      var row = el('div', 'admin-media-row');
      var thumb = el('img', 'admin-media-thumb');
      thumb.src = image.url; thumb.alt = '';
      row.appendChild(thumb);
      var captionAr = textInput(image.caption && image.caption.ar || '', { placeholder: 'تعليق عربي' });
      var captionEn = textInput(image.caption && image.caption.en || '', { placeholder: 'English caption', dir: 'ltr' });
      captionAr.addEventListener('input', function () { image.caption = image.caption || bi('', ''); image.caption.ar = captionAr.value; });
      captionEn.addEventListener('input', function () { image.caption = image.caption || bi('', ''); image.caption.en = captionEn.value; });
      var captions = el('div', 'admin-media-captions');
      captions.appendChild(captionAr); captions.appendChild(captionEn);
      row.appendChild(captions);
      var actions = el('div', 'owner-row-actions');
      function btn(label, fn) {
        var b = el('button', 'owner-btn small', label); b.type = 'button';
        b.addEventListener('click', fn); actions.appendChild(b);
      }
      btn('↑', function () {
        if (index > 0) { galleryDraft.splice(index - 1, 0, galleryDraft.splice(index, 1)[0]); renderGalleryDraft(container); }
      });
      btn('↓', function () {
        if (index < galleryDraft.length - 1) { galleryDraft.splice(index + 1, 0, galleryDraft.splice(index, 1)[0]); renderGalleryDraft(container); }
      });
      btn(coverDraft === image.id ? '★ ' + adminText('الغلاف', 'Cover') : adminText('اجعله الغلاف', 'Set cover'), function () {
        coverDraft = image.id; renderGalleryDraft(container);
      });
      btn(adminText('حذف', 'Delete'), function () {
        var removed = galleryDraft.splice(index, 1)[0];
        if (coverDraft === removed.id) coverDraft = galleryDraft[0] ? galleryDraft[0].id : '';
        deleteFromStorage(removed.url);
        renderGalleryDraft(container);
      });
      row.appendChild(actions);
      container.appendChild(row);
    });
  }
  function renderVideosDraft(container) {
    clear(container);
    if (!videosDraft.length) {
      container.appendChild(el('p', 'gallery-empty', adminText('مفيش فيديوهات لسه', 'No videos yet')));
      return;
    }
    videosDraft.forEach(function (video, index) {
      var box = el('div', 'admin-repeat-item');
      var head = el('div', 'admin-repeat-head');
      head.appendChild(el('strong', '', adminText('فيديو ', 'Video ') + (index + 1)));
      var actions = el('div', 'owner-row-actions');
      [['↑', -1], ['↓', 1]].forEach(function (pair) {
        var b = el('button', 'owner-btn small', pair[0]); b.type = 'button';
        b.addEventListener('click', function () {
          collectVideosDraft(container);
          var target = index + pair[1];
          if (target < 0 || target >= videosDraft.length) return;
          videosDraft.splice(target, 0, videosDraft.splice(index, 1)[0]);
          renderVideosDraft(container);
        });
        actions.appendChild(b);
      });
      var remove = el('button', 'owner-btn small danger-ghost', adminText('حذف', 'Delete'));
      remove.type = 'button';
      remove.addEventListener('click', function () {
        collectVideosDraft(container);
        videosDraft.splice(index, 1);
        renderVideosDraft(container);
      });
      actions.appendChild(remove);
      head.appendChild(actions);
      box.appendChild(head);
      var grid = el('div', 'form-grid');
      var typeSelect = el('select');
      typeSelect.setAttribute('data-video-key', 'type');
      [['promo', 'برومو', 'Promo'], ['explainer', 'شرح كامل', 'Full explainer'], ['update', 'تحديث', 'Update']]
        .forEach(function (opt) {
          var option = el('option', '', adminLang === 'ar' ? opt[1] : opt[2]);
          option.value = opt[0];
          if (video.type === opt[0]) option.selected = true;
          typeSelect.appendChild(option);
        });
      grid.appendChild(fieldWrap(adminText('النوع', 'Type'), typeSelect, false));
      grid.appendChild(fieldWrap(adminText('المدة', 'Duration'),
        textInput(video.duration || '', { 'data-video-key': 'duration', dir: 'ltr', placeholder: '2:00' }), false));
      grid.appendChild(fieldWrap(adminText('رابط يوتيوب أو الرقم', 'YouTube URL or ID'),
        textInput(video.youtubeVideoId || '', { 'data-video-key': 'youtubeVideoId', dir: 'ltr' }), true));
      grid.appendChild(fieldWrap(adminText('العنوان عربي', 'Arabic title'),
        textInput(video.title && video.title.ar || '', { 'data-video-key': 'titleAr' }), false));
      grid.appendChild(fieldWrap(adminText('العنوان إنجليزي', 'English title'),
        textInput(video.title && video.title.en || '', { 'data-video-key': 'titleEn', dir: 'ltr' }), false));
      box.appendChild(grid);
      container.appendChild(box);
    });
  }
  function collectVideosDraft(container) {
    if (!container) return;
    var out = [];
    container.querySelectorAll('.admin-repeat-item').forEach(function (box) {
      var video = { type: 'promo', duration: '', youtubeVideoId: '', title: bi('', '') };
      box.querySelectorAll('[data-video-key]').forEach(function (input) {
        var key = input.getAttribute('data-video-key');
        if (key === 'titleAr') video.title.ar = input.value.trim();
        else if (key === 'titleEn') video.title.en = input.value.trim();
        else video[key] = input.value.trim();
      });
      if (!isValidYouTubeId(video.youtubeVideoId)) {
        video.youtubeVideoId = youtubeIdFromUrl(video.youtubeVideoId) || video.youtubeVideoId;
      }
      out.push(video);
    });
    videosDraft = out;
  }
  function scrollAdminTop() {
    var overlay = byId('adminOverlay');
    if (overlay) overlay.scrollTo({ top: 0, behavior: 'smooth' });
  }
  function closeProjectEditor() {
    editingSlug = null; originalSlug = null; projectFormOpen = false;
    renderAdmin();
    scrollAdminTop();
  }
  function openProjectEditor(project) {
    projectFormOpen = true;
    editingSlug = project ? project.id : null;
    originalSlug = project ? project.id : null;
    galleryDraft = project ? clone((project.images || []).filter(function (i) { return i.kind === 'url'; })) : [];
    coverDraft = project ? (project.coverImageId || (galleryDraft[0] && galleryDraft[0].id) || '') : '';
    videosDraft = project ? clone(project.videos || []) : [];
    adminTab = 'projects';
    renderAdmin();
    scrollAdminTop();
  }
  function renderProjectsTab(panel) {
    /* One view at a time: either the project list, or a single
       project's editor. Never both stacked together. */
    if (projectFormOpen) {
      var project = draftProjects.filter(function (p) { return p.id === editingSlug; })[0] || null;
      var backBar = el('div', 'admin-editor-bar');
      var back = el('button', 'owner-btn', adminLang === 'ar' ? '→ رجوع لقائمة المشاريع' : '← Back to projects');
      back.type = 'button';
      back.addEventListener('click', closeProjectEditor);
      backBar.appendChild(back);
      backBar.appendChild(el('span', 'admin-editor-current',
        project ? (pick(project.title) || project.id) : adminText('مشروع جديد', 'New project')));
      panel.appendChild(backBar);
      renderProjectForm(panel, project);
      return;
    }

    var intro = el('p', 'owner-notice', adminText(
      'اختار مشروع من القائمة عشان تعدله لوحده. الترتيب والتمييز والحذف من الكارت نفسه، وكل حفظ بينشر فورًا للعملاء.',
      'Pick one project to edit it on its own. Reorder, feature and delete from its card; every save publishes instantly.'));
    panel.appendChild(intro);
    var toolbar = el('div', 'owner-toolbar');
    var add = el('button', 'owner-btn primary', adminText('＋ مشروع جديد', '＋ New project'));
    add.type = 'button';
    add.addEventListener('click', function () { openProjectEditor(null); });
    toolbar.appendChild(add);
    toolbar.appendChild(el('span', 'admin-projects-count',
      draftProjects.length + ' ' + adminText('مشروع', 'projects')));
    panel.appendChild(toolbar);

    if (!draftProjects.length) {
      panel.appendChild(el('p', 'owner-notice admin-projects-empty',
        adminText('مفيش مشاريع لسه. دوس «مشروع جديد» عشان تضيف أول مشروع.',
                  'No projects yet. Use “New project” to add the first one.')));
      return;
    }

    var list = el('div', 'admin-project-cards');
    draftProjects.forEach(function (project, index) {
      var card = el('article', 'admin-project-card');
      var cover = orderedImages(project).filter(function (i) { return i.kind === 'url' && i.url; })[0];
      var media = el('button', 'admin-project-card-media');
      media.type = 'button';
      media.setAttribute('aria-label', adminText('تعديل ', 'Edit ') + (pick(project.title) || project.id));
      if (cover) {
        var img = el('img', 'admin-project-card-img');
        img.src = cover.url; img.alt = ''; img.loading = 'lazy';
        media.appendChild(img);
      } else {
        media.appendChild(el('span', 'admin-project-card-noimg', '▦'));
      }
      if (project.featured) media.appendChild(el('span', 'admin-project-badge', '★ ' + adminText('مميز', 'Featured')));
      media.addEventListener('click', function () { openProjectEditor(project); });
      card.appendChild(media);

      var body = el('div', 'admin-project-card-body');
      if (pick(project.kicker)) body.appendChild(el('p', 'admin-project-card-kicker', pick(project.kicker)));
      var titleBtn = el('button', 'admin-project-card-title', pick(project.title) || project.id);
      titleBtn.type = 'button';
      titleBtn.addEventListener('click', function () { openProjectEditor(project); });
      body.appendChild(titleBtn);
      var meta = [];
      meta.push(adminText('الترتيب ', 'Order ') + (index + 1));
      meta.push((project.images || []).length + ' ' + adminText('صورة', 'images'));
      meta.push((project.videos || []).length + ' ' + adminText('فيديو', 'videos'));
      body.appendChild(el('p', 'admin-project-card-meta', meta.join(' · ')));
      card.appendChild(body);

      var actions = el('div', 'admin-project-card-actions');
      function btn(label, fn, opts) {
        opts = opts || {};
        var b = el('button', 'owner-btn small' + (opts.primary ? ' primary' : '') + (opts.danger ? ' danger-ghost' : ''), label);
        b.type = 'button';
        if (opts.title) { b.title = opts.title; b.setAttribute('aria-label', opts.title); }
        if (opts.disabled) b.disabled = true;
        b.addEventListener('click', fn);
        actions.appendChild(b);
        return b;
      }
      btn(adminText('✎ تعديل', '✎ Edit'), function () { openProjectEditor(project); }, { primary: true });
      btn('↑', function () { moveDraftProject(index, -1); },
        { title: adminText('تحريك لفوق', 'Move up'), disabled: index === 0 });
      btn('↓', function () { moveDraftProject(index, 1); },
        { title: adminText('تحريك لتحت', 'Move down'), disabled: index === draftProjects.length - 1 });
      btn(project.featured ? '★' : '☆', function () {
        project.featured = !project.featured;
        publishDraftProjects(adminText('اتحدث المشروع المميز ✅', 'Featured updated ✅'));
      }, { title: project.featured ? adminText('إلغاء التمييز', 'Unfeature') : adminText('تمييز المشروع', 'Feature project') });
      btn(adminText('حذف', 'Delete'), function () {
        if (!window.confirm(adminText('حذف «', 'Delete “') + (pick(project.title) || project.id) +
            adminText('» نهائيًا من الموقع؟', '” from the site?'))) return;
        setAdminStatus(adminText('بنحذف…', 'Deleting…'));
        adminFetch('/rest/v1/projects?slug=eq.' + encodeURIComponent(project.id), { method: 'DELETE' })
          .then(function () {
            draftProjects.splice(index, 1);
            projects = clone(draftProjects);
            renderAll(); showPage(currentPage, false);
            setAdminStatus(adminText('اتحذف المشروع ✅', 'Project deleted ✅'));
            renderAdmin();
          }).catch(function (err) { setAdminStatus(adminText('الحذف فشل: ', 'Delete failed: ') + err.message); });
      }, { danger: true });
      card.appendChild(actions);
      list.appendChild(card);
    });
    panel.appendChild(list);
  }
  function moveDraftProject(index, delta) {
    var target = index + delta;
    if (target < 0 || target >= draftProjects.length) return;
    draftProjects.splice(target, 0, draftProjects.splice(index, 1)[0]);
    publishDraftProjects(adminText('اتحدث ترتيب المشاريع ✅', 'Project order published ✅'));
  }
  function publishDraftProjects(message) {
    setAdminStatus(adminText('بننشر المشاريع…', 'Publishing projects…'));
    return saveProjectRows(draftProjects).then(function () {
      remoteState.projectsEmpty = false;
      projects = clone(draftProjects);
      renderAll(); showPage(currentPage, false);
      setAdminStatus(message);
      renderAdmin();
    }).catch(function (err) {
      setAdminStatus(adminText('النشر فشل: ', 'Publish failed: ') + err.message);
    });
  }
  function renderProjectForm(panel, project) {
    var form = el('form', 'owner-form admin-project-form');
    form.id = 'adminProjectForm';
    form.appendChild(el('h3', '', project ? adminText('تعديل مشروع', 'Edit project') : adminText('مشروع جديد', 'New project')));
    var grid = el('div', 'form-grid');
    grid.appendChild(projectField('المعرّف (slug)', 'Slug', project ? project.id : '', 'text', 'p-slug'));
    var featuredInput = el('input'); featuredInput.type = 'checkbox'; featuredInput.id = 'p-featured';
    featuredInput.checked = !!(project && project.featured);
    var featuredWrap = el('label', 'check-label');
    featuredWrap.appendChild(featuredInput);
    featuredWrap.appendChild(el('span', '', adminText('مشروع مميز', 'Featured project')));
    grid.appendChild(featuredWrap);
    [
      ['التصنيف عربي', 'Category (Arabic)', 'kicker', 'ar', 'p-kicker-ar', 'text', false],
      ['التصنيف إنجليزي', 'Category (English)', 'kicker', 'en', 'p-kicker-en', 'text', false],
      ['العنوان عربي', 'Title (Arabic)', 'title', 'ar', 'p-title-ar', 'text', false],
      ['العنوان إنجليزي', 'Title (English)', 'title', 'en', 'p-title-en', 'text', false],
      ['الوصف عربي', 'Description (Arabic)', 'desc', 'ar', 'p-desc-ar', 'textarea', true],
      ['الوصف إنجليزي', 'Description (English)', 'desc', 'en', 'p-desc-en', 'textarea', true],
      ['المشكلة عربي', 'Problem (Arabic)', 'problem', 'ar', 'p-problem-ar', 'textarea', true],
      ['المشكلة إنجليزي', 'Problem (English)', 'problem', 'en', 'p-problem-en', 'textarea', true],
      ['الحل عربي', 'Solution (Arabic)', 'solution', 'ar', 'p-solution-ar', 'textarea', true],
      ['الحل إنجليزي', 'Solution (English)', 'solution', 'en', 'p-solution-en', 'textarea', true]
    ].forEach(function (f) {
      var value = project && project[f[2]] ? project[f[2]][f[3]] || '' : '';
      grid.appendChild(projectField(f[0], f[1], value, f[5], f[4], f[6]));
    });
    grid.appendChild(projectField('نقاط القوة عربي (سطر لكل نقطة)', 'Strengths (Arabic, one per line)',
      project ? (project.strengths.ar || []).join('\n') : '', 'textarea', 'p-strengths-ar', true));
    grid.appendChild(projectField('نقاط القوة إنجليزي (سطر لكل نقطة)', 'Strengths (English, one per line)',
      project ? (project.strengths.en || []).join('\n') : '', 'textarea', 'p-strengths-en', true));
    grid.appendChild(projectField('الوسوم (بفاصلة)', 'Tags (comma separated)',
      project ? (project.tags || []).join(', ') : '', 'text', 'p-tags', false));
    grid.appendChild(projectField('التقنيات', 'Technologies', project ? project.tech : '', 'text', 'p-tech', false));
    grid.appendChild(projectField('رابط المشروع', 'Project link', project ? project.link : '', 'text', 'p-link', true));
    form.appendChild(grid);

    var galleryBox = el('fieldset', 'media-field gallery-field');
    galleryBox.appendChild(el('legend', '', adminText('صور المشروع', 'Project images')));
    var galleryList = el('div', 'gallery-manager');
    galleryBox.appendChild(galleryList);
    renderGalleryDraft(galleryList);
    var uploadInput = el('input'); uploadInput.type = 'file'; uploadInput.accept = 'image/*'; uploadInput.multiple = true;
    uploadInput.addEventListener('change', function () {
      var files = Array.prototype.slice.call(uploadInput.files || []);
      if (!files.length) return;
      var slug = (byId('p-slug').value.trim() || 'project');
      var chain = Promise.resolve([]);
      files.forEach(function (file) {
        chain = chain.then(function (images) {
          return uploadCroppedImage(file, 'projects/' + slug, 'project').then(function (url) {
            if (url) images.push({ id: uid(), kind: 'url', url: url, caption: bi('', '') });
            return images;
          });
        });
      });
      chain.then(function (images) {
        if (!images.length) { setAdminStatus(''); return; }
        galleryDraft = galleryDraft.concat(images);
        if (!coverDraft && galleryDraft[0]) coverDraft = galleryDraft[0].id;
        renderGalleryDraft(galleryList);
        setAdminStatus(adminText('اترفعت الصور، دوس حفظ ونشر عشان تظهر', 'Images uploaded; save to publish'));
      }).catch(function (err) {
        setAdminStatus(adminText('رفع الصور فشل: ', 'Image upload failed: ') + err.message);
      });
      uploadInput.value = '';
    });
    galleryBox.appendChild(fieldWrap(adminText('رفع صور (قص ومقاس 1280×800 لكل صورة)', 'Upload images (crop to 1280×800 each)'), uploadInput, true));
    var urlRow = el('div', 'gallery-url-row');
    var imageUrl = textInput('', { dir: 'ltr', placeholder: 'https://…/image.jpg' });
    urlRow.appendChild(fieldWrap(adminText('أو رابط صورة', 'Or image URL'), imageUrl, false));
    var addUrl = el('button', 'owner-btn', adminText('إضافة', 'Add'));
    addUrl.type = 'button';
    addUrl.addEventListener('click', function () {
      var url = safeUrl(imageUrl.value);
      if (!url) { setAdminStatus(adminText('رابط الصورة مش صحيح', 'Invalid image URL')); return; }
      galleryDraft.push({ id: uid(), kind: 'url', url: url, caption: bi('', '') });
      if (!coverDraft) coverDraft = galleryDraft[0].id;
      imageUrl.value = '';
      renderGalleryDraft(galleryList);
    });
    urlRow.appendChild(addUrl);
    galleryBox.appendChild(urlRow);
    form.appendChild(galleryBox);

    var videosBox = el('fieldset', 'media-field');
    videosBox.appendChild(el('legend', '', adminText('فيديوهات يوتيوب', 'YouTube videos')));
    var videosList = el('div', 'admin-videos');
    videosBox.appendChild(videosList);
    renderVideosDraft(videosList);
    var addVideo = el('button', 'owner-btn', adminText('＋ إضافة فيديو', '＋ Add video'));
    addVideo.type = 'button';
    addVideo.addEventListener('click', function () {
      collectVideosDraft(videosList);
      videosDraft.push({ type: videosDraft.length ? 'explainer' : 'promo', duration: '', youtubeVideoId: '', title: bi('', '') });
      renderVideosDraft(videosList);
    });
    videosBox.appendChild(addVideo);
    form.appendChild(videosBox);

    var actions = el('div', 'owner-form-actions');
    var save = el('button', 'owner-btn primary', adminText('حفظ ونشر المشروع', 'Save & publish project'));
    save.type = 'submit';
    actions.appendChild(save);
    var cancel = el('button', 'owner-btn', adminText('رجوع من غير حفظ', 'Back without saving'));
    cancel.type = 'button';
    cancel.addEventListener('click', closeProjectEditor);
    actions.appendChild(cancel);
    form.appendChild(actions);

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      collectVideosDraft(videosList);
      var slug = byId('p-slug').value.trim().toLowerCase();
      if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
        setAdminStatus(adminText('المعرّف لازم حروف إنجليزي صغيرة وأرقام وشرطات', 'Slug must be lowercase letters, numbers and dashes'));
        return;
      }
      var titleAr = byId('p-title-ar').value.trim();
      var titleEn = byId('p-title-en').value.trim();
      if (!titleAr && !titleEn) { setAdminStatus(adminText('اكتب عنوان المشروع', 'Enter a project title')); return; }
      var invalidVideo = videosDraft.some(function (v) { return !isValidYouTubeId(v.youtubeVideoId); });
      if (invalidVideo) {
        setAdminStatus(adminText('فيه رابط يوتيوب مش صحيح', 'One YouTube link is invalid'));
        return;
      }
      var existing = draftProjects.filter(function (p) { return p.id === originalSlug; })[0] || null;
      var duplicate = draftProjects.some(function (p) { return p.id === slug && p.id !== originalSlug; });
      if (duplicate) { setAdminStatus(adminText('المعرّف ده مستخدم في مشروع تاني', 'Slug already used')); return; }
      var updated = proj({
        id: slug,
        featured: byId('p-featured').checked,
        visual: existing ? existing.visual : 'generic',
        visualLabel: existing ? existing.visualLabel : bi(titleAr, titleEn),
        kicker: bi(byId('p-kicker-ar').value.trim(), byId('p-kicker-en').value.trim()),
        title: bi(titleAr, titleEn),
        desc: bi(byId('p-desc-ar').value.trim(), byId('p-desc-en').value.trim()),
        problem: bi(byId('p-problem-ar').value.trim(), byId('p-problem-en').value.trim()),
        solution: bi(byId('p-solution-ar').value.trim(), byId('p-solution-en').value.trim()),
        strengths: bi(textToValue(byId('p-strengths-ar').value, 'lines'),
                      textToValue(byId('p-strengths-en').value, 'lines')),
        tags: byId('p-tags').value.split(',').map(function (s) { return s.trim(); }).filter(Boolean),
        tech: byId('p-tech').value.trim(),
        link: safeUrl(byId('p-link').value.trim()),
        images: clone(galleryDraft),
        coverImageId: coverDraft,
        video: existing ? existing.video : null,
        videos: clone(videosDraft)
      });
      if (existing) draftProjects[draftProjects.indexOf(existing)] = updated;
      else draftProjects.push(updated);
      setAdminStatus(adminText('بننشر المشروع…', 'Publishing project…'));
      saveProjectRows(draftProjects).then(function () {
        if (originalSlug && originalSlug !== slug) {
          return adminFetch('/rest/v1/projects?slug=eq.' + encodeURIComponent(originalSlug), { method: 'DELETE' });
        }
      }).then(function () {
        remoteState.projectsEmpty = false;
        projects = clone(draftProjects);
        renderAll(); showPage(currentPage, false);
        setAdminStatus(adminText('اتنشر المشروع على الموقع ✅', 'Project published ✅'));
        closeProjectEditor();
      }).catch(function (err) {
        setAdminStatus(adminText('النشر فشل: ', 'Publish failed: ') + err.message);
      });
    });
    panel.appendChild(form);
  }

  function renderLogin(root) {
    var box = el('div', 'admin-login');
    box.appendChild(el('h2', '', adminText('دخول الأدمن', 'Admin sign in')));
    box.appendChild(el('p', 'owner-notice', adminText(
      'الرابط لوحده ما يفتحش التعديل. سجل دخول بحساب الأدمن عشان تعدل وتنشر فورًا.',
      'The link alone does not unlock editing. Sign in with the admin account to edit and publish instantly.')));
    var form = el('form', 'admin-login-form');
    var email = textInput('', { type: 'email', autocomplete: 'username', dir: 'ltr', required: '' });
    email.type = 'email';
    var password = el('input');
    password.type = 'password'; password.autocomplete = 'current-password'; password.required = true;
    form.appendChild(fieldWrap(adminText('الإيميل', 'Email'), email, true));
    form.appendChild(fieldWrap(adminText('الباسورد', 'Password'), password, true));
    var submit = el('button', 'owner-btn primary', adminText('دخول', 'Sign in'));
    submit.type = 'submit';
    form.appendChild(submit);
    var status = el('p', 'owner-status');
    status.id = 'adminStatus';
    status.setAttribute('role', 'status');
    form.appendChild(status);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      setAdminStatus(adminText('بنسجل الدخول…', 'Signing in…'));
      supabaseFetch('/auth/v1/token?grant_type=password', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.value.trim(), password: password.value })
      }).then(function (data) {
        saveSession(normalizeSession(data));
        draftContent = null; draftProjects = null;
        return loadRemoteContent();
      }).then(function () {
        ensureDrafts();
        setAdminStatus('');
        renderAdmin();
      }).catch(function () {
        setAdminStatus(adminText('الإيميل أو الباسورد مش صح', 'Email or password is incorrect'));
      });
    });
    box.appendChild(form);
    root.appendChild(box);
  }

  function renderAdmin() {
    var root = byId('adminRoot');
    if (!root) return;
    clear(root);
    root.dir = adminLang === 'ar' ? 'rtl' : 'ltr';
    if (!adminSession) { renderLogin(root); return; }
    ensureDrafts();

    var head = el('div', 'owner-head');
    var titleWrap = el('div');
    titleWrap.appendChild(el('h2', '', adminText('إدارة الموقع', 'Site admin')));
    titleWrap.appendChild(el('p', 'owner-notice', adminText(
      'أي حفظ هنا بينشر فورًا لكل العملاء. الزوار يقدروا يقرأوا المحتوى بس، والتعديل لحسابك انت فقط.',
      'Every save publishes instantly for all visitors. Visitors can only read; only your account can edit.')));
    head.appendChild(titleWrap);
    var close = el('button', 'owner-close', '✕');
    close.type = 'button';
    close.setAttribute('aria-label', adminText('إغلاق', 'Close'));
    close.addEventListener('click', closeAdmin);
    head.appendChild(close);
    root.appendChild(head);

    var toolbar = el('div', 'owner-toolbar admin-toolbar');
    var langBtn = el('button', 'owner-btn', adminLang === 'ar' ? 'Edit English' : 'تعديل العربي');
    langBtn.type = 'button';
    langBtn.addEventListener('click', function () {
      collectContentDraft();
      adminLang = adminLang === 'ar' ? 'en' : 'ar';
      renderAdmin();
    });
    toolbar.appendChild(langBtn);
    if (remoteState.contentEmpty || remoteState.projectsEmpty) {
      var importBtn = el('button', 'owner-btn primary',
        adminText('استيراد المحتوى الحالي إلى Supabase', 'Import current content to Supabase'));
      importBtn.type = 'button';
      importBtn.addEventListener('click', importStaticContent);
      toolbar.appendChild(importBtn);
    }
    var backupBtn = el('button', 'owner-btn', adminText('⬇ نسخة احتياطية', '⬇ Backup'));
    backupBtn.type = 'button';
    backupBtn.addEventListener('click', downloadBackup);
    toolbar.appendChild(backupBtn);
    var restoreInput = el('input');
    restoreInput.type = 'file'; restoreInput.accept = 'application/json,.json'; restoreInput.hidden = true;
    restoreInput.addEventListener('change', function () {
      var file = restoreInput.files && restoreInput.files[0];
      restoreInput.value = '';
      if (file) restoreBackup(file);
    });
    var restoreBtn = el('button', 'owner-btn', adminText('⬆ استرجاع نسخة', '⬆ Restore'));
    restoreBtn.type = 'button';
    restoreBtn.addEventListener('click', function () { restoreInput.click(); });
    toolbar.appendChild(restoreBtn);
    toolbar.appendChild(restoreInput);
    var preview = el('button', 'owner-btn', adminText('معاينة كعميل', 'Preview as client'));
    preview.type = 'button';
    preview.addEventListener('click', function () { closeAdmin(); setAdminMode(false, true); });
    toolbar.appendChild(preview);
    var logout = el('button', 'owner-btn danger-ghost', adminText('تسجيل خروج', 'Sign out'));
    logout.type = 'button';
    logout.addEventListener('click', function () {
      var done = function () {
        saveSession(null);
        draftContent = null; draftProjects = null;
        editingSlug = null; originalSlug = null; projectFormOpen = false;
        renderAdmin();
      };
      if (isLocalStub) { done(); return; }
      adminFetch('/auth/v1/logout', { method: 'POST' }).then(done).catch(done);
    });
    toolbar.appendChild(logout);
    root.appendChild(toolbar);

    var status = el('p', 'owner-status', adminStatusMsg);
    status.id = 'adminStatus';
    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    root.appendChild(status);
    if (remoteState.error) {
      root.appendChild(el('p', 'owner-notice', adminText(
        'Supabase مش متاح دلوقتي، والموقع شغال بالمحتوى الثابت. حاول تاني بعد شوية.',
        'Supabase is unavailable right now; the site is using static fallback content.')));
    }

    var tabs = el('div', 'admin-tabs');
    tabs.setAttribute('role', 'tablist');
    CONTENT_TABS.forEach(function (tab) {
      var b = el('button', 'admin-tab' + (adminTab === tab[0] ? ' active' : ''),
        adminLang === 'ar' ? tab[1] : tab[2]);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', adminTab === tab[0] ? 'true' : 'false');
      b.addEventListener('click', function () {
        collectContentDraft();
        adminTab = tab[0];
        renderAdmin();
      });
      tabs.appendChild(b);
    });
    root.appendChild(tabs);

    var panel = el('div', 'admin-panel');
    if (adminTab === 'projects') {
      renderProjectsTab(panel);
      if (!projectFormOpen) {
        var sectionText = el('details', 'admin-section-text');
        sectionText.appendChild(el('summary', '',
          adminText('نصوص عنوان قسم المشاريع', 'Projects section heading text')));
        renderContentTab(sectionText);
        panel.appendChild(sectionText);
      }
    } else {
      renderContentTab(panel);
    }
    root.appendChild(panel);
  }
  function renderAdminTexts() { /* admin panel is built on open */ }
  function openAdmin() {
    if (!isAdmin) return;
    var overlay = byId('adminOverlay');
    overlay.hidden = false;
    document.body.classList.add('owner-open');
    adminLang = lang;
    loadSession().then(function () {
      return loadRemoteContent();
    }).then(function () {
      if (!draftContent) draftContent = currentContentData();
      if (!draftProjects) draftProjects = clone(projects);
      renderAdmin();
      var first = overlay.querySelector('input, button');
      if (first) first.focus();
    });
  }
  function openOwner() { openAdmin(); }
  function openAdminProject(project) {
    openAdmin();
    setTimeout(function () { openProjectEditor(project); }, 350);
  }
  function closeAdmin() {
    byId('adminOverlay').hidden = true;
    document.body.classList.remove('owner-open');
  }
  function closeOwner() { closeAdmin(); }
  function setAdminMode(enabled, push) {
    isAdmin = !!enabled;
    if (!isAdmin) closeAdmin();
    var url = new URL(window.location.href);
    if (isAdmin) url.searchParams.set('admin', '1');
    else url.searchParams.delete('admin');
    if (window.history) {
      var next = url.pathname + url.search + url.hash;
      if (push) window.history.pushState(null, '', next);
      else window.history.replaceState(null, '', next);
    }
    renderAll();
    showPage(currentPage, false);
    if (isAdmin) openAdmin();
  }
  function previewAsClient() { setAdminMode(false, true); }
  document.querySelectorAll('[data-owner-open]').forEach(function (btn) {
    btn.addEventListener('click', openAdmin);
  });
  byId('previewAsClient').addEventListener('click', previewAsClient);
  byId('adminOverlay').addEventListener('click', function (ev) {
    if (ev.target === byId('adminOverlay')) closeAdmin();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape' && !byId('adminOverlay').hidden) closeAdmin();
  });


  /* Lightbox events */
  byId('lightboxClose').addEventListener('click', closeLightbox);
  byId('lightboxPrev').addEventListener('click', function () { showLightboxImage(lightboxState.index - 1); });
  byId('lightboxNext').addEventListener('click', function () { showLightboxImage(lightboxState.index + 1); });
  byId('lightbox').addEventListener('click', function (ev) { if (ev.target === byId('lightbox')) closeLightbox(); });
  document.addEventListener('keydown', function (ev) {
    if (byId('lightbox').hidden) return;
    if (ev.key === 'Escape') closeLightbox();
    else if (ev.key === 'ArrowLeft') showLightboxImage(lightboxState.index + (lang === 'ar' ? 1 : -1));
    else if (ev.key === 'ArrowRight') showLightboxImage(lightboxState.index + (lang === 'ar' ? -1 : 1));
  });
  window.addEventListener('popstate', function () {
    var nowAdmin = new URLSearchParams(window.location.search).get('admin') === '1';
    if (nowAdmin !== isAdmin) setAdminMode(nowAdmin, false);
  });

  /* ================= Init ================= */
  window.addEventListener('hashchange', function () {
    var page = (window.location.hash || '').replace('#', '');
    if (page && page !== currentPage) showPage(page, false);
  });
  renderAll();
  var initial = (window.location.hash || '').replace('#', '');
  if (initial && byId(initial)) showPage(initial, false);
  else showPage('home', false);
  loadRemoteContent();
  if (isAdmin) openAdmin();
})();
