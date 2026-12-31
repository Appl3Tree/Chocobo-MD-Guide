import type { ArcId, NavTabId, PlatformMode } from '../types/guide';

export const GUIDE_SLUG = 'chocobo-md';
export const GUIDE_TITLE = "Chocobo's Mystery Dungeon Every Buddy!";
export const GUIDE_SUBTITLE = '100% Memory Codex — 14 Base Jobs, 144 Buddies, +99 Forge, 500F Endless & PS4 Platinum';

export const STORAGE_KEY = 'chocoboMdGuide.state.v2';
export const THEME_STORAGE_KEY = 'chocoboMdGuide.theme';
export const COMPANION_STORAGE_KEY = 'ff-guides:companion:chocobo-md';

export const ARC_META: {
  id: ArcId;
  order: number;
  label: string;
  shortLabel: string;
  scope: string;
  highlight?: string;
}[] = [
  { id: 'story-ch1-3', order: 1, label: 'Chapters I–III: Sands, Flame (22F) & Water (30F)', shortLabel: 'Ch. I–III', scope: 'Knight, White/Black Mage, Thief, Dragoon, Scholar', highlight: 'FLAME = 22F (PHOENIX 22F)' },
  { id: 'story-ch4-5', order: 2, label: 'Chapters IV–V: Light (40F), Ruins (45F) & Dark (50F)', shortLabel: 'Ch. IV–V', scope: 'Dark Knight, Ninja, Ancient Ruins 45F, Final Story Boss', highlight: 'ANCIENT RUINS = 45F' },
  { id: 'memories', order: 3, label: 'Town & Retro-Character Memory Dungeons', shortLabel: 'Memories', scope: 'Beastmaster, Red Mage, Dancer, Machinist, Camilla & Keeper', highlight: '0 MISSABLE (CHURCH MIRRORS)' },
  { id: 'postgame-ch6', order: 4, label: 'Chapter VI: Chocobo’s Memories (99F) & Secret Tickets', shortLabel: 'Ch. VI (99F)', scope: 'Six Elements, Dungeon of Heroes!, Mystery 50F, Rift 6F', highlight: 'ALL BRAND + 14TH BASE JOB' },
  { id: 'endless-500f', order: 5, label: 'Insatiable Hunger (51F → 500F Endless Loop)', shortLabel: '500F Endless', scope: '500F Boss Loop · 450F & 499F Exclusive +99 Drops', highlight: '499F EXCLUSIVE +99 TALONS!' },
];

export const PLATFORM_META: Record<
  PlatformMode,
  {
    label: string;
    shortLabel: string;
    summary: string;
  }
> = {
  'ps4-platinum': {
    label: 'PS4 — Beak Performance Platinum (34 Trophies)',
    shortLabel: 'PS4 Platinum',
    summary:
      '34 Trophies (1P / 5G / 12S / 16B = 1,350 pts). Zero online, zero missable, zero Hard Mode trophies, and 0 DLC required (all 14 playable jobs & 144 trophy buddies are base game!).',
  },
  'switch-complete': {
    label: 'Nintendo Switch — True 100% In-Game Codex',
    shortLabel: 'Switch 100%',
    summary:
      'Identical gameplay, 14 base jobs, 144 base buddies, 140 gear pieces, 2-Player local Joy-Con co-op, and the 500F Endless challenge (no built-in trophy list on Switch, so you can track all 34 milestones right here!).',
  },
};

export const NAV_TABS: {
  id: NavTabId;
  label: string;
  shortLabel: string;
  description: string;
}[] = [
  { id: 'hub', label: 'Lostime Codex Hub', shortLabel: 'Hub', description: '100% progress, Ch. I–VI roadmap & critical gates' },
  { id: 'walkthrough', label: 'Ch. I–VI & Memories', shortLabel: 'Walkthrough', description: '16 chronological stops + all optional town & retro memories' },
  { id: 'jobs-buddies', label: '14 Jobs & 144 Buddies', shortLabel: 'Jobs & Buddies', description: 'All 14 base jobs (231,140 JP), 144 buddies & top 500F partners' },
  { id: 'gear-forge', label: 'Gear, Brands & +99 Forge', shortLabel: 'Forge & Gear', description: '59 Talons, 53 Saddles, 28 Collars, ALL Brand & 7-slot builds' },
  { id: 'superbosses', label: 'Superbosses & Hard Mode', shortLabel: 'Bosses', description: 'Reaper, Endgame Superbosses, Hero X stealing & version differences' },
  { id: 'trophies', label: '34 Trophies & Farming', shortLabel: 'Trophies', description: 'Complete 34-trophy PS4 Platinum list, Pain for Gain JP & 2-Player Co-op' },
  { id: 'notes', label: 'Lostime Journal', shortLabel: 'Journal', description: 'Run status, personal notes, backup files & Cloud Sync' },
];

export const MEMORY_GATES: { id: string; label: string; requiredIds: string[] }[] = [
  { id: 'gate-story-v', label: 'Chapter V Cleared (Unlocks Pain for Gain & Ch. VI)', requiredIds: ['wt-10-dark-50f'] },
  { id: 'gate-all-brand', label: '6-Element ALL Brand Fused (Unlocks Six Elements)', requiredIds: ['wt-11-all-brand-six-elements'] },
  { id: 'gate-choco-99f', label: 'Chocobo’s Memories 99F Cleared (Secret Tickets 2 & 3)', requiredIds: ['wt-12-choco-99f'] },
  { id: 'gate-alpha-job', label: 'Mystery Dungeon 50F → Interdimensional Rift (14th Job)', requiredIds: ['wt-14-rift-6f'] },
  { id: 'gate-500f', label: 'Insatiable Hunger Endless 500F Cleared (499F Exclusive Talons)', requiredIds: ['wt-16-endless-500f'] },
  { id: 'gate-platinum', label: '14 Jobs Lv. 8 + 144 Base Buddies + +99 Overhone', requiredIds: ['tr-17-every-buddy', 'tr-22-renaissance', 'tr-24-tempering'] },
];
