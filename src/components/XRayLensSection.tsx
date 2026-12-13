import { useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Eye, ScanLine } from 'lucide-react';
import type { AudienceMode, ExposureId, Lang } from '../data/types';
import { pickText } from '../data/i18n';
import { XRAY_SCENES } from '../data/xrayScenes';

interface XRayLensSectionProps {
  lang: Lang;
  mode: AudienceMode;
}

function SceneArtwork({ id, xray }: { id: ExposureId; xray: boolean }) {
  if (id === 'vape') {
    return (
      <svg viewBox="0 0 520 300" className="h-full w-full">
        <defs>
          <linearGradient id="vapeBg" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={xray ? '#061523' : '#1f1638'} />
            <stop offset="100%" stopColor={xray ? '#091f2e' : '#311b47'} />
          </linearGradient>
        </defs>
        <rect width="520" height="300" fill="url(#vapeBg)" />
        {!xray ? (
          <>
            {/* Sleek Mango Vape exterior */}
            <circle cx="340" cy="120" r="78" fill="#fb923c" opacity="0.22" />
            <circle cx="290" cy="95" r="52" fill="#facc15" opacity="0.18" />
            <rect x="195" y="105" width="48" height="145" rx="12" fill="#334155" stroke="#94a3b8" strokeWidth="2" />
            <rect x="205" y="75" width="28" height="34" rx="6" fill="#fb923c" />
            <circle cx="219" cy="185" r="5" fill="#22d3ee" />
            <path d="M235 80 C285 45, 340 65, 385 40 C425 20, 445 60, 415 95 C380 130, 315 110, 250 118 Z" fill="#fed7aa" opacity="0.45" />
            <text x="40" y="265" fill="#fde68a" fontSize="14" fontWeight="600">MANGO POD · SWEET CLOUD</text>
          </>
        ) : (
          <>
            {/* X-Ray Histology view: Bronchiole droplets + VTA brain reward */}
            <g stroke="#22d3ee" fill="none" strokeWidth="2">
              <path d="M90 150 C140 150, 170 110, 230 110 M170 140 C205 160, 225 190, 270 190" opacity="0.8" />
              <circle cx="250" cy="110" r="24" stroke="#f43f5e" strokeDasharray="4 3" />
              <circle cx="285" cy="190" r="28" stroke="#f43f5e" strokeDasharray="4 3" />
            </g>
            {[
              [240, 104], [256, 114], [248, 120], [278, 185], [294, 194], [282, 200],
            ].map(([cx, cy], idx) => (
              <circle key={idx} cx={cx} cy={cy} r="3.5" fill="#fb7185" />
            ))}
            {/* Brain nAChR schematic */}
            <ellipse cx="405" cy="115" rx="64" ry="48" fill="#0f2942" stroke="#38bdf8" strokeWidth="2" />
            <circle cx="395" cy="112" r="9" fill="#f43f5e" />
            <circle cx="422" cy="100" r="7" fill="#fbbf24" />
            <path d="M395 112 L422 100" stroke="#facc15" strokeWidth="2" strokeDasharray="3 2" />
            <text x="342" y="185" fill="#67e8f9" fontSize="12" fontFamily="monospace">α4β2 nAChR ↑ DOPAMINE</text>
            <text x="40" y="265" fill="#67e8f9" fontSize="13" fontFamily="monospace">SUBMICRON AEROSOL + ALDEHYDES</text>
          </>
        )}
      </svg>
    );
  }

  if (id === 'shisha') {
    return (
      <svg viewBox="0 0 520 300" className="h-full w-full">
        <rect width="520" height="300" fill={xray ? '#061523' : '#1e1b2e'} />
        {!xray ? (
          <>
            {/* Café Shisha */}
            <path d="M180 245 L245 245 L230 165 L195 165 Z" fill="#0284c7" opacity="0.55" stroke="#7dd3fc" strokeWidth="2" />
            <rect x="208" y="88" width="10" height="80" fill="#cbd5e1" />
            <polygon points="196,88 230,88 222,68 204,68" fill="#b45309" />
            <rect x="204" y="57" width="18" height="10" rx="2" fill="#ef4444" />
            <circle cx="205" cy="215" r="5" fill="#bae6fd" opacity="0.7" />
            <circle cx="220" cy="202" r="4" fill="#bae6fd" opacity="0.7" />
            <path d="M235 160 C290 170, 310 215, 365 205" fill="none" stroke="#94a3b8" strokeWidth="6" strokeLinecap="round" />
            <text x="40" y="268" fill="#fde68a" fontSize="14" fontWeight="600">CHARCOAL SHISHA · WATER BUBBLES</text>
          </>
        ) : (
          <>
            {/* X-Ray COHb Red Blood Cell saturation */}
            <rect x="45" y="60" width="220" height="150" rx="18" fill="#1e0b16" stroke="#f43f5e" strokeWidth="2" />
            {[
              [95, 110], [150, 145], [205, 105], [135, 180], [215, 172],
            ].map(([cx, cy], idx) => (
              <g key={idx}>
                <circle cx={cx} cy={cy} r="20" fill="#be123c" stroke="#fda4af" strokeWidth="2" />
                <text x={cx - 14} y={cy + 4} fill="#fef08a" fontSize="11" fontFamily="monospace" fontWeight="700">COHb</text>
              </g>
            ))}
            <text x="295" y="105" fill="#fbbf24" fontSize="16" fontFamily="monospace" fontWeight="700">CO AFFINITY:</text>
            <text x="295" y="132" fill="#f8fafc" fontSize="26" fontFamily="monospace" fontWeight="700">200–250× O₂</text>
            <text x="295" y="164" fill="#94a3b8" fontSize="12">Water cools smoke; CO passes straight</text>
            <text x="295" y="182" fill="#94a3b8" fontSize="12">into hemoglobin → tissue hypoxia.</text>
            <text x="40" y="268" fill="#67e8f9" fontSize="13" fontFamily="monospace">CHARCOAL CO + 45–60 MIN TIDAL LOAD</text>
          </>
        )}
      </svg>
    );
  }

  if (id === 'cigarette') {
    return (
      <svg viewBox="0 0 520 300" className="h-full w-full">
        <rect width="520" height="300" fill={xray ? '#061523' : '#18181b'} />
        {!xray ? (
          <>
            <rect x="110" y="150" width="70" height="26" rx="4" fill="#d97706" />
            <rect x="180" y="150" width="185" height="26" fill="#f8fafc" />
            <rect x="365" y="150" width="16" height="26" rx="2" fill="#ef4444" />
            <path d="M375 142 C382 105, 345 85, 372 48" fill="none" stroke="#9ca3af" strokeWidth="5" strokeLinecap="round" opacity="0.6" />
            <text x="40" y="265" fill="#e2e8f0" fontSize="14" fontWeight="600">COMBUSTIBLE CIGARETTE · ~800°C TIP</text>
          </>
        ) : (
          <>
            {/* Paralyzed cilia + goblet mucus layer */}
            <rect x="45" y="185" width="430" height="45" rx="6" fill="#3b0764" stroke="#e879f9" strokeWidth="1.5" />
            {Array.from({ length: 16 }).map((_, i) => (
              <line
                key={i}
                x1={60 + i * 26}
                y1={185}
                x2={74 + i * 26}
                y2={170}
                stroke="#f43f5e"
                strokeWidth="3"
                strokeLinecap="round"
              />
            ))}
            <path d="M50 155 Q150 135, 250 158 T470 150 L470 185 L50 185 Z" fill="#84cc16" opacity="0.45" />
            <text x="55" y="105" fill="#fda4af" fontSize="15" fontFamily="monospace" fontWeight="700">CILIARY PARALYSIS + GOBLET MUCUS PLUG</text>
            <text x="55" y="130" fill="#cbd5e1" fontSize="12">PAHs + Acrolein + Neutrophil Elastase ↑ / α1-AT ↓</text>
            <text x="40" y="265" fill="#67e8f9" fontSize="13" fontFamily="monospace">TAR CARCINOGENESIS ≠ NICOTINE ALONE</text>
          </>
        )}
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 520 300" className="h-full w-full">
      <rect width="520" height="300" fill={xray ? '#061523' : '#172554'} />
      {!xray ? (
        <>
          <rect x="65" y="55" width="115" height="145" rx="6" fill="#0f172a" stroke="#60a5fa" strokeWidth="2" />
          <path d="M122 55 V200 M65 128 H180" stroke="#60a5fa" strokeWidth="1.5" />
          <path d="M190 120 C245 100, 290 135, 355 110" fill="none" stroke="#cbd5e1" strokeWidth="8" opacity="0.45" strokeLinecap="round" />
          <circle cx="385" cy="145" r="34" fill="#f472b6" opacity="0.35" stroke="#f9a8d4" strokeWidth="2" />
          <circle cx="435" cy="185" r="20" fill="#38bdf8" opacity="0.35" stroke="#7dd3fc" strokeWidth="2" />
          <text x="40" y="265" fill="#bfdbfe" fontSize="14" fontWeight="600">HOME WINDOW · MOTHER & CHILD INDOORS</text>
        </>
      ) : (
        <>
          <circle cx="170" cy="145" r="65" fill="#4c0519" stroke="#fb7185" strokeWidth="2.5" />
          <circle cx="170" cy="145" r="28" fill="#881337" stroke="#fda4af" strokeWidth="2" />
          <path d="M105 145 C135 120, 145 135, 155 145" stroke="#fbbf24" strokeWidth="3" fill="none" />
          <text x="260" y="110" fill="#fda4af" fontSize="15" fontFamily="monospace" fontWeight="700">PLACENTAL VASOCONSTRICTION</text>
          <text x="260" y="136" fill="#fde68a" fontSize="13" fontFamily="monospace">+ FETAL HbF–CO HYPOXIA</text>
          <text x="260" y="166" fill="#cbd5e1" fontSize="12">Child narrow bronchioles: higher wheeze,</text>
          <text x="260" y="184" fill="#cbd5e1" fontSize="12">bronchiolitis & thirdhand residue load.</text>
          <text x="40" y="265" fill="#67e8f9" fontSize="13" fontFamily="monospace">ZERO SAFE SECONDHAND LEVEL</text>
        </>
      )}
    </svg>
  );
}

export function XRayLensSection({ lang, mode }: XRayLensSectionProps) {
  const [activeId, setActiveId] = useState<ExposureId>('vape');
  const [lensPos, setLensPos] = useState<{ x: number; y: number }>({ x: 50, y: 50 });
  const [fullXRay, setFullXRay] = useState(false);
  const [clinicalOpen, setClinicalOpen] = useState(mode === 'medical');
  const stageRef = useRef<HTMLDivElement | null>(null);

  const scene = XRAY_SCENES.find((s) => s.id === activeId) ?? XRAY_SCENES[0];

  const handlePointer = (clientX: number, clientY: number) => {
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((clientY - rect.top) / rect.height) * 100));
    setLensPos({ x, y });
  };

  return (
    <section id="xray" className="border-b border-slate-200/80 py-14 dark:border-slate-800/80 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 font-mono-data text-xs font-semibold uppercase tracking-wider text-cyan-600 dark:text-cyan-400">
              <ScanLine className="h-3.5 w-3.5" />
              {lang === 'en' ? 'Interactive X-Ray & Histology Lens' : 'عدسة الأشعة والفحص النسيجي'}
            </span>
            <h2 className="font-display mt-2 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
              {lang === 'en' ? 'Move the lens across the surface to inspect what enters the body' : 'حرّك العدسة على المشهد عشان تشوف اللي بيحصل جوّه الجسم'}
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setFullXRay((v) => !v)}
            className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-xs font-semibold transition ${
              fullXRay
                ? 'bg-cyan-500 text-slate-950'
                : 'border border-slate-300 bg-white text-slate-800 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
            }`}
          >
            <Eye className="h-4 w-4" />
            <span>
              {fullXRay
                ? lang === 'en'
                  ? 'Exit Full X-Ray'
                  : 'إغلاق الأشعة الكاملة'
                : lang === 'en'
                  ? 'Toggle Full X-Ray (Projector Mode)'
                  : 'تفعيل الأشعة الكاملة (للبروجكتور)'}
            </span>
          </button>
        </div>

        {/* Scene Switcher */}
        <div className="mt-6 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
          {XRAY_SCENES.map((item) => {
            const active = item.id === activeId;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveId(item.id)}
                className={`rounded-xl border px-3.5 py-2.5 text-start text-xs font-semibold transition sm:text-sm ${
                  active
                    ? 'border-cyan-500 bg-cyan-500/10 text-cyan-700 dark:border-cyan-400 dark:bg-cyan-500/15 dark:text-cyan-300'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-800 dark:bg-[#0E1624] dark:text-slate-300'
                }`}
              >
                {pickText(item.sceneTitle, lang, mode)}
              </button>
            );
          })}
        </div>

        {/* Interactive Stage + Side Breakdown */}
        <div className="mt-6 grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div
              ref={stageRef}
              onMouseMove={(e) => handlePointer(e.clientX, e.clientY)}
              onTouchMove={(e) => {
                if (e.touches[0]) handlePointer(e.touches[0].clientX, e.touches[0].clientY);
              }}
              onClick={(e) => handlePointer(e.clientX, e.clientY)}
              className="relative aspect-[520/300] w-full cursor-crosshair overflow-hidden rounded-2xl border border-slate-300 bg-slate-950 shadow-lg select-none dark:border-slate-700"
            >
              {/* Surface layer */}
              <div className="absolute inset-0">
                <SceneArtwork id={scene.id} xray={false} />
              </div>

              {/* Clipped X-Ray layer */}
              <div
                className="absolute inset-0 transition-[clip-path] duration-75"
                style={{
                  clipPath: fullXRay ? 'circle(150% at 50% 50%)' : `circle(96px at ${lensPos.x}% ${lensPos.y}%)`,
                }}
              >
                <SceneArtwork id={scene.id} xray={true} />
              </div>

              {/* Lens Ring */}
              {!fullXRay && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-cyan-400 shadow-[0_0_24px_rgba(34,211,238,0.55)]"
                  style={{
                    left: `${lensPos.x}%`,
                    top: `${lensPos.y}%`,
                    width: '192px',
                    height: '192px',
                  }}
                />
              )}

              <div className="pointer-events-none absolute bottom-3 start-3 rounded-lg bg-slate-950/80 px-2.5 py-1 text-[11px] font-medium text-cyan-300 backdrop-blur">
                {fullXRay
                  ? pickText(scene.xrayLabel, lang, mode)
                  : lang === 'en'
                    ? 'Move pointer / drag finger to scan'
                    : 'حرّك الماوس أو صباعك للمسح بالأشعة'}
              </div>
            </div>
          </div>

          <div className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-[#0E1624] lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {pickText(scene.surfaceCaption, lang, mode)}
              </p>
              <h3 className="font-display mt-2 text-lg font-bold text-rose-600 dark:text-rose-400">
                {pickText(scene.xrayLabel, lang, mode)}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {lang === 'en' ? scene.publicMythBuster.en : scene.publicMythBuster.ar}
              </p>
            </div>

            {/* Expandable Clinical Mechanism Card */}
            <div className="rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-900/80">
              <button
                type="button"
                onClick={() => setClinicalOpen((v) => !v)}
                className="flex w-full items-center justify-between px-4 py-3 text-start text-xs font-bold text-slate-800 dark:text-slate-100"
              >
                <span>
                  {lang === 'en' ? scene.clinicalCard.heading.en : scene.clinicalCard.heading.ar}
                </span>
                {clinicalOpen ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>

              {(clinicalOpen || mode === 'medical') && (
                <div className="border-t border-slate-200 px-4 py-3 dark:border-slate-800">
                  <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300">
                    {lang === 'en' ? scene.clinicalCard.detail.en : scene.clinicalCard.detail.ar}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {(lang === 'en' ? scene.clinicalCard.markers.en : scene.clinicalCard.markers.ar).map((m) => (
                      <span
                        key={m}
                        className="rounded-md bg-cyan-500/10 px-2 py-0.5 font-mono-data text-[11px] font-medium text-cyan-700 dark:text-cyan-300"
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
      </div>
    </section>
  );
}
