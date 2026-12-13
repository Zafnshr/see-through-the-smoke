import { useState } from 'react';
import { Activity, AlertTriangle, FlaskConical, Pill } from 'lucide-react';
import { EXPOSURES } from '../data/exposures';
import { pickText } from '../data/i18n';
import type { AudienceMode, ExposureId, Lang } from '../data/types';

interface ExposureLabSectionProps {
  lang: Lang;
  mode: AudienceMode;
}

const ACCENT_MAP: Record<ExposureId, { ring: string; stroke: string; badge: string; glow: string }> = {
  cigarette: {
    ring: 'border-rose-500 bg-rose-500/10 text-rose-700 dark:border-rose-400 dark:text-rose-300',
    stroke: '#f43f5e',
    badge: 'bg-rose-500/15 text-rose-700 dark:text-rose-300',
    glow: 'rgba(244, 63, 94, 0.25)',
  },
  shisha: {
    ring: 'border-amber-500 bg-amber-500/10 text-amber-700 dark:border-amber-400 dark:text-amber-300',
    stroke: '#f59e0b',
    badge: 'bg-amber-500/15 text-amber-700 dark:text-amber-300',
    glow: 'rgba(245, 158, 11, 0.25)',
  },
  vape: {
    ring: 'border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400 dark:text-cyan-300',
    stroke: '#22d3ee',
    badge: 'bg-cyan-500/15 text-cyan-700 dark:text-cyan-300',
    glow: 'rgba(34, 211, 238, 0.25)',
  },
  passive: {
    ring: 'border-pink-500 bg-pink-500/10 text-pink-700 dark:border-pink-400 dark:text-pink-300',
    stroke: '#fb7185',
    badge: 'bg-pink-500/15 text-pink-700 dark:text-pink-300',
    glow: 'rgba(251, 113, 133, 0.25)',
  },
};

export function ExposureLabSection({ lang, mode }: ExposureLabSectionProps) {
  const [selected, setSelected] = useState<ExposureId>('cigarette');
  const item = EXPOSURES.find((e) => e.id === selected) ?? EXPOSURES[0];
  const theme = ACCENT_MAP[item.id];
  const ciliaStalled = item.metrics.ciliaIntegrity < 45;

  const metricRows = [
    {
      label: lang === 'en' ? 'Cilia Clearance Integrity' : 'كفاءة أهداب التنظيف',
      val: item.metrics.ciliaIntegrity,
      bar: 'bg-cyan-500',
    },
    {
      label: lang === 'en' ? 'Carbon Monoxide (CO) Burden' : 'عبء أول أكسيد الكربون (CO)',
      val: item.metrics.coBurden,
      bar: 'bg-amber-500',
    },
    {
      label: lang === 'en' ? 'Particulate / Aerosol Load' : 'حمل الجسيمات والهباء',
      val: item.metrics.particulateLoad,
      bar: 'bg-rose-500',
    },
    {
      label: lang === 'en' ? 'Nicotine Dependence Potential' : 'خطر الاعتماد على النيكوتين',
      val: item.metrics.nicotineDependenceRisk,
      bar: 'bg-violet-500',
    },
  ];

  return (
    <section id="lab" className="border-b border-slate-200/80 py-14 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <FlaskConical className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Interactive Exposure Lab' : 'مختبر مقارنة أنواع التدخين'}
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {lang === 'en' ? 'Pick an exposure to inspect the respiratory tree' : 'اختر نوع التعرّض وشوف تأثيره على الجهاز التنفسي'}
            </h2>
          </div>
        </div>

        {/* Product Switcher */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {EXPOSURES.map((exp) => {
            const active = exp.id === item.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelected(exp.id)}
                className={`rounded-xl border px-3.5 py-3 text-start transition ${
                  active
                    ? ACCENT_MAP[exp.id].ring
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0E1624] dark:text-slate-300'
                }`}
              >
                <div className="font-display text-sm font-bold">{pickText(exp.label, lang, mode)}</div>
                <div className="mt-0.5 text-[11px] opacity-80">{pickText(exp.tagline, lang, mode)}</div>
              </button>
            );
          })}
        </div>

        {/* Main Lab Grid */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          {/* Dynamic SVG Respiratory Tree + Metrics */}
          <div className="rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0E1624] lg:col-span-5">
            <div className="relative flex flex-col items-center rounded-xl bg-slate-950 p-4">
              <svg viewBox="0 0 320 260" className="h-60 w-full max-w-xs">
                {/* Trachea */}
                <rect x="150" y="12" width="20" height="72" rx="6" fill="#1e293b" stroke={theme.stroke} strokeWidth="2" />
                {[24, 38, 52, 66].map((y) => (
                  <line key={y} x1="152" y1={y} x2="168" y2={y} stroke="#475569" strokeWidth="2" />
                ))}

                {/* Left & Right Lung Silhouettes */}
                <path
                  d="M145 78 C110 75, 58 105, 52 168 C48 210, 72 232, 118 228 C138 226, 146 210, 146 185 Z"
                  fill={theme.glow}
                  stroke={theme.stroke}
                  strokeWidth="2"
                />
                <path
                  d="M175 78 C210 75, 262 105, 268 168 C272 210, 248 232, 202 228 C182 226, 174 210, 174 185 Z"
                  fill={theme.glow}
                  stroke={theme.stroke}
                  strokeWidth="2"
                />

                {/* Main Bronchi & Bronchioles */}
                <path
                  d="M160 82 L120 120 L88 158 M120 120 L125 178 M160 82 L200 120 L232 158 M200 120 L195 178"
                  fill="none"
                  stroke="#e2e8f0"
                  strokeWidth="3.5"
                  strokeLinecap="round"
                />

                {/* Alveoli Clusters */}
                {[
                  [85, 165], [125, 185], [96, 198], [235, 165], [195, 185], [224, 198],
                ].map(([cx, cy], idx) => (
                  <circle
                    key={idx}
                    cx={cx}
                    cy={cy}
                    r="11"
                    fill={theme.stroke}
                    opacity="0.35"
                    className="animate-pulse-slow"
                  />
                ))}

                {/* Passive / Pregnancy Placental Overlay */}
                {item.id === 'passive' && (
                  <g>
                    <rect x="208" y="16" width="98" height="44" rx="10" fill="#4c0519" stroke="#fb7185" strokeWidth="1.5" />
                    <text x="217" y="34" fill="#fda4af" fontSize="9.5" fontFamily="monospace" fontWeight="700">
                      FETAL / CHILD
                    </text>
                    <text x="217" y="48" fill="#fde68a" fontSize="9" fontFamily="monospace">
                      CO → HbF ↑
                    </text>
                  </g>
                )}

                {/* Microscopic Cilia Strip Inset */}
                <rect x="18" y="218" width="284" height="32" rx="8" fill="#0f172a" stroke="#334155" />
                {Array.from({ length: 14 }).map((_, i) => (
                  <line
                    key={i}
                    x1={36 + i * 19}
                    y1={244}
                    x2={36 + i * 19}
                    y2={227}
                    stroke={ciliaStalled ? '#f43f5e' : '#22d3ee'}
                    strokeWidth="2.4"
                    strokeLinecap="round"
                    className={ciliaStalled ? 'animate-cilia-stalled' : 'animate-cilia'}
                  />
                ))}
                <text x="160" y="242" textAnchor="middle" fill="#cbd5e1" fontSize="9" fontFamily="monospace">
                  {ciliaStalled ? 'CILIA: PARALYZED / STALLED' : 'CILIA: IRRITATED / REDUCED BEAT'}
                </text>
              </svg>
            </div>

            {/* Quantitative Profile Bars */}
            <div className="mt-5 space-y-3">
              {metricRows.map((m) => (
                <div key={m.label}>
                  <div className="mb-1 flex justify-between text-xs font-medium text-slate-700 dark:text-slate-300">
                    <span>{m.label}</span>
                    <span className="font-mono-data">{m.val}%</span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                    <div className={`h-full rounded-full transition-all duration-500 ${m.bar}`} style={{ width: `${m.val}%` }} />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Scientific & Public Readout */}
          <div className="flex flex-col gap-4 lg:col-span-7">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0E1624]">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                  {pickText(item.label, lang, mode)}
                </h3>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${theme.badge}`}>
                  {mode === 'medical'
                    ? lang === 'en'
                      ? 'Medical / RS Module Depth'
                      : 'العمق الإكلينيكي (RS)'
                    : lang === 'en'
                      ? 'Public Reality Check'
                      : 'شرح مبسط للجمهور'}
                </span>
              </div>

              {/* Constituents chips */}
              <div className="mt-4 flex flex-wrap gap-2">
                {(lang === 'en' ? item.keyConstituents.en : item.keyConstituents.ar).map((chip) => (
                  <span
                    key={chip}
                    className="rounded-lg border border-slate-200 bg-slate-50 px-2.5 py-1 text-xs font-medium text-slate-700 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300"
                  >
                    {chip}
                  </span>
                ))}
              </div>

              {mode === 'public' ? (
                <div className="mt-5 space-y-4">
                  <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
                    {lang === 'en' ? item.publicSummary.en : item.publicSummary.ar}
                  </p>
                  <div className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-4 text-sm text-amber-900 dark:text-amber-200">
                    <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-400" />
                    <p>{lang === 'en' ? item.publicRealityCheck.en : item.publicRealityCheck.ar}</p>
                  </div>
                </div>
              ) : (
                <div className="mt-5 space-y-4">
                  <div>
                    <h4 className="flex items-center gap-2 text-sm font-bold text-cyan-700 dark:text-cyan-300">
                      <Activity className="h-4 w-4" />
                      {lang === 'en' ? item.medicalMechanisms.title.en : item.medicalMechanisms.title.ar}
                    </h4>
                    <ul className="mt-2.5 space-y-2 text-sm leading-relaxed text-slate-700 dark:text-slate-300">
                      {(lang === 'en' ? item.medicalMechanisms.points.en : item.medicalMechanisms.points.ar).map((pt, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-500" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Pharmacology & Cessation Box (always visible in Medical, concise tip in Public) */}
            <div className="rounded-2xl border border-cyan-500/30 bg-cyan-500/5 p-5 dark:bg-cyan-950/20">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-cyan-700 dark:text-cyan-300">
                <Pill className="h-4 w-4" />
                <span>
                  {lang === 'en'
                    ? 'Nicotine Receptor Pharmacology & Evidence-Based Cessation'
                    : 'فارماكولوجي مستقبلات النيكوتين وعلاجات الإقلاع'}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {lang === 'en' ? item.pharmacologyNote.en : item.pharmacologyNote.ar}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
