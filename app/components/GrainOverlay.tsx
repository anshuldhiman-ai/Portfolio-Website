'use client';

/**
 * Subtle SVG fractalNoise film-grain overlay for editorial texture.
 * Uses pure CSS/SVG without blocking pointer events.
 */
export default function GrainOverlay() {
  return (
    <div
      className="pointer-events-none fixed inset-0 z-[70] opacity-[0.03] mix-blend-overlay"
      aria-hidden="true"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <filter id="portfolio-grain">
          <feTurbulence
            type="fractalNoise"
            baseFrequency="0.8"
            numOctaves="3"
            stitchTiles="stitch"
          />
        </filter>
        <rect width="100%" height="100%" filter="url(#portfolio-grain)" />
      </svg>
    </div>
  );
}
