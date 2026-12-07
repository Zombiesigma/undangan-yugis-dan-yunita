import React from 'react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import {
  DistantMountains,
  SkyBackdrop,
} from '../../assets/watercolor/background/SkyAndMountains';
import {
  BotanicalMonogramCrest,
  FloralCornerOrnament,
} from '../../assets/watercolor/ornaments/SundaneseOrnaments';

interface CoverGateProps {
  guestName: string | null;
  onOpen: () => void;
}

export function CoverGate({ guestName, onOpen }: CoverGateProps) {
  return (
    <section
      aria-label="Sampul Undangan Pernikahan Yugis dan Yunita"
      className="relative min-h-[100svh] w-full flex items-center justify-center px-5 py-12 overflow-hidden bg-[#F7F3EA]"
    >
      {/* Subtle watercolor horizon wash behind cover */}
      <div className="pointer-events-none select-none absolute inset-0">
        <SkyBackdrop className="w-full h-full opacity-90" />
        <DistantMountains className="absolute bottom-0 left-0 w-full h-[46%] opacity-55" />
      </div>

      {/* High-contrast warm ivory editorial cover plaque */}
      <div className="relative z-10 w-full max-w-lg bg-[#F7F3EA]/96 border border-[#A48342]/35 px-7 py-10 sm:px-12 sm:py-14 text-center shadow-sm">
        <FloralCornerOrnament className="absolute top-3 left-3 w-10 h-10 sm:w-12 sm:h-12" />
        <FloralCornerOrnament className="absolute top-3 right-3 w-10 h-10 sm:w-12 sm:h-12" flipX />
        <FloralCornerOrnament className="absolute bottom-3 left-3 w-10 h-10 sm:w-12 sm:h-12" flipY />
        <FloralCornerOrnament
          className="absolute bottom-3 right-3 w-10 h-10 sm:w-12 sm:h-12"
          flipX
          flipY
        />

        <div className="space-y-5">
          <BotanicalMonogramCrest initials="Y & Y" />

          <div className="space-y-2">
            <p className="text-[11px] tracking-[0.26em] uppercase text-[#5E7351]">
              Undangan Pernikahan
            </p>
            <h1 className="font-display text-4xl sm:text-5xl font-medium tracking-wide text-[#2B4031] text-balance">
              {WEDDING_CONFIG.couple.displayPair}
            </h1>
            <p className="text-sm font-medium text-[#5C4736]">{WEDDING_CONFIG.date.displayDate}</p>
          </div>

          {/* Personalized Guest Name from URL ?to= */}
          <div className="border-y border-[#2B4031]/15 py-3.5 px-3 bg-[#FBF9F4]/80 space-y-1">
            <p className="text-[11px] tracking-[0.16em] uppercase text-[#6D7366]">
              Kepada Yth. Bapak/Ibu/Saudara/i
            </p>
            <p
              data-testid="cover-guest-name"
              className="font-display text-xl sm:text-2xl font-medium text-[#2B4031] break-words text-balance"
            >
              {guestName ?? 'Tamu Undangan Terhormat'}
            </p>
          </div>

          <div className="pt-1 space-y-2.5">
            <button
              type="button"
              onClick={onOpen}
              className="w-full sm:w-auto whitespace-nowrap shrink-0 px-9 py-3.5 bg-[#2B4031] text-[#F7F3EA] text-sm font-medium tracking-wide hover:bg-[#38523F] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2B4031] cursor-pointer"
            >
              Buka Undangan
            </button>
            <p className="text-xs text-[#6D7366]">
              Ketuk tombol untuk melihat jadwal, peta lokasi, dan konfirmasi kehadiran
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
