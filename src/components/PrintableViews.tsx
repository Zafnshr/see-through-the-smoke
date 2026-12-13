import { APA_REFERENCES, CLAIM_BOUNDARIES, COURSE_META, GROUP_ROSTER } from '../data/evidence';
import { QrCodeBox } from './QrCodeBox';

interface PrintableExecutiveProps {
  liveUrl: string;
}

export function PrintableExecutive({ liveUrl }: PrintableExecutiveProps) {
  return (
    <div className="min-h-screen bg-white p-8 text-slate-900">
      <div className="no-print mb-6 flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-xs">
        <span>3-Page Executive Showcase Print View — Press Ctrl+P / Save as PDF</span>
        <button
          type="button"
          onClick={() => window.print()}
          className="rounded-lg bg-slate-900 px-3 py-1.5 font-semibold text-white"
        >
          Print / Save PDF
        </button>
      </div>

      {/* PAGE 1 */}
      <div className="print-page-break mx-auto max-w-4xl border border-slate-200 p-8">
        <div className="flex items-start justify-between border-b border-slate-300 pb-4">
          <div>
            <div className="font-mono-data text-xs font-bold uppercase tracking-wider text-sky-700">
              {COURSE_META.universityEn}
            </div>
            <div className="mt-1 text-xs text-slate-600">{COURSE_META.moduleEn}</div>
            <div className="mt-0.5 text-xs text-slate-600">{COURSE_META.coordinatorEn}</div>
          </div>
          <div className="rounded-lg bg-slate-900 px-3 py-1.5 font-mono-data text-xs font-bold text-white">
            Group 2 · Subgroup 6
          </div>
        </div>

        <h1 className="font-display mt-8 text-4xl font-bold tracking-tight text-slate-950">
          See Through the Smoke
        </h1>
        <h2 className="font-display mt-1 text-2xl font-bold text-sky-700" dir="rtl">
          شوف اللي ورا الدخان
        </h2>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-700">
          Bilingual (English + Egyptian Arabic), dual-audience (Public Clarity & Medical RS Module Depth) interactive platform and print campaign covering cigarettes, charcoal shisha, e-cigarette aerosols, and passive smoke in pregnancy and childhood.
        </p>

        <div className="mt-6 flex items-center gap-6 rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <QrCodeBox url={liveUrl} size={116} />
          <div>
            <div className="font-mono-data text-xs font-bold uppercase text-sky-700">Live Interactive Platform URL</div>
            <div className="mt-1 break-all font-mono-data text-sm font-semibold text-slate-900">{liveUrl}</div>
            <p className="mt-2 text-xs text-slate-600">
              Scan during Dr. Nayera’s Recognition Lecture (Dec 29, 2026) or click from Moodle Online Text submission.
            </p>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-4 text-xs">
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-slate-900">1. X-Ray & Histology Lens</div>
            <p className="mt-1 text-slate-600">Interactive surface-to-anatomy scanner revealing COHb saturation, ciliary paralysis, aerosol deposition, and fetal hypoxia.</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-slate-900">2. Dual-Mode Exposure Lab</div>
            <p className="mt-1 text-slate-600">Live Respiratory Tree switching between plain public guidance and α4β2 nAChR / cessation pharmacology (NRT, varenicline, bupropion).</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-slate-900">3. Rebuild the Lung Puzzle</div>
            <p className="mt-1 text-slate-600">6-lobe anatomical puzzle busting local myths around shisha water, vape "water vapor," light cigarettes, and balcony smoke.</p>
          </div>
          <div className="rounded-xl border border-slate-200 p-4">
            <div className="font-bold text-slate-900">4. Hybrid Print Kit & Reserved 90s Video</div>
            <p className="mt-1 text-slate-600">3 print-ready campus/café/clinic posters plus a reserved ≤ 5-minute motion-graphic hook slot.</p>
          </div>
        </div>
      </div>

      {/* PAGE 2 */}
      <div className="print-page-break mx-auto mt-8 max-w-4xl border border-slate-200 p-8">
        <div className="flex items-center justify-between border-b border-slate-300 pb-3">
          <span className="font-mono-data text-xs font-bold text-sky-700">PAGE 02 / 03 · TEAM ROSTER & ARCHITECTURE</span>
          <span className="text-xs text-slate-500">{COURSE_META.deadlineEn}</span>
        </div>

        <h2 className="font-display mt-6 text-xl font-bold">Group 2 · Subgroup 6 Roster</h2>
        <table className="mt-3 w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-slate-300 bg-slate-100">
              <th className="px-3 py-2 font-mono-data">Student ID</th>
              <th className="px-3 py-2">Full Name</th>
              <th className="px-3 py-2">Primary Role</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {GROUP_ROSTER.map((m) => (
              <tr key={m.id}>
                <td className="px-3 py-2 font-mono-data font-semibold text-sky-800">{m.id}</td>
                <td className="px-3 py-2 font-medium">{m.name}</td>
                <td className="px-3 py-2 text-slate-600">{m.roleEn}</td>
              </tr>
            ))}
          </tbody>
        </table>

        <h3 className="font-display mt-7 text-lg font-bold">Scientific Claim Boundaries (QA Guardrails)</h3>
        <div className="mt-3 space-y-2.5 text-xs">
          {CLAIM_BOUNDARIES.map((b) => (
            <div key={b.topic} className="rounded-lg border border-slate-200 p-3">
              <div className="font-bold text-slate-900">{b.topic}</div>
              <div className="mt-1 text-slate-700">{b.accurateFramingEn}</div>
            </div>
          ))}
        </div>
      </div>

      {/* PAGE 3 */}
      <div className="mx-auto mt-8 max-w-4xl border border-slate-200 p-8">
        <div className="flex items-center justify-between border-b border-slate-300 pb-3">
          <span className="font-mono-data text-xs font-bold text-sky-700">PAGE 03 / 03 · APA 7 REFERENCES</span>
          <span className="text-xs text-slate-500">{COURSE_META.sessionEn}</span>
        </div>

        <h2 className="font-display mt-6 text-xl font-bold">APA 7 Working Bibliography ({APA_REFERENCES.length})</h2>
        <ol className="mt-4 space-y-2 text-[11px] leading-relaxed text-slate-700">
          {APA_REFERENCES.map((ref, idx) => (
            <li key={idx}>
              <span className="font-mono-data mr-1 font-semibold text-sky-700">[{idx + 1}]</span>
              {ref}
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}

interface PrintablePosterProps {
  posterId: string;
  liveUrl: string;
}

export function PrintablePoster({ posterId, liveUrl }: PrintablePosterProps) {
  const map: Record<string, { titleEn: string; titleAr: string; factEn: string; factAr: string; accent: string }> = {
    'poster-shisha': {
      titleEn: 'Water Cools the Smoke. It Never Filters Charcoal.',
      titleAr: 'الميّة بتبرّد الدخان.. عمرها ما بتفلتر الفحم.',
      factEn: 'A 45–60 min charcoal shisha session delivers high carbon monoxide (COHb ~200–250× affinity vs. O2) straight past the water bubbles.',
      factAr: 'قعدة الشيشة (٤٥–٦٠ دقيقة) بتدخّل أول أكسيد الكربون للدم مباشرة وتقلل وصول الأكسجين للأنسجة.',
      accent: '#d97706',
    },
    'poster-vape': {
      titleEn: 'Mango Mist Is Still a Chemical Aerosol.',
      titleAr: 'سحابة المانجو لسه رذاذ كيميائي، مش بخار ميّة.',
      factEn: 'Vapes heat e-liquid into ultrafine aerosol droplets, volatile compounds, and fast-absorbing nicotine salts—not harmless steam.',
      factAr: 'الفيب بيسخن سوائل يحولها لرذاذ دقيق فيه مركبات متطايرة وأملاح نيكوتين مركزة، وليس بخار ماء آمن.',
      accent: '#0284c7',
    },
    'poster-pregnancy': {
      titleEn: '100% Smoke-Free Air for Every Mother & Child.',
      titleAr: 'هواء خالي ١٠٠٪ من الدخان لكل أم وطفل.',
      factEn: 'Open windows and balconies cannot block passive or thirdhand smoke. Fetal COHb hypoxia and narrow infant airways require 100% smoke-free homes.',
      factAr: 'الشباك المفتوح مش بيمنع التدخين السلبي. البيت الخالي ١٠٠٪ من الدخان هو الحماية الحقيقية للأم الحامل والأطفال.',
      accent: '#e11d48',
    },
  };
  const p = map[posterId] ?? map['poster-shisha'];

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-white p-8 text-slate-900">
      <div className="w-full max-w-2xl rounded-3xl border-2 border-slate-900 p-10">
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 text-xs font-semibold text-slate-500">
          <span>NASU Faculty of Medicine · Respiratory System Module</span>
          <span className="font-mono-data">Group 2 · Subgroup 6</span>
        </div>
        <div className="mt-8 h-2 w-24 rounded-full" style={{ backgroundColor: p.accent }} />
        <h1 className="font-display mt-5 text-4xl font-bold leading-tight text-slate-950">{p.titleEn}</h1>
        <h2 className="font-display mt-3 text-3xl font-bold leading-snug text-slate-800" dir="rtl">{p.titleAr}</h2>
        <div className="mt-6 grid gap-4 rounded-2xl bg-slate-50 p-5 sm:grid-cols-2">
          <p className="text-sm leading-relaxed text-slate-700">{p.factEn}</p>
          <p className="text-sm leading-relaxed text-slate-700" dir="rtl">{p.factAr}</p>
        </div>
        <div className="mt-8 flex items-center justify-between border-t border-slate-200 pt-6">
          <div>
            <div className="font-display text-lg font-bold">See Through the Smoke / شوف اللي ورا الدخان</div>
            <div className="mt-1 font-mono-data text-xs text-slate-500">{liveUrl}</div>
          </div>
          <QrCodeBox url={liveUrl} size={96} />
        </div>
      </div>
    </div>
  );
}
