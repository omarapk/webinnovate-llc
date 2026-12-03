'use client';

import { Check, CodeXml, Headset, Search, ShieldCheck, type LucideIcon } from 'lucide-react';
import { useRef } from 'react';

import { useLoop } from '@/components/leadform/use-loop';
import { Reveal, RevealGroup } from '@/components/reveal';
import { home } from '@/data/home';

import { ServiceVisual, type ServiceVisualName } from './mocks/service-visuals';

const ICONS: Record<ServiceVisualName, LucideIcon> = {
  code: CodeXml,
  shield: ShieldCheck,
  search: Search,
  support: Headset,
};

/* Resting tilt of a miniature; neighbours lean opposite ways. */
const POSES = [
  '[transform:rotateX(10deg)_rotateY(-12deg)]',
  '[transform:rotateX(10deg)_rotateY(12deg)]',
];

/** The four services, each with a miniature that plays while the grid is on screen and straightens under the pointer. */
export function SolutionsGrid() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useLoop(ref, 1100);

  return (
    <div ref={ref}>
      <RevealGroup className="grid gap-6 md:grid-cols-2">
        {home.solutions.items.map((item, index) => {
          const Icon = ICONS[item.visual];

          return (
            <Reveal key={item.title} as="article" className="lf-card lf-card-hover group flex flex-col p-3">
              <div
                aria-hidden="true"
                className="relative flex h-[244px] items-center justify-center overflow-hidden rounded-[18px] bg-[linear-gradient(135deg,var(--color-lf-tint),var(--color-lf-tint-2))] px-6 [perspective:1000px]"
              >
                <div className="lf-grid-light absolute inset-0 opacity-70" />
                <div
                  className={`relative w-full max-w-[330px] transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_scale(1.04)] motion-reduce:!transform-none ${POSES[index % 2]}`}
                >
                  <ServiceVisual name={item.visual} tick={tick} />
                </div>
              </div>

              <div className="flex flex-1 flex-col px-3 pb-4 pt-6 sm:px-5 sm:pb-5">
                <div className="flex items-center gap-4">
                  <span className="lf-icon-tile">
                    <Icon className="size-6" strokeWidth={1.8} />
                  </span>
                  <h3 className="text-[22px] font-semibold">{item.title}</h3>
                </div>
                <p className="mt-4 flex-1 text-[15.5px] leading-relaxed text-lf-body">{item.text}</p>
                <ul className="mt-5 flex flex-wrap gap-2 border-t border-lf-line pt-5">
                  {item.points.map((point) => (
                    <li
                      key={point}
                      className="inline-flex items-center gap-1.5 rounded-full bg-lf-smoke-2 px-3 py-1.5 font-lf-title text-[12.5px] font-semibold text-lf-ink"
                    >
                      <Check className="size-3.5 shrink-0 text-lf-pink" strokeWidth={3} />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </RevealGroup>
    </div>
  );
}
