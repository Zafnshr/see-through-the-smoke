import { Globe, Stethoscope, Users } from 'lucide-react';
import type { AudienceMode, Lang } from '../data/types';

interface FloatingModePillProps {
  lang: Lang;
  mode: AudienceMode;
  onSetMode: (m: AudienceMode) => void;
  onToggleLang: () => void;
}

export function FloatingModePill({ lang, mode, onSetMode, onToggleLang }: FloatingModePillProps) {
  return (
    <div className="no-print fixed bottom-5 left-1/2 z-40 -translate-x-1/2">
      <div className="flex items-center gap-1.5 rounded-full border border-black/10 bg-white/95 p-1.5 shadow-[0_12px_36px_rgba(17,19,24,0.14)] backdrop-blur-md">
        <button
          type="button"
          onClick={() => onSetMode('public')}
          className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
            mode === 'public'
              ? 'bg-[#111318] text-white'
              : 'text-[#525866] hover:text-[#111318]'
          }`}
        >
          <Users className="h-3.5 w-3.5" />
          <span>{lang === 'en' ? 'Simple' : 'مبسط'}</span>
        </button>

        <button
          type="button"
          onClick={() => onSetMode('medical')}
          className={`flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
            mode === 'medical'
              ? 'bg-[#0B66FF] text-white'
              : 'text-[#525866] hover:text-[#111318]'
          }`}
        >
          <Stethoscope className="h-3.5 w-3.5" />
          <span>{lang === 'en' ? 'Clinical' : 'طبي (RS)'}</span>
        </button>

        <span className="mx-0.5 h-4 w-px bg-black/10" />

        <button
          type="button"
          onClick={onToggleLang}
          className="flex items-center gap-1 rounded-full px-3 py-1.5 text-xs font-semibold text-[#111318] transition hover:bg-black/5"
        >
          <Globe className="h-3.5 w-3.5 text-[#0B66FF]" />
          <span>{lang === 'en' ? 'عربي' : 'EN'}</span>
        </button>
      </div>
    </div>
  );
}
