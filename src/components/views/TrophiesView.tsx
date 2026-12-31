import { useEffect, useState } from 'react';
import type { FarmingGuideEntry, TrophyEntry } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

interface TrophiesViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  onToggleItem: (id: string) => void;
}

interface TrophyBundle {
  trophies: TrophyEntry[];
  farming: FarmingGuideEntry[];
}

let cachedTrophyBundle: TrophyBundle | null = null;

export function TrophiesView({ checked, spoilerSafe, onToggleItem }: TrophiesViewProps) {
  const [data, setData] = useState<TrophyBundle | null>(cachedTrophyBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cachedTrophyBundle) {
      setData(cachedTrophyBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/trophiesFarmingData')
      .then((mod) => {
        cachedTrophyBundle = { trophies: mod.TROPHIES_DATA, farming: mod.FARMING_GUIDES_DATA };
        if (!alive) return;
        setData(cachedTrophyBundle);
      })
      .catch(() => {
        if (!alive) return;
        setLoadErr(true);
      });
    return () => {
      alive = false;
    };
  }, [attempt]);

  if (loadErr) {
    return (
      <div role="alert" className="rounded-2xl cmd-card p-8 text-center space-y-3 text-sm">
        <p className="text-[var(--accent-coral)] font-semibold">Could not load the Trophies & Farming guide.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" className="rounded-2xl cmd-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading 34 PS4 Trophies & Endgame Farming Guides…
      </div>
    );
  }

  const doneCount = data.trophies.filter((t) => checked[t.id]).length;

  return (
    <div className="space-y-6">
      <section className="rounded-2xl cmd-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
              34 PS4 Trophies (Beak Performance Platinum) · {doneCount} / {data.trophies.length} groups
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              1 Platinum · 5 Gold · 12 Silver · 16 Bronze (1,350 PSN pts) · 0 Missable · 0 Online · 0 Hard Mode · 0 DLC!
            </p>
          </div>
          <span className="rounded-full px-3 py-1 font-mono text-xs font-bold cmd-badge-meadow">
            0 MISSABLE TROPHIES
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 text-xs">
          {data.farming.map((f) => (
            <div key={f.id} className="min-w-0 break-words rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded px-2 py-0.5 font-mono text-[10px] font-bold cmd-badge-amber">{f.tag}</span>
                <span className="font-mono text-[11px] text-[var(--accent-sky)]">{f.yieldSummary}</span>
              </div>
              <p className="font-semibold text-sm text-[var(--ink-primary)]">{f.title}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">{f.method}</p>
            </div>
          ))}
        </div>
      </section>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
        {data.trophies.map((tr) => {
          const done = Boolean(checked[tr.id]);
          return (
            <article key={tr.id} className="min-w-0 rounded-2xl cmd-card p-4 flex items-start gap-3">
              <button
                type="button"
                role="checkbox"
                aria-checked={done}
                aria-label={`Mark ${formatSpoilerText(tr.name, spoilerSafe)} earned`}
                onClick={() => onToggleItem(tr.id)}
                className={`mt-0.5 h-9 w-9 shrink-0 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                  done
                    ? 'cmd-badge-meadow'
                    : 'bg-[var(--surface-elevated)] border-[var(--border-strong)] text-[var(--ink-secondary)]'
                }`}
              >
                {done ? '✓' : tr.number}
              </button>
              <div className="space-y-1 min-w-0 flex-1 break-words">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-semibold text-sm text-[var(--ink-primary)]">{tr.name}</h3>
                  <span className="rounded px-2 py-0.5 font-mono text-[10px] font-bold cmd-badge-amber">
                    {tr.grade}
                  </span>
                </div>
                <p className="text-[var(--ink-secondary)]">
                  <SpoilerText text={tr.requirement} spoilerSafe={spoilerSafe} />
                </p>
                <p className="text-[11px] text-[var(--ink-muted)] leading-relaxed">
                  <strong>Tip:</strong>{' '}
                  <SpoilerText text={tr.verifiedTip} spoilerSafe={spoilerSafe} />
                </p>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
