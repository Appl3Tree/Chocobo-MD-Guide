import type { SuperbossEntry } from '../types/guide';

export const SUPERBOSSES_DATA: SuperbossEntry[] = [
  {
    id: 'sb-01-reaper',
    name: 'Reaper (Mog Reaper)',
    locations: 'Spawns when staying too long on almost any dungeon floor',
    bpAndDrops: '1 BP (1 kill recruits!) · Highest raw-attack Buddy (160 Base Attack + 99% Equipment Bonus!)',
    keyThreats: 'About 10,000 HP (reported; not confirmed). Acts twice per turn, dealing 20% of your max HP while ignoring Barrier and defenses.',
    provenStrategy: 'Bring Freelancer (Job Lv. 8) + Camilla! Lower Chocobo’s HP safely and use ??? (deals MaxHP − CurrentHP fixed damage) alongside Camilla’s 396-damage Chocobash plus Haste, Slow, or Stun items for a clean 1-kill recruit.',
  },
  {
    id: 'sb-02-herox',
    name: 'Dungeon Hero X (Item Shop Trap Steal & Dungeon of Heroes! 5F)',
    locations: 'Item Shop Traps (Thief Memory ONLY — 0 BP!) · Dungeon of Heroes! 5F of 6F (5 BP Recruit)',
    bpAndDrops: 'Item Shop Trap: Thief Job Memory (NO BP!) · Dungeon of Heroes!: 5 BP total',
    keyThreats: 'Swift (2 actions per turn), full-room wall knockback strike, and 2-turn charged Mog Beam X (3-tile-wide 10-tile line for 777 fixed damage, or a 77 self-damage misfire!). Immune to Stun.',
    provenStrategy: 'Shop Steal (Item shops only, not Forge): Drink Haste, steal the sparkling sack from BELOW, let your Buddy pull his attention, step sideways out of Mog Beam X, and reach the stairs on foot WITHOUT Teleport Wings! Dungeon of Heroes! 5F (solo, Cap 99, no carry-in): lure Hero X within 2 tiles of the 8 corner Giant Mines while Blinded, Immobilized, Slowed, or under an Angel’s Robe for 999-damage blasts, heal on the center Cure Traps, and finish with 3F–4F Lizard Explosive Drinks and Poison Books or Needles.',
  },
  {
    id: 'sb-03-shinryu',
    name: '[[SPOILER:Dragon Superboss|Shinryu]]',
    spoilerAlias: 'Dragon Superboss (99F / 450F)',
    locations: 'Chocobo’s Memories 99F · Insatiable Hunger Endless 450F',
    bpAndDrops: '5 BP (1–2 per kill) · [[SPOILER:Dragon Superboss|Shinryu]]’s Talons (+94/+99 cap, random Brand slots): 5% drop on 99F; rare drop on Endless 450F (exact 450F rate not confirmed — not guaranteed!).',
    keyThreats: '20,000 HP (Normal) / 23,984 HP (Hard); opens with Protect, Shell, and Haste; charges a 10-tile Atomic Ray Fire beam in a straight line.',
    provenStrategy: 'Bookmark before fighting on Normal! Turn 1: throw Alexander Magicite to strip Protect, Shell, and Haste. Inflict Slow, keep Beastmaster Haste and Bravery active, step sideways out of Atomic Ray, and burst with Damaging Drinks + Camilla’s Chocobash.',
  },
  {
    id: 'sb-04-omega',
    name: '[[SPOILER:Weapon Superboss|Omega]]',
    spoilerAlias: 'Weapon Superboss (49F / 499F)',
    locations: 'Mystery Dungeon 49F (Lv. 1, no bookmark) · Insatiable Hunger Endless 499F',
    bpAndDrops: '5 BP (1–2 per kill) · Rare 499F drops: [[SPOILER:14th Job|Alpha]] Talons (499F exclusive) and [[SPOILER:Weapon Superboss|Omega]] Saddle. Exact drop rates are not confirmed.',
    keyThreats: 'Exact 499F HP is not confirmed. Watch for Stun (Ribbon Collar does not block it), Accelerator Haste, Erase buff wipes, burning floor tiles (49F), and 6-tile Wave Cannon with Confuse. Slow works even though most other status effects don’t.',
    provenStrategy: 'Endless 499F: Mandatory No-Stun Brand on your Saddle + Ribbon Collar. If farming on Normal, Bookmark before the fight and vary the turn count or finishing attack after reloading. Open with Alexander Magicite + Slow (re-Slow every Accelerator!), step sideways out of Wave Cannon, throw 7–8+ Damaging Drinks + Camilla’s Chocobash. Mystery Dungeon 49F (1,200 HP Normal / 1,439 HP Hard): save Polishing Creams for 40F–48F gear, hoard Slow/Haste/Angel’s Robes/Meteor Books, and use 2-Player Co-op decoy positioning if desired.',
  },
  {
    id: 'sb-05-omg',
    name: '[[SPOILER:Rift Superboss|OMG]]',
    spoilerAlias: 'Interdimensional Rift Boss (5F)',
    locations: 'Interdimensional Rift 5F (6F total · Secret Ticket 4 after Mystery Dungeon 50F)',
    bpAndDrops: '5 BP (separate Extra Boss for Every Buddy!) · 6F grants [[SPOILER:14th Base Job|Alpha]] Job Memory',
    keyThreats: 'Cap 70, Buddy allowed, no carry-in, unidentified items, Curse traps & Lamia Queen Cursed Dance (1F–2F). 6,000 HP (Normal) / 7,195 HP (Hard), starts with Shell; 10 attacks: [[SPOILER:Room-Wide Finisher|Omega Attack]] (3-turn glowing circle, room-wide nuke), Flamethrower (2-turn fire cross), All-Range Attack (4-turn overhead particles, 3-tile area), Mustard Bomb (6-tile Stun), Spread Missile (6-tile Immobilize), Electric Slide (2-turn ground rings, 1-tile + Power/Armor Break), Wave Cannon (2-turn cyan cross + Confuse, ignores Mind/Shell), Self-Repair (5% heal + status cure + Protect↔Shell swap), Encircle (6-tile buff wipe), Accelerator (Haste).',
    provenStrategy: 'Hunt 2F/4F Cactuars for a Ribbon Collar (25% — blocks Immobilize, Confuse, and Breaks!) and 3F/4F Belials for a No-Stun Saddle (blocks Mustard Bomb!), plus Slow/Haste/Damaging Drinks and Angel’s Robes on 1F–4F. Pop Angel’s Robe or Manaward against [[SPOILER:Room-Wide Finisher|Omega Attack]] and Wave Cannon; step diagonally off straight cross lines for Flamethrower and Wave Cannon; back 4+ tiles away from All-Range Attack; keep your Buddy ahead to soak Encircle; immediately Slow every Accelerator; unleash magic once Self-Repair flips Shell → Protect; interrupt charges with Blind, Confuse, or Stun and use 2-Player Co-op dodging if desired.',
  },
];

export const HARD_MODE_AND_VERSION_MATRIX = [
  { label: 'Hard Mode (Locked at New Game · NO Trophy)', detail: '6 changes vs. Normal: 1) Stronger enemies everywhere (×1.00 to ×1.50 stats depending on monster); 2) Knockout wipes EQUIPPED Talons, Saddle, and Collar plus your bag and Gil; 3) Single-use Bookmarks (deleted on resume, disabled on boss floors); 4) Your Buddy revives ONLY on Change Crystal floors (10F / 100F); 5) HP recovers every 3 turns (not 2); 6) Reduced EXP against lower-level foes.' },
  { label: 'Wii (2007/2008) & DS+ (2008) → Every Buddy! (2019)', detail: 'Wii guides do not match Every Buddy! — floor counts, item locations, forging, and event order changed significantly. REMOVED: Pop-Up Duel & Romantic Phrases. REWORKED: DS+ Cid’s Adventure was folded into the main story without resetting your level. ADDED: Buddy System (144 base + 14 DLC), 2-Player Local Co-op, Hard Mode, Light/Dark elements, Beastmaster, Machinist & [[SPOILER:14th Job|Alpha]] (14 base jobs total).' },
  { label: 'PS4 vs. Switch Differences', detail: 'Identical gameplay, 60 FPS target, 14 base jobs, 144 base buddies, 39 dungeons & 2-Player Co-op. PS4 has 34 PSN Trophies and slightly faster loads; Switch adds portability with no built-in trophy list. Both received Japanese physical retail copies with full English text.' },
  { label: 'Paid DLC Clarification (0 Playable Jobs Are DLC)', detail: 'All 14 playable jobs for Chocobo are 100% base game! The 14 DLC items ($1.99 each for 13 + [[SPOILER:14th Job|Alpha]] bundled digitally) are Buddy Chocobos (+100% Equipment Bonus) — completely optional and excluded from all 34 trophies.' },
];
