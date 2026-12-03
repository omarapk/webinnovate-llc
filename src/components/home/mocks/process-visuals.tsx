import {
  Check,
  Database,
  FileText,
  Headset,
  MonitorSmartphone,
  Search,
  Server,
  ShieldCheck,
  type LucideIcon,
} from 'lucide-react';
import type { CSSProperties, ReactNode } from 'react';

import type { RailState } from '@/components/leadform/step-rail';
import type { home } from '@/data/home';

export type ProcessVisualName = (typeof home.process.items)[number]['visual'];

const PANEL = 'rounded-2xl bg-white p-3 shadow-[0_24px_50px_-22px_rgba(0,0,0,0.75)]';

/* Staggers the way in only: a step that resets goes back at once. */
const after = (on: boolean, ms: number): CSSProperties => ({ transitionDelay: on ? `${ms}ms` : '0ms' });

const BRIEF = ['Business goal', 'Users', 'Constraints'];

/** The brief filling in, question by question. */
function DiscoverVisual({ on }: RailState) {
  return (
    <div className={PANEL}>
      <p className="flex items-center gap-2 font-lf-title text-[12px] font-semibold text-lf-ink">
        <FileText className="size-3.5 text-lf-violet" />
        Project brief
      </p>
      <ul className="mt-2.5 space-y-1.5">
        {BRIEF.map((label, index) => (
          <li
            key={label}
            className={`flex h-9 items-center gap-2.5 rounded-xl border px-2.5 transition-colors duration-500 ${
              on ? 'border-lf-pink/35 bg-lf-tint' : 'border-lf-line bg-white'
            }`}
            style={after(on, index * 240)}
          >
            <span
              className={`inline-flex size-5 shrink-0 items-center justify-center rounded-full transition-colors duration-500 ${
                on ? 'bg-lf-pink text-white' : 'bg-lf-smoke-2 text-transparent'
              }`}
              style={after(on, index * 240)}
            >
              <Check className="size-3" strokeWidth={3.5} />
            </span>
            <span className="truncate font-lf-title text-[12px] font-semibold text-lf-ink">{label}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const NODES: { label: string; icon: LucideIcon }[] = [
  { label: 'App', icon: MonitorSmartphone },
  { label: 'API', icon: Server },
  { label: 'Data', icon: Database },
];
const PLANS: { label: string; icon: LucideIcon }[] = [
  { label: 'Security model', icon: ShieldCheck },
  { label: 'SEO baseline', icon: Search },
];

/** The architecture drawn out: three tiers linking up, then the two plans. */
function ArchitectVisual({ on }: RailState) {
  return (
    <div className={PANEL}>
      <div className="flex items-center">
        {NODES.map(({ label, icon: Icon }, index) => (
          <div key={label} className="contents">
            {index > 0 ? (
              <span className="h-0.5 flex-1 overflow-hidden rounded-full bg-lf-line">
                <span
                  className={`block h-full origin-left transition-transform duration-500 lf-bg-gradient rtl:origin-right ${
                    on ? 'scale-x-100' : 'scale-x-0'
                  }`}
                  style={after(on, index * 300 - 120)}
                />
              </span>
            ) : null}
            <span
              className={`flex w-14 shrink-0 flex-col items-center gap-1 rounded-xl border py-2 transition-colors duration-500 ${
                on ? 'border-lf-violet/35 bg-lf-tint-2' : 'border-dashed border-lf-ink/20'
              }`}
              style={after(on, index * 300)}
            >
              <Icon
                className={`size-4 transition-colors duration-500 ${on ? 'text-lf-violet' : 'text-lf-ink/25'}`}
                style={after(on, index * 300)}
              />
              <span className="font-lf-title text-[10.5px] font-semibold text-lf-ink">{label}</span>
            </span>
          </div>
        ))}
      </div>
      <ul className="mt-2 space-y-1.5">
        {PLANS.map(({ label, icon: Icon }, index) => (
          <li
            key={label}
            className={`flex h-8 items-center gap-2 rounded-xl border px-2.5 transition-colors duration-500 ${
              on ? 'border-lf-line bg-white' : 'border-dashed border-lf-ink/20'
            }`}
            style={after(on, 760 + index * 200)}
          >
            <Icon
              className={`size-3.5 shrink-0 transition-colors duration-500 ${on ? 'text-lf-pink' : 'text-lf-ink/20'}`}
              style={after(on, 760 + index * 200)}
            />
            <span
              className={`truncate font-lf-title text-[11.5px] font-semibold transition-colors duration-500 ${
                on ? 'text-lf-ink' : 'text-lf-ink/30'
              }`}
              style={after(on, 760 + index * 200)}
            >
              {label}
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

const COLUMNS = ['To do', 'Doing', 'Done'];
/* Cards per column before the sprint and once it has played. */
const BOARD = { before: [3, 1, 0], after: [1, 1, 3] };

/** A sprint board: the work crosses from "To do" to "Done" and the bar follows. */
function BuildVisual({ on }: RailState) {
  return (
    <div className={PANEL}>
      <div className="flex items-center gap-2.5">
        <span className="font-lf-title text-[12px] font-semibold text-lf-ink">Sprint</span>
        <span className="h-1.5 flex-1 overflow-hidden rounded-full bg-lf-smoke-2">
          <span
            className={`block h-full origin-left rounded-full transition-transform duration-[900ms] ease-out lf-bg-gradient rtl:origin-right ${
              on ? 'scale-x-100' : 'scale-x-[0.25]'
            }`}
            style={after(on, 200)}
          />
        </span>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {COLUMNS.map((label, column) => (
          <div key={label} className="rounded-xl bg-lf-smoke p-1.5">
            <span className="block px-0.5 font-lf-title text-[9.5px] font-semibold text-lf-muted">{label}</span>
            <div className="mt-1.5 space-y-1">
              {[0, 1, 2].map((slot) => {
                const shown = slot < (on ? BOARD.after : BOARD.before)[column];
                const done = column === COLUMNS.length - 1;

                return (
                  <span
                    key={slot}
                    className={`flex h-5 items-center rounded-md px-1.5 transition-opacity duration-500 ${
                      done ? 'lf-bg-gradient' : 'border border-lf-line bg-white'
                    } ${shown ? 'opacity-100' : 'opacity-0'}`}
                    style={after(on, 260 + slot * 180)}
                  >
                    {done ? (
                      <Check className="size-2.5 text-white" strokeWidth={4} />
                    ) : (
                      <span className="h-1 w-3/4 rounded-full bg-lf-ink/15" />
                    )}
                  </span>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

const UPTIME = Array.from({ length: 16 }, (_, index) => index);

/** Production going live: the status flips, the uptime bars light up, support comes online. */
function LaunchVisual({ on }: RailState) {
  return (
    <div className={PANEL}>
      <div className="flex items-center justify-between gap-2">
        <span className="font-lf-title text-[12px] font-semibold text-lf-ink">Production</span>
        <span
          className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 font-lf-title text-[10px] font-bold transition-colors duration-500 ${
            on ? 'bg-lf-ok/12 text-lf-ok' : 'bg-lf-smoke-2 text-lf-muted'
          }`}
        >
          <span className={`size-1.5 rounded-full ${on ? 'animate-lf-blink bg-lf-ok' : 'bg-lf-ink/25'}`} />
          {on ? 'Live' : 'Staging'}
        </span>
      </div>
      <div className="mt-3 flex items-end gap-[3px] rounded-xl border border-lf-line p-2.5">
        {UPTIME.map((index) => (
          <span
            key={index}
            className={`h-7 flex-1 rounded-full transition-colors duration-300 ${on ? 'bg-lf-ok' : 'bg-lf-smoke-2'}`}
            style={after(on, 200 + index * 45)}
          />
        ))}
      </div>
      <div
        className={`mt-2 flex h-9 items-center gap-2 rounded-xl border px-2.5 transition-colors duration-500 ${
          on ? 'border-lf-line' : 'border-dashed border-lf-ink/20'
        }`}
        style={after(on, 950)}
      >
        <Headset
          className={`size-3.5 transition-colors duration-500 ${on ? 'text-lf-violet' : 'text-lf-ink/25'}`}
          style={after(on, 950)}
        />
        <span className="flex-1 font-lf-title text-[11.5px] font-semibold text-lf-ink">Support</span>
        <span
          className={`font-lf-title text-[10.5px] font-bold transition-colors duration-500 ${
            on ? 'text-lf-ok' : 'text-transparent'
          }`}
          style={after(on, 950)}
        >
          Online
        </span>
      </div>
    </div>
  );
}

const VISUALS: Record<ProcessVisualName, (props: RailState) => ReactNode> = {
  discover: DiscoverVisual,
  architect: ArchitectVisual,
  build: BuildVisual,
  launch: LaunchVisual,
};

/** Miniature of what a stage of the engagement produces. */
export function ProcessVisual({ name, ...state }: RailState & { name: ProcessVisualName }) {
  const Visual = VISUALS[name];

  return <Visual {...state} />;
}
