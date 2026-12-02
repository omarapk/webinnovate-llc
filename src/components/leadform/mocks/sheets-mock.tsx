'use client';

import { ArrowRight, Lock } from 'lucide-react';
import Image from 'next/image';
import { useRef } from 'react';

import { leadform } from '@/data/leadform';

import { Layer, Scene3D } from '../scene-3d';
import { useLoop } from '../use-loop';
import { PlatformMark } from './parts';

const VISIBLE = 4;
const FIRST_ID = 10521;

/** A spreadsheet that fills itself: each beat a new order lands on top and its product tab lights up. */
export function SheetsMock() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useLoop(ref, 2300);
  const { columns, tabs, rows } = leadform.sheet;

  // Newest first. The id keeps climbing while the sample customers repeat.
  const visible = Array.from({ length: VISIBLE }, (_, index) => {
    const order = tick + VISIBLE - 1 - index;
    return { ...rows[order % rows.length], id: `#${FIRST_ID + order}`, order };
  });
  const newest = visible[0];

  return (
    <Scene3D baseX={6} baseY={-11} glow="rgba(22,163,74,0.20)" className="py-6 lg:py-8">
      <div
        ref={ref}
        role="img"
        aria-label="Google Sheets filling with LeadForm orders in real time, with one tab for all orders and one tab per product"
        className="lf-card relative !rounded-[28px]"
      >
        <div className="overflow-hidden rounded-[27px]" aria-hidden="true">
          <div className="flex items-center gap-3 border-b border-lf-line px-5 py-3.5">
            <PlatformMark name="Google Sheets" brand="googlesheets" className="size-6" />
            <span className="font-lf-title text-[15px] font-semibold text-lf-ink">Google Sheets</span>
            <span className="ms-auto inline-flex items-center gap-1.5 rounded-full border border-lf-ok/25 bg-lf-ok/10 px-2.5 py-1 font-lf-title text-[10.5px] font-semibold text-lf-ok">
              <span className="size-1.5 animate-lf-blink rounded-full bg-lf-ok" />
              Auto sync
            </span>
            <span className="hidden items-center gap-1 rounded-lg bg-lf-ok px-2.5 py-1.5 font-lf-title text-[10.5px] font-bold text-white min-[420px]:inline-flex">
              <Lock className="size-3" />
              Share
            </span>
          </div>

          <div className="px-3 pb-3 pt-2 sm:px-5">
            <div className="grid grid-cols-[72px_1fr_1.4fr_88px] gap-x-2 rounded-lg bg-[#d9f2e0] px-3 py-2 font-lf-title text-[11px] font-bold text-[#14532d] sm:grid-cols-[84px_1fr_1.5fr_96px]">
              {columns.map((column) => (
                <span key={column} className="truncate last:text-end">
                  {column}
                </span>
              ))}
            </div>
            <ul>
              {visible.map((row, index) => (
                <li
                  key={row.order}
                  className={`grid grid-cols-[72px_1fr_1.4fr_88px] gap-x-2 border-b border-lf-line px-3 py-2.5 text-[12px] text-lf-ink sm:grid-cols-[84px_1fr_1.5fr_96px] ${
                    index === 0 ? 'animate-lf-row-in bg-[#f0fbf3]' : ''
                  }`}
                >
                  <span className="font-mono text-[11px] text-lf-muted">{row.id}</span>
                  <span className="truncate font-medium">{row.product}</span>
                  <span className="truncate">{row.customer}</span>
                  <span className="text-end font-medium tabular-nums">{row.total}</span>
                </li>
              ))}
            </ul>

            <ul className="mt-3 flex flex-wrap gap-1.5">
              {tabs.map((tab, index) => {
                const all = index === 0;
                const lit = tab === newest.product;
                return (
                  <li
                    key={tab}
                    className={`rounded-lg border px-3 py-1.5 font-lf-title text-[11px] font-semibold transition-all duration-500 ${
                      all
                        ? 'border-lf-ok/40 bg-[#e7f7ec] text-[#14532d]'
                        : lit
                          ? 'scale-[1.05] border-lf-ok/60 bg-white text-[#14532d] shadow-[0_10px_20px_-10px_rgba(22,163,74,0.7)]'
                          : 'border-lf-line bg-white text-lf-ink/70'
                    }`}
                  >
                    {tab}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        <Layer z={60} className="absolute -bottom-6 end-6 hidden sm:block">
          <div
            aria-hidden="true"
            className="flex animate-lf-float items-center gap-2 rounded-2xl border border-lf-line bg-white px-3 py-2 shadow-[0_24px_50px_-20px_rgba(22,11,48,0.5)]"
          >
            <Image src={leadform.icon} alt="" width={28} height={28} className="size-7 rounded-lg" />
            <ArrowRight className="size-3.5 text-lf-muted rtl:rotate-180" />
            <PlatformMark name="Google Sheets" brand="googlesheets" className="size-6" />
            <span key={newest.order} className="animate-lf-pop font-lf-title text-[11.5px] font-semibold text-lf-ink">
              {newest.id} synced
            </span>
          </div>
        </Layer>
      </div>
    </Scene3D>
  );
}
