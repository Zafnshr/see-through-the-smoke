import {
  APA_REFERENCES,
  CLAIM_BOUNDARIES,
  COURSE_META,
  GROUP_ROSTER,
} from '../data/evidence';
import { POSTER_KIT, RECOVERY_STEPS } from '../data/campaign';
import { QrCodeBox } from './QrCodeBox';

export function PrintableExecutiveView() {
  return (
    <div className="mx-auto max-w-[820px] bg-[var(--surface-print)] px-8 py-10 text-[var(--ink)]">
      <header className="flex items-start justify-between gap-6 border-b border-[var(--line)] pb-6">
        <div>
          <p className="text-xs font-semibold text-[var(--accent)]">
            {COURSE_META.university}
          </p>
          <h1 className="mt-1 font-serif text-4xl leading-tight">
            See Through the Smoke: Executive Brief
          </h1>
          <p className="mt-2 text-sm text-[var(--ink-secondary)]">
            Public Respiratory Health Film, Web Experience & Print Campaign ({COURSE_META.groupLabel})
          </p>
          <p className="mt-1 text-xs text-[var(--ink-muted)]">
            {COURSE_META.coordinator}, {COURSE_META.recognition}
          </p>
        </div>
        <div className="shrink-0 text-right">
          <QrCodeBox
            url={COURSE_META.siteUrl}
            size={88}
            className="rounded-lg border border-[var(--line)] bg-[var(--surface-print)] p-1"
          />
          <p className="mt-1 text-[10px] text-[var(--ink-muted)]">Live Web & Film</p>
        </div>
      </header>

      <section className="mt-6">
        <h2 className="font-serif text-2xl">1. Visual Campaign Posters (Nano Banana Editions)</h2>
        <div className="mt-3 grid grid-cols-3 gap-4">
          {POSTER_KIT.map((poster) => (
            <div key={poster.id} className="overflow-hidden rounded-lg border border-[var(--line)]">
              <img
                src={poster.image}
                alt={poster.alt}
                className="aspect-[3/4] w-full object-cover"
              />
              <div className="p-2.5">
                <p className="font-serif text-base">{poster.title}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink-muted)]">
                  {poster.caption}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-6 grid grid-cols-2 gap-6">
        <div>
          <h2 className="font-serif text-2xl">2. Public Truth Boundaries</h2>
          <div className="mt-2 space-y-2">
            {CLAIM_BOUNDARIES.map((b) => (
              <div key={b.topic} className="border-t border-[var(--line)] pt-2">
                <p className="text-xs font-semibold">{b.topic}</p>
                <p className="mt-0.5 text-[11px] leading-snug text-[var(--ink-secondary)]">
                  {b.plainTruth}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-serif text-2xl">3. Recovery & Youth Reach</h2>
          <div className="mt-2 space-y-2 border-t border-[var(--line)] pt-2">
            <p className="text-xs text-[var(--ink-secondary)]">
              <strong className="text-[var(--accent)]">13.6%:</strong> Youth aged 13 to 15 in Egypt
              surveyed in WHO Egypt Profile historical youth data who had tried tobacco.
            </p>
            <div className="space-y-1.5 pt-1">
              {RECOVERY_STEPS.slice(0, 4).map((step) => (
                <p key={step.time} className="text-[11px] text-[var(--ink-secondary)]">
                  <strong className="text-[var(--ink)]">{step.time}:</strong> {step.headline}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mt-6 break-before-page">
        <h2 className="font-serif text-2xl">4. Team Roster: {COURSE_META.groupLabel}</h2>
        <div className="mt-3 grid grid-cols-2 gap-2.5">
          {GROUP_ROSTER.map((m) => (
            <div key={m.id} className="rounded border border-[var(--line)] px-3 py-2 text-xs">
              <p className="font-semibold">{m.name}</p>
              <p className="text-[var(--ink-muted)]">
                {m.id}: {m.role}
              </p>
            </div>
          ))}
        </div>

        <h2 className="mt-6 font-serif text-2xl">5. APA 7 Bibliography</h2>
        <ol className="mt-2 list-decimal space-y-1.5 pl-4 text-[10.5px] leading-snug text-[var(--ink-secondary)]">
          {APA_REFERENCES.map((r) => (
            <li key={r}>{r}</li>
          ))}
        </ol>
      </section>
    </div>
  );
}
