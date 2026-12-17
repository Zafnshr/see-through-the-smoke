import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  APA_REFERENCES,
  CLAIM_BOUNDARIES,
  COURSE_META,
  GROUP_ROSTER,
} from '../data/evidence';
import type { Lang } from '../data/content';
import { SITE_COPY } from '../data/content';

interface SourcesModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
}

function renderApaWithLink(ref: string) {
  const match = ref.match(/(https:\/\/\S+)$/);
  if (!match) return ref;
  const url = match[1];
  const prefix = ref.slice(0, ref.length - url.length);
  return (
    <>
      {prefix}
      <a
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all text-[var(--accent)] underline underline-offset-2 hover:opacity-80"
      >
        {url}
      </a>
    </>
  );
}

export function SourcesModal({ lang, open, onClose }: SourcesModalProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sources and Project Team"
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
    >
      <button
        type="button"
        aria-label="Close backdrop"
        onClick={onClose}
        className="fixed inset-0 bg-[var(--scrim)]"
      />
      <div className="pointer-events-none relative z-10 flex max-h-[88vh] w-full max-w-3xl">
        <div className="pointer-events-auto max-h-[88vh] w-full overflow-y-auto rounded-[var(--radius-lg)] bg-[var(--bg)] p-7 shadow-2xl sm:p-10">
          <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-6">
            <div>
              <h2
                className={`text-3xl text-[var(--ink)] sm:text-4xl ${
                  lang === 'ar' ? 'font-bold' : 'font-serif'
                }`}
              >
                {lang === 'ar' ? 'المصادر العلمية وفريق العمل' : 'Scientific Boundaries & Team'}
              </h2>
              <div className="mt-4 space-y-4">
                <div>
                  <p className="text-[11px] font-semibold text-[var(--ink-muted)]">
                    {lang === 'ar' ? 'الجامعة والكلية' : 'University & Faculty'}
                  </p>
                  <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                    {lang === 'ar' ? COURSE_META.facultyAr : COURSE_META.facultyEn}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] font-semibold text-[var(--ink-muted)]">
                    {lang === 'ar' ? 'الدكاترة' : 'Doctors'}
                  </p>
                  <ul className="mt-1 space-y-1 text-sm text-[var(--ink)]">
                    {(lang === 'ar' ? COURSE_META.doctorsAr : COURSE_META.doctorsEn).map((doctor) => (
                      <li key={doctor}>{doctor}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mt-8">
            <h3 className={`text-2xl text-[var(--ink)] ${lang === 'ar' ? 'font-bold' : 'font-serif'}`}>
              {lang === 'ar' ? `فريق العمل (${COURSE_META.groupLabelAr})` : `Project Team (${COURSE_META.groupLabelEn})`}
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {GROUP_ROSTER.map((member) => (
                <div
                  key={member.id}
                  className="rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3"
                >
                  <p dir="ltr" className="text-sm font-bold text-[var(--ink)]">
                    {member.name}
                  </p>
                  <p className="mt-0.5 text-xs font-medium text-[var(--accent)]">
                    {lang === 'ar' ? member.roleAr : member.roleEn}
                  </p>
                  <p dir="ltr" className="mt-0.5 text-[11px] text-[var(--ink-muted)]">
                    ID {member.id}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10">
            <h3 className={`text-2xl text-[var(--ink)] ${lang === 'ar' ? 'font-bold' : 'font-serif'}`}>
              {lang === 'ar' ? 'مراجعة المعلومات المبسطة' : 'How every public claim is verified'}
            </h3>
            <div className="mt-4 divide-y divide-[var(--line)] border-t border-b border-[var(--line)]">
              {CLAIM_BOUNDARIES.map((b) => (
                <div key={b.topicEn} className="py-4">
                  <p className="text-sm font-bold text-[var(--ink)]">
                    {lang === 'ar' ? b.topicAr : b.topicEn}
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {lang === 'ar' ? b.plainTruthAr : b.plainTruthEn}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-4 rounded-xl border border-[var(--line)] bg-[var(--surface)] px-4 py-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {SITE_COPY.sources.medicalDisclaimer[lang]}
            </p>
          </div>

          <div className="mt-10">
            <h3 className="font-serif text-2xl text-[var(--ink)]" dir="ltr">
              APA 7 References ({APA_REFERENCES.length})
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-[var(--ink-muted)]">
              {SITE_COPY.sources.referencesScope[lang]}
            </p>
            <ol dir="ltr" className="mt-4 list-decimal space-y-2.5 ps-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {APA_REFERENCES.map((ref) => (
                <li key={ref} className="break-words">
                  {renderApaWithLink(ref)}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
