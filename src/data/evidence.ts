export interface GroupMember {
  id: string;
  name: string;
  roleEn: string;
  roleAr: string;
}

export interface ClaimBoundary {
  topic: string;
  accurateFramingEn: string;
  avoidEn: string;
  accurateFramingAr: string;
}

export const COURSE_META = {
  universityEn: 'Ain Shams National University (NASU) — Faculty of Medicine',
  universityAr: 'جامعة عين شمس الأهلية — كلية الطب البشري',
  moduleEn: 'Respiratory System Module (RS) — Smoking Awareness Assignment',
  moduleAr: 'موديول الجهاز التنفسي — مشروع التوعية بمخاطر التدخين',
  coordinatorEn: 'Dr. Esraa Mostafa Elnahas (Lecturer of Pharmacology & RS Module Coordinator)',
  coordinatorAr: 'د. إسراء مصطفى النحاس (مدرس الفارماكولوجي ومنسق موديول الجهاز التنفسي)',
  sessionEn: 'Recognition Session: Dr. Nayera — Tuesday, December 29, 2026',
  sessionAr: 'جلسة التكريم: د. نيرة — الثلاثاء ٢٩ ديسمبر ٢٠٢٦',
  deadlineEn: 'Submission Deadline: Thursday, December 17, 2026 (11:59 PM)',
  deadlineAr: 'آخر موعد للتسليم: الخميس ١٧ ديسمبر ٢٠٢٦ (١١:٥٩ مساءً)',
  groupLabelEn: 'Group 2 · Subgroup 6',
  groupLabelAr: 'المجموعة ٢ · المجموعة الفرعية ٦',
};

export const GROUP_ROSTER: GroupMember[] = [
  { id: '2520110031', name: 'John Farag Rashad Aziz Farag', roleEn: 'Scientific Lead & Dossier', roleAr: 'القيادة العلمية والملف البحثي' },
  { id: '2520110032', name: 'Omar Mostafa Ismail Radwan Aleraky', roleEn: 'Medical Mechanisms & QA', roleAr: 'الآليات الطبية ومراجعة الدقة' },
  { id: '2520110033', name: 'Abdelrahman Hani Zakaria Gomaa Elsayid', roleEn: 'Web Architecture & Hybrid Lead', roleAr: 'هندسة المنصة والنسخة التفاعلية' },
  { id: '2520110035', name: 'Montaha Mazhar Fayez Abdelwahab', roleEn: 'Bilingual Copy & Maternal/Child Focus', roleAr: 'المحتوى الثنائي وصحة الأم والطفل' },
  { id: '2520110036', name: 'Youssef Waleed Elsaeed Attia Ibrahim', roleEn: 'Interactive Anatomy & Visuals', roleAr: 'الرسوم التشريحية والتفاعلية' },
  { id: '2520110037', name: 'Ali Mohamed Idris Mohamed Abdelkarim', roleEn: 'Poster Kit & Print Design', roleAr: 'تصميم البوسترات والملف التنفيذي' },
  { id: '2520110038', name: 'Arwa Magdy Fikry Abdelsameaa Shatla', roleEn: 'Myth-Buster Puzzle & Pharmacology Review', roleAr: 'لغز تصحيح المفاهيم ومراجعة الفارماكولوجي' },
];

export const CLAIM_BOUNDARIES: ClaimBoundary[] = [
  {
    topic: 'Nicotine vs. Carcinogens',
    accurateFramingEn: 'Nicotine drives dependence via α4β2 nAChRs; combustion products (PAHs, nitrosamines, aldehydes) drive most carcinogenic & COPD burden.',
    avoidEn: 'Saying "nicotine causes lung cancer."',
    accurateFramingAr: 'النيكوتين هو سبب الإدمان عبر مستقبلات α4β2 nAChRs، بينما نواتج الاحتراق هي المصدر الأساسي للمواد المسرطنة وتدمير الشعب الهوائية.',
  },
  {
    topic: 'E-Cigarettes / Vapes',
    accurateFramingEn: 'Produces an aerosol (particles, nicotine, VOCs, trace metals depending on device/liquid)—NOT harmless water vapor. Long-term evidence is less mature than combustible tobacco.',
    avoidEn: 'Calling vape aerosol "water vapor" OR declaring vaping equal in risk to cigarettes.',
    accurateFramingAr: 'تنتج الفيب هباءً جوياً (aerosol) قد يحتوي على نيكوتين وجسيمات دقيقة ومركبات عضوية ومعادن—وليس بخار ماء آمناً، مع عدم مساواتها قطعياً بالسجائر.',
  },
  {
    topic: 'Shisha / Waterpipe',
    accurateFramingEn: 'Charcoal + tobacco heating produces high carbon monoxide (CO), nicotine, and toxic particulates; water does not filter out harmful gases or carcinogens.',
    avoidEn: 'Implying water filtration makes shisha safe or gentler.',
    accurateFramingAr: 'الفحم والتبغ في الشيشة ينتجان أول أكسيد الكربون بنسب مرتفعة، والماء لا يرشّح الغازات السامة أو المواد المسرطنة.',
  },
  {
    topic: 'Egypt Surveillance (GYTS / EFHS)',
    accurateFramingEn: 'WHO 2025 Egypt profile cites GYTS 2014 (13.6% tobacco use, ages 13–15) as historical data; UNICEF 2024 / EFHS 2021 reports 11.9% smoking & 99.0% risk awareness among never-married males 15–19.',
    avoidEn: 'Presenting 2014 GYTS numbers as 2026 prevalence or generalizing male subgroup data to all Egyptian youth.',
    accurateFramingAr: 'بيانات GYTS 2014 (13.6%) تاريخية ولا تُقدّم كإحصاء 2026، ونتائج EFHS 2021 تخص عينة الشباب غير المتزوجين (١٥–١٩ سنة) فقط.',
  },
  {
    topic: 'Passive Smoke, Pregnancy & Children',
    accurateFramingEn: 'Secondhand smoke exposes non-smokers, fetuses, and children to CO and toxicants—increasing risk of low birth weight, airway hyperreactivity, and pediatric respiratory infections.',
    avoidEn: 'Claiming outdoor or balcony smoking removes passive exposure.',
    accurateFramingAr: 'التدخين السلبي يعرّض الحوامل والأطفال لأول أكسيد الكربون والسموم، مما يرفع خطر نقص وزن الوليد والتهابات الصدر لدى الأطفال.',
  },
];

export const APA_REFERENCES: string[] = [
  'Abdelreheem, H. H. S. (2024). Norms, contexts and functions of Arabic–English code-switching in Egyptian computer-mediated communication. Eger Journal of English Studies, 24. https://ojs.uni-eszterhazy.hu/index.php/ejes/article/view/2862',
  'Ba-Break, M., Bewick, B. M., Elsey, H., Huss, R., Ensor, T., Saleh, M., Donnelly, S. D., & Osman, D. M. (2025). School-based smoking prevention strategies for adolescents in a conservative LMIC context: A qualitative study from Egypt. Frontiers in Public Health, 13, 1694729. https://doi.org/10.3389/fpubh.2025.1694729',
  'Centers for Disease Control and Prevention. (2024, October 17). Hookahs. https://www.cdc.gov/tobacco/other-tobacco-products/hookahs.html',
  'Centers for Disease Control and Prevention. (2024, October 24). About e-cigarettes (vapes). https://www.cdc.gov/tobacco/e-cigarettes/about.html',
  'Centers for Disease Control and Prevention. (2024, October 17). E-cigarette use among youth. https://www.cdc.gov/tobacco/e-cigarettes/youth.html',
  'Centers for Disease Control and Prevention. (2024, October 17). Health effects of vaping. https://www.cdc.gov/tobacco/e-cigarettes/health-effects.html',
  'Gu, B., Kramer, R. F., Kowitt, S. D., & Noar, S. M. (2026). Assessing the effectiveness of smoking and vaping prevention campaign videos: A meta-analysis. Health Communication. https://doi.org/10.1080/10410236.2026.2772102',
  'Melber, L., Engel, E., Gell, S., Kaňková, J., & Heiss, R. (2026). Social media-based interventions to prevent adolescent nicotine use: A scoping review. Health Promotion International, 41(5), daag155. https://doi.org/10.1093/heapro/daag155',
  'Michie, S., van Stralen, M. M., & West, R. (2011). The behaviour change wheel: A new method for characterising and designing behaviour change interventions. Implementation Science, 6, Article 42. https://doi.org/10.1186/1748-5908-6-42',
  'UNICEF. (2024). Situation analysis of children and adolescents in Egypt 2024. UNICEF Egypt. https://www.unicef.org/egypt/reports/situation-analysis-children-and-adolescents-egypt-2024',
  'Wafa, M. (2025). Arabizi (Franco) in Egypt: A study of features, reasons, attitudes, and educational influence among youth in online communication [Master’s thesis, The American University in Cairo]. AUC Knowledge Fountain. https://fount.aucegypt.edu/etds/2395',
  'World Health Organization. (2025). WHO report on the global tobacco epidemic, 2025: Country profile—Egypt. https://cdn.who.int/media/docs/default-source/country-profiles/tobacco/gtrc-2025/tobacco-2025-egy.pdf',
  'World Health Organization. (2025, October 17). World No Tobacco Day 2026: Unmasking the appeal – countering tobacco and nicotine addiction. https://www.who.int/news/item/17-10-2025-world-no-tobacco-day-2026--unmasking-the-appeal---countering-nicotine-and-tobacco-addiction',
  'World Health Organization. (2026, June 10). Chronic obstructive pulmonary disease. https://www.who.int/news-room/fact-sheets/detail/chronic-obstructive-pulmonary-disease-%28copd%29',
  'World Health Organization. (2026, June 26). Tobacco and nicotine. https://www.who.int/news-room/fact-sheets/detail/tobacco',
];
