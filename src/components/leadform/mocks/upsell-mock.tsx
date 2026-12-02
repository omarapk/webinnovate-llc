'use client';

import { ArrowDown, Check, Lock, MousePointerClick, ShieldCheck, SquareCheck, type LucideIcon } from 'lucide-react';
import { useRef } from 'react';

import { leadform } from '@/data/leadform';

import { Layer, Scene3D } from '../scene-3d';
import { useLoop } from '../use-loop';
import { ProductThumb, type ProductImage } from './parts';

/*
| One order, played in eight beats:
| 0 form at rest · 1 one-tick upsell ticked · 2 order travels to the popup ·
| 3 on-click upsell shown · 4 declined · 5 travels on · 6 downsell shown ·
| 7 downsell accepted.
*/
const BEATS = 8;

function Stage({
  icon: Icon,
  label,
  active,
  children,
}: {
  icon: LucideIcon;
  label: string;
  active: boolean;
  children: React.ReactNode;
}) {
  return (
    <div className="min-w-0">
      <div
        className={`mb-2.5 inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 font-lf-title text-[10.5px] font-bold transition-colors duration-500 ${
          active ? 'lf-bg-gradient text-white' : 'bg-lf-smoke-2 text-lf-ink/70'
        }`}
      >
        <Icon className="size-3" />
        {label}
      </div>
      <div
        className={`rounded-2xl border bg-white p-3 transition-all duration-500 ${
          active
            ? 'border-lf-pink/60 shadow-[0_18px_40px_-18px_rgba(229,18,125,0.7)]'
            : 'border-lf-line shadow-[0_1px_2px_rgba(22,11,48,0.04)]'
        }`}
      >
        {children}
      </div>
    </div>
  );
}

function Track({ active, label }: { active: boolean; label?: string }) {
  return (
    <div className="relative flex items-center justify-center py-1 sm:self-center sm:py-0" aria-hidden="true">
      {label ? (
        <span className="absolute -top-1 start-1/2 hidden -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-full bg-lf-pink px-2 py-[3px] font-lf-title text-[9px] font-bold leading-none text-white sm:block rtl:translate-x-1/2">
          {label}
        </span>
      ) : null}
      <div className="relative h-px w-8 rotate-90 bg-lf-line [--lf-travel:22px] sm:w-6 sm:rotate-0 sm:[--lf-travel:16px]">
        <span
          className={`absolute -top-[5px] start-0 size-[11px] rounded-full lf-bg-gradient shadow-[0_0_12px_rgba(229,18,125,0.9)] ${
            active ? 'animate-lf-travel' : 'opacity-0'
          }`}
        />
      </div>
    </div>
  );
}

function Offer({
  image,
  title,
  price,
  was,
}: {
  image: ProductImage;
  title: string;
  price: string;
  was: string;
}) {
  return (
    <>
      <div className="flex justify-center">
        <ProductThumb name={image} className="size-[84px] rounded-2xl" sizes="170px" />
      </div>
      <div className="mt-2 font-lf-title text-[11.5px] font-bold leading-tight text-lf-ink">{title}</div>
      <div className="mt-1 leading-none">
        <span className="font-lf-title text-[14px] font-bold text-lf-ink">{price}</span>
        <span className="ms-1.5 text-[10px] text-lf-muted line-through">{was}</span>
      </div>
    </>
  );
}

/** The three upsell moments, played in order on one sample order. */
export function UpsellMock() {
  const ref = useRef<HTMLDivElement>(null);
  const beat = useLoop(ref, 1000) % BEATS;
  const { product, crossSell } = leadform.demo;
  const ticked = beat >= 1;
  const declined = beat >= 4;
  const accepted = beat === 7;

  return (
    <Scene3D baseX={6} baseY={-11} className="py-6 lg:py-8">
      <div
        ref={ref}
        role="img"
        aria-label="Upsell flow: an extra offer ticked in the order form, a special offer in a popup after the order, then an alternative deal when the offer is declined"
        className="lf-card relative !rounded-[28px] p-5 sm:p-6"
      >
        <div
          className="grid items-start gap-2 sm:grid-cols-[1fr_24px_1fr_24px_1fr]"
          aria-hidden="true"
        >
          <Stage icon={SquareCheck} label="One-tick upsell" active={beat <= 1}>
            <div className="flex items-center gap-2">
              <ProductThumb name="hoodie" className="size-9 rounded-lg" sizes="72px" />
              <span className="min-w-0 leading-tight">
                <span className="block truncate font-lf-title text-[11px] font-semibold text-lf-ink">
                  {product.name}
                </span>
                <span className="font-lf-title text-[11.5px] font-bold text-lf-ink">{product.price}</span>
              </span>
            </div>
            <div
              className={`mt-2.5 flex items-center gap-1.5 rounded-xl border px-2 py-2 transition-colors duration-500 ${
                ticked ? 'border-lf-pink bg-lf-tint' : 'border-lf-line'
              }`}
            >
              <ShieldCheck className="size-4 shrink-0 text-lf-pink" />
              <span className="min-w-0 flex-1 text-[10px] font-semibold leading-tight text-lf-ink">
                Add Shipping Protection
                <span className="mt-0.5 block w-fit rounded-full bg-[#f97316] px-1.5 py-px text-[9px] font-bold text-white">
                  + $5.00
                </span>
              </span>
              <span
                className={`inline-flex size-4 shrink-0 items-center justify-center rounded-[5px] border transition-colors duration-300 ${
                  ticked ? 'border-transparent lf-bg-gradient text-white' : 'border-lf-ink/30'
                }`}
              >
                {ticked ? <Check className="size-3" strokeWidth={3.5} /> : null}
              </span>
            </div>
            <div className="mt-2.5 flex h-8 items-center justify-center gap-1.5 rounded-full lf-bg-gradient font-lf-title text-[10.5px] font-bold text-white">
              <Lock className="size-3" />
              Complete Order
            </div>
          </Stage>

          <Track active={beat === 2} />

          <Layer z={45}>
            <Stage icon={MousePointerClick} label="On-click upsell" active={beat === 3 || beat === 4}>
              <Offer image="tshirt" title="Special Offer for You!" price="$19.99" was="$24.99" />
              <div className="mt-2.5 flex h-7 items-center justify-center rounded-full lf-bg-gradient font-lf-title text-[10px] font-bold text-white">
                Yes, Add to Order
              </div>
              <div
                className={`mt-1.5 flex h-7 items-center justify-center rounded-full border font-lf-title text-[10px] font-bold transition-colors duration-300 ${
                  declined ? 'border-lf-ink bg-lf-ink text-white' : 'border-lf-ink/30 text-lf-ink'
                }`}
              >
                No, thanks
              </div>
            </Stage>
          </Layer>

          <Track active={beat === 5} label="If declined" />

          <Stage icon={ArrowDown} label="Downsell" active={beat >= 6}>
            <Offer image="cap" title="Wait! Special offer just for you" price={crossSell.price} was={crossSell.was} />
            <div
              className={`mt-2.5 flex h-7 items-center justify-center gap-1 rounded-full font-lf-title text-[10px] font-bold text-white transition-colors duration-500 ${
                accepted ? 'bg-lf-ok' : 'lf-bg-gradient'
              }`}
            >
              {accepted ? <Check className="size-3" strokeWidth={3.5} /> : null}
              {accepted ? 'Added to order' : 'Yes, Add to Order'}
            </div>
            <div className="mt-1.5 flex h-7 items-center justify-center rounded-full border border-lf-ink/30 font-lf-title text-[10px] font-bold text-lf-ink">
              No, thanks
            </div>
          </Stage>
        </div>
      </div>
    </Scene3D>
  );
}
