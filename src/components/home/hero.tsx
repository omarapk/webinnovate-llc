import { ArrowRight, Check, MessageCircle } from 'lucide-react';
import Link from 'next/link';
import type { CSSProperties } from 'react';

import { RotatingWords } from '@/components/leadform/rotating-words';
import { home } from '@/data/home';

import { HeroScene } from './hero-scene';

/* The hero enters on a CSS animation, not on the scroll-reveal primitives:
   it is above the fold, so its headline must paint before hydration. The
   headline sizes keep its first line whole at every width. */
const rise = (delay: number) => ({ '--lf-delay': `${delay}ms` }) as CSSProperties;

export function Hero() {
  const { hero } = home;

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

      {/* On a phone the visual moves up, right under the headline, so it is seen
          without scrolling. `contents` lifts the copy blocks into the same grid
          as the visual; the natural order returns from lg. The bottom padding
          leaves room for the stats card that straddles the edge. */}
      <div className="lf-container relative grid grid-cols-1 items-center gap-y-5 pb-36 pt-[124px] lg:grid-cols-12 lg:gap-10 lg:pb-44 lg:pt-[168px]">
        <div className="contents lg:col-span-6 lg:block lg:min-w-0">
          <div className="animate-lf-rise order-3 lg:order-none" style={rise(0)}>
            <span className="lf-eyebrow lf-eyebrow-dark">{hero.badge}</span>
          </div>

          <div className="animate-lf-rise order-1 lg:order-none" style={rise(80)}>
            <h1 className="text-[32px] font-bold leading-[1.05] text-white min-[400px]:text-[34px] min-[440px]:text-[38px] sm:text-[48px] lg:mt-6 lg:text-[44px] xl:text-[56px]">
              {hero.titleLine1}{' '}
              <RotatingWords words={hero.rotating} wordClassName="lf-text-gradient-light" />
            </h1>
          </div>

          <div className="animate-lf-rise order-4 lg:order-none" style={rise(160)}>
            <p className="max-w-xl text-[17px] leading-relaxed text-white/70 sm:text-lg lg:mt-6">
              {hero.subtitle}
            </p>
          </div>

          <div
            className="animate-lf-rise order-5 mt-2 flex flex-col gap-3 sm:flex-row sm:items-center lg:order-none lg:mt-9"
            style={rise(240)}
          >
            <Link href={hero.ctaPrimary.href} className="lf-btn lf-btn-primary">
              {hero.ctaPrimary.label}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
            <a href={hero.ctaSecondary.href} rel="noopener" className="lf-btn lf-btn-ghost-dark">
              <MessageCircle className="size-4 shrink-0" />
              {hero.ctaSecondary.label}
            </a>
          </div>

          <div className="animate-lf-rise order-6 lg:order-none" style={rise(320)}>
            <ul className="grid max-w-md grid-cols-1 gap-x-6 gap-y-2.5 text-[14px] text-white/65 min-[420px]:grid-cols-2 lg:mt-8">
              {hero.proof.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <Check className="size-4 shrink-0 text-lf-rose" strokeWidth={3} />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="animate-lf-rise order-2 min-w-0 lg:order-none lg:col-span-6" style={rise(200)}>
          <HeroScene />
        </div>
      </div>
    </section>
  );
}
