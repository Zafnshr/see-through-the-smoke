import type { XRayScene } from './types';

export const XRAY_SCENES: XRayScene[] = [
  {
    id: 'vape',
    sceneTitle: {
      en: 'Scene 01 · Mango Pod Vape',
      arPublic: 'مشهد ١ · فيب بنكهة المانجو',
      arMedical: 'مشهد ١ · E-Cigarette Aerosol',
    },
    surfaceCaption: {
      en: 'What you see: Sweet mango mist, zero ash, sleek USB-style pod.',
      arPublic: 'اللي باين بره: سحابة ريحتها مانجو وشكل شيك من غير رماد.',
      arMedical: 'المظهر الخارجي: رذاذ منكّه بلا رماد احتراق تقليدي.',
    },
    xrayLabel: {
      en: 'X-RAY REVEAL: Submicron Aerosol + Nicotine Salt Spike',
      arPublic: 'تحت الأشعة: رذاذ دقيق + قفزة نيكوتين في المخ',
      arMedical: 'الفحص النسيجي: ترسيب بالقصيبات + تحفيز α4β2 nAChR',
    },
    publicMythBuster: {
      en: 'Sweet clouds hide a chemical aerosol of propylene glycol, flavor carbonyls, and fast-absorbing nicotine salts—never "just water vapor."',
      ar: 'السحابة الحلوة بتداري رذاذ كيميائي فيه منكهات متسخنة وأملاح نيكوتين بتوصل للمخ في ثواني—عمرها ما كانت بخار ميّة.',
    },
    clinicalCard: {
      heading: {
        en: 'Distal Bronchiolar & VTA Mechanism',
        ar: 'الآلية التنفسية والعصبية للفيب',
      },
      detail: {
        en: 'Thermal degradation of PG/VG generates reactive aldehydes; pH-buffered nicotine salts bypass throat irritation and accelerate α4β2 nAChR desensitization/upregulation.',
        ar: 'تسخين PG/VG يولّد ألدهيدات مهيجة للقصيبات الطرفية، بينما تخفف أملاح النيكوتين التهيج لتسريع امتصاص النيكوتين وتحفيز مسار الدوبامين.',
      },
      markers: {
        en: ['Submicron droplets (0.1–1 µm)', 'Trace Ni/Cr coil metals', 'Rapid VTA dopamine burst'],
        ar: ['قطرات < ١ ميكرون', 'آثار معادن الكويل', 'تحفيز سريع لمستقبلات الدوبامين'],
      },
    },
  },
  {
    id: 'shisha',
    sceneTitle: {
      en: 'Scene 02 · Café Charcoal Shisha',
      arPublic: 'مشهد ٢ · قعدة شيشة على الكافيه',
      arMedical: 'مشهد ٢ · Waterpipe & Charcoal CO',
    },
    surfaceCaption: {
      en: 'What you see: Cool bubbling water, apple molasses aroma, social chill.',
      arPublic: 'اللي باين بره: ميّة بتبقبق بتبرّد الدخان وريحة تفاح وقعدة صحاب.',
      arMedical: 'المظهر الخارجي: تبريد مائي يوهم بنقاء الدخان المستنشق.',
    },
    xrayLabel: {
      en: 'X-RAY REVEAL: Carboxyhemoglobin (COHb) Blood Saturation',
      arPublic: 'تحت الأشعة: أول أكسيد الكربون بيسرق مكان الأكسجين في الدم',
      arMedical: 'الفحص الدموي: ارتباط CO بالهيموجلوبين (٢٠٠–٢٥٠× ألفة)',
    },
    publicMythBuster: {
      en: 'Water only cools the smoke so you can pull deeper for 45+ minutes; charcoal CO passes straight through the bubbles into your red blood cells.',
      ar: 'الميّة بتبرّد الدخان بس عشان تسحب نفس أعمق لمدة ساعة، لكن أول أكسيد الكربون بتاع الفحم بيعدي من الفقاعات على دمك علطول.',
    },
    clinicalCard: {
      heading: {
        en: 'Charcoal CO–Hb & Volume Load',
        ar: 'تأثير أول أكسيد الكربون وحجم الدخان',
      },
      detail: {
        en: 'CO displaces O2 on hemoglobin (200–250× affinity), shifting the oxyhemoglobin curve left and impairing oxygen unloading to myocardium and skeletal muscle.',
        ar: 'يزاحم CO الأكسجين على جزيء الهيموجلوبين بألفة ٢٥٠ ضعفاً، مما يعيق تحرر الأكسجين للأنسجة ويضاعف العبء التنفسي.',
      },
      markers: {
        en: ['COHb spike post-session', 'Charcoal benzene & PAHs', '45–60 min cumulative tidal volume'],
        ar: ['ارتفاع COHb بالدم', 'بنزين وPAHs من الفحم', 'حجم استنشاق مضاعف'],
      },
    },
  },
  {
    id: 'cigarette',
    sceneTitle: {
      en: 'Scene 03 · Combustible Cigarette',
      arPublic: 'مشهد ٣ · سيجارة مشتعلة',
      arMedical: 'مشهد ٣ · Combustible Tar & Cilia Loss',
    },
    surfaceCaption: {
      en: 'What you see: One slim white stick and a thin ribbon of gray smoke.',
      arPublic: 'اللي باين بره: سيجارة رفيعة شكلها عادي وشوية دخان.',
      arMedical: 'المظهر الخارجي: تبغ محترق عند ~٨٠٠°م عند طرف الاشتعال.',
    },
    xrayLabel: {
      en: 'X-RAY REVEAL: Paralyzed Cilia + Goblet Cell Mucus Plugging',
      arPublic: 'تحت الأشعة: أهداب الرئة المشلولة + تراكم البلغم والقطران',
      arMedical: 'الفحص النسيجي: شلل الأهداب + تضخم الخلايا الكأسية',
    },
    publicMythBuster: {
      en: 'Combustion tar coats the microscopic broom-hairs (cilia) that sweep dust out of your lungs, trapping mucus and triggering morning smoker’s cough.',
      ar: 'قطران الحرق بيشل الشعيرات الصغيرة (الأهداب) اللي بتكنس صدرك، فالمخاط والسموم بتتراكم وتبدأ كحة الصبح.',
    },
    clinicalCard: {
      heading: {
        en: 'Mucociliary Paralysis & Protease Imbalance',
        ar: 'شلل الأهداب واختلال الإيلاستاز',
      },
      detail: {
        en: 'Acrolein & tar halt ciliary beat frequency, promote squamous metaplasia, and tip neutrophil elastase over α1-antitrypsin—driving chronic bronchitis and emphysema.',
        ar: 'توقف السموم حركة الأهداب وتزيد إفراز المخاط مع تنشيط Neutrophil elastase وتثبيط α1-antitrypsin، وهو المسار الكلاسيكي لـ COPD.',
      },
      markers: {
        en: ['Ciliary beat arrest', 'Goblet cell hyperplasia (Reid ↑)', 'α1-antitrypsin inactivation'],
        ar: ['توقف حركة الأهداب', 'تضخم الخلايا الكأسية', 'تلف الحويصلات بالإنزيمات'],
      },
    },
  },
  {
    id: 'passive',
    sceneTitle: {
      en: 'Scene 04 · Living Room · Pregnancy & Child',
      arPublic: 'مشهد ٤ · صالة البيت · أم حامل وطفل',
      arMedical: 'مشهد ٤ · Passive Smoke & Placenta',
    },
    surfaceCaption: {
      en: 'What you see: Smoker standing near the window while family sits inside.',
      arPublic: 'اللي باين بره: شخص بيدخن جنب الشباك والأسرة قاعدة جوه الصالة.',
      arMedical: 'المظهر الخارجي: تدخين منزلي "بجوار النافذة".',
    },
    xrayLabel: {
      en: 'X-RAY REVEAL: Fetal Hypoxia + Pediatric Narrowed Bronchioles',
      arPublic: 'تحت الأشعة: نقص أكسجين الجنين + ضيق شعب الطفل الرضيع',
      arMedical: 'الفحص المشيمي والطفولي: انقباض أوعية المشيمة + التهاب قصيبات',
    },
    publicMythBuster: {
      en: 'Smoke drifts right back inside and clings to sofas and clothes. Unborn babies receive CO through the placenta, and toddlers breathe faster in smaller airways.',
      ar: 'الهوا بيرجّع الدخان جوه، وسمومه بتلزق في الكنب والهدوم. الجنين بيوصله CO عبر المشيمة، والطفل بيتنفس أسرع برئة أصغر.',
    },
    clinicalCard: {
      heading: {
        en: 'Transplacental CO & Pediatric Airway Vulnerability',
        ar: 'عبور السموم للمشيمة ومجاري الطفل',
      },
      detail: {
        en: 'Nicotine constricts uteroplacental vessels while CO binds fetal HbF tightly, raising IUGR risk; infants face higher bronchiolitis, otitis media, asthma, and SIDS risk.',
        ar: 'يضيق النيكوتين الأوعية المشيمية ويرتبط CO بهيموجلوبين الجنين (HbF)، مما يرفع خطر نقص وزن الوليد وأزمات الربو والتهابات الأذن الوسطى لدى الأطفال.',
      },
      markers: {
        en: ['Uteroplacental vasoconstriction', 'Fetal HbF–CO binding', 'Pediatric wheeze & thirdhand residue'],
        ar: ['انقباض أوعية المشيمة', 'ارتباط CO بهيموجلوبين الجنين', 'التهاب القصيبات لدى الأطفال'],
      },
    },
  },
];
