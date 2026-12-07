import React from 'react';
import { WEDDING_CONFIG } from '../../config/weddingConfig';
import { BatikMegaMendungDivider } from '../../assets/watercolor/ornaments/SundaneseOrnaments';

export function LoveStory() {
  return (
    <section
      id={WEDDING_CONFIG.sections.story.id}
      aria-label="Makna Prosesi Adat Sunda"
      className="py-20 sm:py-24 px-6 bg-[#F7F3EA] border-t border-[#2B4031]/12"
    >
      <div className="max-w-5xl mx-auto space-y-10">
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <p className="text-xs tracking-[0.22em] uppercase text-[#5E7351]">Budaya Pasundan</p>
          <h2 className="font-display text-3xl sm:text-4xl font-medium text-[#2B4031]">
            Rangkaian Makna Prosesi Adat
          </h2>
          <p className="text-sm text-[#4D574C] leading-relaxed">
            Setiap langkah tradisi Sunda menjadi pengingat rasa hormat kepada orang tua dan doa
            ketenteraman rumah tangga.
          </p>
        </div>

        <BatikMegaMendungDivider />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {WEDDING_CONFIG.traditions.map((item) => (
            <article
              key={item.index}
              className="border border-[#2B4031]/15 bg-[#FBF9F4] p-6 space-y-2.5"
            >
              <p className="font-mono text-xs text-[#A48342]">{item.index}</p>
              <h3 className="font-display text-2xl font-medium text-[#2B4031]">{item.title}</h3>
              <p className="text-sm text-[#4D574C] leading-relaxed">{item.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
