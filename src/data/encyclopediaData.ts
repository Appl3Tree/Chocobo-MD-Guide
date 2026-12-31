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
    name: 'Dungeon Hero X (Item Shop Trap Steal & Dungeon of Heroes! 5F)',
    locations: 'Item Shop Traps (Thief Memory ONLY — 0 BP!) · Dungeon of Heroes! 5F of 6F (5 BP Recruit)',
    bpAndDrops: 'Item Shop Trap: Thief Job Memory (NO BP!) · Dungeon of Heroes!: 5 BP total',
    keyThreats: 'Swift (2 actions/turn), full-room wall knockback strike, and 2-turn charged Mog Beam X (3-tile-wide 10-tile line for 777 fixed dmg, or 77 self-dmg fail!). Immune to Stun.',
    provenStrategy: 'Shop Steal (Item shops only, not Forge): Drink Haste, steal sparkling bag from BELOW, let buddy soak aggro, step perpendicular to Mog Beam X, reach floor stairs WITHOUT Teleport Wings! Dungeon of Heroes! 5F (solo, Cap 99, no carry-in): bait Hero X within 2 tiles of the 8 corner Giant Mines while Blinded/Immobilized/Slowed or under Angel’s Robe for 999-dmg blasts, heal on center Cure traps, and finish with 3F–4F Lizard Explosive Drinks & Poison Books/Needles.',
  },
  {
    id: 'sb-03-shinryu',
    name: '[[SPOILER:Dragon Superboss|Shinryu]]',
    spoilerAlias: 'Dragon Superboss (99F / 450F)',
    locations: 'Chocobo’s Memories 99F · Insatiable Hunger Endless 450F',
    bpAndDrops: '5 BP (1–2/kill) · Low-chance probabilistic drop (~5% datamined, random slots): [[SPOILER:Dragon Superboss|Shinryu]]’s Talons (+94/+99 cap!)',
    keyThreats: '20,000/23,984 HP; opens with Protect + Shell + Haste; telegraphed 10-tile Atomic Ray Fire line nuke.',
    provenStrategy: 'Bookmark before fighting on Normal! Turn 1: throw Alexander Magicite to dispel Protect/Shell/Haste. Inflict Slow, keep Beastmaster Haste/Brave up, step perpendicular to Atomic Ray, and burst with Damaging Drinks + Camilla Chocobash.',
  },
  {
    id: 'sb-04-omega',
    name: '[[SPOILER:Weapon Superboss|Omega]]',
    spoilerAlias: 'Weapon Superboss (49F / 499F)',
    locations: 'Mystery Dungeon 49F (Lv. 1, no bookmark) · Insatiable Hunger Endless 499F',
    bpAndDrops: '5 BP (1–2/kill) · 499F EXCLUSIVE low-chance probabilistic drop (NOT guaranteed!): [[SPOILER:14th Job|Alpha]] Talons (+94/+99 cap!) + [[SPOILER:Weapon Superboss|Omega]] Saddle',
    keyThreats: 'Stun locks (Ribbon does NOT block Stun!), Accelerator Haste, Erase buff wipes, burning floor tiles (49F), 6-tile Wave Cannon + Confuse, massive HP/DEF; immune to most statuses except Slow.',
    provenStrategy: 'Endless 499F: Mandatory No-Stun Brand on Saddle + Ribbon Collar. If farming on Normal, Bookmark before the fight and vary the turn count or finishing attack after reloading. Open with Alexander Magicite + Slow (re-Slow every Accelerator!), sidestep Wave Cannon, chuck 7–8+ Damaging Drinks + Camilla Chocobash. Mystery Dungeon 49F: save Polishing Creams for 40F–48F gear, hoard Slow/Haste/Angel’s Robes/Meteor Books & use 2P Co-op decoy positioning.',
  },
  {
    id: 'sb-05-omg',
    name: '[[SPOILER:Rift Superboss|OMG]]',
    spoilerAlias: 'Interdimensional Rift Boss (5F)',
    locations: 'Interdimensional Rift 5F (6F total · Secret Ticket 4 after Mystery Dungeon 50F)',
    bpAndDrops: '5 BP (distinct Extra Boss for Every Buddy!) · 6F grants [[SPOILER:14th Base Job|Alpha]] Job Memory',
    keyThreats: 'Cap 70, buddy allowed, no carry-in, unidentified items, Curse traps & Lamia Queen Cursed Dance (1F–2F). 6,000/7,195 HP, starts with Shell; 10 attacks: [[SPOILER:Room-Wide Finisher|Omega Attack]] (3T zappy circle, room-wide nuke), Flamethrower (2T fire cross), All-Range Attack (4T overhead particles, 3-tile AoE), Mustard Bomb (6-tile Stun), Spread Missile (6-tile Immobilize), Electric Slide (2T ground rings, 1-tile + Power/Armor Break), Wave Cannon (2T cyan cross + Confuse, ignores Mind/Shell), Self-Repair (5% heal + status cure + Protect↔Shell toggle), Encircle (6-tile buff wipe), Accelerator (Haste).',
    provenStrategy: 'Hunt 2F/4F Cactuars for Ribbon Collar (25% — blocks Immobilize/Confuse/Breaks!) and 3F/4F Belials for No-Stun Saddle (blocks Mustard Bomb!), plus Slow/Haste/Damaging Drinks & Angel’s Robes on 1F–4F. Pop Angel’s Robe / Manaward against [[SPOILER:Room-Wide Finisher|Omega Attack]] & Wave Cannon; sidestep Flamethrower/Wave Cannon off cardinal lines; back 4+ tiles from All-Range Attack; keep Buddy ahead to soak Encircle; immediately Slow every Accelerator; unleash magic once Self-Repair flips Shell → Protect; interrupt charges with Blind/Confuse/Stun & use 2P Co-op dodging if desired.',
  },
];

export const HARD_MODE_AND_VERSION_MATRIX = [
  { label: 'Hard Mode (Locked at New Game · NO Trophy)', detail: '6 changes vs. Normal: 1) Stronger enemies everywhere; 2) Collapse wipes EQUIPPED Talons/Saddle/Collar + bag/Gil; 3) Single-use Bookmarks (deleted on resume); 4) Buddy revives ONLY on Crystal floors (10F / 100F); 5) HP regen every 3 steps (not 2); 6) Reduced EXP vs. lower-level foes.' },
  { label: 'Wii (2007/2008) & DS+ (2008) → Every Buddy! (2019)', detail: 'DO NOT use Wii walkthroughs for Every Buddy! floor counts, item locations, forging, or event order (they differ materially!). REMOVED: Pop-Up Duel & Romantic Phrases. REINTERPRETED: DS+ Cid’s Adventure folded into main story without level-reset. ADDED: Buddy System (144 base + 14 DLC), 2P Local Co-op, Hard Mode, Light/Dark elements, Beastmaster, Machinist & [[SPOILER:14th Job|Alpha]] (14 base jobs total).' },
  { label: 'PS4 vs. Switch Differences', detail: '100% identical content, 60 FPS target, 14 base jobs, 144 base buddies, 39 dungeons & 2P Co-op. PS4 has 34 PSN Trophies & slightly faster loads; Switch has portability & NO system/in-game trophy list. Both received JP physical retail copies with full English text.' },
  { label: 'Paid DLC Clarification (0 Playable Jobs Are DLC)', detail: 'All 14 playable jobs for Chocobo are 100% base game! The 14 DLC items ($1.99 ea. for 13 + [[SPOILER:14th Job|Alpha]] bundled digitally) are Buddy Chocobos (+100% EB) — strictly optional and excluded from all 34 trophies.' },
];
