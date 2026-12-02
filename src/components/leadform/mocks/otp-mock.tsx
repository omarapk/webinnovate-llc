'use client';

import { Ban, Check, Fingerprint, Globe, Phone, ShieldCheck, ShoppingCart, type LucideIcon } from 'lucide-react';
import { useRef } from 'react';

import { leadform } from '@/data/leadform';

import { Layer, Scene3D } from '../scene-3d';
import { useLoop } from '../use-loop';
import { Toggle } from './parts';

/*
| Shared clock for the protection band, in twelve beats: the three blocking
| rules switch on (1–3), reCAPTCHA is ticked (4), the OTP digits arrive
| (5–8), the phone is verified (9), then everything rests before resetting.
*/
const BEATS = 12;
const RULE_ICONS: Record<string, LucideIcon> = { ip: Fingerprint, phone: Phone, country: Globe };

export function ProtectionDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const beat = useLoop(ref, 850) % BEATS;
  const { rules, checks, otp } = leadform.protection;
  const digits = Math.max(0, Math.min(otp.code.length, beat - 4));
  const robot = beat >= 4;
  const verified = beat >= 9;

  return (
    <div ref={ref} className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
      <div className="min-w-0 lg:col-span-6">
        <ul className="space-y-3">
          {rules.map((rule, index) => {
            const Icon = RULE_ICONS[rule.id];
            const on = beat > index;
            return (
              <li
                key={rule.id}
                className={`flex items-center gap-4 rounded-2xl border p-4 transition-colors duration-500 sm:p-5 ${
                  on ? 'border-lf-lilac/30 bg-white/[0.06]' : 'border-white/10 bg-white/[0.03]'
                }`}
              >
                <span className="lf-icon-tile">
                  <Icon className="size-6" strokeWidth={1.8} />
                </span>
                <div className="min-w-0 flex-1">
                  <h3 className="text-[18px] font-semibold text-white">{rule.title}</h3>
                  <p className="mt-1 text-[14.5px] leading-snug text-white/65">{rule.text}</p>
                </div>
                <Toggle on={on} dark />
              </li>
            );
          })}
        </ul>

        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {checks.map((check) => (
            <li key={check.id} className="rounded-2xl border border-white/10 bg-white/[0.03] p-4 sm:p-5">
              <h3 className="flex items-center gap-2 text-[16.5px] font-semibold text-white">
                <ShieldCheck className="size-[18px] text-lf-rose" />
                {check.title}
              </h3>
              <p className="mt-1.5 text-[14px] leading-snug text-white/65">{check.text}</p>
            </li>
          ))}
        </ul>
      </div>

      <div className="min-w-0 lg:col-span-6">
        <Scene3D baseX={7} baseY={-14} glow="rgba(229,18,125,0.34)" className="mx-auto max-w-[400px] py-8">
          <div
            role="img"
            aria-label="Order form asking for a one-time code sent to the customer's phone, with a reCAPTCHA check, before the order can be confirmed"
            className="relative rounded-[28px] bg-[linear-gradient(135deg,rgba(255,124,192,0.6),rgba(255,255,255,0.10)_32%,rgba(255,255,255,0.06)_62%,rgba(201,173,255,0.6))] p-px shadow-[0_50px_100px_-30px_rgba(0,0,0,0.85)]"
          >
            <div className="relative overflow-hidden rounded-[27px] bg-lf-night-2 p-6 sm:p-7" aria-hidden="true">
              <div className="pointer-events-none absolute inset-y-0 start-0 w-1/3 animate-lf-sheen bg-gradient-to-r from-transparent via-white/[0.07] to-transparent" />

              <div className="flex items-center gap-3">
                <span className="lf-icon-tile !size-11 !rounded-[14px]">
                  <ShieldCheck className="size-5" />
                </span>
                <div className="leading-tight">
                  <div className="font-lf-title text-[17px] font-bold text-white">{otp.heading}</div>
                  <div className="mt-1 text-[12px] text-white/55">{otp.hint}</div>
                </div>
              </div>
              <div className="mt-4 font-mono text-[14px] tabular-nums text-white/85" dir="ltr">
                {otp.phone}
              </div>

              <div className="mt-4 grid grid-cols-4 gap-2.5" dir="ltr">
                {otp.code.map((digit, index) => {
                  const filled = index < digits;
                  return (
                    <span
                      key={index}
                      className={`flex h-14 items-center justify-center rounded-2xl border font-lf-title text-[24px] font-bold transition-colors duration-300 ${
                        verified
                          ? 'border-[#4ade80]/50 bg-[#4ade80]/10 text-[#86efac]'
                          : filled
                            ? 'border-lf-rose/60 bg-white/[0.08] text-white'
                            : 'border-white/15 bg-white/[0.03] text-white/25'
                      }`}
                    >
                      {filled ? (
                        <span key={`${index}-on`} className="animate-lf-pop">
                          {digit}
                        </span>
                      ) : (
                        '·'
                      )}
                    </span>
                  );
                })}
              </div>

              <div
                className={`mt-4 flex h-9 items-center justify-center gap-2 rounded-full font-lf-title text-[13px] font-bold transition-colors duration-500 ${
                  verified ? 'bg-[#16a34a] text-white' : 'bg-white/[0.06] text-white/45'
                }`}
              >
                {verified ? <Check className="size-4" strokeWidth={3} /> : null}
                {verified ? otp.verified : 'Waiting for the code'}
              </div>

              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-3.5 py-3">
                <span
                  className={`inline-flex size-6 shrink-0 items-center justify-center rounded-md border-2 transition-colors duration-300 ${
                    robot ? 'border-transparent bg-[#16a34a] text-white' : 'border-white/30'
                  }`}
                >
                  {robot ? <Check className="size-4" strokeWidth={3.5} /> : null}
                </span>
                <span className="flex-1 text-[13.5px] text-white/90">{otp.robot}</span>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
                  reCAPTCHA
                </span>
              </div>

              <div
                className={`mt-4 flex h-11 items-center justify-center gap-2 rounded-full font-lf-title text-[14px] font-bold text-white transition-opacity duration-500 lf-bg-gradient ${
                  verified ? 'opacity-100' : 'opacity-40'
                }`}
              >
                <ShoppingCart className="size-4" />
                Confirm Order
              </div>
            </div>
          </div>

          <Layer z={90} className="absolute -start-2 -top-3 scale-[0.86] sm:-start-10 sm:scale-100">
            <div
              aria-hidden="true"
              className="flex animate-lf-float items-center gap-3 rounded-2xl border border-white/15 bg-lf-night-3/95 px-4 py-3 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur"
            >
              <span className="inline-flex size-9 items-center justify-center rounded-full bg-[#f43f5e]/15 text-[#fb7185]">
                <Ban className="size-[18px]" />
              </span>
              <div className="leading-tight">
                <div className="text-[10.5px] font-semibold uppercase tracking-wider text-white/50">
                  Order blocked
                </div>
                <div className="font-lf-title text-[13.5px] font-semibold text-white">Repeated IP address</div>
              </div>
            </div>
          </Layer>
        </Scene3D>
      </div>
    </div>
  );
}
