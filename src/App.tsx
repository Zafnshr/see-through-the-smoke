import { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { AudienceMode, Lang } from './data/types';
import { COURSE_META } from './data/evidence';
import { Navbar } from './components/Navbar';
import { FloatingModePill } from './components/FloatingModePill';
import { HeroSection } from './components/HeroSection';
import { XRayLensSection } from './components/XRayLensSection';
import { ExposureLabSection } from './components/ExposureLabSection';
import { RebuildLungPuzzle } from './components/RebuildLungPuzzle';
import { RecoveryTimeline } from './components/RecoveryTimeline';
import { PosterKitSection } from './components/PosterKitSection';
import { ExecutivePdfSection } from './components/ExecutivePdfSection';
import { EvidenceDrawer } from './components/EvidenceDrawer';
import { PrintableExecutive, PrintablePoster } from './components/PrintableViews';

gsap.registerPlugin(ScrollTrigger);

const DEFAULT_PUBLIC_URL = 'https://see-through-the-smoke.vercel.app';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [mode, setMode] = useState<AudienceMode>('public');
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  const printParam =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('print') : null;

  const liveUrl =
    typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
      ? window.location.origin
      : DEFAULT_PUBLIC_URL;

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    if (printParam) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.reveal-section').forEach((sec) => {
        gsap.from(sec, {
          y: 28,
          opacity: 0,
          duration: 0.7,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sec,
            start: 'top 84%',
            once: true,
          },
        });
      });
    });
    return () => ctx.revert();
  }, [printParam]);

  if (printParam === 'executive') {
    return <PrintableExecutive liveUrl={liveUrl} />;
  }
  if (printParam && printParam.startsWith('poster-')) {
    return <PrintablePoster posterId={printParam} liveUrl={liveUrl} />;
  }

  return (
    <div className="min-h-screen bg-[#FAFAF9] pb-24 text-[#111318]">
      <Navbar lang={lang} mode={mode} onOpenEvidence={() => setEvidenceOpen(true)} />

      <main>
        <HeroSection lang={lang} mode={mode} />
        <XRayLensSection lang={lang} mode={mode} />
        <ExposureLabSection lang={lang} mode={mode} />
        <RebuildLungPuzzle lang={lang} mode={mode} />
        <RecoveryTimeline lang={lang} mode={mode} />
        <PosterKitSection lang={lang} liveUrl={liveUrl} />
        <ExecutivePdfSection lang={lang} liveUrl={liveUrl} />
      </main>

      <footer className="border-t border-black/[0.06] py-10 text-center text-xs text-[#525866]">
        <div className="mx-auto max-w-5xl px-5">
          <p className="font-semibold text-[#111318]">
            {lang === 'en' ? COURSE_META.universityEn : COURSE_META.universityAr} ·{' '}
            {lang === 'en' ? COURSE_META.groupLabelEn : COURSE_META.groupLabelAr}
          </p>
          <p className="mt-1">
            {lang === 'en' ? COURSE_META.coordinatorEn : COURSE_META.coordinatorAr}
          </p>
        </div>
      </footer>

      <FloatingModePill
        lang={lang}
        mode={mode}
        onSetMode={setMode}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
      />

      <EvidenceDrawer open={evidenceOpen} lang={lang} onClose={() => setEvidenceOpen(false)} />
    </div>
  );
}

export default App;
