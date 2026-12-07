import React from 'react';
import { RotateCcw } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import {
  AtmosphericMist,
  DistantMountains,
} from '../../assets/watercolor/background/SkyAndMountains';
import { ForegroundFlowers } from '../../assets/watercolor/vegetation/VegetationLayers';
import {
  BatikMegaMendungDivider,
  BotanicalMonogramCrest,
} from '../../assets/watercolor/ornaments/SundaneseOrnaments';

interface FooterClosingProps {
  onReplayCover: () => void;
}

export function FooterClosing({ onReplayCover }: FooterClosingProps) {
  return (
    <footer
      id={WEDDING_CONFIG.sections.closing.id}
      aria-label="Penutup Undangan"
      className="relative pt-20 pb-28 md:pb-24 px-6 paper-wash-dusk border-t border-[#2B4031]/15 overflow-hidden text-center"
    >
      <div className="pointer-events-none select-none">
        <DistantMountains className="absolute bottom-[10%] left-0 w-full h-[42%] opacity-45" />
        <AtmosphericMist className="absolute bottom-[22%] left-0 w-full h-[20%] opacity-55" />
        <ForegroundFlowers className="absolute bottom-0 left-0 w-full h-[18%] opacity-80" />
      </div>

      <div className="relative z-10 max-w-2xl mx-auto space-y-7">
        <BotanicalMonogramCrest initials="Y & Y" />

        <div className="space-y-3">
          <p className="text-xs tracking-[0.22em] uppercase text-[#5C4736]">Hatur Nuhun</p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#2B4031] text-balance">
            Terima Kasih atas Doa &amp; Kehadiran Anda
          </h2>
          <p className="text-sm sm:text-base text-[#394239] leading-relaxed max-w-lg mx-auto">
            Merupakan suatu kehormatan dan kebahagiaan bagi kami beserta kedua keluarga besar apabila
            Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.
          </p>
        </div>

        <BatikMegaMendungDivider />

        <div className="space-y-1">
          <p className="font-display italic text-2xl sm:text-3xl text-[#2B4031]">
            {WEDDING_CONFIG.couple.displayPair}
          </p>
          <p className="text-xs tracking-[0.16em] uppercase text-[#5C4736]">
            {WEDDING_CONFIG.date.displayDate}
          </p>
        </div>

        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <button
            type="button"
            onClick={onReplayCover}
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-5 py-2.5 border border-[#2B4031]/30 bg-[#F7F3EA]/90 text-xs font-medium text-[#2B4031] hover:bg-[#2B4031] hover:text-[#F7F3EA] transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Kembali ke Sampul</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
