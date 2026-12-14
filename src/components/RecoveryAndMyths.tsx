import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ChevronDown } from 'lucide-react';
import { MYTH_ITEMS, RECOVERY_STEPS } from '../data/campaign';

export function RecoveryAndMyths() {
  const [stepIdx, setStepIdx] = useState(0);
  const [openMyth, setOpenMyth] = useState<number | null>(0);
  const activeStep = RECOVERY_STEPS[stepIdx];
  const copyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !copyRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.recovery-copy',
        { opacity: 0, y: 10 },
        { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out', stagger: 0.04 }
      );
    }, copyRef);
    return () => ctx.revert();
  }, [stepIdx]);

  const progressPct = ((stepIdx + 1) / RECOVERY_STEPS.length) * 100;

  return (
    <section
      id="recovery"
      className="reveal-section border-t border-[var(--line)] bg-[var(--surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-5">
            <h2 className="font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
              Your lungs start clearing sooner than you think.
            </h2>
            <p className="mt-4 text-lg text-[var(--ink-secondary)]">
              Select any milestone after a final smoke to see what shifts first.
            </p>
          </div>

          <div ref={copyRef} className="lg:col-span-7">
            <div className="flex flex-wrap gap-2">
              {RECOVERY_STEPS.map((s, idx) => {
                const selected = idx === stepIdx;
                return (
                  <button
                    key={s.time}
                    type="button"
                    onClick={() => setStepIdx(idx)}
                    className={`rounded-full px-4 py-2 text-sm font-medium ${
                      selected
                        ? 'bg-[var(--accent)] text-white'
                        : 'bg-[var(--bg)] text-[var(--ink-secondary)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {s.time}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 h-1 w-full overflow-hidden rounded-full bg-[var(--line)]">
              <div
                className="track-glide h-full w-full rounded-full bg-[var(--accent)]"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>

            <div className="pt-8">
              <p className="recovery-copy font-serif text-4xl text-[var(--ink)] sm:text-5xl">
                {activeStep.headline}
              </p>
              <p className="recovery-copy mt-3 max-w-xl text-base leading-relaxed text-[var(--ink-secondary)]">
                {activeStep.detail}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-20 border-t border-[var(--line)] pt-16">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h3 className="font-serif text-3xl text-[var(--ink)] sm:text-4xl">
                Common beliefs, checked honestly.
              </h3>
              <p className="mt-3 text-base text-[var(--ink-secondary)]">
                Tap any statement people repeat in cafes or at home to see the simple reality.
              </p>
            </div>

            <div className="divide-y divide-[var(--line)] border-t border-b border-[var(--line)] lg:col-span-8">
              {MYTH_ITEMS.map((item, idx) => {
                const isOpen = openMyth === idx;
                return (
                  <div key={item.myth} className="py-5">
                    <button
                      type="button"
                      onClick={() => setOpenMyth(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left"
                    >
                      <span className="font-serif text-2xl text-[var(--ink)] sm:text-[1.65rem]">
                        {item.myth}
                      </span>
                      <ChevronDown
                        className={`h-5 w-5 shrink-0 text-[var(--ink-muted)] ${
                          isOpen ? 'rotate-180 text-[var(--accent)]' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 max-w-2xl text-base leading-relaxed text-[var(--ink-secondary)]">
                        {item.truth}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
