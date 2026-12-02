import { Check } from 'lucide-react';

import { Reveal, RevealGroup } from '@/components/reveal';
import type { LeadformRow } from '@/data/leadform';

import { BuilderMock } from './mocks/builder-mock';
import { OffersMock } from './mocks/offers-mock';
import { PixelsMock } from './mocks/pixels-mock';
import { SheetsMock } from './mocks/sheets-mock';
import { UpsellMock } from './mocks/upsell-mock';

const VISUALS: Record<LeadformRow['mock'], () => React.JSX.Element> = {
  builder: BuilderMock,
  offers: OffersMock,
  upsell: UpsellMock,
  sheets: SheetsMock,
  pixels: PixelsMock,
};

/** Copy on one side, an animated 3D mockup on the other, alternating down the page. */
export function FeatureRows({ rows, startFlipped = false }: { rows: readonly LeadformRow[]; startFlipped?: boolean }) {
  return (
    <div className="mt-16 space-y-20 lg:mt-24 lg:space-y-28">
      {rows.map((row, index) => {
        const Visual = VISUALS[row.mock];
        const flip = (index % 2 === 1) !== startFlipped;

        return (
          <RevealGroup
            key={row.id}
            id={row.id}
            className="grid scroll-mt-28 grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16"
          >
            <Reveal className={`min-w-0 lg:col-span-5 ${flip ? 'lg:order-2' : ''}`}>
              <span className="font-lf-title text-[12px] font-bold uppercase tracking-[0.14em] text-lf-violet-deep">
                {row.eyebrow}
              </span>
              <h3 className="mt-3 text-[28px] font-bold text-balance sm:text-[34px] lg:text-[38px]">
                {row.title}
              </h3>
              <p className="mt-4 text-[17px] leading-relaxed text-lf-body">{row.text}</p>
              <ul className="mt-6 space-y-3">
                {row.bullets.map((bullet) => (
                  <li key={bullet} className="flex items-start gap-3 text-[15px] font-medium text-lf-ink/85">
                    <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full lf-bg-gradient text-white">
                      <Check className="size-3" strokeWidth={3} />
                    </span>
                    {bullet}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className={`min-w-0 lg:col-span-7 ${flip ? 'lg:order-1' : ''}`}>
              <Visual />
            </Reveal>
          </RevealGroup>
        );
      })}
    </div>
  );
}
