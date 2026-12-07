import React from 'react';

interface LayerProps {
  className?: string;
}

/**
 * tree-left.svg — Tropical Ki Hujan & bamboo grove framing the left composition
 */
export function TreeLeft({ className = '' }: LayerProps) {
  return (
    <svg viewBox="0 0 380 560" fill="none" aria-hidden="true" className={className}>
      {/* Earth-brown organic trunk and limbs */}
      <path
        d="M32,560 Q48,420 62,310 Q74,215 112,145 Q138,98 175,78"
        stroke="#5C4736"
        strokeWidth="20"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M66,300 Q125,245 198,218"
        stroke="#5C4736"
        strokeWidth="11"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M54,230 Q92,165 88,108"
        stroke="#4F3D2E"
        strokeWidth="8"
        strokeLinecap="round"
        fill="none"
      />
      {/* Layered watercolor canopy washes */}
      <g>
        <ellipse cx="110" cy="148" rx="125" ry="74" fill="#2B4031" opacity="0.92" />
        <ellipse cx="205" cy="198" rx="110" ry="62" fill="#3D553D" opacity="0.88" />
        <ellipse cx="75" cy="220" rx="95" ry="58" fill="#5E7351" opacity="0.82" />
        <ellipse cx="165" cy="118" rx="92" ry="52" fill="#748A63" opacity="0.7" />
        <ellipse cx="242" cy="166" rx="68" ry="40" fill="#8FA382" opacity="0.58" />
      </g>
    </svg>
  );
}

/**
 * tree-right.svg — Sundanese bamboo & frangipani canopy framing the right edge
 */
export function TreeRight({ className = '' }: LayerProps) {
  return (
    <svg viewBox="0 0 380 560" fill="none" aria-hidden="true" className={className}>
      {/* Graceful arching bamboo culms */}
      <path
        d="M342,560 Q312,410 296,265 Q282,155 245,65"
        stroke="#62734E"
        strokeWidth="9"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M364,560 Q346,430 336,300 Q328,195 298,110"
        stroke="#4F613F"
        strokeWidth="7"
        strokeLinecap="round"
        fill="none"
      />
      <path
        d="M322,560 Q288,450 264,340 Q242,245 202,165"
        stroke="#747A58"
        strokeWidth="6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Watercolor leaf clusters */}
      <g>
        <ellipse cx="268" cy="138" rx="108" ry="62" fill="#2B4031" opacity="0.9" />
        <ellipse cx="195" cy="186" rx="88" ry="52" fill="#5E7351" opacity="0.84" />
        <ellipse cx="308" cy="220" rx="96" ry="58" fill="#41583E" opacity="0.86" />
        <ellipse cx="228" cy="108" rx="76" ry="42" fill="#8FA382" opacity="0.65" />
      </g>
    </svg>
  );
}

/**
 * botanical-leaves.svg — Delicate hand-painted Melati & olive leaf sprig for Scene 02–05
 */
export function BotanicalSprig({ className = '' }: LayerProps) {
  return (
    <svg viewBox="0 0 220 120" fill="none" aria-hidden="true" className={className}>
      {/* Organic arching stem */}
      <path
        d="M16,96 Q84,78 148,46 Q182,30 206,24"
        stroke="#5E7351"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      {/* Sage & moss watercolor leaves */}
      <g>
        <path d="M52,85 Q46,56 76,52 Q72,78 52,85 Z" fill="#8FA382" opacity="0.88" />
        <path d="M84,75 Q98,96 122,84 Q108,65 84,75 Z" fill="#5E7351" opacity="0.85" />
        <path d="M104,66 Q100,36 132,34 Q124,60 104,66 Z" fill="#747A58" opacity="0.85" />
        <path d="M138,50 Q156,72 182,58 Q166,38 138,50 Z" fill="#8FA382" opacity="0.82" />
        <path d="M158,41 Q160,16 188,18 Q178,38 158,41 Z" fill="#5E7351" opacity="0.9" />
      </g>
      {/* Delicate Sundanese Melati blossom */}
      <g transform="translate(184, 30)">
        <circle cx="0" cy="-7" r="5" fill="#FBF9F4" stroke="#DDD4C1" strokeWidth="0.6" />
        <circle cx="7" cy="-2" r="5" fill="#FBF9F4" stroke="#DDD4C1" strokeWidth="0.6" />
        <circle cx="4" cy="6" r="5" fill="#FBF9F4" stroke="#DDD4C1" strokeWidth="0.6" />
        <circle cx="-5" cy="6" r="5" fill="#FBF9F4" stroke="#DDD4C1" strokeWidth="0.6" />
        <circle cx="-7" cy="-2" r="5" fill="#FBF9F4" stroke="#DDD4C1" strokeWidth="0.6" />
        <circle cx="0" cy="0" r="2.6" fill="#A48342" />
      </g>
    </svg>
  );
}

/**
 * foreground-flowers.svg — Gentle foreground meadow reeds and white jasmine buds
 */
export function ForegroundFlowers({ className = '' }: LayerProps) {
  return (
    <svg viewBox="0 0 1440 160" preserveAspectRatio="xMidYMax slice" aria-hidden="true" className={className}>
      {/* Left foreground grass & melati cluster */}
      <g stroke="#2B4031" strokeWidth="2.4" strokeLinecap="round" fill="none">
        <path d="M48,160 Q58,92 84,48" />
        <path d="M72,160 Q88,104 126,64" />
        <path d="M106,160 Q114,112 138,82" />
        <path d="M1330,160 Q1312,96 1278,52" />
        <path d="M1364,160 Q1344,106 1318,74" />
        <path d="M1392,160 Q1380,118 1364,90" />
      </g>
      {/* Melati blossoms */}
      {[
        { x: 84, y: 48 },
        { x: 126, y: 64 },
        { x: 1278, y: 52 },
        { x: 1318, y: 74 },
      ].map((f, idx) => (
        <g key={idx} transform={`translate(${f.x}, ${f.y})`}>
          <circle cx="0" cy="-6" r="4.8" fill="#FBF9F4" opacity="0.95" />
          <circle cx="6" cy="-1" r="4.8" fill="#FBF9F4" opacity="0.95" />
          <circle cx="3" cy="6" r="4.8" fill="#FBF9F4" opacity="0.95" />
          <circle cx="-4" cy="6" r="4.8" fill="#FBF9F4" opacity="0.95" />
          <circle cx="-6" cy="-1" r="4.8" fill="#FBF9F4" opacity="0.95" />
          <circle cx="0" cy="0" r="2.4" fill="#A48342" />
        </g>
      ))}
    </svg>
  );
}
