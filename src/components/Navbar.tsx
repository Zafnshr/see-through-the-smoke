import { BookOpen } from 'lucide-react';
import type { AudienceMode, Lang } from '../data/types';
import { pickText, UI_COPY } from '../data/i18n';

interface NavbarProps {
  lang: Lang;
  mode: AudienceMode;
  onOpenEvidence: () => void;
}

export function Navbar({ lang, mode, onOpenEvidence }: NavbarProps) {
  const links = [
    { href: '#xray', label: pickText(UI_COPY.nav.xray, lang, mode) },
    { href: '#lab', label: pickText(UI_COPY.nav.lab, lang, mode) },
    { href: '#puzzle', label: pickText(UI_COPY.nav.puzzle, lang, mode) },
    { href: '#timeline', label: pickText(UI_COPY.nav.timeline, lang, mode) },
    { href: '#posters', label: pickText(UI_COPY.nav.posters, lang, mode) },
    { href: '#executive', label: pickText(UI_COPY.nav.executive, lang, mode) },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-black/[0.06] bg-[#FAFAF9]/85 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3.5">
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#0B66FF] text-white">
            <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M12 3v6m0 0c-3.5 0-6 2.5-7 6.5-.6 2.4.7 4.5 3 4.5 2 0 3-1.4 3-3.5V9zm0 0c3.5 0 6 2.5 7 6.5.6 2.4-.7 4.5-3 4.5-2 0-3-1.4-3-3.5V9z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <span className="font-display text-sm font-bold text-[#111318] sm:text-base">
            {pickText(UI_COPY.brandTitle, lang, mode)}
          </span>
        </a>

        <nav className="hidden items-center gap-6 text-[13px] font-medium text-[#525866] md:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="transition-colors hover:text-[#0B66FF]">
              {l.label}
            </a>
          ))}
        </nav>

        <button
          type="button"
          onClick={onOpenEvidence}
          className="inline-flex items-center gap-1.5 rounded-full border border-black/10 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#111318] shadow-xs transition hover:border-[#0B66FF]/40 hover:text-[#0B66FF]"
        >
          <BookOpen className="h-3.5 w-3.5 text-[#0B66FF]" />
          <span>{pickText(UI_COPY.nav.evidence, lang, mode)}</span>
        </button>
      </div>
    </header>
  );
}
