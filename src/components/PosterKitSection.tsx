import { useState } from 'react';
import { Printer } from 'lucide-react';
import type { Lang } from '../data/types';
import { QrCodeBox } from './QrCodeBox';

interface PosterKitSectionProps {
  lang: Lang;
  liveUrl: string;
}

const POSTERS = [
  {
    id: 'shisha',
    venueEn: 'Café Poster',
    venueAr: 'بوستر الكافيهات',
    accent: '#D97706',
    headlineEn: 'Water Cools the Smoke. Never Filters Charcoal.',
    headlineAr: 'الميّة بتبرّد الدخان.. عمرها ما بتفلتر الفحم.',
    factEn: '45–60 min charcoal shisha sends carbon monoxide straight across the bubbles into blood (COHb 200–250× affinity).',
    factAr: 'قعدة الشيشة (٤٥–٦٠ دقيقة) بتدخل أول أكسيد الكربون للدم مباشرة بألفة ٢٥٠ ضعف الأكسجين.',
  },
  {
    id: 'vape',
    venueEn: 'Campus Poster',
    venueAr: 'بوستر الجامعة',
    accent: '#0B66FF',
    headlineEn: 'Mango Mist Is Still a Chemical Aerosol.',
    headlineAr: 'سحابة المانجو لسه رذاذ كيميائي.',
    factEn: 'E-cigarettes heat PG/VG liquid into ultrafine droplets, carbonyls, and nicotine salts—never pure water vapor.',
    factAr: 'الفيب بيسخن سوائل يحولها لرذاذ دقيق وأملاح نيكوتين مركزة—مش بخار ميّة نضيف.',
  },
  {
    id: 'pregnancy',
    venueEn: 'Clinic & Home Poster',
    venueAr: 'بوستر العيادات والبيت',
    accent: '#DC2626',
    headlineEn: '100% Smoke-Free Air for Every Mother & Child.',
    headlineAr: 'هواء خالي ١٠٠٪ من الدخان لكل أم وطفل.',
    factEn: 'Windows and balconies cannot block CO–HbF placental hypoxia or pediatric bronchiole triggers.',
    factAr: 'الشباك المفتوح مش بيمنع نقص أكسجة الجنين أو التهاب شعب الأطفال.',
  },
];

export function PosterKitSection({ lang, liveUrl }: PosterKitSectionProps) {
  const [idx, setIdx] = useState(0);
  const p = POSTERS[idx] ?? POSTERS[0];

  const handlePrint = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('print', `poster-${p.id}`);
    window.open(url.toString(), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="posters" className="reveal-section border-b border-black/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="font-mono-data text-xs font-semibold text-[#0B66FF]">
              {lang === 'en' ? '05 · PRINTABLE POSTER KIT' : '٠٥ · حزمة البوسترات'}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#111318] sm:text-4xl">
              {lang === 'en' ? '3 campus, café & clinic posters' : '٣ بوسترات جاهزة للطباعة'}
            </h2>
          </div>

          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-full bg-[#111318] px-4 py-2 text-xs font-semibold text-white hover:bg-black"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>{lang === 'en' ? 'Print / PDF' : 'طباعة / PDF'}</span>
          </button>
        </div>

        <div className="mt-6 flex flex-wrap gap-2">
          {POSTERS.map((item, i) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setIdx(i)}
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                i === idx ? 'bg-[#111318] text-white' : 'border border-black/10 bg-white text-[#525866]'
              }`}
            >
              {lang === 'en' ? item.venueEn : item.venueAr}
            </button>
          ))}
        </div>

        <div className="mx-auto mt-8 max-w-2xl rounded-3xl border border-black/10 bg-white p-8 shadow-[0_24px_60px_rgba(17,19,24,0.06)]">
          <div className="h-1.5 w-16 rounded-full" style={{ backgroundColor: p.accent }} />
          <h3 className="font-display mt-5 text-2xl font-bold text-[#111318] sm:text-3xl">{p.headlineEn}</h3>
          <h4 className="font-display mt-2 text-xl font-bold text-[#3D4350]" dir="rtl">{p.headlineAr}</h4>
          <div className="mt-5 grid gap-4 rounded-2xl bg-[#FAFAF9] p-4 text-xs leading-relaxed text-[#525866] sm:grid-cols-2">
            <p>{p.factEn}</p>
            <p dir="rtl">{p.factAr}</p>
          </div>
          <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4">
            <div>
              <div className="font-display text-sm font-bold text-[#111318]">See Through the Smoke · شوف اللي ورا الدخان</div>
              <div className="font-mono-data text-[11px] text-[#525866]">{liveUrl}</div>
            </div>
            <QrCodeBox url={liveUrl} size={74} />
          </div>
        </div>
      </div>
    </section>
  );
}
