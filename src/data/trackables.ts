import type { NavTabId } from '../types/guide';
import { OPTIONAL_MEMORIES_DATA, WALKTHROUGH_STOPS } from './walkthroughData';

export interface TrackableItem {
  id: string;
  label: string;
  category: 'walkthrough' | 'memory' | 'job' | 'buddy' | 'gear' | 'trophy';
  tab: NavTabId;
  stopId?: string;
}

const STATIC_JOB_IDS: TrackableItem[] = [
  { id: 'job-01-freelancer', label: 'Job Lv. 8: Freelancer (12,700 JP — Chocobash & ???)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-02-knight', label: 'Job Lv. 8: Knight (15,240 JP — Mayor Gale)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-03-whm', label: 'Job Lv. 8: White Mage (12,700 JP — Pastor Roche)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-04-blm', label: 'Job Lv. 8: Black Mage (15,240 JP — Flame 10F)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-05-thief', label: 'Job Lv. 8: Thief (15,240 JP — Shop Trap Steal)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-06-beastmaster', label: 'Job Lv. 8: Beastmaster (19,050 JP — Silo)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-07-dragoon', label: 'Job Lv. 8: Dragoon (17,780 JP — Meja’s Memories)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-08-redmage', label: 'Job Lv. 8: Red Mage (17,780 JP — Charlotte 1 HP)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-09-scholar', label: 'Job Lv. 8: Scholar (12,700 JP — Water 10F)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-10-dancer', label: 'Job Lv. 8: Dancer (17,780 JP — Claire’s Memories)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-11-drk', label: 'Job Lv. 8: Dark Knight (19,050 JP — Light 30F)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-12-machinist', label: 'Job Lv. 8: Machinist (17,780 JP — Genius Inventor)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-13-ninja', label: 'Job Lv. 8: Ninja (19,050 JP — Volg’s Memories)', category: 'job', tab: 'jobs-buddies' },
  { id: 'job-14-alpha', label: 'Job Lv. 8: [[SPOILER:Final 14th Base Job|Alpha]] (19,050 JP — Rift 6F)', category: 'job', tab: 'jobs-buddies' },
];

const STATIC_BUDDY_IDS: TrackableItem[] = [
  { id: 'bud-01-camilla', label: 'Buddy: Camilla (0 BP — Top 500F Partner)', category: 'buddy', tab: 'jobs-buddies' },
  { id: 'bud-02-keeper', label: 'Buddy: Keeper of Time (0 BP — Megaflare)', category: 'buddy', tab: 'jobs-buddies' },
  { id: 'bud-03-reaper', label: 'Buddy: Reaper (1 BP — 99% Equipment Bonus)', category: 'buddy', tab: 'jobs-buddies' },
  { id: 'bud-04-herox', label: 'Buddy: Dungeon Hero X (5 BP — Dungeon of Heroes!)', category: 'buddy', tab: 'jobs-buddies' },
  { id: 'bud-05-shinryu', label: 'Buddy: [[SPOILER:Dragon Superboss|Shinryu]] (5 BP)', category: 'buddy', tab: 'jobs-buddies' },
  { id: 'bud-06-omega', label: 'Buddy: [[SPOILER:Weapon Superboss|Omega]] (5 BP)', category: 'buddy', tab: 'jobs-buddies' },
  { id: 'bud-07-omg', label: 'Buddy: [[SPOILER:Rift Superboss|OMG]] (5 BP)', category: 'buddy', tab: 'jobs-buddies' },
  { id: 'bud-08-phoenix-shirma', label: 'Buddies: Phoenix / Shirma / Shiroma (Healers)', category: 'buddy', tab: 'jobs-buddies' },
  { id: 'bud-09-144-roster', label: 'All 144 Base Buddies (14 Chars + 112 Monsters + 18 Bosses)', category: 'buddy', tab: 'jobs-buddies' },
];

const STATIC_GEAR_IDS: TrackableItem[] = [
  { id: 'gear-01-shinryu-talons', label: 'Gear: [[SPOILER:Dragon Superboss|Shinryu]]’s Talons (+99 Cap)', category: 'gear', tab: 'gear-forge' },
  { id: 'gear-02-alpha-talons', label: 'Gear: [[SPOILER:14th Job|Alpha]] Talons (499F Exclusive, +99 Cap)', category: 'gear', tab: 'gear-forge' },
  { id: 'gear-03-irma-talons', label: 'Gear: 7-Slot Irma’s Talons (+90/+95)', category: 'gear', tab: 'gear-forge' },
  { id: 'gear-04-genji-talons', label: 'Gear: Genji’s Talons (+80/+85)', category: 'gear', tab: 'gear-forge' },
  { id: 'gear-05-omega-saddle', label: 'Gear: [[SPOILER:Weapon Superboss|Omega]] Saddle (+99 Cap)', category: 'gear', tab: 'gear-forge' },
  { id: 'gear-06-volg-saddle', label: 'Gear: 7-Slot Volg’s Saddle (+90/+95)', category: 'gear', tab: 'gear-forge' },
  { id: 'gear-07-ribbon-collar', label: 'Gear: Ribbon Collar (Pair with No-Stun Saddle Brand!)', category: 'gear', tab: 'gear-forge' },
  { id: 'gear-08-map-sp-collars', label: 'Gear: Map, SP & Appraiser’s Collars (28 Total)', category: 'gear', tab: 'gear-forge' },
];

const STATIC_TROPHY_IDS: TrackableItem[] = [
  { id: 'tr-01-platinum', label: 'Trophy #1: Beak Performance (Platinum)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-02-story-ch1-5', label: 'Trophies #2–#7: Tutorial & Chapters I–V Cleared', category: 'trophy', tab: 'trophies' },
  { id: 'tr-08-collars', label: 'Trophy #8: Collar Collector (28 Collars Appraised)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-09-talons', label: 'Trophy #9: Talon-ted Explorer (59 Talons Appraised)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-10-saddles', label: 'Trophy #10: Saddle Up! (53 Saddles Appraised)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-11-treasure', label: 'Trophy #11: Treasure Hunter (Every Item Appraised)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-15-thick-thin', label: 'Trophy #15: Through Thick and Thin (26 Monster Categories)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-17-every-buddy', label: 'Trophy #16: Every Buddy! (All 144 Base Buddies)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-18-dungeon-master', label: 'Trophy #18: Dungeon Master (All 39 Dungeons + Train Cutscene)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-20-500f', label: 'Trophy #20: Never-ending Journey (Endless 500F + 100F)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-24-tempering', label: 'Trophy #21: Talent for Tempering (+99 Overhone)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-25-branding', label: 'Trophy #22: Branding the Elements (ALL Brand) & 7 Magicites', category: 'trophy', tab: 'trophies' },
  { id: 'tr-26-watch-step', label: 'Trophy #24: Watch Your Step! (20F Zero Traps)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-27-birdinator', label: 'Trophy #26: The Birdinator (10 Kills in 1 Attack)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-28-superbosses', label: 'Trophies #27–#28: King of Dragons & The Ultimate Weapon', category: 'trophy', tab: 'trophies' },
  { id: 'tr-30-lv99', label: 'Trophy #30: To the Max! (Chocobo Lv. 99)', category: 'trophy', tab: 'trophies' },
  { id: 'tr-22-renaissance', label: 'Trophy #34: Renaissance Bird (All 14 Base Jobs Lv. 8)', category: 'trophy', tab: 'trophies' },
];

export const ALL_TRACKABLES: TrackableItem[] = [
  ...WALKTHROUGH_STOPS.map((stop) => ({
    id: stop.id,
    label: `Stop ${stop.order}: ${stop.title}`,
    category: 'walkthrough' as const,
    tab: 'walkthrough' as const,
    stopId: stop.id,
  })),
  ...OPTIONAL_MEMORIES_DATA.map((m) => ({
    id: m.id,
    label: `Memory: ${m.name}`,
    category: 'memory' as const,
    tab: 'walkthrough' as const,
    stopId: m.id,
  })),
  ...STATIC_JOB_IDS,
  ...STATIC_BUDDY_IDS,
  ...STATIC_GEAR_IDS,
  ...STATIC_TROPHY_IDS,
];

export const TRACKABLE_LABELS: Record<string, string> = Object.fromEntries(
  ALL_TRACKABLES.map((t) => [t.id, t.label]),
);
