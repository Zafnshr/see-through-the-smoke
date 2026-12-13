import { useEffect, useState } from 'react';
import type { AudienceMode, Lang, ThemeMode } from './data/types';
import { COURSE_META } from './data/evidence';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { XRayLensSection } from './components/XRayLensSection';
import { ExposureLabSection } from './components/ExposureLabSection';
import { RebuildLungPuzzle } from './components/RebuildLungPuzzle';
import { RecoveryTimeline } from './components/RecoveryTimeline';
import { PosterKitSection } from './components/PosterKitSection';
import { ExecutivePdfSection } from './components/ExecutivePdfSection';
import { EvidenceDrawer } from './components/EvidenceDrawer';
import { PrintableExecutive, PrintablePoster } from './components/PrintableViews';

const DEFAULT_PUBLIC_URL = 'https://see-through-the-smoke.vercel.app';

export function App() {
  const [lang, setLang] = useState<Lang>('en');
  const [mode, setMode] = useState<AudienceMode>('public');
  const [theme, setTheme] = useState<ThemeMode>('dark');
  const [evidenceOpen, setEvidenceOpen] = useState(false);

  const printParam =
    typeof window !== 'undefined' ? new URLSearchParams(window.location.search).get('print') : null;

  const liveUrl =
    typeof window !== 'undefined' && window.location.hostname !== 'localhost' && window.location.hostname !== '127.0.0.1'
      ? window.location.origin
      : DEFAULT_PUBLIC_URL;

  useEffect(() => {
    const root = document.documentElement;
    root.lang = lang;
    root.dir = lang === 'ar' ? 'rtl' : 'ltr';
  }, [lang]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark' && !printParam) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme, printParam]);

  if (printParam === 'executive') {
    return <PrintableExecutive liveUrl={liveUrl} />;
  }

  if (printParam && printParam.startsWith('poster-')) {
    return <PrintablePoster posterId={printParam} liveUrl={liveUrl} />;
  }

  return (
    <div className="min-h-screen">
      <Navbar
        lang={lang}
        mode={mode}
        theme={theme}
        onToggleLang={() => setLang((l) => (l === 'en' ? 'ar' : 'en'))}
        onSetMode={setMode}
        onToggleTheme={() => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))}
        onOpenEvidence={() => setEvidenceOpen(true)}
      />

      <main>
        <HeroSection lang={lang} mode={mode} onOpenEvidence={() => setEvidenceOpen(true)} />
        <XRayLensSection lang={lang} mode={mode} />
        <ExposureLabSection lang={lang} mode={mode} />
        <RebuildLungPuzzle lang={lang} mode={mode} />
        <RecoveryTimeline lang={lang} mode={mode} />
        <PosterKitSection lang={lang} liveUrl={liveUrl} />
        <ExecutivePdfSection lang={lang} liveUrl={liveUrl} />
      </main>

      <footer className="py-10 text-center text-xs text-slate-500 dark:text-slate-400">
        <div className="mx-auto max-w-5xl px-4">
          <p className="font-semibold text-slate-700 dark:text-slate-300">
            {lang === 'en' ? COURSE_META.universityEn : COURSE_META.universityAr} ·{' '}
            {lang === 'en' ? COURSE_META.groupLabelEn : COURSE_META.groupLabelAr}
          </p>
          <p className="mt-1">
            {lang === 'en' ? COURSE_META.coordinatorEn : COURSE_META.coordinatorAr} ·{' '}
            {lang === 'en' ? COURSE_META.sessionEn : COURSE_META.sessionAr}
          </p>
        </div>
      </footer>

      <EvidenceDrawer open={evidenceOpen} lang={lang} onClose={() => setEvidenceOpen(false)} />
    </div>
  );
}

export default App;
