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
      ? mode === 'medical' ? milestone.recoveryMedical : milestone.recoveryPublic
      : mode === 'medical' ? milestone.damageMedical : milestone.damagePublic;

  const pct = track === 'recovery' ? milestone.lungRecoveryPct : Math.max(12, 100 - milestone.lungRecoveryPct);

  return (
    <section id="timeline" className="reveal-section border-b border-black/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold text-[#0B66FF]">
              <Clock className="h-3.5 w-3.5" />
              {lang === 'en' ? '04 · TIME HORIZON' : '٠٤ · خط الزمن'}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#111318] sm:text-4xl">
              {lang === 'en' ? 'Quit recovery vs. continued smoke' : 'التعافي بعد التوقف مقابل الاستمرار'}
            </h2>
          </div>

          <div className="flex rounded-full bg-[#F1F3F5] p-1 text-xs font-semibold">
            <button
              type="button"
              onClick={() => setTrack('recovery')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
                track === 'recovery' ? 'bg-[#0B66FF] text-white' : 'text-[#525866]'
              }`}
            >
              <HeartPulse className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Quit Recovery' : 'التعافي'}</span>
            </button>
            <button
              type="button"
              onClick={() => setTrack('damage')}
              className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 transition ${
                track === 'damage' ? 'bg-[#DC2626] text-white' : 'text-[#525866]'
              }`}
            >
              <ShieldAlert className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Continued Exposure' : 'الاستمرار'}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 rounded-3xl border border-black/10 bg-white p-7 shadow-[0_20px_50px_rgba(17,19,24,0.05)]">
          <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
            {TIMELINE_MILESTONES.map((m, i) => (
              <button
                key={m.id}
                type="button"
                onClick={() => setIndex(i)}
                className={`rounded-full px-3 py-2 font-mono-data text-xs font-semibold transition ${
                  i === index
                    ? track === 'recovery' ? 'bg-[#0B66FF] text-white' : 'bg-[#DC2626] text-white'
                    : 'bg-[#F4F5F7] text-[#525866] hover:text-[#111318]'
                }`}
              >
                {lang === 'en' ? m.timeLabel.en : m.timeLabel.ar}
              </button>
            ))}
          </div>

          <input
            type="range"
            min={0}
            max={TIMELINE_MILESTONES.length - 1}
            step={1}
            value={index}
            onChange={(e) => setIndex(Number(e.target.value))}
            aria-label="Timeline scrubber"
            className="mt-5 w-full accent-[#0B66FF]"
          />

          <div className="mt-6 grid gap-6 md:grid-cols-12 md:items-center">
            <div className="md:col-span-8">
              <div className="font-mono-data text-xs font-semibold text-[#0B66FF]">
                {lang === 'en' ? milestone.timeLabel.en : milestone.timeLabel.ar}
              </div>
              <h3 className="font-display mt-1 text-2xl font-bold text-[#111318]">
                {lang === 'en' ? cardData.title : cardData.arTitle}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#525866] sm:text-base">
                {lang === 'en' ? cardData.body : cardData.arBody}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FAFAF9] p-5 text-center ring-1 ring-black/[0.06] md:col-span-4">
              <div className="text-xs font-medium text-[#525866]">
                {track === 'recovery'
                  ? lang === 'en' ? 'Airway Recovery' : 'مؤشر التعافي'
                  : lang === 'en' ? 'Remaining Reserve' : 'الاحتياطي المتبقي'}
              </div>
              <div className="font-display mt-1 text-4xl font-bold" style={{ color: track === 'recovery' ? '#0B66FF' : '#DC2626' }}>
                {pct}%
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
