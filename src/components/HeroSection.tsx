import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { Download, Film } from 'lucide-react';
import type { AudienceMode, Lang } from '../data/types';

interface HeroSectionProps {
  lang: Lang;
  mode: AudienceMode;
}

export function HeroSection({ lang, mode }: HeroSectionProps) {
  const [videoLang, setVideoLang] = useState<'en' | 'ar'>(lang);
  const heroRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setVideoLang(lang);
  }, [lang]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.09,
        ease: 'power3.out',
      });
    }, heroRef);
    return () => ctx.revert();
  }, [lang, mode]);

  const videoSrc =
    videoLang === 'ar'
      ? '/videos/see-through-the-smoke-ar.mp4'
      : '/videos/see-through-the-smoke-en.mp4';

  const title =
    mode === 'medical'
      ? lang === 'en'
        ? 'One airway. Four mechanisms.'
        : 'ممر تنفسي واحد. أربع آليات مرضية.'
      : lang === 'en'
        ? 'See what hits your lungs.'
        : 'شوف اللي بيوصل صدرك بجد.';

  const subtitle =
    mode === 'medical'
      ? lang === 'en'
        ? 'Mucociliary paralysis, COHb 250× affinity, heated aerosols, and α4β2 nAChR pharmacology.'
        : 'شلل الأهداب، ألفة COHb، رذاذ الفيب، وفارماكولوجي مستقبلات α4β2 nAChR.'
      : lang === 'en'
        ? 'Flavors hide the aerosol. Water never filters charcoal. Watch the 2-minute narrated film or explore below.'
        : 'النكهات بتداري البخار، والميّة مش بتفلتر الفحم. اتفرج على الفيلم (دقيقتين) أو استكشف بنفسك.';

  return (
    <section ref={heroRef} className="border-b border-black/[0.06] py-12 sm:py-20">
      <div className="mx-auto max-w-6xl px-5">
        <div className="mx-auto max-w-3xl text-center">
          <p className="hero-reveal font-mono-data text-[11px] font-medium tracking-wide text-[#0B66FF]">
            {lang === 'en'
              ? 'AIN SHAMS NATIONAL UNIVERSITY · FACULTY OF MEDICINE · RS MODULE'
              : 'جامعة عين شمس الأهلية · كلية الطب البشري · موديول الجهاز التنفسي'}
          </p>

          <h1 className="hero-reveal font-display mt-3 text-4xl font-bold leading-[1.08] text-[#111318] sm:text-6xl">
            {title}
          </h1>

          <p className="hero-reveal mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#525866] sm:text-lg">
            {subtitle}
          </p>
        </div>

        {/* Cinema Video Stage */}
        <div className="hero-reveal mx-auto mt-10 max-w-4xl overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_24px_70px_rgba(17,19,24,0.08)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-black/[0.06] px-5 py-3">
            <div className="flex items-center gap-2 text-xs font-semibold text-[#111318]">
              <Film className="h-4 w-4 text-[#0B66FF]" />
              <span>
                {videoLang === 'en'
                  ? 'Narrated Motion Film · English (~2 min)'
                  : 'فيلم الرسوم المتحركة · النسخة العربية (دقيقتين)'}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <div className="flex rounded-full bg-[#F1F3F5] p-0.5 text-xs font-semibold">
                <button
                  type="button"
                  onClick={() => setVideoLang('en')}
                  className={`rounded-full px-3 py-1 transition ${
                    videoLang === 'en' ? 'bg-white text-[#111318] shadow-xs' : 'text-[#525866]'
                  }`}
                >
                  EN Film
                </button>
                <button
                  type="button"
                  onClick={() => setVideoLang('ar')}
                  className={`rounded-full px-3 py-1 transition ${
                    videoLang === 'ar' ? 'bg-white text-[#111318] shadow-xs' : 'text-[#525866]'
                  }`}
                >
                  النسخة العربية
                </button>
              </div>

              <a
                href={videoSrc}
                download
                className="inline-flex items-center gap-1 rounded-full border border-black/10 px-3 py-1 text-xs font-semibold text-[#111318] transition hover:border-[#0B66FF]/40 hover:text-[#0B66FF]"
              >
                <Download className="h-3.5 w-3.5" />
                <span>MP4</span>
              </a>
            </div>
          </div>

          <div className="aspect-video w-full bg-[#F4F5F7]">
            <video
              key={videoSrc}
              src={videoSrc}
              controls
              playsInline
              preload="metadata"
              className="h-full w-full object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
