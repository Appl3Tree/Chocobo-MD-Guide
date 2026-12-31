import type { OptionalMemoryDungeon, WalkthroughStop } from '../types/guide';

export const WALKTHROUGH_STOPS: WalkthroughStop[] = [
  {
    id: 'wt-01-ch1-sands-gale-cid',
    order: 1,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter I · Arrival in Lostime',
    floorsAndRules: 'Tower in the Sands (4F) · Mayor Gale (5F) · Cid (7F)',
    title: 'Chapter I — Tower in the Sands, Knight Job & Cid’s Memories',
    importantNote:
      'Difficulty Lock: Hard Mode is permanently chosen at New Game (cannot be toggled later) and has NO trophy! Choose Normal Mode if you want reusable Bookmarks for boss BP/drop farming and safe gear retention on collapse.',
    summary:
      'Clear the 4F tutorial Tower in the Sands (Werebat at 3F), restore Mayor Gale’s Memories (5F → Knight job), and clear Cid’s Memories (7F → Cid Character Buddy) to complete Chapter I.',
    steps: [
      'Complete The Tower in the Sands (4F, Werebat at 3F) — one-time tutorial dungeon with no missable unique items.',
      'Enter Mayor Gale’s Memories (5F, Turtle Shade at 4F) to unlock the Knight job (5F reward).',
      'Clear Cid’s Memories (7F, Mandra Shade at 6F) to recruit Cid (Lostime) as your first Character Buddy and unlock A Maiden’s Memories at the Silo.',
      'Zero Permanent Missables: Incomplete town memories automatically move to the Church Mirrors! Early Fishing Tip: Pick up early fishing lures as chapters advance (feeding each new fish to Blaroo expands Storage by +6 slots up to 82–84!).',
    ],
    pickups: [
      { id: 'pk-01-knight', name: 'Knight Job Memory', location: 'Mayor Gale’s Memories 5F', category: 'job' },
      { id: 'pk-01-cid', name: 'Cid (Lostime) Buddy (0 BP)', location: 'Cid’s Memories 7F', category: 'buddy' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-02-ch2-freja-roche-silo',
    order: 2,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter II · Forge, Church & Silo',
    floorsAndRules: 'Freja (9F) · Pastor Roche · Silo Retro Memories (6F ×2)',
    title: 'Chapter II Prep — Freja’s Forge, White Mage, Camilla & Beastmaster',
    summary:
      'Unlock Freja’s Forge (blacksmith honing/brand fusion), Pastor Roche’s Memories (White Mage), and immediately hit the Silo retro memories for Camilla (consensus #1 endgame Buddy!) and Beastmaster.',
    steps: [
      'Clear Freja’s Memories (9F, Skeleton Shade at 8F) to unlock Freja’s Forge and Freja Buddy (0 BP).',
      'Clear Pastor Roche’s Memories at the Church to unlock White Mage (Cure/Protect/Shell/Dispel/Raise).',
      'Visit the Silo to clear A Maiden’s Memories (6F, cap 15, Devil Chocobo at 5F) → recruits Camilla (0 BP — mirrors your Freelancer level at 2 SP; at Freelancer Lv.8 she casts 396-damage AoE Chocobash!).',
      'Immediately follow up with A Treasure Hunter’s Memories (6F, cap 25, Cryshale at 5F) → unlocks Beastmaster job, Atla Buddy, and Insatiable Hunger!',
    ],
    pickups: [
      { id: 'pk-02-whm', name: 'White Mage Job Memory', location: 'Pastor Roche’s Memories', category: 'job' },
      { id: 'pk-02-camilla', name: 'Camilla Buddy & Beastmaster Job', location: 'Silo — Maiden’s & Treasure Hunter’s Memories', category: 'buddy' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-03-ch2-flame-22f',
    order: 3,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter II · Fire Crystal',
    floorsAndRules: 'Guardian of the Flame — 22F Total (Checkpoint 10F, Boss 22F)',
    title: 'Chapter II — Guardian of the Flame (22F), Black Mage & Thief Steal',
    importantNote:
      'Exact Floor Count: Guardian of the Flame is 22F in Every Buddy! (NOT 20F — Fire Apple & Change Crystal sit on 21F, Phoenix sits on 22F). Also steal the sparkling sack from Dungeon Hero X in a Shop Trap (~15F+) and escape to the stairs WITHOUT Teleport Wings to unlock Thief!',
    summary:
      'Grab Black Mage on 10F (left of checkpoint door), look for Gold Talons/Saddle (Rustproof Brand) and Shop Traps (Thief’s Memory), and defeat Phoenix on 22F.',
    steps: [
      'On 10F, grab the Black Mage Job Memory to the left of the checkpoint door before exiting or advancing.',
      'Between 13F–20F, Duel Traps can spawn Ifrit (10 BP total for Extra Boss recruitment).',
      'To unlock Thief safely: enter a green Shop Trap, drink Haste, steal the sparkling yellow sack from BELOW, let your buddy soak aggro, loop perpendicular to Mog Beam X, and take the stairs (Teleport Wings DO NOT keep Thief’s Memory!).',
      'Grab the Fire Apple on 21F and defeat Phoenix on 22F to complete Chapter II.',
    ],
    pickups: [
      { id: 'pk-03-blm', name: 'Black Mage Job Memory', location: 'Guardian of the Flame 10F (left of door)', category: 'job' },
      { id: 'pk-03-thief', name: 'Thief Job Memory (Shop Trap Steal)', location: 'Any Dungeon Shop Trap → Stairs', category: 'job' },
    ],
    boss: {
      name: 'Phoenix (22F)',
      floorAndStats: 'Guardian of the Flame 22F · Weak to Water/Ice',
      threats: 'Flames of Rebirth AoE and burning knockbacks.',
      strategy: [
        'Use White Mage Protect/Shell or Knight Slow Burner; bring Water/Blizzard books and Hi-Potions.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-04-ch3-meja-harry-charlotte',
    order: 4,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter III · Dragoon & Red Mage',
    floorsAndRules: 'Meja (12F) · Harry (6F, 0% Food) · Charlotte (8F, 1 HP)',
    title: 'Chapter III Prep — Dragoon, Red Mage & Machinist Side-Memories',
    summary:
      'Restore Meja’s Memories for Dragoon (12F), then clear Harry’s → Charlotte’s Memories for Red Mage (1 HP challenge!) and Empty House memories for Shiroma & Machinist.',
    steps: [
      'Clear Meja’s Memories (12F, Sahagin Shade at 11F) to unlock Dragoon and Meja Buddy.',
      'Clear Harry’s Memories (6F, cap 20, Food stays 0%) → unlocks Charlotte’s Memories (8F, cap 20, no buddy, locked at 1 HP → Red Mage job; use Black Mage ranged spells or Thief Poison/Blinding Needles!).',
      'Empty House chain: Another White Mage’s Memories (6F, no HP/SP regen → Shiroma Buddy) → The Genius Inventor’s Memories (6F, cap 55, Bahamut at 5F → Machinist job + past Cid Buddy; can wait until higher level if tough!).',
    ],
    pickups: [
      { id: 'pk-04-drg-rdm', name: 'Dragoon & Red Mage Job Memories', location: 'Meja’s 12F & Charlotte’s 8F', category: 'job' },
      { id: 'pk-04-mch', name: 'Machinist Job Memory (Ch.3+ / Postgame)', location: 'Empty House — Genius Inventor’s Memories 6F', category: 'job' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-05-ch3-water-30f',
    order: 5,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter III · Water Crystal',
    floorsAndRules: 'Guardian of the Water — 30F Total (Scholar 10F, Bosses 20F & 30F)',
    title: 'Chapter III — Guardian of the Water (30F), Scholar & Leviathan',
    summary:
      'Pick up Scholar on 10F (Appraise + infinite Food via Secret Elixir!), clear the Four Elementals on 20F, grab Water Apple on 29F, and defeat Leviathan on 30F.',
    steps: [
      'Pick up Scholar’s Memories on 10F — leveling Scholar to Lv. 2 (Appraise) & Lv. 4 (Secret Elixir) transforms inventory management for the rest of the game.',
      'Defeat the Four Elementals mid-boss on 20F and watch for Water-elemental talons/saddles for your future ALL Brand.',
      'Claim Water Apple on 29F and defeat Leviathan on 30F (use Thunder spells/books and Slow).',
    ],
    pickups: [
      { id: 'pk-05-sch', name: 'Scholar Job Memory', location: 'Guardian of the Water 10F Checkpoint', category: 'job' },
    ],
    boss: {
      name: 'Leviathan (30F)',
      floorAndStats: 'Guardian of the Water 30F · Weak to Thunder',
      threats: 'Tidal Wave room-wide water damage and knockback.',
      strategy: [
        'Use Shell/Manaward before Tidal Wave and spam Thundara/Thundaga books or Dragoon Jump dodges.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-06-ch4-shirma-dancer',
    order: 6,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter IV · Temporary Town Lock',
    floorsAndRules: 'Shirma’s Memories (14F) · Roddy (5F) · Claire (5F)',
    title: 'Chapter IV Prep — Shirma’s Memories (Town Reopened) & Dancer Job',
    importantNote:
      'Temporary Facility Lock: At the start of Chapter IV, town facilities are temporarily restricted until you clear Shirma’s Memories (14F). Nothing is permanently lost — everything reopens immediately upon clearing!',
    summary:
      'Clear Shirma’s Memories (14F, Iron Giant Shade at 13F) to restore Lostime facilities, then clear Roddy’s → Claire’s Memories at the NW Residence for Dancer.',
    steps: [
      'Clear Shirma’s Memories (14F, Iron Giant Shade at 13F) to recruit Shirma Buddy and restore all town shops/forge/storage.',
      'Clear Roddy’s Memories (5F, cap 30, no buddy, "Pincer" challenge) → unlocks Claire’s Memories (5F, cap 30, buddy allowed → Dancer job!).',
      'Buy every new Bag Upgrade at Harry’s Hardware each chapter (expands bag from 18 up to 48 slots) and grab Blessed Rosary once stocked (commonly missed for Treasure Hunter!).',
    ],
    pickups: [
      { id: 'pk-06-dnc', name: 'Dancer Job Memory & Shirma Buddy', location: 'Claire’s Memories 5F & Shirma’s 14F', category: 'job' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-07-ch4-light-40f',
    order: 7,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter IV · Light Crystal',
    floorsAndRules: 'Guardian of the Light — 40F Total (Bosses 10F, 30F, 40F)',
    title: 'Chapter IV — Guardian of the Light (40F), Dark Knight & Alexander',
    summary:
      'Defeat Behemoth (10F), Croma Shade → Croma (30F, drops Dark Knight job!), grab Light Apple (39F), and defeat Alexander (40F).',
    steps: [
      'Defeat Behemoth at 10F and keep an eye out for Holy Talons/Saddle (Curse-proof Brand) and 1-room Monster Dens (great later for The Birdinator 10-kill trophy!).',
      'Defeat Croma Shade and Croma on 30F and pick up the Dark Knight Job Memory.',
      'Grab the Light Apple on 39F and defeat Alexander on 40F (sidestep Judgment beam and keep Haste/Slow active).',
    ],
    pickups: [
      { id: 'pk-07-drk', name: 'Dark Knight Job Memory', location: 'Guardian of the Light 30F (after Croma)', category: 'job' },
    ],
    boss: {
      name: 'Alexander (40F)',
      floorAndStats: 'Guardian of the Light 40F',
      threats: 'Divine Judgment telegraphed beam and self-buffs.',
      strategy: [
        'Always step perpendicular to Divine Judgment telegraphs; inflict Slow and chip down with Camilla or Dragoon/Black Mage.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-08-ch5-ancient-ruins-45f',
    order: 8,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter V · Ancient Ruins',
    floorsAndRules: 'Ancient Ruins — 45F Total (Bosses Every 5F: Eta 15F, Sigma 30F, Epsilon 45F)',
    title: 'Chapter V — Ancient Ruins (45F, Eta / Sigma / Epsilon)',
    importantNote:
      'Verified Floor Count: Ancient Ruins is 45F (NOT 40F!) — Eta appears at 15F, Sigma at 30F, and Epsilon at 45F.',
    summary:
      'Conquer the 45-floor Ancient Ruins gauntlet (with big-enemy encounters every 5F) to unlock Amouri’s Memories (Irma) and Volg’s Memories (Ninja).',
    steps: [
      'Bring status protection, Slow/Haste drinks, and plenty of Food for the 45F climb.',
      'Clear Eta (15F), Sigma (30F), and Epsilon (45F — remember Epsilon later becomes a top room-wide Megaflare buddy at 10 BP!).',
    ],
    pickups: [
      { id: 'pk-08-ruins', name: 'Ancient Ruins 45F Cleared (Unlocks Amouri’s Memories)', location: 'Ancient Ruins 45F', category: 'dungeon' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-09-ch5-amouri-volg-ninja',
    order: 9,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter V · Irma & Ninja',
    floorsAndRules: 'Amouri’s Memories (6F, No Buddy/Items) · Volg’s Memories (8F, No Buddy)',
    title: 'Chapter V — Amouri’s Memories (Irma) & Volg’s Memories (Ninja)',
    summary:
      'Complete the fixed Land of Giants battles in Amouri’s Memories (6F) for Irma Buddy, then clear Volg’s Memories (8F, cap 60) for Ninja (cheapest Haste via Dual Wield!).',
    steps: [
      'Clear Amouri’s Memories (6F, cap 35, no buddy, no carry-in/out) to unlock Irma Buddy and open Volg’s Memories.',
      'Clear Volg’s Memories (8F, cap 60, no buddy) to unlock Ninja (Lv. 2 Dual Wield = 1.5 SP Haste!) and Volg Buddy.',
    ],
    pickups: [
      { id: 'pk-09-nin', name: 'Ninja Job Memory, Irma & Volg Buddies', location: 'Amouri’s 6F & Volg’s 8F', category: 'job' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-10-dark-50f',
    order: 10,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter V · Main Story Finale',
    floorsAndRules: 'Guardian of the Dark — 50F Total (Bosses 10/20/30/40/50F)',
    title: 'Chapter V Finale — Guardian of the Dark (50F) & Final Story Boss',
    spoilerTitle: 'Chapter V Finale — Guardian of the Dark (50F) & [[SPOILER:Final Story Boss|Raffaello → The Destroyer]]',
    summary:
      'Run the 50-floor climax through Ifrit (10F), Shiva (20F), Ramuh (30F), Bahamut (40F), and the 50F final boss — unlocking Chapter VI, Croma’s Memories, and Pain for Gain!',
    steps: [
      'Look out for Ribbon Collar on 41F–50F (blocks Poison/Blind/Sleep/Confuse/Silence + unlisted Slow — does NOT block Stun!).',
      'Defeat Ifrit (10F), Shiva (20F), Ramuh (30F), and Bahamut (40F), then claim the Dark Apple on 49F.',
      'Defeat [[SPOILER:the Final Story Boss|Raffaello → The Destroyer]] on 50F (note: [[SPOILER:this final boss|The Destroyer]] is the ONLY unrecruitable boss in the game!).',
      'Post-clear: read the red book inside Mog’s House to open Pain for Gain (8F — #1 JP & Gil farm: 150/300/1,000 JP + 20,000 Gil per run!) and clear Croma’s Memories at Stella’s Farm (6F, cap 90).',
    ],
    pickups: [
      { id: 'pk-10-dark-clear', name: 'Chapter V Cleared → Pain for Gain & Chapter VI Unlocked', location: 'Guardian of the Dark 50F', category: 'trophy' },
      { id: 'pk-10-ribbon', name: 'Ribbon Collar (41F–50F Loot Table)', location: 'Guardian of the Dark 41F–50F', category: 'gear' },
    ],
    boss: {
      name: '[[SPOILER:Final Story Boss|Raffaello → The Destroyer]] (50F)',
      floorAndStats: 'Guardian of the Dark 50F · Multi-phase Story Climax',
      threats: 'High-damage dark/beam attacks and status ailments.',
      strategy: [
        'Dispel buffs with Alexander Magicite, inflict Slow, keep Protect/Shell/Haste up, and use Damaging Drinks (25% remaining HP) + Camilla Chocobash.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-11-all-brand-six-elements',
    order: 11,
    arcId: 'postgame-ch6',
    arcLabel: 'Chapter VI · Forge Milestone',
    floorsAndRules: 'Six Elements (6F, Cap 20, No Carry-In) + Pain for Gain (8F)',
    title: 'Chapter VI Prep — Fuse ALL Brand, Clear Six Elements & Farm JP',
    summary:
      'Fuse all 6 core elements (Fire/Water/Ice/Thunder/Wind/Earth — NOT Light/Dark) into 1 ALL Brand to unlock Six Elements (rare elemental monsters!) and max Freelancer + Beastmaster/Scholar to Lv. 8 in Pain for Gain.',
    steps: [
      'At Freja’s Forge, fuse Fire, Water, Ice, Thunder, Wind, and Earth onto one 6+ slot Talon or Saddle → auto-merges into 1 ALL Brand (pops Branding the Elements + delivers Secret Ticket 1 to your mailbox!).',
      'Clear Six Elements (6F, cap 20, buddy allowed, no carry-in) to register rare elemental Flans/Dragons/Bombs/Elementals for Every Buddy!.',
      'Farm Pain for Gain (Mog’s House red book) to max Freelancer to Lv. 8 (powers up Camilla’s Chocobash to 396 AoE damage!) and swap through monster buddy categories for Through Thick and Thin.',
    ],
    pickups: [
      { id: 'pk-11-all-brand', name: 'ALL Brand Fused & Six Elements (6F) Cleared', location: 'Freja’s Forge → Mailbox Secret Ticket 1', category: 'dungeon' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-12-choco-99f',
    order: 12,
    arcId: 'postgame-ch6',
    arcLabel: 'Chapter VI · 99F Summit',
    floorsAndRules: 'Chocobo’s Memories — 99F (Checkpoints 21/41/66F, Bosses 20/40/65/95/99F)',
    title: 'Chapter VI — Chocobo’s Memories (99F) & First Superboss',
    spoilerTitle: 'Chapter VI — Chocobo’s Memories (99F) & [[SPOILER:Dragon Superboss|Shinryu]]',
    summary:
      'Climb 99 floors past Phoenix (20F), Leviathan (40F), Alexander (65F), [[SPOILER:the Story Climax Boss|Raffaello / The Destroyer]] (95F — ~20% [[SPOILER:Weapon Superboss|Omega]] Saddle drop!), and [[SPOILER:the Dragon Superboss|Shinryu]] (99F — ~20% [[SPOILER:Dragon Superboss|Shinryu]]’s Talons drop!).',
    steps: [
      'Reaching 21F, 41F, 66F, and 96F sends Mog’s Letters 1–4 unlocking the four 6F Summon Trials (Flames of Rebirth, Lord of the Sea, Divine Judgment, The Great Dragon King).',
      'Bookmark before 95F & 99F on Normal Mode to farm ~20% drops of [[SPOILER:Weapon Superboss|Omega]] Saddle (95F) and [[SPOILER:Dragon Superboss|Shinryu]]’s Talons (99F) — two of ONLY THREE items capable of reaching +99!',
      'At 99F: open with Alexander Magicite to dispel Protect+Shell, inflict Slow, sidestep Atomic Ray perpendicularly, and burst with Damaging Drinks + Camilla.',
      'Clearing 99F sends Secret Tickets 2 & 3 unlocking Dungeon of Heroes! and Mystery Dungeon (50F).',
    ],
    pickups: [
      { id: 'pk-12-omega-saddle', name: '[[SPOILER:Weapon Superboss|Omega]] Saddle (~20% drop, +94/+99 cap!)', location: 'Chocobo’s Memories 95F', category: 'gear' },
      { id: 'pk-12-shinryu-talon', name: '[[SPOILER:Dragon Superboss|Shinryu]]’s Talons (~20% drop, +94/+99 cap!)', location: 'Chocobo’s Memories 99F', category: 'gear' },
    ],
    boss: {
      name: '[[SPOILER:Dragon Superboss|Shinryu]] (99F)',
      floorAndStats: 'Chocobo’s Memories 99F (Repeats at Endless 450F) · 5 BP to recruit',
      threats: 'Starts with Protect + Shell + Haste; Atomic Ray line beam.',
      strategy: [
        'Turn 1: throw Alexander Magicite to strip Protect/Shell.',
        'Apply Slow (Talon brand or Slowga book), keep Beastmaster Haste/Brave up, step perpendicular to Atomic Ray.',
      ],
    },
    storyModeEssential: false,
  },
  {
    id: 'wt-13-heroes-and-mystery-50f',
    order: 13,
    arcId: 'postgame-ch6',
    arcLabel: 'Chapter VI · Secret Tickets 2 & 3',
    floorsAndRules: 'Dungeon of Heroes! (6F, No Buddy) · Mystery Dungeon (50F, Lv.1, No Bookmark)',
    title: 'Chapter VI — Dungeon of Heroes! (6F) & Lv. 1 Mystery Dungeon (50F)',
    spoilerTitle: 'Chapter VI — Dungeon of Heroes! & Lv. 1 Mystery Dungeon (49F [[SPOILER:Weapon Superboss|Omega]])',
    importantNote:
      'Dungeon Hero X Buddy Rule: He NEVER drops BP in Shop Traps — you MUST defeat him in Dungeon of Heroes! (5 BP total, ~3–5 clears). Mystery Dungeon starts at Lv. 1 with NO items and NO bookmark — toggle 2P Co-op for 49F boss positioning!',
    summary:
      'Recruit Dungeon Hero X in Dungeon of Heroes! (6F, solo, cap 99), then conquer the classic Lv. 1 roguelike Mystery Dungeon (50F) and defeat [[SPOILER:the Weapon Superboss|Omega]] at 49F!',
    steps: [
      'Clear Dungeon of Heroes! (6F, no buddy, no carry-in, cap 99) using Beastmaster/Freelancer/Knight or Poison Needles; defeat Dungeon Hero X (5F) repeatedly until 5 BP.',
      'Enter Mystery Dungeon (50F, starts at Lv. 1, buddy allowed, no carry-in, no bookmark) — bring Camilla (scales with your Freelancer Lv. 8!) or Beastmaster DLC/Shirma.',
      'On 49F vs. [[SPOILER:Weapon Superboss|Omega]]: dispel buffs with Alexander Magicite, inflict Slow, sidestep Wave Cannon, and use 2P Co-op decoy positioning if desired.',
      'Clearing Mystery Dungeon delivers Secret Ticket 4 unlocking Interdimensional Rift!',
    ],
    pickups: [
      { id: 'pk-13-hero-x', name: 'Dungeon Hero X Buddy (5 BP — Heroes Family)', location: 'Dungeon of Heroes! 5F', category: 'buddy' },
      { id: 'pk-13-mystery-clear', name: 'Mystery Dungeon 50F Cleared (Secret Ticket 4)', location: 'Mystery Dungeon 49F–50F', category: 'dungeon' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-14-rift-6f',
    order: 14,
    arcId: 'postgame-ch6',
    arcLabel: 'Chapter VI · 14th Base Job',
    floorsAndRules: 'Interdimensional Rift — 6F (Cap 70, Buddy Allowed, No Carry-In/Bookmark)',
    title: 'Chapter VI — Interdimensional Rift (6F) & Final 14th Base Job',
    spoilerTitle: 'Chapter VI — Interdimensional Rift (5F [[SPOILER:Rift Boss|OMG]]) & [[SPOILER:14th Job|Alpha]]',
    summary:
      'Defeat [[SPOILER:the Rift Boss|OMG]] (5F — separate boss from [[SPOILER:Weapon Superboss|Omega]], 5 BP to recruit!) to claim the 14th base job ([[SPOILER:Final Job|Alpha]]) on 6F.',
    steps: [
      'Enter Interdimensional Rift (6F, cap 70, buddy allowed, no carry-in/bookmark) via Secret Ticket 4.',
      'Defeat [[SPOILER:the Rift Boss|OMG]] on 5F (5 BP to recruit — farm 3–5 runs for Every Buddy!).',
      'Collect [[SPOILER:the 14th Job|Alpha]]’s Memories on 6F (all 14 playable jobs are base game — pops Bird of All Trades!).',
    ],
    pickups: [
      { id: 'pk-14-alpha-job', name: '[[SPOILER:14th Playable Job|Alpha]] Job Memory (Base Game!)', location: 'Interdimensional Rift 6F', category: 'job' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-15-insatiable-51f',
    order: 15,
    arcId: 'endless-500f',
    arcLabel: 'Insatiable Hunger · First Run',
    floorsAndRules: 'Insatiable Hunger (First Clear) — 51F (Devil Chocobo 25F, Cryshale 50F)',
    title: 'Insatiable Hunger First Clear (51F) → Unlocks Endless & 7-Slot Farm',
    summary:
      'Clear the 51-floor initial version of Insatiable Hunger (items & buddy allowed) to recruit Scarecrow Buddy, unlock the Endless version, and open easy 7-slot Irma’s Talons & Volg’s Saddle farming!',
    steps: [
      'Clear Devil Chocobo (25F) and Cryshale (50F), then claim Amethyst’s Memories & Scarecrow Buddy on 51F.',
      'Note: Clearing all 39 dungeons (12 Left Mirror + 26 Right Mirror + Pain for Gain — 51F Insatiable Hunger counts, NOT 500F!) unlocks "Letter from Everyone" in your mailbox → inspect the abandoned train on the far left of town to pop Dungeon Master!',
      'Enter Endless Insatiable Hunger floors 1F–10F to easily farm 7-slot Irma’s Talons & 7-slot Volg’s Saddle for your 500F build (or build 7-slot [[SPOILER:Dragon Superboss|Shinryu]]/[[SPOILER:Weapon Superboss|Omega]] gear).',
    ],
    pickups: [
      { id: 'pk-15-scarecrow', name: 'Scarecrow Buddy + Endless Mode Unlocked', location: 'Insatiable Hunger 51F', category: 'buddy' },
      { id: 'pk-15-dungeon-master', name: 'Dungeon Master (All 39 Dungeons → Abandoned Train Cutscene!)', location: 'Mailbox → Far-Left Town Train', category: 'trophy' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-16-endless-500f',
    order: 16,
    arcId: 'endless-500f',
    arcLabel: 'Insatiable Hunger · Endless 500F',
    floorsAndRules: 'Endless Loop (500F Cycle · Crystals Every 100F · 499F Exclusive Drop!)',
    title: 'Insatiable Hunger Endless (100F → 500F) & 499F Exclusive Talons',
    spoilerTitle: 'Insatiable Hunger Endless (500F) · 450F [[SPOILER:Dragon Superboss|Shinryu]] & 499F [[SPOILER:Weapon Superboss|Omega]]',
    importantNote:
      '499F EXCLUSIVE ITEM: [[SPOILER:14th Job|Alpha]] Talons (50 ATK, +94/+99 cap) drop ONLY from 499F [[SPOILER:Weapon Superboss|Omega]]! Always Bookmark before 499F on Normal Mode to farm both [[SPOILER:14th Job|Alpha]] Talons (for Talon-ted Explorer) and 2 BP!',
    summary:
      'Conquer the 500-floor Endless marathon (bosses at 50/99/150/199/250/299/350/399/450/499F) using Scholar (1–100F) → Beastmaster + Camilla (101–500F) and 7-slot No-Stun/ALL-Brand gear!',
    steps: [
      'Prep: 7-slot Talon (Tri-Attack, Critical, Slow, Stun/Sleep, Poison, Rustproof if needed; note JP wiki warns ALL Brand on Talons reduces damage vs. omni-resistant bosses!) + 7-slot Saddle (ALL Brand, MANDATORY No-Stun, Evasion, Lightweight, Stealth, Reduce Dark, Rustproof) + Map Collar & Ribbon Collar.',
      'Floors 1–100: Run Scholar + Camilla to Appraise every potion/green once (stays identified all run!) and stock 7–8+ Damaging Drinks & Alexander Magicite.',
      '100F Crystal: Switch to Beastmaster + Camilla (or Reaper). Use Map Collar to sprint non-boss floors; swap to Ribbon Collar for boss floors and Monster Dens.',
      'Bookmark before 450F ([[SPOILER:Dragon Superboss|Shinryu]]) and 499F ([[SPOILER:Weapon Superboss|Omega]] — exclusive [[SPOILER:14th Job|Alpha]] Talons drop!), then step onto 500F for Never-ending Journey!',
    ],
    pickups: [
      { id: 'pk-16-alpha-talons', name: '[[SPOILER:14th Job|Alpha]] Talons (499F Exclusive — +94/+99 Cap!)', location: 'Insatiable Hunger Endless 499F', category: 'gear' },
      { id: 'pk-16-500f', name: 'Floor 500 Reached (Never-ending Journey Gold Trophy)', location: 'Insatiable Hunger Endless 500F', category: 'trophy' },
    ],
    boss: {
      name: '[[SPOILER:Weapon Superboss|Omega]] (499F Endless / 49F Mystery)',
      floorAndStats: 'Insatiable Hunger Endless 499F · 5 BP to recruit · Exclusive Talons Drop',
      threats: 'Stun locks (Ribbon does NOT block Stun!), Wave Cannon 6-tile line beam, massive defenses.',
      strategy: [
        'Mandatory No-Stun Brand on Saddle + Ribbon Collar.',
        'Dispel buffs with Alexander Magicite, inflict Slow, chuck Damaging Drinks (25% remaining HP), and spam Camilla’s 396-damage AoE Chocobash.',
      ],
    },
    storyModeEssential: false,
  },
];

export const OPTIONAL_MEMORIES_DATA: OptionalMemoryDungeon[] = [
  { id: 'mem-01-roche', name: 'Pastor Roche’s Memories', unlockAndLocation: 'Ch. 2 (after Freja) · Church', floorsAndCap: '5F, cap 10, permanent Blind, no buddy', bossAndReward: 'Bloodbones (4F) → unlocks White Mage Job & free Church curse removal.' },
  { id: 'mem-10-marris', name: 'Marris’s Memories (Unlocks Fishing & Storage!)', unlockAndLocation: 'Ch. 2 (after Freja) · South Lostime', floorsAndCap: '5F, cap 10, no buddy', bossAndReward: 'Required for 39-dungeon Dungeon Master trophy; unlocks Fishing minigame & Blaroo storage expansion (+6 slots/fish).' },
  { id: 'mem-02-flora-meddit', name: 'Flora’s & Meddit’s Memories', unlockAndLocation: 'Ch. 2 · Garden & Meddit’s Medicines', floorsAndCap: 'Meddit: 6F, cap 10, Bomb challenge', bossAndReward: 'Gardening Seeds + Bomb Shade (5F).' },
  { id: 'mem-03-harry-charlotte', name: 'Harry’s → Charlotte’s Memories', unlockAndLocation: 'After Flame · Harry’s Hardware / NW', floorsAndCap: 'Harry 6F (0% Food) → Charlotte 8F (1 HP, no buddy)', bossAndReward: 'Demon Shade (5F) → Iron Giant Shade (7F) & Red Mage Job.' },
  { id: 'mem-04-stella-dardola', name: 'Stella’s & Dardola’s Memories', unlockAndLocation: 'After Flame / Water · Farm & Dining', floorsAndCap: 'Stella 5F (cap 15, no buddy) · Dardola 5F (cap 30)', bossAndReward: 'Goblin Prince (4F) · Jukebox unlock.' },
  { id: 'mem-05-roddy-claire', name: 'Roddy’s → Claire’s Memories', unlockAndLocation: 'After Shirma · Residence', floorsAndCap: 'Roddy 5F (Pincer, no buddy) → Claire 5F (Rooms)', bossAndReward: 'Unlocks Dancer Job.' },
  { id: 'mem-06-croma', name: 'Croma’s Memories', unlockAndLocation: 'After Dark (Ch. 6) · Stella’s Farm', floorsAndCap: '6F, cap 90, no buddy', bossAndReward: 'Recruits Croma Character Buddy (not a postgame superboss).' },
  { id: 'mem-07-maiden-hunter', name: 'A Maiden’s → A Treasure Hunter’s Memories (CD1)', unlockAndLocation: 'After Cid · Silo', floorsAndCap: '6F (cap 15) → 6F (cap 25), buddy allowed', bossAndReward: 'Devil Chocobo (5F, Camilla Buddy!) → Cryshale (5F, Beastmaster + Atla + Insatiable Hunger!).' },
  { id: 'mem-08-whm-inventor-keeper', name: 'Another White Mage → Genius Inventor → Keeper (CD2)', unlockAndLocation: 'After Freja / Flame · Empty House', floorsAndCap: '6F (no regen) → 6F (cap 55) → 6F (cap 65, 0 SP)', bossAndReward: 'Skullhammer (Shiroma) → Bahamut (Machinist + Cid CD2) → Glazguz (Keeper of Time Megaflare Buddy!).' },
  { id: 'mem-09-four-summons', name: '4 Focused Summon Trials (Mog’s Letters 1–4)', unlockAndLocation: 'Chocobo’s Memories 21/41/66/96F · Mailbox', floorsAndCap: '6F ea., itemless, buddy allowed (caps 60/70/80/99)', bossAndReward: 'Flames of Rebirth (Phoenix), Lord of the Sea (Leviathan), Divine Judgment (Alexander), Great Dragon King (Bahamut).' },
];
