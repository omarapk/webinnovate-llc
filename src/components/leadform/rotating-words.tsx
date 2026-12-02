'use client';

import { useEffect, useState } from 'react';

/** Cycles through a few endings of a headline; every word keeps its slot so nothing shifts. */
export function RotatingWords({
  words,
  wordClassName = '',
}: {
  words: readonly string[];
  wordClassName?: string;
}) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (words.length < 2) return;
    const timer = setInterval(() => setActive((value) => (value + 1) % words.length), 2800);
    return () => clearInterval(timer);
  }, [words.length]);

  // The trailing space collapses at the end of its line; it only keeps the words apart in the page's text.
  return (
    <span className="inline-grid align-bottom">
      {words.map((word, index) => (
        <span
          key={word}
          aria-hidden={index !== active}
          className={`col-start-1 row-start-1 whitespace-nowrap pb-[0.12em] transition-all duration-500 ease-out ${wordClassName} ${
            index === active
              ? 'translate-y-0 opacity-100'
              : 'translate-y-3 opacity-0 motion-reduce:translate-y-0'
          }`}
        >
          {word}{' '}
        </span>
      ))}
    </span>
  );
}
