interface JobsAndBuddyScaleSchematicProps {
  spoilerSafe: boolean;
}

export function JobsAndBuddyScaleSchematic({ spoilerSafe }: JobsAndBuddyScaleSchematicProps) {
  return (
    <div className="rounded-2xl cmd-card p-4 space-y-2">
      <p className="text-xs font-mono font-semibold uppercase tracking-wider text-[var(--accent-sky)]">
        14 Base Jobs (231,140 JP) & 144 Base Buddies Scaling Blueprint
      </p>
      <div className="w-full overflow-x-auto">
        <svg
          viewBox="0 0 880 232"
          className="w-full min-w-[660px] h-auto"
          role="img"
          aria-label="14 Base Playable Jobs and 144 Base Buddies Equipment Bonus Scaling Blueprint"
        >
          <text x="20" y="28" className="svg-title" fontSize="13">
            14 BASE PLAYABLE JOBS (0 PAID DLC JOBS!) & 144-BUDDY ROSTER BREAKDOWN
          </text>

          <rect x="20" y="46" width="406" height="168" rx="12" className="svg-node-bg" strokeWidth="1.5" />
          <rect x="28" y="54" width="390" height="5" rx="2.5" fill="var(--accent-amber)" />
          <text x="36" y="78" fontSize="12.5" fontWeight="700" className="svg-label">
            14 Base Jobs · Lv. 8 Mastery = 231,140 Total JP
          </text>
          <text x="36" y="102" fontSize="11.5" className="svg-sub">
            • 10 Wii + Red Mage (DS+) + Beastmaster / Machinist / {spoilerSafe ? '14th Job' : 'Alpha'}
          </text>
          <text x="36" y="124" fontSize="11.5" className="svg-sub">
            • 500F Trio: Freelancer Lv.8 (Camilla!) + Scholar + Beastmaster
          </text>
          <text x="36" y="146" fontSize="11.5" className="svg-sub">
            • #1 JP Farm: Pain for Gain (150/300/1,000 JP + 20k Gil/run)
          </text>
          <text x="36" y="172" fontSize="10.2" fill="var(--accent-amber)" className="font-mono">
            JP Tiers: 12,700 · 15,240 · 17,780 · 19,050 (doubles/level)
          </text>
          <text x="36" y="194" fontSize="10.5" className="svg-sub">
            Paid DLC ($1.99 ea.) = Buddy Chocobos ONLY — NOT playable jobs!
          </text>

          <rect x="446" y="46" width="414" height="168" rx="12" className="svg-node-bg" strokeWidth="1.5" />
          <rect x="454" y="54" width="398" height="5" rx="2.5" fill="var(--accent-sky)" />
          <text x="462" y="78" fontSize="12.5" fontWeight="700" className="svg-label">
            144 Base Trophy Buddies (+ 14 Optional DLC = 158)
          </text>
          <text x="462" y="102" fontSize="11.5" className="svg-sub">
            • 14 Characters (0 BP) · 112 Monsters (26 Families) · 18 Bosses
          </text>
          <text x="462" y="124" fontSize="11.5" className="svg-sub">
            • Camilla (2 SP, 396 AoE) · Keeper (+83% Bonus Megaflare)
          </text>
          <text x="462" y="146" fontSize="11.5" className="svg-sub">
            • Reaper (1 BP, +99% Bonus) · Hero X (5 BP, Heroes! ONLY)
          </text>
          <text x="462" y="172" fontSize="10.2" fill="var(--accent-sky)" className="font-mono">
            Unrecruitable: {spoilerSafe ? 'Final Story Boss' : 'The Destroyer'} · DLC Excluded from Trophies
          </text>
          <text x="462" y="194" fontSize="10.5" className="svg-sub">
            2P Local Co-op: Player 2 moves Buddy freely every single turn!
          </text>
        </svg>
      </div>
    </div>
  );
}
