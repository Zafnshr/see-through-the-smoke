import { useState } from 'react';
import { CheckCircle2, AlertCircle, RotateCcw } from 'lucide-react';
import { TRAP_SCENARIOS, UI_COPY, type Lang } from '../data/bilingualContent';

interface EgyptTrapQuizProps {
  lang: Lang;
}

export function EgyptTrapQuiz({ lang }: EgyptTrapQuizProps) {
  const [answers, setAnswers] = useState<Record<string, boolean>>({});

  const answeredCount = Object.keys(answers).length;
  const correctCount = TRAP_SCENARIOS.filter(
    (s) => answers[s.id] !== undefined && answers[s.id] === s.isFact
  ).length;

  const progressRatio = answeredCount / TRAP_SCENARIOS.length;

  return (
    <section
      id="quiz"
      className="reveal-section border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-28"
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
              {UI_COPY.quizSection.title[lang]}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
              {UI_COPY.quizSection.sub[lang]}
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-2 text-sm font-bold text-[var(--ink)]">
              {UI_COPY.quizSection.scoreLabel[lang]}: {correctCount} / {TRAP_SCENARIOS.length}
            </div>
            {answeredCount > 0 && (
              <button
                type="button"
                onClick={() => setAnswers({})}
                className="surface-lift inline-flex items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-2 text-sm font-semibold text-[var(--ink)]"
              >
                <RotateCcw className="h-4 w-4" />
                {UI_COPY.quizSection.resetBtn[lang]}
              </button>
            )}
          </div>
        </div>

        {/* Continuous Progress Bar */}
        <div className="mt-8 h-1.5 w-full overflow-hidden rounded-full bg-[var(--line)]">
          <div
            className="track-glide h-full w-full rounded-full bg-[var(--accent)]"
            style={{ transform: `scaleX(${Math.max(0.03, progressRatio)})` }}
          />
        </div>

        <div className="mt-8 space-y-4">
          {TRAP_SCENARIOS.map((item) => {
            const chosen = answers[item.id];
            const hasAnswered = chosen !== undefined;
            const isCorrect = hasAnswered && chosen === item.isFact;

            return (
              <div
                key={item.id}
                className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-6 sm:p-7"
              >
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                  <div className="max-w-2xl">
                    <p className="text-xs font-bold text-[var(--accent)]">
                      {item.situation[lang]}
                    </p>
                    <p
                      className={`mt-2 text-xl text-[var(--ink)] sm:text-2xl ${
                        lang === 'ar' ? 'font-bold leading-relaxed' : 'font-serif'
                      }`}
                    >
                      {item.claim[lang]}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: false }))}
                      className={`rounded-full px-5 py-2.5 text-sm font-bold ${
                        chosen === false
                          ? 'bg-[var(--crimson)] text-white'
                          : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--crimson)]'
                      }`}
                    >
                      {UI_COPY.quizSection.mythBtn[lang]}
                    </button>
                    <button
                      type="button"
                      onClick={() => setAnswers((prev) => ({ ...prev, [item.id]: true }))}
                      className={`rounded-full px-5 py-2.5 text-sm font-bold ${
                        chosen === true
                          ? 'bg-[var(--teal)] text-white'
                          : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--teal)]'
                      }`}
                    >
                      {UI_COPY.quizSection.factBtn[lang]}
                    </button>
                  </div>
                </div>

                {hasAnswered && (
                  <div
                    className={`mt-5 flex items-start gap-3 rounded-xl p-4 text-sm leading-relaxed ${
                      isCorrect
                        ? 'bg-[var(--surface-teal)] text-[var(--ink)]'
                        : 'bg-[var(--surface-coral)] text-[var(--ink)]'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--teal)]" />
                    ) : (
                      <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[var(--crimson)]" />
                    )}
                    <div>
                      <span className="font-bold">
                        {isCorrect
                          ? UI_COPY.quizSection.correctBadge[lang]
                          : UI_COPY.quizSection.wrongBadge[lang]}
                      </span>{' '}
                      {item.verdict[lang]}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
