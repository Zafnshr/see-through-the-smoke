import { useState } from 'react';
import { Check, Wind, RotateCcw } from 'lucide-react';
import { PUZZLE_SWAPS, UI_COPY, type Lang } from '../data/bilingualContent';

interface ClearAirPuzzleProps {
  lang: Lang;
}

export function ClearAirPuzzle({ lang }: ClearAirPuzzleProps) {
  const [placed, setPlaced] = useState<string[]>([]);

  const togglePiece = (id: string) => {
    setPlaced((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const count = placed.length;
  const complete = count === PUZZLE_SWAPS.length;

  return (
    <section
      id="puzzle"
      className="reveal-section border-t border-[var(--line)] bg-[var(--surface)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              className={`leading-tight text-[var(--ink)] ${
                lang === 'ar'
                  ? 'text-3xl font-extrabold sm:text-5xl'
                  : 'font-serif text-4xl sm:text-5xl'
              }`}
            >
              {UI_COPY.puzzleSection.title[lang]}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
              {UI_COPY.puzzleSection.sub[lang]}
            </p>
          </div>

          {count > 0 && (
            <button
              type="button"
              onClick={() => setPlaced([])}
              className="surface-lift inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--bg)] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
            >
              <RotateCcw className="h-4 w-4" />
              {UI_COPY.puzzleSection.resetPuzzle[lang]}
            </button>
          )}
        </div>

        <div className="mt-12 grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Interactive Stylized Breathing Tree-Lung Canvas (zero gore!) */}
          <div className="flex flex-col items-center justify-center rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--bg)] p-8 lg:col-span-6">
            <svg
              viewBox="0 0 360 300"
              className="w-full max-w-sm"
              role="img"
              aria-label="Clean breath interactive lung tree visual puzzle"
            >
              {/* Central Windpipe */}
              <rect
                x="170"
                y="22"
                width="20"
                height="86"
                rx="10"
                fill="var(--line)"
              />

              {/* Quadrant 1 (Top-Left Airway): p1 */}
              <path
                d="M164 82 C110 68 62 92 48 148 L164 148 Z"
                fill={placed.includes('p1') ? 'var(--teal)' : 'var(--line)'}
              />
              {/* Quadrant 2 (Bottom-Left): p2 */}
              <path
                d="M48 156 C42 222 86 258 146 254 C158 252 164 238 164 220 L164 156 Z"
                fill={placed.includes('p2') ? 'var(--accent)' : 'var(--line)'}
              />
              {/* Quadrant 3 (Top-Right): p3 */}
              <path
                d="M196 82 C250 68 298 92 312 148 L196 148 Z"
                fill={placed.includes('p3') ? 'var(--accent)' : 'var(--line)'}
              />
              {/* Quadrant 4 (Bottom-Right Home Shield): p4 */}
              <path
                d="M312 156 C318 222 274 258 214 254 C202 252 196 238 196 220 L196 156 Z"
                fill={placed.includes('p4') ? 'var(--teal)' : 'var(--line)'}
              />

              {/* Clean Air Leaf Branches overlay */}
              <g
                stroke="var(--surface)"
                strokeWidth="5"
                strokeLinecap="round"
                fill="none"
              >
                <path d="M180 95 L125 130 L90 190" />
                <path d="M125 130 L105 110" />
                <path d="M180 95 L235 130 L270 190" />
                <path d="M235 130 L255 110" />
              </g>

              {/* Floating clean oxygen bubbles appear per unlocked swap */}
              {placed.includes('p1') && (
                <circle cx="88" cy="112" r="9" fill="var(--surface-tint)" />
              )}
              {placed.includes('p2') && (
                <circle cx="110" cy="212" r="11" fill="var(--surface-tint)" />
              )}
              {placed.includes('p3') && (
                <circle cx="272" cy="112" r="9" fill="var(--surface-tint)" />
              )}
              {placed.includes('p4') && (
                <circle cx="250" cy="212" r="11" fill="var(--surface-tint)" />
              )}
            </svg>

            <div className="mt-4 text-center">
              <p
                className={`text-2xl text-[var(--ink)] ${
                  lang === 'ar' ? 'font-extrabold' : 'font-serif'
                }`}
              >
                {complete
                  ? UI_COPY.puzzleSection.completeTitle[lang]
                  : lang === 'ar'
                  ? `تم فتح ${count} من ${PUZZLE_SWAPS.length}`
                  : `${count} / ${PUZZLE_SWAPS.length}`}
              </p>
              {complete && (
                <p className="mt-2 max-w-sm text-sm text-[var(--teal)]">
                  {UI_COPY.puzzleSection.completeDesc[lang]}
                </p>
              )}
            </div>
          </div>

          {/* 4 Tactile Swap Pieces */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
            {PUZZLE_SWAPS.map((piece) => {
              const active = placed.includes(piece.id);
              return (
                <button
                  key={piece.id}
                  type="button"
                  onClick={() => togglePiece(piece.id)}
                  className={`flex flex-col justify-between rounded-[var(--radius-md)] border p-6 text-start ${
                    active
                      ? 'border-[var(--teal)] bg-[var(--surface-teal)]'
                      : 'border-[var(--line)] bg-[var(--bg)] hover:border-[var(--ink)]'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-lg font-bold ${
                          active ? 'text-[var(--teal)]' : 'text-[var(--ink)]'
                        }`}
                      >
                        {piece.title[lang]}
                      </span>
                      <span
                        className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
                          active
                            ? 'bg-[var(--teal)] text-white'
                            : 'border border-[var(--line)] bg-[var(--surface)] text-[var(--ink-muted)]'
                        }`}
                      >
                        {active ? (
                          <Check className="h-4 w-4" />
                        ) : (
                          <Wind className="h-3.5 w-3.5" />
                        )}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
                      {piece.swapPrompt[lang]}
                    </p>
                  </div>

                  <p className="mt-4 text-xs font-bold text-[var(--teal)]">
                    {active ? piece.unlockedGain[lang] : ''}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
