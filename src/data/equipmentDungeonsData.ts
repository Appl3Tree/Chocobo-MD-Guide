import type { GearEntry } from '../types/guide';

export const ENDGAME_GEAR_DATA: GearEntry[] = [
  { id: 'gear-01-shinryu-talons', name: '[[SPOILER:Dragon Superboss|Shinryu]]’s Talons (+99 Cap!)', slot: 'Talon', baseAndMaxHone: '50 ATK · +94 (+99 Overhoned = 149 Total)', innateAndSlots: 'Up to 7 open slots (random slot count!) · Built-in Rustproof (takes no Brand slot — no Gold Brand needed!)', whereToFind: '[[SPOILER:Dragon Superboss|Shinryu]] (5% drop on Chocobo’s Memories 99F; rare drop on Endless 450F — not guaranteed!). Bookmark on Normal!' },
  { id: 'gear-02-alpha-talons', name: '[[SPOILER:14th Job|Alpha]] Talons (+99 Cap — 499F Exclusive!)', slot: 'Talon', baseAndMaxHone: '50 ATK · +94 (+99 Overhoned = 149 Total)', innateAndSlots: 'Up to 7 open slots (random slot count!) · Built-in Rustproof (takes no Brand slot — no Gold Brand needed!)', whereToFind: 'Rare drop from [[SPOILER:Weapon Superboss|Omega]] at Insatiable Hunger Endless 499F only. On Normal, Bookmark before the fight and vary the finishing turns on retries.' },
  { id: 'gear-03-irma-talons', name: 'Irma’s Talons (Best Easy 7-Slot 500F Talon)', slot: 'Talon', baseAndMaxHone: '48 ATK · +90 (+95 Overhoned = 143 Total)', innateAndSlots: 'Up to 7 slots · Can rust (add a Gold Brand!). CANNOT reach +99.', whereToFind: 'Chocobo’s Memories 80F–99F (also an 80% drop from 68F–93F Bahamut Duels!); easiest 7-slot farm on Endless Insatiable Hunger 1F–10F.' },
  { id: 'gear-04-genji-talons', name: 'Genji’s Talons', slot: 'Talon', baseAndMaxHone: '46 ATK · +80 (+85 Overhoned = 131 Total)', innateAndSlots: 'Up to 7 slots · Can rust.', whereToFind: 'Chocobo’s Memories 80F–89F (required for the 59 Talons trophy).' },
  { id: 'gear-05-omega-saddle', name: '[[SPOILER:Weapon Superboss|Omega]] Saddle (+99 Cap!)', slot: 'Saddle', baseAndMaxHone: '50 DEF · +94 (+99 Overhoned = 149 Total)', innateAndSlots: 'Up to 7 open slots (random slot count!) · Built-in Rustproof (takes no Brand slot; no built-in elemental resistance).', whereToFind: '[[SPOILER:Final Story Boss|The Destroyer]] (Chocobo’s Memories 95F, 5% drop — not guaranteed!) or [[SPOILER:Weapon Superboss|Omega]] (Endless 499F, rare drop). Bookmark on Normal!' },
  { id: 'gear-06-volg-saddle', name: 'Volg’s Saddle (Best Easy 7-Slot 500F Saddle)', slot: 'Saddle', baseAndMaxHone: '48 DEF · +90 (+95 Overhoned = 143 Total)', innateAndSlots: 'Up to 7 slots · Can rust (add a Gold Brand!). CANNOT reach +99.', whereToFind: 'Chocobo’s Memories 80F–99F (also stealable from 68F–93F Bahamut Duels!); easiest 7-slot farm on Endless Insatiable Hunger 1F–10F.' },
  { id: 'gear-07-ribbon-collar', name: 'Ribbon Collar (Stun Quirk!)', slot: 'Collar', baseAndMaxHone: '9-Status Immunity Collar', innateAndSlots: 'Blocks Sleep, Poison, Slow (unlisted), Blind, Silence, Immobilize, Confuse, Power Break & Armor Break — DOES NOT BLOCK STUN!', whereToFind: 'Guardian of the Dark 41F–50F, Chocobo’s Memories (60% from 95F boss!), Pain for Gain, Rift 2F/4F Cactuars (25%), Insatiable Hunger.' },
  { id: 'gear-08-map-sp-collars', name: 'Map Collar, SP Collar & Appraiser’s Collar', slot: 'Collar', baseAndMaxHone: 'Utility Collars (28 Total Collars)', innateAndSlots: 'Map = full floor, traps & enemies (great for 500F); SP = 0.08 SP/turn (+60%); Appraiser = auto-identifies items.', whereToFind: 'Chocobo’s Memories & Guardian of the Dark. Remember: all 59 Talons, 53 Saddles, and 28 Collars must be APPRAISED!' },
];

export const FORGE_AND_BRAND_RULES = [
  {
    title: 'Only 3 Items Can Reach +99 (Overhone Trick!)',
    detail: 'Only [[SPOILER:Dragon Superboss|Shinryu]]’s Talons, [[SPOILER:14th Job|Alpha]] Talons, and [[SPOILER:Weapon Superboss|Omega]] Saddle cap at +94 and overhone +5 to +99 (Irma’s and Volg’s cap at +90/+95!). Overhoning at Freja’s Forge can fail and autosaves — use Dungeon Shop Traps (100% guaranteed for 3,000 Gil!) or Polishing Creams inside dungeons instead.',
  },
  {
    title: '6-Element ALL Brand Fusion & Built-In Rustproof',
    detail: 'Fusing Fire, Water, Ice, Thunder, Wind, and Earth (NOT Light or Dark) onto a 6+ slot item merges them into 1 ALL Brand (freeing 5 slots and unlocking Six Elements!). The three +99 endgame pieces have built-in Rustproof that takes zero Brand slots, while gear with a built-in Brand like Treasure Talons keeps its base effect even if you erase its visible Brand.',
  },
  {
    title: 'Recommended 7-Slot Talon Build (NO Drain Brand Exists!)',
    detail: '1) Tri-Attack (Wide — hits 3 forward tiles), 2) Critical, 3) Slow (crucial against Haste bosses!), 4) Stun or Sleep, 5) Poison or Rage (+5 Attack), 6) Rustproof (Gold) on Irma’s / open slot on +99 gear, 7) ALL Brand (optional: putting ALL Brand on Talons lowers damage against bosses that resist all elements like Bahamut and Tonberries — swap for Dragon or Floater Basher if you prefer!).',
  },
  {
    title: 'Mandatory 7-Slot Saddle Build (No-Stun Is Essential!)',
    detail: '1) ALL Brand (mandatory for 500F!), 2) No-Stun (from No-Stun Saddle — MANDATORY because Ribbon Collar does NOT block Stun!), 3) Evasion (Mirage), 4) Lightweight (+2 steps per 1% Food), 5) Stealth (sleeping foes stay asleep), 6) Reduce Dark (not covered by ALL), 7) Rustproof (Gold) on Volg’s / Life or Anti-Theft on [[SPOILER:Weapon Superboss|Omega]] Saddle.',
  },
];
