import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { DISGUISES } from '../data/campaign';

export function DisguisesSection() {
  const [activeId, setActiveId] = useState(DISGUISES[0].id);
  const activeIndex = Math.max(0, DISGUISES.findIndex((d) => d.id === activeId));
  const current = DISGUISES[activeIndex] ?? DISGUISES[0];
  const stageRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !stageRef.current) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.disguise-swap',
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.48, ease: 'power3.out', stagger: 0.05 }
      );
      gsap.fromTo(
        '.disguise-plate',
        { opacity: 0.25 },
        { opacity: 1, duration: 0.55, ease: 'power2.out' }
      );
    }, stageRef);

    return () => ctx.revert();
  }, [activeId]);

  const progressPct = ((activeIndex + 1) / DISGUISES.length) * 100;

  return (
    <section
      id="truths"
      className="reveal-section border-t border-[var(--line)] bg-[var(--surface)] py-20 sm:py-28"
    >
      <div ref={stageRef} className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="max-w-2xl">
          <h2 className="font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
            Four everyday disguises, one plain truth.
          </h2>
          <p className="mt-4 text-lg text-[var(--ink-secondary)]">
            Pick a habit below to strip away sweet scents, cool glass water, and open-window illusions.
          </p>
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap gap-2.5">
              {DISGUISES.map((item) => {
                const selected = item.id === current.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveId(item.id)}
                    className={`rounded-full px-5 py-2.5 text-sm font-medium ${
                      selected
                        ? 'bg-[var(--ink)] text-white'
                        : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="mt-8 border-t border-[var(--line)] pt-8">
              <h3 className="disguise-swap font-serif text-3xl leading-snug text-[var(--ink)] sm:text-4xl">
                {current.headline}
              </h3>
              <p className="disguise-swap mt-4 text-base leading-relaxed text-[var(--ink-secondary)]">
                {current.summary}
              </p>

              <div className="disguise-swap mt-8 flex items-baseline gap-5 border-t border-[var(--line)] pt-6">
                <span className="font-serif text-4xl text-[var(--accent)]">
                  {current.factFigure}
                </span>
                <span className="text-sm leading-snug text-[var(--ink-muted)]">
                  {current.factCaption}
                </span>
              </div>

              <p className="disguise-swap mt-5 text-sm font-medium text-[var(--ink)]">
                {current.takeaway}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-[var(--line)]">
              <div
                className="track-glide h-full w-full rounded-full bg-[var(--accent)]"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
            <div className="overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--bg)]">
              <img
                key={current.image}
                src={current.image}
                alt={current.alt}
                className="disguise-plate aspect-video w-full object-cover object-center"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
