import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroStage } from './components/HeroStage';
import { SmokeRevealJourney } from './components/SmokeRevealJourney';
import { EgyptTrapQuiz } from './components/EgyptTrapQuiz';
import { ClearAirPuzzle } from './components/ClearAirPuzzle';
import { LifeRecoveryHub } from './components/LifeRecoveryHub';
import { PosterShowcase } from './components/PosterShowcase';
import { SourcesModal } from './components/SourcesModal';
import { PrintableExecutiveView } from './components/PrintableViews';
import type { Lang } from './data/bilingualContent';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const printMode =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('print')
      : null;

  useEffect(() => {
    if (printMode === 'executive') {
      document.documentElement.lang = 'en';
      document.documentElement.dir = 'ltr';
      return;
    }
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang, printMode]);

  useEffect(() => {
    if (printMode) return;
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

      gsap.to('.hero-parallax', {
        y: 22,
        ease: 'none',
        scrollTrigger: {
          trigger: '#top',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.6,
        },
      });

      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((sec) => {
        gsap.from(sec, {
          y: 20,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sec,
            start: 'top 92%',
            once: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [printMode]);

  if (printMode === 'executive') {
    return <PrintableExecutiveView />;
  }

  return (
    <div ref={rootRef} className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <Navbar
        lang={lang}
        onToggleLang={() => setLang((prev) => (prev === 'en' ? 'ar' : 'en'))}
        onOpenSources={() => setSourcesOpen(true)}
      />
      <main>
        <HeroStage lang={lang} />
        <SmokeRevealJourney lang={lang} />
        <EgyptTrapQuiz lang={lang} />
        <ClearAirPuzzle lang={lang} />
        <LifeRecoveryHub lang={lang} />
        <PosterShowcase lang={lang} />
      </main>
      <SourcesModal
        lang={lang}
        open={sourcesOpen}
        onClose={() => setSourcesOpen(false)}
      />
    </div>
  );
}
