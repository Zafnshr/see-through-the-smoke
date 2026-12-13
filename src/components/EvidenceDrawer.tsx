import { CheckCircle2, ShieldAlert, X } from 'lucide-react';
import { APA_REFERENCES, CLAIM_BOUNDARIES, COURSE_META, GROUP_ROSTER } from '../data/evidence';
import type { Lang } from '../data/types';

interface EvidenceDrawerProps {
  open: boolean;
  lang: Lang;
  onClose: () => void;
}

export function EvidenceDrawer({ open, lang, onClose }: EvidenceDrawerProps) {
  if (!open) return null;

  return (
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm">
      <div className="relative h-full w-full max-w-2xl overflow-y-auto bg-white p-6 text-slate-900 shadow-2xl dark:bg-[#0B1220] dark:text-slate-100">
        <div className="flex items-start justify-between gap-4 border-b border-slate-200 pb-4 dark:border-slate-800">
          <div>
            <span className="font-mono-data text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              {lang === 'en' ? 'Academic Integrity & Evidence Register' : 'سجل الأدلة والمصادر العلمية'}
            </span>
            <h2 className="font-display mt-1 text-xl font-bold">
              {lang === 'en' ? 'Claim Boundaries & APA 7 References' : 'ضوابط الصياغة العلمية والمراجع (APA 7)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Evidence Drawer"
            className="rounded-lg border border-slate-200 p-2 text-slate-600 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Course Metadata */}
        <div className="mt-5 rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs dark:border-slate-800 dark:bg-slate-900">
          <div className="font-bold">{lang === 'en' ? COURSE_META.universityEn : COURSE_META.universityAr}</div>
          <div className="mt-1 text-slate-600 dark:text-slate-300">{lang === 'en' ? COURSE_META.moduleEn : COURSE_META.moduleAr}</div>
          <div className="mt-1 text-slate-600 dark:text-slate-300">{lang === 'en' ? COURSE_META.coordinatorEn : COURSE_META.coordinatorAr}</div>
          <div className="mt-1 text-slate-600 dark:text-slate-300">{lang === 'en' ? COURSE_META.sessionEn : COURSE_META.sessionAr}</div>
          <div className="mt-1 font-semibold text-amber-700 dark:text-amber-300">{lang === 'en' ? COURSE_META.deadlineEn : COURSE_META.deadlineAr}</div>
        </div>

        {/* Scientific Boundaries */}
        <div className="mt-6">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {lang === 'en' ? 'Scientific Claim Boundaries (QA Guardrails)' : 'الحدود العلمية الصارمة للمحتوى'}
          </h3>
          <div className="mt-3 space-y-3">
            {CLAIM_BOUNDARIES.map((b) => (
              <div key={b.topic} className="rounded-xl border border-slate-200 p-4 text-xs dark:border-slate-800">
                <div className="font-bold text-cyan-700 dark:text-cyan-300">{b.topic}</div>
                <div className="mt-1.5 flex items-start gap-2 text-slate-700 dark:text-slate-200">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-500" />
                  <span>{lang === 'en' ? b.accurateFramingEn : b.accurateFramingAr}</span>
                </div>
                <div className="mt-1.5 flex items-start gap-2 text-rose-700 dark:text-rose-300">
                  <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                  <span>
                    <strong>Avoid:</strong> {b.avoidEn}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Group Roster */}
        <div className="mt-6">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            {lang === 'en' ? COURSE_META.groupLabelEn : COURSE_META.groupLabelAr}
          </h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {GROUP_ROSTER.map((m) => (
              <div key={m.id} className="rounded-lg border border-slate-200 px-3 py-2 text-xs dark:border-slate-800">
                <div className="font-semibold">{m.name}</div>
                <div className="font-mono-data text-[11px] text-cyan-600 dark:text-cyan-400">{m.id}</div>
              </div>
            ))}
          </div>
        </div>

        {/* APA 7 Bibliography */}
        <div className="mt-6">
          <h3 className="font-display text-sm font-bold uppercase tracking-wider text-slate-700 dark:text-slate-200">
            APA 7 Working Bibliography ({APA_REFERENCES.length})
          </h3>
          <ol className="mt-3 space-y-2.5 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            {APA_REFERENCES.map((ref, idx) => (
              <li key={idx} className="rounded-lg bg-slate-50 p-3 dark:bg-slate-900/70">
                <span className="font-mono-data mr-1.5 font-semibold text-cyan-600 dark:text-cyan-400">[{idx + 1}]</span>
                {ref}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
