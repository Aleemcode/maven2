import React from 'react';

export default function PixelMatrixPattern({ variant = 'pixel-matrix' }) {
  return (
    <div className="native-pixel-matrix-container">
      <svg 
        className="native-pixel-matrix-svg"
        xmlns="http://www.w3.org/2000/svg" 
        width="100%" 
        height="100%"
      >
        <defs>
          {/* VARIANT 1: Pixel Dither Matrix */}
          {variant === 'pixel-matrix' && (
            <pattern 
              id="pattern-matrix-tile" 
              x="0" 
              y="0" 
              width="24" 
              height="24" 
              patternUnits="userSpaceOnUse"
            >
              <rect x="0" y="0" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.85" />
              <rect x="8" y="0" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.85" />
              <rect x="16" y="0" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.85" />
              <rect x="4" y="4" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.65" />
              <rect x="12" y="4" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.65" />
              <rect x="20" y="4" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.65" />
              <rect x="0" y="8" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.85" />
              <rect x="8" y="8" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.85" />
              <rect x="16" y="8" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.85" />
              <rect x="4" y="12" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.45" />
              <rect x="12" y="12" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.45" />
              <rect x="20" y="12" width="4" height="4" fill="var(--color-electric-blue)" fillOpacity="0.45" />
            </pattern>
          )}

          {/* VARIANT 2: Architectural Isometric Grid */}
          {variant === 'isometric' && (
            <pattern 
              id="pattern-matrix-tile" 
              x="0" 
              y="0" 
              width="30" 
              height="52" 
              patternUnits="userSpaceOnUse"
            >
              <path 
                d="M 15,0 L 30,8.66 L 30,26 L 15,34.64 L 0,26 L 0,8.66 Z" 
                fill="none" 
                stroke="var(--color-electric-blue)" 
                strokeWidth="1" 
                strokeOpacity="0.35"
              />
              <path 
                d="M 15,0 L 15,34.64 M 30,8.66 L 0,26 M 0,8.66 L 30,26" 
                stroke="var(--color-electric-blue)" 
                strokeWidth="0.75" 
                strokeOpacity="0.20"
              />
            </pattern>
          )}

          {/* VARIANT 3: Stipple Radial Wave */}
          {variant === 'stipple-wave' && (
            <pattern 
              id="pattern-matrix-tile" 
              x="0" 
              y="0" 
              width="20" 
              height="20" 
              patternUnits="userSpaceOnUse"
            >
              <circle cx="2" cy="2" r="1.2" fill="var(--color-electric-blue)" fillOpacity="0.7" />
              <circle cx="10" cy="2" r="0.8" fill="var(--color-electric-blue)" fillOpacity="0.4" />
              <circle cx="18" cy="2" r="1.2" fill="var(--color-electric-blue)" fillOpacity="0.7" />
              <circle cx="2" cy="10" r="0.8" fill="var(--color-electric-blue)" fillOpacity="0.4" />
              <circle cx="10" cy="10" r="2.0" fill="var(--color-electric-blue)" fillOpacity="0.9" />
              <circle cx="18" cy="10" r="0.8" fill="var(--color-electric-blue)" fillOpacity="0.4" />
              <circle cx="2" cy="18" r="1.2" fill="var(--color-electric-blue)" fillOpacity="0.7" />
              <circle cx="10" cy="18" r="0.8" fill="var(--color-electric-blue)" fillOpacity="0.4" />
              <circle cx="18" cy="18" r="1.2" fill="var(--color-electric-blue)" fillOpacity="0.7" />
            </pattern>
          )}

          {/* VARIANT 4: Tech Crosshair Grid */}
          {variant === 'tech-cross' && (
            <pattern 
              id="pattern-matrix-tile" 
              x="0" 
              y="0" 
              width="40" 
              height="40" 
              patternUnits="userSpaceOnUse"
            >
              <line x1="0" y1="20" x2="40" y2="20" stroke="var(--color-electric-blue)" strokeWidth="0.5" strokeOpacity="0.15" />
              <line x1="20" y1="0" x2="20" y2="40" stroke="var(--color-electric-blue)" strokeWidth="0.5" strokeOpacity="0.15" />
              <path d="M 16,20 L 24,20 M 20,16 L 20,24" stroke="var(--color-electric-blue)" strokeWidth="1" strokeOpacity="0.6" />
              <circle cx="20" cy="20" r="1.5" fill="var(--color-electric-blue)" fillOpacity="0.8" />
            </pattern>
          )}

          {/* Dither Fade Gradient */}
          <linearGradient id="dither-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.95" />
            <stop offset="40%" stopColor="#FFFFFF" stopOpacity="0.7" />
            <stop offset="80%" stopColor="#FFFFFF" stopOpacity="0.3" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.05" />
          </linearGradient>

          <mask id="pixel-dither-mask">
            <rect width="100%" height="100%" fill="url(#dither-fade)" />
          </mask>
        </defs>

        {/* Tiled Pattern with Mask Fade */}
        <rect 
          width="100%" 
          height="100%" 
          fill="url(#pattern-matrix-tile)" 
          mask="url(#pixel-dither-mask)"
        />
      </svg>
    </div>
  );
}
