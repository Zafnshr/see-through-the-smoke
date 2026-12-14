import { useEffect } from 'react';
import { X } from 'lucide-react';
import {
  APA_REFERENCES,
  CLAIM_BOUNDARIES,
  COURSE_META,
  GROUP_ROSTER,
} from '../data/evidence';
import type { Lang } from '../data/content';

interface SourcesModalProps {
  lang: Lang;
  open: boolean;
  onClose: () => void;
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
              <p className="mt-2 text-sm text-[var(--ink-muted)]">
                {lang === 'ar' ? COURSE_META.universityAr : COURSE_META.universityEn},{' '}
                {lang === 'ar' ? COURSE_META.coordinatorAr : COURSE_META.coordinatorEn}
              </p>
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
          </div>

          <div className="mt-10">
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
                  <p className="mt-0.5 text-xs text-[var(--ink-muted)]">
                    ID {member.id}: {lang === 'ar' ? member.roleAr : member.roleEn}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-10" dir="ltr">
            <h3 className="font-serif text-2xl text-[var(--ink)]">
              APA 7 References ({APA_REFERENCES.length})
            </h3>
            <ol className="mt-4 list-decimal space-y-2.5 ps-5 text-xs leading-relaxed text-[var(--ink-secondary)]">
              {APA_REFERENCES.map((ref) => (
                <li key={ref} className="break-words">
                  {ref}
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
}
