import React from 'react';
import { Calendar, Clock, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import type { InvitationSettingsData } from '../../utils/weddingLogic';
import { BatikMegaMendungDivider } from '../../assets/watercolor/ornaments/SundaneseOrnaments';

interface EventScheduleProps {
  settings: InvitationSettingsData | null;
}

export function EventSchedule({ settings }: EventScheduleProps) {
  const liveVenueName = settings?.venueName?.trim() || WEDDING_CONFIG.location.venueName;
  const liveVenueAddress = settings?.venueAddress?.trim() || WEDDING_CONFIG.location.address;

  const ceremonies = WEDDING_CONFIG.ceremonies.map((c) => ({
    ...c,
    venueName: liveVenueName,
    address: liveVenueAddress,
    timeLabel:
      c.id === 'akad'
        ? settings?.akadTime?.trim() || c.timeLabel
        : settings?.resepsiTime?.trim() || c.timeLabel,
  }));

  const dressCodeText =
    settings?.dressCode?.trim() || WEDDING_CONFIG.etiquetteDefaults.dressCode;
  const etiquetteText =
    settings?.guestEtiquette?.trim() || WEDDING_CONFIG.etiquetteDefaults.guestEtiquette;

  return (
    <section
      id={WEDDING_CONFIG.sections.schedule.id}
      aria-label="Jadwal Akad Nikah dan Resepsi"
      className="py-20 sm:py-28 px-6 paper-wash-sage border-t border-[#2B4031]/12"
    >
      <div className="max-w-5xl mx-auto space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs tracking-[0.22em] uppercase text-[#5E7351]">
            Rangkaian Acara
          </p>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#2B4031] text-balance">
            Waktu &amp; Tempat Pelaksanaan
          </h2>
          <p className="text-sm sm:text-base text-[#4D574C] leading-relaxed">
            Kehadiran dan doa restu Bapak/Ibu/Saudara/i merupakan kebahagiaan bagi kami sekeluarga.
          </p>
        </div>

        {/* Two Crisp High-Contrast Ceremony Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
          {ceremonies.map((item) => (
            <article
              key={item.id}
              className="border border-[#2B4031]/18 bg-[#FBF9F4] p-7 sm:p-8 space-y-5"
            >
              <div className="border-b border-[#2B4031]/12 pb-4 space-y-1">
                <p className="text-xs tracking-[0.18em] uppercase text-[#747A58]">{item.subtitle}</p>
                <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#2B4031]">
                  {item.title}
                </h3>
              </div>

              <div className="space-y-3 text-sm text-[#232B24]">
                <div className="flex items-center gap-3">
                  <Calendar className="w-4 h-4 text-[#5E7351] shrink-0" />
                  <span className="font-medium">{item.dateLabel}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="w-4 h-4 text-[#5E7351] shrink-0" />
                  <span className="tabular-nums font-medium">{item.timeLabel}</span>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-[#5E7351] shrink-0 mt-0.5" />
                  <div>
                    <p className="font-medium text-[#2B4031]">{item.venueName}</p>
                    <p className="text-xs text-[#5C4736] mt-0.5 leading-relaxed">{item.address}</p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        <BatikMegaMendungDivider />

        {/* Dress Code & Guest Guidance */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 border border-[#2B4031]/15 bg-[#F7F3EA]/90 p-6 sm:p-7">
          <div className="space-y-1.5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#747A58]">Nuansa Busana</p>
            <p className="text-sm text-[#232B24] leading-relaxed">{dressCodeText}</p>
          </div>
          <div className="space-y-1.5">
            <p className="text-xs tracking-[0.16em] uppercase text-[#747A58]">Panduan Tamu</p>
            <p className="text-sm text-[#232B24] leading-relaxed">{etiquetteText}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
