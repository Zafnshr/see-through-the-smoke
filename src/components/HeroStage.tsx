import { useRef, useState } from 'react';
import { Play, Download } from 'lucide-react';
import { SITE_COPY, type Lang } from '../data/content';

interface HeroStageProps {
  lang: Lang;
}

export function HeroStage({ lang }: HeroStageProps) {
  const [playing, setPlaying] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setPlaying(true);
    setVideoError(false);
    const v = videoRef.current;
    if (v) {
      v.muted = false;
      const p = v.play();
      if (p && typeof p.catch === 'function') {
        p.catch(() => {
          // If unmuted play is blocked on iOS, controls remain visible for native tap
        });
      }
    }
  };

  return (
    <section
      id="top"
      className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-10 md:pb-24 md:pt-14"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="hero-stagger lg:col-span-5">
          <h1
            className={
              lang === 'ar'
                ? 'text-4xl font-bold leading-[1.12] text-[var(--ink)] sm:text-5xl'
                : 'font-serif text-5xl leading-[0.94] tracking-[-0.035em] text-[var(--ink)] sm:text-6xl lg:text-[4.85rem]'
            }
          >
            {lang === 'ar' ? (
              <>
                <span className="block">شوف الحقيقة</span>
                <span className="block text-[var(--accent)]">ورا الدخان.</span>
              </>
            ) : (
              <>
                <span className="block">See through</span>
                <span className="block italic text-[var(--accent)]">the smoke.</span>
              </>
            )}
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--ink-secondary)]">
            {SITE_COPY.hero.lead[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePlay}
              className="surface-lift inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[var(--ink)] px-5 py-3 text-sm font-semibold text-white hover:bg-[var(--accent)]"
            >
              <Play className="h-4 w-4 fill-current" />
              {SITE_COPY.hero.watchBtn[lang]}
            </button>

            <a
              href="#truths"
              className="surface-lift inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--ink)]"
            >
              {SITE_COPY.hero.exploreBtn[lang]}
            </a>
          </div>
        </div>

        <div className="hero-stagger hero-parallax lg:col-span-7">
          <div className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)]">
            <video
              ref={videoRef}
              src="/videos/see-through-the-smoke.mp4"
              controls={playing}
              playsInline
              preload="auto"
              poster="/art/video-thumbnail.webp"
              onPlay={() => setPlaying(true)}
              onEnded={() => setPlaying(false)}
              onError={() => setVideoError(true)}
              className="h-full w-full bg-[var(--bg)] object-cover"
            >
              <track
                kind="captions"
                src="/videos/see-through-the-smoke.vtt"
                srcLang="en"
                label="English"
              />
            </video>

            {videoError && (
              <div className="absolute inset-0 z-20 flex flex-col items-center justify-center gap-3 bg-[var(--bg)]/95 p-6 text-center">
                <p className="text-sm font-medium text-[var(--ink)]">
                  {lang === 'ar'
                    ? 'تعذر تشغيل الفيديو داخل المتصفح.'
                    : 'Could not play video inline.'}
                </p>
                <a
                  href="/videos/see-through-the-smoke.mp4"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full bg-[var(--ink)] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[var(--accent)]"
                >
                  {lang === 'ar' ? 'افتح الفيديو مباشرة' : 'Open video directly'}
                </a>
              </div>
            )}

            {!playing && (
              <div className="absolute inset-0 z-10 h-full w-full">
                <img
                  src="/art/video-thumbnail.webp"
                  alt={SITE_COPY.brandLong[lang]}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, var(--hero-wash), transparent 55%)',
                  }}
                />
                <button
                  type="button"
                  onClick={handlePlay}
                  aria-label={SITE_COPY.hero.watchBtn[lang]}
                  className="surface-lift absolute inset-0 flex items-center justify-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-md">
                    <Play className="ms-0.5 h-6 w-6 fill-current" />
                  </span>
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--ink-muted)]">
            <span>{SITE_COPY.hero.filmNote[lang]}</span>
            <a
              href="/videos/see-through-the-smoke.mp4"
              download="See-Through-the-Smoke.mp4"
              className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
            >
              <Download className="h-4 w-4" />
              {SITE_COPY.hero.downloadFilm[lang]}
            </a>
          </div>
        </div>
      </div>

      <div className="hero-stagger mt-14 grid gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
        {SITE_COPY.signals.map((sig) => (
          <div key={sig.value.en}>
            <p
              className={`text-4xl ${
                lang === 'ar' ? 'font-bold' : 'font-serif'
              } ${sig.accent ? 'text-[var(--accent)]' : 'text-[var(--ink)]'}`}
            >
              {sig.value[lang]}
            </p>
            <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
              {sig.caption[lang]}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
