import { useState } from 'react';
import { Award, CheckCircle2, Puzzle, RotateCcw, XCircle } from 'lucide-react';
import { LUNG_MYTHS } from '../data/myths';
import type { AudienceMode, Lang } from '../data/types';

interface RebuildLungPuzzleProps {
  lang: Lang;
  mode: AudienceMode;
}

const LOBE_PATHS = [
  // 0: Right Upper Lobe (viewer's left)
  'M148 56 C115 54, 72 78, 62 114 L145 114 Z',
  // 1: Right Middle Lobe
  'M60 120 C54 146, 56 164, 60 176 L145 176 L145 120 Z',
  // 2: Right Lower Lobe
  'M62 182 C70 218, 96 234, 134 228 C144 226, 146 212, 146 182 Z',
  // 3: Left Upper Lobe (viewer's right)
  'M172 56 C205 54, 248 78, 258 114 L175 114 Z',
  // 4: Lingula Segment
  'M175 120 L260 120 C266 146, 264 164, 260 176 L175 176 Z',
  // 5: Left Lower Lobe
  'M174 182 L258 182 C250 218, 224 234, 186 228 C176 226, 174 212, 174 182 Z',
];

export function RebuildLungPuzzle({ lang, mode }: RebuildLungPuzzleProps) {
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [selectedAnswers, setSelectedAnswers] = useState<Record<string, number>>({});

  const solvedCount = Object.values(solved).filter(Boolean).length;
  const allSolved = solvedCount === LUNG_MYTHS.length;

  const handleAnswer = (mythId: string, optionIdx: number, correctIdx: number) => {
    setSelectedAnswers((prev) => ({ ...prev, [mythId]: optionIdx }));
    if (optionIdx === correctIdx) {
      setSolved((prev) => ({ ...prev, [mythId]: true }));
    }
  };

  const resetPuzzle = () => {
    setSolved({});
    setSelectedAnswers({});
  };

  return (
    <section id="puzzle" className="border-b border-slate-200/80 py-14 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <Puzzle className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Interactive Awareness Puzzle' : 'لغز التوعية التفاعلي'}
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {lang === 'en' ? 'Rebuild the Lung: Bust 6 common myths to restore all lobes' : 'صلّح الرئة: اكسر ٦ خرافات شائعة عشان ترجّع الفصوص سليمة'}
            </h2>
          </div>

          <div className="flex items-center gap-3">
            <span className="rounded-xl bg-cyan-500/15 px-3.5 py-2 font-mono-data text-xs font-bold text-cyan-700 dark:text-cyan-300">
              {solvedCount} / {LUNG_MYTHS.length} {lang === 'en' ? 'Restored' : 'تم الإصلاح'}
            </span>
            <button
              type="button"
              onClick={resetPuzzle}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:border-cyan-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Reset' : 'إعادة'}</span>
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Sticky Lung Visualizer */}
          <div className="lg:col-span-4">
            <div className="sticky top-24 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-[#0E1624]">
              <div className="rounded-xl bg-slate-950 p-4">
                <svg viewBox="0 0 320 250" className="mx-auto h-64 w-full max-w-xs">
                  {/* Trachea */}
                  <rect x="152" y="14" width="16" height="44" rx="5" fill="#334155" />
                  <path d="M160 52 L145 72 M160 52 L175 72" stroke="#64748b" strokeWidth="4" strokeLinecap="round" />
                  {LUNG_MYTHS.map((myth, idx) => {
                    const isRestored = Boolean(solved[myth.id]);
                    return (
                      <path
                        key={myth.id}
                        d={LOBE_PATHS[idx]}
                        fill={isRestored ? 'rgba(34, 211, 238, 0.32)' : 'rgba(244, 63, 94, 0.25)'}
                        stroke={isRestored ? '#22d3ee' : '#fb7185'}
                        strokeWidth="2"
                        className="transition-all duration-500"
                      />
                    );
                  })}
                </svg>
              </div>

              <div className="mt-4">
                <div className="mb-1.5 flex justify-between text-xs font-semibold text-slate-700 dark:text-slate-300">
                  <span>{lang === 'en' ? 'Lung Restoration Progress' : 'نسبة استعادة الرئة'}</span>
                  <span className="font-mono-data">{Math.round((solvedCount / LUNG_MYTHS.length) * 100)}%</span>
                </div>
                <div className="h-2.5 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
                  <div
                    className="h-full rounded-full bg-cyan-500 transition-all duration-500"
                    style={{ width: `${(solvedCount / LUNG_MYTHS.length) * 100}%` }}
                  />
                </div>
              </div>

              {allSolved && (
                <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-500/40 bg-emerald-500/10 p-4 text-xs text-emerald-900 dark:text-emerald-200">
                  <Award className="mt-0.5 h-5 w-5 shrink-0 text-emerald-500" />
                  <div>
                    <p className="font-bold">
                      {lang === 'en' ? 'Airway Cleared · All 6 Myths Busted!' : 'ممتاز! تم كسر جميع الخرافات الست!'}
                    </p>
                    <p className="mt-1 opacity-90">
                      {lang === 'en'
                        ? 'You distinguished nicotine addiction from combustion carcinogens and exposed shisha, vape, and passive myths.'
                        : 'فرّقت بدقة بين إدمان النيكوتين ومسرطنات الاحتراق وكشفت خدع الشيشة والفيب والتدخين السلبي.'}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 6 Myth Cards */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {LUNG_MYTHS.map((myth) => {
              const isSolved = Boolean(solved[myth.id]);
              const chosen = selectedAnswers[myth.id];
              const isWrong = chosen !== undefined && chosen !== myth.correctIndex;
              const options = lang === 'en' ? myth.options.en : myth.options.ar;

              return (
                <div
                  key={myth.id}
                  className={`rounded-2xl border p-5 transition ${
                    isSolved
                      ? 'border-cyan-500/50 bg-cyan-500/5 dark:bg-cyan-950/15'
                      : 'border-slate-200 bg-white dark:border-slate-800 dark:bg-[#0E1624]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-data text-[11px] font-semibold text-cyan-600 dark:text-cyan-400">
                      {lang === 'en' ? myth.lobeLabel.en : myth.lobeLabel.ar}
                    </span>
                    {isSolved && <CheckCircle2 className="h-4 w-4 text-cyan-500" />}
                  </div>

                  <p className="mt-2 text-sm font-bold leading-snug text-slate-900 dark:text-white">
                    {lang === 'en' ? myth.mythStatement.en : myth.mythStatement.ar}
                  </p>

                  <div className="mt-3 space-y-2">
                    {options.map((opt, idx) => {
                      const picked = chosen === idx;
                      const correct = idx === myth.correctIndex;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleAnswer(myth.id, idx, myth.correctIndex)}
                          className={`w-full rounded-xl border px-3 py-2 text-start text-xs font-medium transition ${
                            picked && correct
                              ? 'border-cyan-500 bg-cyan-500/15 text-cyan-800 dark:text-cyan-200'
                              : picked && !correct
                                ? 'border-rose-500 bg-rose-500/15 text-rose-700 dark:text-rose-300'
                                : 'border-slate-200 bg-slate-50 text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300'
                          }`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>

                  {isWrong && (
                    <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-rose-600 dark:text-rose-400">
                      <XCircle className="h-3.5 w-3.5 shrink-0" />
                      <span>{lang === 'en' ? 'Not quite—look at what actually enters the airway.' : 'حاول تاني—فكر في اللي بيدخل الرئة فعلاً.'}</span>
                    </p>
                  )}

                  {isSolved && (
                    <p className="mt-3 rounded-xl bg-white/80 p-3 text-xs leading-relaxed text-slate-700 ring-1 ring-cyan-500/20 dark:bg-slate-900/90 dark:text-slate-200">
                      {mode === 'medical'
                        ? lang === 'en'
                          ? myth.medicalExplanation.en
                          : myth.medicalExplanation.ar
                        : lang === 'en'
                          ? myth.publicExplanation.en
                          : myth.publicExplanation.ar}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
