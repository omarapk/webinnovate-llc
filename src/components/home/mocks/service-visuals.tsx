import { Check, KeyRound, Lock, Search, ShieldCheck, Users, type LucideIcon } from 'lucide-react';
import type { ReactNode } from 'react';

import type { home } from '@/data/home';

export type ServiceVisualName = (typeof home.solutions.items)[number]['visual'];

type VisualProps = { tick: number };

const PANEL = 'rounded-2xl border border-lf-line bg-white shadow-[0_24px_50px_-22px_rgba(22,11,48,0.45)]';

const CODE_FILE = 'api/orders.ts';
const CODE_LINES = [
  ['w-8 bg-lf-rose/80', 'w-14 bg-white/30', 'w-6 bg-lf-lilac/70'],
  ['w-4 bg-white/15', 'w-16 bg-lf-lilac/70', 'w-10 bg-white/30'],
  ['w-4 bg-white/15', 'w-10 bg-lf-rose/80', 'w-16 bg-white/30'],
  ['w-4 bg-white/15', 'w-20 bg-white/30'],
  ['w-7 bg-lf-rose/80', 'w-12 bg-lf-lilac/70', 'w-8 bg-white/30'],
];

/** An editor typing a file line by line, then the build going out. */
function CodeVisual({ tick }: VisualProps) {
  const beat = tick % (CODE_LINES.length + 3);
  const typed = Math.min(beat + 1, CODE_LINES.length);
  const deployed = beat >= CODE_LINES.length;

  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl bg-lf-night shadow-[0_24px_50px_-18px_rgba(22,11,48,0.7)]">
        <div className="flex items-center gap-1.5 border-b border-white/10 px-3.5 py-2.5">
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="size-2 rounded-full bg-white/20" />
          <span className="ms-2 rounded-md bg-white/[0.08] px-2 py-0.5 font-lf-title text-[10.5px] font-semibold text-white/70">
            {CODE_FILE}
          </span>
        </div>
        <div className="space-y-2.5 px-3.5 py-4">
          {CODE_LINES.map((line, index) => (
            <div
              key={index}
              className={`flex items-center gap-1.5 transition-opacity duration-300 ${
                index < typed ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <span className="w-3 text-end font-mono text-[9px] leading-none text-white/25">{index + 1}</span>
              {line.map((token) => (
                <span key={token} className={`h-2 rounded-full ${token}`} />
              ))}
              {index === typed - 1 && !deployed ? (
                <span className="h-3 w-px animate-lf-blink bg-lf-rose" />
              ) : null}
            </div>
          ))}
        </div>
      </div>
      <span
        className={`absolute -bottom-3 end-4 inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 font-lf-title text-[11px] font-bold shadow-lf-card transition-colors duration-500 ${
          deployed ? 'border-lf-ok/30 bg-white text-lf-ok' : 'border-lf-line bg-white text-lf-muted'
        }`}
      >
        {deployed ? (
          <Check className="size-3.5" strokeWidth={3.5} />
        ) : (
          <span className="size-1.5 animate-lf-blink rounded-full bg-lf-violet" />
        )}
        {deployed ? 'Deployed' : 'Building'}
      </span>
    </div>
  );
}

const SHIELD_ROWS: { label: string; icon: LucideIcon }[] = [
  { label: 'Authentication', icon: KeyRound },
  { label: 'Encryption', icon: Lock },
  { label: 'Roles & permissions', icon: Users },
];

/** A security review ticking its checks one after the other. */
function ShieldVisual({ tick }: VisualProps) {
  const passed = Math.min(tick % (SHIELD_ROWS.length + 3), SHIELD_ROWS.length);
  const done = passed === SHIELD_ROWS.length;

  return (
    <div className={`${PANEL} p-3.5`}>
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-lf-title text-[12.5px] font-semibold text-lf-ink">
          <ShieldCheck className={`size-4 transition-colors duration-500 ${done ? 'text-lf-ok' : 'text-lf-violet'}`} />
          Security review
        </span>
        <span
          className={`rounded-full px-2 py-0.5 font-lf-title text-[10px] font-bold transition-colors duration-500 ${
            done ? 'bg-lf-ok/12 text-lf-ok' : 'bg-lf-tint-2 text-lf-violet-deep'
          }`}
        >
          {done ? 'Passed' : 'Running'}
        </span>
      </div>
      <ul className="mt-3 space-y-1.5">
        {SHIELD_ROWS.map(({ label, icon: Icon }, index) => {
          const on = index < passed;

          return (
            <li
              key={label}
              className={`flex h-10 items-center gap-2.5 rounded-xl border px-2.5 transition-colors duration-500 ${
                on ? 'border-lf-ok/25 bg-lf-ok/[0.06]' : 'border-lf-line bg-white'
              }`}
            >
              <span className="inline-flex size-6 shrink-0 items-center justify-center rounded-lg bg-lf-smoke-2 text-lf-ink/55">
                <Icon className="size-3.5" strokeWidth={2.2} />
              </span>
              <span className="min-w-0 flex-1 truncate font-lf-title text-[12px] font-semibold text-lf-ink">
                {label}
              </span>
              <span
                className={`inline-flex size-5 items-center justify-center rounded-full transition-colors duration-500 ${
                  on ? 'bg-lf-ok text-white' : 'bg-lf-smoke-2 text-transparent'
                }`}
              >
                <Check className="size-3" strokeWidth={3.5} />
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

const VITALS = [
  { label: 'LCP', width: 88 },
  { label: 'INP', width: 94 },
  { label: 'CLS', width: 90 },
];

/** A search result on top, the three Core Web Vitals filling up below. */
function SearchVisual({ tick }: VisualProps) {
  const measured = Math.min(tick % (VITALS.length + 3), VITALS.length);
  const done = measured === VITALS.length;

  return (
    <div className={`${PANEL} p-3.5`}>
      <div className="flex h-9 items-center gap-2 rounded-full border border-lf-line bg-lf-smoke px-3">
        <Search className="size-3.5 text-lf-violet" />
        <span className="h-2 w-24 rounded-full bg-lf-ink/15" />
      </div>
      <div className="mt-3 rounded-xl border border-lf-line p-2.5">
        <span className="block text-[10px] font-medium text-lf-ok">yourproduct.com</span>
        <span className="mt-1.5 block h-2.5 w-3/4 rounded-full bg-lf-violet/80" />
        <span className="mt-2 block h-1.5 w-full rounded-full bg-lf-ink/10" />
        <span className="mt-1.5 block h-1.5 w-2/3 rounded-full bg-lf-ink/10" />
      </div>
      <div className="mt-3 flex items-center gap-3">
        <ul className="flex-1 space-y-1.5">
          {VITALS.map(({ label, width }, index) => (
            <li key={label} className="flex items-center gap-2">
              <span className="w-6 font-lf-title text-[9.5px] font-semibold text-lf-muted">{label}</span>
              <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-lf-smoke-2">
                <span
                  className={`block h-full origin-left rounded-full bg-lf-ok transition-transform duration-700 ease-out rtl:origin-right ${
                    index < measured ? 'scale-x-100' : 'scale-x-[0.1]'
                  }`}
                  style={{ width: `${width}%` }}
                />
              </span>
            </li>
          ))}
        </ul>
        <span
          className={`rounded-full px-2.5 py-1 font-lf-title text-[10.5px] font-bold transition-colors duration-500 ${
            done ? 'bg-lf-ok/12 text-lf-ok' : 'bg-lf-smoke-2 text-lf-muted'
          }`}
        >
          {done ? 'Good' : 'Measuring'}
        </span>
      </div>
    </div>
  );
}

const UPTIME = Array.from({ length: 18 }, (_, index) => index);

/** A monitored product: a customer writes in, the team answers. */
function SupportVisual({ tick }: VisualProps) {
  const beat = tick % 6;
  const asked = beat >= 1;
  const typing = beat === 2;
  const answered = beat >= 3;

  return (
    <div className={`${PANEL} p-3.5`}>
      <div className="flex items-center justify-between gap-3">
        <span className="inline-flex items-center gap-2 font-lf-title text-[12.5px] font-semibold text-lf-ink">
          <span className="relative inline-flex size-2">
            <span className="absolute inset-0 animate-lf-pulse-ring rounded-full bg-lf-ok" />
            <span className="relative size-2 rounded-full bg-lf-ok" />
          </span>
          Monitoring
        </span>
        <span className="flex items-end gap-[3px]">
          {UPTIME.map((index) => (
            <span key={index} className="h-3.5 w-1 rounded-full bg-lf-ok/70" />
          ))}
        </span>
      </div>
      <div className="mt-3.5 flex min-h-[92px] flex-col justify-end gap-2">
        <span
          className={`max-w-[78%] self-start rounded-2xl rounded-es-md bg-lf-smoke-2 px-3 py-2 text-[11.5px] font-medium text-lf-ink transition-all duration-500 ${
            asked ? 'opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          Checkout fails on mobile
        </span>
        <span
          className={`max-w-[78%] self-end rounded-2xl rounded-ee-md px-3 py-2 text-[11.5px] font-semibold text-white transition-all duration-500 lf-bg-gradient ${
            answered || typing ? 'opacity-100' : 'translate-y-2 opacity-0'
          }`}
        >
          {typing ? (
            <span className="flex h-[17px] items-center gap-1">
              <span className="size-1.5 animate-lf-blink rounded-full bg-white" />
              <span className="size-1.5 animate-lf-blink rounded-full bg-white [animation-delay:0.2s]" />
              <span className="size-1.5 animate-lf-blink rounded-full bg-white [animation-delay:0.4s]" />
            </span>
          ) : (
            'Fixed and deployed'
          )}
        </span>
      </div>
    </div>
  );
}

const VISUALS: Record<ServiceVisualName, (props: VisualProps) => ReactNode> = {
  code: CodeVisual,
  shield: ShieldVisual,
  search: SearchVisual,
  support: SupportVisual,
};

/** Miniature of a service at work. */
export function ServiceVisual({ name, tick }: VisualProps & { name: ServiceVisualName }) {
  const Visual = VISUALS[name];

  return <Visual tick={tick} />;
}
