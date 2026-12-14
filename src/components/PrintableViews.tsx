import {
  APA_REFERENCES,
  CLAIM_BOUNDARIES,
  COURSE_META,
  GROUP_ROSTER,
} from '../data/evidence';
import { POSTER_CARDS, RECOVERY_TICKS } from '../data/bilingualContent';
import { QrCodeBox } from './QrCodeBox';

export function PrintableExecutiveView() {
  const enPosters = POSTER_CARDS.filter((p) => p.lang === 'en');
  const arPosters = POSTER_CARDS.filter((p) => p.lang === 'ar');

  return (
    <div className="mx-auto max-w-[820px] bg-[var(--surface-print)] px-8 py-8 text-[var(--ink)]">
      <header className="flex items-start justify-between gap-6 border-b border-[var(--line)] pb-5">
        <div>
          <p className="text-xs font-bold text-[var(--accent)]">
            {COURSE_META.universityEn}
          </p>
          <h1 className="mt-1 font-serif text-4xl leading-tight">
            See Through the Smoke: Executive Showcase Brief
          </h1>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)]">
            Bilingual web guide, animated film, and eight campaign posters.
          </p>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            {COURSE_META.coordinatorEn} ({COURSE_META.recognitionEn})
          </p>
        </div>
        <div className="shrink-0 text-right">
          <QrCodeBox
            url={COURSE_META.siteUrl}
            size={84}
            className="rounded-lg border border-[var(--line)] bg-[var(--surface-print)] p-1"
          />
          <p className="mt-1 text-[10px] text-[var(--ink-muted)]">Live Bilingual App</p>
        </div>
      </header>

      <section className="mt-5">
        <h2 className="font-serif text-2xl">1. English Campaign Posters (Tactile Cut-Paper Editions)</h2>
        <div className="mt-2.5 grid grid-cols-4 gap-3">
          {enPosters.map((poster) => (
            <div key={poster.id} className="overflow-hidden rounded-lg border border-[var(--line)]">
              <img
                src={poster.image}
                alt={poster.alt.en}
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="p-2">
                <p className="font-serif text-sm font-bold leading-tight">{poster.title.en}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="font-serif text-2xl">2. Egyptian Arabic Editions (Alexandria RTL)</h2>
        <div className="mt-2.5 grid grid-cols-4 gap-3">
          {arPosters.map((poster) => (
            <div key={poster.id} className="overflow-hidden rounded-lg border border-[var(--line)]">
              <img
                src={poster.image}
                alt={poster.alt.en}
                className="aspect-[3/4] w-full object-cover"
              />
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5 grid grid-cols-2 gap-6">
        <div>
          <h2 className="font-serif text-xl">3. Public Claim Boundaries</h2>
          <div className="mt-2 space-y-1.5">
            {CLAIM_BOUNDARIES.map((b) => (
              <div key={b.topicEn} className="border-t border-[var(--line)] pt-1.5">
                <p className="text-xs font-bold">{b.topicEn}</p>
                <p className="text-[10.5px] leading-snug text-[var(--ink-secondary)]">
                  {b.plainTruthEn}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-serif text-xl">4. Youth Context & Healing Clock</h2>
          <div className="mt-2 space-y-1.5 border-t border-[var(--line)] pt-1.5">
            <p className="text-[11px] text-[var(--ink-secondary)]">
              <strong className="text-[var(--accent)]">13.6%:</strong> School survey students aged 13 to 15 in Egypt reporting tobacco trial (WHO 2025 Country Profile).
            </p>
            {RECOVERY_TICKS.slice(0, 4).map((step) => (
              <p key={step.time.en} className="text-[10.5px] text-[var(--ink-secondary)]">
                <strong className="text-[var(--ink)]">{step.time.en}:</strong> {step.headline.en}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-5 break-before-page">
        <h2 className="font-serif text-2xl">5. Team Roster: {COURSE_META.groupLabelEn}</h2>
        <div className="mt-2.5 grid grid-cols-2 gap-2">
          {GROUP_ROSTER.map((m) => (
            <div key={m.id} className="rounded border border-[var(--line)] px-3 py-1.5 text-xs">
              <p className="font-bold">{m.name}</p>
              <p className="text-[var(--ink-muted)]">
                {m.id}: {m.roleEn}
              </p>
            </div>
          ))}
        </div>

        <h2 className="mt-5 font-serif text-2xl">6. APA 7 Bibliography ({APA_REFERENCES.length})</h2>
        <ol className="mt-2 list-decimal space-y-1 pl-4 text-[10px] leading-snug text-[var(--ink-secondary)]">
          {APA_REFERENCES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
