import { leadform } from '@/data/leadform';

import { PlatformMark } from './mocks/parts';

type Item = (typeof leadform.integrations.items)[number];

function Chip({ item, hidden }: { item: Item; hidden: boolean }) {
  return (
    <li
      aria-hidden={hidden || undefined}
      className="inline-flex h-11 shrink-0 items-center gap-2.5 rounded-full border border-lf-line bg-white px-4 font-lf-title text-[13.5px] font-semibold text-lf-ink shadow-[0_1px_2px_rgba(22,11,48,0.04)]"
    >
      <PlatformMark name={item.name} brand={item.brand} className="size-5" />
      {item.name}
    </li>
  );
}

/* Two identical tracks side by side, each sliding by its own width. A single
   doubled track is wide enough, at 3× on a phone, to exceed a mobile GPU's
   texture size, and WebKit then stops animating it. Pure CSS on purpose. */
export function LogoStrip() {
  const { label, items } = leadform.integrations;

  return (
    <div className="border-b border-lf-line bg-white py-8">
      <div className="lf-container">
        <p className="text-center font-lf-title text-[12px] font-bold uppercase tracking-[0.14em] text-lf-muted">
          {label}
        </p>
        <div className="lf-marquee lf-mask-fade-x mt-5 overflow-hidden">
          <div className="flex w-max">
            <ul className="lf-marquee-track flex shrink-0 items-center gap-3 pe-3">
              {items.map((item) => (
                <Chip key={item.name} item={item} hidden={false} />
              ))}
            </ul>
            <ul className="lf-marquee-track flex shrink-0 items-center gap-3 pe-3" aria-hidden="true">
              {items.map((item) => (
                <Chip key={item.name} item={item} hidden />
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
