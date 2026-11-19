'use client';

import { useState, useRef, CSSProperties, HTMLAttributes, MouseEvent } from 'react';

const hexToRgb = (hex: string) => {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16) || 124;
  const g = parseInt(clean.slice(2, 4), 16) || 131;
  const b = parseInt(clean.slice(4, 6), 16) || 224;
  return `${r}, ${g}, ${b}`;
};

type GlowCardProps = HTMLAttributes<HTMLDivElement> & {
  glow?: string;
  enableTilt?: boolean;
  tiltMaxAngle?: number;
};

export default function GlowCard({
  glow = '#7c83e0',
  enableTilt = true,
  tiltMaxAngle = 7,
  className = '',
  style,
  onMouseMove,
  onMouseLeave,
  children,
  ...props
}: GlowCardProps) {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [rotate, setRotate] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const [coords, setCoords] = useState({ x: 50, y: 50 });

  const handleMouseMove = (event: MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setCoords({ x, y });
    setIsHovered(true);

    if (enableTilt && window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      // Calculate rotation from center (-0.5 to +0.5)
      const centerX = rect.width / 2;
      const centerY = rect.height / 2;
      const rotateY = ((x - centerX) / centerX) * tiltMaxAngle;
      const rotateX = -((y - centerY) / centerY) * tiltMaxAngle;
      setRotate({ x: rotateX, y: rotateY });
    }

    onMouseMove?.(event);
  };

  const handleMouseLeave = (event: MouseEvent<HTMLDivElement>) => {
    setIsHovered(false);
    setRotate({ x: 0, y: 0 });
    onMouseLeave?.(event);
  };

  const rgb = hexToRgb(glow);

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
      className={`glass-card relative overflow-hidden transition-all duration-300 ${className}`}
      style={{
        transform: enableTilt
          ? `perspective(1000px) rotateX(${rotate.x}deg) rotateY(${rotate.y}deg) translateZ(0)`
          : undefined,
        transition: isHovered
          ? 'transform 0.1s ease-out, border-color 0.3s ease, box-shadow 0.3s ease'
          : 'transform 0.5s cubic-bezier(0.2, 0.8, 0.2, 1), border-color 0.4s ease, box-shadow 0.4s ease',
        ...style,
      } as CSSProperties}
    >
      {/* Dynamic Cursor Spotlight Radial Overlay */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 1 : 0,
          background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, rgba(${rgb}, 0.18), transparent 75%)`,
        }}
        aria-hidden="true"
      />

      {/* Dynamic Border Glow Highlight */}
      <div
        className="pointer-events-none absolute -inset-px rounded-2xl transition-opacity duration-300"
        style={{
          opacity: isHovered ? 0.8 : 0,
          background: `radial-gradient(280px circle at ${coords.x}px ${coords.y}px, rgba(${rgb}, 0.45), transparent 70%)`,
          mask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          WebkitMask: 'linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)',
          maskComposite: 'exclude',
          WebkitMaskComposite: 'xor',
          padding: '1px',
        }}
        aria-hidden="true"
      />

      {/* Top Glass Sheen */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/[0.04] via-transparent to-transparent opacity-80" />

      {/* Content */}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
