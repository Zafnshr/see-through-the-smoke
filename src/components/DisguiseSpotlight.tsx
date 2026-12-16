import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { SITE_COPY, SPOTLIGHT_ITEMS, type Lang } from '../data/content';

interface DisguiseSpotlightProps {
  lang: Lang;
}

export function DisguiseSpotlight({ lang }: DisguiseSpotlightProps) {
  const [idx, setIdx] = useState(0);
  const [lens, setLens] = useState<'illusion' | 'reality'>('illusion');
  const stageRef = useRef<HTMLDivElement>(null);
  const current = SPOTLIGHT_ITEMS[idx];

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !stageRef.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.spot-animate',
        { opacity: 0.2, y: 10 },
        { opacity: 1, y: 0, duration: 0.45, ease: 'power3.out', stagger: 0.04 }
      );
    }, stageRef);
    return () => ctx.revert();
  }, [idx, lens]);

  const progressPct = ((idx + 1) / SPOTLIGHT_ITEMS.length) * 100;

  return (
    <section
      id="truths"
      className="reveal-section border-t border-[var(--line)] bg-[var(--surface)] py-20 sm:py-28"
    >
      <div ref={stageRef} className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="max-w-2xl">
          <h2
            className={`leading-tight text-[var(--ink)] ${
              lang === 'ar'
                ? 'text-3xl font-bold sm:text-5xl'
                : 'font-serif text-4xl sm:text-5xl'
            }`}
          >
            {SITE_COPY.spotlight.title[lang]}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
            {SITE_COPY.spotlight.sub[lang]}
          </p>
        </div>

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="flex flex-wrap gap-2">
              {SPOTLIGHT_ITEMS.map((item, i) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => { setIdx(i); setLens('illusion'); }}
                  className={`rounded-full px-4 py-2 text-sm font-semibold ${
                    i === idx
                      ? 'bg-[var(--ink)] text-white'
                      : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--ink)]'
                  }`}
                >
                  {item.tab[lang]}
                </button>
              ))}
            </div>

            <div className="mt-8 border-t border-[var(--line)] pt-7">
              <h3
                className={`spot-animate leading-snug text-[var(--ink)] ${
                  lang === 'ar'
                    ? 'text-2xl font-bold sm:text-3xl'
                    : 'font-serif text-3xl sm:text-4xl'
                }`}
              >
                {current.headline[lang]}
              </h3>

              {/* Clean side-by-side Illusion vs Reality switcher inside text column (never over art!) */}
              <div className="mt-5 inline-flex rounded-full border border-[var(--line)] bg-[var(--bg)] p-1">
                <button
                  type="button"
                  onClick={() => setLens('illusion')}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                    lens === 'illusion'
                      ? 'bg-[var(--surface)] text-[var(--ink)] shadow-sm'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {SITE_COPY.spotlight.illusionTab[lang]}
                </button>
                <button
                  type="button"
                  onClick={() => setLens('reality')}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold ${
                    lens === 'reality'
                      ? 'bg-[var(--ember)] text-white shadow-sm'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {SITE_COPY.spotlight.realityTab[lang]}
                </button>
              </div>

              <p
                className={`spot-animate mt-5 rounded-[var(--radius-md)] border border-[var(--line)] p-5 text-base leading-relaxed ${
                  lens === 'reality'
                    ? 'bg-[var(--surface-ember)] text-[var(--ink)]'
                    : 'bg-[var(--bg)] text-[var(--ink-secondary)]'
                }`}
              >
                {lens === 'reality'
                  ? current.realitySummary[lang]
                  : current.illusionSummary[lang]}
              </p>

              <div className="spot-animate mt-7 flex items-baseline gap-4 border-t border-[var(--line)] pt-5">
                <span
                  className={`text-4xl text-[var(--accent)] ${
                    lang === 'ar' ? 'font-bold' : 'font-serif'
                  }`}
                >
                  {current.metricValue[lang]}
                </span>
                <span className="text-sm text-[var(--ink-muted)]">
                  {current.metricCaption[lang]}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="mb-3 h-1 w-full overflow-hidden rounded-full bg-[var(--line)]">
              <div
                className="track-glide h-full w-full rounded-full bg-[var(--accent)]"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
            <div className="spotlight-media-stage relative aspect-video overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--bg)]">
              {SPOTLIGHT_ITEMS.map((item, i) => {
                const isActiveItem = i === idx;
                return (
                  <div key={item.id} className="contents">
                    <img
                      src={item.surfaceImage}
                      alt={isActiveItem ? item.surfaceAlt[lang] : ''}
                      loading="eager"
                      decoding="sync"
                      aria-hidden={!isActiveItem || lens !== 'illusion'}
                      className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-200 ${
                        isActiveItem && lens === 'illusion' ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                    <img
                      src={item.realImage}
                      alt={isActiveItem ? item.realAlt[lang] : ''}
                      loading="eager"
                      decoding="sync"
                      aria-hidden={!isActiveItem || lens !== 'reality'}
                      className={`pointer-events-none absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-200 ${
                        isActiveItem && lens === 'reality' ? 'opacity-100' : 'opacity-0'
                      }`}
                    />
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <p className="mt-10 border-t border-[var(--line)] pt-4 text-xs text-[var(--ink-muted)]">
          {SITE_COPY.spotlight.sourceNote[lang]}
        </p>
      </div>
    </section>
  );
}
