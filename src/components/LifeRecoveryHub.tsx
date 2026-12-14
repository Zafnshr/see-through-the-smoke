import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check } from 'lucide-react';
import {
  EGP_GOALS,
  HABIT_PRESETS,
  RECOVERY_TICKS,
  UI_COPY,
  type Lang,
} from '../data/bilingualContent';

interface LifeRecoveryHubProps {
  lang: Lang;
}

export function LifeRecoveryHub({ lang }: LifeRecoveryHubProps) {
  const [presetId, setPresetId] = useState<'cigs' | 'shisha' | 'vape'>('cigs');
  const current = HABIT_PRESETS.find((p) => p.id === presetId) ?? HABIT_PRESETS[0];
  const [count, setCount] = useState(current.defaultVal);
  const [tickIdx, setTickIdx] = useState(0);

  const periodsPerYear =
    current.id === 'cigs' ? 365 : current.id === 'shisha' ? 52 : 12;

  const targetEgp = Math.round(count * current.unitCostEgp * periodsPerYear);
  const targetHours = Math.round((count * current.minutesPerUnit * periodsPerYear) / 60);

  const [displayEgp, setDisplayEgp] = useState(targetEgp);
  const [displayHours, setDisplayHours] = useState(targetHours);
  const animRef = useRef({ egp: targetEgp, hrs: targetHours });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplayEgp(targetEgp);
      setDisplayHours(targetHours);
      animRef.current = { egp: targetEgp, hrs: targetHours };
      return;
    }
    const tw = gsap.to(animRef.current, {
      egp: targetEgp,
      hrs: targetHours,
      duration: 0.45,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayEgp(Math.round(animRef.current.egp));
        setDisplayHours(Math.round(animRef.current.hrs));
      },
    });
    return () => {
      tw.kill();
    };
  }, [targetEgp, targetHours]);

  const activeTick = RECOVERY_TICKS[tickIdx];
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset =
    circumference - (activeTick.progressPct / 100) * circumference;

  return (
    <section
      id="saver"
      className="reveal-section border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="max-w-2xl">
          <h2
            className={`leading-tight text-[var(--ink)] ${
              lang === 'ar'
                ? 'text-3xl font-extrabold sm:text-5xl'
                : 'font-serif text-4xl sm:text-5xl'
            }`}
          >
            {UI_COPY.hubSection.title[lang]}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
            {UI_COPY.hubSection.sub[lang]}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          {/* Left: Habit EGP & Time Saver */}
          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)] p-7 sm:p-9 lg:col-span-6">
            <div className="flex flex-wrap gap-2">
              {HABIT_PRESETS.map((p) => {
                const selected = p.id === presetId;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setPresetId(p.id);
                      setCount(p.defaultVal);
                    }}
                    className={`rounded-full px-4 py-2 text-sm font-bold ${
                      selected
                        ? 'bg-[var(--ink)] text-white'
                        : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink-secondary)]'
                    }`}
                  >
                    {p.label[lang]}
                  </button>
                );
              })}
            </div>

            <div className="mt-7 flex items-baseline justify-between gap-4">
              <label
                htmlFor="hub-habit-slider"
                className="text-sm font-semibold text-[var(--ink-muted)]"
              >
                {current.unitLabel[lang]}
              </label>
              <span
                className={`text-4xl text-[var(--ink)] ${
                  lang === 'ar' ? 'font-extrabold' : 'font-serif'
                }`}
              >
                {count}
              </span>
            </div>

            <input
              id="hub-habit-slider"
              type="range"
              min={current.min}
              max={current.max}
              step={current.step}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="gallery-slider mt-4"
            />

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-6">
              <div>
                <p
                  className={`text-3xl text-[var(--accent)] sm:text-4xl ${
                    lang === 'ar' ? 'font-extrabold' : 'font-serif'
                  }`}
                >
                  {displayEgp.toLocaleString()}
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--ink-muted)]">
                  {UI_COPY.hubSection.egpUnit[lang]}
                </p>
              </div>
              <div>
                <p
                  className={`text-3xl text-[var(--ink)] sm:text-4xl ${
                    lang === 'ar' ? 'font-extrabold' : 'font-serif'
                  }`}
                >
                  {displayHours}
                </p>
                <p className="mt-1 text-xs font-semibold text-[var(--ink-muted)]">
                  {UI_COPY.hubSection.hoursUnit[lang]}
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-[var(--line)] pt-6">
              <p className="text-xs font-bold text-[var(--ink-muted)]">
                {UI_COPY.hubSection.goalsTitle[lang]}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {EGP_GOALS.map((g) => {
                  const unlocked = displayEgp >= g.thresholdEgp;
                  return (
                    <span
                      key={g.thresholdEgp}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-bold ${
                        unlocked
                          ? 'bg-[var(--surface-teal)] text-[var(--teal)]'
                          : 'bg-[var(--bg)] text-[var(--ink-muted)] opacity-60'
                      }`}
                    >
                      {unlocked && <Check className="h-3.5 w-3.5" />}
                      {g.label[lang]}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive Animated Circular Recovery Clock */}
          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)] p-7 sm:p-9 lg:col-span-6">
            <p className="text-sm font-bold text-[var(--accent)]">
              {UI_COPY.hubSection.clockLabel[lang]}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {RECOVERY_TICKS.map((tick, idx) => {
                const active = idx === tickIdx;
                return (
                  <button
                    key={tick.time.en}
                    type="button"
                    onClick={() => setTickIdx(idx)}
                    className={`rounded-full px-4 py-2 text-xs font-bold sm:text-sm ${
                      active
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {tick.time[lang]}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="relative h-36 w-36 shrink-0">
                <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="var(--line)"
                    strokeWidth="12"
                  />
                  <circle
                    cx="70"
                    cy="70"
                    r={radius}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circumference}
                    strokeDashoffset={dashOffset}
                    className="ring-glide"
                  />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
                  <span className="text-lg font-extrabold text-[var(--ink)]">
                    {activeTick.shortLabel[lang]}
                  </span>
                </div>
              </div>

              <div>
                <h3
                  className={`text-2xl leading-snug text-[var(--ink)] sm:text-3xl ${
                    lang === 'ar' ? 'font-extrabold' : 'font-serif'
                  }`}
                >
                  {activeTick.headline[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {activeTick.detail[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
