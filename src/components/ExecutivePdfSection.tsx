import { Download, FileText, Printer } from 'lucide-react';
import { APA_REFERENCES, COURSE_META, GROUP_ROSTER } from '../data/evidence';
import type { Lang } from '../data/types';
import { QrCodeBox } from './QrCodeBox';

interface ExecutivePdfSectionProps {
  lang: Lang;
  liveUrl: string;
}

export function ExecutivePdfSection({ lang, liveUrl }: ExecutivePdfSectionProps) {
  const openPrintExecutive = () => {
    const url = new URL(window.location.href);
    url.searchParams.set('print', 'executive');
    window.open(url.toString(), '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="executive" className="reveal-section py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold text-[#0B66FF]">
              <FileText className="h-3.5 w-3.5" />
              {lang === 'en' ? '06 · MOODLE SUBMISSION KIT' : '٠٦ · ملف التسليم'}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#111318] sm:text-4xl">
              {lang === 'en' ? '3-Page Executive Showcase PDF' : 'الملف التنفيذي (٣ صفحات PDF)'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            <a
              href="/See-Through-The-Smoke-Executive-Showcase.pdf"
              download="See-Through-The-Smoke-Executive-Showcase.pdf"
              className="inline-flex items-center gap-2 rounded-full bg-[#0B66FF] px-4 py-2 text-xs font-semibold text-white hover:bg-[#0954D4]"
            >
              <Download className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Download PDF' : 'تحميل PDF'}</span>
            </a>
            <button
              type="button"
              onClick={openPrintExecutive}
              className="inline-flex items-center gap-2 rounded-full border border-black/10 bg-white px-4 py-2 text-xs font-semibold text-[#111318]"
            >
              <Printer className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Print View' : 'نسخة الطباعة'}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <div className="flex items-center gap-5 rounded-3xl border border-black/10 bg-white p-6 shadow-[0_16px_40px_rgba(17,19,24,0.04)] md:col-span-5">
            <QrCodeBox url={liveUrl} size={96} />
            <div className="min-w-0">
              <div className="font-mono-data text-[11px] font-semibold text-[#0B66FF]">{COURSE_META.groupLabelEn}</div>
              <div className="font-display mt-1 text-base font-bold text-[#111318]">
                {lang === 'en' ? 'Lecture Hall QR + Moodle Link' : 'QR العرض في المحاضرة'}
              </div>
              <div className="mt-1 break-all font-mono-data text-[11px] text-[#525866]">{liveUrl}</div>
              <div className="mt-2 text-xs text-[#525866]">{APA_REFERENCES.length} APA 7 references inside</div>
            </div>
          </div>

          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-[0_16px_40px_rgba(17,19,24,0.04)] md:col-span-7">
            <div className="font-mono-data text-[11px] font-semibold text-[#525866]">
              {lang === 'en' ? 'TEAM ROSTER (7 MEMBERS)' : 'أعضاء الفريق (٧ طلاب)'}
            </div>
            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {GROUP_ROSTER.map((m) => (
                <div key={m.id} className="flex items-center justify-between rounded-xl bg-[#FAFAF9] px-3 py-2 text-xs">
                  <span className="truncate font-medium text-[#111318]">{m.name}</span>
                  <span className="ms-2 shrink-0 font-mono-data text-[11px] text-[#0B66FF]">{m.id}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
