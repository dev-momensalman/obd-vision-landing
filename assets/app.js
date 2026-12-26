(function () {
  'use strict';

  var currentLang = 'ar';
  var currentTab = 'workshops';
  var currentCockpit = 'dark';
  var currentScenarioFilter = 'all';

  var APK_URL = 'https://github.com/dev-momensalman/obd-vision-landing/releases/download/v1.0.0/OBD-Vision-v1.0.0.apk';

  var copy = {
    ar: {
      brandName: 'OBD Vision',
      navDiagnosis: 'التشخيص الذكي',
      navCockpit: 'قمرة القيادة',
      navExplore: 'المميزات',
      navGallery: 'شاشات التطبيق',
      navScenarios: 'التجارب الجاهزة',
      navFaq: 'الأسئلة',
      navDownload: 'تحميل التطبيق',

      heroPill: 'نسخة تجريبية مجانية • أندرويد',
      heroLine1: 'اعرف أعطال سيارتك.',
      heroLine2: 'ببساطة، وحتى بدون نت.',
      heroDesc: 'اعرف أعطال سيارتك وتابع حالة المحرك والبطارية والحرارة لحظة بلحظة عبر البلوتوث، أو جرّب التطبيق فوراً بـ 16 سيناريو جاهز بدون سيارة — بشرح واضح باللغتين العربية والإنجليزية.',
      btnDownloadSub: 'تحميل مباشر • 61.1 MB',
      btnDownloadMain: 'تحميل APK للأندرويد',
      heroSecondaryBtn: 'استكشف قمرة القيادة',
      metaAndroid: 'لأجهزة أندرويد 8.0+',
      metaLang: 'عربي وإنجليزي',
      metaSim: '16 تجربة جاهزة بدون سيارة',

      toast1Sub: 'بلوتوث + محاكي ذكي',
      toast1Title: '16 سيناريو جاهز بدون سيارة',
      toast2Sub: 'تشخيص آمن وواضح',
      toast2Title: 'فحص فوري حتى بدون إنترنت',

      f1Line1: 'لمبة الأعطال مفهومة.',
      f1Line2: 'بدون حيرة أو تخمين.',
      f1Desc: 'فحص إرشادي سهل من 3 خطوات يشرح لك سبب لمبة الأعطال بلغة بسيطة، درجة الخطورة، والخطوة الجاية قبل ما تروح الورشة.',
      f1Item1T: 'فحص شامل من 3 خطوات',
      f1Item1D: 'تجهيز سريع للسلامة، فحص 27 مؤشراً في سيارتك، وتقرير واضح جاهز خلال ثوانٍ.',
      f1Item2T: 'تفسير ذكي لأسباب العطل',
      f1Item2D: 'يرتّب لك الأسباب الأكثر احتمالاً بنسبة الثقة ويوضحلك الخطوة العملية القادمة قبل تغيير أي قطعة.',
      f1Item3T: 'فصل الحقائق عن التوقعات + مشاركة التقرير',
      f1Item3D: 'يميز بوضوح بين القراءة الفعلية من السيارة والتقدير الذكي، مع مشاركة التقرير للفني بنقرة واحدة.',

      f2Line1: 'قمرة قيادة تفاعلية.',
      f2Line2: 'كل مؤشر أمام عينيك.',
      f2Desc: 'شاشة عدادات أنيقة بمظهرين (نهاري وليلي) ووضع أفقي ملء الشاشة، تتابع لك حالة المحرك والبطارية والوقود مع تنبيهات مبكرة قبل ما تتعطل على الطريق.',
      f2B1: 'متابعة حية لأهم مؤشرات السيارة: سرعة المحرك والسيارة، حرارة الموتور، شحن البطارية، كفاءة الوقود، وحمل المحرك.',
      f2B2: 'قمرة قيادة بمظهرين (نهاري وليلي HUD) مع وضع أفقي ملء الشاشة، أقصى سرعة، مدة الرحلة، وإيقاف مؤقت/استئناف.',
      f2B3: 'تنبيهات مبكرة قبل تفاقم العطل: ينبهك عند ارتفاع الحرارة أو ضعف البطارية أو خلل الوقود قبل ما تتعطل على الطريق.',

      cockpitHeading: 'جرّب مظهر قمرة القيادة المزدوج',
      cockpitSub: 'بدّل بين الوضع الليلي للقيادة المسائية والوضع النهاري الواضح.',
      skinDarkBtn: 'الوضع الليلي HUD',
      skinLightBtn: 'الوضع النهاري',

      chip1: 'سرعة السيارة',
      chip2: 'دورات المحرك',
      chip3: 'حرارة الموتور',
      chip4: 'شحن البطارية',
      chip5: 'حمل المحرك',
      chip6: 'كفاءة الوقود',
      chip7: 'أقصى سرعة',
      chip8: 'مدة الرحلة',
      chip9: 'الإنذار المبكر',

      zoomHint: 'اضغط على الصورة للتكبير',

      bandLine1: 'بدون تخمين. وحتى بدون نت.',
      bandLine2: 'قرارك مع سيارتك بأمان.',
      bandDesc: 'حتى لو انقطع الإنترنت على الطريق، يقرأ التطبيق حالة سيارتك ويعرض التحذيرات الحقيقية فقط بدون أي تخمين — ويوضح لك هل تكمل القيادة بأمان أم تحتاج للفحص فوراً.',
      pb1: 'يعمل بدون إنترنت',
      pb2: 'فصل الحقيقة عن التوقع',
      pb3: 'تنبيهات سلامة فورية',
      pb4: 'تجربة فورية بدون سيارة',

      tabSectionTitle: 'أكثر من مجرد قارئ أعطال.',
      tabWorkshops: 'مراكز الصيانة',
      tabHistory: 'سياراتي والسجل',
      tabDevice: 'التوصيل والمحاكي',
      tabAccount: 'الحساب والخصوصية',

      galLine1: 'جولة داخل التطبيق.',
      galLine2: 'كل الشاشات أمامك.',
      galLead: 'تصفّح شاشات OBD Vision الحقيقية واضغط على أي شاشة لتكبيرها.',

      scenTitle: 'جرّب 16 سيناريو أعطال فوراً.',
      scenLead: 'لا تحتاج سيارة أو جهاز فحص لتجربة التطبيق — اختر أي حالة من المحاكي المدمج وشاهد التنبيهات والتقرير فوراً.',
      sfAll: 'الكل (16)',
      sfCritical: 'حرج',
      sfWarning: 'تحذير',
      sfInfo: 'تنبيه',
      sfHealthy: 'سليم',

      gridLine1: 'وكل التفاصيل الصغيرة ',
      gridLine2: 'التي تريحك يومياً.',
      g1T: 'تجربة فورية بدون سيارة',
      g1D: '16 سيناريو جاهز لتجربة كل شاشات التطبيق فوراً حتى لو لم يكن معك جهاز فحص.',
      g2T: 'عربي وإنجليزي + وحداتك المفضلة',
      g2D: 'بدّل اللغة ووحدات المسافة (كم / ميل) والحرارة (°C / °F) بلمسة واحدة.',
      g3T: 'خصوصية وأمان كامل',
      g3D: 'بيانات سياراتك وسجل فحوصاتك محفوظة ومشفرة، مع تحكم كامل في حسابك وإشعاراتك.',
      g4T: 'بسيط، واضح، ومجاني للتجربة',
      g4D: 'مصمم للسائق العادي بلغة سهلة وبعيدة عن التعقيد التقني، وجاهز للتثبيت المباشر.',

      faqTitle: 'الأسئلة الشائعة',
      q1: 'هل أحتاج سيارة أو جهاز فحص لتجربة التطبيق؟',
      a1: 'لا! يحتوي التطبيق على 16 تجربة جاهزة لمختلف الأعطال (بالإضافة إلى حالة سيارة سليمة)، حتى تستكشف كل المميزات والتقارير فوراً من هاتفك.',
      q2: 'كيف أوصل التطبيق بسيارتي؟',
      a2: 'وصّل جهاز فحص السيارة (OBD) بمنفذ الفحص أسفل عجلة القيادة، شغّل السيارة، ثم اختر التوصيل بالبلوتوث من صفحة «جهازي» داخل التطبيق خلال ثوانٍ.',
      q3: 'ماذا يحدث إذا انقطع الإنترنت أثناء الفحص؟',
      a3: 'يستمر التطبيق في قراءة حالة السيارة وعرض تنبيهات الأمان الأساسية بدون إنترنت وبدون أي تخمين، مع إمكانية إعادة التحليل الذكي فور عودة الشبكة.',
      q4: 'كيف أثبّت التطبيق على هاتفي الأندرويد؟',
      a4: 'اضغط على زر «تحميل APK للأندرويد» أو امسح رمز الـ QR بكاميرا هاتفك، ثم افتح الملف واسمح بالتثبيت من مصادر غير معروفة عند الطلب، واضغط تثبيت.',
      q5: 'هل هذا هو الإصدار النهائي أم نسخة تجريبية؟',
      a5: 'الإصدار الحالي نسخة تجريبية مجانية جاهزة للاستكشاف والتجربة. ويُنصح دائماً بمراجعة فني سيارات معتمد قبل استبدال أي قطعة.',

      ctaLine1: 'جرّب OBD Vision الآن.',
      ctaLine2: 'حمّل نسخة الأندرويد مجاناً.',
      ctaDesc: 'نسخة تجريبية جاهزة للتثبيت المباشر على هاتفك — مع 16 سيناريو محاكاة لاكتشاف كل مميزات التطبيق فوراً بدون سيارة.',
      ctaBtn: 'تحميل التطبيق (APK)',
      spec1: 'v1.0.0',
      spec2: '61.1 MB',
      spec3: 'Android 8.0+',
      spec4: '16 تجربة جاهزة',
      installNote: 'طريقة التثبيت: حمّل الملف ← فعّل التثبيت من مصادر غير معروفة عند الطلب ← ثبّت وجرّب المحاكي فوراً.',
      qrHint: 'امسح الكود بكاميرا هاتفك للتحميل المباشر',

      footerCopy: '© 2026 OBD Vision — تطوير المهندس مؤمن سالمان. نسخة تجريبية مجانية.',
      footerDev: 'موقع المطوّر',
      footerGithub: 'حساب GitHub',
      footerContact: 'تواصل معنا',

      sevLabels: {
        critical: 'حرج',
        warning: 'تحذير',
        info: 'تنبيه',
        healthy: 'سليم'
      }
    },
    en: {
      brandName: 'OBD Vision',
      navDiagnosis: 'Smart Scan',
      navCockpit: 'Cockpit',
      navExplore: 'Features',
      navGallery: 'App Screens',
      navScenarios: 'Try Scenarios',
      navFaq: 'FAQ',
      navDownload: 'Download App',

      heroPill: 'Free Preview • Android App',
      heroLine1: 'Understand your car.',
      heroLine2: 'Simply, even offline.',
      heroDesc: "Understand your car's warning lights and monitor engine health, battery, and temperature live over Bluetooth — or try 16 ready-made scenarios right away without a car, in Arabic and English.",
      btnDownloadSub: 'Direct Download • 61.1 MB',
      btnDownloadMain: 'Download Android APK',
      heroSecondaryBtn: 'Explore Cockpit',
      metaAndroid: 'Android 8.0+',
      metaLang: 'Arabic & English',
      metaSim: '16 Ready Scenarios — No Car',

      toast1Sub: 'Bluetooth + Simulator',
      toast1Title: '16 Scenarios — No Car Needed',
      toast2Sub: 'Safe & Clear Diagnosis',
      toast2Title: 'Instant Checks Even Offline',

      f1Line1: 'Warning lights explained.',
      f1Line2: 'No guesswork or confusion.',
      f1Desc: 'A simple 3-step guided scan that explains warning lights in plain language, shows urgency, and tells you what to check next before visiting a workshop.',
      f1Item1T: 'Simple 3-Step Full Scan',
      f1Item1D: 'Quick safety checklist, 27 live vehicle checks, and a clear report ready in seconds.',
      f1Item2T: 'Smart Root-Cause Guidance',
      f1Item2D: 'Ranks the most likely causes by confidence and suggests your practical next step before replacing any part.',
      f1Item3T: 'Facts vs. Estimates + Easy Sharing',
      f1Item3D: 'Clearly separates actual car readings from smart estimates, with one-tap report sharing for your mechanic.',

      f2Line1: 'Interactive cockpit.',
      f2Line2: 'Every gauge in sight.',
      f2Desc: 'Clean Daylight and Night HUD gauges with fullscreen landscape mode, tracking engine health, battery, and fuel with early alerts before breakdowns happen.',
      f2B1: 'Live tracking for what matters: speed, engine RPM, coolant temperature, battery charge, fuel efficiency, and engine load.',
      f2B2: 'Dual-style Cockpit (Daylight & Night HUD) with fullscreen landscape mode, max speed, trip timer, and pause/resume.',
      f2B3: 'Early Warning alerts catch overheating, weak charging, or fuel issues before you get stranded on the road.',

      cockpitHeading: 'Try the Dual Cockpit Look',
      cockpitSub: 'Switch between Night HUD for evening drives and the crisp Daylight view.',
      skinDarkBtn: 'Night HUD',
      skinLightBtn: 'Daylight',

      chip1: 'Vehicle Speed',
      chip2: 'Engine RPM',
      chip3: 'Coolant Temp',
      chip4: 'Battery Charge',
      chip5: 'Engine Load',
      chip6: 'Fuel Efficiency',
      chip7: 'Max Speed',
      chip8: 'Trip Time',
      chip9: 'Early Alerts',

      zoomHint: 'Click screenshot to zoom',

      bandLine1: 'No guessing. Even offline.',
      bandLine2: 'Confident decisions on the road.',
      bandDesc: 'Even if you lose signal on the road, the app keeps reading your car and shows only verified safety warnings with zero guesswork — helping you know whether it is safe to keep driving.',
      pb1: 'Works Offline',
      pb2: 'Facts vs. Estimates',
      pb3: 'Instant Safety Alerts',
      pb4: 'Try Without a Car',

      tabSectionTitle: 'More than a code reader.',
      tabWorkshops: 'Service Centers',
      tabHistory: 'My Cars & History',
      tabDevice: 'Connect & Demo',
      tabAccount: 'Account & Privacy',

      galLine1: 'Inside the app.',
      galLine2: 'Every screen up close.',
      galLead: 'Browse real OBD Vision screens and tap any mockup to zoom in.',

      scenTitle: 'Try 16 car scenarios right now.',
      scenLead: 'No car or scanner required — pick any built-in scenario to see alerts, gauges, and clear reports immediately.',
      sfAll: 'All (16)',
      sfCritical: 'Critical',
      sfWarning: 'Warning',
      sfInfo: 'Info',
      sfHealthy: 'Healthy',

      gridLine1: 'And every small detail ',
      gridLine2: 'built for daily drives.',
      g1T: 'Try Instantly Without a Car',
      g1D: '16 ready-made scenarios let you explore every screen right away even without a scanner.',
      g2T: 'Arabic & English + Your Units',
      g2D: 'Switch language, distance (km / mi), and temperature (°C / °F) in one tap.',
      g3T: 'Private & Secure',
      g3D: 'Your vehicles and scan logs stay encrypted and protected, with full control over your account and alerts.',
      g4T: 'Simple, Clear & Free to Try',
      g4D: 'Designed for everyday drivers in plain language — free of jargon and ready to install.',

      faqTitle: 'Frequently Asked Questions',
      q1: 'Do I need a car or scanner to try the app?',
      a1: 'No! The app includes 16 built-in car scenarios (plus a healthy car check) so you can try every feature and report right on your phone.',
      q2: 'How do I connect the app to my car?',
      a2: 'Plug an OBD scanner into the port under your steering wheel, start the car, and pair via Bluetooth from the My Device page in seconds.',
      q3: 'What happens if I lose internet during a scan?',
      a3: 'The app keeps reading your car and showing essential safety alerts completely offline without guessing. You can refresh smart analysis once you are back online.',
      q4: 'How do I install the app on Android?',
      a4: 'Tap Download Android APK or scan the QR code with your camera, allow installing from unknown sources if asked, and tap Install.',
      q5: 'Is this the final release or a preview?',
      a5: 'This is a free preview build ready to explore and test. Always confirm repairs with a certified mechanic before replacing any part.',

      ctaLine1: 'Try OBD Vision today.',
      ctaLine2: 'Download free for Android.',
      ctaDesc: 'Ready to install directly on your phone — includes 16 built-in scenarios so you can explore everything without a car.',
      ctaBtn: 'Download App (APK)',
      spec1: 'v1.0.0',
      spec2: '61.1 MB',
      spec3: 'Android 8.0+',
      spec4: '16 Ready Scenarios',
      installNote: 'How to install: Download the file → Allow install from unknown sources if asked → Open and try the simulator right away.',
      qrHint: 'Scan with your phone camera to download directly',

      footerCopy: '© 2026 OBD Vision — Built by Eng. Momen Salman. Free preview build.',
      footerDev: 'Developer Website',
      footerGithub: 'GitHub',
      footerContact: 'Contact',

      sevLabels: {
        critical: 'Critical',
        warning: 'Warning',
        info: 'Info',
        healthy: 'Healthy'
      }
    }
  };

  var tabData = {
    ar: {
      workshops: {
        eyebrow: 'مراكز الصيانة وتتبع الإصلاح',
        title: 'اعثر على المركز المناسب وتابع إصلاح سيارتك لحظة بلحظة',
        desc: 'تصفّح مراكز الصيانة المعتمدة بالقائمة أو الخريطة، واحجز موعدك مع إرفاق تقرير الفحص تلقائياً.',
        bullets: [
          'قائمة وخريطة المراكز مع فلترة (الأقرب / المفتوح الآن / الأعلى تقييماً)',
          'حجز موعد بالتقويم والفترات الزمنية وإرفاق التقرير تلقائياً',
          'متتبع مراحل الإصلاح الـ 5 (استلام ← تشخيص ← إصلاح ← فحص ← جاهز)'
        ],
        img: './media/phones/workshops_ar.webp',
        alt: 'شاشة مراكز الصيانة وتتبع الإصلاح في OBD Vision'
      },
      history: {
        eyebrow: 'سياراتي وسجل الفحوصات',
        title: 'كل سياراتك وسجل فحوصاتها في مكان واحد',
        desc: 'أضف أكثر من سيارة بسهولة، واحفظ سجل الفحوصات مصنفاً ومرتباً للرجوع إليه أو مشاركته مع الفني وقت الحاجة.',
        bullets: [
          'إضافة وإدارة عدة سيارات ببياناتها الأساسية والمسافة المقطوعة',
          'سجل فحوصات مصنّف: الكل / الأعطال / الدورية / الرحلات',
          'حفظ سحابي آمن ومشاركة التقرير للفني بنقرة واحدة'
        ],
        img: './media/phones/history_ar.webp',
        alt: 'شاشة سجل الفحوصات في OBD Vision'
      },
      device: {
        eyebrow: 'التوصيل السريع والمحاكي الذكي',
        title: 'وصّل بسيارتك أو جرّب 16 حالة جاهزة بلمسة واحدة',
        desc: 'توصيل سريع بجهاز فحص السيارة بالبلوتوث أو مسح الكود، مع إمكانية التبديل الفوري لوضع المحاكاة للتجربة بدون سيارة.',
        bullets: [
          'اقتران سريع بالبلوتوث أو عبر مسح رمز الجهاز المرفق',
          'التبديل بلمسة واحدة بين سيارتك الحقيقية و16 سيناريو جاهز',
          'تأكد من جاهزية التطبيق والاتصال قبل بدء أي فحص'
        ],
        img: './media/phones/device_ar.webp',
        alt: 'شاشة جهازي والتوصيل والمحاكي في OBD Vision'
      },
      account: {
        eyebrow: 'الحساب، اللغة، والخصوصية',
        title: 'سهل ومخصص لك مع حماية كاملة لبياناتك',
        desc: 'دخول سريع بالبريد الإلكتروني أو جوجل، مع تحكم كامل في اللغة ووحدات القياس والإشعارات وحسابك.',
        bullets: [
          'تبديل فوري بين العربية والإنجليزية ووحدات (كم/ميل و°C/°F)',
          'تنبيهات مخصصة مع بقاء تحذيرات السلامة المهمة مفعلة دائماً',
          'حماية كاملة لبياناتك مع خيار تنزيل نسخة منها أو حذف الحساب'
        ],
        img: './media/phones/profile_ar.webp',
        alt: 'شاشة الحساب والخصوصية في OBD Vision'
      }
    },
    en: {
      workshops: {
        eyebrow: 'SERVICE CENTERS & TRACKING',
        title: 'Find trusted workshops and track every repair step',
        desc: 'Browse certified service centers in List or Map view, then book an appointment with your report attached automatically.',
        bullets: [
          'List & Map views with filters (Nearest, Open Now, Highest Rated)',
          'Calendar & time-slot booking with automatic report attachment',
          '5-stage live repair tracker (Received → Ready for Pickup)'
        ],
        img: './media/phones/workshops_en.webp',
        alt: 'Service centers screen in OBD Vision'
      },
      history: {
        eyebrow: 'MY CARS & SCAN HISTORY',
        title: 'All your vehicles and scan logs in one place',
        desc: 'Add multiple cars, keep every past check neatly organized, and share a summary with your mechanic anytime.',
        bullets: [
          'Manage multiple cars with fuel type and mileage tracking',
          'Organized filters: All, Faults, Routine & Trips',
          'Secure cloud backup with one-tap report sharing'
        ],
        img: './media/phones/history_en.webp',
        alt: 'Scan history screen in OBD Vision'
      },
      device: {
        eyebrow: 'EASY CONNECT & DEMO MODE',
        title: 'Connect your car or try 16 ready scenarios in one tap',
        desc: 'Quickly pair your Bluetooth car scanner or scan its code — or switch straight into demo mode without a car.',
        bullets: [
          'Fast Bluetooth pairing or quick QR code setup',
          'One-tap switch between your real car and 16 ready scenarios',
          'Quick connection check before starting any scan'
        ],
        img: './media/phones/device_en.webp',
        alt: 'My Device and demo mode screen in OBD Vision'
      },
      account: {
        eyebrow: 'ACCOUNT, LANGUAGE & PRIVACY',
        title: 'Tailored to you with complete control over your data',
        desc: 'Sign in easily with email or Google, adjust language, units, and notifications, and manage your privacy anytime.',
        bullets: [
          'Instant Arabic / English switching plus km/mi & °C/°F units',
          'Custom alerts with critical safety warnings always protected',
          'Full privacy with options to download your data or delete your account'
        ],
        img: './media/phones/profile_en.webp',
        alt: 'Account and privacy screen in OBD Vision'
      }
    }
  };

  // All 12 real Pixel 9 Pro framed mockups (auto-swaps AR <-> EN)
  var galleryItems = [
    { key: 'home', ar: 'الرئيسية ولوحة الصحة', en: 'Home Dashboard' },
    { key: 'precheck', ar: 'فحص ما قبل المسح', en: 'Pre-Scan Safety Check' },
    { key: 'report', ar: 'ملخص التقرير الذكي', en: 'Smart Report Summary' },
    { key: 'causes', ar: 'أسباب العطل بالاحتمالية', en: 'Ranked Root Causes' },
    { key: 'live', ar: 'القراءات الحية للسيارة', en: 'Live Vehicle Gauges' },
    { key: 'workshops', ar: 'مراكز الصيانة المعتمدة', en: 'Service Centers' },
    { key: 'booking', ar: 'حجز موعد الصيانة', en: 'Appointment Booking' },
    { key: 'history', ar: 'سجل الفحوصات والرحلات', en: 'Scan & Trip History' },
    { key: 'vehicles', ar: 'مركباتي وإدارة السيارات', en: 'My Vehicles Garage' },
    { key: 'device', ar: 'جهازي والمحاكي الذكي', en: 'My Device & Simulator' },
    { key: 'profile', ar: 'حسابي والإعدادات', en: 'Profile & Settings' },
    { key: 'lang_units', ar: 'اللغة ووحدات القياس', en: 'Language & Units' }
  ];

  // All 16 real presets from the app, rewritten in plain everyday driver language
  var scenarios = [
    { key: 'normal', code: 'OK', sev: 'healthy', ar: 'سيارة سليمة', en: 'Healthy vehicle', metricsAr: '90°C • كل الأنظمة سليمة', metricsEn: '90°C • All systems healthy' },
    { key: 'overheating', code: 'P0217', sev: 'critical', ar: 'ارتفاع حرارة المحرك', en: 'Engine overheating', metricsAr: 'حرارة 116°C • تحذير فوري', metricsEn: '116°C • Immediate stop alert' },
    { key: 'misfire', code: 'P0303', sev: 'warning', ar: 'تقطيع في السلندر 3', en: 'Cylinder 3 misfire', metricsAr: 'اهتزاز المحرك • فحص البوجيهات', metricsEn: 'Engine shake • Check spark plug' },
    { key: 'charging', code: 'P0562', sev: 'warning', ar: 'ضعف الشحن (الدينامو)', en: 'Charging system fault', metricsAr: 'البطارية 11.4V • شحن ضعيف', metricsEn: '11.4V battery • Weak charging' },
    { key: 'vacuum_leak', code: 'P0171', sev: 'warning', ar: 'تسريب هواء (فاكيوم)', en: 'Vacuum leak', metricsAr: 'خلط وقود فقير • فحص الهواء', metricsEn: 'Lean fuel mix • Check air hoses' },
    { key: 'catalyst', code: 'P0420', sev: 'warning', ar: 'كفاءة الشكمان (الكتلايزر)', en: 'Catalyst efficiency low', metricsAr: 'نظام العادم • فحص الكتلايزر', metricsEn: 'Exhaust system • Check catalyst' },
    { key: 'maf_dirty', code: 'P0101', sev: 'warning', ar: 'حساس الهواء متسخ', en: 'Dirty airflow sensor', metricsAr: 'سحب أضعف • تنظيف حساس الهواء', metricsEn: 'Lower pull • Clean airflow sensor' },
    { key: 'fuel_delivery', code: 'P0171', sev: 'warning', ar: 'ضعف طلمبة البنزين / الفلتر', en: 'Weak fuel delivery', metricsAr: 'ضغط وقود أقل • فحص الطلمبة', metricsEn: 'Low fuel supply • Check pump' },
    { key: 'catalyst_lean', code: 'P0420 + P0171', sev: 'warning', ar: 'كتلايزر مع تسريب عادم/هواء', en: 'Catalyst with lean mix', metricsAr: 'عطل مزدوج • فحص الهواء والعادم', metricsEn: 'Dual alert • Check air & exhaust' },
    { key: 'egr_fault', code: 'P0401', sev: 'warning', ar: 'عطل صمام العادم EGR', en: 'EGR flow issue', metricsAr: 'حرارة 96°C • فحص الصمام', metricsEn: '96°C • Inspect exhaust valve' },
    { key: 'idle_fault', code: 'P0505', sev: 'warning', ar: 'عدم استقرار المحرك أثناء الوقوف', en: 'Unsteady idle speed', metricsAr: 'تذبذب واضح أثناء الثبات', metricsEn: 'Rough RPM when stopped' },
    { key: 'speed_sensor', code: 'P0500', sev: 'warning', ar: 'عطل حساس السرعة', en: 'Speed sensor fault', metricsAr: 'قراءة السرعة متوقفة على 0', metricsEn: 'Speed reading stuck at 0' },
    { key: 'o2_slow', code: 'P0133', sev: 'info', ar: 'حساس الأكسجين بطيء', en: 'Slow oxygen sensor', metricsAr: 'استجابة أبطأ • يؤثر على الاستهلاك', metricsEn: 'Slower response • Affects mileage' },
    { key: 'thermostat', code: 'P0128', sev: 'info', ar: 'الثرموستات مفتوح باستمرار', en: 'Thermostat stuck open', metricsAr: '68°C • المحرك أبطأ في التسخين', metricsEn: '68°C • Engine warms slowly' },
    { key: 'evap_leak', code: 'P0442', sev: 'info', ar: 'تسريب بخار الوقود', en: 'Fuel vapor small leak', metricsAr: 'افحص غطاء التانك أولاً', metricsEn: 'Check fuel cap first' },
    { key: 'sensor_iat', code: 'P0113', sev: 'info', ar: 'حساس حرارة الهواء', en: 'Air temperature sensor', metricsAr: 'تنبيه بسيط • فحص الفيشة والحساس', metricsEn: 'Minor alert • Check connector' }
  ];

  function checkIconSvg() {
    return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>';
  }

  function renderTab() {
    var d = tabData[currentLang][currentTab];
    if (!d) return;
    document.getElementById('tabEyebrow').textContent = d.eyebrow;
    document.getElementById('tabTitle').textContent = d.title;
    document.getElementById('tabDesc').textContent = d.desc;
    var bulletsEl = document.getElementById('tabBullets');
    bulletsEl.innerHTML = d.bullets.map(function (b) {
      return '<li>' + checkIconSvg() + '<span>' + b + '</span></li>';
    }).join('');
    var imgEl = document.getElementById('tabPhoneImg');
    imgEl.src = d.img;
    imgEl.alt = d.alt;
    imgEl.dataset.zoomSrc = d.img;
    imgEl.dataset.zoomCaption = d.title;

    document.querySelectorAll('.tab-pill').forEach(function (btn) {
      var active = btn.dataset.tab === currentTab;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function renderGallery() {
    var track = document.getElementById('galleryTrack');
    if (!track) return;
    track.innerHTML = galleryItems.map(function (item) {
      var label = currentLang === 'ar' ? item.ar : item.en;
      var src = './media/phones/' + item.key + '_' + currentLang + '.webp';
      return (
        '<button type="button" class="gallery-card" data-gallery-src="' + src + '" data-gallery-caption="' + label + '" aria-label="' + label + '">' +
          '<img src="' + src + '" alt="' + label + '" width="520" height="1098" loading="lazy" decoding="async" class="phone-shadow">' +
          '<span class="gallery-caption">' + label + '</span>' +
        '</button>'
      );
    }).join('');
  }

  function renderScenarios() {
    var grid = document.getElementById('scenariosGrid');
    var sevLabels = copy[currentLang].sevLabels;
    var filtered = scenarios.filter(function (s) {
      return currentScenarioFilter === 'all' || s.sev === currentScenarioFilter;
    });
    grid.innerHTML = filtered.map(function (s) {
      var title = currentLang === 'ar' ? s.ar : s.en;
      var metrics = currentLang === 'ar' ? s.metricsAr : s.metricsEn;
      var dirStyle = currentLang === 'ar' ? 'direction:rtl;text-align:right;' : 'direction:ltr;text-align:left;';
      return (
        '<article class="scenario-card">' +
          '<div class="scenario-top">' +
            '<span class="scenario-code">' + s.code + '</span>' +
            '<span class="sev-badge sev-' + s.sev + '">' + sevLabels[s.sev] + '</span>' +
          '</div>' +
          '<div class="scenario-title">' + title + '</div>' +
          '<div class="scenario-metrics" style="' + dirStyle + '">' + metrics + '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderCockpit() {
    var card = document.getElementById('cockpitCard');
    var img = document.getElementById('cockpitSkinImg');
    var isLight = currentCockpit === 'light';
    card.classList.toggle('is-light', isLight);
    if (isLight) {
      img.src = './media/cockpit_light.webp';
      img.alt = currentLang === 'ar' ? 'قمرة القيادة النهارية لتطبيق OBD Vision' : 'OBD Vision Daylight cockpit cluster';
    } else {
      img.src = currentLang === 'en' ? './media/cockpit_hud_live_en.webp' : './media/cockpit_hud_live.webp';
      img.alt = currentLang === 'ar' ? 'قمرة القيادة الليلية الحقيقية من تطبيق OBD Vision' : 'Live Night HUD cockpit screenshot from OBD Vision';
    }
    document.querySelectorAll('.skin-btn').forEach(function (btn) {
      var active = btn.dataset.skin === currentCockpit;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });
  }

  function applyLanguage() {
    var langObj = copy[currentLang];
    document.documentElement.lang = currentLang;
    document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
    document.getElementById('langLabel').textContent = currentLang === 'ar' ? 'EN' : 'عربي';

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.dataset.i18n;
      if (langObj[key]) el.textContent = langObj[key];
    });

    var heroImg = document.getElementById('heroPhoneImg');
    heroImg.src = './media/phones/home_' + currentLang + '.webp';
    heroImg.alt = currentLang === 'ar' ? 'الشاشة الرئيسية لتطبيق OBD Vision' : 'OBD Vision Home Dashboard';
    heroImg.dataset.zoomSrc = heroImg.src;
    heroImg.dataset.zoomCaption = heroImg.alt;

    var reportImg = document.getElementById('reportPhoneImg');
    reportImg.src = './media/phones/report_' + currentLang + '.webp';
    reportImg.alt = currentLang === 'ar' ? 'شاشة تقرير التشخيص والأسباب في OBD Vision' : 'OBD Vision Smart Diagnostic Report';
    reportImg.dataset.zoomSrc = reportImg.src;
    reportImg.dataset.zoomCaption = reportImg.alt;

    var liveImg = document.getElementById('livePhoneImg');
    liveImg.src = './media/phones/live_' + currentLang + '.webp';
    liveImg.alt = currentLang === 'ar' ? 'شاشة القراءات الحية في تطبيق OBD Vision' : 'OBD Vision Live Telemetry Gauges';
    liveImg.dataset.zoomSrc = liveImg.src;
    liveImg.dataset.zoomCaption = liveImg.alt;

    renderCockpit();
    renderTab();
    renderGallery();
    renderScenarios();
  }

  function openLightbox(src, caption) {
    var box = document.getElementById('lightbox');
    var img = document.getElementById('lightboxImg');
    var cap = document.getElementById('lightboxCaption');
    img.src = src;
    cap.textContent = caption || '';
    box.hidden = false;
  }

  function closeLightbox() {
    document.getElementById('lightbox').hidden = true;
  }

  document.addEventListener('DOMContentLoaded', function () {
    document.querySelectorAll('[data-apk-link]').forEach(function (a) {
      a.href = APK_URL;
    });

    document.getElementById('langToggleBtn').addEventListener('click', function () {
      currentLang = currentLang === 'ar' ? 'en' : 'ar';
      applyLanguage();
    });

    document.querySelectorAll('.tab-pill').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentTab = btn.dataset.tab;
        renderTab();
      });
    });

    document.querySelectorAll('.skin-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentCockpit = btn.dataset.skin;
        renderCockpit();
      });
    });

    document.querySelectorAll('.filter-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        currentScenarioFilter = btn.dataset.filter;
        document.querySelectorAll('.filter-btn').forEach(function (b) {
          b.classList.toggle('active', b === btn);
        });
        renderScenarios();
      });
    });

    document.querySelectorAll('[data-zoom]').forEach(function (trigger) {
      trigger.addEventListener('click', function () {
        var img = trigger.querySelector('img');
        if (!img) return;
        openLightbox(img.dataset.zoomSrc || img.src, img.dataset.zoomCaption || img.alt);
      });
    });

    var track = document.getElementById('galleryTrack');
    if (track) {
      track.addEventListener('click', function (e) {
        var card = e.target.closest('.gallery-card');
        if (!card) return;
        openLightbox(card.dataset.gallerySrc, card.dataset.galleryCaption);
      });
      var prevBtn = document.getElementById('galleryPrevBtn');
      var nextBtn = document.getElementById('galleryNextBtn');
      if (prevBtn) {
        prevBtn.addEventListener('click', function () {
          var dir = document.documentElement.dir === 'rtl' ? 1 : -1;
          track.scrollBy({ left: dir * 280, behavior: 'smooth' });
        });
      }
      if (nextBtn) {
        nextBtn.addEventListener('click', function () {
          var dir = document.documentElement.dir === 'rtl' ? -1 : 1;
          track.scrollBy({ left: dir * 280, behavior: 'smooth' });
        });
      }
    }

    document.getElementById('lightboxClose').addEventListener('click', closeLightbox);
    document.getElementById('lightbox').addEventListener('click', function (e) {
      if (e.target.id === 'lightbox') closeLightbox();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeLightbox();
    });

    renderCockpit();
    applyLanguage();
  });
})();
