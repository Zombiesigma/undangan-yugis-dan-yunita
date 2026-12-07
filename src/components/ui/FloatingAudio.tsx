import React from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface FloatingAudioProps {
  active: boolean;
  onToggle: () => void;
}

export function FloatingAudio({ active, onToggle }: FloatingAudioProps) {
  return (
    <div className="fixed top-[62px] sm:top-[68px] right-4 z-40">
      <button
        type="button"
        onClick={onToggle}
        aria-label={active ? 'Bisukan musik latar' : 'Putar musik latar'}
        className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-3 py-1.5 border border-[#2B4031]/25 bg-[#F7F3EA]/95 text-xs font-medium text-[#2B4031] shadow-sm hover:border-[#2B4031] transition-colors cursor-pointer"
      >
        {active ? (
          <>
            <Volume2 className="w-3.5 h-3.5 text-[#5E7351]" />
            <span>Musik: Nyala</span>
          </>
        ) : (
          <>
            <VolumeX className="w-3.5 h-3.5 text-[#747A58]" />
            <span>Musik: Jeda</span>
          </>
        )}
      </button>
    </div>
  );
}
