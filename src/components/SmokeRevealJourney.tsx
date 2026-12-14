import { useState } from 'react';
import { DRAG_SCENES, UI_COPY, type Lang } from '../data/bilingualContent';

interface SmokeRevealJourneyProps {
  lang: Lang;
}

export function SmokeRevealJourney({ lang }: SmokeRevealJourneyProps) {
  const [sceneIdx, setSceneIdx] = useState(0);
  const [splitPct, setSplitPct] = useState(40);
  const scene = DRAG_SCENES[sceneIdx];

  return (
    <section
      id="journey"
      className="reveal-section border-t border-[var(--line)] bg-[var(--surface)] py-20 sm:py-28"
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
            {UI_COPY.dragSection.title[lang]}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
            {UI_COPY.dragSection.sub[lang]}
          </p>
        </div>

        {/* 4 Disguise Chapter Pills */}
        <div className="mt-10 flex flex-wrap gap-2.5">
          {DRAG_SCENES.map((item, idx) => {
            const active = idx === sceneIdx;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setSceneIdx(idx);
                  setSplitPct(40);
                }}
                className={`rounded-full px-5 py-2.5 text-sm font-bold ${
                  active
                    ? 'bg-[var(--ink)] text-white'
                    : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink-secondary)] hover:border-[var(--ink)] hover:text-[var(--ink)]'
                }`}
              >
                {item.tab[lang]}
              </button>
            );
          })}
        </div>

        {/* Unified Interactive Drag Split Stage + Copy */}
        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <div
              dir="ltr"
              className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--bg)] select-none"
            >
              {/* Base Layer: Illusion Scene (Nano Banana Illustration) */}
              <img
                src={scene.stageImage}
                alt={scene.alt[lang]}
                className="h-full w-full object-cover object-center"
              />

              {/* Reality Layer clipped to right side of handle */}
              <div
                className="absolute inset-0 bg-[var(--surface-tint)]"
                style={{
                  clipPath: `inset(0 0 0 ${splitPct}%)`,
                }}
              >
                <img
                  src={scene.stageImage}
                  alt={scene.alt[lang]}
                  className="h-full w-full object-cover object-center opacity-25 grayscale"
                />

                {/* Animated Vector Reality Callouts & Pins */}
                {scene.pins.map((pin) => {
                  const toneBg =
                    pin.tone === 'crimson'
                      ? 'bg-[var(--crimson)]'
                      : pin.tone === 'amber'
                      ? 'bg-[var(--amber)]'
                      : 'bg-[var(--accent)]';
                  return (
                    <div
                      key={pin.label.en}
                      className="breath-float absolute -translate-x-1/2 -translate-y-1/2"
                      style={{ insetInlineStart: `${pin.xPct}%`, top: `${pin.yPct}%` }}
                    >
                      <div
                        dir={lang === 'ar' ? 'rtl' : 'ltr'}
                        className={`rounded-full px-3.5 py-1.5 text-xs font-bold text-white shadow-md sm:text-sm ${toneBg}`}
                      >
                        {pin.label[lang]}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Vertical Split Hairline + Handle */}
              <div
                className="pointer-events-none absolute bottom-0 top-0 w-0.5 bg-[var(--accent)]"
                style={{ insetInlineStart: `${splitPct}%` }}
              >
                <div className="absolute start-1/2 top-1/2 flex h-10 w-10 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--surface)] bg-[var(--accent)] text-xs font-bold text-white shadow-md">
                  ↔
                </div>
              </div>

              {/* Corner Labels */}
              <span className="pointer-events-none absolute start-3 top-3 rounded-full bg-[var(--surface)] px-3 py-1 text-xs font-bold text-[var(--ink)]">
                {UI_COPY.dragSection.leftBadge[lang]}
              </span>
              <span className="pointer-events-none absolute end-3 top-3 rounded-full bg-[var(--crimson)] px-3 py-1 text-xs font-bold text-white">
                {UI_COPY.dragSection.rightBadge[lang]}
              </span>
            </div>

            {/* Accessible Keyboard & Touch Scrubber */}
            <div className="mt-4 flex items-center gap-4">
              <label
                htmlFor="smoke-split-slider"
                className="shrink-0 text-xs font-semibold text-[var(--ink-muted)]"
              >
                {UI_COPY.dragSection.sliderLabel[lang]}
              </label>
              <input
                id="smoke-split-slider"
                type="range"
                min={5}
                max={95}
                value={splitPct}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                className="gallery-slider"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <h3
              className={`leading-snug text-[var(--ink)] ${
                lang === 'ar'
                  ? 'text-2xl font-extrabold sm:text-3xl'
                  : 'font-serif text-3xl sm:text-4xl'
              }`}
            >
              {scene.headline[lang]}
            </h3>

            <div className="mt-6 space-y-4">
              <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--bg)] p-5">
                <p className="text-sm font-bold text-[var(--ink)]">
                  {scene.illusionTitle[lang]}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {scene.illusionDesc[lang]}
                </p>
              </div>

              <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface-coral)] p-5">
                <p className="text-sm font-bold text-[var(--crimson)]">
                  {scene.realityTitle[lang]}
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {scene.realityDesc[lang]}
                </p>
              </div>
            </div>

            <div className="mt-6 flex items-baseline gap-4 border-t border-[var(--line)] pt-5">
              <span
                className={`text-4xl text-[var(--accent)] ${
                  lang === 'ar' ? 'font-extrabold' : 'font-serif'
                }`}
              >
                {scene.figure[lang]}
              </span>
              <span className="text-sm text-[var(--ink-muted)]">
                {scene.figureCaption[lang]}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
