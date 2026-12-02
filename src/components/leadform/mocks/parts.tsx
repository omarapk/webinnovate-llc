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

/** Decorative switch; `dark` is for use on the night bands. */
export function Toggle({ on, dark = false }: { on: boolean; dark?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`relative inline-flex h-[18px] w-8 shrink-0 rounded-full transition-colors duration-500 ${
        on ? 'lf-bg-gradient' : dark ? 'bg-white/15' : 'bg-lf-ink/15'
      }`}
    >
      <span
        className={`absolute top-[2px] size-[14px] rounded-full bg-white shadow-sm transition-all duration-500 ${
          on ? 'start-[16px]' : 'start-[2px]'
        }`}
      />
    </span>
  );
}

/** Third-party logo from `public/assets/images/brands`, or a monogram when we ship none. */
export function PlatformMark({
  name,
  brand,
  className = 'size-4',
}: {
  name: string;
  brand: string | null;
  className?: string;
}) {
  if (!brand) {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex items-center justify-center rounded-[5px] bg-lf-ink font-lf-title text-[9px] font-bold text-white ${className}`}
      >
        {name.charAt(0)}
      </span>
    );
  }

  return (
    <Image
      src={`/assets/images/brands/${brand}.svg`}
      alt=""
      aria-hidden="true"
      width={20}
      height={20}
      unoptimized
      className={className}
    />
  );
}
