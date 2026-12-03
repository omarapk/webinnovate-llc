'use client';

import { Check } from 'lucide-react';
import { useInView } from 'motion/react';
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react';

const STEP_MS = 2800;
const WIDE = '(min-width: 1024px)';

/** `on`: the step is reached. `current`: it is the one playing. */
export type RailState = { on: boolean; current: boolean };

export type RailStep = {
  chip: string;
  title: string;
  text: string;
  points?: readonly string[];
};

function subscribeWide(onChange: () => void) {
  const query = window.matchMedia(WIDE);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

const POSE = {
  idle: 'rotateX(14deg) rotateY(-16deg) scale(0.92)',
  on: 'rotateX(6deg) rotateY(-8deg) scale(0.97)',
  current: 'rotateX(0deg) rotateY(0deg) scale(1.03)',
};

/** Frame of a step's miniature. It lies tilted until its step plays, then faces the visitor. */
export function StepTile({ on, current, children }: RailState & { children: ReactNode }) {
  return (
    <div
      aria-hidden="true"
      className="relative flex h-[212px] items-center justify-center overflow-hidden rounded-[18px] bg-lf-night-2 px-4 [perspective:900px]"
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-[radial-gradient(85%_75%_at_50%_105%,rgba(229,18,125,0.42),rgba(124,58,237,0.2)_48%,transparent_78%)] transition-opacity duration-700 ${
          current ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div
        className={`relative w-full max-w-[250px] transition-[transform,opacity] duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] motion-reduce:!transform-none ${
          on ? 'opacity-100' : 'opacity-60'
        }`}
        style={{ transform: current ? POSE.current : on ? POSE.on : POSE.idle }}
      >
        {children}
      </div>
    </div>
  );
}

/**
 * Steps on a progress rail, for a dark band. In a row (lg) the sequence plays
 * on its own and pointing at a step holds it; stacked, the step crossing the
 * middle of the screen is the one that plays, so the rail fills as the page
 * scrolls.
 */
export function StepRail({
  steps,
  renderVisual,
}: {
  steps: readonly RailStep[];
  renderVisual: (index: number, state: RailState) => ReactNode;
}) {
  const listRef = useRef<HTMLOListElement>(null);
  const seen = useInView(listRef, { once: true, margin: '0px 0px -25% 0px' });
  const inView = useInView(listRef);
  const wide = useSyncExternalStore(
    subscribeWide,
    () => window.matchMedia(WIDE).matches,
    () => true,
  );
  const [step, setStep] = useState(0);
  const [held, setHeld] = useState(false);
  const active = seen ? step : -1;

  useEffect(() => {
    if (!wide || !seen || !inView || held) return;
    const timer = setInterval(() => setStep((value) => (value + 1) % steps.length), STEP_MS);
    return () => clearInterval(timer);
  }, [wide, seen, inView, held, steps.length]);

  useEffect(() => {
    const list = listRef.current;
    if (wide || !list) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setStep(Number((entry.target as HTMLElement).dataset.step));
        }
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    for (const item of list.children) observer.observe(item);
    return () => observer.disconnect();
  }, [wide]);

  return (
    <ol ref={listRef} className="grid gap-6 lg:grid-cols-4">
      {steps.map((item, index) => {
        const current = index === active;
        const on = index <= active;
        const passed = index < active;

        return (
          <li
            key={item.title}
            data-step={index}
            className="relative ps-[62px] lg:ps-0 lg:pt-[78px]"
            onPointerEnter={(event) => {
              if (event.pointerType !== 'mouse' || !wide) return;
              setHeld(true);
              setStep(index);
            }}
            onPointerLeave={() => setHeld(false)}
          >
            {index < steps.length - 1 ? (
              <span
                aria-hidden="true"
                className="absolute -bottom-6 start-[23px] top-12 w-0.5 bg-white/12 lg:bottom-auto lg:start-1/2 lg:top-[23px] lg:h-0.5 lg:w-[calc(100%+24px)]"
              >
                <span
                  className={`absolute inset-0 origin-top bg-gradient-to-b from-lf-rose to-lf-lilac shadow-[0_0_14px_rgba(255,124,192,0.75)] transition-transform ease-out lg:origin-left lg:bg-gradient-to-r rtl:lg:origin-right rtl:lg:bg-gradient-to-l ${
                    passed ? 'scale-100 duration-[900ms]' : 'scale-y-0 duration-300 lg:scale-x-0 lg:scale-y-100'
                  }`}
                />
              </span>
            ) : null}

            <span
              className={`absolute start-0 top-0 z-10 inline-flex size-12 items-center justify-center rounded-full font-lf-title text-[15px] font-bold transition-[color,background-color,box-shadow,scale] duration-500 lg:start-1/2 lg:-translate-x-1/2 rtl:lg:translate-x-1/2 ${
                current
                  ? 'scale-110 lf-bg-gradient text-white shadow-[0_0_0_6px_rgba(229,18,125,0.2),0_12px_30px_-8px_rgba(229,18,125,0.8)]'
                  : passed
                    ? 'bg-white text-lf-ink'
                    : 'bg-lf-night-3 text-white/55 shadow-[inset_0_0_0_1px_rgba(255,255,255,0.16)]'
              }`}
            >
              {current ? (
                <span
                  aria-hidden="true"
                  className="animate-lf-pulse-ring absolute inset-0 rounded-full lf-bg-gradient"
                />
              ) : null}
              <span className="relative">{index + 1}</span>
            </span>

            <div
              className={`h-full rounded-[24px] border p-3 transition-[translate,background-color,border-color,box-shadow] duration-500 sm:grid sm:grid-cols-[minmax(0,280px)_1fr] sm:items-center sm:gap-2 lg:block ${
                current
                  ? 'border-white/25 bg-white/[0.08] shadow-[0_44px_90px_-44px_rgba(229,18,125,0.7)] lg:-translate-y-2'
                  : 'border-white/10 bg-white/[0.035]'
              }`}
            >
              {renderVisual(index, { on, current })}
              <div className="px-3 pb-4 pt-5 sm:py-4 lg:pb-4 lg:pt-5">
                <span className="inline-flex rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 font-lf-title text-[11.5px] font-semibold text-lf-lilac">
                  {item.chip}
                </span>
                <h3 className="mt-3.5 text-[20px] font-semibold text-white">{item.title}</h3>
                <p className="mt-2.5 text-[15px] leading-relaxed text-white/65">{item.text}</p>
                {item.points ? (
                  <ul className="mt-4 space-y-2 border-t border-white/10 pt-4">
                    {item.points.map((point) => (
                      <li key={point} className="flex items-center gap-2 text-[13.5px] text-white/80">
                        <Check className="size-3.5 shrink-0 text-lf-rose" strokeWidth={3} />
                        {point}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
            </div>
          </li>
        );
      })}
    </ol>
  );
}
