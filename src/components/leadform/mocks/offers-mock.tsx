'use client';

import { Check, Gift, Layers, Package, Percent, Plus, Truck, type LucideIcon } from 'lucide-react';
import { useRef } from 'react';

import { leadform } from '@/data/leadform';

import { Layer, Scene3D } from '../scene-3d';
import { useLoop } from '../use-loop';
import { ProductThumb } from './parts';

const REWARD_ICONS: LucideIcon[] = [Truck, Percent, Gift];

function Heading({ icon: Icon, title, text }: { icon: LucideIcon; title: string; text: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="lf-icon-tile !size-10 !rounded-xl">
        <Icon className="size-5" />
      </span>
      <div className="leading-tight">
        <div className="font-lf-title text-[15px] font-bold text-lf-ink">{title}</div>
        <div className="text-[12px] text-lf-muted">{text}</div>
      </div>
    </div>
  );
}

/** Picking a bigger quantity offer fills the add-to-unlock bar and lights the next reward. */
export function OffersMock() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useLoop(ref, 1900);
  const { offers, rewards, crossSell } = leadform.demo;
  const selected = tick % offers.length;
  const added = selected === offers.length - 1;

  return (
    <Scene3D baseX={6} baseY={11} glow="rgba(124,58,237,0.22)" className="py-6 lg:py-8">
      <div
        ref={ref}
        role="img"
        aria-label="Quantity offers with a saving on each tier, an add-to-unlock progress bar with three rewards, a bundle of two products and a frequently bought together offer"
        className="lf-card relative !rounded-[28px] p-5 sm:p-6"
      >
        <div className="grid items-center gap-5 sm:grid-cols-[1fr_204px]" aria-hidden="true">
          <div className="min-w-0">
            <Heading icon={Layers} title="Quantity Offers" text="Offer more, sell more" />
            <ul className="mt-4 space-y-2">
              {offers.map((offer, index) => {
                const on = index === selected;
                return (
                  <li
                    key={offer.units}
                    className={`relative flex items-center gap-2.5 rounded-2xl border px-3.5 py-2.5 transition-all duration-500 ${
                      on
                        ? 'border-lf-pink bg-lf-tint shadow-[0_10px_24px_-14px_rgba(229,18,125,0.8)]'
                        : 'border-lf-line bg-white'
                    }`}
                  >
                    <span
                      className={`inline-flex size-4 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                        on ? 'border-lf-pink' : 'border-lf-ink/25'
                      }`}
                    >
                      <span
                        className={`size-2 rounded-full bg-lf-pink transition-opacity duration-500 ${
                          on ? 'opacity-100' : 'opacity-0'
                        }`}
                      />
                    </span>
                    <span className="flex-1 font-lf-title text-[13.5px] font-semibold text-lf-ink">
                      {offer.units}
                    </span>
                    <span className="font-lf-title text-[13.5px] font-bold text-lf-ink">{offer.price}</span>
                    {offer.save ? (
                      <span className="rounded-full lf-bg-gradient px-2 py-1 font-lf-title text-[10px] font-bold leading-none text-white">
                        {offer.save}
                      </span>
                    ) : null}
                    {offer.popular ? (
                      <span className="absolute -top-2 start-1/2 -translate-x-1/2 rounded-full bg-lf-pink px-2 py-[3px] font-lf-title text-[9px] font-bold leading-none text-white rtl:translate-x-1/2">
                        Most Popular
                      </span>
                    ) : null}
                  </li>
                );
              })}
            </ul>

            <div className="mt-5 border-t border-lf-line pt-5">
              <Heading icon={Gift} title="Add to Unlock" text="Add more to your order and unlock a reward." />
              <div className="mt-4 h-2.5 overflow-hidden rounded-full bg-lf-smoke-2">
                <span
                  className="block h-full rounded-full lf-bg-gradient transition-all duration-700 ease-out"
                  style={{ width: `${((selected + 1) / rewards.length) * 100}%` }}
                />
              </div>
              <ul className="mt-3 grid grid-cols-3 gap-2">
                {rewards.map((reward, index) => {
                  const Icon = REWARD_ICONS[index];
                  const on = index <= selected;
                  return (
                    <li
                      key={reward}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-1.5 py-2 text-center font-lf-title text-[10.5px] font-semibold leading-tight transition-colors duration-500 ${
                        on
                          ? 'border-lf-violet/40 bg-lf-tint-2 text-lf-violet-deep'
                          : 'border-lf-line bg-white text-lf-muted'
                      }`}
                    >
                      {on ? <Check className="size-3 shrink-0" strokeWidth={3} /> : <Icon className="size-3 shrink-0" />}
                      {reward}
                    </li>
                  );
                })}
              </ul>
            </div>
          </div>

          <Layer z={55} className="space-y-3">
            <div className="rounded-3xl border border-lf-line bg-white p-3.5 shadow-[0_30px_60px_-24px_rgba(22,11,48,0.5)]">
              <div className="flex items-center gap-2">
                <span className="lf-icon-tile !size-8 !rounded-[10px]">
                  <Package className="size-4" />
                </span>
                <div className="leading-tight">
                  <div className="font-lf-title text-[13px] font-bold text-lf-ink">Bundle</div>
                  <div className="text-[10px] text-lf-muted">Mix &amp; match in one offer</div>
                </div>
              </div>
              <div className="mt-3 flex items-center justify-center gap-1.5">
                <ProductThumb name="hoodie" className="size-[68px] rounded-2xl border border-lf-line" sizes="140px" />
                <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full lf-bg-gradient text-white">
                  <Plus className="size-3.5" strokeWidth={3} />
                </span>
                <ProductThumb name="beanie" className="size-[68px] rounded-2xl border border-lf-line" sizes="140px" />
              </div>
              <div className="mt-3 flex items-center justify-between">
                <span className="leading-none">
                  <span className="font-lf-title text-[16px] font-bold text-lf-ink">$149.99</span>
                  <span className="ms-1.5 text-[11px] text-lf-muted line-through">$199.99</span>
                </span>
                <span className="rounded-full lf-bg-gradient px-2 py-1 font-lf-title text-[10px] font-bold leading-none text-white">
                  Save 25%
                </span>
              </div>
            </div>

            <div className="rounded-3xl border border-lf-line bg-white p-3 shadow-[0_30px_60px_-24px_rgba(22,11,48,0.5)]">
              <div className="font-lf-title text-[11px] font-semibold text-lf-violet-deep">
                Frequently Bought Together
              </div>
              <div className="mt-2 flex items-center gap-2.5">
                <ProductThumb name="cap" className="size-10 rounded-xl border border-lf-line" sizes="80px" />
                <span className="flex-1 leading-tight">
                  <span className="block font-lf-title text-[12px] font-semibold text-lf-ink">{crossSell.name}</span>
                  <span className="font-lf-title text-[12px] font-bold text-lf-pink">{crossSell.price}</span>{' '}
                  <span className="text-[9.5px] text-lf-muted line-through">{crossSell.was}</span>
                </span>
                <span
                  className={`inline-flex h-7 items-center gap-1 rounded-full px-2.5 font-lf-title text-[10.5px] font-bold text-white transition-colors duration-500 ${
                    added ? 'bg-lf-ok' : 'bg-lf-violet'
                  }`}
                >
                  {added ? <Check className="size-3" strokeWidth={3} /> : <Plus className="size-3" strokeWidth={3} />}
                  {added ? 'Added' : 'Add'}
                </span>
              </div>
            </div>
          </Layer>
        </div>
      </div>
    </Scene3D>
  );
}
