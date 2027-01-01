import type { GuideMode, NavTabId, PlatformMode } from '../../types/guide';
import { ARC_META, PLATFORM_META } from '../../data/guideMeta';
import { computeMemoryGates, computeProgress } from '../../lib/progressAndGate';
import { LostimeProgressionSchematic } from '../svg/LostimeProgressionSchematic';

interface HubViewProps {
  checked: Record<string, boolean>;
  platformMode: PlatformMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  lastVisitedStopId?: string;
  onSetPlatformMode: (m: PlatformMode) => void;
  onSetGuideMode: (m: GuideMode) => void;
  onNavigateTab: (tab: NavTabId, stopId?: string) => void;
}

export function HubView({
  checked,
  platformMode,
  guideMode,
  spoilerSafe,
  lastVisitedStopId,
  onSetPlatformMode,
  onSetGuideMode,
  onNavigateTab,
}: HubViewProps) {
  const progress = computeProgress(checked);
  const gates = computeMemoryGates(checked);
  const plat = PLATFORM_META[platformMode];

  return (
    <div className="min-w-0 space-y-6">
      <section className="min-w-0 rounded-2xl cmd-hero p-5 sm:p-6 space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          <div className="min-w-0 space-y-2 max-w-3xl">
            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
              <span className="rounded-full px-2.5 py-0.5 font-semibold cmd-badge-amber">
                SWITCH · PS4 · 2019
              </span>
              <span className="rounded-full px-2.5 py-0.5 font-semibold cmd-badge-sky">
                14 BASE JOBS · 144 BUDDIES · 500F
              </span>
              <span className="rounded-full px-2.5 py-0.5 font-semibold cmd-badge-meadow">
                0 MISSABLE · 0 DLC REQUIRED
              </span>
            </div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[var(--ink-primary)] tracking-tight">
              Chocobo’s Mystery Dungeon Every Buddy! — 100% Memory Codex
            </h2>
            <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
              Complete 100% companion covering all 6 Chapters (Flame 22F, Ancient Ruins 45F,
              Chocobo’s Memories 99F, Mystery Dungeon 50F, Interdimensional Rift 6F, Insatiable Hunger 500F), all 14
              base playable jobs (231,140 JP), 144 base buddies, +99 overhoning, 7-slot No-Stun/ALL-Brand Forge builds,
              and the 34-trophy PS4 Platinum.
            </p>
          </div>

          <div className="shrink-0 rounded-2xl cmd-card p-4 w-full sm:w-auto sm:min-w-[240px] space-y-2.5">
            <div className="flex items-baseline justify-between">
              <span className="text-xs font-mono uppercase text-[var(--ink-muted)]">Codex Completion</span>
              <span className="font-display text-2xl font-bold text-[var(--accent-amber)]">{progress.percent}%</span>
            </div>
            <progress
              className="cmd-progress w-full h-2.5"
              value={progress.done}
              max={progress.total}
              aria-label="Overall Chocobo's Mystery Dungeon guide completion"
            />
            <p className="text-xs font-mono text-[var(--ink-secondary)]">
              {progress.done} / {progress.total} milestones tracked
            </p>
            <div className="flex gap-2 pt-1">
              <button
                type="button"
                onClick={() => onNavigateTab('walkthrough', lastVisitedStopId ?? 'wt-01-ch1-sands-gale-cid')}
                className="flex-1 btn-primary min-h-9 rounded-lg px-3 py-2 text-xs font-semibold"
              >
                {lastVisitedStopId ? 'Resume Lostime' : 'Start Chapter I'}
              </button>
              <button
                type="button"
                onClick={() => onNavigateTab('trophies')}
                className="btn-secondary min-h-9 rounded-lg px-3 py-2 text-xs font-semibold"
              >
                34 Trophies
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 pt-2 border-t border-[var(--border-subtle)]">
          <div className="min-w-0 rounded-xl cmd-card p-3.5 space-y-2">
            <p className="text-xs font-mono font-semibold uppercase text-[var(--accent-amber)]">
              Platform Lens
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(['ps4-platinum', 'switch-complete'] as const).map((m) => (
                <button
                  key={m}
                  type="button"
                  aria-pressed={platformMode === m}
                  onClick={() => onSetPlatformMode(m)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    platformMode === m ? 'tab-pill-active' : 'btn-secondary'
                  }`}
                >
                  {PLATFORM_META[m].shortLabel}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">{plat.summary}</p>
          </div>

          <div className="min-w-0 rounded-xl cmd-card p-3.5 space-y-2">
            <p className="text-xs font-mono font-semibold uppercase text-[var(--accent-sky)]">
              Playstyle Focus
            </p>
            <div className="flex flex-wrap gap-1.5">
              {(
                [
                  ['completionist', 'True 100% Memory Codex'],
                  ['story', 'Main Story (Ch. I–V)'],
                ] as const
              ).map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={guideMode === mode}
                  onClick={() => onSetGuideMode(mode)}
                  className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                    guideMode === mode ? 'tab-pill-active' : 'btn-secondary'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              {guideMode === 'completionist'
                ? 'Tracks every Ch. VI dungeon, 14 Lv. 8 jobs, 144 base buddies, +99 overhone, 500F Endless loop, and all 34 trophies.'
                : 'Focuses walkthrough stops on the 10 core story milestones from Tower in the Sands through Guardian of the Dark 50F.'}
            </p>
          </div>
        </div>
      </section>

      <LostimeProgressionSchematic
        spoilerSafe={spoilerSafe}
        checked={checked}
        onSelectStop={(stopId) => onNavigateTab('walkthrough', stopId)}
      />

      <section className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {(
          [
            ['walkthrough', 'Ch. I–VI Stops', 'walkthrough', undefined],
            ['memory', 'Memory Chains', 'walkthrough', 'mem-01-roche'],
            ['job', '14 Base Jobs', 'jobs-buddies', undefined],
            ['buddy', '144 Buddies', 'jobs-buddies', 'families'],
            ['gear', '+99 Gear/Forge', 'gear-forge', undefined],
            ['trophy', 'Trophy Groups', 'trophies', undefined],
          ] as const
        ).map(([cat, label, tab, targetId]) => {
          const stat = progress.byCategory[cat];
          return (
            <button
              key={cat}
              type="button"
              onClick={() => onNavigateTab(tab, targetId)}
              className="min-w-0 rounded-xl cmd-card p-3.5 text-left hover:border-[var(--accent-amber)] transition-all space-y-1"
            >
              <p className="text-[11px] font-mono uppercase text-[var(--ink-muted)]">{label}</p>
              <p className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {stat.done} <span className="text-xs font-mono text-[var(--ink-muted)]">/ {stat.total}</span>
              </p>
            </button>
          );
        })}
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="min-w-0 rounded-2xl cmd-card p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            Critical Progression Gates
          </h3>
          <ul className="space-y-2">
            {gates.map((gate) => (
              <li
                key={gate.id}
                className="flex items-center justify-between gap-3 rounded-xl bg-[var(--surface-elevated)] px-3.5 py-2.5 text-xs"
              >
                <span className="font-medium text-[var(--ink-primary)]">{gate.label}</span>
                <span
                  className={`shrink-0 rounded-md px-2 py-0.5 font-mono font-semibold ${
                    gate.cleared ? 'cmd-badge-meadow' : 'cmd-badge-coral'
                  }`}
                >
                  {gate.cleared ? 'CLEARED' : 'PENDING'}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 rounded-2xl cmd-card p-5 space-y-3">
          <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
            5 Story & Postgame Arcs
          </h3>
          <ul className="space-y-2 text-xs">
            {ARC_META.map((a) => (
              <li key={a.id} className="rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--ink-primary)]">{a.label}</span>
                  {a.highlight && (
                    <span className="rounded px-1.5 py-0.5 text-[10px] font-mono font-semibold cmd-badge-amber">
                      {a.highlight}
                    </span>
                  )}
                </div>
                <p className="text-[var(--ink-secondary)]">{a.scope}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
