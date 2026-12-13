import type { AudienceMode, BiText, Lang } from './types';

export function pickText(text: BiText, lang: Lang, mode: AudienceMode): string {
  if (lang === 'en') return text.en;
  return mode === 'medical' ? text.arMedical : text.arPublic;
}

export const UI_COPY = {
  brandTitle: {
    en: 'See Through the Smoke',
    arPublic: 'شوف اللي ورا الدخان',
    arMedical: 'شوف اللي ورا الدخان',
  },
  protoBadge: {
    en: 'Primary Prototype v0.1',
    arPublic: 'النموذج الأولي v0.1',
    arMedical: 'النموذج الأولي v0.1',
  },
  modePublic: {
    en: 'Public Mode',
    arPublic: 'وضع الجمهور',
    arMedical: 'وضع الجمهور',
  },
  modeMedical: {
    en: 'Medical Mode',
    arPublic: 'الوضع الطبي',
    arMedical: 'الوضع الطبي (RS)',
  },
  nav: {
    xray: { en: 'X-Ray Lens', arPublic: 'عدسة الأشعة', arMedical: 'العدسة النسيجية' },
    lab: { en: 'Exposure Lab', arPublic: 'مختبر الأنواع', arMedical: 'مختبر الفسيولوجيا' },
    puzzle: { en: 'Rebuild Lung', arPublic: 'لغز الرئة', arMedical: 'تصحيح المفاهيم' },
    timeline: { en: 'Recovery', arPublic: 'خط التعافي', arMedical: 'المنحنى الزمني' },
    posters: { en: 'Poster Kit', arPublic: 'البوسترات', arMedical: 'حزمة البوسترات' },
    executive: { en: 'Executive PDF', arPublic: 'ملف التسليم', arMedical: 'الملف التنفيذي' },
    evidence: { en: 'Evidence & Refs', arPublic: 'المصادر', arMedical: 'الأدلة والمراجع' },
  },
  hero: {
    moduleLine: {
      en: 'Ain Shams National University · Faculty of Medicine · Respiratory System Module',
      arPublic: 'جامعة عين شمس الأهلية · كلية الطب البشري · موديول الجهاز التنفسي',
      arMedical: 'جامعة عين شمس الأهلية · كلية الطب البشري · Respiratory System Module',
    },
    headlinePublic: {
      en: 'Flavors mask the aerosol. Water never filters charcoal. One lens shows what hits your airway.',
      arPublic: 'النكهات بتداري البخار، والميّة عمرها ما بتفلتر الفحم. عدسة واحدة هتكشفلك اللي بيوصل صدرك بجد.',
      arMedical: 'Explore respiratory toxicology, mucociliary pathology, and nAChR pharmacology in one interactive platform.',
    },
    headlineMedical: {
      en: 'From combustible tar & CO–Hb affinity to α4β2 nAChR upregulation and cessation pharmacology.',
      arPublic: 'من نواتج الاحتراق وأول أكسيد الكربون، لمستقبلات النيكوتين في المخ.',
      arMedical: 'من تلف الأهداب التنفسية وارتباط CO بالهيموجلوبين، إلى مستقبلات α4β2 nAChRs وعلاجات الإقلاع المبنية على الدليل.',
    },
    subPublic: {
      en: 'Switch between Public clarity and Medical depth anytime. Covers cigarettes, charcoal shisha, vapes, and passive smoke in pregnancy & childhood.',
      arPublic: 'بدّل بين الشرح البسيط والوضع الطبي في أي لحظة. يغطي السجاير، الشيشة بالفحم، الفيب، والتدخين السلبي للحوامل والأطفال.',
      arMedical: 'تحوّل فوري بين التوعية المجتمعية والعمق الإكلينيكي والفارماكولوجي — يشمل السجائر، الشيشة، السجائر الإلكترونية، والتدخين السلبي للحوامل والأطفال.',
    },
    ctaPrimary: {
      en: 'Launch X-Ray Lens',
      arPublic: 'جرّب عدسة الأشعة',
      arMedical: 'افتح العدسة النسيجية',
    },
    ctaSecondary: {
      en: 'Open Evidence Drawer',
      arPublic: 'شوف المصادر العلمية',
      arMedical: 'سجل الأدلة والمراجع (APA 7)',
    },
  },
  videoSlot: {
    badge: {
      en: 'Reserved Hybrid Slot · 90s Motion Video (Pending Video Skills)',
      arPublic: 'مكان محجوز للفيديو · ٩٠ ثانية (بانتظار مهارات الفيديو)',
      arMedical: 'مساحة مخصصة للفيديو المدمج · ٩٠ ثانية (الحد الأقصى الرسمي ≤ ٥ دقائق)',
    },
    title: {
      en: '90-Second Visual Contrast Hook',
      arPublic: 'فيديو الـ ٩٠ ثانية: المقارنة البصرية',
      arMedical: 'فيديو بصري سريع (٩٠ ثانية): مقارنة التعرّض التنفسي',
    },
    desc: {
      en: 'Architecture ready for final motion-graphic embed (≤ 5 min Moodle limit). Zero fluff — visual contrast of cigarette smoke vs. shisha charcoal CO vs. vape aerosol vs. clean air.',
      arPublic: 'المكان ده جاهز لتركيب فيديو الـ ٩٠ ثانية (تحت سقف الـ ٥ دقايق بتاع الكلية) أول ما تجهز مهارات المونتاج: مقارنة سريعة بين دخان السيجارة، فحم الشيشة، هباء الفيب، والهوا النضيف.',
      arMedical: 'مساحة جاهزة لدمج فيديو الرسوم المتحركة (≤ ٥ دقائق وفق تعليمات د. إسراء) بعد إتاحة مهارات الفيديو: مقارنة بصرية دقيقة لـ Cigarette Smoke و Shisha CO و Vape Aerosol.',
    },
    beats: {
      en: ['0–15s: The Illusion (Mango mist vs. water bubble)', '15–55s: Inside the Bronchus (Cilia freeze & CO–Hb)', '55–90s: Maternal/Child Air & Quit Recovery'],
      ar: ['٠–١٥ ث: الخدعة (بخار المانجو وفقاعات الشيشة)', '١٥–٥٥ ث: جوّه الشعب الهوائية (شلل الأهداب وCO)', '٥٥–٩٠ ث: هواء الأم والطفل ومنحنى التعافي'],
    },
  },
};
