import type { LungMyth } from './types';

export const LUNG_MYTHS: LungMyth[] = [
  {
    id: 'myth-shisha-water',
    segmentIndex: 0,
    lobeLabel: { en: 'Right Upper Lobe', ar: 'الفص العلوي الأيمن' },
    mythStatement: {
      en: '“Passing shisha smoke through water filters out carbon monoxide and toxic chemicals.”',
      ar: '«ميّة الشيشة بتفلتر الدخان وتشيل أول أكسيد الكربون والمواد الضارة قبل ما تدخل الصدر.»',
    },
    options: {
      en: ['True — water traps most toxins', 'Myth — water cools smoke, does NOT filter CO or carcinogens', 'Only true for fruit-flavored molasses'],
      ar: ['صح — الميّة بتنقي معظم السموم', 'خرافة — الميّة بتبرّد الدخان بس، مش بتمنع CO ولا المسرطنات', 'صح بس مع المعسل الفواكه'],
    },
    correctIndex: 1,
    publicExplanation: {
      en: 'Correct! Water cools the smoke so it feels smoother, letting smokers inhale deeper—while charcoal CO and toxic compounds pass right through.',
      ar: 'مظبوط! الميّة بتبرّد الدخان فتخليك تسحب أعمق من غير ما تحس بحرقة، لكن غاز الفحم (CO) والسموم بتعدي من الفقاعات على صدرك.',
    },
    medicalExplanation: {
      en: 'Correct! Charcoal-generated CO is poorly water-soluble and enters alveolar capillary blood, raising COHb (200–250× Hb affinity vs. O2) across prolonged 45–60 min sessions (CDC, 2024).',
      ar: 'صحيح! أول أكسيد الكربون الناتج عن الفحم ضعيف الذوبان في الماء، فيصل للدم ويرفع الـ Carboxyhemoglobin بألفة ٢٠٠–٢٥٠ ضعفاً مقارنة بالأكسجين.',
    },
  },
  {
    id: 'myth-vape-vapor',
    segmentIndex: 1,
    lobeLabel: { en: 'Right Middle Lobe', ar: 'الفص الأوسط الأيمن' },
    mythStatement: {
      en: '“E-cigarette clouds are basically harmless flavored water vapor.”',
      ar: '«سحابة الفيب عبارة عن بخار ميّة بنكهات ومفيش منها قلق.»',
    },
    options: {
      en: ['Myth — it is a chemical aerosol with particles, VOCs & often nicotine', 'True — no tobacco means pure steam', 'True if the pod says 0% tar'],
      ar: ['خرافة — ده هباء كيميائي فيه جسيمات دقيقة ومركبات متطايرة وغالباً نيكوتين', 'صح — مفيش تبغ يبقى بخار ميّة نقي', 'صح لو مكتوب 0% قطران'],
    },
    correctIndex: 0,
    publicExplanation: {
      en: 'Correct! Vapes heat liquid into an aerosol (ultrafine droplets, flavoring chemicals, trace metals, and usually nicotine)—never pure water steam.',
      ar: 'صح! الفيب بيسخن سائل يحوله لرذاذ كيميائي فيه جسيمات دقيقة ومركبات متطايرة وغالباً نيكوتين مركز—مش بخار ميّة خالص.',
    },
    medicalExplanation: {
      en: 'Correct! Heated PG/VG and flavoring agents form ultrafine aerosol droplets, carbonyls (acrolein/formaldehyde), and trace coil metals. It differs from combustible smoke yet is NOT harmless (CDC, 2024).',
      ar: 'صحيح! تسخين PG/VG يولّد هباءً دقيقاً ومركبات كربونيل وآثار معادن، مما يسبب تهيّجاً قصبياً واضطراب البالعات السنخية رغم اختلافه عن السجائر.',
    },
  },
  {
    id: 'myth-nicotine-cancer',
    segmentIndex: 2,
    lobeLabel: { en: 'Right Lower Lobe', ar: 'الفص السفلي الأيمن' },
    mythStatement: {
      en: '“Nicotine itself is the primary substance that causes lung cancer in smokers.”',
      ar: '«النيكوتين نفسه هو المادة الأساسية اللي بتسبب سرطان الرئة في السجاير.»',
    },
    options: {
      en: ['True — nicotine directly mutates lung DNA', 'Myth — nicotine drives addiction; combustion tar & carcinogens drive most cancer risk', 'True — only in menthol cigarettes'],
      ar: ['صح — النيكوتين نفسه المادة المسرطنة الرئيسية', 'خرافة — النيكوتين مسبّب الإدمان، ونواتج الاحتراق هي المصدر الرئيسي للمسرطنات', 'صح في السجاير النعناع فقط'],
    },
    correctIndex: 1,
    publicExplanation: {
      en: 'Spot on! Nicotine is what keeps you hooked, while the thousands of combustion chemicals in burnt smoke cause most of the cancer and lung destruction.',
      ar: 'دقة علمية ممتازة! النيكوتين هو اللي بيحبسك في الإدمان، لكن آلاف المواد اللي بتطلع من حرق التبغ والورق هي اللي بتسبب معظم السرطان وتلف الرئة.',
    },
    medicalExplanation: {
      en: 'Exact pharmacology! Nicotine mediates dependence via α4β2 nAChRs; combustion PAHs, NNK, and aldehydes drive DNA adducts and COPD/carcinogenesis—which is why NRT is clinically safe for cessation.',
      ar: 'تمييز فارماكولوجي دقيق! النيكوتين يعمل على α4β2 nAChRs للإدمان، بينما مسرطنات الاحتراق (PAHs, NNK) تسبب الطفرات، ولهذا تُعد بدائل النيكوتين (NRT) آمنة علاجياً.',
    },
  },
  {
    id: 'myth-light-cigs',
    segmentIndex: 3,
    lobeLabel: { en: 'Left Upper Lobe', ar: 'الفص العلوي الأيسر' },
    mythStatement: {
      en: '“Switching to ‘light’ or ultra-slim cigarettes cuts lung damage in half.”',
      ar: '«التحويل للسجاير اللايت أو السليم بيقلل ضرر الرئة للنص.»',
    },
    options: {
      en: ['True — machine tests prove lower tar intake', 'Myth — smokers take deeper puffs & block vent holes to reach their nicotine level', 'True if smoked only after meals'],
      ar: ['صح — أجهزة القياس بتطلع قطران أقل', 'خرافة — المدخن بيسحب نفس أعمق لا إرادياً عشان يعوّض جرعة النيكوتين', 'صح لو بعد الأكل بس'],
    },
    correctIndex: 1,
    publicExplanation: {
      en: 'Right! Compensatory puffing means your lungs absorb virtually the same toxic load while thinking you are "playing it safe."',
      ar: 'برافو! السحبة الأعمق والأطول (Compensatory puffing) بتوصّل نفس كمية السموم لرئتك وأنت فاكر نفسك في الأمان.',
    },
    medicalExplanation: {
      en: 'Correct! Compensatory inhalation and filter-vent occlusion maintain blood nicotine titration, delivering comparable toxicant exposure to distal airways and alveoli.',
      ar: 'صحيح! سلوك التعويض اللاإرادي (Compensatory puffing) يحافظ على مستوى النيكوتين بالدم فينقل نفس عبء السموم للحويصلات.',
    },
  },
  {
    id: 'myth-balcony-passive',
    segmentIndex: 4,
    lobeLabel: { en: 'Lingula Segment', ar: 'اللسين الرئوي (Lingula)' },
    mythStatement: {
      en: '“Smoking near an open window or turning on a fan protects pregnant women and toddlers indoors.”',
      ar: '«التدخين جنب الشباك المفتوح أو تحت الشفاط بيحمي الأم الحامل والأطفال في البيت.»',
    },
    options: {
      en: ['True — airflow removes 100% of smoke', 'Myth — smoke drifts indoors & thirdhand residue lingers on fabrics/skin', 'True only for vapes'],
      ar: ['صح — التهوية بتطرد ١٠٠٪ من الدخان', 'خرافة — الدخان بيرتد للداخل وبقاياه بتلزق في المفروشات والهدوم', 'صح للفيب فقط'],
    },
    correctIndex: 1,
    publicExplanation: {
      en: 'Correct! Air currents pull smoke right back indoors, and invisible residues stick to furniture and clothes where babies crawl. Only 100% smoke-free indoor air protects them.',
      ar: 'صح! تيار الهوا بيرجّع الدخان جوه الشقة وبقاياه بتفضل على الكنب والهدوم. الحماية الحقيقية هي بيت خالي ١٠٠٪ من الدخان.',
    },
    medicalExplanation: {
      en: 'Correct! Secondhand CO/nicotine endanger placental oxygenation and pediatric airways, while thirdhand surface nitrosamines persist on dust and textiles.',
      ar: 'صحيح! الدخان الجانبي يهدد أكسجة المشيمة ومجاري تنفس الأطفال، كما تترسب بقايا النيكوتين (Thirdhand smoke) مكونة مواد مسرطنة على الأسطح.',
    },
  },
  {
    id: 'myth-stress-relief',
    segmentIndex: 5,
    lobeLabel: { en: 'Left Lower Lobe', ar: 'الفص السفلي الأيسر' },
    mythStatement: {
      en: '“Cigarettes or vapes actually cure anxiety and lower baseline stress.”',
      ar: '«السيجارة أو الفيب بتعالج التوتر وبتهدي الأعصاب فعلاً.»',
    },
    options: {
      en: ['Myth — nicotine only relieves the withdrawal irritability it created 1 hour earlier', 'True — nicotine permanently calms cortisol', 'True for shisha sessions'],
      ar: ['خرافة — النيكوتين بس بيسكّن أعراض الانسحاب والتوتر اللي هو نفسه سببها قبلها بساعة', 'صح — النيكوتين بيخفض التوتر بشكل دائم', 'صح في الشيشة بس'],
    },
    correctIndex: 0,
    publicExplanation: {
      en: 'Nailed it! That "relief" feeling is just pausing the restlessness caused by nicotine dropping in your blood—creating a trap, not stress relief.',
      ar: 'ده الفخ بعينه! الإحساس بالراحة وقت السحبة هو مجرد تهدئة مؤقتة لعصبية نقص النيكوتين اللي الإدمان نفسه عملها.',
    },
    medicalExplanation: {
      en: 'Exact neurobiology! Falling plasma nicotine triggers nAChR-mediated withdrawal dysphoria; the next dose restores baseline temporarily, creating the negative-reinforcement Relief Loop.',
      ar: 'دقة عصبية! هبوط مستوى النيكوتين يسبب أعراض انسحاب وقلق، والجرعة التالية تعيد التوازن مؤقتاً (Negative reinforcement) فتخدع الدماغ بأنها تزيل التوتر.',
    },
  },
];
