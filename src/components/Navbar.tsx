import { BookOpen, Globe, Moon, Stethoscope, Sun, Users } from 'lucide-react';
import type { AudienceMode, Lang, ThemeMode } from '../data/types';
import { pickText, UI_COPY } from '../data/i18n';

interface NavbarProps {
  lang: Lang;
  mode: AudienceMode;
  theme: ThemeMode;
  onToggleLang: () => void;
  onSetMode: (m: AudienceMode) => void;
  onToggleTheme: () => void;
  onOpenEvidence: () => void;
}

export function Navbar({
  lang,
  mode,
  theme,
  onToggleLang,
  onSetMode,
  onToggleTheme,
  onOpenEvidence,
}: NavbarProps) {
  const navLinks = [
    { href: '#xray', label: pickText(UI_COPY.nav.xray, lang, mode) },
    { href: '#lab', label: pickText(UI_COPY.nav.lab, lang, mode) },
    { href: '#puzzle', label: pickText(UI_COPY.nav.puzzle, lang, mode) },
    { href: '#timeline', label: pickText(UI_COPY.nav.timeline, lang, mode) },
    { href: '#posters', label: pickText(UI_COPY.nav.posters, lang, mode) },
    { href: '#executive', label: pickText(UI_COPY.nav.executive, lang, mode) },
  ];

  return (
    <header className="no-print sticky top-0 z-40 border-b border-slate-200/80 bg-white/85 backdrop-blur-md dark:border-slate-800/80 dark:bg-[#070B12]/85">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-cyan-500/15 text-cyan-600 ring-1 ring-cyan-500/30 dark:text-cyan-400">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
              <path d="M12 3v6m0 0c-3.5 0-6 2.5-7 6.5-.6 2.4.7 4.5 3 4.5 2 0 3-1.4 3-3.5V9zm0 0c3.5 0 6 2.5 7 6.5.6 2.4-.7 4.5-3 4.5-2 0-3-1.4-3-3.5V9z" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </span>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-display text-sm font-bold tracking-tight text-slate-900 dark:text-slate-100 sm:text-base">
                {pickText(UI_COPY.brandTitle, lang, mode)}
              </span>
              <span className="hidden rounded-full bg-amber-500/15 px-2 py-0.5 font-mono-data text-[10px] font-medium text-amber-700 ring-1 ring-amber-500/30 dark:text-amber-300 sm:inline-block">
                {pickText(UI_COPY.protoBadge, lang, mode)}
              </span>
            </div>
            <p className="text-[11px] text-slate-500 dark:text-slate-400">
              {lang === 'en' ? 'NASU · RS Module · Group 2 / Sub 6' : 'عين شمس الأهلية · موديول التنفسي · مجموعة ٢ / فرعية ٦'}
            </p>
          </div>
        </a>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-300 lg:flex">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-cyan-600 dark:hover:text-cyan-400"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Controls */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Dual Audience Toggle */}
          <div
            role="group"
            aria-label="Audience mode"
            className="flex items-center rounded-xl bg-slate-100 p-1 ring-1 ring-slate-200 dark:bg-slate-900 dark:ring-slate-800"
          >
            <button
              type="button"
              onClick={() => onSetMode('public')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                mode === 'public'
                  ? 'bg-white text-slate-900 shadow-sm dark:bg-cyan-500/20 dark:text-cyan-300 dark:ring-1 dark:ring-cyan-400/40'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Users className="h-3.5 w-3.5" />
              <span>{pickText(UI_COPY.modePublic, lang, mode)}</span>
            </button>
            <button
              type="button"
              onClick={() => onSetMode('medical')}
              className={`flex items-center gap-1.5 rounded-lg px-2.5 py-1 text-xs font-semibold transition-all ${
                mode === 'medical'
                  ? 'bg-slate-900 text-white shadow-sm dark:bg-rose-500/20 dark:text-rose-300 dark:ring-1 dark:ring-rose-400/40'
                  : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              <Stethoscope className="h-3.5 w-3.5" />
              <span>{pickText(UI_COPY.modeMedical, lang, mode)}</span>
            </button>
          </div>

          {/* Language Toggle */}
          <button
            type="button"
            onClick={onToggleLang}
            className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-700 transition hover:border-cyan-500/50 hover:text-cyan-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200 dark:hover:text-cyan-300"
            title="Switch Language EN / AR"
          >
            <Globe className="h-3.5 w-3.5 text-cyan-600 dark:text-cyan-400" />
            <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
          </button>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="flex h-8 w-8 items-center justify-center rounded-xl border border-slate-200 bg-white text-slate-700 transition hover:border-cyan-500/50 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
            aria-label="Toggle dark and light theme"
          >
            {theme === 'dark' ? <Sun className="h-4 w-4 text-amber-400" /> : <Moon className="h-4 w-4 text-slate-700" />}
          </button>

          {/* Evidence Drawer */}
          <button
            type="button"
            onClick={onOpenEvidence}
            className="flex items-center gap-1.5 rounded-xl bg-cyan-600 px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-cyan-500 dark:bg-cyan-500/20 dark:text-cyan-300 dark:ring-1 dark:ring-cyan-400/40 dark:hover:bg-cyan-500/30"
          >
            <BookOpen className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{pickText(UI_COPY.nav.evidence, lang, mode)}</span>
          </button>
        </div>
      </div>
    </header>
  );
}
