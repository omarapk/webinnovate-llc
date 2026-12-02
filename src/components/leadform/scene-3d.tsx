import type { ReactNode } from 'react';

import { Tilt3D } from './tilt-3d';

export const SCENE_TRANSFORM =
  'rotateX(calc(var(--base-x, 0deg) + var(--tilt-x, 0deg))) rotateY(calc(var(--base-y, 0deg) + var(--tilt-y, 0deg)))';

/**
 * A tilted, pointer-reactive 3D stage with a soft glow behind it. Children can
 * use <Layer> to sit on their own depth plane.
 */
export function Scene3D({
  children,
  className = '',
  baseX = 6,
  baseY = -10,
  max = 7,
  glow = 'rgba(229,18,125,0.20)',
}: {
  children: ReactNode;
  className?: string;
  baseX?: number;
  baseY?: number;
  max?: number;
  glow?: string;
}) {
  return (
    <Tilt3D zone="self" max={max} baseX={baseX} baseY={baseY} className={`relative ${className}`}>
      <div className="lf-scene relative will-change-transform" style={{ transform: SCENE_TRANSFORM }}>
        <div
          aria-hidden="true"
          className="absolute -inset-8 rounded-[48px] blur-2xl"
          style={{
            transform: 'translateZ(-120px)',
            background: `radial-gradient(55% 55% at 50% 50%, ${glow}, transparent 72%)`,
          }}
        />
        <div
          aria-hidden="true"
          className="absolute inset-x-12 -bottom-10 h-20 rounded-[50%] bg-lf-ink/25 blur-2xl"
          style={{ transform: 'translateZ(-80px) rotateX(70deg)' }}
        />
        <div className="lf-scene [@media(hover:none)]:animate-lf-idle">{children}</div>
      </div>
    </Tilt3D>
  );
}

export function Layer({
  z,
  className = '',
  children,
}: {
  z: number;
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`lf-layer ${className}`}
      style={{ transform: `translateZ(calc(${z}px * var(--lf-layer-depth, 1)))` }}
    >
      {children}
    </div>
  );
}
