import React from 'react';

interface LayerProps {
  className?: string;
}

/**
 * clouds.svg — Soft feather-edged watercolor clouds using multi-stop radial washes
 */
export function CloudsLayer({ className = '' }: LayerProps) {
  return (
    <svg viewBox="0 0 1440 260" fill="none" aria-hidden="true" className={className}>
      <defs>
        <radialGradient id="cloudSoftGrad" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FAF6EE" stopOpacity="0.75" />
          <stop offset="62%" stopColor="#FAF6EE" stopOpacity="0.38" />
          <stop offset="100%" stopColor="#FAF6EE" stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx="265" cy="112" rx="185" ry="44" fill="url(#cloudSoftGrad)" />
      <ellipse cx="345" cy="96" rx="125" ry="38" fill="url(#cloudSoftGrad)" />
      <ellipse cx="980" cy="88" rx="210" ry="48" fill="url(#cloudSoftGrad)" />
      <ellipse cx="1070" cy="76" rx="135" ry="38" fill="url(#cloudSoftGrad)" />
    </svg>
  );
}

/**
 * birds.svg — Silhouettes of graceful birds gliding across the valley sky
 */
export function BirdsLayer({ className = '' }: LayerProps) {
  return (
    <svg viewBox="0 0 360 120" fill="none" aria-hidden="true" className={className}>
      {[
        { x: 42, y: 54, scale: 1 },
        { x: 96, y: 38, scale: 0.85 },
        { x: 148, y: 52, scale: 0.72 },
        { x: 214, y: 30, scale: 0.68 },
        { x: 268, y: 46, scale: 0.56 },
      ].map((b, i) => (
        <path
          key={i}
          d="M-16,4 Q-8,-7 0,1 Q8,-7 16,4 Q8,-2 0,3 Q-8,-2 -16,4 Z"
          transform={`translate(${b.x}, ${b.y}) scale(${b.scale})`}
          fill="#4E5B4C"
          opacity={0.76 - i * 0.06}
        />
      ))}
    </svg>
  );
}

/**
 * floating-petals.svg — Subtle drifting white jasmine petals
 */
export function FloatingPetalsLayer({ className = '' }: LayerProps) {
  return (
    <svg viewBox="0 0 1200 420" fill="none" aria-hidden="true" className={className}>
      {[
        { x: 180, y: 110, rot: 22 },
        { x: 420, y: 190, rot: -18 },
        { x: 640, y: 85, rot: 40 },
        { x: 890, y: 210, rot: -32 },
        { x: 1050, y: 120, rot: 14 },
      ].map((p, i) => (
        <path
          key={i}
          d="M0,-8 Q6,-3 4,5 Q0,9 -4,5 Q-6,-3 0,-8 Z"
          transform={`translate(${p.x}, ${p.y}) rotate(${p.rot})`}
          fill="#FAF6EE"
          stroke="#DDD4C1"
          strokeWidth="0.6"
          opacity="0.72"
        />
      ))}
    </svg>
  );
}
