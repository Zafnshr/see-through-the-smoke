export interface HeroSignal {
  value: string;
  caption: string;
  accent?: boolean;
}

export interface DisguiseChapter {
  id: string;
  label: string;
  headline: string;
  summary: string;
  takeaway: string;
  factFigure: string;
  factCaption: string;
  image: string;
  alt: string;
}

export interface HabitPreset {
  id: string;
  label: string;
  unitLabel: string;
  min: number;
  max: number;
  defaultVal: number;
  step: number;
  unitCostEgp: number;
  smokeMinutesPerUnit: number;
  keyInsight: string;
}

export interface RecoveryStep {
  time: string;
  headline: string;
  detail: string;
}

export interface MythItem {
  myth: string;
  truth: string;
}

export interface PosterAsset {
  id: string;
  title: string;
  caption: string;
  image: string;
  alt: string;
}

export const HERO_SIGNALS: HeroSignal[] = [
  {
    value: '13.6%',
    caption: 'Youth aged 13 to 15 surveyed in Egypt who had already tried tobacco (WHO Egypt Profile)',
  },
  {
    value: '4 common forms',
    caption: 'Cigarettes, shisha, sweet vapes, and indoor secondhand air covered plainly',
  },
  {
    value: '20 minutes',
    caption: 'Time it takes for pulse and blood pressure to begin settling after quitting',
    accent: true,
  },
];

export const DISGUISES: DisguiseChapter[] = [
  {
    id: 'cigarette',
    label: 'Cigarettes',
    headline: 'Burned leaf harms. Nicotine hooks.',
    summary:
      'People often treat nicotine as the whole danger. In reality, nicotine keeps the craving coming back, while burning paper and tobacco leaf releases tar and irritating gases into delicate air sacs.',
    takeaway: 'Every unlit day keeps thousands of burned smoke particles out of sensitive airways.',
    factFigure: '7,000+',
    factCaption: 'Chemicals carried in burned tobacco smoke',
    image: '/art/disguise-cigarette.png',
    alt: 'Burnt cigarette resting on bright stone with curling amber smoke in sunlight',
  },
  {
    id: 'shisha',
    label: 'Shisha',
    headline: 'Cool water softens heat, not toxins.',
    summary:
      'Bubbling smoke through blue glass cools it enough to calm the cough reflex. Because the smoke feels gentle, people inhale deeper for 45 to 60 minutes while glowing charcoal pours carbon monoxide into the bloodstream.',
    takeaway: 'Water lowers temperature only: it never strains out charcoal gases.',
    factFigure: '45 to 60 min',
    factCaption: 'Typical length of one continuous charcoal waterpipe session',
    image: '/art/disguise-shisha.png',
    alt: 'Sunlit crystal waterpipe chamber with blue water and rising amber charcoal smoke',
  },
  {
    id: 'vape',
    label: 'Vapes',
    headline: 'Sweet flavors mask heated chemical mist.',
    summary:
      'Vapes skip burning paper, so they carry fewer tar byproducts than paper cigarettes. Still, fruit-scented clouds are heated liquid turned into ultra-fine chemical droplets mixed with strong nicotine, never safe water vapor.',
    takeaway: 'Distinct from cigarettes, yet built to hook young lungs without harshness.',
    factFigure: 'Not water',
    factCaption: 'Heated oily liquid droplets carrying nicotine and flavorings',
    image: '/art/disguise-vape.png',
    alt: 'Matte pastel e-cigarette pod emitting bright sunlit microscopic mango droplets',
  },
  {
    id: 'home',
    label: 'Indoor air',
    headline: 'Open windows never clear the room.',
    summary:
      'Smoking by a window or cracked balcony door lets thin smoke curl straight back inside. Fine particles cling to curtains, sofa fabric, and clothes for hours, reaching children and pregnant women who never touched a lighter.',
    takeaway: 'Only 100% smoke-free indoor rules keep babies and families out of reach.',
    factFigure: '100% clear',
    factCaption: 'The only household standard that removes passive smoke indoors',
    image: '/art/disguise-home.png',
    alt: 'Sunlit apartment living room window ajar over wooden toy car and morning mug',
  },
];

export const HABIT_PRESETS: HabitPreset[] = [
  {
    id: 'cigs',
    label: 'Daily cigarettes',
    unitLabel: 'cigarettes per day',
    min: 1,
    max: 30,
    defaultVal: 10,
    step: 1,
    unitCostEgp: 4.5,
    smokeMinutesPerUnit: 6,
    keyInsight: 'Every cigarette adds repeated heat and tar hits to the small airways throughout the day.',
  },
  {
    id: 'shisha',
    label: 'Weekly shisha sessions',
    unitLabel: 'sessions per week',
    min: 1,
    max: 14,
    defaultVal: 3,
    step: 1,
    unitCostEgp: 95,
    smokeMinutesPerUnit: 50,
    keyInsight: 'Long charcoal sessions expose you to high carbon monoxide loads across an entire hour.',
  },
  {
    id: 'vape',
    label: 'Monthly vape pods',
    unitLabel: 'pods per month',
    min: 1,
    max: 15,
    defaultVal: 4,
    step: 1,
    unitCostEgp: 380,
    smokeMinutesPerUnit: 95,
    keyInsight: 'Sweet pods remove throat warning signals so frequent puffing quietly builds steep daily nicotine.',
  },
];

export const RECOVERY_STEPS: RecoveryStep[] = [
  {
    time: '20 minutes',
    headline: 'Pulse and blood pressure calm down.',
    detail: 'Once the stimulant boost clears, blood vessels relax and heart strain begins to ease right away.',
  },
  {
    time: '12 hours',
    headline: 'Oxygen moves freely again.',
    detail: 'Excess carbon monoxide clears out of red blood cells so everyday oxygen returns to muscles and brain.',
  },
  {
    time: '48 hours',
    headline: 'Taste and smell wake up.',
    detail: 'Nerve endings around your nose and tongue stop sitting under warm smoke film and notice morning air.',
  },
  {
    time: '2 to 12 weeks',
    headline: 'Walking up stairs feels lighter.',
    detail: 'Circulation steadies and quiet breathing stamina improves noticeably during sports or daily errands.',
  },
  {
    time: '1 to 9 months',
    headline: 'Tiny airway sweepers recover.',
    detail: 'Morning coughing fades as delicate airway linings clear trapped dust on their own again.',
  },
  {
    time: '1 year',
    headline: 'Long-term heart strain drops by half.',
    detail: 'Twelve smoke-free months bring major protection compared with continuing to burn tobacco.',
  },
];

export const MYTH_ITEMS: MythItem[] = [
  {
    myth: '"Water filters out the bad parts of shisha smoke."',
    truth: 'Water cools smoke enough to silence your cough reflex. Toxic carbon monoxide and fine charcoal droplets pass right through the glass into blood.',
  },
  {
    myth: '"A mango or mint vape cloud is basically harmless steam."',
    truth: 'What rises from heated liquid is an ultra-fine mist of chemical droplets and nicotine, not clean steam from a kettle.',
  },
  {
    myth: '"Cracking a kitchen window or standing on the balcony keeps babies safe."',
    truth: 'Air currents pull smoke straight back over curtains and furniture, leaving lingering residue where kids crawl and sleep.',
  },
  {
    myth: '"Nicotine itself is what causes lung cancer."',
    truth: 'Nicotine creates the urge that makes stopping hard. Burning tobacco tar and smoke chemicals drive most cancer and breathing damage.',
  },
  {
    myth: '"If someone smoked for years, stopping now changes nothing."',
    truth: 'Heart rate drops within twenty minutes of a final smoke, oxygen clears within a day, and long-term heart strain halves within one year.',
  },
];

export const POSTER_KIT: PosterAsset[] = [
  {
    id: 'poster-cigarettes',
    title: 'Burned Smoke Hurts',
    caption: 'Print-ready poster separating nicotine dependence from burned tobacco toxins.',
    image: '/posters/poster-cigarettes.png',
    alt: 'Editorial poster showing burning cigarette smoke transforming into blue clear breath',
  },
  {
    id: 'poster-shisha',
    title: 'Water Is Not a Filter',
    caption: 'Clear public reminder for cafes and homes on charcoal shisha carbon monoxide.',
    image: '/posters/poster-shisha.png',
    alt: 'Editorial poster showing amber smoke passing straight through cobalt shisha water',
  },
  {
    id: 'poster-home',
    title: 'Smoke-Free Living Rooms',
    caption: 'Family awareness poster protecting pregnancy and childhood indoor air.',
    image: '/posters/poster-home.png',
    alt: 'Editorial poster showing sunlit apartment window and wooden toy in clean indoor light',
  },
];
