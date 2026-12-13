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
    <div className="no-print fixed inset-0 z-50 flex justify-end bg-black/30 backdrop-blur-xs">
      <div className="relative h-full w-full max-w-2xl overflow-y-auto bg-[#FAFAF9] p-6 text-[#111318] shadow-2xl">
        <div className="flex items-start justify-between gap-4 border-b border-black/10 pb-4">
          <div>
            <span className="font-mono-data text-xs font-semibold text-[#0B66FF]">
              {lang === 'en' ? 'ACADEMIC INTEGRITY' : 'الأدلة العلمية والمراجع'}
            </span>
            <h2 className="font-display mt-1 text-xl font-bold">
              {lang === 'en' ? 'Claim Boundaries & APA 7 References' : 'الضوابط العلمية والمراجع (APA 7)'}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Evidence Drawer"
            className="rounded-full border border-black/10 bg-white p-2 text-[#525866] hover:text-[#111318]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-5 rounded-2xl border border-black/10 bg-white p-4 text-xs">
          <div className="font-bold">{lang === 'en' ? COURSE_META.universityEn : COURSE_META.universityAr}</div>
          <div className="mt-1 text-[#525866]">{lang === 'en' ? COURSE_META.coordinatorEn : COURSE_META.coordinatorAr}</div>
          <div className="mt-1 text-[#525866]">{lang === 'en' ? COURSE_META.sessionEn : COURSE_META.sessionAr}</div>
        </div>

        <div className="mt-6 space-y-3">
          {CLAIM_BOUNDARIES.map((b) => (
            <div key={b.topic} className="rounded-2xl border border-black/10 bg-white p-4 text-xs">
              <div className="font-bold text-[#0B66FF]">{b.topic}</div>
              <div className="mt-1.5 flex items-start gap-2">
                <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                <span>{lang === 'en' ? b.accurateFramingEn : b.accurateFramingAr}</span>
              </div>
              <div className="mt-1.5 flex items-start gap-2 text-[#DC2626]">
                <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                <span><strong>Avoid:</strong> {b.avoidEn}</span>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6">
          <h3 className="font-display text-sm font-bold">{GROUP_ROSTER.length} Team Members</h3>
          <div className="mt-2 grid gap-2 sm:grid-cols-2">
            {GROUP_ROSTER.map((m) => (
              <div key={m.id} className="rounded-xl border border-black/10 bg-white px-3 py-2 text-xs">
                <div className="font-semibold">{m.name}</div>
                <div className="font-mono-data text-[11px] text-[#0B66FF]">{m.id}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <h3 className="font-display text-sm font-bold">APA 7 Bibliography ({APA_REFERENCES.length})</h3>
          <ol className="mt-3 space-y-2 text-xs leading-relaxed text-[#525866]">
            {APA_REFERENCES.map((ref, idx) => (
              <li key={idx} className="rounded-xl bg-white p-3 ring-1 ring-black/[0.06]">
                <span className="font-mono-data mr-1.5 font-semibold text-[#0B66FF]">[{idx + 1}]</span>
                {ref}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
