import { useEffect, useRef, useState } from 'react';
import { Play, Download, FileText } from 'lucide-react';
import { HERO_SIGNALS, UI_COPY, type Lang } from '../data/bilingualContent';

interface HeroStageProps {
  lang: Lang;
}

export function HeroStage({ lang }: HeroStageProps) {
  const [playing, setPlaying] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (playing && videoRef.current) {
      videoRef.current.play().catch(() => {});
    }
  }, [playing]);

  return (
    <section
      id="top"
      className="relative overflow-hidden mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-10 md:pb-24 md:pt-14"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="hero-stagger lg:col-span-5">
          <h1
            className={`leading-[1.06] text-[var(--ink)] ${
              lang === 'ar'
                ? 'text-4xl font-extrabold sm:text-5xl lg:text-[3.5rem]'
                : 'font-serif text-5xl sm:text-6xl lg:text-[4.25rem]'
            }`}
          >
            {UI_COPY.hero.title[lang]}
          </h1>

          <p className="mt-5 max-w-md text-lg leading-relaxed text-[var(--ink-secondary)]">
            {UI_COPY.hero.lead[lang]}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="surface-lift inline-flex items-center gap-2.5 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-bold text-white hover:bg-[var(--accent)]"
            >
              <Play className="h-4 w-4 fill-current" />
              {UI_COPY.hero.watchBtn[lang]}
            </button>

            <a
              href="#journey"
              className="surface-lift inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3.5 text-sm font-semibold text-[var(--ink)]"
            >
              {UI_COPY.hero.tourBtn[lang]}
            </a>
          </div>
        </div>

        <div className="hero-stagger hero-parallax lg:col-span-7">
          <div className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)]">
            {!playing ? (
              <div className="relative flex h-full w-full items-center justify-center bg-[var(--surface-tint)]">
                <img
                  src="/art/stage-shisha.png"
                  alt={UI_COPY.brand[lang]}
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, var(--scrim), transparent 62%)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label={UI_COPY.hero.watchBtn[lang]}
                  className="surface-lift breath-float absolute inset-0 flex items-center justify-center"
                >
                  <span className="flex h-18 w-18 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--accent)] shadow-lg">
                    <Play className="ml-0.5 h-7 w-7 fill-current" />
                  </span>
                </button>
              </div>
            ) : (
              <video
                ref={videoRef}
                src="/videos/see-through-the-smoke.mp4"
                poster="/art/stage-shisha.png"
                controls
                muted
                loop
                playsInline
                className="h-full w-full bg-[var(--bg)] object-cover"
              />
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--ink-muted)]">
            <span>{UI_COPY.hero.videoCaption[lang]}</span>
            <div className="flex items-center gap-5">
              <a
                href="/videos/see-through-the-smoke.mp4"
                download="See-Through-the-Smoke-Kurzgesagt-EN.mp4"
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <Download className="h-4 w-4" />
                {UI_COPY.hero.downloadMp4[lang]}
              </a>
              <a
                href="/TEAM_VOICEOVER_GUIDE.md"
                download="TEAM_VOICEOVER_GUIDE.md"
                className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <FileText className="h-4 w-4" />
                {UI_COPY.hero.voiceScript[lang]}
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-stagger mt-14 grid gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
        {HERO_SIGNALS.map((sig) => (
          <div key={sig.value.en}>
            <p
              className={`text-4xl ${
                lang === 'ar' ? 'font-extrabold' : 'font-serif'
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
