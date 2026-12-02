import { ArrowRight, Play, Star } from 'lucide-react';
import type { CSSProperties } from 'react';

import { leadform } from '@/data/leadform';

import { HeroPhone } from './hero-phone';
import { RotatingWords } from './rotating-words';

/* The hero enters on a CSS animation, not on the scroll-reveal primitives:
   it is above the fold, so its headline must paint before hydration. */
const rise = (delay: number) => ({ '--lf-delay': `${delay}ms` }) as CSSProperties;

export function Hero() {
  const { hero } = leadform;

  return (
    <section id="top" className="lf-grid-dark relative overflow-hidden text-white">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-40 top-10 size-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(229,18,125,0.26),transparent)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-40 bottom-0 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.30),transparent)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-lf-night to-transparent"
      />

      {/* On a phone the visual moves up, right under the headline, so it is seen
          without scrolling. `contents` lifts the copy blocks into the same grid
          as the visual; the natural order returns from lg. */}
      <div className="lf-container relative grid grid-cols-1 items-center gap-y-5 pb-24 pt-[124px] lg:grid-cols-12 lg:gap-10 lg:pb-32 lg:pt-[168px]">
        <div className="contents lg:col-span-6 lg:block lg:min-w-0">
          <div className="animate-lf-rise order-3 lg:order-none" style={rise(0)}>
            <span className="lf-eyebrow lf-eyebrow-dark">{hero.badge}</span>
          </div>

          <div className="animate-lf-rise order-1 lg:order-none" style={rise(80)}>
            <h1 className="text-[34px] font-bold leading-[1.05] text-white min-[400px]:text-[38px] sm:text-[48px] lg:mt-6 xl:text-[56px]">
              {hero.titleLine1}{' '}
              <RotatingWords words={hero.rotating} wordClassName="lf-text-gradient-light" />
            </h1>
          </div>

          <div className="animate-lf-rise order-4 lg:order-none" style={rise(160)}>
            <p className="max-w-xl text-[17px] leading-relaxed text-white/70 sm:text-lg lg:mt-6">
              {hero.subtitle}
            </p>
          </div>

          <div className="animate-lf-rise order-5 mt-2 flex flex-col gap-3 sm:flex-row sm:items-center lg:order-none lg:mt-9" style={rise(240)}>
            <a href={hero.ctaPrimary.href} rel="noopener" className="lf-btn lf-btn-primary">
              {hero.ctaPrimary.label}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </a>
            <a href={hero.ctaSecondary.href} className="lf-btn lf-btn-ghost-dark">
              <span className="inline-flex size-7 items-center justify-center rounded-full lf-bg-gradient text-white">
                <Play className="ms-0.5 size-3.5 fill-current" />
              </span>
              {hero.ctaSecondary.label}
            </a>
          </div>

          <div className="animate-lf-rise order-6 lg:order-none" style={rise(320)}>
            <p className="inline-flex items-start gap-2 text-sm text-white/60 lg:mt-7">
              <Star className="mt-0.5 size-4 shrink-0 fill-amber-400 text-amber-400" />
              {hero.trust}
            </p>
          </div>
        </div>

        <div className="animate-lf-rise order-2 min-w-0 lg:order-none lg:col-span-6" style={rise(200)}>
          <HeroPhone />
        </div>
      </div>
    </section>
  );
}
