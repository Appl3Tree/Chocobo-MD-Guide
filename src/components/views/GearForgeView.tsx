import { useEffect, useState } from 'react';
import type { GearEntry } from '../../types/guide';
import { ForgeAnd500FSchematic } from '../svg/ForgeAnd500FSchematic';
import { SpoilerText } from '../ui/SpoilerText';
import { formatSpoilerText } from '../../lib/spoilerText';

interface GearForgeViewProps {
  checked: Record<string, boolean>;
  spoilerSafe: boolean;
  onToggleItem: (id: string) => void;
}

interface GearBundle {
  gear: GearEntry[];
  rules: { title: string; detail: string }[];
}

let cachedGearBundle: GearBundle | null = null;

export function GearForgeView({ checked, spoilerSafe, onToggleItem }: GearForgeViewProps) {
  const [data, setData] = useState<GearBundle | null>(cachedGearBundle);
  const [loadErr, setLoadErr] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    if (cachedGearBundle) {
      setData(cachedGearBundle);
      return;
    }
    let alive = true;
    setLoadErr(false);
    void import('../../data/equipmentDungeonsData')
      .then((mod) => {
        cachedGearBundle = { gear: mod.ENDGAME_GEAR_DATA, rules: mod.FORGE_AND_BRAND_RULES };
        if (!alive) return;
        setData(cachedGearBundle);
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
        <p className="text-[var(--accent-coral)] font-semibold">Failed to load Gear & Forge data chunk.</p>
        <button type="button" onClick={() => setAttempt((n) => n + 1)} className="btn-primary min-h-9 rounded-lg px-4 py-2 text-xs font-semibold">
          Retry Load
        </button>
      </div>
    );
  }

  if (!data) {
    return (
      <div role="status" className="rounded-2xl cmd-card p-8 text-center text-sm text-[var(--ink-muted)]">
        Loading Freja’s Forge (+99 Cap), ALL Brand & 7-Slot Builds…
      </div>
    );
  }

  const doneCount = data.gear.filter((g) => checked[g.id]).length;

  return (
    <div className="space-y-6">
      <ForgeAnd500FSchematic spoilerSafe={spoilerSafe} />

      <section className="rounded-2xl cmd-card p-5 space-y-3">
        <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
          Freja’s Forge Rules & Proven 7-Slot 500F Brand Builds
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.rules.map((r) => (
            <div key={r.title} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 space-y-1">
              <p className="font-semibold text-sm text-[var(--accent-meadow)]">{r.title}</p>
              <p className="text-[var(--ink-secondary)] leading-relaxed">
                <SpoilerText text={r.detail} spoilerSafe={spoilerSafe} />
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl cmd-card p-5 space-y-4">
        <div>
          <h2 className="font-display text-lg font-bold text-[var(--ink-primary)]">
            Endgame Talons (59), Saddles (53) & Collars (28) ({doneCount} / {data.gear.length} key items)
          </h2>
          <p className="text-xs text-[var(--ink-secondary)]">
            Note: Ragnarok, Excalibur, and Ultima Weapon are NOT Talons in Every Buddy! (they are Knight abilities).
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
          {data.gear.map((g) => {
            const done = Boolean(checked[g.id]);
            return (
              <div key={g.id} className="rounded-xl bg-[var(--surface-elevated)] p-3.5 flex items-start gap-3">
                <button
                  type="button"
                  role="checkbox"
                  aria-checked={done}
                  aria-label={`Mark ${formatSpoilerText(g.name, spoilerSafe)} obtained`}
                  onClick={() => onToggleItem(g.id)}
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
                      <SpoilerText text={g.name} spoilerSafe={spoilerSafe} />
                    </p>
                    <span className="rounded px-2 py-0.5 text-[10px] font-mono font-semibold cmd-badge-amber">
                      {g.slot}
                    </span>
                  </div>
                  <p className="font-mono text-[11px] text-[var(--accent-sky)]">{g.baseAndMaxHone}</p>
                  <p className="text-[var(--ink-secondary)]">{g.innateAndSlots}</p>
                  <p className="text-[11px] text-[var(--ink-muted)]">
                    <SpoilerText text={g.whereToFind} spoilerSafe={spoilerSafe} />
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
