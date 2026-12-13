import { useState } from 'react';
import { Printer } from 'lucide-react';
import type { Lang } from '../data/types';
import { QrCodeBox } from './QrCodeBox';

interface PosterKitSectionProps {
  lang: Lang;
  liveUrl: string;
}

interface PosterSpec {
  id: 'shisha' | 'vape' | 'pregnancy';
  venueEn: string;
  venueAr: string;
  accentHex: string;
  headlineEn: string;
  headlineAr: string;
  factEn: string;
  factAr: string;
  medicalStripEn: string;
  medicalStripAr: string;
}

const POSTERS: PosterSpec[] = [
  {
    id: 'shisha',
    venueEn: 'Café & Social Poster',
    venueAr: 'بوستر الكافيهات والشباب',
    accentHex: '#d97706',
    headlineEn: 'Water Cools the Smoke. It Never Filters Charcoal.',
    headlineAr: 'الميّة بتبرّد الدخان.. عمرها ما بتفلتر الفحم.',
    factEn: 'A 45–60 minute charcoal shisha session sends carbon monoxide straight across the bubbles into your blood, reducing oxygen delivery.',
    factAr: 'قعدة الشيشة (٤٥–٦٠ دقيقة) بتدخّل أول أكسيد الكربون للدم مباشرة، وتقلل الأكسجين اللي واصل لقلبك وعضلاتك.',
    medicalStripEn: 'COHb affinity ~200–250× O₂ · Left-shifted O₂–Hb curve · High tidal smoke load',
    medicalStripAr: 'ألفة CO للهيموجلوبين ٢٠٠–٢٥٠× O₂ · انخفاض تحرر الأكسجين للأنسجة',
  },
  {
    id: 'vape',
    venueEn: 'University Campus Poster',
    venueAr: 'بوستر الحرم الجامعي',
    accentHex: '#0284c7',
    headlineEn: 'Mango Mist Is Still a Chemical Aerosol.',
    headlineAr: 'سحابة المانجو لسه رذاذ كيميائي، مش بخار ميّة.',
    factEn: 'E-cigarettes heat liquid into ultrafine droplets, volatile compounds, and fast-absorbing nicotine salts—not clean water vapor.',
    factAr: 'الفيب بيسخن سوائل يحولها لـ Aerosol فيه جسيمات دقيقة وغالباً أملاح نيكوتين مركزة بتسرّع الاعتماد.',
    medicalStripEn: 'Distal bronchiole deposition · α4β2 nAChR upregulation · Not labeled harmless',
    medicalStripAr: 'ترسيب بالقصيبات الطرفية · تحفيز مستقبلات α4β2 nAChR · ليس آمناً',
  },
  {
    id: 'pregnancy',
    venueEn: 'Clinic & Home Poster',
    venueAr: 'بوستر العيادات والبيت',
    accentHex: '#e11d48',
    headlineEn: '100% Smoke-Free Air for Every Mother & Child.',
    headlineAr: 'هواء خالي ١٠٠٪ من الدخان لكل أم وطفل.',
    factEn: 'Windows and balconies do not stop passive or thirdhand smoke. Only smoke-free homes and cars protect developing lungs.',
    factAr: 'الشباك المفتوح والبلكونة مش بيمنعوا الدخان السلبي. البيت والعربية الخاليين تماماً من الدخان هما الحماية الوحيدة.',
    medicalStripEn: 'Transplacental CO–HbF hypoxia · IUGR risk · Pediatric bronchiolitis & asthma triggers',
    medicalStripAr: 'نقص أكسجة الجنين (HbF–CO) · التهابات قصيبات الأطفال وأزمات الربو',
  },
];

export function PosterKitSection({ lang, liveUrl }: PosterKitSectionProps) {
  const [activePoster, setActivePoster] = useState<PosterSpec>(POSTERS[0]);

  const handlePrintPoster = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('print', `poster-${activePoster.id}`);
    window.open(url.toString(), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="posters" className="border-b border-slate-200/80 py-14 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-data text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              {lang === 'en' ? 'Hybrid Printable Kit' : 'حزمة البوسترات القابلة للطباعة'}
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {lang === 'en' ? '3 Print-Ready Bilingual Awareness Posters with Live QR' : '٣ بوسترات توعية ثنائية اللغة جاهزة للطباعة مع QR مباشر'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handlePrintPoster}
            className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
          >
            <Printer className="h-4 w-4" />
            <span>{lang === 'en' ? 'Print / Save Poster PDF' : 'طباعة / حفظ البوستر PDF'}</span>
          </button>
        </div>

        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Selector cards */}
          <div className="space-y-3 lg:col-span-4">
            {POSTERS.map((p) => {
              const active = p.id === activePoster.id;
              return (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setActivePoster(p)}
                  className={`w-full rounded-2xl border p-4 text-start transition ${
                    active
                      ? 'border-cyan-500 bg-cyan-500/10 dark:border-cyan-400 dark:bg-cyan-500/15'
                      : 'border-slate-200 bg-white hover:border-slate-300 dark:border-slate-800 dark:bg-[#0E1624]'
                  }`}
                >
                  <div className="font-mono-data text-[11px] font-bold uppercase tracking-wider" style={{ color: p.accentHex }}>
                    {lang === 'en' ? p.venueEn : p.venueAr}
                  </div>
                  <div className="font-display mt-1 text-sm font-bold text-slate-900 dark:text-white">
                    {lang === 'en' ? p.headlineEn : p.headlineAr}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Poster Sheet Preview (Print-safe ivory editorial) */}
          <div className="lg:col-span-8">
            <div className="mx-auto max-w-xl rounded-2xl border border-slate-300 bg-white p-7 text-slate-900 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <div>
                  <div className="font-mono-data text-[11px] font-bold uppercase tracking-wider" style={{ color: activePoster.accentHex }}>
                    {activePoster.venueEn} · {activePoster.venueAr}
                  </div>
                  <div className="mt-0.5 text-xs font-medium text-slate-500">
                    NASU Faculty of Medicine · Respiratory System Module
                  </div>
                </div>
                <span className="rounded-lg bg-slate-900 px-2.5 py-1 font-mono-data text-[10px] font-bold text-white">
                  G2 · S6
                </span>
              </div>

              <div className="mt-6 space-y-2">
                <h3 className="font-display text-2xl font-bold leading-tight text-slate-950">
                  {activePoster.headlineEn}
                </h3>
                <h4 className="font-display text-xl font-bold leading-snug text-slate-800" dir="rtl">
                  {activePoster.headlineAr}
                </h4>
              </div>

              <div className="mt-5 grid gap-4 rounded-xl bg-slate-50 p-4 ring-1 ring-slate-200 sm:grid-cols-2">
                <p className="text-xs leading-relaxed text-slate-700">{activePoster.factEn}</p>
                <p className="text-xs leading-relaxed text-slate-700" dir="rtl">{activePoster.factAr}</p>
              </div>

              <div
                className="mt-4 rounded-xl px-4 py-3 text-xs font-semibold text-white"
                style={{ backgroundColor: activePoster.accentHex }}
              >
                <div>{activePoster.medicalStripEn}</div>
                <div className="mt-1 opacity-95" dir="rtl">{activePoster.medicalStripAr}</div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-slate-200 pt-4">
                <div>
                  <div className="font-display text-sm font-bold text-slate-900">
                    See Through the Smoke / شوف اللي ورا الدخان
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500">
                    {lang === 'en' ? 'Scan to launch interactive X-Ray & Exposure Lab' : 'امسح الكود لتجربة المختبر التفاعلي'}
                  </div>
                  <div className="mt-1 font-mono-data text-[10px] text-slate-500 break-all">{liveUrl}</div>
                </div>
                <QrCodeBox url={liveUrl} size={84} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
