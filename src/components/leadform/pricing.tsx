'use client';

import { ArrowRight, Check } from 'lucide-react';
import { useState, type CSSProperties } from 'react';

import { Reveal, RevealGroup } from '@/components/reveal';
import { leadform } from '@/data/leadform';

import { SectionHeading } from './section-heading';

type Plan = (typeof leadform.pricing.plans)[number];
type PlanId = Plan['id'];

const money = (value: number) => (value === 0 ? 'Free' : `$${value.toFixed(2)}`);

/**
 * Cheapest plan for a monthly order count, on monthly billing: Free up to its
 * order limit, then PRO with its per-order overage until Unlimited costs less.
 */
function recommend(orders: number): { id: PlanId; cost: number; extra: number } {
  const [free, pro, unlimited] = leadform.pricing.plans;
  if (orders <= free.orders) return { id: free.id, cost: 0, extra: 0 };

  const extra = Math.max(0, orders - pro.orders);
  const proCost = pro.monthly + extra * pro.overage;
  return proCost <= unlimited.monthly
    ? { id: pro.id, cost: proCost, extra }
    : { id: unlimited.id, cost: unlimited.monthly, extra: 0 };
}

export function Pricing() {
  const { pricing } = leadform;
  const [yearly, setYearly] = useState(false);
  const [orders, setOrders] = useState(300);

  const atMax = orders >= pricing.finder.max;
  const pick = recommend(orders);
  const picked = pricing.plans.find((plan) => plan.id === pick.id) as Plan;

  return (
    <section id="pricing" className="scroll-mt-24 bg-white py-20 lg:py-28">
      <div className="lf-container">
        <SectionHeading eyebrow={pricing.eyebrow} title={pricing.title} subtitle={pricing.subtitle} />

        <RevealGroup className="mx-auto mt-12 max-w-5xl lg:mt-16">
          <Reveal className="lf-card grid overflow-hidden !rounded-[28px] md:grid-cols-[1.25fr_1fr]">
            <div className="p-6 sm:p-9">
              <label htmlFor="lf-orders" className="font-lf-title text-[18px] font-semibold text-lf-ink">
                {pricing.finder.label}
              </label>
              <p className="mt-4 flex items-baseline gap-2">
                <span className="font-lf-title text-[44px] font-bold leading-none tracking-tight text-lf-ink tabular-nums">
                  {orders}
                  {atMax ? '+' : ''}
                </span>
                <span className="text-[15px] text-lf-muted">{pricing.finder.unit}</span>
              </p>
              <input
                id="lf-orders"
                type="range"
                min={0}
                max={pricing.finder.max}
                step={10}
                value={orders}
                onChange={(event) => setOrders(Number(event.target.value))}
                className="lf-range mt-6"
                style={{ '--lf-range': `${(orders / pricing.finder.max) * 100}%` } as CSSProperties}
              />
              <div className="mt-2 flex justify-between font-mono text-[11px] text-lf-muted">
                <span>0</span>
                <span>{pricing.finder.max}+</span>
              </div>
            </div>

            <div className="lf-grid-dark relative flex flex-col justify-center overflow-hidden p-6 text-white sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -end-20 -top-20 size-64 rounded-full bg-[radial-gradient(closest-side,rgba(229,18,125,0.3),transparent)] blur-2xl"
              />
              <p className="relative font-lf-title text-[12px] font-bold uppercase tracking-[0.14em] text-lf-lilac">
                {pricing.finder.result}
              </p>
              <p className="relative mt-2 font-lf-title text-[34px] font-bold leading-none tracking-tight" aria-live="polite">
                {picked.name}{' '}
                <span className="lf-text-gradient-light">{money(pick.cost)}</span>
                {pick.cost > 0 ? <span className="text-[15px] font-medium text-white/60"> / month</span> : null}
              </p>
              <p className="relative mt-3 text-[14.5px] leading-snug text-white/65">
                {pick.id === 'free'
                  ? `Up to ${picked.orders} orders a month, every feature included.`
                  : pick.id === 'pro'
                    ? pick.extra > 0
                      ? `${picked.orders} orders included, plus ${pick.extra} at $${picked.overage.toFixed(2)} each.`
                      : `${picked.orders} orders a month included.`
                    : 'Unlimited orders, no per-order charge.'}
              </p>
            </div>
          </Reveal>
        </RevealGroup>

        <div className="mt-10 flex justify-center">
          <div
            className="inline-flex items-center rounded-full border border-lf-line bg-lf-smoke p-1"
            role="group"
            aria-label="Billing period"
          >
            {([false, true] as const).map((value) => {
              const active = value === yearly;
              return (
                <button
                  key={String(value)}
                  type="button"
                  onClick={() => setYearly(value)}
                  aria-pressed={active}
                  className={`rounded-full px-5 py-2 font-lf-title text-[14px] font-semibold transition-colors ${
                    active ? 'bg-lf-ink text-white' : 'text-lf-ink/65 hover:text-lf-ink'
                  }`}
                >
                  {value ? 'Yearly' : 'Monthly'}
                  {value ? (
                    <span className={`ms-1.5 ${active ? 'text-lf-rose' : 'text-lf-pink'}`}>−17%</span>
                  ) : null}
                </button>
              );
            })}
          </div>
        </div>

        <RevealGroup className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {pricing.plans.map((plan) => {
            const dark = plan.featured;
            const recommended = plan.id === pick.id;
            const price = yearly ? plan.yearly : plan.monthly;

            return (
              <Reveal
                key={plan.id}
                className={`relative flex flex-col overflow-hidden rounded-[28px] p-7 transition-shadow duration-500 ${
                  dark ? 'lf-grid-dark text-white shadow-lf-card-lg' : 'lf-card'
                } ${recommended ? 'ring-2 ring-lf-pink ring-offset-4 ring-offset-white' : ''}`}
              >
                {dark ? (
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute -end-24 -top-24 size-72 rounded-full bg-[radial-gradient(closest-side,rgba(229,18,125,0.28),transparent)] blur-2xl"
                  />
                ) : null}

                <div className="relative flex min-h-[30px] flex-wrap items-center justify-between gap-2">
                  <h3 className={`text-[22px] font-bold ${dark ? 'text-white' : ''}`}>{plan.name}</h3>
                  {recommended ? (
                    <span className="rounded-full lf-bg-gradient px-2.5 py-1 font-lf-title text-[11px] font-bold text-white">
                      {pricing.finder.result}
                    </span>
                  ) : dark ? (
                    <span className="lf-eyebrow lf-eyebrow-dark !px-2.5 !py-1 !text-[10px]">
                      {pricing.featuredBadge}
                    </span>
                  ) : null}
                </div>

                <div className="relative mt-6 flex items-baseline gap-2">
                  <span
                    className={`font-lf-title text-[40px] font-bold leading-none tracking-tight ${
                      dark ? 'lf-text-gradient-light' : 'text-lf-ink'
                    }`}
                  >
                    {money(price)}
                  </span>
                  {price > 0 ? (
                    <span className={`text-[14px] ${dark ? 'text-white/60' : 'text-lf-muted'}`}>
                      {yearly ? '/ year' : '/ month'}
                    </span>
                  ) : null}
                </div>
                <p className={`relative mt-2 h-5 text-[13px] font-semibold ${dark ? 'text-lf-rose' : 'text-lf-pink'}`}>
                  {yearly && price > 0 ? pricing.yearlySaving : ''}
                </p>

                <p className={`relative mt-4 font-lf-title text-[16px] font-semibold ${dark ? 'text-white/90' : 'text-lf-ink'}`}>
                  {plan.headline}
                </p>
                <p className={`relative mt-1 flex-1 text-[14px] ${dark ? 'text-white/65' : 'text-lf-muted'}`}>
                  {plan.detail}
                </p>

                <a
                  href={leadform.appStoreUrl}
                  rel="noopener"
                  className={`lf-btn relative mt-7 w-full ${dark ? 'lf-btn-white' : recommended ? 'lf-btn-primary' : 'lf-btn-outline'}`}
                >
                  {plan.cta}
                  <ArrowRight className="size-4 rtl:rotate-180" />
                </a>
              </Reveal>
            );
          })}
        </RevealGroup>

        <RevealGroup className="mx-auto mt-10 max-w-5xl">
          <Reveal className="rounded-[28px] border border-lf-line bg-lf-smoke p-6 sm:p-8">
            <h3 className="text-[18px] font-semibold">{pricing.includedTitle}</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {pricing.commonFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-3 text-[15px] text-lf-body">
                  <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full lf-bg-gradient text-white">
                    <Check className="size-3" strokeWidth={3} />
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal as="p" className="mt-6 text-center text-[13px] text-lf-muted">
            {pricing.note}
          </Reveal>
        </RevealGroup>
      </div>
    </section>
  );
}
