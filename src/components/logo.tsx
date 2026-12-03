import Image from 'next/image';
import Link from 'next/link';

import { site } from '@/data/site';

const SRC = '/assets/images/brand/webinnovate';

/**
 * The WebInnovate logo. `onDark` swaps the indigo wordmark for the white one;
 * both are stacked so the header can cross-fade between them as it turns solid.
 * Served as-is: the optimizer's lossy WebP pass leaves visible artefacts on the
 * wordmark's thin strokes, and both PNGs are pre-quantised to ~15 kB.
 */
export function Logo({
  className = '',
  onDark = false,
  onClick,
}: {
  className?: string;
  onDark?: boolean;
  onClick?: () => void;
}) {
  return (
    <Link
      href="/"
      onClick={onClick}
      className={`relative inline-flex items-center ${className}`}
      aria-label={`${site.brand} home`}
    >
      <Image
        src={`${SRC}/logo.png`}
        alt={site.company}
        width={991}
        height={228}
        priority
        unoptimized
        className={`h-9 w-auto transition-opacity duration-300 ${onDark ? 'opacity-0' : 'opacity-100'}`}
      />
      <Image
        src={`${SRC}/logo-light.png`}
        alt=""
        aria-hidden="true"
        width={991}
        height={228}
        priority
        unoptimized
        className={`absolute inset-0 h-9 w-auto transition-opacity duration-300 ${
          onDark ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </Link>
  );
}
