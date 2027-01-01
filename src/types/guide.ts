export type ThemeMode = 'dark' | 'light';
export type PlatformMode = 'ps4-platinum' | 'switch-complete';
export type GuideMode = 'completionist' | 'story';

export type ArcId = 'story-ch1-3' | 'story-ch4-5' | 'memories' | 'postgame-ch6' | 'endless-500f';

export type NavTabId =
  | 'hub'
  | 'walkthrough'
  | 'jobs-buddies'
  | 'gear-forge'
  | 'superbosses'
  | 'trophies'
  | 'notes';

export interface GuidePreferences {
  theme: ThemeMode;
  platformMode: PlatformMode;
  guideMode: GuideMode;
  spoilerSafe: boolean;
}

export interface GuideStateV2 {
  schemaVersion: 2;
  checked: Record<string, boolean>;
  preferences: GuidePreferences;
  notes: string;
  lastVisitedStopId?: string;
  updatedAt: number;
}

export interface CompanionState {
  activeTab: NavTabId;
  activeArcFilter: ArcId | 'all';
  showOnlyKeyUnlocks: boolean;
}

export interface SyncConflict {
  ownerUid: string;
  authSeq: number;
  adoptedAnon?: boolean;
  localState: GuideStateV2;
  cloudState: GuideStateV2;
  onlyLocalIds: string[];
  onlyCloudIds: string[];
}

export type SyncStatus = 'idle' | 'syncing' | 'synced' | 'conflict' | 'error' | 'local-only';

export interface StopPickup {
  id: string;
  name: string;
  location: string;
  category: 'job' | 'buddy' | 'gear' | 'dungeon' | 'trophy';
}

export interface BossGuide {
  name: string;
  floorAndStats: string;
  threats: string;
  strategy: string[];
}

export interface WalkthroughStop {
  id: string;
  order: number;
  arcId: ArcId;
  arcLabel: string;
  floorsAndRules: string;
  title: string;
  spoilerTitle?: string;
  importantNote?: string;
  summary: string;
  steps: string[];
  pickups: StopPickup[];
  boss?: BossGuide;
  storyModeEssential: boolean;
}

export interface OptionalMemoryDungeon {
  id: string;
  name: string;
  unlockAndLocation: string;
  floorsAndCap: string;
  bossAndReward: string;
}

export interface JobEntry {
  id: string;
  number: number;
  name: string;
  spoilerAlias?: string;
  originTag: string;
  totalJp: string;
  unlockCondition: string;
  signatureAbilities: string;
}

export interface KeyBuddyEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  category: 'Character (0 BP)' | 'Monster (Family BP)' | 'Extra Boss (5–10 BP)' | 'DLC Buddy Chocobo (Optional)';
  bpCost: string;
  equipmentBonus: string;
  abilityAndRole: string;
  recruitment: string;
}

export interface CharacterBuddyEntry {
  id: string;
  number: number;
  name: string;
  unlock: string;
  ability: string;
  spCost: string;
  equipBonus: string;
  role: string;
}

export interface MonsterBuddyMember {
  id: string;
  number: number;
  name: string;
  ability: string;
  spCost: string;
  equipBonus: string;
  locations: string;
  trickyNote?: string;
}

export interface MonsterFamilyEntry {
  id: string;
  number: number;
  familyName: string;
  members: MonsterBuddyMember[];
}

export interface ExtraBossBuddyEntry {
  id: string;
  number: number;
  name: string;
  bpCost: string;
  ability: string;
  spCost: string;
  equipBonus: string;
  locations: string;
}

export interface DlcBuddyEntry {
  id: string;
  number: number;
  name: string;
  ability: string;
  spCost: string;
  sourceNote: string;
}

export interface GearEntry {
  id: string;
  name: string;
  slot: 'Talon' | 'Saddle' | 'Collar';
  baseAndMaxHone: string;
  innateAndSlots: string;
  whereToFind: string;
}

export interface TalonCatalogEntry {
  id: string;
  number: number;
  name: string;
  baseAtk: number;
  honeCap: number;
  overhoneCap: number;
  maxSlots: number;
  innateBrand: string;
  innateRustproof: boolean;
  sources: string;
}

export interface SaddleCatalogEntry {
  id: string;
  number: number;
  name: string;
  baseDef: number;
  honeCap: number;
  overhoneCap: number;
  maxSlots: number;
  innateBrand: string;
  innateRustproof: boolean;
  sources: string;
}

export interface CollarCatalogEntry {
  id: string;
  number: number;
  name: string;
  effect: string;
  sources: string;
  warningNote?: string;
}

export interface BrandEntry {
  id: string;
  name: string;
  category: string;
  effect: string;
  sourceGear: string;
  fusable: boolean;
}

export interface SuperbossEntry {
  id: string;
  name: string;
  spoilerAlias?: string;
  locations: string;
  bpAndDrops: string;
  keyThreats: string;
  provenStrategy: string;
}

export interface TrophyEntry {
  id: string;
  number: number;
  name: string;
  grade: 'Platinum' | 'Gold' | 'Silver' | 'Bronze';
  requirement: string;
  verifiedTip: string;
}

export interface FarmingGuideEntry {
  id: string;
  tag: string;
  title: string;
  yieldSummary: string;
  method: string;
}
