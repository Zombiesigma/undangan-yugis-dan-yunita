import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { CalendarPlus, ChevronDown } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import {
  buildGoogleCalendarUrl,
  formatCoordinatesLabel,
  type InvitationSettingsData,
} from '../../utils/weddingLogic';
import { CountdownBand } from '../CountdownBand';
import {
  AtmosphericMist,
  DistantMountains,
  MiddleMountains,
  SkyBackdrop,
} from '../../assets/watercolor/background/SkyAndMountains';
import {
  DistantHills,
  RiceFieldsBack,
  RiceFieldsFront,
  RiceFieldsMiddle,
} from '../../assets/watercolor/landscape/RiceFieldsAndHills';
import { TraditionalSundaneseHouse } from '../../assets/watercolor/architecture/TraditionalHouse';
import {
  ForegroundFlowers,
  TreeLeft,
  TreeRight,
} from '../../assets/watercolor/vegetation/VegetationLayers';
import { BirdsLayer, CloudsLayer } from '../../assets/watercolor/atmosphere/AtmosphereLayers';

interface HeroCountdownProps {
  settings: InvitationSettingsData | null;
}

export function HeroCountdown({ settings }: HeroCountdownProps) {
  const rootRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!rootRef.current) return;
    const mm = gsap.matchMedia();
    const ctx = gsap.context(() => {
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.hero-stagger', {
          opacity: 0,
          y: 16,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power2.out',
        });
      });
    }, rootRef);

    return () => {
      ctx.revert();
      mm.revert();
    };
  }, []);

  const venueName = settings?.venueName?.trim() || WEDDING_CONFIG.location.venueName;
  const venueAddress = settings?.venueAddress?.trim() || WEDDING_CONFIG.location.address;
  const calendarLocation =
    venueName.startsWith('[') && venueAddress.startsWith('[')
      ? formatCoordinatesLabel(WEDDING_CONFIG.location.lat, WEDDING_CONFIG.location.lng)
      : `${venueName}, ${venueAddress}`;

  const calendarUrl = buildGoogleCalendarUrl({
    title: `Pernikahan ${WEDDING_CONFIG.couple.displayPair}`,
    startLocal: WEDDING_CONFIG.date.calendarStartLocal,
    endLocal: WEDDING_CONFIG.date.calendarEndLocal,
    timezone: WEDDING_CONFIG.date.timezone,
    details: `Akad Nikah & Resepsi Pernikahan ${WEDDING_CONFIG.couple.displayPair}. Koordinat: ${formatCoordinatesLabel(WEDDING_CONFIG.location.lat, WEDDING_CONFIG.location.lng)}`,
    location: calendarLocation,
  });

  return (
    <section
      id={WEDDING_CONFIG.sections.hero.id}
      ref={rootRef}
      aria-label="Informasi Utama & Hitung Mundur Pernikahan"
      className="relative w-full min-h-[92svh] overflow-hidden bg-[#F7F3EA]"
    >
      {/* Layered Sundanese Watercolor Landscape */}
      <div className="absolute inset-0 w-full h-full pointer-events-none select-none">
        <div className="absolute inset-0 w-full h-full">
          <SkyBackdrop className="w-full h-full" />
        </div>
        <div className="absolute top-0 left-0 w-full h-[36%] opacity-75">
          <CloudsLayer className="w-full h-full" />
        </div>
        <div className="absolute bottom-[12%] left-0 w-full h-[56%]">
          <DistantMountains className="w-full h-full" />
        </div>
        <div className="absolute bottom-[22%] -left-[6%] w-[112%] h-[24%] opacity-85">
          <AtmosphericMist className="w-full h-full" />
        </div>
        <div className="absolute bottom-[8%] left-0 w-full h-[44%]">
          <MiddleMountains className="w-full h-full" />
        </div>
        <div className="absolute bottom-[4%] left-0 w-full h-[36%]">
          <DistantHills className="w-full h-full" />
        </div>
        <div className="absolute top-[42%] sm:top-[22%] right-[6%] sm:right-[9%] w-32 sm:w-48">
          <BirdsLayer className="w-full h-auto" />
        </div>
        <div className="absolute bottom-[11%] left-0 w-full h-[30%]">
          <RiceFieldsBack className="w-full h-full" />
        </div>
        <div className="absolute bottom-[4%] left-0 w-full h-[26%]">
          <RiceFieldsMiddle className="w-full h-full" />
        </div>
        <div className="absolute bottom-[12%] sm:bottom-[14%] right-[6%] sm:right-[14%] w-[180px] sm:w-[270px]">
          <TraditionalSundaneseHouse className="w-full h-auto" />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[20%]">
          <RiceFieldsFront className="w-full h-full" />
        </div>
        <div className="absolute bottom-0 -left-10 sm:-left-6 w-[150px] sm:w-[240px]">
          <TreeLeft className="w-full h-auto" />
        </div>
        <div className="absolute bottom-0 -right-10 sm:-right-6 w-[145px] sm:w-[230px]">
          <TreeRight className="w-full h-auto" />
        </div>
        <div className="absolute bottom-0 left-0 w-full h-[17%]">
          <ForegroundFlowers className="w-full h-full" />
        </div>
      </div>

      {/* High-contrast upper readability wash so text stays sharp on every screen */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[72%] bg-gradient-to-b from-[#F7F3EA]/94 via-[#F7F3EA]/84 to-transparent"
      />

      <div className="relative z-10 max-w-3xl mx-auto pt-14 sm:pt-20 pb-36 px-5 text-center space-y-6">
        <div className="hero-stagger space-y-2">
          <p className="text-[11px] sm:text-xs tracking-[0.26em] uppercase text-[#5E7351]">
            {WEDDING_CONFIG.heroKicker}
          </p>
          <h1 className="font-display text-5xl sm:text-7xl font-medium tracking-wide text-[#2B4031] text-balance">
            {WEDDING_CONFIG.couple.displayPair}
          </h1>
          <p className="font-display italic text-xl sm:text-2xl text-[#5C4736]">
            {WEDDING_CONFIG.date.displayDate} · {WEDDING_CONFIG.date.cityLabel}
          </p>
        </div>

        <div className="hero-stagger">
          <CountdownBand />
        </div>

        <div className="hero-stagger flex flex-wrap items-center justify-center gap-3 pt-2">
          <a
            href={calendarUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 whitespace-nowrap shrink-0 px-5 py-2.5 bg-[#2B4031] text-[#F7F3EA] text-xs font-medium hover:bg-[#38523F] transition-colors"
          >
            <CalendarPlus className="w-3.5 h-3.5" />
            <span>Simpan ke Kalender</span>
          </a>
          <a
            href={`#${WEDDING_CONFIG.sections.schedule.id}`}
            className="inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 px-5 py-2.5 border border-[#2B4031]/35 bg-[#F7F3EA]/95 text-xs font-medium text-[#2B4031] hover:bg-[#2B4031] hover:text-[#F7F3EA] transition-colors"
          >
            <span>Lihat Jadwal &amp; Peta</span>
            <ChevronDown className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
}
