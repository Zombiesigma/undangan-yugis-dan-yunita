import React from 'react';

interface LayerProps {
  className?: string;
}

/**
 * distant-hills.svg — Soft dusty olive Pasundan hills
 */
export function DistantHills({ className = '' }: LayerProps) {
  return (
    <svg
      viewBox="0 0 1440 280"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="hillsGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#7E8865" stopOpacity="0.82" />
          <stop offset="80%" stopColor="#899470" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#9DA785" stopOpacity="0.15" />
        </linearGradient>
      </defs>
      <path
        d="M-30,190 Q240,95 520,135 Q790,175 1070,105 Q1280,55 1470,120 L1470,280 L-30,280 Z"
        fill="url(#hillsGrad)"
      />
    </svg>
  );
}

/**
 * rice-fields-back.svg — Upper terraced rice paddies with subtle sunlit water sheen
 */
export function RiceFieldsBack({ className = '' }: LayerProps) {
  return (
    <svg
      viewBox="0 0 1440 280"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="paddyBackGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#94A47E" />
          <stop offset="55%" stopColor="#7F926B" />
          <stop offset="100%" stopColor="#6D805B" />
        </linearGradient>
      </defs>
      <path
        d="M-20,110 Q280,68 620,104 Q980,140 1460,82 L1460,280 L-20,280 Z"
        fill="url(#paddyBackGrad)"
      />
      <path
        d="M-20,138 Q320,98 670,130 Q1030,162 1460,112"
        fill="none"
        stroke="#5E704D"
        strokeWidth="3.5"
        strokeLinecap="round"
        opacity="0.62"
      />
      <path
        d="M-20,174 Q360,140 720,164 Q1080,188 1460,146"
        fill="none"
        stroke="#556645"
        strokeWidth="4"
        strokeLinecap="round"
        opacity="0.58"
      />
      <path
        d="M180,124 Q360,108 560,126 Q420,140 230,138 Z"
        fill="#E9E2CE"
        opacity="0.34"
      />
    </svg>
  );
}

/**
 * rice-fields-middle.svg — Midground terraced sawah berundak in moss & sage pigment
 */
export function RiceFieldsMiddle({ className = '' }: LayerProps) {
  return (
    <svg
      viewBox="0 0 1440 260"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="paddyMidGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#748860" />
          <stop offset="60%" stopColor="#5E7351" />
          <stop offset="100%" stopColor="#4F6344" />
        </linearGradient>
      </defs>
      <path
        d="M-20,90 Q240,120 560,82 Q920,44 1460,96 L1460,260 L-20,260 Z"
        fill="url(#paddyMidGrad)"
      />
      <path
        d="M-20,126 Q310,148 640,118 Q1010,85 1460,126"
        fill="none"
        stroke="#46593C"
        strokeWidth="4.5"
        strokeLinecap="round"
        opacity="0.7"
      />
      <path
        d="M-20,168 Q350,188 740,154 Q1120,122 1460,162"
        fill="none"
        stroke="#3E5035"
        strokeWidth="5"
        strokeLinecap="round"
        opacity="0.68"
      />
      <path
        d="M680,105 Q880,82 1120,96 Q960,114 730,118 Z"
        fill="#EFE6D1"
        opacity="0.28"
      />
    </svg>
  );
}

/**
 * rice-fields-front.svg — Foreground emerald-moss meadow & lower terrace bank
 */
export function RiceFieldsFront({ className = '' }: LayerProps) {
  return (
    <svg
      viewBox="0 0 1440 210"
      preserveAspectRatio="xMidYMax slice"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="paddyFrontGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#526746" />
          <stop offset="55%" stopColor="#3B5036" />
          <stop offset="100%" stopColor="#2B4031" />
        </linearGradient>
      </defs>
      <path
        d="M-20,66 Q320,28 690,74 Q1060,118 1460,52 L1460,210 L-20,210 Z"
        fill="url(#paddyFrontGrad)"
      />
      <path
        d="M-20,112 Q360,82 760,118 Q1120,150 1460,100"
        fill="none"
        stroke="#27392B"
        strokeWidth="5.5"
        strokeLinecap="round"
        opacity="0.72"
      />
    </svg>
  );
}
