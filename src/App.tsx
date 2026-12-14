import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './components/Navbar';
import { HeroCinema } from './components/HeroCinema';
import { DisguisesSection } from './components/DisguisesSection';
import { ImpactCalculator } from './components/ImpactCalculator';
import { RecoveryAndMyths } from './components/RecoveryAndMyths';
import { PosterGallery } from './components/PosterGallery';
import { SourcesModal } from './components/SourcesModal';
import { PrintableExecutiveView } from './components/PrintableViews';

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  const [sourcesOpen, setSourcesOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const printMode =
    typeof window !== 'undefined'
      ? new URLSearchParams(window.location.search).get('print')
      : null;

  useEffect(() => {
    if (printMode) return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 20,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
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
          y: 22,
          duration: 0.65,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: sec,
            start: 'top 90%',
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
      <Navbar onOpenSources={() => setSourcesOpen(true)} />
      <main>
        <HeroCinema />
        <DisguisesSection />
        <ImpactCalculator />
        <RecoveryAndMyths />
        <PosterGallery />
      </main>
      <SourcesModal open={sourcesOpen} onClose={() => setSourcesOpen(false)} />
    </div>
  );
}
