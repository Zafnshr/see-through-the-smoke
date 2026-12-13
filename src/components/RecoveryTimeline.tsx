import { useState } from 'react';
import { Clock, HeartPulse, ShieldAlert } from 'lucide-react';
import { TIMELINE_MILESTONES } from '../data/timeline';
import type { AudienceMode, Lang } from '../data/types';

interface RecoveryTimelineProps {
  lang: Lang;
  mode: AudienceMode;
}

export function RecoveryTimeline({ lang, mode }: RecoveryTimelineProps) {
  const [track, setTrack] = useState<'recovery' | 'damage'>('recovery');
  const [index, setIndex] = useState(2);

  const milestone = TIMELINE_MILESTONES[index] ?? TIMELINE_MILESTONES[0];

  const cardData =
    track === 'recovery'
      ? mode === 'medical'
        ? milestone.recoveryMedical
        : milestone.recoveryPublic
      : mode === 'medical'
        ? milestone.damageMedical
        : milestone.damagePublic;

  return (
    <section id="timeline" className="border-b border-slate-200/80 py-14 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <Clock className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Time Horizon Simulator' : 'محاكاة التأثير مع الوقت'}
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {lang === 'en' ? 'Compare Cumulative Exposure vs. Quit Recovery' : 'قارن بين استمرار الضرر ومنحنى التعافي بعد الإقلاع'}
            </h2>
          </div>

          <div className="flex rounded-xl bg-slate-100 p-1 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800">
            <button
              type="button"
              onClick={() => setTrack('recovery')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                track === 'recovery'
                  ? 'bg-cyan-500 text-slate-950 shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <HeartPulse className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Quit Recovery' : 'التعافي بعد التوقف'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTrack('damage')}
              className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                track === 'damage'
                  ? 'bg-rose-500 text-white shadow-sm'
                  : 'text-slate-600 dark:text-slate-300'
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Continued Exposure' : 'استمرار التعرّض'}</span>
            </button>
          </div>
        </div>

        {/* Scrubber & Milestones */}
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0E1624]">
          <input
            type="range"
            min={0}
            max={TIMELINE_MILESTONES.length - 1}
            step={1}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            aria-label="Timeline milestone selector"
            className="w-full accent-cyan-500"
          />

          <div className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-6">
            {TIMELINE_MILESTONES.map((m, i) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`rounded-lg px-2 py-2 text-center font-mono-data text-xs font-semibold transition ${
                  i === index
                    ? track === 'recovery'
                      ? 'bg-cyan-500/15 text-cyan-700 ring-1 ring-cyan-500/50 dark:text-cyan-300'
                      : 'bg-rose-500/15 text-rose-700 ring-1 ring-rose-500/50 dark:text-rose-300'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-slate-900 dark:text-slate-400'
                }`}
              >
                {lang === 'en' ? m.timeLabel.en : m.timeLabel.ar}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <div className="font-mono-data text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                {lang === 'en' ? milestone.timeLabel.en : milestone.timeLabel.ar}
              </div>
              <h3 className="font-display mt-1 text-xl font-bold text-slate-900 dark:text-white">
                {lang === 'en' ? cardData.title : cardData.arTitle}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-slate-300 sm:text-base">
                {lang === 'en' ? cardData.body : cardData.arBody}
              </p>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900 md:col-span-4">
              <div className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {track === 'recovery'
                  ? lang === 'en'
                    ? 'Estimated Airway & Vascular Recovery Index'
                    : 'مؤشر تعافي الشعب والأوعية'
                  : lang === 'en'
                    ? 'Remaining Unburdened Reserve'
                    : 'الاحتياطي الرئوي المتبقي'}
              </div>
              <div className="font-display mt-1 text-3xl font-bold text-cyan-600 dark:text-cyan-400">
                {track === 'recovery' ? milestone.lungRecoveryPct : Math.max(12, 100 - milestone.lungRecoveryPct)}%
              </div>
              <div className="mt-2 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${track === 'recovery' ? 'bg-cyan-500' : 'bg-rose-500'}`}
                  style={{
                    width: `${track === 'recovery' ? milestone.lungRecoveryPct : Math.max(12, 100 - milestone.lungRecoveryPct)}%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
