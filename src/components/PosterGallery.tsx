import { useEffect, useState } from 'react';
import { Download, FileText, X, Maximize2 } from 'lucide-react';
import { POSTER_KIT, type PosterAsset } from '../data/campaign';
import { QrCodeBox } from './QrCodeBox';
import { COURSE_META } from '../data/evidence';

export function PosterGallery() {
  const [zoomed, setZoomed] = useState<PosterAsset | null>(null);

  useEffect(() => {
    if (!zoomed) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomed(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [zoomed]);

  return (
    <section
      id="posters"
      className="reveal-section border-t border-[var(--line)] bg-[var(--bg)] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-6 sm:px-10">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <h2 className="font-serif text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
              Print posters ready to share anywhere.
            </h2>
            <p className="mt-4 text-lg text-[var(--ink-secondary)]">
              Download high-resolution English posters for schools, clinics, campuses, and family chats.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <a
              href="/See-Through-The-Smoke-Executive-Showcase.pdf"
              download="See-Through-The-Smoke-Executive-Showcase.pdf"
              className="surface-lift inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]"
            >
              <FileText className="h-4 w-4" />
              Download Executive PDF
            </a>
            <a
              href="/TEAM_VOICEOVER_GUIDE.md"
              download="TEAM_VOICEOVER_GUIDE.md"
              className="surface-lift inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
            >
              <Download className="h-4 w-4" />
              Team Voiceover Kit
            </a>
          </div>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-3">
          {POSTER_KIT.map((poster) => (
            <article key={poster.id} className="group flex flex-col">
              <div className="surface-lift relative overflow-hidden rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)]">
                <img
                  src={poster.image}
                  alt={poster.alt}
                  className="aspect-[3/4] w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setZoomed(poster)}
                  aria-label={`Inspect ${poster.title}`}
                  className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] opacity-0 shadow-sm group-hover:opacity-100 focus:opacity-100"
                >
                  <Maximize2 className="h-4 w-4" />
                </button>
              </div>

              <div className="mt-4 flex items-start justify-between gap-4">
                <div>
                  <h3 className="font-serif text-2xl text-[var(--ink)]">
                    {poster.title}
                  </h3>
                  <p className="mt-1 text-sm text-[var(--ink-muted)]">
                    {poster.caption}
                  </p>
                </div>
                <a
                  href={poster.image}
                  download={`${poster.id}.png`}
                  aria-label={`Download ${poster.title} PNG`}
                  className="mt-1 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[var(--line)] bg-[var(--surface)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  <Download className="h-3.5 w-3.5" />
                  PNG
                </a>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-16 flex flex-wrap items-center justify-between gap-6 border-t border-[var(--line)] pt-10">
          <div>
            <p className="font-serif text-2xl text-[var(--ink)]">
              {COURSE_META.university}
            </p>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">
              {COURSE_META.module} ({COURSE_META.groupLabel})
            </p>
          </div>
          <div className="flex items-center gap-4">
            <div className="text-right text-sm text-[var(--ink-muted)]">
              <p className="font-medium text-[var(--ink)]">Scan to open on phone</p>
              <p>see-through-the-smoke.vercel.app</p>
            </div>
            <QrCodeBox
              url={COURSE_META.siteUrl}
              size={76}
              className="rounded-xl border border-[var(--line)] bg-[var(--surface)] p-1.5"
            />
          </div>
        </div>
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
              alt={zoomed.alt}
              className="max-h-[84vh] w-auto rounded-xl object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
