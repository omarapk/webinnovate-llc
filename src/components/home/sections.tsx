import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Mail,
  MessageCircle,
  Phone,
  Rocket,
  Star,
  TrendingUp,
  Users,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';
import Link from 'next/link';
import type { ReactNode } from 'react';

import { AppIllustration } from '@/components/app-illustration';
import { Counter } from '@/components/counter';
import { SectionHeading } from '@/components/leadform/section-heading';
import { Reveal, RevealGroup, RevealLink } from '@/components/reveal';
import { appHref, apps, type App } from '@/data/apps';
import { home } from '@/data/home';
import { site } from '@/data/site';

import { ProcessFlow } from './process-flow';
import { SolutionsGrid } from './solutions-grid';

/*
| Proof points — a card that straddles the hero's bottom edge
|--------------------------------------------------------------------------
*/
export function Stats() {
  return (
    <section className="relative z-10 bg-white">
      <div className="lf-container">
        <RevealGroup
          as="dl"
          className="lf-card -mt-20 grid grid-cols-2 gap-px overflow-hidden !rounded-[28px] !bg-lf-line !shadow-lf-card-lg lg:-mt-24 lg:grid-cols-4"
        >
          {home.stats.map((stat) => (
            <Reveal key={stat.label} className="flex flex-col-reverse bg-white px-4 py-8 text-center sm:px-6 lg:py-10">
              <dt className="mt-2 text-[14px] leading-snug text-lf-muted">{stat.label}</dt>
              <dd className="font-lf-title text-[38px] font-bold leading-none tracking-tight tabular-nums lf-text-gradient sm:text-[46px]">
                <Counter to={stat.count} />
                {stat.suffix}+
              </dd>
            </Reveal>
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/*
| What we deliver
|--------------------------------------------------------------------------
*/
export function Solutions() {
  const { solutions } = home;

  return (
    <section id="solutions" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="lf-container">
        <SectionHeading eyebrow={solutions.eyebrow} title={solutions.title} subtitle={solutions.subtitle} />
        <div className="mt-12 lg:mt-16">
          <SolutionsGrid />
        </div>
      </div>
    </section>
  );
}

/*
| How we work — dark band
|--------------------------------------------------------------------------
*/
export function Process() {
  const { process } = home;

  return (
    <section id="process" className="lf-grid-dark relative scroll-mt-24 overflow-hidden py-20 text-white lg:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-1/3 h-[620px] bg-[radial-gradient(48%_55%_at_50%_50%,rgba(124,58,237,0.26),transparent)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-40 -top-20 size-[460px] rounded-full bg-[radial-gradient(closest-side,rgba(229,18,125,0.18),transparent)] blur-2xl"
      />

      <div className="lf-container relative">
        <SectionHeading
          dark
          eyebrow={process.eyebrow}
          title={process.title}
          accent={process.titleAccent}
          subtitle={process.subtitle}
        />

        <RevealGroup className="mt-14 lg:mt-16">
          <Reveal>
            <ProcessFlow />
          </Reveal>
          <Reveal className="mt-12 flex flex-col items-start gap-5 rounded-[24px] border border-white/10 bg-white/[0.04] p-6 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:mt-14">
            <p className="text-[16px] text-white/75">{process.note}</p>
            <Link href={process.cta.href} className="lf-btn lf-btn-primary shrink-0">
              {process.cta.label}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </Link>
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}

/*
| Why WebInnovate
|--------------------------------------------------------------------------
*/
const WHY_ICONS: Record<(typeof home.why.items)[number]['icon'], LucideIcon> = {
  revenue: TrendingUp,
  team: Users,
  production: Rocket,
};

export function Why() {
  const { why } = home;

  return (
    <section id="about-us" className="scroll-mt-24 bg-lf-smoke py-20 lg:py-28">
      <div className="lf-container grid gap-12 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-32">
            <SectionHeading align="start" eyebrow={why.eyebrow} title={why.title} subtitle={why.subtitle} />
            <RevealGroup className="mt-8">
              <RevealLink href={why.link.href} className="lf-btn lf-btn-outline !bg-white">
                {why.link.label}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </RevealLink>
            </RevealGroup>
          </div>
        </div>

        <RevealGroup className="space-y-5 lg:col-span-7">
          {why.items.map((item) => {
            const Icon = WHY_ICONS[item.icon];

            return (
              <Reveal key={item.title} className="lf-card lf-card-hover flex gap-5 p-6 sm:p-7">
                <span className="lf-icon-tile">
                  <Icon className="size-6" strokeWidth={1.8} />
                </span>
                <div>
                  <h3 className="text-[20px] font-semibold">{item.title}</h3>
                  <p className="mt-2.5 text-[15.5px] leading-relaxed text-lf-body">{item.text}</p>
                </div>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

/*
| References — the WEBI apps as proof of work
|--------------------------------------------------------------------------
*/
const CARD = 'lf-card lf-card-hover group flex flex-col p-3';

function ReferenceCard({ app }: { app: App }) {
  const { references } = home;

  const body: ReactNode = (
    <>
      <div className="[perspective:900px]">
        <div className="transition-transform duration-700 ease-[cubic-bezier(0.2,0.8,0.2,1)] [transform:rotateX(9deg)_rotateY(-10deg)_scale(0.95)] group-hover:[transform:rotateX(0deg)_rotateY(0deg)_scale(1)] motion-reduce:![transform:none]">
          <AppIllustration app={app} />
        </div>
      </div>

      <div className="flex flex-1 flex-col px-3 pb-4 pt-5 sm:px-4">
        <div className="flex items-center gap-3.5">
          <Image
            src={app.icon}
            alt=""
            aria-hidden="true"
            width={48}
            height={48}
            className="size-12 shrink-0 rounded-[14px] border border-lf-line"
          />
          <div className="min-w-0">
            <h3 className="text-[18px] font-semibold">{app.name}</h3>
            <p className="mt-1 text-[13.5px] text-lf-muted">{app.tag}</p>
          </div>
        </div>

        <p className="mt-4 flex items-center justify-between gap-3 text-[13.5px]">
          <span className="inline-flex items-center gap-1.5 text-lf-body">
            <Star className="size-4 fill-amber-400 text-amber-400" />
            <span className="font-semibold text-lf-ink">{app.listing.rating}</span>({app.listing.reviews})
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-lf-ok/10 px-2.5 py-1 font-lf-title text-[11.5px] font-semibold text-lf-ok">
            <span className="size-1.5 rounded-full bg-lf-ok" />
            {references.live}
          </span>
        </p>

        <p className="mt-4 text-[15px] leading-relaxed text-lf-body">{app.portfolioTagline}</p>

        <ul className="mt-4 flex-1 space-y-2">
          {app.highlights.map((highlight) => (
            <li key={highlight} className="flex items-center gap-2 text-[14px] text-lf-ink">
              <Check className="size-3.5 shrink-0 text-lf-pink" strokeWidth={3} />
              {highlight}
            </li>
          ))}
        </ul>

        <span className="mt-6 inline-flex items-center gap-1.5 border-t border-lf-line pt-5 font-lf-title text-[14.5px] font-semibold text-lf-ink">
          {app.page ? references.internal : references.external}
          {app.page ? (
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1 rtl:rotate-180 rtl:group-hover:-translate-x-1" />
          ) : (
            <ArrowUpRight className="size-4" />
          )}
        </span>
      </div>
    </>
  );

  return app.page ? (
    <RevealLink href={app.page} className={CARD}>
      {body}
    </RevealLink>
  ) : (
    <Reveal as="a" href={appHref(app)} rel="noopener" className={CARD}>
      {body}
    </Reveal>
  );
}

export function References() {
  const { references } = home;

  return (
    <section id="references" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="lf-container">
        <SectionHeading eyebrow={references.eyebrow} title={references.title} subtitle={references.subtitle} />
        <RevealGroup className="mt-12 grid gap-6 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {apps.map((app) => (
            <ReferenceCard key={app.slug} app={app} />
          ))}
        </RevealGroup>
      </div>
    </section>
  );
}

/*
| Final call to action
|--------------------------------------------------------------------------
*/
export function FinalCta() {
  const { cta } = home;
  const direct = [
    { href: `mailto:${site.email}`, label: site.email, icon: Mail },
    { href: site.phone.url, label: site.phone.display, icon: Phone },
  ];

  return (
    <section id="contact" className="scroll-mt-24 bg-lf-smoke py-20 lg:py-28">
      <div className="lf-container">
        <RevealGroup>
          <Reveal className="lf-grid-dark relative overflow-hidden rounded-[32px] text-white">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -start-32 -top-32 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(229,18,125,0.26),transparent)] blur-2xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-40 end-1/4 size-[480px] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.26),transparent)] blur-2xl"
            />

            <div className="relative grid grid-cols-1 gap-10 p-6 sm:p-10 lg:grid-cols-12 lg:gap-14 lg:p-14">
              <div className="flex flex-col justify-center lg:col-span-7">
                <span className="lf-eyebrow lf-eyebrow-dark self-start">{cta.eyebrow}</span>
                <h2 className="mt-6 text-[34px] font-bold text-white sm:text-[42px] lg:text-[50px]">{cta.title}</h2>
                <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-white/70">{cta.text}</p>
                <ul className="mt-8 space-y-3">
                  {cta.bullets.map((bullet) => (
                    <li key={bullet} className="flex items-center gap-3 text-[15px] text-white/85">
                      <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-full lf-bg-gradient text-white">
                        <Check className="size-3.5" strokeWidth={3} />
                      </span>
                      {bullet}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="min-w-0 lg:col-span-5">
                <div className="rounded-[28px] bg-white p-6 text-lf-body shadow-lf-card-lg sm:p-8">
                  <h3 className="text-[20px] font-bold">{cta.card.title}</h3>
                  <p className="mt-1.5 text-[14.5px] text-lf-muted">{cta.card.text}</p>

                  <Link href={cta.card.primary.href} className="lf-btn lf-btn-primary mt-6 w-full">
                    {cta.card.primary.label}
                    <ArrowRight className="size-4 rtl:rotate-180" />
                  </Link>
                  <a href={cta.card.whatsapp.href} rel="noopener" className="lf-btn lf-btn-outline mt-2.5 w-full !py-3.5">
                    <MessageCircle className="size-4 shrink-0" />
                    {cta.card.whatsapp.label}
                  </a>

                  <ul className="mt-6 space-y-3 border-t border-lf-line pt-6">
                    {direct.map(({ href, label, icon: Icon }) => (
                      <li key={href}>
                        <a
                          href={href}
                          className="inline-flex items-center gap-3 font-lf-title text-[13.5px] font-semibold text-lf-ink transition-colors hover:text-lf-violet sm:text-[14.5px]"
                        >
                          <span className="inline-flex size-9 shrink-0 items-center justify-center rounded-full bg-lf-tint-2 text-lf-violet-deep">
                            <Icon className="size-4" />
                          </span>
                          <span className="[overflow-wrap:anywhere]">{label}</span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}
