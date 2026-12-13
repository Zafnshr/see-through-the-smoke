import { useRef, useState } from 'react';
import { Eye, ScanLine } from 'lucide-react';
import type { AudienceMode, ExposureId, Lang } from '../data/types';
import { pickText } from '../data/i18n';
import { XRAY_SCENES } from '../data/xrayScenes';

interface XRayLensSectionProps {
  lang: Lang;
  mode: AudienceMode;
}

function LightStudioScene({ id, xray }: { id: ExposureId; xray: boolean }) {
  if (id === 'vape') {
    return (
      <svg viewBox="0 0 560 320" className="h-full w-full">
        <rect width="560" height="320" fill={xray ? '#0F172A' : '#F4F5F7'} />
        {!xray ? (
          <>
            <circle cx="370" cy="130" r="88" fill="#F59E0B" opacity="0.14" />
            <rect x="200" y="108" width="52" height="156" rx="14" fill="#FFFFFF" stroke="#111318" strokeWidth="2.5" />
            <rect x="211" y="76" width="30" height="34" rx="7" fill="#F59E0B" />
            <path d="M250 85 C315 55, 375 80, 425 55 C455 40, 470 85, 435 115 C395 145, 330 120, 260 125 Z" fill="#FDE68A" opacity="0.7" />
            <text x="42" y="286" fill="#525866" fontSize="13" fontWeight="700">MANGO POD · SWEET CLOUD</text>
          </>
        ) : (
          <>
            <path d="M90 160 C150 160, 185 112, 255 112 M185 146 C225 170, 245 204, 295 204" fill="none" stroke="#38BDF8" strokeWidth="4" strokeLinecap="round" />
            <circle cx="272" cy="112" r="28" fill="none" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="5 4" />
            <circle cx="312" cy="204" r="32" fill="none" stroke="#FB7185" strokeWidth="2.5" strokeDasharray="5 4" />
            <ellipse cx="430" cy="130" rx="64" ry="48" fill="#1E293B" stroke="#38BDF8" strokeWidth="2" />
            <circle cx="420" cy="126" r="9" fill="#FB7185" />
            <text x="364" y="205" fill="#7DD3FC" fontSize="12" fontFamily="monospace">α4β2 nAChR ↑ DOPAMINE</text>
            <text x="42" y="286" fill="#7DD3FC" fontSize="13" fontFamily="monospace">SUBMICRON AEROSOL + ALDEHYDES</text>
          </>
        )}
      </svg>
    );
  }

  if (id === 'shisha') {
    return (
      <svg viewBox="0 0 560 320" className="h-full w-full">
        <rect width="560" height="320" fill={xray ? '#0F172A' : '#F4F5F7'} />
        {!xray ? (
          <>
            <path d="M210 258 L285 258 L268 172 L227 172 Z" fill="#0B66FF" opacity="0.18" stroke="#0B66FF" strokeWidth="2.5" />
            <rect x="242" y="92" width="11" height="82" fill="#94A3B8" />
            <polygon points="228,92 266,92 258,70 236,70" fill="#B45309" />
            <rect x="237" y="55" width="20" height="12" rx="3" fill="#DC2626" />
            <text x="42" y="286" fill="#525866" fontSize="13" fontWeight="700">CHARCOAL SHISHA · COOL BUBBLES</text>
          </>
        ) : (
          <>
            {[
              [110, 118], [172, 156], [234, 118], [150, 198], [238, 194],
            ].map(([cx, cy], i) => (
              <g key={i}>
                <circle cx={cx} cy={cy} r="22" fill="#78350F" stroke="#FBBF24" strokeWidth="2" />
                <text x={cx} y={cy + 4} textAnchor="middle" fill="#FEF08A" fontSize="11" fontFamily="monospace" fontWeight="700">COHb</text>
              </g>
            ))}
            <text x="315" y="122" fill="#FBBF24" fontSize="16" fontFamily="monospace" fontWeight="700">CO AFFINITY</text>
            <text x="315" y="156" fill="#FFFFFF" fontSize="30" fontFamily="monospace" fontWeight="700">200–250× O₂</text>
            <text x="315" y="186" fill="#94A3B8" fontSize="12">Water cools smoke; CO enters blood.</text>
            <text x="42" y="286" fill="#7DD3FC" fontSize="13" fontFamily="monospace">CHARCOAL CO + 45–60 MIN LOAD</text>
          </>
        )}
      </svg>
    );
  }

  if (id === 'cigarette') {
    return (
      <svg viewBox="0 0 560 320" className="h-full w-full">
        <rect width="560" height="320" fill={xray ? '#0F172A' : '#F4F5F7'} />
        {!xray ? (
          <>
            <rect x="120" y="155" width="74" height="28" rx="4" fill="#D97706" />
            <rect x="194" y="155" width="200" height="28" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.5" />
            <rect x="394" y="155" width="18" height="28" rx="2" fill="#DC2626" />
            <path d="M404 146 C410 105, 375 84, 400 44" fill="none" stroke="#94A3B8" strokeWidth="6" strokeLinecap="round" />
            <text x="42" y="286" fill="#525866" fontSize="13" fontWeight="700">COMBUSTIBLE CIGARETTE · ~800°C</text>
          </>
        ) : (
          <>
            <rect x="55" y="195" width="450" height="44" rx="8" fill="#4C0519" stroke="#FB7185" strokeWidth="1.5" />
            {Array.from({ length: 16 }).map((_, i) => (
              <line key={i} x1={74 + i * 27} y1={195} x2={88 + i * 27} y2={178} stroke="#FB7185" strokeWidth="3" strokeLinecap="round" />
            ))}
            <path d="M60 162 Q170 142, 280 165 T500 156 L500 195 L60 195 Z" fill="#F59E0B" opacity="0.45" />
            <text x="60" y="112" fill="#FDA4AF" fontSize="16" fontFamily="monospace" fontWeight="700">CILIARY PARALYSIS + MUCUS PLUG</text>
            <text x="60" y="136" fill="#CBD5E1" fontSize="12">PAHs + Acrolein · Neutrophil Elastase ↑ / α1-AT ↓</text>
            <text x="42" y="286" fill="#7DD3FC" fontSize="13" fontFamily="monospace">TAR CARCINOGENS ≠ NICOTINE ALONE</text>
          </>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 560 320" className="h-full w-full">
      <rect width="560" height="320" fill={xray ? '#0F172A' : '#F4F5F7'} />
      {!xray ? (
        <>
          <rect x="70" y="60" width="120" height="150" rx="8" fill="#E0F2FE" stroke="#0B66FF" strokeWidth="2" />
          <path d="M130 60 V210 M70 135 H190" stroke="#0B66FF" strokeWidth="1.5" />
          <path d="M200 125 C265 105, 315 142, 385 118" fill="none" stroke="#94A3B8" strokeWidth="8" opacity="0.6" strokeLinecap="round" />
          <circle cx="415" cy="155" r="36" fill="#FECDD3" stroke="#DC2626" strokeWidth="2" />
          <circle cx="468" cy="195" r="22" fill="#DBEAFE" stroke="#0B66FF" strokeWidth="2" />
          <text x="42" y="286" fill="#525866" fontSize="13" fontWeight="700">HOME WINDOW · MOTHER &amp; CHILD</text>
        </>
      ) : (
        <>
          <circle cx="170" cy="152" r="68" fill="#4C0519" stroke="#FB7185" strokeWidth="2.5" />
          <circle cx="170" cy="152" r="30" fill="#881337" stroke="#FDA4AF" strokeWidth="2" />
          <path d="M102 152 C136 124, 146 140, 158 152" stroke="#FBBF24" strokeWidth="3.5" fill="none" />
          <text x="270" y="118" fill="#FDA4AF" fontSize="15" fontFamily="monospace" fontWeight="700">PLACENTAL VASOCONSTRICTION</text>
          <text x="270" y="144" fill="#FDE68A" fontSize="13" fontFamily="monospace">+ FETAL HbF–CO HYPOXIA</text>
          <text x="270" y="176" fill="#CBD5E1" fontSize="12">Narrow infant bronchioles → wheeze &amp; bronchiolitis</text>
          <text x="42" y="286" fill="#7DD3FC" fontSize="13" fontFamily="monospace">ZERO SAFE SECONDHAND LEVEL</text>
        </>
      )}
    </svg>
  );
}

export function XRayLensSection({ lang, mode }: XRayLensSectionProps) {
  const [activeId, setActiveId] = useState<ExposureId>('vape');
  const [lensPos, setLensPos] = useState<{ x: number; y: number }>({ x: 52, y: 50 });
  const [fullXRay, setFullXRay] = useState(false);
  const stageRef = useRef<HTMLDivElement | null>(null);

  const scene = XRAY_SCENES.find((s) => s.id === activeId) ?? XRAY_SCENES[0];

  const handlePointer = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setLensPos({
      x: Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100)),
      y: Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100)),
    });
  };

  return (
    <section id="xray" className="reveal-section border-b border-black/[0.06] py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-5">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold text-[#0B66FF]">
              <ScanLine className="h-3.5 w-3.5" />
              {lang === 'en' ? '01 · X-RAY SCANNER' : '٠١ · عدسة الأشعة'}
            </span>
            <h2 className="font-display mt-2 text-3xl font-bold text-[#111318] sm:text-4xl">
              {lang === 'en' ? 'Sweep the lens across the surface' : 'حرّك العدسة على المشهد'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setFullXRay((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition ${
              fullXRay
                ? 'bg-[#0B66FF] text-white'
                : 'border border-black/10 bg-white text-[#111318] hover:border-[#0B66FF]/40'
            }`}
          >
            <Eye className="h-3.5 w-3.5" />
            <span>{fullXRay ? (lang === 'en' ? 'Surface View' : 'المظهر العادي') : lang === 'en' ? 'Full X-Ray' : 'أشعة كاملة'}</span>
          </button>
        </div>

        {/* 4 Minimalist Tabs */}
        <div className="mt-6 flex flex-wrap gap-2">
          {XRAY_SCENES.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                  active
                    ? 'bg-[#111318] text-white'
                    : 'border border-black/10 bg-white text-[#525866] hover:text-[#111318]'
                }`}
              >
                {pickText(item.sceneTitle, lang, mode)}
              </button>
            );
          })}
        </div>

        {/* Stage + Concise Clinical Readout */}
        <div className="mt-6 grid gap-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <div
              ref={stageRef}
              onMouseMove={(e) => handlePointer(e.clientX, e.clientY)}
              onTouchMove={(e) => {
                if (e.touches[0]) handlePointer(e.touches[0].clientX, e.touches[0].clientY);
              }}
              onClick={(e) => handlePointer(e.clientX, e.clientY)}
              className="relative aspect-[560/320] w-full cursor-crosshair overflow-hidden rounded-3xl border border-black/10 bg-white shadow-[0_20px_50px_rgba(17,19,24,0.07)] select-none"
            >
              <div className="absolute inset-0">
                <LightStudioScene id={scene.id} xray={false} />
              </div>
              <div
                className="absolute inset-0"
                style={{
                  clipPath: fullXRay ? 'circle(150% at 50% 50%)' : `circle(96px at ${lensPos.x}% ${lensPos.y}%)`,
                }}
              >
                <LightStudioScene id={scene.id} xray={true} />
              </div>

              {!fullXRay && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#0B66FF] shadow-[0_0_0_4px_rgba(11,102,255,0.15)]"
                  style={{ left: `${lensPos.x}%`, top: `${lensPos.y}%`, width: '192px', height: '192px' }}
                />
              )}
            </div>
          </div>

          <div className="space-y-4 lg:col-span-5">
            <div className="text-xs font-semibold text-[#DC2626]">{pickText(scene.xrayLabel, lang, mode)}</div>
            <p className="text-base leading-relaxed text-[#111318] sm:text-lg">
              {lang === 'en' ? scene.publicMythBuster.en : scene.publicMythBuster.ar}
            </p>

            {mode === 'medical' && (
              <div className="rounded-2xl border border-[#0B66FF]/20 bg-[#0B66FF]/[0.04] p-4">
                <div className="text-xs font-bold text-[#0B66FF]">
                  {lang === 'en' ? scene.clinicalCard.heading.en : scene.clinicalCard.heading.ar}
                </div>
                <p className="mt-1.5 text-xs leading-relaxed text-[#3D4350]">
                  {lang === 'en' ? scene.clinicalCard.detail.en : scene.clinicalCard.detail.ar}
                </p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {(lang === 'en' ? scene.clinicalCard.markers.en : scene.clinicalCard.markers.ar).map((m) => (
                    <span
                      key={m}
                      className="rounded-full bg-white px-2.5 py-0.5 font-mono-data text-[11px] font-medium text-[#0B66FF] ring-1 ring-[#0B66FF]/20"
                    >
                      {m}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
