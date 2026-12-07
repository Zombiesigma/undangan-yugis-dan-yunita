import React from 'react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import type { InvitationSettingsData } from '../../utils/weddingLogic';
import { BotanicalSprig } from '../../assets/watercolor/vegetation/VegetationLayers';
import {
  BatikMegaMendungDivider,
  BotanicalMonogramCrest,
} from '../../assets/watercolor/ornaments/SundaneseOrnaments';

interface CoupleProfileProps {
  settings: InvitationSettingsData | null;
}

export function CoupleProfile({ settings }: CoupleProfileProps) {
  const groomParents = settings?.groomParents?.trim() || WEDDING_CONFIG.couple.groomParents;
  const groomOrigin = settings?.groomOrigin?.trim() || WEDDING_CONFIG.couple.groomOrigin;
  const brideParents = settings?.brideParents?.trim() || WEDDING_CONFIG.couple.brideParents;
  const brideOrigin = settings?.brideOrigin?.trim() || WEDDING_CONFIG.couple.brideOrigin;

  return (
    <section
      id={WEDDING_CONFIG.sections.couple.id}
      aria-label="Profil Mempelai dan Doa"
      className="relative py-20 sm:py-28 px-6 paper-wash-ivory border-t border-[#2B4031]/12 overflow-hidden"
    >
      {/* Botanical accents tucked cleanly in margins away from text */}
      <div className="pointer-events-none hidden sm:block absolute top-8 left-4 w-44 opacity-45">
        <BotanicalSprig className="w-full h-auto" />
      </div>
      <div className="pointer-events-none hidden sm:block absolute bottom-8 right-4 w-44 opacity-45 scale-x-[-1]">
        <BotanicalSprig className="w-full h-auto" />
      </div>

      <div className="relative z-10 max-w-3xl mx-auto text-center space-y-12">
        <div className="space-y-4">
          <p className="text-xs tracking-[0.22em] uppercase text-[#5E7351]">
            Bismillahirrahmanirrahim
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#2B4031] text-balance">
            Wilujeng Sumping di Hari Bahagia Kami
          </h2>
          <blockquote className="text-sm sm:text-base text-[#394239] leading-relaxed max-w-xl mx-auto bg-[#FBF9F4] border border-[#2B4031]/12 px-6 py-5">
            &ldquo;Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan
            hidup dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, serta
            Dijadikan-Nya di antaramu rasa kasih dan sayang.&rdquo;
            <footer className="mt-2 text-xs text-[#5E7351] font-medium">
              QS. Ar-Rum: 21
            </footer>
          </blockquote>
        </div>

        <BatikMegaMendungDivider />

        {/* Vertical stack on mobile for crisp reading, clean 2-column split on desktop */}
        <div className="grid grid-cols-1 md:grid-cols-11 gap-8 md:gap-4 items-center">
          <div className="md:col-span-5 space-y-2.5 bg-[#FBF9F4] border border-[#2B4031]/12 p-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#747A58]">Mempelai Pria</p>
            <h3 className="font-display text-4xl sm:text-5xl font-medium text-[#2B4031]">
              {WEDDING_CONFIG.couple.groomFull}
            </h3>
            <p className="text-sm text-[#4D574C] leading-relaxed">{groomParents}</p>
            <p className="text-xs text-[#6D7366]">{groomOrigin}</p>
          </div>

          <div className="md:col-span-1 flex justify-center">
            <span className="font-display italic text-3xl text-[#A48342]">&amp;</span>
          </div>

          <div className="md:col-span-5 space-y-2.5 bg-[#FBF9F4] border border-[#2B4031]/12 p-6">
            <p className="text-xs tracking-[0.18em] uppercase text-[#747A58]">Mempelai Wanita</p>
            <h3 className="font-display text-4xl sm:text-5xl font-medium text-[#2B4031]">
              {WEDDING_CONFIG.couple.brideFull}
            </h3>
            <p className="text-sm text-[#4D574C] leading-relaxed">{brideParents}</p>
            <p className="text-xs text-[#6D7366]">{brideOrigin}</p>
          </div>
        </div>

        <BotanicalMonogramCrest initials="Y & Y" />
      </div>
    </section>
  );
}
