import { useEffect, useRef, useState } from 'react';
import type { ArcId, GuideMode } from '../../types/guide';
import { ARC_META } from '../../data/guideMeta';
import { OPTIONAL_MEMORIES_DATA, WALKTHROUGH_STOPS } from '../../data/walkthroughData';
import { SpoilerText } from '../ui/SpoilerText';

interface WalkthroughViewProps {
  checked: Record<string, boolean>;
  guideMode: GuideMode;
  spoilerSafe: boolean;
  arcFilter: ArcId | 'all';
  showOnlyKeyUnlocks: boolean;
  focusTarget?: { id: string; seq: number };
  lastVisitedStopId?: string;
  onSetArcFilter: (f: ArcId | 'all') => void;
  onSetShowOnlyKeyUnlocks: (v: boolean) => void;
  onToggleItem: (id: string) => void;
  onVisitStop: (stopId: string) => void;
}

export function WalkthroughView({
  checked,
  guideMode,
  spoilerSafe,
  arcFilter,
  showOnlyKeyUnlocks,
  focusTarget,
  lastVisitedStopId,
  onSetArcFilter,
  onSetShowOnlyKeyUnlocks,
  onToggleItem,
  onVisitStop,
}: WalkthroughViewProps) {
  const [memoriesExpanded, setMemoriesExpanded] = useState(false);
  const showMemories = arcFilter === 'memories' || memoriesExpanded;
  const handledFocusSeqRef = useRef<number | null>(null);

  useEffect(() => {
    if (!focusTarget || handledFocusSeqRef.current === focusTarget.seq) return;
    if (focusTarget.id.startsWith('mem-') && !showMemories) {
      setMemoriesExpanded(true);
      return;
    }
    handledFocusSeqRef.current = focusTarget.seq;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const behavior: ScrollBehavior = prefersReduced ? 'auto' : 'smooth';
    const domId = focusTarget.id.startsWith('mem-')
      ? `memory-${focusTarget.id}`
      : `stop-${focusTarget.id}`;
    const el = document.getElementById(domId);
    el?.scrollIntoView({ behavior, block: 'start' });
    el?.focus({ preventScroll: true });
  }, [focusTarget, showMemories]);

  const visibleStops = WALKTHROUGH_STOPS.filter((stop) => {
    if (focusTarget && stop.id === focusTarget.id) return true;
    if (arcFilter !== 'all' && arcFilter !== 'memories' && stop.arcId !== arcFilter) return false;
    if (guideMode === 'story' && !stop.storyModeEssential) return false;
    if (showOnlyKeyUnlocks && !stop.importantNote) return false;
    return true;
  });

  const memDone = OPTIONAL_MEMORIES_DATA.filter((m) => checked[m.id]).length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl cmd-card p-4 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              Chapters I–VI Walkthrough & Optional Town/Retro Memories
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Step-by-step route from Chapter I to the postgame, plus all optional town and bonus Memory Dungeons.
            </p>
          </div>
          <label className="inline-flex items-center gap-2 min-h-8 py-1 px-2 rounded-lg text-xs font-medium text-[var(--ink-secondary)] cursor-pointer hover:bg-[var(--surface-elevated)]">
            <input
              type="checkbox"
              checked={showOnlyKeyUnlocks}
              onChange={(e) => onSetShowOnlyKeyUnlocks(e.target.checked)}
              className="h-4 w-4 rounded"
            />
            <span>Key Warnings & Floor Traps Only</span>
          </label>
        </div>

        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            aria-pressed={arcFilter === 'all'}
            onClick={() => onSetArcFilter('all')}
            className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold ${
              arcFilter === 'all' ? 'tab-pill-active' : 'btn-secondary'
            }`}
          >
            All Stops ({WALKTHROUGH_STOPS.length})
          </button>
          {ARC_META.map((a) => (
            <button
              key={a.id}
              type="button"
              aria-pressed={arcFilter === a.id}
              onClick={() => onSetArcFilter(a.id)}
              className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold ${
                arcFilter === a.id ? 'tab-pill-active' : 'btn-secondary'
              }`}
            >
              {a.shortLabel}
            </button>
          ))}
        </div>
      </section>

      {arcFilter !== 'memories' && (
        <div className="space-y-4">
          {visibleStops.map((stop) => {
            const isDone = Boolean(checked[stop.id]);
            const headingText = spoilerSafe ? stop.title : (stop.spoilerTitle ?? stop.title);
            return (
              <article
                key={stop.id}
                id={`stop-${stop.id}`}
                tabIndex={-1}
                className={`scroll-mt-40 sm:scroll-mt-28 rounded-2xl cmd-card p-5 space-y-4 transition-all outline-none ${
                  isDone ? 'border-[var(--accent-meadow-border)]' : ''
                }`}
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={isDone}
                      aria-label={`Mark Stop ${stop.order} complete`}
                      onClick={() => {
                        onToggleItem(stop.id);
                        onVisitStop(stop.id);
                      }}
                      className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold transition-all ${
                        isDone
                          ? 'cmd-badge-meadow'
                          : 'bg-[var(--surface-elevated)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {isDone ? '✓' : stop.order}
                    </button>
                    <div className="space-y-1">
                      <p className="text-[11px] font-mono font-semibold text-[var(--accent-amber)]">
                        {stop.arcLabel}
                      </p>
                      <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                        <SpoilerText text={headingText} spoilerSafe={spoilerSafe} />
                        <span className="ml-2 font-mono text-xs font-normal text-[var(--ink-muted)]">
                          {stop.floorsAndRules}
                        </span>
                      </h3>
                    </div>
                  </div>
                  <button
                    type="button"
                    aria-pressed={lastVisitedStopId === stop.id}
                    onClick={() => onVisitStop(stop.id)}
                    className={`min-h-8 rounded-lg px-2.5 py-1 text-[11px] font-mono shrink-0 ${
                      lastVisitedStopId === stop.id ? 'cmd-badge-amber font-bold' : 'btn-ghost'
                    }`}
                  >
                    {lastVisitedStopId === stop.id ? 'Bookmarked' : 'Bookmark'}
                  </button>
                </div>

                {stop.importantNote && (
                  <div className="rounded-xl cmd-callout-coral p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
                    <span className="font-mono font-bold uppercase text-[var(--accent-coral)] mr-1.5">
                      KEY NOTE:
                    </span>
                    <SpoilerText text={stop.importantNote} spoilerSafe={spoilerSafe} />
                  </div>
                )}

                <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                  <SpoilerText text={stop.summary} spoilerSafe={spoilerSafe} />
                </p>

                <ol className="list-decimal list-inside space-y-1.5 text-xs sm:text-sm text-[var(--ink-secondary)]">
                  {stop.steps.map((step, i) => (
                    <li key={i} className="leading-relaxed">
                      <SpoilerText text={step} spoilerSafe={spoilerSafe} />
                    </li>
                  ))}
                </ol>

                {stop.pickups.length > 0 && (
                  <div className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-2">
                    <p className="text-[11px] font-mono font-semibold uppercase text-[var(--accent-amber)]">
                      Key Unlocks & Rewards
                    </p>
                    <ul className="space-y-1.5 text-xs">
                      {stop.pickups.map((pk) => (
                        <li key={pk.id} className="flex flex-wrap items-baseline justify-between gap-2">
                          <span className="font-medium text-[var(--ink-primary)]">
                            • <SpoilerText text={pk.name} spoilerSafe={spoilerSafe} />
                          </span>
                          <span className="text-[11px] font-mono text-[var(--ink-muted)]">
                            <SpoilerText text={pk.location} spoilerSafe={spoilerSafe} />
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {stop.boss && (
                  <div className="rounded-xl cmd-callout-amber p-3.5 space-y-2 text-xs">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <p className="font-display text-sm font-bold text-[var(--ink-primary)]">
                        Boss Guide: <SpoilerText text={stop.boss.name} spoilerSafe={spoilerSafe} />
                      </p>
                      <span className="font-mono text-[11px] text-[var(--accent-amber)]">{stop.boss.floorAndStats}</span>
                    </div>
                    <p className="text-[var(--ink-secondary)]">
                      <strong>Threats:</strong> <SpoilerText text={stop.boss.threats} spoilerSafe={spoilerSafe} />
                    </p>
                    <ul className="list-disc list-inside space-y-1 text-[var(--ink-secondary)]">
                      {stop.boss.strategy.map((line, idx) => (
                        <li key={idx}>
                          <SpoilerText text={line} spoilerSafe={spoilerSafe} />
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      )}

      <section className="rounded-2xl cmd-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              Optional Town, Retro-Character & Summon Memory Chains ({memDone} / {OPTIONAL_MEMORIES_DATA.length})
            </h3>
            <p className="text-xs text-[var(--ink-secondary)]">
              Zero missables: any incomplete town memory automatically relocates to the Church Mirrors!
            </p>
          </div>
          {arcFilter !== 'memories' && (
            <button
              type="button"
              aria-expanded={showMemories}
              aria-controls="cmd-memories-grid"
              onClick={() => setMemoriesExpanded((v) => !v)}
              className="btn-secondary min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold"
            >
              {showMemories ? 'Collapse Memories' : 'Expand Memory Chains'}
            </button>
          )}
        </div>

        <div id="cmd-memories-grid" hidden={!showMemories}>
          {showMemories && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {OPTIONAL_MEMORIES_DATA.map((mem) => {
                const done = Boolean(checked[mem.id]);
                return (
                  <div
                    key={mem.id}
                    id={`memory-${mem.id}`}
                    tabIndex={-1}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3 text-xs outline-none"
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={done}
                      aria-label={`Mark ${mem.name} complete`}
                      onClick={() => onToggleItem(mem.id)}
                      className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                        done
                          ? 'cmd-badge-meadow'
                          : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {done ? '✓' : '★'}
                    </button>
                    <div className="space-y-1 min-w-0">
                      <p className="font-semibold text-sm text-[var(--ink-primary)]">{mem.name}</p>
                      <p className="text-[11px] font-mono text-[var(--accent-sky)]">
                        {mem.unlockAndLocation} · {mem.floorsAndCap}
                      </p>
                      <p className="text-[var(--ink-secondary)] leading-relaxed">{mem.bossAndReward}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
