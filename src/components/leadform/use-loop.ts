'use client';

import { useInView } from 'motion/react';
import { useEffect, useState, type RefObject } from 'react';

/** A counter that advances every `ms` while the element is on screen. */
export function useLoop(ref: RefObject<HTMLElement | null>, ms: number) {
  const inView = useInView(ref, { amount: 0.2 });
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const timer = setInterval(() => setTick((value) => value + 1), ms);
    return () => clearInterval(timer);
  }, [inView, ms]);

  return tick;
}
