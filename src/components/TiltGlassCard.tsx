import { useRef, useState } from 'react';
import type { ReactNode } from 'react';

interface TiltGlassCardProps {
  children: ReactNode;
  reducedMotion: boolean;
  className?: string;
}

export function TiltGlassCard({
  children,
  reducedMotion,
  className = '',
}: TiltGlassCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({
    rotateX: 0,
    rotateY: 0,
    glareX: 50,
    glareY: 50,
    active: false,
  });

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reducedMotion || event.pointerType === 'touch') return;
    const node = cardRef.current;
    if (!node) return;
    const rect = node.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;

    const maxTilt = 7;
    const rotateY = (px - 0.5) * maxTilt * 2;
    const rotateX = (0.5 - py) * maxTilt * 2;

    setTilt({
      rotateX,
      rotateY,
      glareX: px * 100,
      glareY: py * 100,
      active: true,
    });
  };

  const handlePointerLeave = () => {
    setTilt({
      rotateX: 0,
      rotateY: 0,
      glareX: 50,
      glareY: 50,
      active: false,
    });
  };

  return (
    <div
      ref={cardRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      style={{
        transform: reducedMotion
          ? undefined
          : `perspective(1000px) rotateX(${tilt.rotateX.toFixed(2)}deg) rotateY(${tilt.rotateY.toFixed(2)}deg)`,
        transition: tilt.active
          ? 'transform 90ms ease-out'
          : 'transform 320ms cubic-bezier(0.16, 1, 0.3, 1)',
        transformStyle: 'preserve-3d',
      }}
      className={`relative glass-card rounded-3xl overflow-hidden ${className}`}
    >
      {/* Dynamic cursor glare overlay */}
      {!reducedMotion && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-200"
          style={{
            opacity: tilt.active ? 1 : 0,
            background: `radial-gradient(420px circle at ${tilt.glareX}% ${tilt.glareY}%, rgba(56, 189, 248, 0.14), rgba(251, 146, 60, 0.05) 40%, transparent 70%)`,
          }}
        />
      )}
      <div
        className="relative z-20 h-full"
        style={{
          transform: reducedMotion ? undefined : 'translateZ(12px)',
        }}
      >
        {children}
      </div>
    </div>
  );
}
