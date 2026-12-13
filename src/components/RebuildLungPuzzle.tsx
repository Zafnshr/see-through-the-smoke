import { useState } from 'react';
import { Award, CheckCircle2, ChevronLeft, ChevronRight, Puzzle, RotateCcw } from 'lucide-react';
import { LUNG_MYTHS } from '../data/myths';
import type { AudienceMode, Lang } from '../data/types';

interface RebuildLungPuzzleProps {
  lang: Lang;
  mode: AudienceMode;
}

const LOBE_PATHS = [
  'M148 56 C115 54, 72 78, 62 114 L145 114 Z',
  'M60 120 C54 146, 56 164, 60 176 L145 176 L145 120 Z',
  'M62 182 C70 218, 96 234, 134 228 C144 226, 146 212, 146 182 Z',
  'M172 56 C205 54, 248 78, 258 114 L175 114 Z',
  'M175 120 L260 120 C266 146, 264 164, 260 176 L175 176 Z',
  'M174 182 L258 182 C250 218, 224 234, 186 228 C176 226, 174 212, 174 182 Z',
];

export function RebuildLungPuzzle({ lang, mode }: RebuildLungPuzzleProps) {
  const [step, setStep] = useState(0);
  const [solved, setSolved] = useState<Record<string, boolean>>({});
  const [picked, setPicked] = useState<Record<string, number>>({});

  const myth = LUNG_MYTHS[step] ?? LUNG_MYTHS[0];
  const solvedCount = Object.values(solved).filter(Boolean).length;
  const isSolved = Boolean(solved[myth.id]);
  const chosen = picked[myth.id];
  const options = lang === 'en' ? myth.options.en : myth.options.ar;

  const chooseOption = (idx: number) => {
    setPicked((p) => ({ ...p, [myth.id]: idx }));
    if (idx === myth.correctIndex) {
      setSolved((s) => ({ ...s, [myth.id]: true }));
    }
  };

  return (
    <section id="puzzle" className="reveal-section border-b border-black/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold text-[#0B66FF]">
              <Puzzle className="h-3.5 w-3.5" />
              {lang === 'en' ? '03 · REBUILD THE LUNG' : '٠٣ · صلّح الرئة'}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#111318] sm:text-4xl">
              {lang === 'en' ? 'One myth at a time' : 'اكسر خرافة واحدة في كل خطوة'}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-full bg-[#0B66FF]/10 px-3.5 py-1.5 font-mono-data text-xs font-bold text-[#0B66FF]">
              {solvedCount} / {LUNG_MYTHS.length}
            </span>
            <button
              type="button"
              onClick={() => { setSolved({}); setPicked({}); setStep(0); }}
              className="rounded-full border border-black/10 bg-white p-2 text-[#525866] hover:text-[#111318]"
              aria-label="Reset puzzle"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* 6-Lobe Lung Visual */}
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-[0_20px_50px_rgba(17,19,24,0.05)] lg:col-span-5">
            <svg viewBox="0 0 320 250" className="mx-auto h-60 w-full max-w-xs">
              <rect x="152" y="14" width="16" height="44" rx="5" fill="#CBD5E1" />
              <path d="M160 52 L145 72 M160 52 L175 72" stroke="#94A3B8" strokeWidth="4" strokeLinecap="round" />
              {LUNG_MYTHS.map((m, i) => {
                const ok = Boolean(solved[m.id]);
                const current = i === step;
                return (
                  <path
                    key={m.id}
                    d={LOBE_PATHS[i]}
                    onClick={() => setStep(i)}
                    fill={ok ? 'rgba(11, 102, 255, 0.22)' : current ? 'rgba(220, 38, 38, 0.16)' : 'rgba(17, 19, 24, 0.05)'}
                    stroke={ok ? '#0B66FF' : current ? '#DC2626' : '#CBD5E1'}
                    strokeWidth={current ? '2.8' : '1.8'}
                    className="cursor-pointer transition-all duration-300"
                  />
                );
              })}
            </svg>

            {/* Step Dots */}
            <div className="mt-4 flex justify-center gap-2">
              {LUNG_MYTHS.map((m, i) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setStep(i)}
                  className={`h-2.5 rounded-full transition-all ${
                    i === step
                      ? 'w-7 bg-[#111318]'
                      : solved[m.id]
                        ? 'w-2.5 bg-[#0B66FF]'
                        : 'w-2.5 bg-black/15'
                  }`}
                  aria-label={`Myth ${i + 1}`}
                />
              ))}
            </div>
          </div>

          {/* Focused Single Myth Deck */}
          <div className="rounded-3xl border border-black/10 bg-white p-7 shadow-[0_20px_50px_rgba(17,19,24,0.05)] lg:col-span-7">
            <div className="flex items-center justify-between">
              <span className="font-mono-data text-xs font-semibold text-[#0B66FF]">
                {lang === 'en' ? myth.lobeLabel.en : myth.lobeLabel.ar}
              </span>
              {isSolved && <CheckCircle2 className="h-5 w-5 text-[#0B66FF]" />}
            </div>

            <h3 className="font-display mt-3 text-xl font-bold text-[#111318] sm:text-2xl">
              {lang === 'en' ? myth.mythStatement.en : myth.mythStatement.ar}
            </h3>

            <div className="mt-5 space-y-2.5">
              {options.map((opt, idx) => {
                const isPicked = chosen === idx;
                const isCorrect = idx === myth.correctIndex;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => chooseOption(idx)}
                    className={`w-full rounded-2xl border px-4 py-3 text-start text-sm font-medium transition ${
                      isPicked && isCorrect
                        ? 'border-[#0B66FF] bg-[#0B66FF]/[0.08] text-[#0B66FF]'
                        : isPicked && !isCorrect
                          ? 'border-[#DC2626] bg-[#FEF2F2] text-[#DC2626]'
                          : 'border-black/10 bg-[#FAFAF9] text-[#111318] hover:border-black/25'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {isSolved && (
              <p className="mt-4 rounded-2xl bg-[#EFF6FF] p-4 text-xs leading-relaxed text-[#1E3A8A]">
                {mode === 'medical'
                  ? lang === 'en' ? myth.medicalExplanation.en : myth.medicalExplanation.ar
                  : lang === 'en' ? myth.publicExplanation.en : myth.publicExplanation.ar}
              </p>
            )}

            {solvedCount === LUNG_MYTHS.length && (
              <div className="mt-4 flex items-center gap-2 text-xs font-bold text-[#0B66FF]">
                <Award className="h-4 w-4" />
                <span>{lang === 'en' ? 'All 6 lobes restored!' : 'تمت استعادة جميع الفصوص الستة!'}</span>
              </div>
            )}

            <div className="mt-6 flex items-center justify-between border-t border-black/[0.06] pt-4">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(0, s - 1))}
                disabled={step === 0}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#525866] disabled:opacity-30"
              >
                <ChevronLeft className="h-4 w-4" />
                <span>{lang === 'en' ? 'Prev' : 'السابق'}</span>
              </button>
              <button
                type="button"
                onClick={() => setStep((s) => Math.min(LUNG_MYTHS.length - 1, s + 1))}
                disabled={step === LUNG_MYTHS.length - 1}
                className="inline-flex items-center gap-1 rounded-full bg-[#111318] px-4 py-1.5 text-xs font-semibold text-white disabled:opacity-30"
              >
                <span>{lang === 'en' ? 'Next Myth' : 'التالي'}</span>
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
