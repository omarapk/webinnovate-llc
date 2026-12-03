import {
  Check,
  GripVertical,
  MousePointer2,
  ShieldCheck,
  Sparkles,
  Star,
  Tags,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';

import { leadform } from '@/data/leadform';

import { PlatformMark, ProductThumb, Toggle, type ProductImage } from './parts';

export type StepVisual = (typeof leadform.steps.items)[number]['visual'];

/** `on`: the step is reached. `current`: it is the one playing. */
type VisualProps = { on: boolean; current: boolean };

const PANEL = 'rounded-2xl bg-white p-3 shadow-[0_24px_50px_-22px_rgba(0,0,0,0.75)]';

/* Staggers the way in only: a step that resets goes back at once. */
const after = (on: boolean, ms: number): CSSProperties => ({ transitionDelay: on ? `${ms}ms` : '0ms' });

function InstallVisual({ on, current }: VisualProps) {
  const { name, tag, icon, listing } = leadform;

  return (
    <div className={`relative ${PANEL}`}>
      <div className="flex items-center gap-3">
        <Image src={icon} alt="" width={44} height={44} className="size-11 shrink-0 rounded-xl" />
        <div className="min-w-0">
          <p className="truncate font-lf-title text-[13px] font-semibold text-lf-ink">{name}</p>
          <p className="truncate text-[11px] text-lf-muted">{tag}</p>
        </div>
      </div>
      <div className="mt-2.5 flex items-center justify-between gap-2 text-[11px]">
        <span className="inline-flex items-center gap-1 text-lf-body">
          <Star className="size-3 fill-amber-400 text-amber-400" />
          <span className="font-semibold text-lf-ink">{listing.rating}</span>({listing.reviews})
        </span>
        <span className="truncate rounded-full bg-lf-tint-2 px-2 py-0.5 font-semibold text-lf-violet-deep">
          {listing.price}
        </span>
      </div>
      <div className="relative mt-3 grid h-9 place-items-center overflow-hidden rounded-full bg-lf-ink font-lf-title text-[12px] font-bold text-white">
        <span
          className={`absolute inset-0 bg-lf-ok transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}
          style={after(on, 720)}
        />
        <span
          className={`col-start-1 row-start-1 transition-opacity duration-300 ${on ? 'opacity-0' : 'opacity-100'}`}
          style={after(on, 720)}
        >
          Install
        </span>
        <span
          className={`relative col-start-1 row-start-1 inline-flex items-center gap-1.5 transition-opacity duration-300 ${
            on ? 'opacity-100' : 'opacity-0'
          }`}
          style={after(on, 720)}
        >
          <Check className="size-3.5" strokeWidth={3} />
          Installed
        </span>
      </div>
      {current ? (
        <MousePointer2 className="animate-lf-click absolute bottom-1.5 end-[24%] size-5 fill-lf-ink text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.35)] motion-reduce:hidden" />
      ) : null}
    </div>
  );
}

const FORM_FIELDS = ['Full name', 'Phone number', 'City'];

function BuildVisual({ on }: VisualProps) {
  return (
    <div className={PANEL}>
      <ul className="space-y-1.5">
        {FORM_FIELDS.map((field, index) => (
          <li
            key={field}
            className={`flex h-8 items-center gap-2 rounded-lg border px-2.5 text-[11.5px] font-medium transition-all duration-500 ${
              on
                ? 'border-lf-line bg-white text-lf-ink'
                : '-translate-x-2 border-dashed border-lf-ink/20 text-transparent rtl:translate-x-2'
            }`}
            style={after(on, index * 170)}
          >
            <GripVertical
              className={`size-3.5 shrink-0 transition-colors duration-500 ${on ? 'text-lf-pink' : 'text-lf-ink/20'}`}
              style={after(on, index * 170)}
            />
            {field}
          </li>
        ))}
      </ul>
      <div className="relative mt-2 flex h-9 items-center justify-center overflow-hidden rounded-full bg-lf-smoke-2">
        <span
          className={`absolute inset-0 lf-bg-gradient transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-0'}`}
          style={after(on, 560)}
        />
        <span
          className={`relative inline-flex items-center gap-1.5 whitespace-nowrap font-lf-title text-[10.5px] font-bold transition-colors duration-500 ${
            on ? 'text-white' : 'text-lf-ink/25'
          }`}
          style={after(on, 560)}
        >
          <Truck className="size-3.5" />
          Order Now – Cash on Delivery
        </span>
      </div>
    </div>
  );
}

const SWITCHES: { label: string; icon: LucideIcon }[] = [
  { label: 'Quantity offers', icon: Tags },
  { label: 'Upsells', icon: Sparkles },
  { label: 'OTP verification', icon: ShieldCheck },
];

function SwitchVisual({ on }: VisualProps) {
  return (
    <ul className={`space-y-1.5 ${PANEL}`}>
      {SWITCHES.map(({ label, icon: Icon }, index) => (
        <li
          key={label}
          className={`flex h-10 items-center gap-2.5 rounded-xl border px-2.5 transition-colors duration-500 ${
            on ? 'border-lf-pink/35 bg-lf-tint' : 'border-lf-line bg-white'
          }`}
          style={after(on, index * 260)}
        >
          <span
            className={`inline-flex size-6 shrink-0 items-center justify-center rounded-lg transition-colors duration-500 ${
              on ? 'bg-white text-lf-pink' : 'bg-lf-smoke-2 text-lf-ink/45'
            }`}
            style={after(on, index * 260)}
          >
            <Icon className="size-3.5" strokeWidth={2.2} />
          </span>
          <span className="min-w-0 flex-1 truncate font-lf-title text-[12px] font-semibold text-lf-ink">
            {label}
          </span>
          <Toggle on={on} delay={on ? index * 260 : 0} />
        </li>
      ))}
    </ul>
  );
}

const PRODUCT_IMAGES: Record<string, ProductImage> = { Hoodie: 'hoodie', 'T-Shirt': 'tshirt', Cap: 'cap' };
const DESTINATIONS = ['shopify.svg', 'googlesheets.svg', 'meta.svg', 'tiktok.svg'];

function CollectVisual({ on }: VisualProps) {
  const orders = leadform.sheet.rows.slice(0, 2);

  return (
    <div className={PANEL}>
      <ul className="space-y-1.5">
        {orders.map((order, index) => (
          <li
            key={order.id}
            className={`rounded-xl border px-2 py-1.5 transition-colors duration-500 ${
              on ? 'border-lf-line' : 'border-dashed border-lf-ink/20'
            }`}
            style={after(on, index * 320)}
          >
            <div
              className={`flex items-center gap-2 transition-all duration-500 ${
                on ? 'opacity-100' : '-translate-y-1.5 opacity-0'
              }`}
              style={after(on, index * 320)}
            >
              <ProductThumb
                name={PRODUCT_IMAGES[order.product]}
                className="size-8 rounded-lg border border-lf-line"
                sizes="32px"
              />
              <span className="min-w-0 flex-1">
                <span className="block truncate font-lf-title text-[11.5px] font-semibold text-lf-ink">
                  {order.product}
                </span>
                <span className="block truncate text-[10.5px] text-lf-muted">Order {order.id}</span>
              </span>
              <span className="font-lf-title text-[11px] font-bold text-lf-ink">{order.total}</span>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-2.5 flex items-center gap-2 border-t border-lf-line pt-2.5">
        <span className="font-lf-title text-[10.5px] font-semibold text-lf-muted">Sent to</span>
        {DESTINATIONS.map((brand, index) => (
          <span
            key={brand}
            className={`inline-flex transition-all duration-500 ${on ? 'opacity-100' : 'opacity-30 grayscale'}`}
            style={after(on, 640 + index * 150)}
          >
            <PlatformMark brand={brand} className="size-[18px]" />
          </span>
        ))}
      </div>
    </div>
  );
}

const VISUALS: Record<StepVisual, (props: VisualProps) => ReactNode> = {
  install: InstallVisual,
  build: BuildVisual,
  switch: SwitchVisual,
  collect: CollectVisual,
};

const POSE = {
  idle: 'rotateX(14deg) rotateY(-16deg) scale(0.92)',
  on: 'rotateX(6deg) rotateY(-8deg) scale(0.97)',
  current: 'rotateX(0deg) rotateY(0deg) scale(1.03)',
};

/** Miniature of what a step looks like in the app. It lies tilted until its step plays, then faces the visitor. */
export function StepVisualTile({ visual, on, current }: VisualProps & { visual: StepVisual }) {
  const Visual = VISUALS[visual];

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
        <Visual on={on} current={current} />
      </div>
    </div>
  );
}
