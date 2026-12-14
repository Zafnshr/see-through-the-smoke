import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { DisguiseSpotlight } from './components/DisguiseSpotlight';
import { MythRealityDeck } from './components/MythRealityDeck';
import { LifeRecoveryStudio } from './components/LifeRecoveryStudio';
import { PosterGallery } from './components/PosterGallery';
import { SourcesModal } from './components/SourcesModal';
import type { Lang } from './data/content';

gsap.registerPlugin(ScrollTrigger);
ScrollTrigger.config({ ignoreMobileResize: true });

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
    ScrollTrigger.refresh();
  }, [lang]);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 18,
        duration: 0.75,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      gsap.to('.scroll-progress-bar', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: rootRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: 0.2,
        },
      });

      gsap.to('.hero-parallax', {
        y: 36,
        scale: 1.035,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.75,
        },
      });

      gsap.fromTo(
        '.spotlight-media-stage',
        { y: -18, scale: 0.985 },
        {
          y: 18,
          scale: 1.015,
          ease: 'none',
          scrollTrigger: {
            trigger: '#truths',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.75,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((sec) => {
        gsap.fromTo(
          sec,
          { y: 52, opacity: 0.12, scale: 0.985 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.78,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: sec,
              start: 'top 90%',
              toggleActions: 'play none none reverse',
            },
          }
        );

        const heading = sec.querySelector('h2');
        if (heading) {
          gsap.fromTo(
            heading,
            { y: 26, opacity: 0.2 },
            {
              y: 0,
              opacity: 1,
              duration: 0.68,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: sec,
                start: 'top 90%',
                toggleActions: 'play none none reverse',
              },
            }
          );
        }
      });

      gsap.utils.toArray<HTMLElement>('.poster-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 50, opacity: 0.12, scale: 0.94 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            duration: 0.72,
            delay: window.innerWidth >= 640 ? (i % 4) * 0.06 : 0,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 92%',
              toggleActions: 'play none none reverse',
            },
          }
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onOpenSources={() => setSourcesOpen(true)}
      />
      <main>
        <HeroStage lang={lang} />
        <DisguiseSpotlight lang={lang} />
        <MythRealityDeck lang={lang} />
        <LifeRecoveryStudio lang={lang} />
        <PosterGallery lang={lang} />
      </main>
      <SourcesModal
        lang={lang}
        open={sourcesOpen}
        onClose={() => setSourcesOpen(false)}
      />
    </div>
  );
}
