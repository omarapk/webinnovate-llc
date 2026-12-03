'use client';

import {
  ChartColumn,
  Check,
  CreditCard,
  Headset,
  LayoutDashboard,
  Lock,
  Settings,
  ShieldCheck,
  Users,
  type LucideIcon,
} from 'lucide-react';
import { useRef, type CSSProperties, type ReactNode } from 'react';

import { Layer, SCENE_TRANSFORM } from '@/components/leadform/scene-3d';
import { Tilt3D } from '@/components/leadform/tilt-3d';
import { useLoop } from '@/components/leadform/use-loop';
import { home } from '@/data/home';

/* Stages reached at each beat: the finished product holds, is taken back to a
   wireframe, then rebuilt one stage at a time. The first frame is the finished
   one so the page never opens on an empty window. */
const BEATS = [4, 4, 0, 1, 2, 3, 4];

const SIDEBAR: LucideIcon[] = [LayoutDashboard, Users, CreditCard, ChartColumn, Settings];
const BARS = [34, 46, 40, 58, 52, 70, 64, 88];
const VITALS = [86, 94, 90];
const CODE = [
  ['w-7 bg-lf-rose/80', 'w-12 bg-white/30', 'w-5 bg-lf-lilac/70'],
  ['w-3 bg-white/15', 'w-14 bg-lf-lilac/70', 'w-8 bg-white/30'],
  ['w-3 bg-white/15', 'w-9 bg-lf-rose/80', 'w-12 bg-white/30'],
  ['w-3 bg-white/15', 'w-16 bg-white/30'],
  ['w-6 bg-lf-rose/80', 'w-10 bg-lf-lilac/70'],
];

/* Staggers the way in only: a stage that resets goes back at once. */
const after = (on: boolean, ms: number): CSSProperties => ({ transitionDelay: on ? `${ms}ms` : '0ms' });

function Glass({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`rounded-2xl border border-white/15 bg-lf-night-3/90 shadow-[0_30px_60px_-20px_rgba(0,0,0,0.8)] backdrop-blur ${className}`}
    >
      {children}
    </div>
  );
}

function Paper({ className = '', children }: { className?: string; children: ReactNode }) {
  return (
    <div
      className={`rounded-2xl border border-white/70 bg-white/95 text-lf-ink shadow-[0_30px_60px_-20px_rgba(10,4,30,0.75)] backdrop-blur ${className}`}
    >
      {children}
    </div>
  );
}

function Stepper({ stage }: { stage: number }) {
  return (
    <ol className="flex items-center gap-2 border-b border-lf-line px-3 py-2">
      {home.scene.stages.map((label, index) => {
        const done = index < stage;
        const running = index === stage;

        return (
          <li key={label} className="flex min-w-0 flex-1 items-center gap-1.5">
            <span
              className={`inline-flex size-4 shrink-0 items-center justify-center rounded-full ${
                done ? 'lf-bg-gradient text-white' : running ? 'bg-lf-tint-2' : 'bg-lf-smoke-2'
              }`}
            >
              {done ? (
                <Check className="size-2.5" strokeWidth={3.5} />
              ) : (
                <span
                  className={`size-1.5 rounded-full ${running ? 'animate-lf-blink bg-lf-violet' : 'bg-lf-ink/20'}`}
                />
              )}
            </span>
            <span
              className={`truncate font-lf-title text-[10px] font-semibold transition-colors duration-500 ${
                done || running ? 'text-lf-ink' : 'text-lf-muted/70'
              }`}
            >
              {label}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

/** The product being built. Each stage turns one more layer from outline to real. */
function Window({ stage }: { stage: number }) {
  const { scene } = home;
  const built = stage >= 1;
  const secured = stage >= 2;
  const optimized = stage >= 3;
  const launched = stage >= 4;
  const outline = 'border-dashed border-lf-ink/20';

  return (
    <div className="relative mx-auto w-full max-w-[440px] overflow-hidden rounded-[22px] bg-white text-lf-ink shadow-[0_50px_100px_-30px_rgba(0,0,0,0.85),0_0_60px_-10px_rgba(229,18,125,0.35)]">
      <div className="flex items-center gap-2.5 border-b border-lf-line bg-lf-smoke px-3 py-2">
        <span className="flex gap-1">
          <span className="size-2 rounded-full bg-[#ff5f57]" />
          <span className="size-2 rounded-full bg-[#febc2e]" />
          <span className="size-2 rounded-full bg-[#28c840]" />
        </span>
        <span className="flex h-6 min-w-0 flex-1 items-center gap-1.5 rounded-full border border-lf-line bg-white px-2.5 text-[10px] text-lf-muted">
          <Lock
            className={`size-3 shrink-0 transition-colors duration-500 ${secured ? 'text-lf-ok' : 'text-lf-ink/25'}`}
          />
          <span className="truncate">{scene.url}</span>
        </span>
        <span
          className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 font-lf-title text-[9.5px] font-bold transition-colors duration-500 ${
            launched ? 'bg-lf-ok/12 text-lf-ok' : 'bg-lf-smoke-2 text-lf-muted'
          }`}
        >
          <span
            className={`size-1.5 rounded-full ${launched ? 'animate-lf-blink bg-lf-ok' : 'bg-lf-ink/25'}`}
          />
          {launched ? scene.live : scene.draft}
        </span>
      </div>

      <Stepper stage={stage} />

      <div className="grid grid-cols-[40px_minmax(0,1fr)]">
        <div className="flex flex-col items-center gap-2 border-e border-lf-line bg-lf-smoke py-3">
          {SIDEBAR.map((Icon, index) => (
            <span
              key={index}
              className={`inline-flex size-6 items-center justify-center rounded-lg border transition-colors duration-500 ${
                built
                  ? index === 0
                    ? 'border-transparent lf-bg-gradient text-white'
                    : 'border-transparent bg-white text-lf-ink/60'
                  : `${outline} text-transparent`
              }`}
              style={after(built, index * 90)}
            >
              <Icon className="size-3.5" />
            </span>
          ))}
        </div>

        <div className="min-w-0 space-y-2 p-3">
          <p
            className={`font-lf-title text-[12.5px] font-semibold transition-colors duration-500 ${
              built ? 'text-lf-ink' : 'text-lf-ink/15'
            }`}
          >
            {scene.title}
          </p>

          <ul className="grid grid-cols-3 gap-2">
            {scene.kpis.map((label, index) => (
              <li
                key={label}
                className={`rounded-xl border p-2 transition-colors duration-500 ${
                  built ? 'border-lf-line bg-white' : outline
                }`}
                style={after(built, 160 + index * 110)}
              >
                <span
                  className={`block truncate text-[9.5px] transition-colors duration-500 ${
                    built ? 'text-lf-muted' : 'text-transparent'
                  }`}
                  style={after(built, 160 + index * 110)}
                >
                  {label}
                </span>
                <span
                  className={`mt-1.5 block h-2 rounded-full transition-all duration-700 ${
                    built ? 'bg-lf-ink/80' : 'bg-lf-ink/10'
                  }`}
                  style={{ width: `${62 - index * 12}%`, ...after(built, 160 + index * 110) }}
                />
              </li>
            ))}
          </ul>

          <div className={`rounded-xl border p-2.5 transition-colors duration-500 ${built ? 'border-lf-line' : outline}`}>
            <span
              className={`block font-lf-title text-[10px] font-semibold transition-colors duration-500 ${
                built ? 'text-lf-ink' : 'text-transparent'
              }`}
            >
              {scene.chart}
            </span>
            <div className="mt-2 flex h-[58px] items-end gap-1.5">
              {BARS.map((height, index) => (
                <span
                  key={index}
                  className={`flex-1 origin-bottom rounded-t-[4px] transition-transform duration-700 ease-out ${
                    optimized ? 'scale-y-100 lf-bg-gradient' : 'scale-y-[0.18] bg-lf-smoke-2'
                  }`}
                  style={{ height: `${height}%`, ...after(optimized, index * 70) }}
                />
              ))}
            </div>
          </div>

          <ul className="space-y-1.5">
            {scene.rows.slice(0, 2).map((row, index) => (
              <li
                key={row}
                className={`flex h-7 items-center gap-2 rounded-lg border px-2 transition-colors duration-500 ${
                  launched ? 'border-lf-line' : outline
                }`}
                style={after(launched, index * 200)}
              >
                <span
                  className={`flex min-w-0 flex-1 items-center gap-2 transition-opacity duration-500 ${
                    launched ? 'opacity-100' : 'opacity-0'
                  }`}
                  style={after(launched, index * 200)}
                >
                  <span className="inline-flex size-4 shrink-0 items-center justify-center rounded-full bg-lf-ok/12 text-lf-ok">
                    <Check className="size-2.5" strokeWidth={3.5} />
                  </span>
                  <span className="truncate text-[10.5px] font-medium">{row}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-y-0 start-0 w-1/3 animate-lf-sheen bg-gradient-to-r from-transparent via-white/50 to-transparent" />
    </div>
  );
}

function StatusCard({
  icon: Icon,
  label,
  status,
  on,
  className = '',
}: {
  icon: LucideIcon;
  label: string;
  status: string;
  on: boolean;
  className?: string;
}) {
  return (
    <Glass className={`flex items-center gap-3 px-4 py-3 ${className}`}>
      <span
        className={`inline-flex size-9 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
          on ? 'bg-lf-ok/15 text-[#4ade80]' : 'bg-white/10 text-white/45'
        }`}
      >
        <Icon className="size-[18px]" />
      </span>
      <div className="leading-tight">
        <div className="text-[10.5px] font-semibold uppercase tracking-wider text-white/50">{label}</div>
        <div key={status} className="animate-lf-pop font-lf-title text-[13.5px] font-semibold text-white">
          {status}
        </div>
      </div>
    </Glass>
  );
}

/**
 * Hero visual: a SaaS product assembling itself in perspective. The window
 * goes from wireframe to live in the four stages the studio sells, and the
 * card of each stage, on its own depth plane, reports when it is done.
 */
export function HeroScene() {
  const ref = useRef<HTMLDivElement>(null);
  const tick = useLoop(ref, 1500);
  const stage = BEATS[tick % BEATS.length];
  const { scene } = home;
  const typing = stage === 0;

  return (
    <Tilt3D className="relative mx-auto w-full max-w-[600px] py-10 lg:max-w-none">
      <div
        ref={ref}
        role="img"
        aria-label={scene.alt}
        className="lf-scene relative [--base-x:6deg] [--base-y:-10deg] will-change-transform lg:[--base-x:8deg] lg:[--base-y:-16deg]"
        style={{ transform: SCENE_TRANSFORM }}
      >
        <div className="lf-scene [@media(hover:none)]:animate-lf-idle" aria-hidden="true">
          <div
            className="absolute -inset-10 rounded-[56px] bg-[radial-gradient(55%_55%_at_55%_45%,rgba(229,18,125,0.38),rgba(124,58,237,0.16)_45%,transparent_72%)] blur-2xl"
            style={{ transform: 'translateZ(-140px)' }}
          />
          <div
            className="absolute inset-x-16 -bottom-12 h-24 rounded-[50%] bg-black/70 blur-2xl"
            style={{ transform: 'translateZ(-90px) rotateX(70deg)' }}
          />

          <Window stage={stage} />

          <Layer z={110} className="absolute -start-2 top-[9%] hidden sm:block lg:hidden xl:-start-5 xl:block">
            <Glass className="w-[188px] animate-lf-float p-3.5">
              <div className="flex items-center gap-1.5">
                <span className="size-1.5 rounded-full bg-white/25" />
                <span className="size-1.5 rounded-full bg-white/25" />
                <span className="size-1.5 rounded-full bg-white/25" />
                <span className="ms-1.5 font-lf-title text-[10.5px] font-semibold text-white/60">
                  {scene.code.file}
                </span>
              </div>
              <div className="mt-3 space-y-2">
                {CODE.map((line, index) => (
                  <div
                    key={index}
                    className={`flex origin-left gap-1.5 rtl:origin-right ${typing ? 'animate-lf-type' : ''}`}
                    style={{ '--lf-delay': `${index * 230}ms` } as CSSProperties}
                  >
                    {line.map((token) => (
                      <span key={token} className={`h-1.5 rounded-full ${token}`} />
                    ))}
                  </div>
                ))}
              </div>
              <div
                className={`mt-3.5 flex items-center gap-1.5 border-t border-white/10 pt-2.5 font-lf-title text-[10.5px] font-semibold transition-colors duration-500 ${
                  typing ? 'text-white/50' : 'text-[#4ade80]'
                }`}
              >
                {typing ? (
                  <span className="size-1.5 animate-lf-blink rounded-full bg-lf-lilac" />
                ) : (
                  <Check className="size-3" strokeWidth={3.5} />
                )}
                {typing ? scene.code.idle : scene.code.done}
              </div>
            </Glass>
          </Layer>

          <Layer z={130} className="absolute -end-1 -top-11 scale-[0.86] sm:end-0 sm:top-[-7%] sm:scale-100 xl:-end-8">
            <StatusCard
              icon={ShieldCheck}
              label={scene.security.label}
              status={stage >= 2 ? scene.security.done : scene.security.idle}
              on={stage >= 2}
              className="animate-lf-float-delayed"
            />
          </Layer>

          <Layer z={150} className="absolute -start-1 bottom-[6%] hidden sm:block lg:hidden xl:-start-6 xl:block">
            <Paper className="w-[184px] animate-lf-float-delayed p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-lf-title text-[11.5px] font-semibold">{scene.vitals.label}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 font-lf-title text-[9.5px] font-bold transition-colors duration-500 ${
                    stage >= 3 ? 'bg-lf-ok/12 text-lf-ok' : 'bg-lf-smoke-2 text-transparent'
                  }`}
                >
                  {scene.vitals.done}
                </span>
              </div>
              <ul className="mt-2.5 space-y-2">
                {scene.vitals.metrics.map((metric, index) => (
                  <li key={metric} className="flex items-center gap-2">
                    <span className="w-6 font-lf-title text-[9.5px] font-semibold text-lf-muted">{metric}</span>
                    <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-lf-smoke-2">
                      <span
                        className={`block h-full origin-left rounded-full bg-lf-ok transition-transform duration-700 ease-out rtl:origin-right ${
                          stage >= 3 ? 'scale-x-100' : 'scale-x-[0.12]'
                        }`}
                        style={{ width: `${VITALS[index]}%`, ...after(stage >= 3, index * 140) }}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            </Paper>
          </Layer>

          <Layer z={160} className="absolute -bottom-9 -end-2 scale-[0.86] sm:-bottom-10 sm:end-2 sm:scale-100 xl:-end-10">
            <StatusCard
              icon={Headset}
              label={scene.support.label}
              status={stage >= 4 ? scene.support.done : scene.support.idle}
              on={stage >= 4}
              className="animate-lf-float [animation-duration:6s]"
            />
          </Layer>
        </div>
      </div>
    </Tilt3D>
  );
}
