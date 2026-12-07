import React from 'react';

interface LayerProps {
  className?: string;
}

/**
 * sky.svg — Warm ivory to muted sage-beige watercolor wash extending smoothly to horizon
 */
export function SkyBackdrop({ className = '' }: LayerProps) {
  return (
    <svg
      viewBox="0 0 1440 900"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="skyWashGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#F8F4EC" />
          <stop offset="46%" stopColor="#F2E9D7" />
          <stop offset="72%" stopColor="#E5DEC9" />
          <stop offset="88%" stopColor="#CFD6C2" />
          <stop offset="100%" stopColor="#BAC5AC" />
        </linearGradient>
        <radialGradient id="sunHaloGrad" cx="32%" cy="30%" r="44%">
          <stop offset="0%" stopColor="#FFFDF7" stopOpacity="0.95" />
          <stop offset="42%" stopColor="#F6E8CC" stopOpacity="0.52" />
          <stop offset="100%" stopColor="#EDE2CC" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width="1440" height="900" fill="url(#skyWashGrad)" />
      <circle cx="460" cy="270" r="380" fill="url(#sunHaloGrad)" />
      <ellipse cx="980" cy="180" rx="420" ry="130" fill="#E9DFC9" opacity="0.32" />
      <ellipse cx="280" cy="130" rx="340" ry="110" fill="#FAF6EE" opacity="0.45" />
    </svg>
  );
}

/**
 * distant-mountains.svg — Soft layered Priangan mountain ridges with multi-layer pigment washes
 */
export function DistantMountains({ className = '' }: LayerProps) {
  return (
    <svg
      viewBox="0 0 1440 460"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="distMtnGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#B3BFA9" stopOpacity="0.65" />
          <stop offset="60%" stopColor="#C1CBB7" stopOpacity="0.5" />
          <stop offset="100%" stopColor="#D6DEC8" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="distMtnGrad2" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#97A78E" stopOpacity="0.72" />
          <stop offset="72%" stopColor="#B1BDA7" stopOpacity="0.46" />
          <stop offset="100%" stopColor="#CED6C0" stopOpacity="0" />
        </linearGradient>
      </defs>
      <path
        d="M-40,340 Q140,210 290,195 Q420,180 540,235 Q690,145 830,118 Q950,96 1065,175 Q1210,120 1350,165 L1480,210 L1480,460 L-40,460 Z"
        fill="url(#distMtnGrad)"
      />
      <path
        d="M-40,375 Q175,255 340,248 Q490,240 620,275 Q790,195 940,208 Q1090,220 1240,182 Q1360,152 1480,220 L1480,460 L-40,460 Z"
        fill="url(#distMtnGrad2)"
      />
    </svg>
  );
}

/**
 * middle-mountains.svg — Layered moss-green foothills fading organically into valley floor
 */
export function MiddleMountains({ className = '' }: LayerProps) {
  return (
    <svg
      viewBox="0 0 1440 380"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="midMtnGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7C8F70" stopOpacity="0.82" />
          <stop offset="68%" stopColor="#8E9F80" stopOpacity="0.72" />
          <stop offset="100%" stopColor="#B8C2AA" stopOpacity="0.1" />
        </linearGradient>
      </defs>
      <path
        d="M-40,310 Q130,185 310,208 Q480,230 640,168 Q810,105 995,170 Q1170,230 1345,150 Q1415,120 1480,145 L1480,380 L-40,380 Z"
        fill="url(#midMtnGrad)"
      />
      <path
        d="M-20,305 Q130,188 300,209 Q410,222 510,202 Q350,245 180,275 Z"
        fill="#A4B290"
        opacity="0.32"
      />
    </svg>
  );
}

/**
 * atmospheric-mist.svg — Feather-soft radial gradient mist bands (zero blur filter cost)
 */
export function AtmosphericMist({ className = '' }: LayerProps) {
  return (
    <svg
      viewBox="0 0 1600 260"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <radialGradient id="mistBlob1" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#F7F3EA" stopOpacity="0.62" />
          <stop offset="55%" stopColor="#F2EBD9" stopOpacity="0.34" />
          <stop offset="100%" stopColor="#F7F3EA" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="mistBlob2" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FAF6EE" stopOpacity="0.55" />
          <stop offset="60%" stopColor="#F0E8D6" stopOpacity="0.26" />
          <stop offset="100%" stopColor="#F7F3EA" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="420" cy="140" rx="430" ry="72" fill="url(#mistBlob1)" />
      <ellipse cx="980" cy="115" rx="500" ry="82" fill="url(#mistBlob2)" />
      <ellipse cx="1320" cy="165" rx="340" ry="64" fill="url(#mistBlob1)" />
    </svg>
  );
}
