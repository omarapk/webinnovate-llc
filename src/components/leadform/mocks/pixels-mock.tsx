'use client';

import { Box, Check, Server } from 'lucide-react';
import { useRef } from 'react';

import { leadform } from '@/data/leadform';

import { Layer, Scene3D } from '../scene-3d';
import { useLoop } from '../use-loop';
import { PlatformMark, ProductThumb, Toggle } from './parts';

/** Each beat an order comes in for the next product; only the pixels switched on for it fire. */
export function PixelsMock() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useLoop(ref, 2000);
  const { platforms, products } = leadform.pixels;
  const active = tick % products.length;
  const firing = products[active].on;

  return (
    <Scene3D baseX={6} baseY={11} glow="rgba(124,58,237,0.22)" className="py-6 lg:py-8">
      <div
        ref={ref}
        role="img"
        aria-label="Pixel settings: Meta, TikTok, Google, Snapchat and ChatGPT pixels, with a switch per product to choose which ones fire, and a server-side Conversion API event"
        className="lf-card relative !rounded-[28px] p-5 sm:p-6"
      >
        <div aria-hidden="true">
          <ul className="grid grid-cols-5 gap-1.5 sm:gap-2.5">
            {platforms.map((platform, index) => (
              <li
                key={platform.name}
                className={`flex flex-col items-center gap-1.5 rounded-2xl border px-1 py-3 transition-all duration-500 ${
                  firing[index]
                    ? '-translate-y-1 border-lf-violet/45 bg-lf-tint-2 shadow-[0_14px_28px_-14px_rgba(124,58,237,0.8)]'
                    : 'border-lf-line bg-white'
                }`}
              >
                <PlatformMark name={platform.name} brand={platform.brand} className="size-6" />
                <span className="font-lf-title text-[10.5px] font-bold text-lf-ink sm:text-[12px]">
                  {platform.name}
                </span>
                <span className="hidden rounded-full bg-lf-smoke-2 px-2 py-0.5 text-[9px] font-semibold text-lf-violet-deep sm:block">
                  Multiple Pixels
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 flex items-center gap-3">
            <span className="lf-icon-tile !size-10 !rounded-xl">
              <Box className="size-5" />
            </span>
            <div className="leading-tight">
              <div className="font-lf-title text-[15px] font-bold text-lf-ink">Pixel Trigger by Product</div>
              <div className="text-[12px] text-lf-muted">Choose which pixels to fire for each product.</div>
            </div>
          </div>

          <ul className="mt-3 space-y-1.5">
            {products.map((product, row) => (
              <li
                key={product.name}
                className={`grid grid-cols-[minmax(0,1fr)_repeat(5,36px)] items-center gap-1 rounded-2xl border px-2.5 py-2 transition-colors duration-500 sm:grid-cols-[minmax(0,1fr)_repeat(5,48px)] ${
                  row === active ? 'border-lf-pink/50 bg-lf-tint' : 'border-lf-line bg-white'
                }`}
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <ProductThumb name={product.image} className="size-9 rounded-lg border border-lf-line" sizes="72px" />
                  <span className="truncate font-lf-title text-[13px] font-semibold text-lf-ink">
                    {product.name}
                  </span>
                </span>
                {product.on.map((on, column) => (
                  <span key={platforms[column].name} className="flex justify-center">
                    <Toggle on={on} />
                  </span>
                ))}
              </li>
            ))}
          </ul>
        </div>

        <Layer z={60} className="absolute -bottom-12 start-6 hidden sm:block">
          <div
            aria-hidden="true"
            className="flex animate-lf-float-delayed items-center gap-3 rounded-2xl border border-white/15 bg-lf-night-3 px-4 py-3 shadow-[0_30px_60px_-20px_rgba(22,11,48,0.8)]"
          >
            <span className="inline-flex size-9 items-center justify-center rounded-xl lf-bg-gradient text-white">
              <Server className="size-[18px]" />
            </span>
            <div className="leading-tight">
              <div className="text-[10.5px] font-semibold uppercase tracking-wider text-lf-lilac">
                Conversion API (CAPI)
              </div>
              <div key={tick} className="flex animate-lf-pop items-center gap-1.5 font-lf-title text-[13px] font-semibold text-white">
                <Check className="size-3.5 text-[#4ade80]" strokeWidth={3} />
                Server event sent
              </div>
            </div>
          </div>
        </Layer>
      </div>
    </Scene3D>
  );
}
