import { Globe } from 'lucide-react';
import { UI_COPY, type Lang } from '../data/bilingualContent';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenSources: () => void;
}

export function Navbar({ lang, onToggleLang, onOpenSources }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg-header)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 sm:px-10">
        <a
          href="#top"
          className={`text-xl tracking-tight text-[var(--ink)] hover:opacity-75 sm:text-2xl ${
            lang === 'ar' ? 'font-bold' : 'font-serif'
          }`}
        >
          {UI_COPY.brand[lang]}
        </a>

        <nav className="hidden items-center gap-6 text-sm font-semibold text-[var(--ink-secondary)] lg:flex">
          <a href="#journey" className="hover:text-[var(--ink)]">
            {UI_COPY.nav.journey[lang]}
          </a>
          <a href="#quiz" className="hover:text-[var(--ink)]">
            {UI_COPY.nav.quiz[lang]}
          </a>
          <a href="#puzzle" className="hover:text-[var(--ink)]">
            {UI_COPY.nav.puzzle[lang]}
          </a>
          <a href="#saver" className="hover:text-[var(--ink)]">
            {UI_COPY.nav.saver[lang]}
          </a>
          <a href="#posters" className="hover:text-[var(--ink)]">
            {UI_COPY.nav.posters[lang]}
          </a>
        </nav>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onToggleLang}
            aria-label="Switch language between English and Egyptian Arabic"
            className="surface-lift inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-1.5 text-sm font-bold text-white"
          >
            <Globe className="h-4 w-4" />
            <span>{lang === 'en' ? 'مصري' : 'English'}</span>
          </button>

          <button
            type="button"
            onClick={onOpenSources}
            className="surface-lift rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1.5 text-sm font-semibold text-[var(--ink)]"
          >
            {UI_COPY.sourcesBtn[lang]}
          </button>
        </div>
      </div>
    </header>
  );
}
