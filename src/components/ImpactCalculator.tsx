import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { HABIT_PRESETS } from '../data/campaign';

export function ImpactCalculator() {
  const [presetId, setPresetId] = useState(HABIT_PRESETS[0].id);
  const current = HABIT_PRESETS.find((p) => p.id === presetId) ?? HABIT_PRESETS[0];
  const [count, setCount] = useState(current.defaultVal);

  const selectPreset = (id: string) => {
    const found = HABIT_PRESETS.find((p) => p.id === id) ?? HABIT_PRESETS[0];
    setPresetId(id);
    setCount(found.defaultVal);
  };

  const periodsPerYear =
    current.id === 'cigs' ? 365 : current.id === 'shisha' ? 52 : 12;

  const targetCost = Math.round(count * current.unitCostEgp * periodsPerYear);
  const targetHours = Math.round((count * current.smokeMinutesPerUnit * periodsPerYear) / 60);
  const weeklyHours = ((count * current.smokeMinutesPerUnit * (periodsPerYear / 52)) / 60).toFixed(1);

  const [displayCost, setDisplayCost] = useState(targetCost);
  const [displayHours, setDisplayHours] = useState(targetHours);
  const tweenVal = useRef({ cost: targetCost, hours: targetHours });

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) {
      setDisplayCost(targetCost);
      setDisplayHours(targetHours);
      tweenVal.current = { cost: targetCost, hours: targetHours };
      return;
    }

    const anim = gsap.to(tweenVal.current, {
      cost: targetCost,
      hours: targetHours,
      duration: 0.45,
      ease: 'power2.out',
      onUpdate: () => {
        setDisplayCost(Math.round(tweenVal.current.cost));
        setDisplayHours(Math.round(tweenVal.current.hours));
      },
    });
    return () => {
      anim.kill();
    };
  }, [targetCost, targetHours]);

  // Normalized annual smoke proportion bar (capped visually at 100% for 700 hrs/yr)
  const exposurePct = Math.max(4, Math.min(100, Math.round((targetHours / 700) * 100)));

  return (
    <section
      id="impact"
      className="reveal-section border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
              What one routine adds up to in a year.
            </h2>
            <p className="mt-4 text-lg text-[var(--ink-secondary)]">
              Slide to match a weekly or daily habit and see the real time and money it quietly consumes.
            </p>

            <div className="mt-8 flex flex-wrap gap-2.5">
              {HABIT_PRESETS.map((p) => {
                const selected = p.id === current.id;
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => selectPreset(p.id)}
                    className={`rounded-full px-5 py-2.5 text-sm font-medium ${
                      selected
                        ? 'bg-[var(--ink)] text-white'
                        : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {p.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)] p-8 sm:p-10 lg:col-span-7">
            <div className="flex items-baseline justify-between gap-4">
              <label
                htmlFor="habit-range"
                className="text-sm font-medium text-[var(--ink-muted)]"
              >
                {current.unitLabel}
              </label>
              <span className="font-serif text-5xl text-[var(--ink)]">{count}</span>
            </div>

            <input
              id="habit-range"
              type="range"
              min={current.min}
              max={current.max}
              step={current.step}
              value={count}
              onChange={(e) => setCount(Number(e.target.value))}
              className="gallery-slider mt-5"
            />

            <div className="mt-10 grid gap-8 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
              <div>
                <p className="font-serif text-4xl text-[var(--accent)]">
                  {displayCost.toLocaleString()} EGP
                </p>
                <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                  Spent per year (approximate local estimate)
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl text-[var(--ink)]">
                  {displayHours} hrs
                </p>
                <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                  Time spent inhaling smoke ({weeklyHours} hrs/wk)
                </p>
              </div>
              <div>
                <p className="font-serif text-4xl text-[var(--ink)]">20 min</p>
                <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                  Before pulse starts recovering once you stop
                </p>
              </div>
            </div>

            <div className="mt-7">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]">
                <div
                  className="track-glide h-full w-full rounded-full bg-[var(--ember)]"
                  style={{ transform: `scaleX(${exposurePct / 100})` }}
                />
              </div>
            </div>

            <p className="mt-6 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {current.keyInsight}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
