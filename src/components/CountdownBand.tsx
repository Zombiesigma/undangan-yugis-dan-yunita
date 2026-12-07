import React, { useEffect, useState } from 'react';
import { calculateCountdown } from '../utils/weddingLogic';
import { WEDDING_CONFIG } from '../config/weddingConfig';

export function CountdownBand() {
  const [parts, setParts] = useState(() => calculateCountdown(WEDDING_CONFIG.date.isoTarget));

  useEffect(() => {
    const id = window.setInterval(() => {
      setParts(calculateCountdown(WEDDING_CONFIG.date.isoTarget));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  if (parts.isPast) {
    return (
      <p className="font-display italic text-lg text-[#5E7351]">
        Hari bahagia telah tiba dengan penuh syukur
      </p>
    );
  }

  const cells = [
    { label: 'Hari', value: parts.days },
    { label: 'Jam', value: parts.hours },
    { label: 'Menit', value: parts.minutes },
    { label: 'Detik', value: parts.seconds },
  ];

  return (
    <div
      aria-label="Hitung mundur menuju hari pernikahan"
      className="grid grid-cols-4 gap-4 sm:gap-8 max-w-md mx-auto pt-4 border-t border-b border-[#2B4031]/15 py-4"
    >
      {cells.map((cell) => (
        <div key={cell.label} className="text-center">
          <div className="font-mono tabular-nums text-2xl sm:text-3xl font-normal text-[#2B4031]">
            {String(cell.value).padStart(2, '0')}
          </div>
          <div className="mt-1 text-[11px] tracking-[0.18em] uppercase text-[#6D7366]">
            {cell.label}
          </div>
        </div>
      ))}
    </div>
  );
}
