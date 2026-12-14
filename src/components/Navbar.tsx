import { BrandLogo } from './BrandLogo';
import { SITE_COPY, type Lang } from '../data/content';

interface NavbarProps {
  lang: Lang;
  onToggleLang: () => void;
  onOpenSources: () => void;
}

export function Navbar({ lang, onToggleLang, onOpenSources }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg-header)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:px-10">
        <a
          href="#top"
          className="inline-flex min-w-0 shrink items-center gap-2 whitespace-nowrap text-[15px] font-bold text-[var(--ink)] hover:opacity-75 sm:gap-2.5 sm:text-xl"
        >
          <BrandLogo className="h-8 w-8 shrink-0 sm:h-10 sm:w-10" />
          <span className={lang === 'ar' ? '' : 'font-serif text-[17px] sm:text-2xl font-normal'}>
            {SITE_COPY.brandLong[lang]}
          </span>
        </a>

        <nav className="hidden shrink-0 items-center gap-7 whitespace-nowrap text-sm font-medium text-[var(--ink-secondary)] md:flex">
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
            onClick={onToggleLang}
            aria-label="Switch language between English and Arabic"
            className="surface-lift inline-flex shrink-0 items-center whitespace-nowrap rounded-full border border-[var(--line)] bg-[var(--surface)] px-3 py-1.5 text-xs font-medium text-[var(--ink)] hover:border-[var(--ink)] sm:px-4 sm:text-sm"
          >
            {lang === 'en' ? 'عربي' : 'English'}
          </button>

          <button
            type="button"
            onClick={onOpenSources}
            className="surface-lift shrink-0 whitespace-nowrap rounded-full px-2.5 py-1.5 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink)] sm:px-3.5 sm:text-sm"
          >
            {SITE_COPY.sourcesBtn[lang]}
          </button>
        </div>
      </div>
    </header>
  );
}
