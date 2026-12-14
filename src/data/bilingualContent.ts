export type Lang = 'en' | 'ar';

export interface BiText {
  en: string;
  ar: string;
}

export interface HeroSignal {
  value: BiText;
  caption: BiText;
  accent?: boolean;
}

export interface DragScene {
  id: 'cigarettes' | 'shisha' | 'vape' | 'home';
  tab: BiText;
  headline: BiText;
  illusionTitle: BiText;
  illusionDesc: BiText;
  realityTitle: BiText;
  realityDesc: BiText;
  figure: BiText;
  figureCaption: BiText;
  stageImage: string;
  alt: BiText;
  pins: {
    xPct: number;
    yPct: number;
    label: BiText;
    tone: 'blue' | 'crimson' | 'amber';
  }[];
}

export interface TrapScenario {
  id: string;
  situation: BiText;
  claim: BiText;
  isFact: boolean;
  verdict: BiText;
}

export interface PuzzleSwap {
  id: string;
  title: BiText;
  swapPrompt: BiText;
  unlockedGain: BiText;
}

export interface HabitPreset {
  id: 'cigs' | 'shisha' | 'vape';
  label: BiText;
  unitLabel: BiText;
  min: number;
  max: number;
  defaultVal: number;
  step: number;
  unitCostEgp: number;
  minutesPerUnit: number;
}

export interface EgpGoal {
  thresholdEgp: number;
  label: BiText;
}

export interface RecoveryTick {
  time: BiText;
  shortLabel: BiText;
  progressPct: number;
  headline: BiText;
  detail: BiText;
}

export interface PosterCard {
  id: string;
  lang: Lang;
  title: BiText;
  caption: BiText;
  image: string;
  alt: BiText;
}

export const UI_COPY = {
  brand: { en: 'See Through the Smoke', ar: 'شوف الحقيقة ورا الدخان' },
  nav: {
    journey: { en: 'Drag Truths', ar: 'اسحب وشوف' },
    quiz: { en: 'Egypt Trap', ar: 'تحدي المقهى' },
    puzzle: { en: 'Clear Breath', ar: 'لغز النَفَس' },
    saver: { en: 'Life & EGP', ar: 'فلوسك وصحتك' },
    posters: { en: 'Posters', ar: 'البوسترات' },
  },
  sourcesBtn: { en: 'Sources & Team', ar: 'المصادر والفريق' },
  hero: {
    title: { en: 'See through the smoke.', ar: 'نَفَسك أهم من أي دخان.' },
    lead: {
      en: 'Honest public truths about cigarettes, shisha, sweet vapes, and home air.',
      ar: 'حقائق بسيطة بالعامية عن السجاير، الشيشة، الفيب، وهوا البيت من غير تعقيد.',
    },
    watchBtn: { en: 'Watch 2-Min Animation', ar: 'شاهد الفيلم التوعوي' },
    tourBtn: { en: 'Drag to Reveal Facts', ar: 'ابدأ الجولة التفاعلية' },
    videoCaption: {
      en: '2:00 English Kurzgesagt animation with music bed (unmute for sound)',
      ar: 'فيلم أنيميشن دقيقتين بالإنجليزية مع موسيقى جاهز لدوبلاج الفريق',
    },
    downloadMp4: { en: 'Download Video', ar: 'تحميل الفيديو' },
    voiceScript: { en: 'Team Voiceover Script', ar: 'اسكربت صوت الفريق' },
  },
  dragSection: {
    title: {
      en: 'Slide from the sweet disguise to the air reality.',
      ar: 'اسحب الشاشة من شكل الدخان المخادع للحقيقة الكاملة.',
    },
    sub: {
      en: 'Pick a habit and drag the handle left or right to uncover what marketing hides.',
      ar: 'اختار العادة واسحب الخط شمال ويمين عشان تشوف اللي بيتدارى ورا الريحة والطعم.',
    },
    sliderLabel: { en: 'Slide Illusion vs. Reality', ar: 'اسحب للمقارنة بين الخدعة والحقيقة' },
    leftBadge: { en: 'What It Looks Like', ar: 'الشكل المخادع' },
    rightBadge: { en: 'What Happens Inside', ar: 'اللي بيحصل بجد' },
  },
  quizSection: {
    title: { en: 'The everyday Egypt trap test.', ar: 'اختبر كلام القعدة والبيت.' },
    sub: {
      en: 'Real lines friends say around cafés, pods, and balconies. Tap Myth or Fact.',
      ar: 'جمل بنسمعها كل يوم في القهوة والبيت. قولنا الجملة دي خرافة ولا حقيقة.',
    },
    mythBtn: { en: 'Myth', ar: 'خرافة' },
    factBtn: { en: 'Fact', ar: 'حقيقة' },
    scoreLabel: { en: 'Score', ar: 'نتيجتك' },
    resetBtn: { en: 'Try Again', ar: 'ابدأ من تاني' },
    correctBadge: { en: 'Spot on!', ar: 'صح برافو عليك!' },
    wrongBadge: { en: 'Look closer:', ar: 'خلي بالك:' },
  },
  puzzleSection: {
    title: { en: 'Build back a 100% clear breath.', ar: 'جمّع قطع النَفَس النضيف.' },
    sub: {
      en: 'Click all four everyday swaps below to sweep the smoke haze off the airways.',
      ar: 'اضغط على الأربع قرارات اللي تحت عشان تشيل غمامة الدخان وتنور الرئة بالهوا النضيف.',
    },
    completeTitle: {
      en: '100% Clear Breath Unlocked!',
      ar: '١٠٠٪ نَفَس نضيف.. عاش!',
    },
    completeDesc: {
      en: 'Every swap removes tar, charcoal monoxide, heated droplets, and indoor haze at once.',
      ar: 'كل خطوة شالت القطران وأول أكسيد الكربون والرذاذ المتسخن من بيتك وهواك.',
    },
    resetPuzzle: { en: 'Reset Air Puzzle', ar: 'إعادة اللغز' },
  },
  hubSection: {
    title: { en: 'Your yearly money and healing clock.', ar: 'حساب مصاريف السنة وساعة تعافي جسمك.' },
    sub: {
      en: 'See how many EGP stay in your pocket and step through how quickly the body heals.',
      ar: 'احسب هتوفر كام جنيه في السنة وشوف جسمك بيبدأ يتعافى في كام دقيقة.',
    },
    egpUnit: { en: 'EGP saved / year', ar: 'جنيه توفير / سنة' },
    hoursUnit: { en: 'smoke hours freed / year', ar: 'ساعة وقت نضيف / سنة' },
    goalsTitle: { en: 'Unlocked with your savings:', ar: 'أهداف تقدر تجيبها بتوفيرك:' },
    clockLabel: { en: 'Recovery Clock', ar: 'ساعة التعافي' },
  },
  postersSection: {
    title: { en: 'Bold tactile campaign posters (EN + Egyptian AR).', ar: 'بوسترات الحملة الجاهزة للطباعة والمشاركة.' },
    sub: {
      en: 'Print-ready high-resolution editions inspired by classic punchy public posters.',
      ar: 'تحميل مباشر بأعلى جودة في نسختين: إنجليزي وعامية مصرية لمدارسك وجامعتك.',
    },
    enTab: { en: 'English Editions (4)', ar: 'النسخ الإنجليزية (٤)' },
    arTab: { en: 'Egyptian Arabic Editions (4)', ar: 'النسخ المصرية (٤)' },
    pdfBtn: { en: 'Executive Showcase PDF', ar: 'تحميل الملف التنفيذي PDF' },
    voBtn: { en: 'Team Voiceover Kit', ar: 'ملف تسجيل صوت الفريق' },
    scanHint: { en: 'Scan to open live guide', ar: 'امسح الكود لفتح الموقع' },
  },
};

export const HERO_SIGNALS: HeroSignal[] = [
  {
    value: { en: '13.6%', ar: '١٣.٦٪' },
    caption: {
      en: 'Youth aged 13 to 15 in Egypt surveyed who already tried tobacco (WHO Profile)',
      ar: 'من الطلبة سن ١٣ لـ ١٥ سنة في مصر جربوا التبغ حسب مسح منظمة الصحة العالمية',
    },
  },
  {
    value: { en: '4 disguises', ar: '٤ أشكال مخادعة' },
    caption: {
      en: 'Cigarettes, shisha, sweet vapes, and home smoke broken down in plain words',
      ar: 'السجاير والشيشة والفيب وتدخين البيت مشروحين بلغة بسيطة للكل',
    },
  },
  {
    value: { en: '20 minutes', ar: '٢٠ دقيقة بس' },
    caption: {
      en: 'All it takes after quitting for pulse and blood pressure to calm down',
      ar: 'وقتها ضغطك ونبض قلبك بيبدأوا يهدوا ويرجعوا لطبيعتهم بعد ما تبطل',
    },
    accent: true,
  },
];

export const DRAG_SCENES: DragScene[] = [
  {
    id: 'cigarettes',
    tab: { en: 'Cigarettes', ar: 'السجاير' },
    headline: {
      en: 'Nicotine hooks the habit. Burned tobacco hurts lungs.',
      ar: 'النيكوتين بيشدّك.. بس الدخان المحروق هو اللي بيأذي رئتك.',
    },
    illusionTitle: { en: 'Feels like a quick stress break', ar: 'بتبان كأنها خمس دقايق هدوء' },
    illusionDesc: {
      en: 'A slim white stick with mild scent feels routine and harmless.',
      ar: 'سيجارة خفيفة بتدي إحساس سريع بالراحة والتعود اليومي.',
    },
    realityTitle: { en: '7,000+ burned smoke chemicals', ar: 'أكتر من ٧٠٠٠ مادة كيماوية محروقة' },
    realityDesc: {
      en: 'While nicotine keeps the brain craving, burning tobacco leaf sends tar and irritants straight down air sacs.',
      ar: 'النيكوتين يربط المخ بالعاده، والحرق نفسه بيبعت القطران والسموم لأنسجة الصدر.',
    },
    figure: { en: '7,000+', ar: '+٧٠٠٠ مادة' },
    figureCaption: { en: 'Smoke chemicals from burning leaf', ar: 'كيماويات خارجة من احتراق التبغ' },
    stageImage: '/art/stage-cigarettes.png',
    alt: { en: 'Clean cigarette illustration on sunlit ivory desk', ar: 'رسم توضيحي لسيجارة على مكتب مضيء' },
    pins: [
      { xPct: 68, yPct: 32, label: { en: 'Smoke chemicals injure airway lining', ar: 'دخان الحرق يجرح بطانة الصدر' }, tone: 'crimson' },
      { xPct: 72, yPct: 68, label: { en: 'Hot ash tip burns leaf & paper', ar: 'حرارة الطرف بتحرق الورق والتبغ' }, tone: 'amber' },
      { xPct: 62, yPct: 50, label: { en: 'Nicotine triggers the next craving loop', ar: 'النيكوتين بيطلب السيجارة الجاية' }, tone: 'blue' },
    ],
  },
  {
    id: 'shisha',
    tab: { en: 'Shisha', ar: 'الشيشة' },
    headline: {
      en: 'Cool blue water is never a filter.',
      ar: 'مية الشيشة بتبرّد الدخان.. مش بتفلتره.',
    },
    illusionTitle: { en: 'Bubbling water feels smooth', ar: 'بقبقة المية بتحسسك بنعومة' },
    illusionDesc: {
      en: 'Fruity apple flavor and cold glass make inhaling feel mild on the throat.',
      ar: 'طعم التفاح والمية الساقعة بيخلو النفس يبان خفيف على الزور.',
    },
    realityTitle: { en: 'Charcoal CO takes oxygen seats', ar: 'فحم الشيشة بيبعت أول أكسيد الكربون للدم' },
    realityDesc: {
      en: 'Water drops temperature only. A 60-minute charcoal bowl packs heavy carbon monoxide straight past your lungs.',
      ar: 'المية بتقلل الحرارة بس؛ القعدة ساعة قصاد الفحم بتدخل غاز أول أكسيد الكربون مباشرة.',
    },
    figure: { en: '45–60 min', ar: '٦٠ دقيقة' },
    figureCaption: { en: 'Single charcoal waterpipe sitting', ar: 'مدة قعدة حجر الشيشة الواحد' },
    stageImage: '/art/stage-shisha.png',
    alt: { en: 'Bright blue shisha waterpipe on sunny cafe table', ar: 'شيشة زجاج زرقاء على ترابيزة كافيه في الشمس' },
    pins: [
      { xPct: 72, yPct: 24, label: { en: 'Glowing charcoal pours carbon monoxide', ar: 'الفحم المولع بيطلع غاز سام للدم' }, tone: 'crimson' },
      { xPct: 70, yPct: 50, label: { en: 'Gas passes straight up the cold glass stem', ar: 'السموم بتعدي من غير ما تقف' }, tone: 'amber' },
      { xPct: 72, yPct: 76, label: { en: 'Water only cools heat, zero filtration', ar: 'المية للتبريد فقط مش للفلترة' }, tone: 'blue' },
    ],
  },
  {
    id: 'vape',
    tab: { en: 'Vapes', ar: 'الفيب' },
    headline: {
      en: 'Sweet fruit scent masks heated oily droplets.',
      ar: 'طعم الفاكهة بيخبي رذاذ متسخّن ونيكوتين.',
    },
    illusionTitle: { en: 'Tastes like mango & smells friendly', ar: 'طعم مانجو ونعناع وريحة مقبولة' },
    illusionDesc: {
      en: 'Colorful pods skip ash and smoke odor, feeling almost like scented air.',
      ar: 'أجهزة ملونة من غير رماد ولا ريحة سجاير، فبتحس كأنها بخار بسيط.',
    },
    realityTitle: { en: 'Fine chemical mist + steep nicotine', ar: 'رذاذ زيوت وكيماويات دقيقة + نيكوتين' },
    realityDesc: {
      en: 'Fewer tar toxins than burning paper, yet heated e-liquid leaves ultra-fine droplets deep in airways.',
      ar: 'أيوه أقل قطرانا من السيجارة، بس السائل المتسخن بيوصل رذاذ دقيق ونيكوتين سريع الإدمان.',
    },
    figure: { en: 'Not steam', ar: 'مش بخار مية' },
    figureCaption: { en: 'Heated chemical mist + nicotine', ar: 'رذاذ متسخن محمل بالنيكوتين' },
    stageImage: '/art/stage-vape.png',
    alt: { en: 'Pastel mango mint vape pod illustration', ar: 'رسم لجهاز فيب بألوان مانجو ونعناع' },
    pins: [
      { xPct: 68, yPct: 30, label: { en: 'No throat sting invites deeper puffs', ar: 'مفيش حرقان فالنفس بيزيد' }, tone: 'amber' },
      { xPct: 72, yPct: 50, label: { en: 'Micro-droplets reach tiny lung sacs', ar: 'قطرات دقيقة بتنزل آخر الصدر' }, tone: 'crimson' },
      { xPct: 70, yPct: 72, label: { en: 'Sweet mango flavorings heat into irritants', ar: 'نكهات الفاكهة لما تسخن بتهيج الصدر' }, tone: 'blue' },
    ],
  },
  {
    id: 'home',
    tab: { en: 'Home Air', ar: 'هواء البيت' },
    headline: {
      en: 'Open windows never lock smoke outside.',
      ar: 'الشباك المفتوح مش بيحمي الصالة والأولاد.',
    },
    illusionTitle: { en: 'Standing by the balcony seems polite', ar: 'الوقوف عند البلكونة بيبان حل مؤدب' },
    illusionDesc: {
      en: 'Cracking glass wide open feels like outdoor wind carries everything away.',
      ar: 'ناس كتير فاكرة إن الشباك المفتوح بيسحب الدخان لبره تماما.',
    },
    realityTitle: { en: 'Particles drift onto sofas & baby toys', ar: 'الدخان بيرجع على الكنب ولعب الأطفال' },
    realityDesc: {
      en: 'Breeze loops thin smoke back inside where residues settle on fabrics near pregnant women and kids.',
      ar: 'تيار الهوا بيرد الدخان تاني ويلزق في الستاير والفرش جنب الحوامل والأطفال.',
    },
    figure: { en: '100% free', ar: '١٠٠٪ نضيف' },
    figureCaption: { en: 'Only safe indoor home standard', ar: 'ده الأمان الوحيد لأي بيت' },
    stageImage: '/art/stage-home.png',
    alt: { en: 'Sunny modern apartment living room with open balcony window', ar: 'صالة شقة مصرية شمسية جنب بلكونة مفتوحة' },
    pins: [
      { xPct: 68, yPct: 30, label: { en: 'Window breeze swirls smoke right back in', ar: 'الهوا بيرجع الدخان لجوه الصالة' }, tone: 'crimson' },
      { xPct: 74, yPct: 54, label: { en: 'Sofa & curtains trap lingering residue', ar: 'الكنب والستاير بيشيلوا أثر الدخان' }, tone: 'amber' },
      { xPct: 68, yPct: 76, label: { en: 'Only clean indoor rules shield little lungs', ar: 'البيت الخالي من الدخان بيحمي صدر الطفل' }, tone: 'blue' },
    ],
  },
];

export const TRAP_SCENARIOS: TrapScenario[] = [
  {
    id: 't1',
    situation: { en: 'Cafe night with friends', ar: 'قعدة قهوة مع صحابك' },
    claim: {
      en: '"Blue water inside a shisha filters out the dangerous charcoal gases."',
      ar: '"مية الشيشة بتفلتر كل غازات الفحم قبل ما توصلك."',
    },
    isFact: false,
    verdict: {
      en: 'Myth! Water only cools smoke temperature so your throat misses the warning sting. Carbon monoxide shoots right through.',
      ar: 'خرافة! المية بتبرد الدخان بس، لكن أول أكسيد الكربون وباقي المواد بتعدي وتوصل للدم عادي.',
    },
  },
  {
    id: 't2',
    situation: { en: 'Mango disposable pod', ar: 'جهاز فيب بطعم مانجو' },
    claim: {
      en: '"Vapes skip burning paper tar, so they carry fewer burned chemicals than cigarettes, yet still are not clean water vapor."',
      ar: '"الفيب مفهوش حرق ورق وقطران السجاير، بس برضه مش بخار مية آمن ومليان رذاذ ونيكوتين."',
    },
    isFact: true,
    verdict: {
      en: 'Fact! Fewer tar chemicals than cigarettes, yes, but still heated liquid droplets and addictive nicotine.',
      ar: 'حقيقة! أقل في نواتج الحرق من السجاير لكنه رذاذ متسخّن وبيسبب إدمان، ومش بخار مية.',
    },
  },
  {
    id: 't3',
    situation: { en: 'Balcony door cracked open', ar: 'سجاير عند شباك المطبخ أو البلكونة' },
    claim: {
      en: '"Smoking near an open living room window keeps children and pregnant mothers safe indoors."',
      ar: '"لو دخنت جنب الشباك المفتوح فالأطفال والحوامل في الصالة في أمان."',
    },
    isFact: false,
    verdict: {
      en: 'Myth! Indoor air currents pull smoke straight back onto curtains, sofas, and clothes.',
      ar: 'خرافة! الهوا بيرد الدخان لجوه وتاني يوم الأطفال بيتنفسوا البواقي من الكنب والسجاد.',
    },
  },
  {
    id: 't4',
    situation: { en: 'Sorting out the cigarette', ar: 'فهم مكونات السيجارة' },
    claim: {
      en: '"Nicotine is mainly what keeps you hooked; burned smoke tar and gases are what harm lungs most."',
      ar: '"النيكوتين هو اللي بيعمل الإدمان، إنما القطران وغازات الاحتراق هما السبب الأساسي في أذى الرئة."',
    },
    isFact: true,
    verdict: {
      en: 'Fact! Keeping those two roles straight clears up half the confusion around tobacco.',
      ar: 'حقيقة! التفريق ده مهم عشان نفهم ليه البدائل اللي فيها نيكوتين أو حرق كل واحد ليه خطره.',
    },
  },
  {
    id: 't5',
    situation: { en: 'Deciding after 5 years', ar: 'تفكير بعد سنين تدخين' },
    claim: {
      en: '"Once someone has smoked for five years, stopping today barely changes anything for years."',
      ar: '"اللي بيدخن بقاله ٥ سنين، لو بطل النهاردة جسمه مش هيحس بفرق غير بعد سنين."',
    },
    isFact: false,
    verdict: {
      en: 'Myth! Pulse drops within 20 minutes, oxygen clears in half a day, and heart strain drops 50% within 1 year.',
      ar: 'خرافة! بعد ٢٠ دقيقة نبضك بيهدى، خلال يوم الأكسجين يتظبط، وبعد سنة خطر القلب بيقل للنص.',
    },
  },
];

export const PUZZLE_SWAPS: PuzzleSwap[] = [
  {
    id: 'p1',
    title: { en: 'Put out burning sticks', ar: 'تبطيل السجاير المحروقة' },
    swapPrompt: { en: 'Stop sending tar particles into left upper airways.', ar: 'وقف دخول القطران لبطانة الصدر العليا.' },
    unlockedGain: { en: 'Upper Airways Clear', ar: 'الشعب الهوائية العليا نضفت' },
  },
  {
    id: 'p2',
    title: { en: 'Skip charcoal shisha', ar: 'سيب شيشة الفحم' },
    swapPrompt: { en: 'Let red blood cells carry oxygen instead of carbon monoxide.', ar: 'خلّي كرات الدم تشيل أكسجين بدل غاز الفحم.' },
    unlockedGain: { en: 'Full Oxygen Flow Restored', ar: 'تدفّق الأكسجين رجع طبيعي' },
  },
  {
    id: 'p3',
    title: { en: 'Drop sweet nicotine pods', ar: 'ودّع بودات النيكوتين' },
    swapPrompt: { en: 'Free tiny deep lung sacs from sticky oily mist.', ar: 'حرّر الحويصلات الدقيقة من الرذاذ اللزج.' },
    unlockedGain: { en: 'Deep Air Sacs Open', ar: 'الحويصلات الهوائية فتحت بنضافة' },
  },
  {
    id: 'p4',
    title: { en: 'Declare 100% home clean air', ar: 'بيت خالي من الدخان ١٠٠٪' },
    swapPrompt: { en: 'Shield living room sofas, babies, and morning light.', ar: 'احمي الأطفال والبيت وهوا الصبح من التدخين السلبي.' },
    unlockedGain: { en: 'Family Shield Complete', ar: 'درع البيت والعيلة اكتمل' },
  },
];

export const HABIT_PRESETS: HabitPreset[] = [
  {
    id: 'cigs',
    label: { en: 'Daily cigarettes', ar: 'سجاير كل يوم' },
    unitLabel: { en: 'cigarettes / day', ar: 'سيجارة في اليوم' },
    min: 1,
    max: 30,
    defaultVal: 10,
    step: 1,
    unitCostEgp: 4.5,
    minutesPerUnit: 6,
  },
  {
    id: 'shisha',
    label: { en: 'Weekly shisha', ar: 'شيشة في الأسبوع' },
    unitLabel: { en: 'sessions / week', ar: 'قعدة في الأسبوع' },
    min: 1,
    max: 14,
    defaultVal: 3,
    step: 1,
    unitCostEgp: 95,
    minutesPerUnit: 50,
  },
  {
    id: 'vape',
    label: { en: 'Monthly vape pods', ar: 'بودات فيب في الشهر' },
    unitLabel: { en: 'pods / month', ar: 'جهاز أو بود في الشهر' },
    min: 1,
    max: 15,
    defaultVal: 4,
    step: 1,
    unitCostEgp: 380,
    minutesPerUnit: 95,
  },
];

export const EGP_GOALS: EgpGoal[] = [
  { thresholdEgp: 2500, label: { en: 'Running shoes', ar: 'كوتشي جري ممتاز' } },
  { thresholdEgp: 6500, label: { en: '1-year gym membership', ar: 'اشتراك جيم سنة كاملة' } },
  { thresholdEgp: 14000, label: { en: 'Dahab weekend trip', ar: 'سفرية دهب أخر حلاوة' } },
  { thresholdEgp: 26000, label: { en: 'New smartphone', ar: 'موبايل جديد بالكرتونة' } },
];

export const RECOVERY_TICKS: RecoveryTick[] = [
  {
    time: { en: '20 min', ar: '٢٠ دقيقة' },
    shortLabel: { en: '20m', ar: '٢٠د' },
    progressPct: 16,
    headline: { en: 'Heart rate and blood pressure calm down.', ar: 'ضربات القلب والضغط بيبدأوا يهدوا.' },
    detail: { en: 'Stimulant pressure leaves vessels right away so circulation softens.', ar: 'تأثير الشدّ بيقل فالأوعية الدموية بترتاح فورا.' },
  },
  {
    time: { en: '12 hours', ar: '١٢ ساعة' },
    shortLabel: { en: '12h', ar: '١٢س' },
    progressPct: 33,
    headline: { en: 'Carbon monoxide drops back to normal.', ar: 'أول أكسيد الكربون في الدم بينزل للنص والطبيعي.' },
    detail: { en: 'Red blood cells pick up clean oxygen again for energy and focus.', ar: 'دمّك بيرجع يشيل أكسجين نضيف لعضلاتك وتركيزك.' },
  },
  {
    time: { en: '48 hours', ar: '٤٨ ساعة' },
    shortLabel: { en: '48h', ar: '٤٨س' },
    progressPct: 50,
    headline: { en: 'Taste and morning smell wake back up.', ar: 'الطعم والشم بيرجعوا ينوّروا من جديد.' },
    detail: { en: 'Everyday coffee, fresh fruit, and clean air suddenly taste sharper.', ar: 'الأكل والشرب وهوا الصبح طعمهم وريحتهم بيرجعوا أقوى.' },
  },
  {
    time: { en: '2 weeks', ar: 'أسبوعين' },
    shortLabel: { en: '2w', ar: 'أسبوعين' },
    progressPct: 67,
    headline: { en: 'Climbing stairs feels noticeably lighter.', ar: 'طلوع السلم والمشي بيبقوا أخف بكتير.' },
    detail: { en: 'Steady lung stamina returns without feeling winded halfway.', ar: 'نَفَسك يطول في المشي واللعب من غير نهجان.' },
  },
  {
    time: { en: '3 months', ar: '٣ شهور' },
    shortLabel: { en: '3m', ar: '٣ شهور' },
    progressPct: 84,
    headline: { en: 'Morning cough eases down sharply.', ar: 'كحّة الصبح بتقل والبلغم يصفّي.' },
    detail: { en: 'Tiny airway sweepers heal enough to clean dust naturally again.', ar: 'بطانة الصدر بتنضف نفسها بنفسها طبيعي تاني.' },
  },
  {
    time: { en: '1 year', ar: 'سنة كاملة' },
    shortLabel: { en: '1y', ar: 'سنة' },
    progressPct: 100,
    headline: { en: 'Long-term heart strain cuts down by half.', ar: 'خطر أمراض القلب بيقل للنص مقارنة بالمدخّن.' },
    detail: { en: 'One clean year pays back decades of easier morning breath.', ar: 'سنة واحدة نضيفة بتحميك وبتفرق في صحتك لسنين قدام.' },
  },
];

export const POSTER_CARDS: PosterCard[] = [
  {
    id: 'poster-cigarettes-en',
    lang: 'en',
    title: { en: 'Your Breath. Your Choice.', ar: 'نفسك اختيارك (إنجليزي)' },
    caption: { en: 'Split lungs paper collage separating addiction from burned smoke.', ar: 'بوستر الرئة المنقسمة باللغة الإنجليزية.' },
    image: '/posters/poster-cigarettes-en.png',
    alt: { en: 'Tactile smoking awareness poster with split blooming vs ash lung', ar: 'بوستر توعوي عن أضرار السجاير' },
  },
  {
    id: 'poster-shisha-en',
    lang: 'en',
    title: { en: 'Cool Water. Same Smoke.', ar: 'المية بتبرد بس (إنجليزي)' },
    caption: { en: 'Blue shisha chamber showing charcoal smoke untouched by water.', ar: 'بوستر الشيشة والمية الباردة بالإنجليزية.' },
    image: '/posters/poster-shisha-en.png',
    alt: { en: 'Tactile poster showing blue glass shisha with red charcoal smoke rising', ar: 'بوستر عن حقيقة مية الشيشة' },
  },
  {
    id: 'poster-vape-en',
    lang: 'en',
    title: { en: 'Sweet Cloud. Heated Mist.', ar: 'طعم فاكهة مش بخار (إنجليزي)' },
    caption: { en: 'Mango pod turning sweet slices into amber chemical droplets.', ar: 'بوستر الفيب ورذاذ الكيماويات بالإنجليزية.' },
    image: '/posters/poster-vape-en.png',
    alt: { en: 'Tactile vape poster showing fruit slices morphing into oil droplets', ar: 'بوستر الفيب والنيكوتين بالإنجليزية' },
  },
  {
    id: 'poster-home-en',
    lang: 'en',
    title: { en: 'Open Windows Never Clear It.', ar: 'شباك البيت مش بيحمي (إنجليزي)' },
    caption: { en: 'Protective home clean-air dome keeping families smoke-free.', ar: 'بوستر حماية البيت والأطفال بالإنجليزية.' },
    image: '/posters/poster-home-en.png',
    alt: { en: 'Tactile poster protecting family living room with clean air dome', ar: 'بوستر البيت الخالي من الدخان بالإنجليزية' },
  },
  {
    id: 'poster-cigarettes-ar',
    lang: 'ar',
    title: { en: 'نَفَسك.. اختيارك انت.', ar: 'نَفَسك.. اختيارك انت.' },
    caption: { en: 'النيكوتين بيشدّك، بس الدخان المحروق هو اللي بيأذي الرئة.', ar: 'النيكوتين بيشدّك للتعود، بس الدخان المحروق هو اللي بيأذي رئتك.' },
    image: '/posters/poster-cigarettes-ar.png',
    alt: { en: 'Egyptian Arabic cigarette awareness poster', ar: 'بوستر مصري عن السجاير' },
  },
  {
    id: 'poster-shisha-ar',
    lang: 'ar',
    title: { en: 'المية بتبرّد.. مش بتفلتر.', ar: 'المية بتبرّد.. مش بتفلتر.' },
    caption: { en: 'دخان الشيشة يبان ناعم، بس الفحم بيبعت أول أكسيد الكربون للدم.', ar: 'دخان الشيشة بيبان ناعم، بس الفحم لسه بيبعت أول أكسيد الكربون لدمّك.' },
    image: '/posters/poster-shisha-ar.png',
    alt: { en: 'Egyptian Arabic shisha awareness poster', ar: 'بوستر مصري عن الشيشة' },
  },
  {
    id: 'poster-vape-ar',
    lang: 'ar',
    title: { en: 'طعم فاكهة.. مش بخار مية.', ar: 'طعم فاكهة.. مش بخار مية.' },
    caption: { en: 'سحابة الفاكهة رذاذ كيماويات متسخّن مع نيكوتين بيعلق الصدر.', ar: 'الفيب أقل قطرانا من السجاير، بس رذاذ كيماويات ونيكوتين بيعلّق الصدر.' },
    image: '/posters/poster-vape-ar.png',
    alt: { en: 'Egyptian Arabic vape awareness poster', ar: 'بوستر مصري عن الفيب' },
  },
  {
    id: 'poster-home-ar',
    lang: 'ar',
    title: { en: 'الشباك المفتوح مش بيحمي البيت.', ar: 'الشباك المفتوح مش بيحمي البيت.' },
    caption: { en: 'هوا نضيف ١٠٠٪ لأمك وطفلك جوه البيت.', ar: 'الدخان بيرجع على الستاير واللعب.. الأمان الوحيد بيت خالي من الدخان.' },
    image: '/posters/poster-home-ar.png',
    alt: { en: 'Egyptian Arabic smoke-free home poster', ar: 'بوستر مصري لحماية البيت والأطفال' },
  },
];
