import { Download, FileText, Printer } from 'lucide-react';
import { APA_REFERENCES, CLAIM_BOUNDARIES, COURSE_META, GROUP_ROSTER } from '../data/evidence';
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
    <section id="executive" className="border-b border-slate-200/80 py-14 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <FileText className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Moodle Double-Safe Submission' : 'حزمة التسليم المزدوج على Moodle'}
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {lang === 'en' ? '3-Page Executive Showcase PDF + Live QR' : 'الملف التنفيذي (٣ صفحات PDF) + QR للعرض في المحاضرة'}
            </h2>
          </div>

          <div className="flex flex-wrap gap-2.5">
            <a
              href="/See-Through-The-Smoke-Executive-Showcase.pdf"
              download="See-Through-The-Smoke-Executive-Showcase.pdf"
              className="inline-flex items-center gap-2 rounded-xl bg-cyan-600 px-4 py-2.5 text-xs font-semibold text-white hover:bg-cyan-500 dark:bg-cyan-500 dark:text-slate-950"
            >
              <Download className="h-4 w-4" />
              <span>{lang === 'en' ? 'Download Executive PDF' : 'تحميل الملف التنفيذي PDF'}</span>
            </a>
            <button
              type="button"
              onClick={openPrintExecutive}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-xs font-semibold text-slate-800 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <Printer className="h-4 w-4" />
              <span>{lang === 'en' ? 'Open Printable 3-Page View' : 'فتح نسخة الطباعة (٣ صفحات)'}</span>
            </button>
          </div>
        </div>

        {/* 3-Page Visual Cards Preview */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Page 1 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-[#0E1624] dark:text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <span className="font-mono-data text-[11px] font-bold text-cyan-600 dark:text-cyan-400">PAGE 01 / 03</span>
              <span className="text-[11px] text-slate-500">Showcase & QR</span>
            </div>
            <h3 className="font-display mt-4 text-lg font-bold">
              See Through the Smoke · شوف اللي ورا الدخان
            </h3>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{COURSE_META.universityEn}</p>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{COURSE_META.coordinatorEn}</p>

            <div className="mt-5 flex items-center gap-4 rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-900">
              <QrCodeBox url={liveUrl} size={76} />
              <div className="min-w-0 text-xs">
                <div className="font-bold">Live Interactive Platform</div>
                <div className="mt-1 break-all font-mono-data text-[10px] text-cyan-600 dark:text-cyan-400">{liveUrl}</div>
              </div>
            </div>

            <ul className="mt-4 space-y-1.5 text-xs text-slate-600 dark:text-slate-300">
              <li>• Dual-Audience Toggle: Public Clarity ↔ RS Pharmacology Depth</li>
              <li>• Bilingual EN + Natural Egyptian Arabic (RTL/LTR)</li>
              <li>• X-Ray Histology Lens + Exposure Lab + 6-Lobe Myth Puzzle</li>
              <li>• Reserved 90s Motion Video Slot (≤ 5 min Moodle ceiling)</li>
            </ul>
          </div>

          {/* Page 2 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-[#0E1624] dark:text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <span className="font-mono-data text-[11px] font-bold text-cyan-600 dark:text-cyan-400">PAGE 02 / 03</span>
              <span className="text-[11px] text-slate-500">{COURSE_META.groupLabelEn}</span>
            </div>
            <h3 className="font-display mt-4 text-base font-bold">Team Roster (7 Members)</h3>
            <div className="mt-3 divide-y divide-slate-200 text-xs dark:divide-slate-800">
              {GROUP_ROSTER.map((m) => (
                <div key={m.id} className="flex items-center justify-between gap-2 py-2">
                  <div>
                    <div className="font-semibold">{m.name}</div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {lang === 'en' ? m.roleEn : m.roleAr}
                    </div>
                  </div>
                  <span className="font-mono-data text-[11px] font-medium text-cyan-700 dark:text-cyan-300">{m.id}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Page 3 */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 text-slate-900 shadow-sm dark:border-slate-800 dark:bg-[#0E1624] dark:text-slate-100">
            <div className="flex items-center justify-between border-b border-slate-200 pb-3 dark:border-slate-800">
              <span className="font-mono-data text-[11px] font-bold text-cyan-600 dark:text-cyan-400">PAGE 03 / 03</span>
              <span className="text-[11px] text-slate-500">Evidence & APA 7</span>
            </div>
            <h3 className="font-display mt-4 text-base font-bold">Scientific Boundaries & Citations</h3>
            <div className="mt-3 space-y-2 text-xs text-slate-600 dark:text-slate-300">
              {CLAIM_BOUNDARIES.slice(0, 3).map((b) => (
                <div key={b.topic} className="rounded-lg bg-slate-50 p-2.5 dark:bg-slate-900">
                  <div className="font-semibold text-slate-900 dark:text-white">{b.topic}</div>
                  <div className="mt-0.5 text-[11px]">{b.accurateFramingEn}</div>
                </div>
              ))}
            </div>
            <div className="mt-3 text-[11px] text-slate-500 dark:text-slate-400">
              Includes all {APA_REFERENCES.length} APA 7 references (WHO 2025/2026, CDC 2024, UNICEF 2024, Ba-Break et al. 2025, Michie et al. 2011) in the downloadable PDF & Evidence Drawer.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
