import { useEffect, useRef, useState } from 'react';
import type {
  ArcId,
  CollarCatalogEntry,
  ExtraBossBuddyEntry,
  GuideMode,
  MonsterBuddyMember,
  SaddleCatalogEntry,
  TalonCatalogEntry,
} from '../../types/guide';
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

const STOP_DUNGEON_PATTERNS: Record<string, string[]> = {
  'wt-01-ch1-sands-gale-cid': ['Tower in the Sands', 'Mayor Gale', 'Cid’s Memories'],
  'wt-02-ch2-freja-roche-silo': ['Freja’s Memories', 'Flora’s Memories', 'A Maiden’s Memories', 'A Treasure Hunter’s Memories'],
  'wt-03-ch2-flame-22f': ['Guardian of the Flame'],
  'wt-04-ch3-meja-harry-charlotte': ['Meja’s Memories', 'Another White Mage', 'The Keeper’s Memories'],
  'wt-05-ch3-water-30f': ['Guardian of the Water'],
  'wt-06-ch4-shirma-dancer': ['Shirma’s Memories'],
  'wt-07-ch4-light-40f': ['Guardian of the Light'],
  'wt-08-ch5-ancient-ruins-45f': ['Ancient Ruins'],
  'wt-09-ch5-amouri-volg-ninja': ['Amouri’s Memories', 'Volg’s Memories'],
  'wt-10-dark-50f': ['Guardian of the Dark'],
  'wt-11-all-brand-six-elements': ['Six Elements', 'Pain for Gain'],
  'wt-12-choco-99f': ['Chocobo’s Memories', 'Flames of Rebirth', 'Lord of the Sea', 'Divine Judgment', 'The Great Dragon King'],
  'wt-13-heroes-and-mystery-50f': ['Dungeon of Heroes', 'Mystery Dungeon'],
  'wt-14-rift-6f': ['Interdimensional Rift'],
  'wt-15-insatiable-51f': ['Insatiable Hunger 50F', 'Insatiable Hunger (50F', 'first-time story'],
  'wt-16-endless-500f': ['Insatiable Hunger Endless', 'Insatiable Hunger (Endless', 'Insatiable Hunger (Infinite', 'Endless 1F+', '& Endless'],
};

interface InlineDungeonCatalog {
  monsters: (MonsterBuddyMember & { familyName: string })[];
  bosses: ExtraBossBuddyEntry[];
  talons: TalonCatalogEntry[];
  saddles: SaddleCatalogEntry[];
  collars: CollarCatalogEntry[];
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
  const [expandedStopDrawers, setExpandedStopDrawers] = useState<Record<string, boolean>>({});
  const [inlineCatalog, setInlineCatalog] = useState<InlineDungeonCatalog | null>(null);
  const [loadingInline, setLoadingInline] = useState(false);
  const [inlineErr, setInlineErr] = useState(false);
  const showMemories = arcFilter === 'memories' || memoriesExpanded;
  const handledFocusSeqRef = useRef<number | null>(null);

  const ensureInlineLoaded = async () => {
    if (inlineCatalog || loadingInline) return;
    setLoadingInline(true);
    setInlineErr(false);
    try {
      const [jbMod, eqMod] = await Promise.all([
        import('../../data/jobsBuddiesData'),
        import('../../data/equipmentDungeonsData'),
      ]);
      const monsters = jbMod.MONSTER_FAMILIES_DATA.flatMap((f) =>
        f.members.map((m) => ({ ...m, familyName: f.familyName })),
      );
      setInlineCatalog({
        monsters,
        bosses: jbMod.EXTRA_BOSS_BUDDIES_DATA,
        talons: eqMod.TALONS_CATALOG_DATA,
        saddles: eqMod.SADDLES_CATALOG_DATA,
        collars: eqMod.COLLARS_CATALOG_DATA,
      });
    } catch {
      setInlineErr(true);
    } finally {
      setLoadingInline(false);
    }
  };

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

                {STOP_DUNGEON_PATTERNS[stop.id] && (() => {
                  const isOpen = Boolean(expandedStopDrawers[stop.id]);
                  const patterns = STOP_DUNGEON_PATTERNS[stop.id];
                  const matchesStop = (txt: string) => {
                    const cleaned = txt
                      .toLowerCase()
                      .replace(/(?:not dropped in|after clearing)\s+[^);.]+/g, '');
                    return patterns.some((p) => cleaned.includes(p.toLowerCase()));
                  };
                  const stopMonsters = inlineCatalog ? inlineCatalog.monsters.filter((m) => matchesStop(m.locations)) : [];
                  const stopBosses = inlineCatalog ? inlineCatalog.bosses.filter((b) => matchesStop(b.locations)) : [];
                  const stopTalons = inlineCatalog ? inlineCatalog.talons.filter((t) => matchesStop(t.sources)) : [];
                  const stopSaddles = inlineCatalog ? inlineCatalog.saddles.filter((s) => matchesStop(s.sources)) : [];
                  const stopCollars = inlineCatalog ? inlineCatalog.collars.filter((c) => matchesStop(c.sources)) : [];
                  const panelId = `stop-inline-ref-${stop.id}`;
                  return (
                    <div className="space-y-2">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? panelId : undefined}
                        onClick={() => {
                          void ensureInlineLoaded();
                          setExpandedStopDrawers((prev) => ({ ...prev, [stop.id]: !prev[stop.id] }));
                        }}
                        className={`min-h-8 rounded-lg px-3 py-1.5 text-xs font-semibold transition ${
                          isOpen ? 'cmd-badge-sky' : 'btn-secondary'
                        }`}
                      >
                        Dungeon Buddies &amp; Key Gear Drops {isOpen ? '▲' : '▼'}
                      </button>

                      {isOpen && (
                        <div
                          id={panelId}
                          className="rounded-xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3.5 text-xs space-y-3"
                        >
                          {!inlineCatalog ? (
                            inlineErr ? (
                              <button
                                type="button"
                                onClick={() => void ensureInlineLoaded()}
                                className="text-left font-semibold text-[var(--accent-coral)] underline"
                              >
                                Could not load dungeon Buddy &amp; gear drops. Click to retry.
                              </button>
                            ) : (
                              <p className="text-[var(--ink-muted)]">
                                {loadingInline ? 'Loading dungeon Buddies, Talons, Saddles & Collars…' : 'Loading…'}
                              </p>
                            )
                          ) : (
                            <>
                              {(stopBosses.length > 0 || stopMonsters.length > 0) && (
                                <div className="space-y-1.5">
                                  <p className="font-mono text-[11px] font-semibold uppercase text-[var(--accent-sky)]">
                                    Recruitable Buddies ({stopBosses.length} Bosses · {stopMonsters.length} Monsters)
                                  </p>
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                    {stopBosses.map((b) => (
                                      <div
                                        key={`${stop.id}-${b.id}`}
                                        className="rounded-lg bg-[var(--surface-card)] px-2.5 py-1.5 border border-[var(--border-subtle)]"
                                      >
                                        <span className="font-semibold text-[var(--accent-amber)]">
                                          <SpoilerText text={b.name} spoilerSafe={spoilerSafe} />
                                        </span>{' '}
                                        <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                                          ({b.bpCost})
                                        </span>
                                        <p className="text-[11px] text-[var(--ink-secondary)]">
                                          <SpoilerText text={b.ability} spoilerSafe={spoilerSafe} />
                                        </p>
                                      </div>
                                    ))}
                                    {stopMonsters.map((m) => (
                                      <div
                                        key={`${stop.id}-${m.id}`}
                                        className="rounded-lg bg-[var(--surface-card)] px-2.5 py-1.5 border border-[var(--border-subtle)]"
                                      >
                                        <span className="font-semibold text-[var(--ink-primary)]">
                                          <SpoilerText text={m.name} spoilerSafe={spoilerSafe} />
                                        </span>{' '}
                                        <span className="font-mono text-[10px] text-[var(--ink-muted)]">
                                          ({m.familyName})
                                        </span>
                                        <p className="text-[11px] text-[var(--ink-secondary)]">
                                          <SpoilerText text={m.locations} spoilerSafe={spoilerSafe} />
                                        </p>
                                        {m.trickyNote && (
                                          <p className="text-[11px] font-medium text-[var(--accent-coral)]">
                                            <SpoilerText text={m.trickyNote} spoilerSafe={spoilerSafe} />
                                          </p>
                                        )}
                                      </div>
                                    ))}
                                  </div>
                                </div>
                              )}

                              {(stopTalons.length > 0 || stopSaddles.length > 0 || stopCollars.length > 0) && (
                                <div className="space-y-1.5">
                                  <p className="font-mono text-[11px] font-semibold uppercase text-[var(--accent-meadow)]">
                                    Appraisable Gear Found Here ({stopTalons.length} Talons · {stopSaddles.length} Saddles · {stopCollars.length} Collars)
                                  </p>
                                  {stopTalons.length > 0 && (
                                    <p className="text-[var(--ink-secondary)] leading-relaxed">
                                      <strong className="text-[var(--ink-primary)]">Talons:</strong>{' '}
                                      {stopTalons.map((t, i) => (
                                        <span key={t.id}>
                                          {i > 0 ? ', ' : ''}
                                          <SpoilerText text={t.name} spoilerSafe={spoilerSafe} />
                                        </span>
                                      ))}
                                    </p>
                                  )}
                                  {stopSaddles.length > 0 && (
                                    <p className="text-[var(--ink-secondary)] leading-relaxed">
                                      <strong className="text-[var(--ink-primary)]">Saddles:</strong>{' '}
                                      {stopSaddles.map((s, i) => (
                                        <span key={s.id}>
                                          {i > 0 ? ', ' : ''}
                                          <SpoilerText text={s.name} spoilerSafe={spoilerSafe} />
                                        </span>
                                      ))}
                                    </p>
                                  )}
                                  {stopCollars.length > 0 && (
                                    <p className="text-[var(--ink-secondary)] leading-relaxed">
                                      <strong className="text-[var(--ink-primary)]">Collars:</strong>{' '}
                                      {stopCollars.map((c, i) => (
                                        <span key={c.id}>
                                          {i > 0 ? ', ' : ''}
                                          {c.name}
                                        </span>
                                      ))}
                                    </p>
                                  )}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })()}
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
