import { useEffect, useState } from 'react';
import { Download, FileText, Maximize2, X } from 'lucide-react';
import {
  POSTER_CARDS,
  UI_COPY,
  type Lang,
  type PosterCard,
} from '../data/bilingualContent';
import { COURSE_META } from '../data/evidence';
import { QrCodeBox } from './QrCodeBox';

interface PosterShowcaseProps {
  lang: Lang;
}

export function PosterShowcase({ lang }: PosterShowcaseProps) {
  const [posterFilter, setPosterFilter] = useState<Lang>(lang);
  const [zoomed, setZoomed] = useState<PosterCard | null>(null);

  // Sync poster language group automatically when navbar language changes
  useEffect(() => {
    setPosterFilter(lang);
  }, [lang]);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  const visiblePosters = POSTER_CARDS.filter((p) => p.lang === posterFilter);

  return (
    <section
      id="posters"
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
              {UI_COPY.postersSection.title[lang]}
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
              {UI_COPY.postersSection.sub[lang]}
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="/See-Through-The-Smoke-Executive-Showcase.pdf"
              download="See-Through-The-Smoke-Executive-Showcase.pdf"
              className="surface-lift inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-bold text-white hover:bg-[var(--accent)]"
            >
              <FileText className="h-4 w-4" />
              {UI_COPY.postersSection.pdfBtn[lang]}
            </a>
            <a
              href="/TEAM_VOICEOVER_GUIDE.md"
              download="TEAM_VOICEOVER_GUIDE.md"
              className="surface-lift inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--bg)] px-5 py-3 text-sm font-semibold text-[var(--ink)]"
            >
              <Download className="h-4 w-4" />
              {UI_COPY.postersSection.voBtn[lang]}
            </a>
          </div>
        </div>

        {/* Toggle between the 4 English & 4 Egyptian Arabic Editions */}
        <div className="mt-9 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={() => setPosterFilter('en')}
            className={`rounded-full px-5 py-2 text-sm font-bold ${
              posterFilter === 'en'
                ? 'bg-[var(--accent)] text-white'
                : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink-secondary)]'
            }`}
          >
            {UI_COPY.postersSection.enTab[lang]}
          </button>
          <button
            type="button"
            onClick={() => setPosterFilter('ar')}
            className={`rounded-full px-5 py-2 text-sm font-bold ${
              posterFilter === 'ar'
                ? 'bg-[var(--accent)] text-white'
                : 'border border-[var(--line)] bg-[var(--bg)] text-[var(--ink-secondary)]'
            }`}
          >
            {UI_COPY.postersSection.arTab[lang]}
          </button>
        </div>

        <div className="mt-10 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {visiblePosters.map((poster) => (
            <article key={poster.id} className="group flex flex-col">
              <div className="surface-lift relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--bg)]">
                <img
                  src={poster.image}
                  alt={poster.alt[lang]}
                  className="aspect-[3/4] w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setZoomed(poster)}
                  aria-label={poster.title[lang]}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] opacity-0 shadow-sm group-hover:opacity-100 focus:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-start justify-between gap-3">
                <div>
                  <h3
                    className={`text-xl text-[var(--ink)] ${
                      posterFilter === 'ar' ? 'font-bold' : 'font-serif'
                    }`}
                  >
                    {poster.title[posterFilter]}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {poster.caption[posterFilter]}
                  </p>
                </div>
                <a
                  href={poster.image}
                  download={`${poster.id}.png`}
                  aria-label={`Download ${poster.id}`}
                  className="mt-1 inline-flex shrink-0 items-center gap-1 rounded-full border border-[var(--line)] bg-[var(--bg)] px-3 py-1.5 text-xs font-bold text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  PNG
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Clean NASU QR Colophon */}
        <footer className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line)] pt-10">
          <div>
            <p
              className={`text-2xl text-[var(--ink)] ${
                lang === 'ar' ? 'font-bold' : 'font-serif'
              }`}
            >
              {lang === 'ar' ? COURSE_META.universityAr : COURSE_META.universityEn}
            </p>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {lang === 'ar' ? COURSE_META.moduleAr : COURSE_META.moduleEn} ({lang === 'ar' ? COURSE_META.groupLabelAr : COURSE_META.groupLabelEn})
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-end text-sm text-[var(--ink-muted)]">
              <p className="font-bold text-[var(--ink)]">
                {UI_COPY.postersSection.scanHint[lang]}
              </p>
              <p dir="ltr">see-through-the-smoke.vercel.app</p>
            </div>
            <QrCodeBox
              url={COURSE_META.siteUrl}
              size={76}
              className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1.5"
            />
          </div>
        </footer>
      </div>

      {zoomed && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomed.title[lang]}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close zoomed poster"
            onClick={() => setZoomed(null)}
            className="fixed inset-0 cursor-default bg-[var(--scrim)]"
          />
          <div className="relative z-10 max-h-[92vh] max-w-2xl overflow-hidden rounded-2xl bg-[var(--surface)] p-2 shadow-2xl">
            <button
              type="button"
              onClick={() => setZoomed(null)}
              aria-label="Close preview"
              className="absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] shadow-md"
            >
              <X className="h-5 w-5" />
            </button>
            <img
              src={zoomed.image}
              alt={zoomed.alt[lang]}
              className="max-h-[84vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
