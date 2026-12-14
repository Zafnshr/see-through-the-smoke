interface NavbarProps {
  onOpenSources: () => void;
}

export function Navbar({ onOpenSources }: NavbarProps) {
  return (
    <header className="no-print sticky top-0 z-40 border-b border-[var(--line)] bg-[var(--bg-header)]">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6 sm:px-10">
        <a
          href="#top"
          className="font-serif text-2xl tracking-tight text-[var(--ink)] hover:opacity-75"
        >
          See Through the Smoke
        </a>

        <nav className="hidden items-center gap-8 text-sm font-medium text-[var(--ink-secondary)] md:flex">
          <a href="#truths" className="hover:text-[var(--ink)]">
            Four Disguises
          </a>
          <a href="#impact" className="hover:text-[var(--ink)]">
            Habit Check
          </a>
          <a href="#recovery" className="hover:text-[var(--ink)]">
            Recovery
          </a>
          <a href="#posters" className="hover:text-[var(--ink)]">
            Posters
          </a>
        </nav>

        <button
          type="button"
          onClick={onOpenSources}
          className="rounded-full border border-[var(--line)] bg-[var(--surface)] px-4 py-1.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
        >
          Sources & Team
        </button>
      </div>
    </header>
  );
}
