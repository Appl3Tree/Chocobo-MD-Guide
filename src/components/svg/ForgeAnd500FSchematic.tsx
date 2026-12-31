interface ForgeAnd500FSchematicProps {
  spoilerSafe: boolean;
}

export function ForgeAnd500FSchematic({ spoilerSafe }: ForgeAnd500FSchematicProps) {
  const floors = [
    { x: 20, color: 'var(--accent-amber)', badgeClass: 'cmd-badge-amber', tag: 'FLOORS 1–100', line1: 'Scholar + Camilla', line2: 'Appraise all drinks · 50F/99F' },
    { x: 234, color: 'var(--accent-sky)', badgeClass: 'cmd-badge-sky', tag: 'FLOORS 101–350', line1: 'Beastmaster + Camilla', line2: '150/199/250/299 · 350F Boss' },
    { x: 448, color: 'var(--accent-coral)', badgeClass: 'cmd-badge-coral', tag: 'FLOORS 351–450', line1: spoilerSafe ? '450F Dragon Boss' : '450F Shinryu', line2: 'Alexander Magicite + Slow!' },
    { x: 662, color: 'var(--accent-meadow)', badgeClass: 'cmd-badge-meadow', tag: 'FLOORS 499–500', line1: spoilerSafe ? '499F Weapon Boss' : '499F Omega', line2: 'Bookmark! 499F Exclusive Drop' },
  ];

  return (
    <div className="min-w-0 max-w-full rounded-2xl cmd-card p-4 space-y-2">
      <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-meadow)]">
        +99 Overhone Cap, ALL Brand Fusion & 500F Boss Loop
      </p>

      <div className="sm:hidden space-y-2.5 text-xs">
        <div className="rounded-xl cmd-callout-meadow p-3 space-y-1">
          <p className="font-bold text-[var(--ink-primary)]">
            ONLY 3 Items Reach +99 (+94 → +99): {spoilerSafe ? '99F Talons · 499F Talons · 95F Saddle' : 'Shinryu’s Talons · Alpha Talons · Omega Saddle'}
          </p>
          <p className="text-[var(--ink-secondary)]">
            • Safe Overhone: Dungeon Shop Traps = 100% success (3,000 Gil) vs. Freja’s autosave break risk!
          </p>
          <p className="text-[var(--ink-secondary)]">
            • Ribbon Collar blocks Slow (unlisted) but NOT Stun → No-Stun Brand is MANDATORY on Saddle!
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2">
          {floors.map((f) => (
            <div key={f.tag} className="min-w-0 rounded-xl bg-[var(--surface-elevated)] p-3 space-y-1">
              <span className={`inline-flex rounded px-2 py-0.5 font-mono text-[10px] font-bold ${f.badgeClass}`}>
                {f.tag}
              </span>
              <p className="font-bold text-[var(--ink-primary)]">{f.line1}</p>
              <p className="text-[11px] text-[var(--ink-secondary)]">{f.line2}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden sm:block w-full min-w-0 max-w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 248"
          className="block w-full h-auto"
          role="img"
          aria-label="Freja's Forge +99 Overhoning Rules, 6-Element ALL Brand Fusion, and Insatiable Hunger 500F Boss Loop"
        >
          <text x="20" y="28" className="svg-title" fontSize="13">
            FREJA’S FORGE (+99 CAP · ALL BRAND · NO-STUN) & ENDLESS 500F BOSS LOOP
          </text>

          <rect x="20" y="44" width="840" height="86" rx="12" className="svg-node-bg" strokeWidth="1.5" />
          <rect x="28" y="52" width="824" height="5" rx="2.5" fill="var(--accent-meadow)" />
          <text x="36" y="75" fontSize="12" fontWeight="700" className="svg-label">
            ONLY 3 Items Reach +99 (+94 → +99): {spoilerSafe ? '99F Talons · 499F Talons · 95F Saddle' : 'Shinryu’s Talons · Alpha Talons · Omega Saddle'}
          </text>
          <text x="36" y="96" fontSize="11" className="svg-sub">
            • Safe Overhone: Dungeon Shop Traps = 100% success (3,000 Gil) vs. Freja’s autosave break risk!
          </text>
          <text x="36" y="114" fontSize="11" className="svg-sub">
            • Ribbon Collar blocks Slow (unlisted) but NOT Stun → No-Stun Brand is MANDATORY on Saddle!
          </text>

          {floors.map((f) => (
            <g key={f.tag}>
              <rect x={f.x} y="144" width="198" height="88" rx="10" className="svg-node-bg" strokeWidth="1.25" />
              <rect x={f.x + 8} y="152" width="182" height="4" rx="2" fill={f.color} />
              <text x={f.x + 12} y="174" fontSize="10.5" fontWeight="700" fill={f.color} className="font-mono">
                {f.tag}
              </text>
              <text x={f.x + 12} y="195" fontSize="12" fontWeight="700" className="svg-label">
                {f.line1}
              </text>
              <text x={f.x + 12} y="215" fontSize="10.5" className="svg-sub">
                {f.line2}
              </text>
            </g>
          ))}
        </svg>
      </div>
    </div>
  );
}
