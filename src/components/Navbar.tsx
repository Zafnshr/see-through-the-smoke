import { useState } from 'react';
import { Menu, Users, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_COPY, type Lang } from '../data/content';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenSources: () => void;
}

export function Navbar({ lang, onToggleLang, onOpenSources }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg-header)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-2 px-3 sm:gap-3 sm:px-6 lg:px-10">
        <a
          href="#top"
          onClick={() => setMenuOpen(false)}
          className="inline-flex min-w-0 shrink items-center gap-1.5 whitespace-nowrap text-[13px] font-bold text-[var(--ink)] hover:opacity-75 sm:gap-2.5 sm:text-xl"
        >
          <img
            src="/nasu-logo.webp"
            alt={lang === 'ar' ? 'جامعة عين شمس الأهلية' : 'Ain Shams National University'}
            className="h-6 w-auto shrink-0 object-contain sm:h-9"
          />
          <span aria-hidden="true" className="h-4 w-px shrink-0 bg-[var(--line)] sm:h-6" />
          <BrandLogo className="h-6 w-6 shrink-0 sm:h-9 sm:w-9" />
          <span className={`truncate ${lang === 'ar' ? 'text-[14px] sm:text-xl' : 'font-serif text-[15px] font-normal sm:text-2xl'}`}>
            {SITE_COPY.brandLong[lang]}
          </span>
        </a>

        <nav className="hidden shrink-0 items-center gap-7 whitespace-nowrap text-sm font-medium text-[var(--ink-secondary)] lg:flex">
          <a href="#truths" className="hover:text-[var(--ink)]">
            {SITE_COPY.nav.truths[lang]}
          </a>
          <a href="#myths" className="hover:text-[var(--ink)]">
            {SITE_COPY.nav.myths[lang]}
          </a>
          <a href="#recovery" className="hover:text-[var(--ink)]">
            {SITE_COPY.nav.recovery[lang]}
          </a>
          <a href="#posters" className="hover:text-[var(--ink)]">
            {SITE_COPY.nav.posters[lang]}
          </a>
        </nav>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2.5">
          <button
            type="button"
            dir="ltr"
            role="switch"
            aria-checked={lang === 'ar'}
            onClick={onToggleLang}
            aria-label="Switch language between English and Arabic"
            className="relative inline-grid grid-cols-2 items-center whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--surface-soft)] p-0.5 select-none"
          >
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0.5 start-0.5 w-[calc(50%-2px)] rounded-full bg-[var(--ink)] shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              style={{
                transform: lang === 'ar' ? 'translateX(100%)' : 'translateX(0%)',
              }}
            />
            <span
              className={`relative z-10 px-1.5 py-1 text-center text-[11px] font-semibold transition-colors duration-200 sm:px-3 sm:text-xs ${
                lang === 'en' ? 'text-white' : 'text-[var(--ink-secondary)]'
              }`}
            >
              EN
            </span>
            <span
              className={`relative z-10 px-1.5 py-1 text-center text-[11px] font-semibold transition-colors duration-200 sm:px-3 sm:text-xs ${
                lang === 'ar' ? 'text-white' : 'text-[var(--ink-secondary)]'
              }`}
            >
              عربي
            </span>
          </button>

          <button
            type="button"
            onClick={() => {
              setMenuOpen(false);
              onOpenSources();
            }}
            aria-label={SITE_COPY.sourcesBtn[lang]}
            className="surface-lift inline-flex h-8 w-8 shrink-0 items-center justify-center whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--surface)] text-[11px] font-semibold text-[var(--ink)] transition-colors duration-200 hover:border-[var(--ink)] hover:bg-[var(--ink)] hover:text-white sm:h-auto sm:w-auto sm:gap-1.5 sm:px-2.5 sm:py-1 lg:px-4 lg:py-1.5 lg:text-sm"
          >
            <Users className="h-4 w-4 shrink-0 sm:hidden lg:block lg:h-3.5 lg:w-3.5" />
            <span className="hidden sm:inline lg:hidden">{SITE_COPY.sourcesBtnShort[lang]}</span>
            <span className="hidden lg:inline">{SITE_COPY.sourcesBtn[lang]}</span>
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] lg:hidden"
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <nav
          aria-label="Mobile section links"
          className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-xs font-semibold text-[var(--ink)] lg:hidden"
        >
          <a href="#truths" onClick={() => setMenuOpen(false)} className="rounded-full px-3 py-1.5 hover:bg-[var(--bg)]">
            {SITE_COPY.nav.truths[lang]}
          </a>
          <a href="#myths" onClick={() => setMenuOpen(false)} className="rounded-full px-3 py-1.5 hover:bg-[var(--bg)]">
            {SITE_COPY.nav.myths[lang]}
          </a>
          <a href="#recovery" onClick={() => setMenuOpen(false)} className="rounded-full px-3 py-1.5 hover:bg-[var(--bg)]">
            {SITE_COPY.nav.recovery[lang]}
          </a>
          <a href="#posters" onClick={() => setMenuOpen(false)} className="rounded-full px-3 py-1.5 hover:bg-[var(--bg)]">
            {SITE_COPY.nav.posters[lang]}
          </a>
        </nav>
      )}

      <div
        aria-hidden="true"
        className="scroll-progress-bar pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left bg-[var(--accent)] rtl:origin-right"
        style={{ transform: 'scaleX(0)' }}
      />
    </header>
  );
}
