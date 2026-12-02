'use client';

import { useEffect, useRef, type CSSProperties, type ReactNode } from 'react';

type Props = {
  children: ReactNode;
  className?: string;
  /** Max tilt in degrees. */
  max?: number;
  /** Pointer zone: the closest <section> (wide, hero) or the element itself. */
  zone?: 'section' | 'self';
  /** Resting pose, in degrees. */
  baseX?: number;
  baseY?: number;
};

/**
 * Perspective container. The scene inside reads `--tilt-x` / `--tilt-y`, plus
 * `--base-x` / `--base-y` when a resting pose is given.
 */
export function Tilt3D({ children, className = '', max = 9, zone = 'section', baseX, baseY }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const target: HTMLElement = zone === 'section' ? (el.closest('section') ?? el) : el;
    let raf = 0;
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;

    const tick = () => {
      x += (targetX - x) * 0.1;
      y += (targetY - y) * 0.1;
      el.style.setProperty('--tilt-x', `${(-y * max * 0.7).toFixed(2)}deg`);
      el.style.setProperty('--tilt-y', `${(x * max).toFixed(2)}deg`);
      raf =
        Math.abs(targetX - x) > 0.002 || Math.abs(targetY - y) > 0.002
          ? requestAnimationFrame(tick)
          : 0;
    };
    const kick = () => {
      if (!raf) raf = requestAnimationFrame(tick);
    };
    const onMove = (event: PointerEvent) => {
      const rect = target.getBoundingClientRect();
      targetX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      targetY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      kick();
    };
    const onLeave = () => {
      targetX = 0;
      targetY = 0;
      kick();
    };
    // Touch: no hover, so the tilt follows the element's position while scrolling.
    const onScroll = () => {
      const rect = el.getBoundingClientRect();
      const center = rect.top + rect.height / 2;
      const half = window.innerHeight / 2;
      const progress = Math.max(-1, Math.min(1, (center - half) / half));
      targetY = progress;
      targetX = progress * 0.35;
      kick();
    };

    if (fine) {
      target.addEventListener('pointermove', onMove);
      target.addEventListener('pointerleave', onLeave);
    } else {
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();
    }

    return () => {
      target.removeEventListener('pointermove', onMove);
      target.removeEventListener('pointerleave', onLeave);
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, [max, zone]);

  const style: Record<string, string> = {};
  if (baseX !== undefined) style['--base-x'] = `${baseX}deg`;
  if (baseY !== undefined) style['--base-y'] = `${baseY}deg`;

  return (
    <div ref={ref} className={`[perspective:1500px] ${className}`} style={style as CSSProperties}>
      {children}
    </div>
  );
}
