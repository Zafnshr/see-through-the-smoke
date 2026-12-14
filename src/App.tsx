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
          scrub: 0.25,
        },
      });

      gsap.to('.hero-parallax', {
        y: 32,
        scale: 1.03,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.8,
        },
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((sec) => {
        gsap.from(sec, {
          y: 30,
          scale: 0.99,
          duration: 0.78,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sec,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.from('.poster-card', {
        y: 26,
        duration: 0.65,
        stagger: 0.08,
        ease: 'power3.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: '#posters',
          start: 'top 86%',
          once: true,
        },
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
