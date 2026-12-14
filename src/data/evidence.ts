export interface GroupMember {
  id: string;
  name: string;
  role: string;
}

export interface ClaimBoundary {
  topic: string;
  plainTruth: string;
  neverClaim: string;
}

export const COURSE_META = {
  university: 'Ain Shams National University (NASU) — Faculty of Medicine',
  module: 'Respiratory System Module — Public Smoking Awareness Assignment',
  coordinator: 'Dr. Esraa Mostafa Elnahas (Lecturer of Pharmacology & Module Coordinator)',
  recognition: 'Recognition Session: Dr. Nayera — Tuesday, December 29, 2026',
  deadline: 'Submission Deadline: Thursday, December 17, 2026 (11:59 PM)',
  groupLabel: 'Group 2, Subgroup 6',
  siteUrl: 'https://see-through-the-smoke.vercel.app',
};

export const GROUP_ROSTER: GroupMember[] = [
  { id: '2520110031', name: 'John Farag Rashad Aziz Farag', role: 'Scientific Lead & Dossier' },
  { id: '2520110032', name: 'Omar Mostafa Ismail Radwan Aleraky', role: 'Plain-Language Fact QA' },
  { id: '2520110033', name: 'Abdelrahman Hani Zakaria Gomaa Elsayid', role: 'Platform & Cinema Architecture' },
  { id: '2520110035', name: 'Montaha Mazhar Fayez Abdelwahab', role: 'Public Messaging & Family Air Safety' },
  { id: '2520110036', name: 'Youssef Waleed Elsaeed Attia Ibrahim', role: 'Visual Art Direction & Storyboard' },
  { id: '2520110037', name: 'Ali Mohamed Idris Mohamed Abdelkarim', role: 'Campaign Posters & Print Brief' },
  { id: '2520110038', name: 'Arwa Magdy Fikry Abdelsameaa Shatla', role: 'Recovery Timeline & Youth Facts' },
];

export const CLAIM_BOUNDARIES: ClaimBoundary[] = [
  {
    topic: 'Nicotine vs. Burned Smoke',
    plainTruth: 'Nicotine is what keeps the brain hooked; burning tobacco releases tar and thousands of harmful smoke chemicals that injure airways and raise long-term disease risk.',
    neverClaim: 'Never say "nicotine directly causes lung cancer."',
  },
  {
    topic: 'Vapes and E-Cigarettes',
    plainTruth: 'E-cigarettes heat flavored liquids into fine chemical droplets carrying nicotine and trace irritants. They are not harmless water vapor, even though they burn less tar than paper cigarettes.',
    neverClaim: 'Never call vape clouds harmless water vapor, and never equate vaping one-to-one with burning cigarettes.',
  },
  {
    topic: 'Shisha / Waterpipe',
    plainTruth: 'Bubbling cools the smoke so the throat feels calm, while glowing charcoal still drives carbon monoxide and toxins into the lungs and bloodstream.',
    neverClaim: 'Never suggest water filtration removes toxic gases or makes shisha gentle.',
  },
  {
    topic: 'Youth & Egypt Survey Numbers',
    plainTruth: 'The WHO 2025 Egypt country profile cites 13.6% tobacco trial/use from the historical Global Youth Tobacco Survey (ages 13–15), alongside UNICEF 2024 / EFHS 2021 tracking youth risk awareness.',
    neverClaim: 'Never present historical 2014 survey figures as brand-new 2026 national counts.',
  },
  {
    topic: 'Secondhand Smoke, Pregnancy & Kids',
    plainTruth: 'Open windows and hallway fans leave smoke droplets clinging to fabrics and drifting through rooms. Only 100% smoke-free indoor air protects babies, children, and expecting mothers.',
    neverClaim: 'Never claim smoking by an open window eliminates indoor household exposure.',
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
