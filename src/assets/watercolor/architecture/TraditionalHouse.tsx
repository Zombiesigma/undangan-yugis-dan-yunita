import React from 'react';

interface Props {
  className?: string;
}

/**
 * traditional-house.svg & wooden-details.svg
 * Authentic Sundanese Julang Ngapak stilt house (Imah Panggung) with twin-wing roof,
 * woven bamboo bilik walls, umpak stone footings, and carved timber steps.
 */
export function TraditionalSundaneseHouse({ className = '' }: Props) {
  return (
    <svg
      viewBox="0 0 540 340"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <defs>
        <linearGradient id="injukRoofGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#46372B" />
          <stop offset="65%" stopColor="#5B4837" />
          <stop offset="100%" stopColor="#3E3024" />
        </linearGradient>
        <linearGradient id="bilikWallGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#E4D7BF" />
          <stop offset="60%" stopColor="#D3C1A3" />
          <stop offset="100%" stopColor="#B8A485" />
        </linearGradient>
      </defs>

      {/* Soft ground shadow beneath stilt house */}
      <ellipse cx="270" cy="306" rx="190" ry="18" fill="#2B4031" opacity="0.28" />

      {/* Umpak foundation stones */}
      {[124, 198, 272, 346, 416].map((x) => (
        <g key={x}>
          <path
            d={`M${x - 10},304 L${x + 10},304 L${x + 7},292 L${x - 7},292 Z`}
            fill="#6E695E"
          />
          <rect x={x - 5} y="256" width="10" height="38" rx="1.5" fill="#544030" />
        </g>
      ))}

      {/* Horizontal timber platform beam (golodog / tatapakan) */}
      <rect x="106" y="250" width="328" height="12" rx="2" fill="#4D3A2A" />

      {/* Woven bamboo bilik main body */}
      <rect x="122" y="168" width="296" height="82" fill="url(#bilikWallGrad)" />

      {/* Subtle woven bilik vertical/horizontal lines */}
      <g stroke="#9F8B6D" strokeWidth="1" opacity="0.4">
        <line x1="122" y1="195" x2="418" y2="195" />
        <line x1="122" y1="222" x2="418" y2="222" />
        <line x1="168" y1="168" x2="168" y2="250" />
        <line x1="214" y1="168" x2="214" y2="250" />
        <line x1="326" y1="168" x2="326" y2="250" />
        <line x1="372" y1="168" x2="372" y2="250" />
      </g>

      {/* Sunlit timber veranda columns */}
      <rect x="120" y="162" width="10" height="90" fill="#5C4736" />
      <rect x="234" y="162" width="9" height="90" fill="#5C4736" />
      <rect x="298" y="162" width="9" height="90" fill="#5C4736" />
      <rect x="410" y="162" width="10" height="90" fill="#5C4736" />

      {/* Wooden double lattice windows (jandela kai) */}
      {[152, 344].map((wx) => (
        <g key={wx}>
          <rect x={wx} y="185" width="44" height="38" rx="1.5" fill="#5A4534" />
          <rect x={wx + 4} y="189" width="36" height="30" fill="#3D3127" />
          <line x1={wx + 16} y1="189" x2={wx + 16} y2="219" stroke="#7A614A" strokeWidth="2" />
          <line x1={wx + 28} y1="189" x2={wx + 28} y2="219" stroke="#7A614A" strokeWidth="2" />
        </g>
      ))}

      {/* Central wooden doorway with warm interior glow */}
      <rect x="249" y="178" width="42" height="72" fill="#463527" />
      <rect x="254" y="183" width="32" height="67" fill="#7D6242" opacity="0.72" />
      <rect x="254" y="183" width="16" height="67" fill="#5B4635" />

      {/* Bamboo golodog steps leading up to the porch */}
      <g fill="#6E553F" stroke="#4D3A2A" strokeWidth="1.2">
        <rect x="244" y="262" width="52" height="8" rx="1.5" />
        <rect x="240" y="274" width="60" height="8" rx="1.5" />
        <rect x="236" y="286" width="68" height="9" rx="1.5" />
      </g>

      {/* Authentic Sundanese Julang Ngapak Sweeping Twin-Wing Roof */}
      <g>
        {/* Upper steep peak */}
        <path
          d="M270,42 L152,138 L388,138 Z"
          fill="url(#injukRoofGrad)"
        />
        {/* Sweeping flared eaves (sayap julang ngapak) */}
        <path
          d="M168,125 Q116,158 58,176 L482,176 Q424,158 372,125 Z"
          fill="#4A3A2C"
        />
        {/* Sunlit upper ridge highlight */}
        <path
          d="M270,42 L158,135 L270,135 Z"
          fill="#78614B"
          opacity="0.34"
        />
      </g>

      {/* Traditional Capit Gunting (crossed bamboo ridge finial) */}
      <path
        d="M256,30 L282,58 M284,30 L258,58"
        stroke="#4D3A2A"
        strokeWidth="4.5"
        strokeLinecap="round"
      />
      {/* Warm wood fascia trim under roof */}
      <path
        d="M66,174 L474,174"
        stroke="#8C7155"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
    </svg>
  );
}
