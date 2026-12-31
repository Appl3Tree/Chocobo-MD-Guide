import type { SuperbossEntry } from '../types/guide';

export const SUPERBOSSES_DATA: SuperbossEntry[] = [
  {
    id: 'sb-01-reaper',
    name: 'Reaper (Mog Reaper)',
    locations: 'Spawns when lingering too long on almost any dungeon floor',
    bpAndDrops: '1 BP (1 kill recruits!) · Best raw stat-stick Buddy (160 Base Atk + 99% EB!)',
    keyThreats: '~9,999–10,000 HP, acts TWICE per turn dealing 20% Max HP ignoring Barrier/defenses!',
    provenStrategy: 'Bring Freelancer (Job Lv. 8) + Camilla! Drop Chocobo’s HP safely (or use ??? fixed MaxHP−CurrentHP damage) combined with Camilla’s 396-damage Chocobash and Haste/Slow/Stun items for a clean 1-kill recruit.',
  },
  {
    id: 'sb-02-herox',
    name: 'Dungeon Hero X (Shop Trap Steal & Dungeon of Heroes! 5F)',
    locations: 'Shop Traps (Thief Memory ONLY — 0 BP!) · Dungeon of Heroes! 5F (5 BP Recruit)',
    bpAndDrops: 'Shop Trap: Thief Job Memory (NO BP!) · Dungeon of Heroes!: 5 BP (~3–5 clears)',
    keyThreats: 'Mog Beam X (3-tile wide, long-range high-damage beam); blocks Shop Trap exit.',
    provenStrategy: 'Shop Steal: Drink Haste, steal sparkling bag from BELOW, let buddy soak aggro, step perpendicular to Mog Beam X, reach stairs WITHOUT Teleport Wings! Dungeon of Heroes! (solo, no carry-in): use Poison Needles / Beastmaster / Knight Slow Burner.',
  },
  {
    id: 'sb-03-shinryu',
    name: '[[SPOILER:Dragon Superboss|Shinryu]]',
    spoilerAlias: 'Dragon Superboss (99F / 450F)',
    locations: 'Chocobo’s Memories 99F · Insatiable Hunger Endless 450F',
    bpAndDrops: '5 BP (1–2/kill) · ~20% drop: [[SPOILER:Dragon Superboss|Shinryu]]’s Talons (50 ATK, +94/+99 cap!)',
    keyThreats: 'Opens with Protect + Shell + Haste; telegraphed Atomic Ray line nuke.',
    provenStrategy: 'Bookmark before fighting on Normal! Turn 1: throw Alexander Magicite to dispel Protect/Shell. Inflict Slow, keep Beastmaster Haste/Brave up, step perpendicular to Atomic Ray, and burst with Damaging Drinks + Camilla Chocobash.',
  },
  {
    id: 'sb-04-omega',
    name: '[[SPOILER:Weapon Superboss|Omega]]',
    spoilerAlias: 'Weapon Superboss (49F / 499F)',
    locations: 'Mystery Dungeon 49F (Lv. 1, no bookmark) · Insatiable Hunger Endless 499F',
    bpAndDrops: '5 BP (1–2/kill) · 499F EXCLUSIVE drop: [[SPOILER:14th Job|Alpha]] Talons (+94/+99 cap!) + [[SPOILER:Weapon Superboss|Omega]] Saddle',
    keyThreats: 'Stun locks (Ribbon does NOT block Stun!), 6-tile Wave Cannon + Confuse, massive HP/DEF.',
    provenStrategy: 'Mandatory No-Stun Brand on Saddle! Open with Alexander Magicite, inflict Slow, sidestep Wave Cannon, throw 7–8+ Damaging Drinks (25% remaining HP), and spam Camilla Chocobash (or use 2P Co-op decoy in Mystery Dungeon 49F!). Bookmark before 499F!',
  },
  {
    id: 'sb-05-omg',
    name: '[[SPOILER:Rift Superboss|OMG]]',
    spoilerAlias: 'Interdimensional Rift Boss (5F)',
    locations: 'Interdimensional Rift 5F (Secret Ticket 4 after clearing Mystery Dungeon 50F)',
    bpAndDrops: '5 BP (distinct Extra Boss for Every Buddy!) · 6F grants [[SPOILER:14th Base Job|Alpha]] Job Memory',
    keyThreats: 'Cap 70, no carry-in items, no bookmark; relentless beam/status pressure.',
    provenStrategy: 'Bring Camilla (powered by your Lv. 8 Freelancer!), hoard Slow/Haste/Heal items on floors 1F–4F, and use 2P Co-op Buddy movement to dodge every charged attack cleanly.',
  },
];

export const HARD_MODE_AND_VERSION_MATRIX = [
  { label: 'Hard Mode (Locked at New Game · NO Trophy)', detail: '6 changes vs. Normal: 1) Stronger enemies everywhere; 2) Collapse wipes EQUIPPED Talons/Saddle/Collar + bag/Gil; 3) Single-use Bookmarks (deleted on resume); 4) Buddy revives ONLY on Crystal floors (10F / 100F); 5) HP regen every 3 steps (not 2); 6) Reduced EXP vs. lower-level foes.' },
  { label: 'Wii (2007/2008) & DS+ (2008) → Every Buddy! (2019)', detail: 'REMOVED: Pop-Up Duel card game & Romantic Phrases. REINTERPRETED: DS+ Cid’s Adventure folded into main story without level-reset. ADDED: Buddy System (144 base + 14 DLC), 2P Local Co-op, Hard Mode, Light/Dark elements, Beastmaster, Machinist & [[SPOILER:14th Job|Alpha]] (14 base jobs total).' },
  { label: 'PS4 vs. Switch Differences', detail: '100% identical content, 60 FPS target, 14 base jobs, 144 base buddies, 39 dungeons & 2P Co-op. PS4 has 34 PSN Trophies & slightly faster loads; Switch has portability & NO system/in-game trophy list. Both received JP physical retail copies with full English text.' },
  { label: 'Paid DLC Clarification (0 Playable Jobs Are DLC)', detail: 'All 14 playable jobs for Chocobo are 100% base game! The 14 DLC items ($1.99 ea. for 13 + [[SPOILER:14th Job|Alpha]] bundled digitally) are Buddy Chocobos (+100% EB) — strictly optional and excluded from all 34 trophies.' },
];
