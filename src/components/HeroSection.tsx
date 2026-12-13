import { ArrowDownRight, BookOpen, Clapperboard, Clock, ShieldCheck } from 'lucide-react';
import type { AudienceMode, Lang } from '../data/types';
import { pickText, UI_COPY } from '../data/i18n';

interface HeroSectionProps {
  lang: Lang;
  mode: AudienceMode;
  onOpenEvidence: () => void;
}

export function HeroSection({ lang, mode, onOpenEvidence }: HeroSectionProps) {
  const headline = mode === 'medical' ? pickText(UI_COPY.hero.headlineMedical, lang, mode) : pickText(UI_COPY.hero.headlinePublic, lang, mode);

  return (
    <section className="relative overflow-hidden border-b border-slate-200/80 py-14 dark:border-slate-800/80 sm:py-20">
      {/* Subtle clinical grid backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, rgba(34,211,238,0.16), transparent 40%), radial-gradient(circle at 80% 10%, rgba(244,63,94,0.14), transparent 36%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-7">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 dark:border-slate-800 dark:bg-slate-900/80 dark:text-slate-300">
            <ShieldCheck className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>{pickText(UI_COPY.hero.moduleLine, lang, mode)}</span>
          </div>

          <h1 className="font-display max-w-3xl text-3xl font-bold leading-tight tracking-tight text-slate-900 dark:text-white sm:text-5xl">
            {headline}
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 dark:text-slate-300 sm:text-lg">
            {pickText(UI_COPY.hero.subPublic, lang, mode)}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#xray"
              className="inline-flex items-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-slate-800 dark:bg-cyan-500 dark:text-slate-950 dark:hover:bg-cyan-400"
            >
              <span>{pickText(UI_COPY.hero.ctaPrimary, lang, mode)}</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <button
              type="button"
              onClick={onOpenEvidence}
              className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-800 transition hover:border-cyan-500/60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200"
            >
              <BookOpen className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
              <span>{pickText(UI_COPY.hero.ctaSecondary, lang, mode)}</span>
            </button>
          </div>

          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-500 dark:text-slate-400">
            <span>{lang === 'en' ? '4 Exposure Labs (incl. Pregnancy & Child)' : '٤ مختبرات تعرّض (تشمل الحمل والأطفال)'}</span>
            <span>·</span>
            <span>{lang === 'en' ? '6-Piece Lung Myth Puzzle' : 'لغز الرئة من ٦ خرافات'}</span>
            <span>·</span>
            <span>{lang === 'en' ? '3 Printable Posters + Executive PDF' : '٣ بوسترات للطباعة + ملف تنفيذي PDF'}</span>
          </div>
        </div>

        {/* Right Reserved 90s Video Hybrid Slot */}
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-dashed border-cyan-500/50 bg-white/90 p-5 shadow-lg dark:border-cyan-400/40 dark:bg-[#0E1624]/95">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-700 dark:text-amber-300">
                <Clapperboard className="h-3.5 w-3.5" />
                {pickText(UI_COPY.videoSlot.badge, lang, mode)}
              </span>
              <span className="inline-flex items-center gap-1 font-mono-data text-xs text-slate-500 dark:text-slate-400">
                <Clock className="h-3.5 w-3.5" />
                01:30 / 05:00 max
              </span>
            </div>

            {/* Aspect 16:9 Stage Frame */}
            <div className="mt-4 flex aspect-video flex-col items-center justify-center rounded-xl border border-slate-200 bg-slate-950 p-5 text-center text-slate-100 dark:border-slate-800">
              <div className="mb-3 flex h-12 w-12 items-center justify-center rounded-full border border-cyan-400/40 bg-cyan-500/15 text-cyan-300">
                <Clapperboard className="h-5 w-5" />
              </div>
              <h2 className="font-display text-base font-bold text-white">
                {pickText(UI_COPY.videoSlot.title, lang, mode)}
              </h2>
              <p className="mt-2 max-w-sm text-xs leading-relaxed text-slate-300">
                {pickText(UI_COPY.videoSlot.desc, lang, mode)}
              </p>
            </div>

            {/* Planned Storyboard Beats */}
            <div className="mt-4 space-y-2">
              {(lang === 'en' ? UI_COPY.videoSlot.beats.en : UI_COPY.videoSlot.beats.ar).map((beat, i) => (
                <div
                  key={i}
                  className="flex items-center gap-2.5 rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-700 dark:bg-slate-900/90 dark:text-slate-300"
                >
                  <span className="font-mono-data text-[11px] font-semibold text-cyan-600 dark:text-cyan-400">
                    0{i + 1}
                  </span>
                  <span>{beat}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
