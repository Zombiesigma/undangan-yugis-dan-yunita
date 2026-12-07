import React from 'react';

interface OrnamentProps {
  className?: string;
}

/**
 * batik-border.svg — Restrained Sundanese Mega Mendung & Pucuk Rebung hairline divider
 * Drawn strictly in antique gold / sage without heavy visual clutter.
 */
export function BatikMegaMendungDivider({ className = '' }: OrnamentProps) {
  return (
    <svg
      viewBox="0 0 640 36"
      fill="none"
      aria-hidden="true"
      className={`w-64 sm:w-80 mx-auto ${className}`}
    >
      <line x1="20" y1="18" x2="240" y2="18" stroke="#A48342" strokeOpacity="0.45" strokeWidth="1" />
      <line x1="400" y1="18" x2="620" y2="18" stroke="#A48342" strokeOpacity="0.45" strokeWidth="1" />
      {/* Authentic swirling Mega Mendung cloud curves flanking central Pucuk Rebung */}
      <path
        d="M250,18 C258,10 272,10 280,18 C286,24 294,24 300,18"
        stroke="#A48342"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.8"
      />
      <path
        d="M390,18 C382,10 368,10 360,18 C354,24 346,24 340,18"
        stroke="#A48342"
        strokeWidth="1.2"
        strokeLinecap="round"
        opacity="0.8"
      />
      {/* Central diamond Pucuk Rebung */}
      <path
        d="M320,8 L330,18 L320,28 L310,18 Z"
        stroke="#A48342"
        strokeWidth="1.2"
        fill="#A48342"
        fillOpacity="0.12"
      />
      <circle cx="320" cy="18" r="2.2" fill="#A48342" />
    </svg>
  );
}

/**
 * floral-corners.svg — Minimal editorial hairline corner flourish with Sundanese leaf curve
 */
export function FloralCornerOrnament({
  className = '',
  flipX = false,
  flipY = false,
}: OrnamentProps & { flipX?: boolean; flipY?: boolean }) {
  const scaleX = flipX ? -1 : 1;
  const scaleY = flipY ? -1 : 1;
  return (
    <svg
      viewBox="0 0 96 96"
      fill="none"
      aria-hidden="true"
      style={{ transform: `scale(${scaleX}, ${scaleY})` }}
      className={className}
    >
      <path
        d="M8,76 L8,14 Q8,8 14,8 L76,8"
        stroke="#A48342"
        strokeOpacity="0.42"
        strokeWidth="1"
      />
      <path
        d="M14,34 Q24,20 38,14"
        stroke="#5E7351"
        strokeOpacity="0.55"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <path d="M17,27 Q16,18 25,18 Q24,25 17,27 Z" fill="#8FA382" opacity="0.65" />
      <circle cx="14" cy="14" r="2" fill="#A48342" opacity="0.7" />
    </svg>
  );
}

/**
 * decorative-frame.svg — Quiet monogram crest (zero couple photos)
 */
export function BotanicalMonogramCrest({
  initials = 'Y & Y',
  className = '',
}: {
  initials?: string;
  className?: string;
}) {
  return (
    <div className={`inline-flex flex-col items-center select-none ${className}`}>
      <svg viewBox="0 0 120 120" className="w-20 h-20 sm:w-24 sm:h-24" aria-hidden="true">
        <circle
          cx="60"
          cy="60"
          r="46"
          fill="#F7F3EA"
          fillOpacity="0.6"
          stroke="#A48342"
          strokeOpacity="0.65"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="60"
          r="40"
          fill="none"
          stroke="#5E7351"
          strokeOpacity="0.38"
          strokeWidth="0.9"
          strokeDasharray="2 4"
        />
        {/* Delicate botanical leaves around lower crest */}
        <path
          d="M30,86 Q44,98 60,100 Q76,98 90,86"
          fill="none"
          stroke="#5E7351"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path d="M36,88 Q32,78 42,78 Q42,86 36,88 Z" fill="#8FA382" opacity="0.8" />
        <path d="M84,88 Q88,78 78,78 Q78,86 84,88 Z" fill="#8FA382" opacity="0.8" />
        <text
          x="60"
          y="65"
          textAnchor="middle"
          className="font-display fill-[#2B4031]"
          fontSize="21"
          fontWeight="500"
          letterSpacing="2"
        >
          {initials}
        </text>
      </svg>
    </div>
  );
}
