import { useEffect, useState } from 'react';
import type { SuperbossEntry } from '../../types/guide';
import { SpoilerText } from '../ui/SpoilerText';

interface SuperbossesViewProps {
  spoilerSafe: boolean;
}

interface BossBundle {
  bosses: SuperbossEntry[];
  matrix: { label: string; detail: string }[];
}

let cachedBossBundle: BossBundle | null = null;

export function SuperbossesView({ spoilerSafe }: SuperbossesViewProps) {
  const [data, setData] = useState<BossBundle | null>(cachedBossBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cachedBossBundle) {
      setData(cachedBossBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/encyclopediaData')
      .then((mod) => {
        cachedBossBundle = { bosses: mod.SUPERBOSSES_DATA, matrix: mod.HARD_MODE_AND_VERSION_MATRIX };
        if (!alive) return;
        setData(cachedBossBundle);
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
        <p className="text-[var(--accent-coral)] font-semibold">Could not load the Superbosses & Hard Mode guide.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" className="rounded-2xl cmd-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading Superboss Tactics, Hard Mode & Version Differences…
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-2xl cmd-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-xl font-bold text-[var(--ink-primary)]">
            Superboss Tactics & Safe Dungeon Hero X Stealing
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Exact Buddy Point (BP) counts, Bookmark retry spots, Alexander Magicite buff-clearing, and 2-Player Co-op tips.
          </p>
        </div>

        <div className="space-y-4 text-xs">
          {data.bosses.map((b) => (
            <article key={b.id} className="rounded-xl bg-[var(--surface-elevated)] p-4 space-y-1.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h3 className="font-display text-base font-bold text-[var(--ink-primary)]">
                  <SpoilerText text={b.name} spoilerSafe={spoilerSafe} />
                </h3>
                <span className="font-mono text-[11px] text-[var(--accent-amber)]">{b.locations}</span>
              </div>
              <p className="font-mono text-[11px] text-[var(--accent-sky)]">
                <SpoilerText text={b.bpAndDrops} spoilerSafe={spoilerSafe} />
              </p>
              <p className="text-[var(--ink-secondary)]">
                <strong>Key Threats:</strong> <SpoilerText text={b.keyThreats} spoilerSafe={spoilerSafe} />
              </p>
              <p className="text-[var(--ink-primary)] leading-relaxed">
                <strong>Proven Strategy:</strong> <SpoilerText text={b.provenStrategy} spoilerSafe={spoilerSafe} />
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="rounded-2xl cmd-card p-5 space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Hard Mode 6-Rule Breakdown & Wii / DS+ / Switch / PS4 Differences
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.matrix.map((m) => (
            <div key={m.label} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <p className="font-semibold text-[var(--accent-amber)]">{m.label}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                <SpoilerText text={m.detail} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
