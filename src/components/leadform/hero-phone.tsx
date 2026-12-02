'use client';

import {
  Building2,
  Check,
  ChevronDown,
  Gift,
  Lock,
  MapPin,
  Percent,
  Phone,
  Plus,
  ShieldCheck,
  Truck,
  User,
  Zap,
  type LucideIcon,
} from 'lucide-react';
import { useRef } from 'react';

import { leadform } from '@/data/leadform';

import { PlatformMark, ProductThumb } from './mocks/parts';
import { Layer, SCENE_TRANSFORM } from './scene-3d';
import { Tilt3D } from './tilt-3d';
import { useLoop } from './use-loop';

const REWARD_ICONS: LucideIcon[] = [Truck, Percent, Gift];

function Field({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="flex h-7 items-center gap-1.5 rounded-lg border border-lf-line bg-lf-smoke px-2 text-[9.5px] text-lf-muted">
      <Icon className="size-3 text-lf-ink/70" />
      {label}
    </div>
  );
}

function Select({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <div className="flex h-7 items-center gap-1.5 rounded-lg border border-lf-line bg-lf-smoke px-2 text-[9.5px] text-lf-muted">
      <Icon className="size-3 text-lf-ink/70" />
      <span className="flex-1">{label}</span>
      <ChevronDown className="size-3" />
    </div>
  );
}

function Radio({ on }: { on: boolean }) {
  return (
    <span
      className={`inline-flex size-3.5 shrink-0 items-center justify-center rounded-full border transition-colors duration-500 ${
        on ? 'border-lf-pink' : 'border-lf-ink/25'
      }`}
    >
      <span
        className={`size-2 rounded-full lf-bg-gradient transition-opacity duration-500 ${
          on ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </span>
  );
}

/** The order form as the customer sees it; the selected quantity offer cycles on its own. */
function Screen({ selected }: { selected: number }) {
  const { product, offers } = leadform.demo;

  return (
    <div className="relative px-3 pb-3.5 pt-2.5 text-lf-ink">
      <div className="flex items-center justify-between px-2 text-[10px] font-semibold">
        <span>9:41</span>
        <span className="h-[18px] w-[70px] rounded-full bg-lf-ink" />
        <span className="flex items-end gap-[2px]">
          <span className="h-1 w-[3px] rounded-sm bg-lf-ink" />
          <span className="h-1.5 w-[3px] rounded-sm bg-lf-ink" />
          <span className="h-2 w-[3px] rounded-sm bg-lf-ink" />
          <span className="ms-1 h-2 w-4 rounded-[3px] border border-lf-ink/70 p-px">
            <span className="block h-full w-3/4 rounded-[1px] bg-lf-ink" />
          </span>
        </span>
      </div>

      <div className="mt-3 flex items-center gap-2 rounded-xl border border-lf-line px-2 py-1.5">
        <ProductThumb name="hoodie" className="size-9 rounded-lg" sizes="72px" />
        <span className="min-w-0 flex-1 leading-tight">
          <span className="block truncate font-lf-title text-[11px] font-semibold">{product.name}</span>
          <span className="block text-[9px] text-lf-muted">{product.note}</span>
        </span>
        <span className="font-lf-title text-[12px] font-bold">{product.price}</span>
      </div>

      <ul className="mt-2.5 space-y-1.5">
        {offers.map((offer, index) => {
          const on = index === selected;
          return (
            <li
              key={offer.units}
              className={`relative flex items-center gap-2 rounded-xl border px-2.5 py-[7px] transition-colors duration-500 ${
                on ? 'border-lf-pink bg-lf-tint' : 'border-lf-line bg-white'
              }`}
            >
              <Radio on={on} />
              <span className="flex flex-1 items-center gap-1.5">
                <span className="font-lf-title text-[11px] font-semibold">{offer.units}</span>
                {offer.save ? (
                  <span className="rounded-full lf-bg-gradient px-1.5 py-[2px] text-[8px] font-bold leading-none text-white">
                    {offer.save}
                  </span>
                ) : null}
              </span>
              <span className="text-end leading-none">
                <span className="block font-lf-title text-[11.5px] font-bold text-lf-pink">{offer.price}</span>
                {offer.was ? (
                  <span className="mt-0.5 block text-[8.5px] text-lf-muted line-through">{offer.was}</span>
                ) : null}
              </span>
              {offer.popular ? (
                <span className="absolute -top-[7px] end-3 rounded-full bg-lf-pink px-1.5 py-[2px] text-[7.5px] font-bold leading-none text-white">
                  Most Popular
                </span>
              ) : null}
            </li>
          );
        })}
      </ul>

      <div className="mt-2.5 space-y-1.5">
        <Field icon={User} label="Enter your full name" />
        <Field icon={Phone} label="Enter your phone number" />
        <div className="grid grid-cols-2 gap-1.5">
          <Select icon={MapPin} label="Province" />
          <Select icon={Building2} label="City" />
        </div>
      </div>

      <div className="mt-1.5 flex items-center gap-1.5 rounded-lg border border-lf-line px-2 py-1.5 text-[9px] leading-tight">
        <span className="size-3 shrink-0 rounded-[3px] border border-lf-ink/30" />
        <ShieldCheck className="size-3.5 shrink-0 text-lf-pink" />
        <span>
          <span className="font-semibold">Add Shipping Protection</span>
          <span className="text-lf-muted"> for only $0.99</span>
        </span>
      </div>

      <div className="mt-1.5 flex items-center gap-1.5 rounded-lg border border-lf-pink/60 bg-lf-tint px-2 py-1.5 text-[9.5px] font-semibold">
        <Radio on />
        <Truck className="size-3.5 text-lf-pink" />
        Order Now – Cash on Delivery
      </div>

      <div className="mt-2 flex h-9 items-center justify-center gap-1.5 rounded-full lf-bg-gradient font-lf-title text-[11.5px] font-bold text-white shadow-[0_10px_20px_-8px_rgba(182,31,196,0.8)]">
        <Lock className="size-3.5" />
        Complete Order
        <span key={selected} className="animate-lf-pop opacity-90">
          · {offers[selected].price}
        </span>
      </div>
    </div>
  );
}

function FloatCard({
  className = '',
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`rounded-2xl border border-white/70 bg-white/95 text-lf-ink shadow-[0_30px_60px_-20px_rgba(10,4,30,0.75)] backdrop-blur ${className}`}
    >
      {children}
    </div>
  );
}

function Chip({ icon: Icon, label }: { icon: LucideIcon; label: string }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-lf-night-3/90 px-3 py-1.5 font-lf-title text-[11.5px] font-semibold text-white shadow-[0_18px_40px_-16px_rgba(0,0,0,0.8)] backdrop-blur">
      <Icon className="size-3.5 text-lf-rose" />
      {label}
    </span>
  );
}

/**
 * Hero visual: the order form on a phone, tilted in perspective, with the
 * offers it drives floating on their own depth planes. Selecting a bigger
 * quantity offer unlocks the next reward, as it does in the real form.
 */
export function HeroPhone() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useLoop(ref, 2600);
  const { offers, rewards, crossSell } = leadform.demo;
  const selected = tick % offers.length;
  const cycle = Math.floor(tick / offers.length);
  const orderId = 10524 + (cycle % 6);
  const added = selected === offers.length - 1;

  return (
    <Tilt3D className="relative mx-auto w-full max-w-[600px] py-10 lg:max-w-none">
      <div
        ref={ref}
        role="img"
        aria-label="LeadForm order form on a phone: quantity offers, customer fields and a cash on delivery button, with add-to-unlock rewards, a frequently bought together offer, phone verification and Google Sheets sync around it"
        className="lf-scene relative [--base-x:6deg] [--base-y:-10deg] will-change-transform lg:[--base-x:8deg] lg:[--base-y:-17deg]"
        style={{ transform: SCENE_TRANSFORM }}
      >
        <div className="lf-scene [@media(hover:none)]:animate-lf-idle" aria-hidden="true">
          <div
            className="absolute -inset-10 rounded-[56px] bg-[radial-gradient(55%_55%_at_55%_45%,rgba(229,18,125,0.38),rgba(124,58,237,0.16)_45%,transparent_72%)] blur-2xl"
            style={{ transform: 'translateZ(-140px)' }}
          />
          <div
            className="absolute inset-x-16 -bottom-12 h-24 rounded-[50%] bg-black/70 blur-2xl"
            style={{ transform: 'translateZ(-90px) rotateX(70deg)' }}
          />

          <div className="relative mx-auto w-[272px] rounded-[46px] bg-[linear-gradient(145deg,#e6d6ff,#8b5cf6_32%,#4c1d95_62%,#d8b4fe)] p-[5px] shadow-[0_50px_100px_-30px_rgba(0,0,0,0.85),0_0_60px_-10px_rgba(229,18,125,0.35)] sm:w-[292px]">
            <div className="relative overflow-hidden rounded-[41px] bg-white">
              <Screen selected={selected} />
              <div className="pointer-events-none absolute inset-y-0 start-0 w-1/3 animate-lf-sheen bg-gradient-to-r from-transparent via-white/50 to-transparent" />
            </div>
          </div>

          <Layer
            z={100}
            className="absolute -start-2 top-[11%] hidden sm:block lg:hidden xl:-start-10 xl:block"
          >
            <FloatCard className="w-[204px] animate-lf-float p-3.5">
              <p className="font-lf-title text-[11.5px] font-semibold leading-snug">
                Add 1 more item to unlock rewards
              </p>
              <div className="relative mt-3 flex justify-between">
                <span className="absolute inset-x-4 top-[11px] h-[3px] rounded-full bg-lf-smoke-2" />
                <span
                  className="absolute start-4 top-[11px] h-[3px] rounded-full lf-bg-gradient transition-all duration-700"
                  style={{ width: `calc((100% - 2rem) * ${selected / (rewards.length - 1)})` }}
                />
                {rewards.map((reward, index) => {
                  const Icon = REWARD_ICONS[index];
                  const on = index <= selected;
                  return (
                    <span key={reward} className="relative flex w-14 flex-col items-center gap-1.5">
                      <span
                        className={`inline-flex size-6 items-center justify-center rounded-full border-2 transition-colors duration-500 ${
                          on
                            ? 'border-transparent lf-bg-gradient text-white'
                            : 'border-lf-line bg-white text-lf-muted'
                        }`}
                      >
                        {on ? <Check className="size-3" strokeWidth={3} /> : <Icon className="size-3" />}
                      </span>
                      <span className="text-center font-lf-title text-[9px] font-semibold leading-tight">
                        {reward}
                      </span>
                    </span>
                  );
                })}
              </div>
            </FloatCard>
          </Layer>

          <Layer
            z={140}
            className="absolute -start-1 bottom-[12%] hidden sm:block lg:hidden xl:-start-6 xl:block"
          >
            <FloatCard className="w-[196px] animate-lf-float-delayed p-3">
              <p className="font-lf-title text-[11px] font-semibold text-lf-violet-deep">
                Frequently Bought Together
              </p>
              <div className="mt-2 flex items-center gap-2.5">
                <ProductThumb name="cap" className="size-10 rounded-xl border border-lf-line" sizes="80px" />
                <span className="flex-1 leading-tight">
                  <span className="block font-lf-title text-[12px] font-semibold">{crossSell.name}</span>
                  <span className="font-lf-title text-[12px] font-bold text-lf-pink">{crossSell.price}</span>{' '}
                  <span className="text-[9.5px] text-lf-muted line-through">{crossSell.was}</span>
                </span>
                <span
                  className={`inline-flex size-7 items-center justify-center rounded-full text-white transition-colors duration-500 ${
                    added ? 'bg-lf-ok' : 'lf-bg-gradient'
                  }`}
                >
                  {added ? <Check className="size-3.5" strokeWidth={3} /> : <Plus className="size-3.5" strokeWidth={3} />}
                </span>
              </div>
            </FloatCard>
          </Layer>

          <Layer z={120} className="absolute -end-1 -top-6 scale-[0.86] sm:end-0 sm:top-[5%] sm:scale-100 xl:-end-8">
            <div className="flex animate-lf-float-delayed items-center gap-3 rounded-2xl border border-white/15 bg-lf-night-3/90 px-4 py-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur">
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-lf-ok/15 text-[#4ade80]">
                <ShieldCheck className="size-[18px]" />
              </span>
              <div className="leading-tight">
                <div className="text-[10.5px] font-semibold uppercase tracking-wider text-white/50">
                  OTP verification
                </div>
                <div className="font-lf-title text-[13.5px] font-semibold text-white">Phone verified</div>
              </div>
            </div>
          </Layer>

          <Layer z={160} className="absolute -bottom-9 -end-2 scale-[0.86] sm:-bottom-10 sm:end-2 sm:scale-100 xl:-end-10">
            <div className="flex animate-lf-float items-center gap-3 rounded-full border border-lf-lilac/30 bg-lf-night-3/90 py-2 pe-4 ps-2 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8),0_0_30px_-8px_rgba(201,173,255,0.5)] backdrop-blur [animation-duration:6s]">
              <span className="relative inline-flex size-9 items-center justify-center rounded-full bg-white">
                <span className="absolute inset-0 animate-lf-pulse-ring rounded-full border-2 border-lf-lilac/70" />
                <PlatformMark name="Google Sheets" brand="googlesheets" className="size-[18px]" />
              </span>
              <div className="leading-tight">
                <div className="text-[10.5px] font-semibold uppercase tracking-wider text-lf-lilac">
                  Synced to Google Sheets
                </div>
                <div key={orderId} className="animate-lf-pop font-lf-title text-[13px] font-semibold text-white">
                  Order #{orderId}
                </div>
              </div>
            </div>
          </Layer>

          <Layer z={60} className="absolute start-[2%] top-[52%] hidden xl:block">
            <Chip icon={Zap} label="1-Click Upsell" />
          </Layer>
        </div>
      </div>
    </Tilt3D>
  );
}
