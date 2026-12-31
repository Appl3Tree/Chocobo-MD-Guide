import { useEffect, useMemo, useState } from 'react';
import type { JobEntry, KeyBuddyEntry } from '../../types/guide';
import { JobsAndBuddyScaleSchematic } from '../svg/JobsAndBuddyScaleSchematic';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

interface JobsBuddiesViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  onToggleItem: (id: string) => void;
}

interface JobsBundle {
  jobs: JobEntry[];
  buddies: KeyBuddyEntry[];
}

let cachedJobsBundle: JobsBundle | null = null;

export function JobsBuddiesView({ checked, spoilerSafe, onToggleItem }: JobsBuddiesViewProps) {
  const [data, setData] = useState<JobsBundle | null>(cachedJobsBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');

  useEffect(() => {
    if (cachedJobsBundle) {
      setData(cachedJobsBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/jobsBuddiesData')
      .then((mod) => {
        cachedJobsBundle = { jobs: mod.JOBS_DATA, buddies: mod.KEY_BUDDIES_DATA };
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

  const filteredJobs = useMemo(() => {
    if (!data) return [];
    const q = query.trim().toLowerCase();
    if (!q) return data.jobs;
    return data.jobs.filter((j) =>
      `${formatSpoilerText(j.name, spoilerSafe)} ${j.originTag} ${j.unlockCondition} ${j.signatureAbilities}`
        .toLowerCase()
        .includes(q),
    );
  }, [data, query, spoilerSafe]);

  if (loadErr) {
    return (
      <div role="alert" className="rounded-2xl cmd-card p-8 text-center space-y-3 text-sm">
        <p className="text-[var(--accent-coral)] font-semibold">Could not load the Jobs & Buddies guide.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" className="rounded-2xl cmd-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading 14 Base Jobs (231,140 JP) & 144 Base Buddies…
      </div>
    );
  }

  const jobsDone = data.jobs.filter((j) => checked[j.id]).length;
  const buddiesDone = data.buddies.filter((b) => checked[b.id]).length;

  return (
    <div className="space-y-6">
      <JobsAndBuddyScaleSchematic spoilerSafe={spoilerSafe} />

      <section className="rounded-2xl cmd-card p-5 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
          <div>
            <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
              All 14 Playable Base Jobs — Lv. 8 Mastery ({jobsDone} / 14 · 231,140 Total JP)
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              All 14 playable jobs are included in the base game on Switch & PS4 (0 paid DLC jobs!). Defeating enemies earns Job Points (JP) to level up each Job.
            </p>
          </div>
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter job, unlock, Chocobash, Dual Wield…"
            aria-label="Filter playable jobs"
            className="sm:w-72 rounded-lg px-3 py-2 text-xs cmd-input"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
          {filteredJobs.map((j) => {
            const done = Boolean(checked[j.id]);
            return (
              <div key={j.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3">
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
      </section>

      <section className="rounded-2xl cmd-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Top Buddies & 144-Buddy Trophy Tracker ({buddiesDone} / {data.buddies.length})
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            14 Story Characters (0 Buddy Points) + 112 Monsters (26 families) + 18 Extra Bosses = 144 Base Buddies.
            Equipment Bonus is how much of your Talon and Saddle stats a Buddy inherits. All 14 optional DLC Buddy
            Chocobos (13 paid + 1 digital bonus, +100% Equipment Bonus) are completely optional!
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.buddies.map((b) => {
            const done = Boolean(checked[b.id]);
            return (
              <div key={b.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3">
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
    </div>
  );
}
