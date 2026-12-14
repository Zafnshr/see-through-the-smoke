import { useEffect, useRef, useState } from 'react';
import { Play, Download, FileText } from 'lucide-react';
import { HERO_SIGNALS } from '../data/campaign';

export function HeroCinema() {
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
      className="mx-auto max-w-6xl px-6 pb-20 pt-10 sm:px-10 md:pb-24 md:pt-14"
    >
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="hero-stagger lg:col-span-5">
          <h1 className="font-serif text-5xl leading-[0.95] text-[var(--ink)] sm:text-6xl lg:text-[4.25rem]">
            See through the smoke.
          </h1>

          <p className="mt-6 max-w-md text-lg leading-relaxed text-[var(--ink-secondary)]">
            Plain public truths about cigarettes, shisha, vapes, and home air.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={() => setPlaying(true)}
              className="surface-lift inline-flex items-center gap-2.5 rounded-full bg-[var(--ink)] px-6 py-3.5 text-sm font-semibold text-white hover:bg-[var(--accent)]"
            >
              <Play className="h-4 w-4 fill-current" />
              Watch 2-Min Film
            </button>

            <a
              href="#truths"
              className="surface-lift inline-flex items-center rounded-full border border-[var(--line)] bg-[var(--surface)] px-6 py-3.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
            >
              Explore the Facts
            </a>
          </div>
        </div>

        <div className="hero-stagger hero-parallax lg:col-span-7">
          <div className="relative aspect-video overflow-hidden rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--surface)]">
            {!playing ? (
              <div className="relative h-full w-full">
                <img
                  src="/art/hero-breath.png"
                  alt="Translucent frosted glass breath waves in bright warm daylight"
                  className="h-full w-full object-cover object-center"
                />
                <div className="breath-shimmer pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-[var(--surface)]/30 to-transparent" />
                <div
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'linear-gradient(to top, var(--hero-vignette), transparent 55%)',
                  }}
                />
                <button
                  type="button"
                  onClick={() => setPlaying(true)}
                  aria-label="Play 2-minute English awareness film"
                  className="surface-lift absolute inset-0 flex items-center justify-center"
                >
                  <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] shadow-md">
                    <Play className="ml-0.5 h-6 w-6 fill-current" />
                  </span>
                </button>
              </div>
            ) : (
              <video
                ref={videoRef}
                src="/videos/see-through-the-smoke.mp4"
                poster="/art/hero-breath.png"
                controls
                muted
                loop
                playsInline
                className="h-full w-full bg-[var(--bg)] object-cover"
              />
            )}
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--ink-muted)]">
            <span>2:00 English cinema edit with music bed (unmute player for sound)</span>
            <div className="flex items-center gap-5">
              <a
                href="/videos/see-through-the-smoke.mp4"
                download="See-Through-the-Smoke-EN.mp4"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <Download className="h-4 w-4" />
                Download MP4
              </a>
              <a
                href="/TEAM_VOICEOVER_GUIDE.md"
                download="TEAM_VOICEOVER_GUIDE.md"
                className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] hover:text-[var(--accent)]"
              >
                <FileText className="h-4 w-4" />
                Team Voiceover Script
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-stagger mt-14 grid gap-6 border-t border-[var(--line)] pt-8 sm:grid-cols-3">
        {HERO_SIGNALS.map((sig) => (
          <div key={sig.value}>
            <p
              className={`font-serif text-4xl ${
                sig.accent ? 'text-[var(--accent)]' : 'text-[var(--ink)]'
              }`}
            >
              {sig.value}
            </p>
            <p className="mt-1 text-sm text-[var(--ink-muted)]">{sig.caption}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
