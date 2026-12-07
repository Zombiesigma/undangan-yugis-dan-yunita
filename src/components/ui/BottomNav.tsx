import React from 'react';
import { Calendar, Heart, MapPin, MessageSquareHeart } from 'lucide-react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';

export function BottomNav() {
  const items = [
    { href: `#${WEDDING_CONFIG.sections.couple.id}`, label: 'Mempelai', Icon: Heart },
    { href: `#${WEDDING_CONFIG.sections.schedule.id}`, label: 'Acara', Icon: Calendar },
    { href: `#${WEDDING_CONFIG.sections.location.id}`, label: 'Lokasi', Icon: MapPin },
    { href: `#${WEDDING_CONFIG.sections.rsvp.id}`, label: 'RSVP', Icon: MessageSquareHeart },
  ];

  return (
    <nav
      aria-label="Navigasi cepat seluler"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 border-t border-[#2B4031]/15 bg-[#F7F3EA]/98 px-2 py-1.5"
    >
      <div className="grid grid-cols-4 gap-1 max-w-md mx-auto">
        {items.map(({ href, label, Icon }) => (
          <a
            key={href}
            href={href}
            className="flex flex-col items-center justify-center gap-0.5 py-1.5 text-[11px] font-medium text-[#2B4031] hover:text-[#5E7351] transition-colors"
          >
            <Icon className="w-4 h-4 text-[#5E7351]" />
            <span>{label}</span>
          </a>
        ))}
      </div>
    </nav>
  );
}
