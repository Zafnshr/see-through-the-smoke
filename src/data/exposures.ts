import type { ExposureItem } from './types';

export const EXPOSURES: ExposureItem[] = [
  {
    id: 'cigarette',
    accent: 'crimson',
    label: {
      en: 'Combustible Cigarette',
      arPublic: 'السيجارة العادية',
      arMedical: 'Combustible Cigarette (السجائر)',
    },
    tagline: {
      en: 'High-temperature combustion · Tar, CO & carcinogens',
      arPublic: 'احتراق مباشر · قطران وأول أكسيد الكربون ومواد مسرطنة',
      arMedical: 'Combustion aerosol · PAHs, NNK, acrolein & CO',
    },
    keyConstituents: {
      en: ['Nicotine (addictive)', 'Tar & PAHs', 'Carbon Monoxide (CO)', 'Tobacco-specific nitrosamines'],
      ar: ['نيكوتين (مسبّب للإدمان)', 'قطران ومركبات PAHs', 'أول أكسيد الكربون (CO)', 'نيتروزامينات مسرطنة'],
    },
    publicSummary: {
      en: 'Burning tobacco creates thousands of toxic combustion chemicals. Nicotine hooks the brain into craving the next puff, while tar and hot gases physically scar the airways and raise COPD and lung cancer risk.',
      ar: 'حرق التبغ بيطلّع آلاف المواد السامة. النيكوتين هو اللي بيعلّق المخ ويخليك تطلب السيجارة اللي بعدها، لكن القطران والغازات المحروقة هي اللي بتجرح الشعب الهوائية وبترفع خطر السدة الرئوية وسرطان الرئة.',
    },
    publicRealityCheck: {
      en: '"Light" or "slim" cigarettes do NOT protect your lungs—smokers unconsciously inhale deeper to get the same nicotine hit.',
      ar: 'السجاير "اللايت" أو الرفيعة مش أخف ضرر؛ المدخن لا إرادياً بياخد نفس أعمق عشان يعوّض جرعة النيكوتين.',
    },
    medicalMechanisms: {
      title: {
        en: 'Pathophysiology & Carcinogenesis',
        ar: 'الفسيولوجيا المرضية (Pathophysiology)',
      },
      points: {
        en: [
          'Mucociliary escalator paralysis: ciliotoxins (acrolein, HCN) immobilize and shed ciliated pseudostratified columnar epithelium → squamous metaplasia.',
          'Goblet cell & submucosal gland hyperplasia (Reid index ↑) → chronic productive bronchitis.',
          'Protease–antiprotease imbalance: macrophage/neutrophil elastase ↑ while oxidative stress inactivates α1-antitrypsin → centriacinar emphysema.',
          'DNA adduct formation by combustion PAHs & NNK drives bronchial carcinogenesis (distinct from nicotine’s primary role in dependence).',
        ],
        ar: [
          'شلل المصعد المخاطي الهدبي (Mucociliary escalator paralysis): السموم مثل Acrolein تشل الأهداب وتؤدي إلى Squamous metaplasia.',
          'تضخم الخلايا الكأسية والغدد تحت المخاطية (ارتفاع Reid index) مما يسبب التهاب الشعب المزمن.',
          'اختلال توازن Protease–antiprotease: زيادة Neutrophil elastase وتثبيط α1-antitrypsin بالأكسدة ← تدمير الحويصلات (Centriacinar emphysema).',
          'مركبات الاحتراق (PAHs, NNK) تكوّن DNA adducts مسرطنة، بينما يظل النيكوتين المحرك الأساسي للاعتمادية وليس المسرطن الرئيسي.',
        ],
      },
    },
    pharmacologyNote: {
      en: 'Nicotine binds α4β2 nicotinic acetylcholine receptors (nAChRs) in the VTA → mesolimbic dopamine surge + receptor upregulation. First-line cessation pharmacotherapy (NRT, varenicline partial α4β2 agonist, bupropion) targets withdrawal & craving.',
      ar: 'يرتبط النيكوتين بمستقبلات α4β2 nAChRs في الـ VTA مسبباً إفراز الدوبامين وزيادة عدد المستقبلات (Upregulation). علاجات الإقلاع المعتمدة: بدائل النيكوتين (NRT)، فارينيكلين (Varenicline كـ partial agonist لـ α4β2)، وبوبروبيون (Bupropion).',
    },
    metrics: {
      ciliaIntegrity: 22,
      coBurden: 82,
      particulateLoad: 95,
      nicotineDependenceRisk: 92,
    },
  },
  {
    id: 'shisha',
    accent: 'amber',
    label: {
      en: 'Charcoal Shisha',
      arPublic: 'الشيشة بالفحم',
      arMedical: 'Waterpipe / Shisha (الشيشة)',
    },
    tagline: {
      en: 'Charcoal combustion · Heavy CO load & prolonged puff volume',
      arPublic: 'فحم مشتعل + جلسة طويلة · ميّة الشيشة مش فلتر',
      arMedical: 'Charcoal-driven CO · High tidal inhalation & CO–Hb',
    },
    keyConstituents: {
      en: ['Charcoal-derived CO', 'Nicotine', 'Heavy metals & PAHs', 'Ultrafine smoke particles'],
      ar: ['أول أكسيد الكربون من الفحم', 'نيكوتين', 'معادن ثقيلة وPAHs', 'جسيمات دخان دقيقة'],
    },
    publicSummary: {
      en: 'A single café shisha session lasts 45–60 minutes, inhaling massive smoke volume cooled by water. Cooling the smoke only makes it easier to pull deeper—the water does NOT trap carbon monoxide or toxic chemicals.',
      ar: 'قعدة الشيشة الواحدة بتستمر ٤٥–٦٠ دقيقة وبكمية دخان ضخمة. الميّة بتبرّد الدخان فبتخليك تسحب أعمق من غير كحة، لكنها مش بتمنع أول أكسيد الكربون أو المواد السامة.',
    },
    publicRealityCheck: {
      en: 'Even "herbal" or tobacco-free shisha still burns charcoal—exposing lungs and blood to high carbon monoxide.',
      ar: 'حتى الشيشة "الفاكهة" أو الخالية من التبغ لسه بتحرق فحم—وده بيدخل أول أكسيد الكربون للدم.',
    },
    medicalMechanisms: {
      title: {
        en: 'Charcoal Gas Exchange & Airway Burden',
        ar: 'تأثير الفحم وتبادل الغازات',
      },
      points: {
        en: [
          'CO binds hemoglobin with ~200–250× higher affinity than O2 → elevated carboxyhemoglobin (COHb), left-shifted O2–Hb dissociation curve & tissue hypoxia.',
          'Prolonged 45–60 min sessions generate high total inhaled smoke volume vs. a 5-min cigarette.',
          'Charcoal adds benzene, heavy metals (Pb, As, Cr), and polycyclic hydrocarbons that trigger airway oxidative stress and impaired ciliary clearance.',
          'Shared mouthpieces also introduce infectious transmission risk (oral/respiratory pathogens).',
        ],
        ar: [
          'أول أكسيد الكربون (CO) يرتبط بالهيموجلوبين بألفة تفوق الأكسجين بـ ٢٠٠–٢٥٠ ضعفاً ← ارتفاع Carboxyhemoglobin وانزياح منحنى تفكك الأكسجين لليسار (نقص أكسجة الأنسجة).',
          'الجلسة الممتدة (٤٥–٦٠ دقيقة) تضاعف حجم الدخان المستنشق مقارنة بسيجارة مدتها ٥ دقائق.',
          'احتراق الفحم يطلق البنزين ومعادن ثقيلة وPAHs تزيد الإجهاد التأكسدي وتضعف تنظيف الأهداب.',
          'تداول المبسم المشترك يرفع احتمالية انتقال العدوى التنفسية.',
        ],
      },
    },
    pharmacologyNote: {
      en: 'High serum cotinine and COHb levels post-session reinforce dependence while acutely blunting exercise VO2 capacity. Behavioral cue breaking (café triggers) + NRT or varenicline support cessation.',
      ar: 'ترتفع مستويات الكوتينين (Cotinine) وCOHb بعد الجلسة مما يرسخ الإدمان ويقلل كفاءة الأكسجين (VO2). يتطلب الإقلاع فك الارتباط البيئي بالكافيهات مع الدعم الدوائي (NRT أو Varenicline).',
    },
    metrics: {
      ciliaIntegrity: 30,
      coBurden: 96,
      particulateLoad: 88,
      nicotineDependenceRisk: 86,
    },
  },
  {
    id: 'vape',
    accent: 'cyan',
    label: {
      en: 'Vape / E-Cigarette',
      arPublic: 'الفيب / السيجارة الإلكترونية',
      arMedical: 'E-Cigarette Aerosol (الفيب)',
    },
    tagline: {
      en: 'Heated e-liquid aerosol · Not water vapor · High-potency nicotine salts',
      arPublic: 'هباء كيميائي متسخن · مش بخار ميّة · أملاح نيكوتين مركزة',
      arMedical: 'PG/VG thermal degradation · Nicotine salts & ultrafine particles',
    },
    keyConstituents: {
      en: ['Nicotine salts (variable)', 'Propylene glycol / VG aerosol', 'Volatile carbonyls (acrolein)', 'Trace coil metals (Ni, Cr, Pb)'],
      ar: ['أملاح نيكوتين مركزة', 'هباء بروبيلين جلايكول وجلسرين', 'مركبات كربونيل متطايرة', 'آثار معادن من الكويل'],
    },
    publicSummary: {
      en: 'Vape clouds smell like mango or mint, not smoke—but it is an aerosol of ultrafine droplets, flavor chemicals, and often high-concentration nicotine salts. Long-term evidence is still developing, so "not as smoky" never means harmless.',
      ar: 'دخان الفيب ريحته مانجو أو نعناع مش سجاير، لكنه مش بخار ميّة؛ ده رذاذ دقيق فيه مواد منكهة وجسيمات دقيقة وغالباً أملاح نيكوتين بتركيز عالي بتسرّع التعود. الأدلة طويلة المدى لسه بتتجمع، بس المؤكد إنها مش آمنة.',
    },
    publicRealityCheck: {
      en: 'Evidence boundary: We do NOT claim vaping equals combustible cigarettes, and we do NOT label vaping safe—its aerosol profile carries distinct respiratory and dependence risks.',
      ar: 'دقة علمية: مش بنقول إن الفيب يطابق السجاير بالظبط، ولا بنقول إنه آمن—تعرّضه مختلف وله مخاطر تنفسية وإدمانية خاصة.',
    },
    medicalMechanisms: {
      title: {
        en: 'Aerosol Deposition & Airway Irritation',
        ar: 'ترسيب الهباء الجوي وتهيّج الشعب',
      },
      points: {
        en: [
          'No tobacco leaf combustion, yet coil heating (200–300°C+) thermally degrades PG/VG into formaldehyde, acetaldehyde, and acrolein depending on device power & liquid.',
          'Submicron aerosol droplets deposit in distal bronchioles, inducing bronchial hyperresponsiveness, cough, and altered macrophage lipid handling.',
          'Protonated nicotine salts lower throat harshness (pH-buffered), enabling rapid pulmonary absorption and steep adolescent dependence risk.',
          'Scientific boundary: long-term COPD/lung cancer epidemiological horizons remain less mature than multi-decade combustible data.',
        ],
        ar: [
          'رغم غياب احتراق التبغ، تسخين الـ PG/VG على الكويل قد يولد مركبات مثل Formaldehyde وAcrolein حسب قدرة الجهاز والسائل.',
          'الجسيمات دون الميكرون تترسب في القصيبات الطرفية مسببة زيادة استجابة الشعب الهوائية واضطراب البالعات السنخية (Alveolar macrophages).',
          'أملاح النيكوتين (Nicotine salts) تقلل قسوة الحلق فتسمح بجرعات أعلى وامتصاص رئوي سريع، مما يرفع خطر الإدمان السريع لدى الشباب.',
          'حدود الدليل: بيانات السرطان وCOPD طويلة المدى ما زالت أقل نضجاً من بيانات السجائر التقليدية.',
        ],
      },
    },
    pharmacologyNote: {
      en: 'Nicotine salts (benzoic/lactic acid buffered) achieve rapid arterial spikes mimicking cigarette pharmacokinetics. Behavioral refusal skills (Ba-Break et al., 2025) + titrated NRT or varenicline help break high-frequency pod dosing.',
      ar: 'أملاح النيكوتين تحاكي منحنى الامتصاص الشرياني السريع للسيجارة. كسر الاستخدام المتكرر يجمع بين مهارات الرفض السلوكية وتعديل الجرعة عبر NRT أو Varenicline.',
    },
    metrics: {
      ciliaIntegrity: 58,
      coBurden: 8,
      particulateLoad: 64,
      nicotineDependenceRisk: 90,
    },
  },
  {
    id: 'passive',
    accent: 'rose',
    label: {
      en: 'Passive · Pregnancy & Child',
      arPublic: 'التدخين السلبي · الحمل والأطفال',
      arMedical: 'Secondhand Smoke · Fetal & Pediatric',
    },
    tagline: {
      en: 'No safe exposure level · Placental hypoxia & pediatric airway injury',
      arPublic: 'مفيش مستوى آمن للتعرّض · خطر على الجنين وصدر الأطفال',
      arMedical: 'Placental vasoconstriction · Pediatric wheeze & SIDS risk',
    },
    keyConstituents: {
      en: ['Sidestream smoke toxicants', 'Carbon Monoxide (crosses placenta)', 'Nicotine (vasoconstrictor)', 'Thirdhand surface residue'],
      ar: ['سموم الدخان الجانبي', 'أول أكسيد الكربون (يعبر المشيمة)', 'نيكوتين (يضيق الأوعية)', 'بقايا الدخان على الأسطح'],
    },
    publicSummary: {
      en: 'Breathing someone else’s smoke puts the same toxins into non-smokers, pregnant mothers, and kids. Opening a window or smoking on the balcony does not clear trapped particles—children’s smaller, faster-breathing lungs absorb a higher relative dose.',
      ar: 'التدخين في البيت أو البلكونة أو جنب شباك مفتوح مش بيحمي الأم الحامل ولا الأطفال. رئة الطفل أصغر وتنفسه أسرع، فبياخد جرعة سموم أعلى وتزيد نوبات الكحة وحساسية الصدر.',
    },
    publicRealityCheck: {
      en: 'Only a 100% smoke-free indoor home and car protects pregnant mothers and children from passive and thirdhand smoke.',
      ar: 'الحماية الحقيقية الوحيدة هي بيت وعربية خاليين تماماً من أي دخان أو فيب.',
    },
    medicalMechanisms: {
      title: {
        en: 'Maternal–Fetal & Pediatric Pathophysiology',
        ar: 'التأثير المشيمي وتنفس الأطفال',
      },
      points: {
        en: [
          'Maternal/fetal hypoxia: CO crosses the placenta and binds fetal Hb (higher affinity than adult HbA) while nicotine triggers α-adrenergic uterine/placental vasoconstriction → ↑ risk of IUGR & low birth weight.',
          'Altered fetal lung branching & reduced neonatal lung compliance.',
          'Pediatric airways: narrower airway caliber + immature immunity → ↑ risk of bronchiolitis, otitis media, asthma exacerbations, and SIDS.',
          'Thirdhand smoke: semi-volatile nicotine reacts with indoor nitrous acid (HONO) to form surface tobacco-specific nitrosamines ingested/inhaled by crawling infants.',
        ],
        ar: [
          'نقص أكسجة الجنين: يعبر CO المشيمة ويرتبط بهيموجلوبين الجنين (HbF)، بينما يسبب النيكوتين انقباض الأوعية المشيمية ← ارتفاع خطر تأخر النمو داخل الرحم (IUGR) ونقص وزن الولادة.',
          'اضطراب تفرع الرئة الجنينية وانخفاض مطاوعة الرئة بعد الولادة.',
          'عند الأطفال: ضيق قطر الشعب مع ارتفاع معدل التنفس يرفع خطر التهاب القصيبات، التهاب الأذن الوسطى، أزمات الربو، وSIDS.',
          'التدخين من الدرجة الثالثة (Thirdhand): بقايا النيكوتين على المفروشات تتفاعل لتكوين nitrosamines يستنشقها الرضيع.',
        ],
      },
    },
    pharmacologyNote: {
      en: 'In pregnancy, behavioral counseling is first-line; when pharmacotherapy is considered under obstetric supervision, NRT is evaluated carefully against continued smoking, whereas varenicline/bupropion carry pregnancy cautions.',
      ar: 'أثناء الحمل يكون الدعم السلوكي خط الدفاع الأول؛ وأي قرار بخصوص NRT يتم تحت إشراف طبي دقيق، مع تحفظات على استخدام Varenicline أو Bupropion أثناء الحمل.',
    },
    metrics: {
      ciliaIntegrity: 42,
      coBurden: 70,
      particulateLoad: 78,
      nicotineDependenceRisk: 35,
    },
  },
];
