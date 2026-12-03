import { Plug } from 'lucide-react';
import Image from 'next/image';

export type ProductImage = 'hoodie' | 'tshirt' | 'cap' | 'beanie';

/** Product photo cut from the listing visuals, on a white tile. */
export function ProductThumb({
  name,
  className = '',
  sizes = '96px',
}: {
  name: ProductImage;
  className?: string;
  sizes?: string;
}) {
  return (
    <span className={`relative inline-flex shrink-0 overflow-hidden bg-white ${className}`}>
      <Image
        src={`/assets/images/leadform/${name}.jpg`}
        alt=""
        fill
        sizes={sizes}
        className="object-cover"
      />
    </span>
  );
}

/** Decorative switch; `dark` is for use on the night bands, `delay` staggers a group. */
export function Toggle({ on, dark = false, delay = 0 }: { on: boolean; dark?: boolean; delay?: number }) {
  const style = delay ? { transitionDelay: `${delay}ms` } : undefined;

  return (
    <span
      aria-hidden="true"
      style={style}
      className={`relative inline-flex h-[18px] w-8 shrink-0 rounded-full transition-colors duration-500 ${
        on ? 'lf-bg-gradient' : dark ? 'bg-white/15' : 'bg-lf-ink/15'
      }`}
    >
      <span
        style={style}
        className={`absolute top-[2px] size-[14px] rounded-full bg-white shadow-sm transition-all duration-500 ${
          on ? 'start-[16px]' : 'start-[2px]'
        }`}
      />
    </span>
  );
}

/**
 * Third-party logo. `brand` is a file name in `public/assets/images/brands`
 * or an absolute path; without one, a neutral plug tile stands in rather
 * than a made-up mark.
 */
export function PlatformMark({
  brand,
  className = 'size-4',
}: {
  brand: string | null;
  className?: string;
}) {
  if (!brand) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-[6px] bg-lf-tint-2 text-lf-violet-deep ${className}`}
      >
        <Plug className="size-[62%]" strokeWidth={2.2} />
      </span>
    );
  }

  const local = brand.startsWith('/');

  return (
    <Image
      src={local ? brand : `/assets/images/brands/${brand}`}
      alt=""
      aria-hidden="true"
      width={40}
      height={40}
      unoptimized={!local}
      className={`object-contain ${local ? 'rounded-[6px]' : ''} ${className}`}
    />
  );
}
