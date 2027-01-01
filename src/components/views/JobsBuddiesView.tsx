import { useEffect, useMemo, useState } from 'react';
import type {
  CharacterBuddyEntry,
  DlcBuddyEntry,
  ExtraBossBuddyEntry,
  JobEntry,
  KeyBuddyEntry,
  MonsterFamilyEntry,
} from '../../types/guide';
import { JobsAndBuddyScaleSchematic } from '../svg/JobsAndBuddyScaleSchematic';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

interface JobsBuddiesViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  focusTarget?: { id: string; seq: number };
  onToggleItem: (id: string) => void;
}

type JobsSubTab = 'jobs' | 'families' | 'chars-bosses';

interface JobsBundle {
  jobs: JobEntry[];
  buddies: KeyBuddyEntry[];
  characters: CharacterBuddyEntry[];
  families: MonsterFamilyEntry[];
  extraBosses: ExtraBossBuddyEntry[];
  dlcBuddies: DlcBuddyEntry[];
}

let cachedJobsBundle: JobsBundle | null = null;

export function JobsBuddiesView({
  checked,
  spoilerSafe,
  focusTarget,
  onToggleItem,
}: JobsBuddiesViewProps) {
  const [data, setData] = useState<JobsBundle | null>(cachedJobsBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [subTab, setSubTab] = useState<JobsSubTab>('jobs');
  const [query, setQuery] = useState('');
  const [selectedFamilyId, setSelectedFamilyId] = useState<string>('all');
  const [expandedFamilies, setExpandedFamilies] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (cachedJobsBundle) {
      setData(cachedJobsBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/jobsBuddiesData')
      .then((mod) => {
        cachedJobsBundle = {
          jobs: mod.JOBS_DATA,
          buddies: mod.KEY_BUDDIES_DATA,
          characters: mod.CHARACTER_BUDDIES_DATA,
          families: mod.MONSTER_FAMILIES_DATA,
          extraBosses: mod.EXTRA_BOSS_BUDDIES_DATA,
          dlcBuddies: mod.DLC_BUDDIES_DATA,
        };
        if (!alive) return;
        setData(cachedJobsBundle);
      })
      .catch(() => {
        if (!alive) return;
        setLoadErr(true);
      });
    return () => {
      alive = false;
    };
  }, [attempt]);

  useEffect(() => {
    if (!focusTarget || !data) return;
    const id = focusTarget.id;
    if (id === 'families' || id.startsWith('fam-') || id.startsWith('mb-')) {
      setSubTab('families');
      setQuery('');
      setSelectedFamilyId('all');
      if (id.startsWith('fam-')) {
        setExpandedFamilies((prev) => ({ ...prev, [id]: true }));
      } else if (id.startsWith('mb-')) {
        const owner = data.families.find((f) => f.members.some((m) => m.id === id));
        if (owner) setExpandedFamilies((prev) => ({ ...prev, [owner.id]: true }));
      }
    } else if (
      id === 'chars-bosses' ||
      id.startsWith('cb-') ||
      id.startsWith('eb-') ||
      id.startsWith('dlc-')
    ) {
      setSubTab('chars-bosses');
      setQuery('');
    } else {
      setSubTab('jobs');
      setQuery('');
    }
    const timer = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        const prefersReduced =
          typeof window !== 'undefined' &&
          window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
        el.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
      }
    }, 100);
    return () => window.clearTimeout(timer);
  }, [focusTarget, data]);

  const q = query.trim().toLowerCase();

  const filteredJobs = useMemo(() => {
    if (!data) return [];
    if (!q) return data.jobs;
    return data.jobs.filter((j) =>
      `${formatSpoilerText(j.name, spoilerSafe)} ${j.originTag} ${j.unlockCondition} ${j.signatureAbilities}`
        .toLowerCase()
        .includes(q),
    );
  }, [data, q, spoilerSafe]);

  const filteredFamilies = useMemo(() => {
    if (!data) return [];
    return data.families
      .filter((f) => selectedFamilyId === 'all' || f.id === selectedFamilyId)
      .map((f) => {
        if (!q) return f;
        const familyMatch = f.familyName.toLowerCase().includes(q);
        if (familyMatch) return f;
        const matchingMembers = f.members.filter((m) =>
          formatSpoilerText(
            `${m.name} ${m.ability} ${m.locations} ${m.trickyNote ?? ''}`,
            spoilerSafe,
          )
            .toLowerCase()
            .includes(q),
        );
        return { ...f, members: matchingMembers };
      })
      .filter((f) => f.members.length > 0);
  }, [data, q, selectedFamilyId, spoilerSafe]);

  const filteredChars = useMemo(() => {
    if (!data) return [];
    if (!q) return data.characters;
    return data.characters.filter((c) =>
      formatSpoilerText(`${c.name} ${c.unlock} ${c.ability} ${c.role}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [data, q, spoilerSafe]);

  const filteredBosses = useMemo(() => {
    if (!data) return [];
    if (!q) return data.extraBosses;
    return data.extraBosses.filter((b) =>
      formatSpoilerText(`${b.name} ${b.bpCost} ${b.ability} ${b.locations}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [data, q, spoilerSafe]);

  const filteredDlc = useMemo(() => {
    if (!data) return [];
    if (!q) return data.dlcBuddies;
    return data.dlcBuddies.filter((d) =>
      formatSpoilerText(`${d.name} ${d.ability} ${d.sourceNote}`, spoilerSafe)
        .toLowerCase()
        .includes(q),
    );
  }, [data, q, spoilerSafe]);

  if (loadErr) {
    return (
      <div role="alert" className="rounded-2xl cmd-card p-8 text-center space-y-3 text-sm">
        <p className="text-[var(--accent-coral)] font-semibold">Could not load the Jobs &amp; Buddies guide.</p>
        <button
          type="button"
          onClick={() => setAttempt((n) => n + 1)}
          className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold"
        >
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" className="rounded-2xl cmd-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading 14 Base Jobs (231,140 JP) &amp; Complete 144-Buddy Catalog…
      </div>
    );
  }

  const jobsDone = data.jobs.filter((j) => checked[j.id]).length;
  const buddiesDone = data.buddies.filter((b) => checked[b.id]).length;
  const totalMonstersShown = filteredFamilies.reduce((sum, f) => sum + f.members.length, 0);
  const defaultFamilyOpen = Boolean(q) || selectedFamilyId !== 'all';
  const allFamiliesOpen =
    filteredFamilies.length > 0 &&
    filteredFamilies.every((f) => expandedFamilies[f.id] ?? defaultFamilyOpen);

  const toggleAllFamilies = () => {
    const next: Record<string, boolean> = {};
    for (const f of filteredFamilies) next[f.id] = !allFamiliesOpen;
    setExpandedFamilies(next);
  };

  return (
    <div className="space-y-6">
      <section className="rounded-2xl cmd-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              14 Playable Jobs &amp; Complete 144 Base Buddies
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              Switch &amp; PS4 Every Buddy! complete roster: 14 Base Jobs (0 paid DLC jobs) + 14 Characters, 26 Monster Families (112 monsters), and 18 Extra Bosses.
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Jobs and Buddies sections">
            {(
              [
                ['jobs', `Jobs & Key Buddies (${jobsDone}/14)`],
                ['families', '26 Monster Families (112)'],
                ['chars-bosses', 'Characters, Bosses & DLC (32 + 14)'],
              ] as [JobsSubTab, string][]
            ).map(([id, label]) => (
              <button
                key={id}
                type="button"
                aria-pressed={subTab === id}
                onClick={() => {
                  setSubTab(id);
                  setQuery('');
                }}
                className={`min-h-9 rounded-lg px-3 py-1.5 text-xs font-semibold transition-all ${
                  subTab === id ? 'tab-pill-active' : 'btn-secondary'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-2">
          <input
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setExpandedFamilies({});
            }}
            placeholder={
              subTab === 'jobs'
                ? 'Filter playable job, unlock, Chocobash, Dual Wield…'
                : subTab === 'families'
                  ? 'Filter 112 monsters by name, family, ability, or dungeon (e.g. Mini Cactuar, Six Elements)…'
                  : 'Filter 14 characters, 18 bosses, or 14 optional DLC buddies…'
            }
            aria-label={
              subTab === 'jobs'
                ? 'Filter playable jobs'
                : subTab === 'families'
                  ? 'Filter 26 monster families and 112 monsters'
                  : 'Filter characters, bosses, and DLC buddies'
            }
            className="flex-1 rounded-lg px-3 py-2 text-xs cmd-input"
          />
          {subTab === 'families' && (
            <>
              <select
                value={selectedFamilyId}
                onChange={(e) => {
                  setSelectedFamilyId(e.target.value);
                  setExpandedFamilies({});
                }}
                aria-label="Filter by monster family"
                className="min-h-9 rounded-lg px-3 py-1.5 text-xs cmd-input sm:w-52"
              >
                <option value="all">All 26 Families (112)</option>
                {data.families.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.number}. {f.familyName} ({f.members.length})
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={toggleAllFamilies}
                className="btn-secondary min-h-9 shrink-0 rounded-lg px-3 py-1.5 text-xs font-semibold"
              >
                {allFamiliesOpen ? 'Collapse Families' : 'Expand All 26'}
              </button>
            </>
          )}
        </div>
      </section>

      {subTab === 'jobs' && (
        <>
          <JobsAndBuddyScaleSchematic spoilerSafe={spoilerSafe} />

          <section className="rounded-2xl cmd-card p-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                All 14 Playable Base Jobs — Lv. 8 Mastery ({jobsDone} / 14 · 231,140 Total JP)
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                All 14 playable jobs are included in the base game on Switch &amp; PS4 (0 paid DLC jobs!). Defeating enemies earns Job Points (JP) to level up each Job.
              </p>
            </div>

            {filteredJobs.length === 0 ? (
              <div className="rounded-xl bg-[var(--surface-elevated)] p-5 text-xs text-[var(--ink-muted)]">
                No jobs matched that search. Clear the filter box to see all 14 base jobs.
              </div>
            ) : (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
                {filteredJobs.map((j) => {
                  const done = Boolean(checked[j.id]);
                  return (
                    <div
                      key={j.id}
                      id={j.id}
                      className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3"
                    >
                      <button
                        type="button"
                        role="checkbox"
                        aria-checked={done}
                        aria-label={`Mark ${formatSpoilerText(j.name, spoilerSafe)} Lv. 8 mastered`}
                        onClick={() => onToggleItem(j.id)}
                        className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                          done
                            ? 'cmd-badge-meadow'
                            : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                        }`}
                      >
                        {done ? '✓' : j.number}
                      </button>
                      <div className="space-y-1 min-w-0 flex-1">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <p className="font-semibold text-sm text-[var(--ink-primary)]">
                            <SpoilerText text={j.name} spoilerSafe={spoilerSafe} />
                          </p>
                          <span className="rounded px-2 py-0.5 text-[10px] font-mono font-semibold cmd-badge-amber">
                            {j.totalJp} · {j.originTag}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-[var(--accent-sky)]">Unlock: {j.unlockCondition}</p>
                        <p className="text-[var(--ink-secondary)] leading-relaxed">{j.signatureAbilities}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>

          <section className="rounded-2xl cmd-card p-5 space-y-4">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                Top Buddies &amp; 144-Buddy Trophy Milestones ({buddiesDone} / {data.buddies.length})
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                14 Story Characters (0 Buddy Points) + 112 Monsters (26 families) + 18 Extra Bosses = 144 Base Buddies. Equipment Bonus is how much of your Talon and Saddle stats a Buddy inherits.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
              {data.buddies.map((b) => {
                const done = Boolean(checked[b.id]);
                return (
                  <div
                    key={b.id}
                    id={b.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3"
                  >
                    <button
                      type="button"
                      role="checkbox"
                      aria-checked={done}
                      aria-label={`Mark ${formatSpoilerText(b.name, spoilerSafe)} recruited`}
                      onClick={() => onToggleItem(b.id)}
                      className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                        done
                          ? 'cmd-badge-meadow'
                          : 'bg-[var(--surface-card)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                      }`}
                    >
                      {done ? '✓' : '★'}
                    </button>
                    <div className="space-y-1 min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <p className="font-semibold text-sm text-[var(--ink-primary)]">
                          <SpoilerText text={b.name} spoilerSafe={spoilerSafe} />
                        </p>
                        <span className="rounded px-2 py-0.5 text-[10px] font-mono font-semibold cmd-badge-sky">
                          {b.bpCost} · {b.equipmentBonus}
                        </span>
                      </div>
                      <p className="text-[var(--ink-secondary)] leading-relaxed">
                        <SpoilerText text={b.abilityAndRole} spoilerSafe={spoilerSafe} />
                      </p>
                      <p className="text-[11px] font-mono text-[var(--ink-muted)]">
                        <SpoilerText text={b.recruitment} spoilerSafe={spoilerSafe} />
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      {subTab === 'families' && (
        <section id="families" className="scroll-mt-40 sm:scroll-mt-28 space-y-4">
          <div className="rounded-2xl cmd-callout-amber p-4 text-xs space-y-1">
            <p className="font-semibold text-[var(--ink-primary)]">
              How Normal Monster Recruitment Works (26 Families · {totalMonstersShown} Monsters Shown)
            </p>
            <p className="text-[var(--ink-secondary)]">
              You must <strong>deal the finishing blow yourself</strong> at least once (Bomb self-destructs do not count!) AND gather enough Buddy Points (BP) for that monster’s family. Recruiting at least one Buddy from all 26 families unlocks <strong>Through Thick and Thin</strong>.
            </p>
          </div>

          {filteredFamilies.length === 0 ? (
            <div className="rounded-2xl cmd-card p-6 text-xs text-[var(--ink-muted)]">
              No monster families matched that search. Clear the filter box or select “All 26 Families” to see all 112 monsters.
            </div>
          ) : (
            <div className="space-y-3">
              {filteredFamilies.map((fam) => {
                const isOpen = expandedFamilies[fam.id] ?? defaultFamilyOpen;
                return (
                  <article
                    key={fam.id}
                    id={fam.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-2xl cmd-card p-4 space-y-3"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                          {fam.number}. {fam.familyName}{' '}
                          <span className="font-mono text-xs text-[var(--accent-sky)]">
                            ({fam.members.length} {fam.members.length === 1 ? 'monster' : 'monsters'})
                          </span>
                        </h3>
                      </div>
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={isOpen ? `panel-${fam.id}` : undefined}
                        onClick={() =>
                          setExpandedFamilies((prev) => ({ ...prev, [fam.id]: !isOpen }))
                        }
                        className="btn-secondary min-h-8 rounded-lg px-2.5 py-1 text-xs font-semibold"
                      >
                        {isOpen ? 'Hide Monsters ▲' : 'Show Monsters ▼'}
                      </button>
                    </div>

                    {isOpen && (
                      <div
                        id={`panel-${fam.id}`}
                        className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs"
                      >
                        {fam.members.map((m) => (
                          <div
                            key={m.id}
                            id={m.id}
                            className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1"
                          >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                              <p className="font-semibold text-sm text-[var(--ink-primary)]">
                                <span className="font-mono text-[11px] text-[var(--ink-muted)] mr-1.5">
                                  #{m.number}
                                </span>
                                <SpoilerText text={m.name} spoilerSafe={spoilerSafe} />
                              </p>
                              <span className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold cmd-badge-sky">
                                {m.spCost} · {m.equipBonus}
                              </span>
                            </div>
                            <p className="text-[var(--ink-secondary)]">
                              <strong className="text-[var(--ink-primary)]">Ability:</strong>{' '}
                              <SpoilerText text={m.ability} spoilerSafe={spoilerSafe} />
                            </p>
                            <p className="text-[11px] text-[var(--ink-muted)]">
                              <strong className="text-[var(--ink-secondary)]">Where to Find:</strong>{' '}
                              <SpoilerText text={m.locations} spoilerSafe={spoilerSafe} />
                            </p>
                            {m.trickyNote && (
                              <p className="rounded-lg cmd-callout-coral px-2.5 py-1.5 text-[11px] text-[var(--ink-primary)]">
                                <strong className="text-[var(--accent-coral)]">Important:</strong>{' '}
                                <SpoilerText text={m.trickyNote} spoilerSafe={spoilerSafe} />
                              </p>
                            )}
                          </div>
                        ))}
                      </div>
                    )}
                  </article>
                );
              })}
            </div>
          )}
        </section>
      )}

      {subTab === 'chars-bosses' && (
        <div id="chars-bosses" className="scroll-mt-40 sm:scroll-mt-28 space-y-6">
          <section className="rounded-2xl cmd-card p-5 space-y-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                All 14 Character Buddies — 0 BP Auto-Recruits ({filteredChars.length})
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                Every story and retro character joins automatically at 0 BP after clearing their dungeon.
              </p>
            </div>
            {filteredChars.length === 0 ? (
              <p className="rounded-xl bg-[var(--surface-elevated)] p-4 text-xs text-[var(--ink-muted)]">
                No character buddies matched that search.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                {filteredChars.map((c) => (
                  <article
                    key={c.id}
                    id={c.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm text-[var(--ink-primary)]">
                        {c.number}. <SpoilerText text={c.name} spoilerSafe={spoilerSafe} />
                      </h4>
                      <span className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold cmd-badge-meadow">
                        {c.spCost} · {c.equipBonus}
                      </span>
                    </div>
                    <p className="font-mono text-[11px] text-[var(--accent-sky)]">Unlock: {c.unlock}</p>
                    <p className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Ability:</strong>{' '}
                      <SpoilerText text={c.ability} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[var(--ink-secondary)]">
                      <SpoilerText text={c.role} spoilerSafe={spoilerSafe} />
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl cmd-card p-5 space-y-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                All 18 Extra Boss Buddies ({filteredBosses.length})
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                15 bosses require 10 BP and the 3 late-game secret bosses require 5 BP.{' '}
                <strong>
                  <SpoilerText text="[[SPOILER:Final Story Boss|The Destroyer]]" spoilerSafe={spoilerSafe} />
                </strong>{' '}
                is the ONLY boss in the game that cannot be recruited.
              </p>
            </div>
            {filteredBosses.length === 0 ? (
              <p className="rounded-xl bg-[var(--surface-elevated)] p-4 text-xs text-[var(--ink-muted)]">
                No Extra Boss buddies matched that search.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                {filteredBosses.map((b) => (
                  <article
                    key={b.id}
                    id={b.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-sm text-[var(--ink-primary)]">
                        {b.number}. <SpoilerText text={b.name} spoilerSafe={spoilerSafe} />
                      </h4>
                      <span className="rounded px-2 py-0.5 font-mono text-[10px] font-semibold cmd-badge-amber">
                        {b.bpCost} · {b.spCost} · {b.equipBonus}
                      </span>
                    </div>
                    <p className="text-[var(--ink-secondary)]">
                      <strong className="text-[var(--ink-primary)]">Ability:</strong>{' '}
                      <SpoilerText text={b.ability} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[11px] text-[var(--ink-muted)]">
                      <strong className="text-[var(--ink-secondary)]">Locations:</strong>{' '}
                      <SpoilerText text={b.locations} spoilerSafe={spoilerSafe} />
                    </p>
                  </article>
                ))}
              </div>
            )}
          </section>

          <section className="rounded-2xl cmd-card p-5 space-y-3">
            <div>
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                14 Optional DLC Buddy Chocobos — Excluded from All Trophies ({filteredDlc.length})
              </h3>
              <p className="text-xs text-[var(--ink-secondary)]">
                All 14 DLC Buddy Chocobos inherit 100% Equipment Bonus with 5 Max SP, and NONE are required for any trophy or Platinum.
              </p>
            </div>
            {filteredDlc.length === 0 ? (
              <p className="rounded-xl bg-[var(--surface-elevated)] p-4 text-xs text-[var(--ink-muted)]">
                No optional DLC buddies matched that search.
              </p>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
                {filteredDlc.map((d) => (
                  <article
                    key={d.id}
                    id={d.id}
                    className="scroll-mt-40 sm:scroll-mt-28 rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <h4 className="font-semibold text-[var(--ink-primary)]">
                        {d.number}. <SpoilerText text={d.name} spoilerSafe={spoilerSafe} />
                      </h4>
                      <span className="font-mono text-[10px] text-[var(--accent-sky)]">{d.spCost}</span>
                    </div>
                    <p className="text-[var(--ink-secondary)]">
                      <SpoilerText text={d.ability} spoilerSafe={spoilerSafe} />
                    </p>
                    <p className="text-[11px] text-[var(--ink-muted)]">{d.sourceNote}</p>
                  </article>
                ))}
              </div>
            )}
          </section>
        </div>
      )}
    </div>
  );
}
