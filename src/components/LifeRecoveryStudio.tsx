import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Check } from 'lucide-react';
import {
  EGP_GOALS,
  fmtNum,
  HABIT_PRESETS,
  HEALING_STEPS,
  SITE_COPY,
  type Lang,
} from '../data/content';

interface LifeRecoveryStudioProps {
  lang: Lang;
}

export function LifeRecoveryStudio({ lang }: LifeRecoveryStudioProps) {
  const [presetId, setPresetId] = useState<'cigs' | 'shisha' | 'vape'>('cigs');
  const current = HABIT_PRESETS.find((p) => p.id === presetId) ?? HABIT_PRESETS[0];
  const [count, setCount] = useState(current.def);
  const [stepIdx, setStepIdx] = useState(0);

  const targetEgp = Math.round(count * current.cost * current.mult);
  const targetHrs = Math.round((count * current.mins * current.mult) / 60);

  const [dispEgp, setDispEgp] = useState(targetEgp);
  const [dispHrs, setDispHrs] = useState(targetHrs);
  const animObj = useRef({ egp: targetEgp, hrs: targetHrs });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDispEgp(targetEgp);
      setDispHrs(targetHrs);
      animObj.current = { egp: targetEgp, hrs: targetHrs };
      return;
    }
    const tw = gsap.to(animObj.current, {
      egp: targetEgp,
      hrs: targetHrs,
      duration: 0.45,
      ease: 'power2.out',
      onUpdate: () => {
        setDispEgp(Math.round(animObj.current.egp));
        setDispHrs(Math.round(animObj.current.hrs));
      },
    });
    return () => {
      tw.kill();
    };
  }, [targetEgp, targetHrs]);

  const activeStep = HEALING_STEPS[stepIdx];
  const r = 56;
  const circ = 2 * Math.PI * r;
  const offset = circ - (activeStep.pct / 100) * circ;

  return (
    <section
      id="recovery"
      className="reveal-section border-t border-[var(--line)] bg-[var(--surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="max-w-2xl">
          <h2
            className={`leading-tight text-[var(--ink)] ${
              lang === 'ar'
                ? 'text-3xl font-bold sm:text-5xl'
                : 'font-serif text-4xl sm:text-5xl'
            }`}
          >
            {SITE_COPY.studio.title[lang]}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
            {SITE_COPY.studio.sub[lang]}
          </p>
        </div>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--bg)] p-7 sm:p-9 lg:col-span-6">
            <div className="flex flex-wrap gap-2">
              {HABIT_PRESETS.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPresetId(p.id);
                    setCount(p.def);
                  }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    p.id === presetId
                      ? 'bg-[var(--ink)] text-white'
                      : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {p.label[lang]}
                </button>
              ))}
            </div>

            <div className="mt-7 flex items-baseline justify-between gap-4">
              <label
                htmlFor="studio-range"
                className="text-sm font-semibold text-[var(--ink-muted)]"
              >
                {current.unit[lang]}
              </label>
              <span
                className={`text-4xl text-[var(--ink)] ${
                  lang === 'ar' ? 'font-bold' : 'font-serif'
                }`}
              >
                {fmtNum(count, lang)}
              </span>
            </div>

            <input
              id="studio-range"
              type="range"
              min={current.min}
              max={current.max}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="gallery-slider mt-4"
            />

            <div className="mt-8 grid grid-cols-2 gap-6 border-t border-[var(--line)] pt-6">
              <div>
                <p
                  className={`text-3xl text-[var(--accent)] sm:text-4xl ${
                    lang === 'ar' ? 'font-bold' : 'font-serif'
                  }`}
                >
                  {fmtNum(dispEgp, lang)}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                  {SITE_COPY.studio.egpSaved[lang]}
                </p>
              </div>
              <div>
                <p
                  className={`text-3xl text-[var(--ink)] sm:text-4xl ${
                    lang === 'ar' ? 'font-bold' : 'font-serif'
                  }`}
                >
                  {fmtNum(dispHrs, lang)}
                </p>
                <p className="mt-1 text-xs font-medium text-[var(--ink-muted)]">
                  {SITE_COPY.studio.hoursSaved[lang]}
                </p>
              </div>
            </div>

            <div className="mt-7 border-t border-[var(--line)] pt-6">
              <p className="text-xs font-semibold text-[var(--ink-muted)]">
                {SITE_COPY.studio.goalsTitle[lang]}
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                {EGP_GOALS.map((g) => {
                  const ok = dispEgp >= g.threshold;
                  return (
                    <span
                      key={g.threshold}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                        ok
                          ? 'bg-[var(--surface-teal)] text-[var(--teal)]'
                          : 'bg-[var(--surface)] text-[var(--ink-muted)] opacity-55'
                      }`}
                    >
                      {ok && <Check className="h-3.5 w-3.5" />}
                      {g.label[lang]}
                    </span>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--bg)] p-7 sm:p-9 lg:col-span-6">
            <p className="text-sm font-semibold text-[var(--accent)]">
              {SITE_COPY.studio.clockLabel[lang]}
            </p>

            <div className="mt-5 flex flex-wrap gap-2">
              {HEALING_STEPS.map((st, idx) => (
                <button
                  key={st.time.en}
                  type="button"
                  onClick={() => setStepIdx(idx)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold sm:text-sm ${
                    idx === stepIdx
                      ? 'bg-[var(--accent)] text-white'
                      : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)]'
                  }`}
                >
                  {st.time[lang]}
                </button>
              ))}
            </div>

            <div className="mt-8 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
              <div className="relative h-36 w-36 shrink-0">
                <svg viewBox="0 0 140 140" className="h-full w-full -rotate-90" aria-hidden="true">
                  <circle cx="70" cy="70" r={r} fill="none" stroke="var(--line)" strokeWidth="12" />
                  <circle
                    cx="70"
                    cy="70"
                    r={r}
                    fill="none"
                    stroke="var(--accent)"
                    strokeWidth="12"
                    strokeLinecap="round"
                    strokeDasharray={circ}
                    strokeDashoffset={offset}
                    className="ring-glide"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-lg font-bold text-[var(--ink)]">
                    {activeStep.badge[lang]}
                  </span>
                </div>
              </div>

              <div>
                <h3
                  className={`text-2xl leading-snug text-[var(--ink)] sm:text-3xl ${
                    lang === 'ar' ? 'font-bold' : 'font-serif'
                  }`}
                >
                  {activeStep.head[lang]}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {activeStep.desc[lang]}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 space-y-1.5 border-t border-[var(--line)] pt-4 text-xs text-[var(--ink-muted)]">
          <p>{SITE_COPY.studio.disclaimer[lang]}</p>
          <p>{SITE_COPY.studio.sourceNote[lang]}</p>
        </div>
      </div>
    </section>
  );
}
