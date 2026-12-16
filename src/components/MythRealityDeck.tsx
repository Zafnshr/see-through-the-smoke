import { useState } from 'react';
import { CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { fmtNum, MYTH_CARDS, SITE_COPY, type Lang } from '../data/content';

interface MythRealityDeckProps {
  lang: Lang;
}

export function MythRealityDeck({ lang }: MythRealityDeckProps) {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});
  const answered = Object.keys(answers).length;
  const score = MYTH_CARDS.filter(
    (m) => answers[m.id] !== undefined && answers[m.id] === m.isFact
  ).length;

  const progress = answered / MYTH_CARDS.length;

  return (
    <section
      id="myths"
      className="reveal-section border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-2xl">
            <h2
              className={`leading-tight text-[var(--ink)] ${
                lang === 'ar'
                  ? 'text-3xl font-bold sm:text-5xl'
                  : 'font-serif text-4xl sm:text-5xl'
              }`}
            >
              {SITE_COPY.myths.title[lang]}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
              {SITE_COPY.myths.sub[lang]}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)]">
              {SITE_COPY.myths.scorePrefix[lang]}: {fmtNum(score, lang)} / {fmtNum(MYTH_CARDS.length, lang)}
            </span>
            <button
              type="button"
              onClick={() => setAnswers({})}
              disabled={answered === 0}
              className="surface-lift inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
            >
              <RotateCcw className="h-4 w-4" />
              {SITE_COPY.myths.resetBtn[lang]}
            </button>
          </div>
        </div>

        <div className="mt-8 h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]">
          <div
            className="track-glide h-full w-full rounded-full bg-[var(--accent)]"
            style={{ transform: `scaleX(${Math.max(0.03, progress)})` }}
          />
        </div>

        <div className="mt-8 space-y-4">
          {MYTH_CARDS.map((card) => {
            const picked = answers[card.id];
            const done = picked !== undefined;
            const correct = done && picked === card.isFact;

            return (
              <div
                key={card.id}
                className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-7"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-xs font-semibold text-[var(--accent)]">
                      {card.context[lang]}
                    </p>
                    <p
                      className={`mt-2 text-xl text-[var(--ink)] sm:text-2xl ${
                        lang === 'ar' ? 'font-bold leading-relaxed' : 'font-serif'
                      }`}
                    >
                      {card.claim[lang]}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [card.id]: false }))}
                      className={`rounded-full px-5 py-2.5 text-sm font-semibold ${
                        picked === false
                          ? 'bg-[var(--ember)] text-white'
                          : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--ember)]'
                      }`}
                    >
                      {SITE_COPY.myths.mythBtn[lang]}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((p) => ({ ...p, [card.id]: true }))}
                      className={`rounded-full px-5 py-2.5 text-sm font-semibold ${
                        picked === true
                          ? 'bg-[var(--teal)] text-white'
                          : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--teal)]'
                      }`}
                    >
                      {SITE_COPY.myths.factBtn[lang]}
                    </button>
                  </div>
                </div>

                {done && (
                  <div
                    className={`mt-5 flex items-start gap-3 rounded-xl p-4 text-sm leading-relaxed ${
                      correct
                        ? 'bg-[var(--surface-teal)] text-[var(--ink)]'
                        : 'bg-[var(--surface-ember)] text-[var(--ink)]'
                    }`}
                  >
                    {correct ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--teal)]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--ember)]" />
                    )}
                    <div>
                      <span className="font-bold">
                        {correct ? SITE_COPY.myths.rightLabel[lang] : SITE_COPY.myths.wrongLabel[lang]}
                      </span>{' '}
                      {card.answer[lang]}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <p className="mt-8 border-t border-[var(--line)] pt-4 text-xs text-[var(--ink-muted)]">
          {SITE_COPY.myths.sourceNote[lang]}
        </p>
      </div>
    </section>
  );
}
