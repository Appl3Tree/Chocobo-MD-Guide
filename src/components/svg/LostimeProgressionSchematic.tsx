interface LostimeProgressionSchematicProps {
  spoilerSafe: boolean;
  checked: Record<string, boolean>;
  onSelectStop: (stopId: string) => void;
}

export function LostimeProgressionSchematic({
  spoilerSafe,
  checked,
  onSelectStop,
}: LostimeProgressionSchematicProps) {
  const nodes = [
    {
      id: 'wt-03-ch2-flame-22f',
      x: 20,
      y: 66,
      w: 196,
      h: 112,
      accent: 'var(--accent-amber)',
      badgeClass: 'cmd-badge-amber',
      tag: 'CHAPTERS I–III',
      title: 'Flame (22F) & Water (30F)',
      sub1: 'Camilla + Beastmaster (Silo)',
      sub2: 'Thief Steal · Scholar 10F',
    },
    {
      id: 'wt-10-dark-50f',
      x: 236,
      y: 66,
      w: 196,
      h: 112,
      accent: 'var(--accent-sky)',
      badgeClass: 'cmd-badge-sky',
      tag: 'CHAPTERS IV–V',
      title: 'Light · Ruins (45F) · Dark',
      sub1: 'Dark Knight 30F · Ninja · Dark 50F',
      sub2: 'Unlocks Pain for Gain (JP!)',
    },
    {
      id: 'wt-12-choco-99f',
      x: 452,
      y: 66,
      w: 196,
      h: 112,
      accent: 'var(--accent-coral)',
      badgeClass: 'cmd-badge-coral',
      tag: 'CHAPTER VI (99F)',
      title: 'Chocobo’s Memories → Rift',
      sub1: spoilerSafe ? '99F Dragon → 50F Lv.1 → Rift' : '99F Shinryu → 49F Omega → OMG',
      sub2: spoilerSafe ? 'ALL Brand + 14th Base Job' : 'ALL Brand + Alpha Base Job',
    },
    {
      id: 'wt-16-endless-500f',
      x: 668,
      y: 66,
      w: 192,
      h: 112,
      accent: 'var(--accent-meadow)',
      badgeClass: 'cmd-badge-meadow',
      tag: 'ENDLESS 500F',
      title: 'Insatiable Hunger (500F)',
      sub1: '51F First Clear → Endless',
      sub2: spoilerSafe ? '499F Exclusive +99 Talons!' : '499F Omega → Alpha Talons!',
    },
  ];

  return (
    <div className="min-w-0 max-w-full rounded-2xl cmd-card p-4 space-y-2">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-amber)]">
          Lostime 6-Chapter & 500F Roadmap · Click any stage to jump
        </p>
        <span className="text-[11px] text-[var(--ink-muted)]">
          0 Permanent Missables · Incomplete Memories Move to Church Mirrors
        </span>
      </div>

      <div
        className="sm:hidden space-y-2"
        role="group"
        aria-label="Chocobo's Mystery Dungeon Every Buddy 6-Chapter and 500F Endless Progression Schematic"
      >
        {nodes.map((n) => {
          const done = Object.prototype.hasOwnProperty.call(checked, n.id) && checked[n.id];
          return (
            <button
              key={n.id}
              type="button"
              onClick={() => onSelectStop(n.id)}
              aria-label={`${n.tag}: ${n.title} — ${n.sub1}. ${n.sub2}${done ? ' (Completed)' : ''}`}
              className="w-full min-w-0 rounded-xl bg-[var(--surface-elevated)] border border-[var(--border-subtle)] p-3 text-left space-y-1 hover:border-[var(--accent-amber)] transition-all"
            >
              <span className={`inline-flex rounded px-2 py-0.5 font-mono text-[10px] font-bold ${n.badgeClass}`}>
                {n.tag} {done ? '✓' : ''}
              </span>
              <p className="text-sm font-bold text-[var(--ink-primary)]">{n.title}</p>
              <p className="text-xs text-[var(--ink-secondary)]">{n.sub1}</p>
              <p className="text-[11px] text-[var(--ink-muted)]">{n.sub2}</p>
            </button>
          );
        })}
        <p className="rounded-lg bg-[var(--surface-elevated)] px-3 py-2 text-[11px] text-[var(--ink-secondary)]">
          Dungeon Master Quirk: Clear all 39 dungeons → read “Letter from Everyone” → inspect abandoned train (far left of town)!
        </p>
      </div>

      <div className="hidden sm:block w-full min-w-0 max-w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 236"
          className="block w-full h-auto"
          role="group"
          aria-label="Chocobo's Mystery Dungeon Every Buddy 6-Chapter and 500F Endless Progression Schematic"
        >
          <text x="20" y="30" className="svg-title" fontSize="13" aria-hidden="true">
            EVERY BUDDY! — 100% ROADMAP (CH. I–V → PAIN FOR GAIN → 99F → RIFT → 500F)
          </text>
          <text x="20" y="49" className="svg-sub" fontSize="11" aria-hidden="true">
            All 14 playable jobs & 144 trophy buddies are 100% base game — 0 paid DLC required for Platinum!
          </text>

          {[216, 432, 648].map((ax) => (
            <g key={ax} aria-hidden="true">
              <line x1={ax} y1="122" x2={ax + 16} y2="122" stroke="var(--border-strong)" strokeWidth="2" />
              <polygon points={`${ax + 20},122 ${ax + 12},117 ${ax + 12},127`} fill="var(--accent-amber)" />
            </g>
          ))}

          {nodes.map((n) => {
            const done = Object.prototype.hasOwnProperty.call(checked, n.id) && checked[n.id];
            return (
              <g
                key={n.id}
                role="button"
                tabIndex={0}
                aria-label={`${n.tag}: ${n.title} — ${n.sub1}. ${n.sub2}${done ? ' (Completed)' : ''}`}
                className="cursor-pointer svg-interactive-node"
                onClick={() => onSelectStop(n.id)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectStop(n.id);
                  }
                }}
              >
                <rect x={n.x} y={n.y} width={n.w} height={n.h} rx="12" className="svg-node-bg" strokeWidth="1.5" />
                <rect x={n.x + 8} y={n.y + 8} width={n.w - 16} height="5" rx="2.5" fill={n.accent} />
                <text x={n.x + 12} y={n.y + 32} fontSize="10.5" fontWeight="700" fill={n.accent} className="font-mono">
                  {n.tag} {done ? '✓' : ''}
                </text>
                <text x={n.x + 12} y={n.y + 54} fontSize="13" fontWeight="700" className="svg-label">
                  {n.title}
                </text>
                <text x={n.x + 12} y={n.y + 76} fontSize="11" className="svg-sub">
                  {n.sub1}
                </text>
                <text x={n.x + 12} y={n.y + 96} fontSize="10.5" className="svg-sub">
                  {n.sub2}
                </text>
              </g>
            );
          })}

          <rect x="20" y="194" width="840" height="30" rx="8" className="svg-node-bg" strokeWidth="1" aria-hidden="true" />
          <text x="34" y="213" fontSize="11" className="svg-sub" aria-hidden="true">
            Dungeon Master Quirk: Clear all 39 dungeons → read "Letter from Everyone" → inspect abandoned train (far left of town)!
          </text>
        </svg>
      </div>
    </div>
  );
}
