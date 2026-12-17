export interface GroupMember {
  id: string;
  name: string;
  roleEn: string;
  roleAr: string;
}

export interface ClaimBoundary {
  topicEn: string;
  topicAr: string;
  plainTruthEn: string;
  plainTruthAr: string;
}

export const COURSE_META = {
  universityEn: 'Ain Shams National University (NASU), Faculty of Medicine',
  universityAr: 'جامعة عين شمس الأهلية، كلية الطب البشري',
  moduleEn: 'Respiratory System Module, Public Smoking Awareness Assignment',
  moduleAr: 'موديول الجهاز التنفسي، مشروع التوعية بمخاطر التدخين',
  coordinatorEn: 'Dr. Esraa Mostafa Elnahas (Lecturer of Pharmacology & Module Coordinator)',
  coordinatorAr: 'د. إسراء مصطفى النحاس (مدرس الفارماكولوجي ومنسق موديول الجهاز التنفسي)',
  recognitionEn: 'Recognition Session: Dr. Nayera, Tuesday, December 29, 2026',
  recognitionAr: 'جلسة التكريم: د. نيرة، الثلاثاء ٢٩ ديسمبر ٢٠٢٦',
  facultyEn: 'Ain Shams National University (NASU) — Faculty of Medicine',
  facultyAr: 'جامعة عين شمس الأهلية (NASU) — كلية الطب',
  doctorsEn: [
    'Dr. Esraa Mostafa Elnahas — Lecturer of Pharmacology & Module Coordinator',
    'Dr. Nayera — Organizer of the Smoking Awareness Event, ASU Main Campus',
  ],
  doctorsAr: [
    'د. إسراء مصطفى النحاس — مدرس الفارماكولوجي ومنسقة الموديول',
    'د. نيرة — منظمة فعالية التوعية بالتدخين في الحرم الرئيسي لجامعة عين شمس',
  ],
  groupLabelEn: 'Group 2, Subgroup 6',
  groupLabelAr: 'المجموعة ٢، المجموعة الفرعية ٦',
  siteUrl: 'https://see-through-the-smoke.vercel.app',
};

export const GROUP_ROSTER: GroupMember[] = [
  { id: '2520110031', name: 'John Farag Rashad Aziz Farag', roleEn: 'Scientific Dossier & Research', roleAr: 'الملف العلمي والبحث' },
  { id: '2520110032', name: 'Omar Mostafa Ismail Radwan Aleraky', roleEn: 'Medical Fact Review & Voiceover', roleAr: 'مراجعة الحقائق الطبية والتعليق الصوتي' },
  { id: '2520110033', name: 'Abdelrahman Hani Zakaria Gomaa Elsayid', roleEn: 'Website, Video, Posters & Lead Production', roleAr: 'الموقع والفيديو والبوسترات والإنتاج الرئيسي' },
  { id: '2520110035', name: 'Montaha Mazhar Fayez Abdelwahab', roleEn: 'Public Copy & Voiceover', roleAr: 'كتابة المحتوى العام والتعليق الصوتي' },
  { id: '2520110036', name: 'Youssef Waleed Elsaeed Attia Ibrahim', roleEn: 'Visual Review & Voiceover', roleAr: 'مراجعة الصور والتعليق الصوتي' },
  { id: '2520110037', name: 'Ali Mohamed Idris Mohamed Abdelkarim', roleEn: 'Campaign Posters Support & Voiceover', roleAr: 'دعم البوسترات والتعليق الصوتي' },
  { id: '2520110038', name: 'Arwa Magdy Fikry Abdelsameaa Shatla', roleEn: 'Youth Facts, Recovery & Voiceover', roleAr: 'إحصائيات الشباب والتعافي والتعليق الصوتي' },
];

export const CLAIM_BOUNDARIES: ClaimBoundary[] = [
  {
    topicEn: 'Nicotine vs. Burned Smoke',
    topicAr: 'النيكوتين ضد الدخان المحروق',
    plainTruthEn: 'Nicotine is what hooks your craving; burning tobacco leaf releases tar and thousands of harmful smoke chemicals that injure lungs and raise cancer risk.',
    plainTruthAr: 'النيكوتين هو سبب التعود والإدمان، بينما حرق التبغ هو اللي بيطلع القطران وآلاف الكيماويات اللي بتأذي الرئة وتزود خطر السرطان.',
  },
  {
    topicEn: 'Vapes and E-Cigarettes',
    topicAr: 'الفيب والسجائر الإلكترونية',
    plainTruthEn: 'Heated metal coils turn e-liquid into an ultra-fine aerosol with nicotine salts, chemical irritants, and trace coil metals — never harmless water vapor, and risky for brains still wiring through age 25.',
    plainTruthAr: 'الملف المعدني السخن بيحوّل سائل الفيب لرذاذ دقيق فيه أملاح نيكوتين ومواد مهيجة ومعادن دقيقة — مش بخار مية آمن، وبيأثر على مخ الشباب اللي بيكتمل لحد ٢٥ سنة.',
  },
  {
    topicEn: 'Shisha / Waterpipe',
    topicAr: 'الشيشة والمية الباردة',
    plainTruthEn: 'Cold glass water only lowers smoke temperature so it feels milder on the throat, while charcoal pumps carbon monoxide straight into blood.',
    plainTruthAr: 'المية في الإزاز بتبرد الدخان عشان يبان خفيف على الزور، لكن الفحم بيبعت أول أكسيد الكربون لدمك من غير أي فلترة.',
  },
  {
    topicEn: 'Egypt Youth Surveys',
    topicAr: 'إحصائيات الشباب في مصر',
    plainTruthEn: 'WHO 2025 Egypt country profile cites 13.6% tobacco trial/use among students aged 13 to 15 (historical GYTS youth survey), alongside UNICEF 2024 tracking awareness.',
    plainTruthAr: 'تقرير منظمة الصحة العالمية لمصر ٢٠٢٥ بيستشهد بنسبة ١٣.٦٪ من طلبة ١٣ لـ ١٥ سنة جربوا التبغ، وده بيأكد أهمية الوعي البدري.',
  },
  {
    topicEn: 'Secondhand Smoke, Pregnancy & Kids',
    topicAr: 'التدخين السلبي والحمل والأطفال',
    plainTruthEn: 'Cracking a window lets fine smoke particles cling to sofas and curl back indoors. Only 100% smoke-free indoor air protects babies and mothers.',
    plainTruthAr: 'فتح الشباك أو الوقوف في البلكونة بيرجّع الدخان على الكنب وهدوم الأطفال. الأمان الوحيد هوا نضيف ١٠٠٪ جوه البيت.',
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
