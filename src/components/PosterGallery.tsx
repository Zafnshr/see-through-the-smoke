import { useEffect, useState } from 'react';
import { Download, Maximize2, X } from 'lucide-react';
import { POSTERS, SITE_COPY, type Lang, type PosterItem } from '../data/content';
import { COURSE_META } from '../data/evidence';
import { BrandLogo } from './BrandLogo';
import { QrCodeBox } from './QrCodeBox';

interface PosterGalleryProps {
  lang: Lang;
}

export function PosterGallery({ lang }: PosterGalleryProps) {
  const [zoomed, setZoomed] = useState<PosterItem | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  const activePosters = POSTERS.filter((p) => p.lang === lang);

  return (
    <section
      id="posters"
      className="reveal-section border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-10">
        <div className="max-w-2xl">
          <h2
            className={`leading-tight text-[var(--ink)] ${
              lang === 'ar'
                ? 'text-3xl font-bold sm:text-5xl'
                : 'font-serif text-4xl sm:text-5xl'
            }`}
          >
            {SITE_COPY.posters.title[lang]}
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-[var(--ink-secondary)]">
            {SITE_COPY.posters.sub[lang]}
          </p>
        </div>

        <div className="mt-12 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
          {activePosters.map((poster, i) => (
            <article key={poster.id} className="poster-card group flex flex-col">
              <div className="surface-lift relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)]">
                <img
                  src={poster.thumb}
                  alt={poster.title}
                  loading={i === 0 ? 'eager' : 'lazy'}
                  className="aspect-[3/4] w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setZoomed(poster)}
                  aria-label={poster.title}
                  className="absolute end-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] opacity-95 shadow-sm focus:opacity-100 lg:opacity-0 lg:group-hover:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex flex-1 flex-col justify-between gap-3">
                <div>
                  <h3
                    className={`text-xl text-[var(--ink)] ${
                      lang === 'ar' ? 'font-bold' : 'font-serif'
                    }`}
                  >
                    {poster.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {poster.caption}
                  </p>
                </div>
                <div>
                  <a
                    href={poster.image}
                    download={`${poster.id}.png`}
                    aria-label={`${SITE_COPY.posters.downloadBtn[lang]} ${poster.title}`}
                    className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink)] hover:border-[var(--ink)]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>{SITE_COPY.posters.downloadBtn[lang]}</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <footer className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line)] pt-10">
          <div className="flex min-w-0 items-center gap-3">
            <img
              src="/nasu-logo.webp"
              alt={lang === 'ar' ? 'جامعة عين شمس الأهلية' : 'Ain Shams National University'}
              className="h-10 w-auto shrink-0 object-contain sm:h-11"
            />
            <span aria-hidden="true" className="h-7 w-px shrink-0 bg-[var(--line)]" />
            <BrandLogo className="h-10 w-10 shrink-0 text-[var(--ink)] sm:h-11 sm:w-11" />
            <div className="min-w-0">
              <p
                className={`text-xl text-[var(--ink)] sm:text-2xl ${
                  lang === 'ar' ? 'font-bold' : 'font-serif'
                }`}
              >
                {lang === 'ar' ? COURSE_META.universityAr : COURSE_META.universityEn}
              </p>
              <p className="mt-1 text-sm text-[var(--ink-muted)]">
                {lang === 'ar' ? COURSE_META.moduleAr : COURSE_META.moduleEn} (
                {lang === 'ar' ? COURSE_META.groupLabelAr : COURSE_META.groupLabelEn})
              </p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-end text-sm text-[var(--ink-muted)]">
              <p className="font-semibold text-[var(--ink)]">
                {SITE_COPY.posters.scanHint[lang]}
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
          aria-label={zoomed.title}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
        >
          <button
            type="button"
            aria-label="Close preview"
            onClick={() => setZoomed(null)}
            className="fixed inset-0 bg-[var(--scrim)]"
          />
          <div className="pointer-events-none relative z-10 flex max-h-[92vh] max-w-2xl items-center justify-center">
            <div className="pointer-events-auto relative overflow-hidden rounded-2xl bg-[var(--surface)] p-2 shadow-2xl">
              <button
                type="button"
                onClick={() => setZoomed(null)}
                aria-label="Close zoomed poster"
                className="absolute end-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] shadow-md"
              >
                <X className="h-5 w-5" />
              </button>
              <img
                src={zoomed.image}
                alt={zoomed.title}
                className="max-h-[84vh] w-auto rounded-xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
