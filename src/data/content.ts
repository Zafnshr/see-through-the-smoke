export type Lang = 'en' | 'ar';

export interface BiText {
  en: string;
  ar: string;
}

export function fmtNum(n: number, lang: Lang): string {
  return new Intl.NumberFormat(lang === 'ar' ? 'ar-EG' : 'en-US').format(n);
}

export const SITE_COPY = {
  brandLong: { en: 'See Through the Smoke', ar: 'ورا الدخان' },
  nav: {
    truths: { en: 'Truths', ar: 'الحقائق' },
    myths: { en: 'Myths', ar: 'خرافات' },
    recovery: { en: 'Recovery', ar: 'التعافي' },
    posters: { en: 'Posters', ar: 'البوسترات' },
  },
  sourcesBtn: { en: 'Members & References', ar: 'الفريق والمصادر' },
  sourcesBtnShort: { en: 'Members & Refs', ar: 'الفريق والمصادر' },
  hero: {
    title: { en: 'See through the smoke.', ar: 'شوف الحقيقة ورا الدخان.' },
    lead: {
      en: 'Clear facts on cigarettes, shisha, vapes, and home air.',
      ar: 'حقائق بسيطة عن السجاير والشيشة والفيب وهوا البيت.',
    },
    watchBtn: { en: 'Watch Film', ar: 'شاهد الفيلم' },
    exploreBtn: { en: 'Explore Facts', ar: 'اكتشف الحقائق' },
    filmNote: {
      en: 'Two-minute public awareness film',
      ar: 'فيلم توعوي مدته دقيقتان',
    },
    downloadFilm: { en: 'Download Film', ar: 'تحميل الفيلم' },
  },
  signals: [
    {
      value: { en: '13.6%', ar: '١٣٫٦٪' },
      caption: {
        en: 'Students aged 13 to 15 in Egypt who currently use tobacco (GYTS 2014)',
        ar: 'من الطلبة من ١٣ لـ ١٥ سنة في مصر بيستخدموا التبغ حالياً (GYTS 2014)',
      },
    },
    {
      value: { en: '4 habits', ar: '٤ عادات' },
      caption: {
        en: 'Cigarettes, shisha, vapes, and passive home smoke explained simply',
        ar: 'السجاير والشيشة والفيب والتدخين السلبي مشروحين ببساطة للجميع',
      },
    },
    {
      value: { en: '20 minutes', ar: '٢٠ دقيقة' },
      caption: {
        en: 'Before pulse and blood pressure start settling after quitting',
        ar: 'وقتها نبض قلبك وضغطك بيبدأوا يهدوا بعد التوقف',
      },
      accent: true,
    },
  ],
  spotlight: {
    title: { en: 'Four disguises, one honest look.', ar: 'أربع خدع، وحقيقة واحدة واضحة.' },
    sub: {
      en: 'Choose any habit below and switch between how it looks and what really stays in your air.',
      ar: 'اختار أي عادة تحت وقارن بين الشكل المخادع اللي بنشوفه واللي بيحصل جوه صدرك بجد.',
    },
    illusionTab: { en: 'Surface Look', ar: 'الشكل المخادع' },
    realityTab: { en: 'Real Air Impact', ar: 'الأثر الحقيقي' },
    sourceNote: {
      en: 'Sources: CDC (2024) Hookahs & E-Cigarettes; WHO (2026) Tobacco & COPD Fact Sheets; U.S. Surgeon General (2016).',
      ar: 'المصادر: مركز السيطرة على الأمراض CDC (٢٠٢٤) ومنظمة الصحة العالمية WHO (٢٠٢٦).',
    },
  },
  myths: {
    title: { en: 'Common cafe and home beliefs, checked.', ar: 'أشهر كلام القهوة والبيت.. صح ولا غلط؟' },
    sub: {
      en: 'Tap Myth or Fact on any everyday claim.',
      ar: 'دوس خرافة أو حقيقة على كل جملة وشوف الرد العلمي المبسط.',
    },
    mythBtn: { en: 'Myth', ar: 'خرافة' },
    factBtn: { en: 'Fact', ar: 'حقيقة' },
    scorePrefix: { en: 'Score', ar: 'النتيجة' },
    resetBtn: { en: 'Reset', ar: 'إعادة' },
    rightLabel: { en: 'Right:', ar: 'صح:' },
    wrongLabel: { en: 'Not quite:', ar: 'معلومة مهمة:' },
    sourceNote: {
      en: 'Sources: WHO EMRO Tobacco Profile (2025); CDC Secondhand Smoke & Youth Vaping Reviews (2024).',
      ar: 'المصادر: منظمة الصحة العالمية (٢٠٢٥) ومركز السيطرة على الأمراض CDC (٢٠٢٤).',
    },
  },
  studio: {
    title: { en: 'What quitting returns in a year and a day.', ar: 'اللي بيرجعلك في السنة وفي أول يوم.' },
    sub: {
      en: 'Adjust your routine to count savings in EGP alongside how quickly the body heals.',
      ar: 'حرّك المؤشر على عادتك عشان تحسب التوفير بالجنيه وتشوف سرعة تعافي جسمك.',
    },
    egpSaved: { en: 'EGP saved each year', ar: 'جنيه توفير كل سنة' },
    hoursSaved: { en: 'hours free of smoke / year', ar: 'ساعة بعيد عن الدخان / سنة' },
    goalsTitle: { en: 'Goals unlocked at this pace:', ar: 'أهداف تقدر تحققها بالتوفير ده:' },
    clockLabel: { en: 'Healing Clock', ar: 'ساعة التعافي' },
    disclaimer: {
      en: 'Illustrative estimates based on average Egyptian market prices (Dec 2026) and typical session times.',
      ar: 'تقديرات تقريبية بناءً على متوسط الأسعار في السوق المصري (ديسمبر ٢٠٢٦) ومدة الجلسة المعتادة.',
    },
    sourceNote: {
      en: 'Healing timeline sources: WHO & CDC Benefits of Quitting Smoking Guidelines (2024–2026).',
      ar: 'مصدر مراحل التعافي: إرشادات منظمة الصحة العالمية WHO ومركز CDC للتعافي بعد التوقف.',
    },
  },
  posters: {
    title: { en: 'Print posters ready to share.', ar: 'بوسترات الحملة الجاهزة للطباعة.' },
    sub: {
      en: 'High-resolution campaign posters for schools, clinics, and community walls.',
      ar: 'بوسترات عالية الجودة للمدارس والعيادات وجدران الجامعة.',
    },
    downloadBtn: { en: 'Download PNG', ar: 'تحميل' },
    scanHint: { en: 'Scan to open on phone', ar: 'امسح الكود على الموبايل' },
  },
  sources: {
    medicalDisclaimer: {
      en: 'Health Notice: This platform is for public health awareness only, not personal medical advice. If you have breathing symptoms, please consult a qualified doctor.',
      ar: 'تنبيه صحي: هذه المنصة للتوعية الصحية العامة وليست بديلاً عن الاستشارة الطبية. لو عندك أعراض تنفسية، استشر طبيباً متخصصاً.',
    },
    referencesScope: {
      en: 'Listed alphabetically: WHO, CDC, UNICEF, and peer-reviewed prevention evidence alongside Egyptian Arabic communication studies (Abdelreheem, 2024; Wafa, 2025).',
      ar: 'مرتبة أبجدياً: تقارير منظمة الصحة العالمية وCDC واليونيسف وأبحاث الوقاية بجانب دراسات التوعية بالعامية المصرية (Abdelreheem, 2024; Wafa, 2025).',
    },
  },
};

export interface SpotlightItem {
  id: 'cigarette' | 'shisha' | 'vape' | 'home';
  tab: BiText;
  headline: BiText;
  illusionSummary: BiText;
  realitySummary: BiText;
  metricValue: BiText;
  metricCaption: BiText;
  surfaceImage: string;
  realImage: string;
  surfaceAlt: BiText;
  realAlt: BiText;
}

export const SPOTLIGHT_ITEMS: SpotlightItem[] = [
  {
    id: 'cigarette',
    tab: { en: 'Cigarettes', ar: 'السجاير' },
    headline: { en: 'Burned smoke hurts. Nicotine hooks.', ar: 'الدخان المحروق بيأذي، والنيكوتين بيشدّك.' },
    illusionSummary: {
      en: 'A slim paper stick looks calm and feels like a five-minute pause between tasks.',
      ar: 'سيجارة خفيفة بتبان وكأنها استراحة سريعة لمدة خمس دقايق.',
    },
    realitySummary: {
      en: 'Nicotine locks the craving habit in place, while burning tobacco sends tar and over seven thousand chemicals into delicate airways.',
      ar: 'النيكوتين بيربط المخ بالتعود، بينما احتراق التبغ بيبعت القطران وأكتر من سبع آلاف مادة كيماوية لصدرك.',
    },
    metricValue: { en: '7,000+', ar: '٧٬٠٠٠+' },
    metricCaption: { en: 'Chemicals released by burning tobacco smoke', ar: 'مادة كيماوية في دخان التبغ المحروق' },
    surfaceImage: '/art/cigarette-surface.webp',
    realImage: '/art/cigarette-real.webp',
    surfaceAlt: { en: 'Clean unlit cigarette beside morning coffee cup on warm stone', ar: 'سيجارة غير مشعلة بجانب فنجان قهوة على رخام دافئ' },
    realAlt: { en: 'Burning cigarette with glowing ember and heavy smoke cloud in sunlight', ar: 'سيجارة مشتعلة يتصاعد منها دخان كثيف في ضوء الشمس' },
  },
  {
    id: 'shisha',
    tab: { en: 'Shisha', ar: 'الشيشة' },
    headline: { en: 'Cool water softens heat, never toxins.', ar: 'مية الشيشة بتبرّد، مش بتفلتر.' },
    illusionSummary: {
      en: 'Fruit molasses and blue bubbling glass make each puff feel cooler and milder on the throat.',
      ar: 'طعم الفواكه والبقبقة في المية الباردة بيخلوا النفس يبان ناعم ومش حامي على الزور.',
    },
    realitySummary: {
      en: 'Water drops temperature only. Glowing charcoal still pumps carbon monoxide straight through the glass stem into red blood cells.',
      ar: 'المية بتقلل الحرارة بس. الفحم المولّع لسه بيبعت أول أكسيد الكربون مباشرة لدمّك وياخد مكان الأكسجين.',
    },
    metricValue: { en: '60 min', ar: '٦٠ دقيقة' },
    metricCaption: { en: 'Typical duration of one charcoal waterpipe sitting', ar: 'متوسط وقت جلسة حجر الشيشة الواحد' },
    surfaceImage: '/art/shisha-surface.webp',
    realImage: '/art/shisha-real.webp',
    surfaceAlt: { en: 'Traditional Egyptian brass and blue-glass shisha unlit beside mint tea on sunny cafe table', ar: 'شيشة مصرية نحاس وزجاج أزرق نظيفة قبل الإشعال' },
    realAlt: { en: 'Egyptian brass and blue-glass shisha with glowing red charcoal cubes and thick smoke', ar: 'شيشة مصرية مشتعلة بفحم أحمر متوهج ودخان كثيف' },
  },
  {
    id: 'vape',
    tab: { en: 'Vapes', ar: 'الفيب' },
    headline: { en: 'Sweet flavor, real chemical aerosol.', ar: 'طعم فاكهة، لكن رذاذ كيماوي حقيقي.' },
    illusionSummary: {
      en: 'Sleek pastel pods leave no ash and smell like mango or mint, making hits feel like clean mist.',
      ar: 'أجهزة بألوان هادية من غير رماد وريحتها مانجو ونعناع تبان كأنها بخار ناعم.',
    },
    realitySummary: {
      en: 'Vapes produce fewer burned tar toxins than cigarettes, yet a heated metal coil turns e-liquid into an ultra-fine aerosol carrying nicotine salts, chemical irritants, and trace metals — especially risky for brains still wiring through age 25.',
      ar: 'الفيب أقل قطران من السجاير، لكن الملف المعدني السخن بيحوّل السائل لرذاذ كيماوي فائق الدقة فيه أملاح نيكوتين ومواد مهيجة ومعادن دقيقة — وخطره أكبر على مخ الشباب اللي لسه بيكتمل لحد سن ٢٥.',
    },
    metricValue: { en: 'Aerosol', ar: 'رذاذ دقيق' },
    metricCaption: { en: 'Heated coil mist with nicotine & trace metals, never water vapor', ar: 'سائل مسخن يحمل نيكوتين ومعادن دقيقة — مش بخار مية' },
    surfaceImage: '/art/vape-surface.webp',
    realImage: '/art/vape-real.webp',
    surfaceAlt: { en: 'Modern sleek brushed-metal pod vape beside fresh mango and mint on bright alabaster', ar: 'جهاز فيب حديث بجانب شرائح مانجو ونعناع على حجر أبيض' },
    realAlt: { en: 'Pod vape firing dense backlit ultra-fine chemical aerosol particles in side light', ar: 'جهاز فيب يطلق سحابة كثيفة من الرذاذ الدقيق في الإضاءة الجانبية' },
  },
  {
    id: 'home',
    tab: { en: 'Home Air', ar: 'هوا البيت' },
    headline: { en: 'Open windows never clear the room.', ar: 'الشباك المفتوح مش بيحمي البيت.' },
    illusionSummary: {
      en: 'Cracking a living room window or standing by a balcony feels courteous to family inside.',
      ar: 'الوقوف عند الشباك أو في البلكونة بيبان كأنه حل يحمي اللي قاعدين في الصالة.',
    },
    realitySummary: {
      en: 'Room airflow draws smoke wisps back onto curtains, sofas, and toys. Only completely smoke-free indoor rules protect children and expecting mothers.',
      ar: 'تيار الهوا بيرد الدخان على الستاير والكنب ولعب الأطفال. الأمان الوحيد بيت خالي تماما من الدخان.',
    },
    metricValue: { en: '100%', ar: '١٠٠٪' },
    metricCaption: { en: 'Clean indoor air standard required to protect children', ar: 'نسبة الهوا النضيف المطلوبة لحماية الأطفال والحوامل' },
    surfaceImage: '/art/home-surface.webp',
    realImage: '/art/home-real.webp',
    surfaceAlt: { en: 'Sunlit Cairo living room with fresh clear air and wooden toy car', ar: 'صالة بيت مصرية مضيئة بهواء نقي ولعبة أطفال خشبية' },
    realAlt: { en: 'Same living room with cracked balcony window pulling cigarette smoke inward over sofa and toy', ar: 'نفس الصالة مع تسلل الدخان من الشباك فوق الكنب ولعبة الأطفال' },
  },
];

export interface MythCard {
  id: string;
  context: BiText;
  claim: BiText;
  isFact: boolean;
  answer: BiText;
}

export const MYTH_CARDS: MythCard[] = [
  {
    id: 'm1',
    context: { en: 'Shisha cafe myth', ar: 'كلام القهوة' },
    claim: {
      en: '"Blue water in a shisha filters out dangerous gases before you inhale."',
      ar: '"مية الشيشة بتنقّي الدخان من الغازات السامة قبل ما يوصل الصدر."',
    },
    isFact: false,
    answer: {
      en: 'Water cools temperature only. Glowing charcoal still carries carbon monoxide straight into blood.',
      ar: 'المية بتبرّد الحرارة بس، وأول أكسيد الكربون بيعدي من غير أي فلترة.',
    },
  },
  {
    id: 'm2',
    context: { en: 'Flavored pods', ar: 'أجهزة الفيب' },
    claim: {
      en: '"Vapes skip burning paper tar, yet heated coils still send ultra-fine chemical aerosol and trace metals into lungs."',
      ar: '"الفيب مفهوش حرق ورق وقطران السجاير، لكن الملف السخن بيبعت رذاذ كيماوي ومعادن دقيقة للرئة."',
    },
    isFact: true,
    answer: {
      en: 'True: fewer burned toxins than cigarettes, yet never harmless steam — and high nicotine hooks young brains up to age 25.',
      ar: 'صحيح: سموم حرق أقل من السجاير، لكنه مش بخار مية آمن وبيثبت الإدمان بسرعة.',
    },
  },
  {
    id: 'm3',
    context: { en: 'Home balcony', ar: 'بلكونة البيت' },
    claim: {
      en: '"Smoking beside an open apartment window protects babies and pregnant women indoors."',
      ar: '"التدخين جنب شباك مفتوح في الصالة بيحمي الحوامل والأطفال."',
    },
    isFact: false,
    answer: {
      en: 'Air currents pull fine particles back over sofas and clothes for hours afterward.',
      ar: 'تيار الهوا بيرد الدخان على الكنب والهدوم ويفضل موجود ساعات بعد ما تخلص.',
    },
  },
  {
    id: 'm4',
    context: { en: 'Cigarette ingredients', ar: 'مكونات السيجارة' },
    claim: {
      en: '"Nicotine locks the craving urge, while burning tobacco smoke causes most lung tissue harm."',
      ar: '"النيكوتين يسبب الإدمان والتعود، وحرق التبغ هو السبب الأكبر في أذى الرئة."',
    },
    isFact: true,
    answer: {
      en: 'Knowing both roles helps explain why nicotine hooks fast while burned smoke scars.',
      ar: 'فهم الفرق ده يوضح ليه الإدمان سريع وليه الحرق نفسه خطير جدا.',
    },
  },
  {
    id: 'm5',
    context: { en: 'Stopping late', ar: 'قرار التبطيل' },
    claim: {
      en: '"After five years of smoking, quitting today takes years before anything changes."',
      ar: '"اللي بيدخن بقاله خمس سنين لو بطل النهاردة مش هيحس بفرق غير بعد سنين."',
    },
    isFact: false,
    answer: {
      en: 'Heart rate begins settling in 20 minutes and blood carbon monoxide clears inside one day.',
      ar: 'ضربات القلب بتهدى في ٢٠ دقيقة وأول أكسيد الكربون بينضف في أقل من يوم.',
    },
  },
];

export const HABIT_PRESETS = [
  { id: 'cigs' as const, label: { en: 'Daily cigarettes', ar: 'سجاير يومية' }, unit: { en: 'cigarettes / day', ar: 'سيجارة / يوم' }, min: 1, max: 30, def: 10, cost: 4.5, mins: 6, mult: 365 },
  { id: 'shisha' as const, label: { en: 'Weekly shisha', ar: 'شيشة أسبوعية' }, unit: { en: 'sessions / week', ar: 'حجر / أسبوع' }, min: 1, max: 14, def: 3, cost: 95, mins: 50, mult: 52 },
  { id: 'vape' as const, label: { en: 'Monthly vape pods', ar: 'بودات شهرية' }, unit: { en: 'pods / month', ar: 'بود / شهر' }, min: 1, max: 15, def: 4, cost: 380, mins: 95, mult: 12 },
];

export const EGP_GOALS = [
  { threshold: 2500, label: { en: 'Running shoes', ar: 'كوتشي جري ممتاز' } },
  { threshold: 6500, label: { en: '1-year gym pass', ar: 'اشتراك جيم سنة' } },
  { threshold: 14000, label: { en: 'Dahab trip', ar: 'سفرية دهب' } },
  { threshold: 26000, label: { en: 'New smartphone', ar: 'موبايل جديد' } },
];

export const HEALING_STEPS = [
  { time: { en: '20 min', ar: '٢٠ دقيقة' }, badge: { en: '20m', ar: '٢٠د' }, pct: 16, head: { en: 'Pulse and blood pressure settle down.', ar: 'ضربات القلب والضغط يبدأوا يهدوا.' }, desc: { en: 'Vessels relax once the sudden stimulant spike clears.', ar: 'الأوعية الدموية بترتاح بمجرد زوال الشد المفاجئ.' } },
  { time: { en: '12 hrs', ar: '١٢ ساعة' }, badge: { en: '12h', ar: '١٢س' }, pct: 33, head: { en: 'Oxygen carries cleanly in blood again.', ar: 'الأكسجين يرجع طبيعي في دمّك.' }, desc: { en: 'Built-up carbon monoxide clears out of circulation.', ar: 'أول أكسيد الكربون يخرج تدريجيا من الدورة الدموية.' } },
  { time: { en: '48 hrs', ar: '٤٨ ساعة' }, badge: { en: '48h', ar: '٤٨س' }, pct: 50, head: { en: 'Taste and smell wake back up.', ar: 'التذوق والشم يرجعوا ينوروا.' }, desc: { en: 'Food and fresh morning air suddenly feel sharper.', ar: 'طعم الأكل وريحة هوا الصبح يرجعوا أوضح.' } },
  { time: { en: '2 wks', ar: 'أسبوعين' }, badge: { en: '2w', ar: 'أسبوعين' }, pct: 68, head: { en: 'Stairs and brisk walks feel lighter.', ar: 'طلوع السلم والمشي يبقوا أخف.' }, desc: { en: 'Everyday breathing stamina grows noticeably steadier.', ar: 'نَفَسك يطول في الحركة والرياضة من غير نهجان.' } },
  { time: { en: '3 mos', ar: '٣ شهور' }, badge: { en: '3m', ar: '٣ شهور' }, pct: 84, head: { en: 'Morning cough eases sharply.', ar: 'كحّة الصبح تقل بشكل واضح.' }, desc: { en: 'Airways clear daily dust naturally on their own.', ar: 'الصدر يرجع ينضف نفسه طبيعي كل يوم.' } },
  { time: { en: '1 yr', ar: 'سنة' }, badge: { en: '1y', ar: 'سنة' }, pct: 100, head: { en: 'Risk of coronary heart disease drops to about half that of a smoker.', ar: 'خطر أمراض القلب التاجية بيقل لحوالي النص مقارنة بالمدخن.' }, desc: { en: 'Twelve clean months bring lasting heart and lung protection forward.', ar: 'سنة واحدة نضيفة تحمي قلبك وصدرك لسنين قدام.' } },
];

export interface PosterItem {
  id: string;
  lang: Lang;
  title: string;
  caption: string;
  thumb: string;
  image: string;
}

export const POSTERS: PosterItem[] = [
  { id: 'poster-cigarettes-en', lang: 'en', title: 'Smoke hurts. Nicotine hooks.', caption: 'Separating nicotine addiction from burned smoke harm.', thumb: '/posters/thumbs/poster-cigarettes-en.webp', image: '/posters/poster-cigarettes-en.png' },
  { id: 'poster-shisha-en', lang: 'en', title: 'Cool water. Not a filter.', caption: 'Charcoal carbon monoxide bypasses blue shisha glass.', thumb: '/posters/thumbs/poster-shisha-en.webp', image: '/posters/poster-shisha-en.png' },
  { id: 'poster-vape-en', lang: 'en', title: 'Not water vapor.', caption: 'Heated pods deliver nicotine salts, chemical aerosol, and trace metals.', thumb: '/posters/thumbs/poster-vape-en.webp', image: '/posters/poster-vape-en.png' },
  { id: 'poster-home-en', lang: 'en', title: 'Open windows stay unsafe.', caption: 'Keeping every indoor room 100% smoke-free for family.', thumb: '/posters/thumbs/poster-home-en.webp', image: '/posters/poster-home-en.png' },
  { id: 'poster-cigarettes-ar', lang: 'ar', title: 'الدخان بيأذي. النيكوتين بيشدك.', caption: 'النيكوتين يسبب التعود، والحرق بيبعت السموم للرئة.', thumb: '/posters/thumbs/poster-cigarettes-ar.webp', image: '/posters/poster-cigarettes-ar.png' },
  { id: 'poster-shisha-ar', lang: 'ar', title: 'المية بتبرّد. مش بتفلتر.', caption: 'الفحم المولّع بيبعت أول أكسيد الكربون مباشرة للدم.', thumb: '/posters/thumbs/poster-shisha-ar.webp', image: '/posters/poster-shisha-ar.png' },
  { id: 'poster-vape-ar', lang: 'ar', title: 'طعم فاكهة. مش بخار مية.', caption: 'سائل متسخّن محمل بنيكوتين وكيماويات دقيقة.', thumb: '/posters/thumbs/poster-vape-ar.webp', image: '/posters/poster-vape-ar.png' },
  { id: 'poster-home-ar', lang: 'ar', title: 'الشباك المفتوح مش بيحمي البيت.', caption: 'الأمان الوحيد بيت خالي من الدخان لحماية الأطفال.', thumb: '/posters/thumbs/poster-home-ar.webp', image: '/posters/poster-home-ar.png' },
];
