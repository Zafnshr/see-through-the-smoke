import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { FlaskConical, Pill } from 'lucide-react';
import { EXPOSURES } from '../data/exposures';
import { pickText } from '../data/i18n';
import type { AudienceMode, ExposureId, Lang } from '../data/types';

interface ExposureLabSectionProps {
  lang: Lang;
  mode: AudienceMode;
}

const ACCENT_HEX: Record<ExposureId, string> = {
  cigarette: '#DC2626',
  shisha: '#D97706',
  vape: '#0B66FF',
  passive: '#E11D48',
};

export function ExposureLabSection({ lang, mode }: ExposureLabSectionProps) {
  const [selected, setSelected] = useState<ExposureId>('cigarette');
  const lungGroupRef = useRef<SVGGElement | null>(null);
  const ciliaGroupRef = useRef<SVGGElement | null>(null);

  const item = EXPOSURES.find((e) => e.id === selected) ?? EXPOSURES[0];
  const hex = ACCENT_HEX[item.id];
  const ciliaStalled = item.metrics.ciliaIntegrity < 45;

  // GSAP living lung breath + cilia motion modulated by exposure integrity
  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lungGroupRef.current) {
        gsap.to(lungGroupRef.current, {
          scale: item.id === 'cigarette' ? 1.015 : 1.035,
          transformOrigin: '50% 50%',
          duration: item.id === 'cigarette' ? 2.8 : 1.9,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
      }
      if (ciliaGroupRef.current) {
        const lines = ciliaGroupRef.current.querySelectorAll('line');
        if (ciliaStalled) {
          gsap.to(lines, {
            rotation: 26,
            transformOrigin: 'bottom center',
            duration: 0.5,
            ease: 'power2.out',
          });
        } else {
          gsap.to(lines, {
            rotation: 12,
            transformOrigin: 'bottom center',
            duration: 0.7,
            stagger: { each: 0.04, repeat: -1, yoyo: true },
            ease: 'sine.inOut',
          });
        }
      }
    });
    return () => ctx.revert();
  }, [item.id, ciliaStalled]);

  const metrics = [
    { label: lang === 'en' ? 'Cilia Clearance' : 'كفاءة الأهداب', val: item.metrics.ciliaIntegrity, color: '#0B66FF' },
    { label: lang === 'en' ? 'Carbon Monoxide' : 'أول أكسيد الكربون', val: item.metrics.coBurden, color: '#D97706' },
    { label: lang === 'en' ? 'Particulate Load' : 'حمل الجسيمات', val: item.metrics.particulateLoad, color: '#DC2626' },
  ];

  return (
    <section id="lab" className="reveal-section border-b border-black/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold text-[#0B66FF]">
          <FlaskConical className="h-3.5 w-3.5" />
          {lang === 'en' ? '02 · EXPOSURE LAB' : '٠٢ · مختبر الفسيولوجيا'}
        </span>
        <h2 className="font-display mt-2 text-3xl font-bold text-[#111318] sm:text-4xl">
          {lang === 'en' ? 'One airway under four exposures' : 'ممر تنفسي واحد تحت ٤ أنواع تعرّض'}
        </h2>

        {/* Clean Pill Switcher */}
        <div className="mt-6 flex flex-wrap gap-2">
          {EXPOSURES.map((exp) => {
            const active = exp.id === item.id;
            return (
              <button
                key={exp.id}
                type="button"
                onClick={() => setSelected(exp.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#111318] text-white'
                    : 'border border-black/10 bg-white text-[#525866] hover:text-[#111318]'
                }`}
              >
                {pickText(exp.label, lang, mode)}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-center">
          {/* Living Lung SVG Stage */}
          <div className="rounded-3xl border border-black/10 bg-white p-6 shadow-[0_20px_50px_rgba(17,19,24,0.05)] lg:col-span-5">
            <div className="relative rounded-2xl bg-[#FAFAF9] p-4">
              <svg viewBox="0 0 320 260" className="mx-auto h-60 w-full max-w-xs">
                <g ref={lungGroupRef}>
                  <rect x="150" y="14" width="20" height="68" rx="6" fill="#E2E8F0" stroke={hex} strokeWidth="2.2" />
                  <path
                    d="M145 76 C110 72, 58 104, 52 166 C48 206, 72 226, 118 222 C138 220, 146 205, 146 180 Z"
                    fill={`${hex}1A`}
                    stroke={hex}
                    strokeWidth="2.4"
                  />
                  <path
                    d="M175 76 C210 72, 262 104, 268 166 C272 206, 248 226, 202 222 C182 220, 174 205, 174 180 Z"
                    fill={`${hex}1A`}
                    stroke={hex}
                    strokeWidth="2.4"
                  />
                  <path
                    d="M160 80 L120 118 L88 156 M120 118 L125 174 M160 80 L200 118 L232 156 M200 118 L195 174"
                    fill="none"
                    stroke="#111318"
                    strokeWidth="3.5"
                    strokeLinecap="round"
                  />
                </g>

                {mode === 'medical' && (
                  <g>
                    <rect x="12" y="12" width="112" height="24" rx="12" fill="#FFFFFF" stroke={hex} strokeWidth="1.5" />
                    <text x="68" y="28" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="700" fill={hex}>
                      {item.id === 'shisha' ? 'COHb 250×' : item.id === 'vape' ? 'α4β2 POD' : item.id === 'passive' ? 'HbF–CO ↑' : 'ELASTASE ↑'}
                    </text>
                  </g>
                )}

                <rect x="20" y="220" width="280" height="30" rx="8" fill="#FFFFFF" stroke="#E2E8F0" />
                <g ref={ciliaGroupRef}>
                  {Array.from({ length: 14 }).map((_, i) => (
                    <line
                      key={i}
                      x1={38 + i * 19}
                      y1={244}
                      x2={38 + i * 19}
                      y2={228}
                      stroke={ciliaStalled ? '#DC2626' : '#0B66FF'}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                    />
                  ))}
                </g>
              </svg>
            </div>

            <div className="mt-5 space-y-3">
              {metrics.map((m) => (
                <div key={m.label}>
                  <div className="mb-1 flex justify-between text-xs font-semibold text-[#111318]">
                    <span>{m.label}</span>
                    <span className="font-mono-data">{m.val}%</span>
                  </div>
                  <div className="h-1.5 overflow-hidden rounded-full bg-[#ECEEF2]">
                    <div
                      className="h-full rounded-full transition-all duration-500"
                      style={{ width: `${m.val}%`, backgroundColor: m.color }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Concise Copy */}
          <div className="space-y-5 lg:col-span-7">
            <div>
              <h3 className="font-display text-2xl font-bold text-[#111318]">
                {pickText(item.label, lang, mode)}
              </h3>
              <p className="mt-1 text-xs font-medium text-[#525866]">{pickText(item.tagline, lang, mode)}</p>
            </div>

            {mode === 'public' ? (
              <div className="space-y-4">
                <p className="text-base leading-relaxed text-[#3D4350]">
                  {lang === 'en' ? item.publicSummary.en : item.publicSummary.ar}
                </p>
                <div className="rounded-2xl border border-[#D97706]/30 bg-[#FFFBEB] p-4 text-sm text-[#92400E]">
                  {lang === 'en' ? item.publicRealityCheck.en : item.publicRealityCheck.ar}
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                <ul className="space-y-2 text-sm leading-relaxed text-[#3D4350]">
                  {(lang === 'en' ? item.medicalMechanisms.points.en : item.medicalMechanisms.points.ar).map((pt, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full" style={{ backgroundColor: hex }} />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="rounded-2xl border border-[#0B66FF]/20 bg-[#0B66FF]/[0.04] p-4 text-xs leading-relaxed text-[#111318]">
                  <div className="mb-1 flex items-center gap-1.5 font-bold text-[#0B66FF]">
                    <Pill className="h-3.5 w-3.5" />
                    <span>{lang === 'en' ? 'Cessation Pharmacology' : 'فارماكولوجي الإقلاع'}</span>
                  </div>
                  {lang === 'en' ? item.pharmacologyNote.en : item.pharmacologyNote.ar}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
