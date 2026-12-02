'use client';

import {
  ArrowDown,
  ArrowUp,
  Eye,
  GripVertical,
  LayoutGrid,
  Palette,
  PanelTop,
  Pencil,
  Settings,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import { useRef } from 'react';

import { leadform } from '@/data/leadform';

import { Layer, Scene3D } from '../scene-3d';
import { useLoop } from '../use-loop';
import { ProductThumb } from './parts';

const TABS: { label: string; icon: LucideIcon }[] = [
  { label: 'Fields', icon: LayoutGrid },
  { label: 'Layout', icon: PanelTop },
  { label: 'Style', icon: Palette },
  { label: 'Settings', icon: Settings },
];

const FIELDS = ['Full name', 'Phone number', 'Address', 'City', 'State'];
const PREVIEW_FIELDS = FIELDS.slice(0, 4);
const SWATCHES = ['#e5127d', '#7c3aed', '#160b30', '#0f9d58'];
const MODES = ['Popup', 'Embedded'];

/** The form builder: a field is picked in the list, the preview follows, and the brand color changes on its own. */
export function BuilderMock() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useLoop(ref, 1500);
  const activeField = tick % PREVIEW_FIELDS.length;
  const color = SWATCHES[Math.floor(tick / 2) % SWATCHES.length];
  const mode = Math.floor(tick / 4) % MODES.length;
  const { product } = leadform.demo;

  return (
    <Scene3D baseX={6} baseY={-11} className="py-6 lg:py-8">
      <div
        ref={ref}
        role="img"
        aria-label="Form builder: a list of fields that can be reordered, color and layout settings, and a live preview of the order form"
        className="lf-card relative !rounded-[28px] p-5 sm:p-6"
      >
        <div className="grid items-center gap-5 sm:grid-cols-[1fr_212px]" aria-hidden="true">
          <div className="min-w-0">
            <ul className="grid grid-cols-4 gap-1 rounded-2xl bg-lf-smoke p-1">
              {TABS.map(({ label, icon: Icon }, index) => (
                <li
                  key={label}
                  className={`flex flex-col items-center gap-1 rounded-xl px-1 py-2 font-lf-title text-[11px] font-semibold ${
                    index === 0 ? 'lf-bg-gradient text-white shadow-lf-card' : 'text-lf-ink/70'
                  }`}
                >
                  <Icon className="size-4" />
                  {label}
                </li>
              ))}
            </ul>

            <ul className="mt-3 space-y-1.5">
              {FIELDS.map((field, index) => {
                const on = index === activeField;
                return (
                  <li
                    key={field}
                    className={`flex items-center gap-2 rounded-xl border px-2.5 py-2 text-[12.5px] transition-all duration-500 ${
                      on
                        ? 'translate-x-1.5 border-lf-pink bg-lf-tint shadow-[0_10px_24px_-12px_rgba(229,18,125,0.7)] rtl:-translate-x-1.5'
                        : 'border-lf-line bg-white'
                    }`}
                  >
                    <GripVertical className={`size-3.5 ${on ? 'text-lf-pink' : 'text-lf-ink/35'}`} />
                    <Eye className="size-3.5 text-lf-ink/45" />
                    <span className="flex-1 font-medium text-lf-ink">{field}</span>
                    <Pencil className="size-3 text-lf-ink/45" />
                    <ArrowUp className="size-3 text-lf-ink/45" />
                    <ArrowDown className="size-3 text-lf-ink/45" />
                  </li>
                );
              })}
            </ul>

            <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="font-lf-title text-[11.5px] font-semibold text-lf-ink">Colors</span>
                {SWATCHES.map((swatch) => (
                  <span
                    key={swatch}
                    className={`size-5 rounded-md transition-all duration-500 ${
                      swatch === color ? 'scale-110 ring-2 ring-lf-ink/25 ring-offset-2' : ''
                    }`}
                    style={{ background: swatch }}
                  />
                ))}
              </div>
              <div className="inline-flex rounded-full bg-lf-smoke p-0.5 font-lf-title text-[10.5px] font-semibold">
                {MODES.map((label, index) => (
                  <span
                    key={label}
                    className={`rounded-full px-2.5 py-1 transition-colors duration-500 ${
                      index === mode ? 'bg-lf-ink text-white' : 'text-lf-ink/60'
                    }`}
                  >
                    {label}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <Layer z={55} className="mx-auto w-full max-w-[212px]">
            <div className="rounded-[26px] border border-lf-line bg-white p-3 shadow-[0_30px_60px_-24px_rgba(22,11,48,0.5)]">
              <ProductThumb name="hoodie" className="h-[104px] w-full rounded-2xl" sizes="220px" />
              <p className="mt-2 text-center font-lf-title text-[12.5px] font-semibold text-lf-ink">
                {product.name}
              </p>
              <p className="text-center font-lf-title text-[14px] font-bold text-lf-ink">{product.price}</p>
              <ul className="mt-2 space-y-1.5">
                {PREVIEW_FIELDS.map((field, index) => (
                  <li
                    key={field}
                    className={`flex h-7 items-center rounded-lg border px-2.5 text-[10.5px] text-lf-muted transition-all duration-500 ${
                      index === activeField ? 'border-lf-pink bg-lf-tint' : 'border-lf-line'
                    }`}
                  >
                    {field}
                  </li>
                ))}
              </ul>
              <div
                className="mt-2 flex h-8 items-center justify-center gap-1.5 rounded-full font-lf-title text-[10.5px] font-bold text-white transition-colors duration-700"
                style={{ background: color }}
              >
                <Truck className="size-3.5" />
                Order Now – Cash on Delivery
              </div>
            </div>
          </Layer>
        </div>
      </div>
    </Scene3D>
  );
}
