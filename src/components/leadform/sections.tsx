import {
  ArrowRight,
  Check,
  ChevronDown,
  CreditCard,
  Languages,
  MessageCircle,
  Star,
  Truck,
  type LucideIcon,
} from 'lucide-react';
import Image from 'next/image';

import { Reveal, RevealGroup } from '@/components/reveal';
import { leadform } from '@/data/leadform';

import { FeatureRows } from './feature-rows';
import { ProtectionDemo } from './mocks/otp-mock';
import { SectionHeading } from './section-heading';

function Stars({ className = 'size-4' }: { className?: string }) {
  return (
    <span className="flex gap-0.5" aria-hidden="true">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} className={`fill-amber-400 text-amber-400 ${className}`} />
      ))}
    </span>
  );
}

/*
| Sell — the form, the offers, the upsells
|--------------------------------------------------------------------------
*/
export function Features() {
  const { features } = leadform;

  return (
    <section id="features" className="scroll-mt-24 overflow-x-clip bg-white py-20 lg:py-28">
      <div className="lf-container">
        <SectionHeading eyebrow={features.eyebrow} title={features.title} subtitle={features.subtitle} />
        <FeatureRows rows={features.rows} />
      </div>
    </section>
  );
}

/*
| Protect — dark band
|--------------------------------------------------------------------------
*/
export function Protection() {
  const { protection } = leadform;

  return (
    <section
      id="protection"
      className="lf-grid-dark relative scroll-mt-24 overflow-hidden py-20 text-white lg:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -start-40 top-0 size-[560px] rounded-full bg-[radial-gradient(closest-side,rgba(229,18,125,0.20),transparent)] blur-2xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -end-40 bottom-0 size-[620px] rounded-full bg-[radial-gradient(closest-side,rgba(124,58,237,0.24),transparent)] blur-2xl"
      />

      <div className="lf-container relative">
        <SectionHeading
          dark
          eyebrow={protection.eyebrow}
          title={protection.title}
          accent={protection.titleAccent}
          subtitle={protection.subtitle}
        />
        <RevealGroup className="mt-12 lg:mt-16">
          <Reveal>
            <ProtectionDemo />
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}

/*
| Run — sheets, pixels and the rest
|--------------------------------------------------------------------------
*/
const EXTRA_ICONS: Record<string, LucideIcon> = {
  whatsapp: MessageCircle,
  shipping: Truck,
  languages: Languages,
  payment: CreditCard,
};

export function Operations() {
  const { operations } = leadform;

  return (
    <section id="operations" className="scroll-mt-24 overflow-x-clip bg-white py-20 lg:py-28">
      <div className="lf-container">
        <SectionHeading eyebrow={operations.eyebrow} title={operations.title} subtitle={operations.subtitle} />
        <FeatureRows rows={operations.rows} />

        <RevealGroup className="mt-20 grid gap-5 sm:grid-cols-2 lg:mt-28 lg:grid-cols-4">
          {operations.extras.map((extra) => {
            const Icon = EXTRA_ICONS[extra.icon];
            return (
              <Reveal key={extra.title} className="lf-card lf-card-hover p-6">
                <span className="lf-icon-tile">
                  <Icon className="size-6" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 text-[19px] font-semibold">{extra.title}</h3>
                <p className="mt-2 text-[15px] leading-relaxed text-lf-body">{extra.text}</p>
              </Reveal>
            );
          })}
        </RevealGroup>
      </div>
    </section>
  );
}

/*
| Getting started
|--------------------------------------------------------------------------
*/
export function HowItWorks() {
  const { steps } = leadform;

  return (
    <section id="start" className="relative scroll-mt-24 overflow-hidden bg-white py-20 lg:py-28">
      <div
        aria-hidden="true"
        className="lf-grid-light lf-mask-fade-b pointer-events-none absolute inset-x-0 top-0 h-[520px] opacity-70"
      />
      <div className="lf-container relative">
        <SectionHeading eyebrow={steps.eyebrow} title={steps.title} subtitle={steps.subtitle} />

        <div className="relative mt-14 lg:mt-20">
          <div
            aria-hidden="true"
            className="absolute inset-x-[12.5%] top-6 hidden border-t-2 border-dashed border-lf-violet/35 lg:block"
          />
          <RevealGroup as="ol" className="grid gap-8 md:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {steps.items.map((step, index) => (
              <Reveal key={step.title} as="li" className="relative">
                <div className="flex items-center gap-4 lg:flex-col lg:items-start">
                  <span className="relative z-10 inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-lf-night font-lf-title text-[15px] font-bold text-white ring-4 ring-white">
                    {index + 1}
                  </span>
                  <span className="rounded-lg border border-lf-line bg-lf-smoke px-2.5 py-1 font-lf-title text-[12px] font-semibold text-lf-violet-deep">
                    {step.chip}
                  </span>
                </div>
                <h3 className="mt-5 text-[21px] font-semibold">{step.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-lf-body">{step.text}</p>
              </Reveal>
            ))}
          </RevealGroup>
        </div>
      </div>
    </section>
  );
}

/*
| Reviews
|--------------------------------------------------------------------------
*/
export function Reviews() {
  const { reviews, testimonials, merchants } = leadform;

  return (
    <section id="reviews" className="scroll-mt-24 bg-lf-smoke py-20 lg:py-28">
      <div className="lf-container">
        <SectionHeading eyebrow={reviews.eyebrow} title={reviews.title} subtitle={reviews.subtitle} />

        <RevealGroup as="dl" className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-4 lg:mt-16 lg:grid-cols-4">
          {reviews.facts.map((fact) => (
            <Reveal key={fact.label} className="lf-card flex flex-col-reverse p-6 text-center">
              <dt className="mt-2 text-[14px] leading-snug text-lf-muted">{fact.label}</dt>
              <dd className="font-lf-title text-[40px] font-bold leading-none tracking-tight lf-text-gradient sm:text-[44px]">
                {fact.value}
              </dd>
            </Reveal>
          ))}
        </RevealGroup>

        <RevealGroup className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((testimonial) => (
            <Reveal key={testimonial.name} as="figure" className="lf-card lf-card-hover flex flex-col p-6 sm:p-7">
              <Stars />
              <blockquote className="mt-4 flex-1 text-[15px] leading-relaxed text-lf-body">
                {testimonial.text}
              </blockquote>
              <figcaption className="mt-6 flex items-center gap-3 border-t border-lf-line pt-5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-full lf-bg-gradient font-lf-title text-[15px] font-bold text-white">
                  {testimonial.name.charAt(0)}
                </span>
                <span className="leading-tight">
                  <span className="block font-lf-title text-[15px] font-semibold text-lf-ink">
                    {testimonial.name}
                  </span>
                  <span className="text-[13px] text-lf-muted">
                    {testimonial.country}, {testimonial.duration.toLowerCase()}
                  </span>
                </span>
              </figcaption>
            </Reveal>
          ))}
        </RevealGroup>

        <RevealGroup className="mt-12 flex flex-col items-center gap-6 lg:mt-16">
          <Reveal as="p" className="font-lf-title text-[12px] font-bold uppercase tracking-[0.14em] text-lf-muted">
            {reviews.merchantsLabel}
          </Reveal>
          <Reveal as="ul" className="flex flex-wrap items-center justify-center gap-x-12 gap-y-6">
            {merchants.map((merchant) => (
              <li key={merchant.name}>
                <a
                  href={merchant.url}
                  rel="noopener nofollow"
                  className="block opacity-75 grayscale transition hover:opacity-100 hover:grayscale-0"
                >
                  <Image
                    src={merchant.image}
                    alt={merchant.name}
                    width={160}
                    height={48}
                    className="h-10 w-auto object-contain"
                  />
                </a>
              </li>
            ))}
          </Reveal>
          <Reveal>
            <a href={`${leadform.appStoreUrl}/reviews`} rel="noopener" className="lf-btn lf-btn-outline">
              {reviews.source}
              <ArrowRight className="size-4 rtl:rotate-180" />
            </a>
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}

/*
| Claude MCP callout and the affiliate program
|--------------------------------------------------------------------------
*/
export function Callouts() {
  const { mcp, affiliate } = leadform;

  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="lf-container space-y-6">
        <RevealGroup>
          <Reveal className="lf-grid-dark relative overflow-hidden rounded-[32px] p-8 text-white sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -start-20 top-0 h-[420px] w-[520px] rounded-full bg-[radial-gradient(closest-side,rgba(229,18,125,0.26),transparent)] blur-2xl"
            />
            <div className="relative grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
              <div className="lg:col-span-7">
                <span className="lf-eyebrow lf-eyebrow-dark">{mcp.eyebrow}</span>
                <h2 className="mt-5 text-[28px] font-bold text-white sm:text-[36px] lg:text-[40px]">
                  {mcp.title}
                </h2>
                <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-white/65 sm:text-[17px]">
                  {mcp.text}
                </p>
              </div>
              <div className="flex flex-col items-start gap-6 lg:col-span-5 lg:items-end">
                <Image
                  src={leadform.icon}
                  alt=""
                  aria-hidden="true"
                  width={48}
                  height={48}
                  className="size-12 rounded-[14px]"
                />
                <a href={mcp.cta.href} rel="noopener" className="lf-btn lf-btn-primary">
                  {mcp.cta.label}
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </a>
              </div>
            </div>
          </Reveal>
        </RevealGroup>

        <RevealGroup id="affiliate" className="scroll-mt-28">
          <Reveal className="lf-card relative grid grid-cols-1 items-center gap-8 overflow-hidden !rounded-[32px] bg-[linear-gradient(120deg,var(--color-lf-tint),var(--color-lf-tint-2))] p-8 sm:p-10 lg:grid-cols-12 lg:p-14">
            <div className="lg:col-span-7">
              <span className="lf-eyebrow !bg-white">{affiliate.eyebrow}</span>
              <h2 className="mt-5 text-[28px] font-bold sm:text-[36px] lg:text-[40px]">{affiliate.title}</h2>
              <p className="mt-4 max-w-xl text-[16px] leading-relaxed text-lf-body sm:text-[17px]">
                {affiliate.description}
              </p>
              <a href={leadform.affiliateUrl} rel="noopener" className="lf-btn lf-btn-primary mt-8">
                {affiliate.cta}
                <ArrowRight className="size-4 rtl:rotate-180" />
              </a>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2 lg:col-span-5">
              {affiliate.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-center gap-2.5 rounded-2xl border border-lf-line bg-white px-4 py-3.5 font-lf-title text-[14px] font-semibold text-lf-ink"
                >
                  <span className="inline-flex size-5 shrink-0 items-center justify-center rounded-full lf-bg-gradient text-white">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {benefit}
                </li>
              ))}
            </ul>
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}

/*
| FAQ
|--------------------------------------------------------------------------
*/
export function Faq() {
  const { faq } = leadform;

  return (
    <section id="faq" className="scroll-mt-24 bg-lf-smoke py-20 lg:py-28">
      <div className="lf-container">
        <SectionHeading eyebrow={faq.eyebrow} title={faq.title} />
        <RevealGroup className="mx-auto mt-12 max-w-3xl space-y-3 lg:mt-16">
          {faq.items.map((item) => (
            <Reveal key={item.q}>
              <details name="lf-faq" className="group lf-card !rounded-2xl open:border-lf-violet/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 font-lf-title text-[16.5px] font-semibold text-lf-ink [&::-webkit-details-marker]:hidden">
                  {item.q}
                  <span className="inline-flex size-8 shrink-0 items-center justify-center rounded-full border border-lf-line text-lf-muted transition-all group-open:rotate-180 group-open:border-transparent group-open:lf-bg-gradient group-open:text-white">
                    <ChevronDown className="size-4" />
                  </span>
                </summary>
                <div className="px-6 pb-6 text-[15px] leading-relaxed text-lf-body">{item.a}</div>
              </details>
            </Reveal>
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
  const { finalCta } = leadform;

  return (
    <section id="install" className="scroll-mt-24 bg-white py-20 lg:py-28">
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
                <span className="lf-eyebrow lf-eyebrow-dark self-start">{finalCta.eyebrow}</span>
                <h2 className="mt-6 text-[34px] font-bold text-white sm:text-[42px] lg:text-[50px]">
                  {finalCta.title}
                </h2>
                <p className="mt-5 max-w-lg text-[17px] leading-relaxed text-white/70">{finalCta.text}</p>
                <ul className="mt-8 space-y-3">
                  {finalCta.bullets.map((bullet) => (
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
                  <div className="flex items-center gap-4">
                    <Image
                      src={leadform.icon}
                      alt=""
                      aria-hidden="true"
                      width={64}
                      height={64}
                      className="size-14 rounded-2xl shadow-[0_10px_24px_-10px_rgba(182,31,196,0.7)]"
                    />
                    <div className="min-w-0">
                      <h3 className="text-[18px] font-bold">{finalCta.card.title}</h3>
                      <p className="mt-1.5 flex flex-wrap items-center gap-2 text-[13.5px] text-lf-muted">
                        <Stars className="size-3.5" />
                        {finalCta.card.rating}
                      </p>
                    </div>
                  </div>

                  <a href={leadform.appStoreUrl} rel="noopener" className="lf-btn lf-btn-primary mt-7 w-full">
                    {finalCta.card.cta}
                    <ArrowRight className="size-4 rtl:rotate-180" />
                  </a>
                  <p className="mt-3 text-center text-[13px] text-lf-muted">{leadform.listing.price}</p>

                  <div className="mt-6 grid gap-2.5 border-t border-lf-line pt-6">
                    <a href={leadform.helpCenterUrl} rel="noopener" className="lf-btn lf-btn-outline w-full !py-3.5">
                      {finalCta.card.help}
                    </a>
                    <a href={leadform.whatsappUrl} rel="noopener" className="lf-btn lf-btn-outline w-full !py-3.5">
                      <MessageCircle className="size-4" />
                      {finalCta.card.whatsapp}
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}
