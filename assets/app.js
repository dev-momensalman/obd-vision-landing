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
      navScenarios: 'السيناريوهات',
      navFaq: 'الأسئلة',
      navDownload: 'تحميل APK',

      heroPill: 'بروتوتايب عامل • Android APK v1.0.0',
      heroLine1: 'تشخيص سيارتك بذكاء.',
      heroLine2: 'بالملي، وحتى بدون نت.',
      heroDesc: 'اقرأ أعطال كمبيوتر السيارة (OBD-II) والحساسات الحية عبر ESP32 BLE أو المحاكي الداخلي، مع محرك قواعد فوري بدون إنترنت وذكاء اصطناعي هجين يرتّب الأسباب الجذرية — بواجهة عربية وإنجليزية كاملة.',
      btnDownloadSub: 'تحميل مباشر • 61.1 MB',
      btnDownloadMain: 'تحميل APK للأندرويد',
      heroSecondaryBtn: 'استكشف قمرة القيادة',
      metaAndroid: 'Android 8.0+ (API 26)',
      metaLang: 'عربي RTL / English LTR',
      metaSim: '16 سيناريو محاكاة مدمج',

      toast1Sub: 'ESP32 BLE + محاكي',
      toast1Title: '16 سيناريو جاهز بدون سيارة',
      toast2Sub: 'ذكاء اصطناعي آمن',
      toast2Title: 'RuleEngine فوري بدون نت',

      f1Line1: 'أكواد الأعطال واضحة.',
      f1Line2: 'بلا تخمين وبلا هلوسة.',
      f1Desc: 'فحص إرشادي من 3 خطوات يفصل تماماً بين القراءات الفعلية من الحساسات واستنتاجات الذكاء الاصطناعي، ويعرض درجة الخطورة والخطوة القادمة المقترحة بلغة بسيطة.',
      f1Item1T: 'فحص إرشادي من 3 خطوات + 27 حساساً',
      f1Item1D: 'قائمة أمان قبل المسح، قراءة أكواد SAE القياسية (P / C / B / U)، ومتابعة مباشرة لتقدم الفحص حتى إصدار التقرير الكامل.',
      f1Item2T: 'تحليل هجين + ترتيب الأسباب الجذرية',
      f1Item2D: 'يجمع بين RuleEngine الحتمي على الهاتف ومحرك Vercel Hybrid AI لترتيب الأسباب المحتملة بنسبة الثقة وخطوات الفحص مع تنبيه سلامة واضح.',
      f1Item3T: 'فصل القياس عن الاستنتاج + تصدير التقرير',
      f1Item3D: 'شارات واضحة تميّز «قياس مباشر من الحساسات» عن «استنتاج احتمالي بالذكاء الاصطناعي»، مع مشاركة التقرير ونسخه للفني.',

      f2Line1: 'قمرة قيادة تفاعلية.',
      f2Line2: 'كل حساس أمام عينيك.',
      f2Desc: 'شاشة عدادات رياضية بمظهرين (نهاري وليلي HUD) وتصفح أفقي ملء الشاشة، مع مراقبة لحظية لأهم مؤشرات المحرك والكهرباء والوقود وتنبيهات مبكرة قبل تفاقم العطل.',
      f2B1: 'أكثر من 11 مؤشر OBD-II حي (PIDs): RPM، السرعة، حرارة المبرد، البطارية والدينامو، حمل المحرك، STFT/LTFT، TPS، MAP، MAF، IAT، وTiming Advance.',
      f2B2: 'قمرة قيادة بمظهرين (Daylight / Night HUD) مع وضع أفقي كامل، عداد أقصى سرعة، مدة الرحلة، وزر إيقاف مؤقت واستئناف.',
      f2B3: 'نظام الإنذار المبكر (Early Warning): يلتقط انحراف خلط الوقود أو ارتفاع الحرارة أو هبوط الجهد مبكراً قبل إضاءة لمبة Check Engine.',

      cockpitHeading: 'جرّب مظهر قمرة القيادة المزدوج',
      cockpitSub: 'بدّل بين الوضع الليلي (Night HUD) للقيادة المسائية والوضع النهاري الواضح.',
      skinDarkBtn: 'الوضع الليلي HUD',
      skinLightBtn: 'الوضع النهاري',

      zoomHint: 'اضغط على الصورة للتكبير',

      bandLine1: 'يعمل أوفلاين بثبات.',
      bandLine2: 'ويحمي قرارك الميكانيكي.',
      bandDesc: 'عند انقطاع الإنترنت لا يقوم التطبيق بأي تخمين أو تلفيق — يعرض أكواد الأعطال المقروءة وقواعد RuleEngine الحقيقية فقط مع زر إعادة المحاولة. كما يبدّل بسلاسة عبر IObdRepository بين جهاز ESP32 BLE الحقيقي والمحاكي الداخلي.',
      pb1: 'Zero-Hallucination AI',
      pb2: 'ESP32 BLE (0000FFE0)',
      pb3: '20-byte MTU Reassembly',
      pb4: 'Offline RuleEngine',

      tabSectionTitle: 'أكثر من مجرد قارئ أعطال.',
      tabWorkshops: 'مراكز الصيانة',
      tabHistory: 'المرآب والسجل',
      tabDevice: 'جهازي و BLE',
      tabAccount: 'الحساب والخصوصية',

      scenTitle: 'جرّب 16 سيناريو أعطال فوراً.',
      scenLead: 'لا تحتاج سيارة أو وصلة OBD لتجربة التطبيق — اختر أي سيناريو من المحاكي المدمج وشاهد القراءات الحية وتحليل الذكاء الاصطناعي فوراً.',
      sfAll: 'الكل (16)',
      sfCritical: 'حرج',
      sfWarning: 'تحذير',
      sfInfo: 'معلومة',
      sfHealthy: 'سليم',

      gridLine1: 'تفاصيل هندسية ',
      gridLine2: 'تضمن لك الجودة.',
      g1T: 'بروتوكول ESP32 BLE مخصص',
      g1D: 'خدمة GATT 0000FFE0 مع Esp32BleFrameParser لإعادة تجميع حزم JSON المقسّمة على شرائح 20 بايت بدون فقدان أي قراءة.',
      g2T: 'عربي RTL / إنجليزي LTR + وحدات مرنة',
      g2D: 'تبديل فوري للغة ووحدات المسافة (km / mi) والحرارة (°C / °F) تُطبَّق تلقائياً على جميع المركبات المتصلة.',
      g3T: 'خلفية سحابية متكاملة',
      g3D: 'مزامنة عبر Supabase (Auth + PostgREST + Storage) مع محرك ذكاء اصطناعي هجين مستضاف على Vercel.',
      g4T: 'معمارية نظيفة و110 اختبار آلي',
      g4D: 'Feature-First Clean Architecture من 10 وحدات باستخدام Cubit وget_it وResult مع تحليل استاتيكي خالٍ من الأخطاء.',

      faqTitle: 'الأسئلة الشائعة',
      q1: 'هل أحتاج سيارة أو جهاز OBD لتجربة التطبيق؟',
      a1: 'لا! يضم التطبيق محاكياً داخلياً يحتوي على 16 سيناريو أعطال واقعي (بالإضافة إلى سيناريو سيارة سليمة)، ما يتيح لك تجربة الفحص والقراءات الحية والذكاء الاصطناعي فوراً.',
      q2: 'كيف أوصل جهاز الفحص بالسيارة؟',
      a2: 'وصّل محول ESP32 BLE OBD-II بمنفذ الـ 16 طرفاً أسفل عجلة القيادة، وأدر مفتاح التشغيل، ثم افتح صفحة «جهازي» داخل التطبيق للاقتران عبر البلوتوث خلال ثوانٍ.',
      q3: 'ماذا يحدث إذا انقطع الإنترنت أثناء الفحص؟',
      a3: 'يستمر التطبيق في قراءة الأكواد والحساسات الحية وتشغيل قواعد السلامة الحتمية (RuleEngine) 100% أوفلاين بدون أي تخمين، مع تنبيه واضح لوضع عدم الاتصال وزر إعادة المحاولة.',
      q4: 'كيف أثبّت ملف الـ APK على هاتفي الأندرويد؟',
      a4: 'اضغط على زر «تحميل APK للأندرويد» أو امسح رمز الـ QR بكاميرا هاتفك، ثم افتح الملف واسمح بالتثبيت من مصادر غير معروفة عند الطلب، واضغط تثبيت.',
      q5: 'هل هذا هو المنتج النهائي أم نسخة تجريبية؟',
      a5: 'الإصدار الحالي v1.0.0 هو نموذج أولي عامل (Working Prototype / Demo) جاهز للتجربة والتقييم التقني. يرجى دائماً مراجعة فني سيارات معتمد قبل استبدال أي قطعة.',

      ctaLine1: 'جرّب OBD Vision الآن.',
      ctaLine2: 'حمّل نسخة Android APK مجاناً.',
      ctaDesc: 'نسخة v1.0.0 جاهزة للتثبيت الفوري على أجهزة أندرويد — مزودة بـ 16 سيناريو محاكاة لاختبار جميع المميزات بدون سيارة.',
      ctaBtn: 'تحميل OBD-Vision-v1.0.0.apk',
      spec1: 'v1.0.0 (Build 1)',
      spec2: '61.1 MB',
      spec3: 'Android 8.0+',
      spec4: '16 سيناريو جاهز',
      installNote: 'طريقة التثبيت: 1) حمّل ملف الـ APK  •  2) فعّل «التثبيت من مصادر غير معروفة» عند الطلب  •  3) ثبّت وجرّب المحاكي فوراً.',
      qrHint: 'امسح الكود بكاميرا هاتفك لتحميل ملف الـ APK مباشرة',

      footerCopy: '© 2026 OBD Vision — تطوير المهندس مؤمن سالمان. نسخة بروتوتايب تجريبية.',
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
      navDiagnosis: 'AI Diagnosis',
      navCockpit: 'Cockpit HUD',
      navExplore: 'Features',
      navScenarios: 'Scenarios',
      navFaq: 'FAQ',
      navDownload: 'Download APK',

      heroPill: 'Working Prototype • Android APK v1.0.0',
      heroLine1: 'Diagnose your car.',
      heroLine2: 'Clearly, even offline.',
      heroDesc: 'Read live OBD-II trouble codes and ECU telemetry over ESP32 BLE or the built-in simulator, backed by an offline deterministic RuleEngine and safety-bounded Hybrid AI — fully bilingual in Arabic and English.',
      btnDownloadSub: 'Direct Download • 61.1 MB',
      btnDownloadMain: 'Download Android APK',
      heroSecondaryBtn: 'Explore Cockpit HUD',
      metaAndroid: 'Android 8.0+ (API 26)',
      metaLang: 'Arabic RTL / English LTR',
      metaSim: '16 Built-in Simulator Scenarios',

      toast1Sub: 'ESP32 BLE + Simulator',
      toast1Title: '16 Scenarios — No Car Needed',
      toast2Sub: 'Safety-First AI',
      toast2Title: 'Instant Offline RuleEngine',

      f1Line1: 'Clear fault codes.',
      f1Line2: 'Zero guessing or hallucination.',
      f1Desc: 'A guided 3-step scan that strictly separates measured sensor facts from AI hypotheses, displaying severity, confidence ranking, and the recommended next inspection step.',
      f1Item1T: '3-Step Guided Scan + 27 Sensors',
      f1Item1D: 'Pre-scan safety checklist, standard SAE trouble codes (P / C / B / U), and live scan progress up to the complete report.',
      f1Item2T: 'Hybrid Analysis + Root-Cause Ranking',
      f1Item2D: 'Combines an on-device RuleEngine with Vercel Hybrid AI to rank likely causes, confidence scores, and next checks with a clear safety disclaimer.',
      f1Item3T: 'Facts vs. Inference + Report Export',
      f1Item3D: 'Explicit badges separate Measured Sensor data from AI Inference, with one-tap report copying and sharing for mechanics.',

      f2Line1: 'Interactive cockpit.',
      f2Line2: 'Every sensor at a glance.',
      f2Desc: 'A dual-skin instrument cluster (Daylight & Night HUD) with fullscreen landscape mode, real-time engine/electrical/fuel monitoring, and early-warning drift detection.',
      f2B1: '11+ live OBD-II PIDs: RPM, Speed, Coolant Temp, Battery/Alternator Voltage, Engine Load, STFT/LTFT, TPS, MAP, MAF, IAT, and Timing Advance.',
      f2B2: 'Dual-Skin Cockpit (Daylight & Night HUD) with fullscreen landscape view, max speed, trip duration, and pause/resume controls.',
      f2B3: 'Early Warning alerts spot abnormal coolant rise, voltage drops, or fuel-trim drifts before a formal Check Engine light triggers.',

      cockpitHeading: 'Try the Dual-Skin Cockpit HUD',
      cockpitSub: 'Switch between Night HUD for evening drives and the crisp Daylight cluster.',
      skinDarkBtn: 'Night HUD',
      skinLightBtn: 'Daylight',

      zoomHint: 'Click screenshot to zoom',

      bandLine1: 'Rock-solid offline.',
      bandLine2: 'Built to protect real decisions.',
      bandDesc: 'When internet drops, OBD Vision never fabricates causes — it displays only verified DTCs and deterministic RuleEngine alerts with a retry control. Dual-mode IObdRepository seamlessly switches between live ESP32 BLE hardware and the 16-scenario simulator.',
      pb1: 'Zero-Hallucination AI',
      pb2: 'ESP32 BLE (0000FFE0)',
      pb3: '20-byte MTU Reassembly',
      pb4: 'Offline RuleEngine',

      tabSectionTitle: 'More than a code reader.',
      tabWorkshops: 'Service Centers',
      tabHistory: 'Garage & History',
      tabDevice: 'My Device & BLE',
      tabAccount: 'Account & Privacy',

      scenTitle: 'Test 16 fault scenarios right now.',
      scenLead: 'No car or OBD dongle required — pick any built-in simulator scenario to see live telemetry, RuleEngine checks, and AI diagnosis immediately.',
      sfAll: 'All (16)',
      sfCritical: 'Critical',
      sfWarning: 'Warning',
      sfInfo: 'Info',
      sfHealthy: 'Healthy',

      gridLine1: 'Engineering details ',
      gridLine2: 'that earn trust.',
      g1T: 'Custom ESP32 BLE Protocol',
      g1D: 'GATT 0000FFE0 with Esp32BleFrameParser reassembling fragmented 20-byte MTU JSON packets without dropping readings.',
      g2T: 'AR RTL / EN LTR + Smart Units',
      g2D: 'Instant language switching and km/mi, °C/°F unit preferences synced automatically across every connected vehicle.',
      g3T: 'Supabase + Vercel AI Cloud',
      g3D: 'Cloud sync via Supabase (Auth + PostgREST + Storage) paired with a dedicated Hybrid AI microservice on Vercel.',
      g4T: 'Clean Architecture & 110 Tests',
      g4D: '10-module Feature-First Clean Architecture using Cubit, get_it, and Result with zero static analysis issues.',

      faqTitle: 'Frequently Asked Questions',
      q1: 'Do I need a car or OBD adapter to test the app?',
      a1: 'No! The built-in simulator ships with 16 realistic fault scenarios (plus a healthy baseline), letting you test every scan, HUD view, and AI report right away.',
      q2: 'How do I connect the scanner to a real car?',
      a2: 'Plug an ESP32 BLE OBD-II adapter into the 16-pin port under the steering wheel, turn on ignition, and pair directly from the My Device tab inside the app.',
      q3: 'What happens if I lose internet during a scan?',
      a3: 'OBD Vision keeps reading live sensors and running deterministic RuleEngine safety rules 100% offline with zero hallucinated guesses, plus a clear offline notice and retry button.',
      q4: 'How do I install the APK on Android?',
      a4: 'Tap Download Android APK or scan the QR code on your phone, allow installing from unknown sources if prompted, and tap Install.',
      q5: 'Is this the final production app or a demo prototype?',
      a5: 'v1.0.0 is a working prototype/demo built for evaluation and demonstration. Always verify repairs with a certified mechanic before replacing parts.',

      ctaLine1: 'Try OBD Vision today.',
      ctaLine2: 'Download the Android APK free.',
      ctaDesc: 'v1.0.0 is ready to install on Android — includes 16 built-in simulator scenarios to explore every feature without a car.',
      ctaBtn: 'Download OBD-Vision-v1.0.0.apk',
      spec1: 'v1.0.0 (Build 1)',
      spec2: '61.1 MB',
      spec3: 'Android 8.0+',
      spec4: '16 Ready Scenarios',
      installNote: 'How to install: 1) Download the APK  •  2) Allow "Install from unknown sources" if asked  •  3) Open and try the simulator immediately.',
      qrHint: 'Scan with your phone camera to download the APK directly',

      footerCopy: '© 2026 OBD Vision — Built by Eng. Momen Salman. Working prototype release.',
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
        desc: 'تصفّح مراكز الصيانة المعتمدة بالقائمة أو الخريطة مع فلترة ذكية، واحجز موعدك مع إرفاق تقرير التشخيص تلقائياً.',
        bullets: [
          'خريطة + قائمة المراكز مع فلترة (الأقرب / المفتوح الآن / الأعلى تقييماً)',
          'حجز موعد بالتقويم والفترات الزمنية مع مشاركة تقرير الأعطال تلقائياً',
          'متتبع مراحل الإصلاح الـ 5 (استلام ← تشخيص ← إصلاح ← فحص ← جاهز)'
        ],
        img: './media/phones/workshops_ar.webp',
        alt: 'شاشة مراكز الصيانة وتتبع الإصلاح في OBD Vision'
      },
      history: {
        eyebrow: 'المرآب السحابي وسجل الفحوصات',
        title: 'سجل تشخيصي كامل لكل مركبة برقم الشاسيه VIN',
        desc: 'أدر عدة مركبات في مرآب واحد مع مزامنة سحابية عبر Supabase وسجل فحوصات مصنّف وقابل للتصدير.',
        bullets: [
          'إدارة عدة مركبات مع رقم الشاسيه VIN (17 خانة)، نوع الوقود، والمسافة',
          'تصنيف تلقائي للفحوصات: الكل / الأعطال / الدورية / الرحلات',
          'تصدير ومشاركة ملخص السجل وتقارير الفحص بنقرة واحدة'
        ],
        img: './media/phones/history_ar.webp',
        alt: 'شاشة سجل الفحوصات في OBD Vision'
      },
      device: {
        eyebrow: 'جهازي وبروتوكول ESP32 BLE',
        title: 'تحكم كامل بين السيارة الحقيقية والمحاكي الداخلي',
        desc: 'بدّل بلمسة واحدة بين محول ESP32 BLE ومحاكي الـ 16 سيناريو، مع فحص حالة محرك الذكاء الاصطناعي والـ Firmware.',
        bullets: [
          'دعم GATT 0000FFE0 مع إعادة تجميع حزم 20 بايت (Esp32BleFrameParser)',
          'تفعيل الجهاز عبر مسح QR أو الرقم التسلسلي (14 خانة)',
          'اختبار فوري لجاهزية محرك الذكاء الاصطناعي وتبديل السيناريو النشط'
        ],
        img: './media/phones/device_ar.webp',
        alt: 'شاشة جهازي وإعدادات ESP32 BLE في OBD Vision'
      },
      account: {
        eyebrow: 'الحساب، اللغات، والخصوصية',
        title: 'واجهة ثنائية اللغة مع تشفير كامل وامتثال GDPR',
        desc: 'تسجيل دخول آمن بالبريد أو OTP أو Google، مع تحكم كامل بالإشعارات والوحدات وتنزيل البيانات أو حذف الحساب.',
        bullets: [
          'تبديل فوري بين العربية RTL والإنجليزية LTR ووحدات (km/mi ، °C/°F)',
          'تنبيهات منفصلة للإنذار المبكر، التقارير، الحجوزات، وحماية التنبيهات الحرجة',
          'تشفير كامل، دعم فني مدمج، تنزيل نسخة بياناتك، وحذف نهائي للحساب'
        ],
        img: './media/phones/profile_ar.webp',
        alt: 'شاشة الحساب والإعدادات والخصوصية في OBD Vision'
      }
    },
    en: {
      workshops: {
        eyebrow: 'SERVICE CENTERS & TRACKING',
        title: 'Find certified workshops and track every repair stage',
        desc: 'Browse verified service centers in List or Map view with smart filters, then book with your diagnostic report attached automatically.',
        bullets: [
          'List & Map views with filters (Nearest, Open Now, Highest Rated)',
          'Calendar & time-slot booking with automatic pre-scan report attachment',
          '5-stage live repair tracker (Received → Ready for Pickup)'
        ],
        img: './media/phones/workshops_ar.webp',
        alt: 'Service centers screen in OBD Vision'
      },
      history: {
        eyebrow: 'CLOUD GARAGE & HISTORY',
        title: 'Full diagnostic history per vehicle linked by VIN',
        desc: 'Manage multiple cars in one Supabase-synced garage with filterable scan logs and one-tap summary export.',
        bullets: [
          'Multi-vehicle garage with 17-char VIN, fuel type & mileage tracking',
          'Filterable history tabs: All, Faults, Routine & Trips',
          'One-tap copy and export of scan reports for technicians'
        ],
        img: './media/phones/history_ar.webp',
        alt: 'Diagnostic history screen in OBD Vision'
      },
      device: {
        eyebrow: 'MY DEVICE & ESP32 BLE',
        title: 'Switch seamlessly between live BLE hardware and simulator',
        desc: 'Pair an ESP32 BLE OBD-II dongle or run any of 16 deterministic scenarios while monitoring AI engine health and firmware.',
        bullets: [
          'Custom GATT 0000FFE0 with 20-byte MTU JSON frame reassembly',
          'QR or 14-digit serial number activation & firmware check',
          'Live AI engine health test and instant scenario switching'
        ],
        img: './media/phones/device_ar.webp',
        alt: 'My Device and ESP32 BLE screen in OBD Vision'
      },
      account: {
        eyebrow: 'ACCOUNT, UNITS & PRIVACY',
        title: 'Bilingual controls with encryption and GDPR tools',
        desc: 'Sign in with email, 6-digit OTP, or Google, manage notification channels, export your data, or delete your account anytime.',
        bullets: [
          'Instant Arabic RTL / English LTR switching + km/mi & °C/°F units',
          'Granular alert toggles with locked critical safety warnings',
          'End-to-end encryption, built-in support, GDPR export & deletion'
        ],
        img: './media/phones/profile_ar.webp',
        alt: 'Profile and privacy settings screen in OBD Vision'
      }
    }
  };

  // All 16 real presets from simulation_scenario_catalog.dart
  var scenarios = [
    { key: 'normal', code: 'OK', sev: 'healthy', ar: 'سيارة سليمة', en: 'Healthy vehicle', metrics: '90°C · 14.1V · 780 RPM' },
    { key: 'overheating', code: 'P0217', sev: 'critical', ar: 'ارتفاع حرارة المحرك', en: 'Engine overheating', metrics: '116°C · 13.6V · Load 48%' },
    { key: 'misfire', code: 'P0303', sev: 'warning', ar: 'تقطيع في السلندر 3', en: 'Cylinder 3 misfire', metrics: '95°C · LTFT +11.4%' },
    { key: 'charging', code: 'P0562', sev: 'warning', ar: 'ضعف الشحن (الدينامو)', en: 'Charging system fault', metrics: '11.4V · 800 RPM' },
    { key: 'vacuum_leak', code: 'P0171', sev: 'warning', ar: 'تسريب هواء (فاكيوم)', en: 'Vacuum leak (Lean)', metrics: 'STFT +12.6% · LTFT +22.4%' },
    { key: 'catalyst', code: 'P0420', sev: 'warning', ar: 'كفاءة الشكمان (الكتلايزر)', en: 'Catalyst below threshold', metrics: '92°C · LTFT +4.1%' },
    { key: 'maf_dirty', code: 'P0101', sev: 'warning', ar: 'حساس MAF متسخ', en: 'Dirty MAF sensor', metrics: 'STFT +9.8% · LTFT +16.5%' },
    { key: 'fuel_delivery', code: 'P0171', sev: 'warning', ar: 'ضعف طلمبة البنزين / الفلتر', en: 'Weak fuel delivery', metrics: 'STFT +14.5% · LTFT +23.8%' },
    { key: 'catalyst_lean', code: 'P0420 + P0171', sev: 'warning', ar: 'كتلايزر مع خلط فقير', en: 'P0420 with lean condition', metrics: 'STFT +10.2% · LTFT +19.4%' },
    { key: 'egr_fault', code: 'P0401', sev: 'warning', ar: 'عطل صمام EGR', en: 'EGR insufficient flow', metrics: '96°C · LTFT -6.8%' },
    { key: 'idle_fault', code: 'P0505', sev: 'warning', ar: 'عدم استقرار لفات الثبات', en: 'Idle control malfunction', metrics: '1120 RPM · Load 31%' },
    { key: 'speed_sensor', code: 'P0500', sev: 'warning', ar: 'عطل حساس السرعة', en: 'Vehicle speed sensor fault', metrics: '1650 RPM · 0 km/h' },
    { key: 'o2_slow', code: 'P0133', sev: 'info', ar: 'حساس الأكسجين بطيء', en: 'Slow upstream O2 sensor', metrics: 'STFT +6.4% · LTFT +8.2%' },
    { key: 'thermostat', code: 'P0128', sev: 'info', ar: 'الثرموستات مفتوح باستمرار', en: 'Thermostat stuck open', metrics: '68°C · LTFT +6.0%' },
    { key: 'evap_leak', code: 'P0442', sev: 'info', ar: 'تسريب نظام EVAP', en: 'EVAP small leak', metrics: '90°C · LTFT +3.4%' },
    { key: 'sensor_iat', code: 'P0113', sev: 'info', ar: 'دائرة حساس حرارة الهواء', en: 'IAT sensor circuit high', metrics: '91°C · LTFT -5.1%' }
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

  function renderScenarios() {
    var grid = document.getElementById('scenariosGrid');
    var sevLabels = copy[currentLang].sevLabels;
    var filtered = scenarios.filter(function (s) {
      return currentScenarioFilter === 'all' || s.sev === currentScenarioFilter;
    });
    grid.innerHTML = filtered.map(function (s) {
      var title = currentLang === 'ar' ? s.ar : s.en;
      return (
        '<article class="scenario-card">' +
          '<div class="scenario-top">' +
            '<span class="scenario-code">' + s.code + '</span>' +
            '<span class="sev-badge sev-' + s.sev + '">' + sevLabels[s.sev] + '</span>' +
          '</div>' +
          '<div class="scenario-title">' + title + '</div>' +
          '<div class="scenario-metrics">' + s.metrics + '</div>' +
        '</article>'
      );
    }).join('');
  }

  function renderCockpit() {
    var card = document.getElementById('cockpitCard');
    var img = document.getElementById('cockpitSkinImg');
    var isLight = currentCockpit === 'light';
    card.classList.toggle('is-light', isLight);
    img.src = isLight ? './media/cockpit_light.webp' : './media/cockpit_dark.webp';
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

    // Update hero/feature images gracefully (use _en if present, fallback to _ar)
    var heroImg = document.getElementById('heroPhoneImg');
    var reportImg = document.getElementById('reportPhoneImg');
    var liveImg = document.getElementById('livePhoneImg');
    if (currentLang === 'en' && window.__OBD_EN_SHOTS__) {
      heroImg.src = './media/phones/home_en.webp';
      reportImg.src = './media/phones/report_en.webp';
      liveImg.src = './media/phones/cockpit_hud_ar.webp';
    } else {
      heroImg.src = './media/phones/home_ar.webp';
      reportImg.src = './media/phones/report_ar.webp';
      liveImg.src = './media/phones/cockpit_hud_ar.webp';
    }

    renderTab();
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
    var box = document.getElementById('lightbox');
    box.hidden = true;
  }

  document.addEventListener('DOMContentLoaded', function () {
    // Ensure download links always point to APK_URL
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
