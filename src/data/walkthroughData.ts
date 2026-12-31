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
      'Learn roguelike movement and hunger fundamentals in the 4F tutorial Tower in the Sands (Werebat at 3F), restore Mayor Gale’s Memories (5F → Knight job + Storage/Bookstore), and clear Cid’s Memories (7F → Cid Buddy + Harry’s Hardware) to finish Chapter I.',
    steps: [
      'The Tower in the Sands (4F, one-time tutorial, no missables): Pick up and equip the Rusty Talons and Rusty Saddle on 0F. Clear Steel Bats on 1F–2F, then bind Chocobo Kick to L+A for the 3F Werebat boss (Cid auto-heals you if HP drops). Clearing 4F unlocks Goblin’s Fortune.',
      'Core Roguelike Survival Habits: Pull enemies into 1-tile hallways so only one hits you at a time; hold R1/RB to show the grid and move diagonally (Square/Y pivots in place); press A/O toward your Buddy in tight corridors to swap places. Keep Food% topped up with Gysahl Greens (0% drains 1 HP/turn), use visible green Cure traps for free healing, swing basic attacks at open room tiles to uncover hidden traps, and avoid equipping unidentified gear recklessly until Pastor Roche’s uncurse is unlocked.',
      'Clocktower Piazza → Mayor Gale’s Memories (5F, 0F Change Crystal, 4F Turtle Shade): Kite Turtle Shade’s telegraphed swings and claim Knight’s Memories on 5F. Unlocks Blaroo’s Storage, Noiroo’s Bookstore, and Cid’s Memories.',
      'Stella’s House → Cid’s Memories (7F, 6F Mandra Shade): Switch to Knight at 0F for Power Smack knockback safety, clear Mandra Shade on 6F, and recruit Cid (Lostime, 0 BP — 4-tile ranged A.R.T.) on 7F. Immediately buy the Cloth Bag (200 Gil) at Harry’s Hardware; clearing Cid also opens Freja’s Memories and the Silo retro chain (A Maiden’s Memories).',
      'Zero Permanent Missables: Incomplete town memories automatically relocate to the Church Mirrors after Guardian of the Light — and remember to speak with Marris in Chapter II to start Fishing & Blaroo Storage upgrades.',
    ],
    pickups: [
      { id: 'pk-01-knight', name: 'Knight Job Memory + Storage & Noiroo’s Bookstore', location: 'Mayor Gale’s Memories 5F', category: 'job' },
      { id: 'pk-01-cid', name: 'Cid (Lostime) Buddy (0 BP) + Harry’s Hardware (Cloth Bag)', location: 'Cid’s Memories 7F', category: 'buddy' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-02-ch2-freja-roche-silo',
    order: 2,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter II · Forge, Town Chains & Silo',
    floorsAndRules: 'Freja (9F) · Roche (5F) · Flora (5F) · Marris (5F) · Silo (6F ×2)',
    title: 'Chapter II Prep — Freja’s Forge, Roche, Flora, Marris & Silo Chains',
    summary:
      'Unlock Freja’s Forge, then knock out the four early Memory chains unlocked here: Pastor Roche (White Mage + uncurse), Flora (Gardening), Marris (Fishing + Blaroo Storage), and the Silo retro duo (Camilla + Beastmaster + Insatiable Hunger).',
    steps: [
      'Freja’s Forge → Freja’s Memories (9F, 8F Skeleton Shade): Clear to open Freja’s Forge (honing & brand fusion), recruit Freja Buddy (0 BP, Earth Hammer Stun), and unlock Guardian of the Flame plus the Church/Shopping District memories.',
      'Memory Chain #1 — Pastor Roche’s Memories (Church, SE Lostime; requires Freja): 5F · Cap 10 · No Buddy · No Carry-In · Permanent Blind · Unidentified Consumables. Basic attacks miss constantly under Blind — hold aim to spot dim red enemy corners, rely on guaranteed-hit abilities (Knight Power Smack), and hoard 9+ Potions/Ethers on 1F–3F to kick directly at the 4F Bloodbones + 6 Ghost Shades undead wave (1 kick kills each Ghost, 3 kicks down Bloodbones!). 5F grants White Mage Job Memory + free Church curse removal anytime you talk to Roche.',
      'Memory Chain #2 (Part 1) — Flora’s Memories (Flora’s Flowers, South Lostime; requires Freja): 5F · Cap 10 · No Buddy · Flan Fantasy (defeat all dividing Flans on 1F–4F including Ice Flan, Flan Amarillo & 4F Flan Princess). Opens Flora’s Flowers (Large Gysahl Greens + Mystery Seeds to plant at Stella’s Farm for flowers & JP-granting Lasan Flowers) and opens Meddit’s Memories next.',
      'Memory Chain #3 — Marris’s Memories (Marris’s Mola Mola, South Lostime; requires Freja): 5F · Cap 10 · No Buddy · Make a Beeline (1-wide corridor fights: 1F Red Marshmallow, 2F Water Elemental, 3F Fire Dragon, 4F Sahagin Prince; watch dividing Flans on 1F). After clearing, talk to Marris then Stella at the Farm to get your Fishing Lure! Fish at the 4 spots (Stream, Goddess Spring, Seaside Park, Levia Point) and hand each new species to Blaroo to expand Storage (+6 slots/fish); check back with Marris each chapter for upgraded lures.',
      'Memory Chain #9 — Silo Retro Chain (West of Stella’s Farm; requires Cid): First clear A Maiden’s Memories (6F · Cap 15 · Buddy Allowed · No Carry-In · Botanical Garden plant maze → 5F Devil Chocobo: watch Devil Claw melee, step perpendicular to 2-turn charged Purple Breath [Poison], tank/Shell 3-tile Lucid Eye) to recruit Camilla (0 BP — mirrors Freelancer Job Lv.; at Lv. 8 casts 2-SP 396-dmg AoE Chocobash!). Follow up with A Treasure Hunter’s Memories (6F · Cap 30 [25 in some guides] · Buddy Allowed · Identified Items · 1F static loot corridor; beware Magic Pot steals, Ghost Rust/Rot & 4F Lamia Cursed Dance → 5F Cryshale is immune to Poison/Sleep/Silence/Blind, so use Slow/Haste + Shell vs. Ram/Light Arrows/Spinning Smash) to unlock Beastmaster Job Memory, Atla Buddy (Mug), and Insatiable Hunger at Stella’s Farm Scarecrow!',
    ],
    pickups: [
      { id: 'pk-02-whm', name: 'White Mage Job Memory + Free Church Uncurse (Pastor Roche)', location: 'Church — Pastor Roche’s Memories 5F', category: 'job' },
      { id: 'pk-02-marris-flora', name: 'Flora’s Flowers (Gardening) + Marris Fishing & Blaroo Storage', location: 'South Shopping District — Flora & Marris 5F', category: 'dungeon' },
      { id: 'pk-02-camilla', name: 'Camilla Buddy, Beastmaster Job, Atla & Insatiable Hunger Unlock', location: 'Farm Silo — Maiden’s & Treasure Hunter’s 6F', category: 'buddy' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-03-ch2-flame-22f',
    order: 3,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter II · Fire Crystal',
    floorsAndRules: 'Guardian of the Flame — 22F Total (Checkpoint 10F, Apple 21F, Boss 22F)',
    title: 'Chapter II — Guardian of the Flame (22F), Black Mage & Thief Steal',
    importantNote:
      'Verified Every Buddy! Floor Count: Guardian of the Flame is 22F on Switch/PS4 (NOT 20F — regular encounters run 1F–20F, Fire Apple & Change Crystal sit on 21F, and Phoenix sits on 22F; corroborated by Switch/PS4 extraction & JP Every Buddy! screenshots). To unlock Thief, steal the sparkling sack from Merchant Hero X in an ITEM Shop Trap and exit via the floor stairs WITHOUT Teleport Wings!',
    summary:
      'Delve through Fuego Mines (22F): collect Black Mage on 10F (and check the 10F door to open Another White Mage’s Memories), watch for Ifrit Duel Traps (13F–20F), Gold/Fire gear, and item Shop Traps (Thief steal), grab the Fire Apple on 21F, and defeat Phoenix on 22F.',
    steps: [
      'Entry Setup (Fuego Mines, NE Lostime): Pack Water/Blizzard books, Potions/Hi-Potions, Gysahl Greens, and a Teleport Wing. Watch for Red Marshmallows (Divide), Bombs (Self-Destruct), and Fire Dragons (17F–20F). Keep Fire Talons/Saddle (for your future 6-element ALL Brand) and Gold Talons/Saddle (Rustproof).',
      '10F Checkpoint & Hidden Unlocks: Grab Black Mage’s Memories to the left of the 10F checkpoint door before advancing or returning to town, and inspect the 10F door to open Another White Mage’s Memories in the NW Empty House!',
      'Duel Traps (30% spawn — 3F–8F: Flan Princess / Mini Cactuar; 13F–20F: Ifrit 80% / Mini Cactuar 20%): Defeat Ifrit in the 11F–20F stretch (13F–20F traps) for guaranteed Ifrit Magicite and BP toward his 10 BP Extra Boss recruitment (and snipe any Mini Cactuar before it flees!).',
      'Shop Traps (3F–8F & 13F–20F) — Safe Thief Unlock: Only ITEM Shop Traps (not Forge shops) spawn the sparkling yellow sack beside Merchant Hero X. Drink Haste, steal the sack from BELOW, let your buddy draw aggro, step perpendicular to the 3-tile-wide Mog Beam X (777 fixed dmg), and reach the floor stairs (Teleport Wings DO NOT keep Thief’s Memory! Safe to defer and revisit later at higher level).',
      '21F–22F Finale: Claim the Fire Apple on 21F (permanently raises Max SP 3 → 4) and use the 21F Change Crystal to prep for Phoenix on 22F. Clearing 22F opens Chapter III plus Meja’s, Harry’s, Stella’s, and Meddit’s Memories.',
    ],
    pickups: [
      { id: 'pk-03-blm', name: 'Black Mage Job Memory + Empty House Trigger (check 10F door)', location: 'Guardian of the Flame 10F (left of door)', category: 'job' },
      { id: 'pk-03-thief', name: 'Thief Job Memory (Item Shop Trap Steal → Stairs)', location: 'Any Dungeon Item Shop Trap (first in Flame 3F–8F / 13F–20F)', category: 'job' },
      { id: 'pk-03-apple', name: 'Fire Apple (Max SP 3 → 4) & Phoenix Magicite', location: 'Guardian of the Flame 21F & 22F', category: 'dungeon' },
    ],
    boss: {
      name: 'Phoenix (22F)',
      floorAndStats: 'Guardian of the Flame 22F · 570/683 HP · Floating · Weak to Water/Ice',
      threats: 'Summons Mach, darts away with high mobility, casts Revivifying Flames (10% heal + cure) and room-wide Flames of Rebirth (Fire AoE + heal).',
      strategy: [
        'Keep White Mage Protect/Shell or Knight Slow Burner active; Poison and ranged Water/Blizzard books punish Phoenix whenever it retreats.',
        'Clear summoned Mach quickly or burn Phoenix down before Flames of Rebirth resets the fight; bring Hi-Potions and a Phoenix Down safety net.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-04-ch3-meja-harry-charlotte',
    order: 4,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter III · Dragoon, Red Mage & Empty House',
    floorsAndRules: 'Meja (12F) · Meddit (6F) · Harry (6F) → Charlotte (8F) · Stella (5F) · Empty House (6F ×3)',
    title: 'Chapter III Prep — Dragoon, Meddit, Harry → Charlotte, Stella & Empty House Chain',
    summary:
      'Restore Meja’s Memories for Dragoon (12F), then knock out Chapter III’s optional Memory chains: Meddit (Medicines), Harry → Charlotte (Bag Upgrades + Red Mage 1-HP trial), Stella (Goblin Kingdom), and the 3-part Empty House retro chain (Shiroma → Machinist/Cid → Keeper of Time).',
    steps: [
      'Dardola’s Dining → Meja’s Memories (12F, 11F Sahagin Shade): Clear to unlock Dragoon’s Memories, recruit Meja Buddy (0 BP, 0.5-SP status cleanse), and open Guardian of the Water at Levia Point.',
      'Memory Chain #2 (Part 2) — Meddit’s Memories (South Shopping District; requires Flora + Flame): 6F · Cap 10 · Buddy Allowed · Identified · Bomb Hell (Bombs/Clusters/hasted Grenades self-destruct for 50% current HP; scout Meteor traps → 5F sluggish 3×3 Bomb Shade is weak to Poison). Opens Meddit’s Medicines shop (drink stock upgrades after each temple!).',
      'Memory Chain #4 — Harry’s → Charlotte’s Memories: First clear Harry’s Memories (Harry’s Hardware, NE Mining Area; requires Flame): 6F · Cap 20 · Buddy Allowed · Unidentified · Cursed Gear · Permanent 0% Food (drains 1 HP/turn — bring White Mage Cure or Shiroma/Shirma healer buddy → 5F Demon Shade). Unlocks larger Bag upgrades at Harry’s (starting with Elegant Bag!) and opens Charlotte’s Memories (NW Residence): 8F · Cap 20 · No Buddy · Unidentified · Cursed Gear · Locked at 1 HP (any hit or 0% Food ends the run — swing at open tiles to scout Hunger traps, use Black Mage ranged spells or Thief Blinding/Poison Needles → 7F Iron Giant Shade → Red Mage Job Memory!).',
      'Memory Chain #5 (Part 1) — Stella’s Memories (Stella’s Farm House; requires Flame): 5F · Cap 15 · No Buddy · Identified · Goblin Kingdom (defeat every goblin per floor; 3F–4F Goblin Guards, Red Caps & 4F Goblin Prince; boss goblins halve status duration). Required for the 39-dungeon Dungeon Master trophy!',
      'Memory Chain #10 — Empty House Retro Chain (NW Residence): (1) Another White Mage’s Memories (6F · Cap 20 · Buddy Allowed · No HP/SP Regen — not even combat SP! Undead floors → 5F Skullhammer [Quake Stun; splits into Skull, Left/Right Hammers & Skull Heart] → Shiroma Buddy, 1.5-SP Cure). (2) The Genius Inventor’s Memories (unlocks in Ch. 3 after Flame + Another White Mage — advance until Water opens if past Cid isn’t inside yet: 6F · Cap 55 · Buddy Allowed · Unidentified · trap-heavy floors → 5F Bahamut [Keeper of Time] → Machinist Job Memory + past Cid Buddy; safe to defer until Lv. 50+!). (3) The Keeper’s Memories (after Genius Inventor: 6F · Cap 65 · Buddy Allowed · Permanent 0 SP — zero job/buddy abilities! Pair a high-Atk job with Thunder Elemental buddy & Dispel/Blessed Rosary vs. Lamia Cursed Dance → 5F Glazguz [5,000/5,996 HP, Double Attack, Jump, 10-tile Devastating Flash; Poison & Damaging Drinks shred it!] → Keeper of Time Buddy, +83% EB room-wide Megaflare!).',
    ],
    pickups: [
      { id: 'pk-04-drg-rdm', name: 'Dragoon (Meja 12F), Meddit’s Medicines & Harry’s Bag Upgrades → Red Mage (Charlotte 8F)', location: 'Dining, Shopping, Mining & NW Residence', category: 'job' },
      { id: 'pk-04-mch', name: 'Shiroma, Machinist + Cid (CD2) & Keeper of Time Buddies (Ch. 3+ / Defer if low Lv.)', location: 'NW Empty House — 3-Part Retro Memory Chain', category: 'job' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-05-ch3-water-30f',
    order: 5,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter III · Water Crystal',
    floorsAndRules: 'Guardian of the Water — 30F Total (Scholar 10F, Mid-Boss 20F, Apple 29F, Boss 30F)',
    title: 'Chapter III — Guardian of the Water (30F), Scholar, Shiva Duels & Leviathan',
    summary:
      'Enter Levia Point (30F): grab Scholar on 10F, clear the Four Elementals mid-boss on 20F, look for Shiva Duel Traps on 23F–28F, claim the Water Apple on 29F, and defeat Leviathan on 30F.',
    steps: [
      'Entry Setup (Levia Point): Pack Thunder spells/books, Antidotes/status cures, and a Teleport Wing. Watch for Water/Ice Talons & Saddles (needed later for your 6-element ALL Brand) and first-time Monster Dens.',
      '10F Checkpoint & Scholar Unlock: Pick up Scholar’s Memories on 10F — leveling Scholar to Lv. 2 (Appraise entire bag) and Lv. 4 (Secret Elixir = HP + 10% Food) solves item ID and hunger for the rest of the game.',
      '20F Mid-Boss & Checkpoint — Four Elementals: Defeat Fire, Water, Light, and Dark Elementals simultaneously (99 DEF, low HP/Mind — burst them with magic/elemental books or fixed-damage abilities).',
      'Duel Traps (30% spawn — 3F–8F: Wraith; 13F–18F: Genbu; 23F–28F: Shiva 80% / Mini Cactuar 20%): Take Duel Traps in the 21F–30F stretch (23F–28F) to fight Shiva for early BP toward her 10 BP Extra Boss recruitment.',
      '29F–30F Finale: Claim the Water Apple on 29F (Max SP 4 → 5), prep at the 29F Change Crystal, and defeat Leviathan on 30F. Clearing 30F advances to Chapter IV (temporary town lock until Shirma’s Memories) and unlocks Dardola’s Memories once town reopens.',
    ],
    pickups: [
      { id: 'pk-05-sch', name: 'Scholar Job Memory + Water Apple (Max SP 4 → 5)', location: 'Guardian of the Water 10F & 29F', category: 'job' },
    ],
    boss: {
      name: 'Leviathan (30F)',
      floorAndStats: 'Guardian of the Water 30F · Floating · Resists Fire/Water · Weak to Thunder',
      threats: 'Room-wide Tidal Wave water damage + wall-to-wall knockback; can cure status ailments like Poison.',
      strategy: [
        'Keep Shell/Manaward active before Tidal Wave, inflict Slow, and burst with Thunder/Thundara/Thundaga spells & books.',
        'Ranged attacks or Dragoon Jump negate the knockback gap; reapply Poison if Leviathan cleanses it.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-06-ch4-shirma-dancer',
    order: 6,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter IV · Town Reopen, Dardola & Dancer',
    floorsAndRules: 'Shirma (14F) · Dardola (5F) · Roddy (5F) → Claire (5F)',
    title: 'Chapter IV Prep — Shirma’s Memories, Dardola’s Jukebox & Roddy → Claire (Dancer)',
    importantNote:
      'Temporary Lock & Post-Light Migration: Town facilities are temporarily closed at the start of Chapter IV until you clear Shirma’s Memories (14F). Also note: after clearing Guardian of the Light (Stop 7), incomplete town memories migrate off NPCs to the Church’s Mirror of Training — zero permanent missables!',
    summary:
      'Clear Shirma’s Memories (14F) to reopen all Lostime facilities and recruit Shirma, then clear Dardola’s Memories (Cafe Jukebox) and Roddy → Claire’s Memories (Dancer) before climbing Guardian of the Light.',
    steps: [
      'Stella’s House → Shirma’s Memories (14F, 13F Iron Giant Shade): Clear to recruit Shirma Buddy (0 BP, 1.5-SP Cure, 5 Max SP), reopen all town shops/forge/storage, and unlock Guardian of the Light + Roddy’s Memories.',
      'Memory Chain #5 (Part 2) — Dardola’s Memories (Cafe, South Lostime; requires Water): 5F · Cap 30 · Buddy Allowed · Unidentified · Fleet of Foot (every monster moves 2 tiles/turn; 1F Coeurls and Iron Giants attack twice; no boss — 4F is a big Monster Den). Use Blind Books/Needles from 2–3 tiles away in halls to make swift foes turn around, or dash straight to nearby stairs. Unlocks the Cafe Jukebox!',
      'Memory Chain #6 — Roddy’s → Claire’s Memories (Playground, NW Residence; requires Shirma): First clear Roddy’s Memories (5F · Cap 30 · No Buddy · Identified · Pincer Attack — enemies rush both sides in tight corridors: 2F Dark Dragon/Panther, 3F Land Turtle/Dark Basilisk, 4F Tonberry Shade/Bloodbones; only 7 guaranteed Potions, so lean on Food% regen or a healing job). That opens Claire’s Memories in the same playground (5F · Cap 30 · Buddy Allowed · Unidentified · Rooms of All Sizes — 4 shrinking 1-room Monster Dens with 10 awake enemies each and no boss; bring AoE nukes/Camilla or sprint stairs) → Dancer Job Memory!',
      'Town Shopping Sweep: Buy Harry’s new Bag Upgrade each chapter (scales from 18 up to 48 slots post-story) and pick up Blessed Rosary once Harry stocks it (frequently missed for Treasure Hunter!).',
    ],
    pickups: [
      { id: 'pk-06-dnc', name: 'Shirma Buddy (14F), Cafe Jukebox (Dardola) & Dancer Job Memory (Claire)', location: 'Shirma’s 14F, Cafe & NW Playground', category: 'job' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-07-ch4-light-40f',
    order: 7,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter IV · Light Crystal',
    floorsAndRules: 'Guardian of the Light — 40F Total (Behemoth 10F, Croma 30F, Apple 39F, Alexander 40F)',
    title: 'Chapter IV — Guardian of the Light (40F), Behemoth, Croma (DRK), Ramuh & Alexander',
    summary:
      'Ascend Clocktower Piazza (40F): defeat Behemoth (10F) and the Croma Shade → Croma gauntlet (30F → Dark Knight job!), watch for Ramuh Duel Traps (33F–38F), grab the Light Apple (39F), and destroy Alexander (40F).',
    steps: [
      'Entry Setup (Clocktower Piazza): Pack Dark books/spells, Angel’s Robes or Manaward, and status cures. Keep Thunder Talons/Saddle (for ALL Brand) and Holy Talons/Saddle (Curse-proof Brand). Note: Light’s 1-room Monster Dens are also the prime spot later for The Birdinator (10 kills in 1 attack).',
      '10F Boss — Behemoth (Checkpoints at 11F & 21F): High-damage Meteor AoE (3-tile radius); keep HP topped off, inflict Slow, and collect Behemoth BP + Thunder gear drops.',
      '30F Back-to-Back Bosses — Croma Shade → Croma (Checkpoint 30F): Heavy magic burst! Pop Angel’s Robe or Manaward and pressure from range. Clearing 30F awards Dark Knight’s Memories right on the floor!',
      'Duel Traps (30% spawn — 3F–8F: Malboro; 13F–18F: Gigantuar; 23F–28F: Moloch; 33F–38F: Ramuh 80% / Mini Cactuar 20%): Take Duel Traps in the 31F–40F stretch (33F–38F) to farm Ramuh BP toward his 10 BP recruitment.',
      '39F–40F Finale: Claim the Light Apple on 39F (Max SP 5 → 6), swap jobs at the 39F Change Crystal if needed, and defeat Alexander on 40F. Unlocks Chapter V (Ancient Ruins) and moves any unfinished town memories to the Church Mirror of Training.',
    ],
    pickups: [
      { id: 'pk-07-drk', name: 'Dark Knight Job Memory + Light Apple (Max SP 5 → 6)', location: 'Guardian of the Light 30F & 39F', category: 'job' },
    ],
    boss: {
      name: 'Alexander (40F)',
      floorAndStats: 'Guardian of the Light 40F · Floating · Immobile · Resists Light · Weak to Dark',
      threats: 'Left/Right Arms buff and strike; Homing Laser locks onto your firing tile and lands 1 turn later; Divine Judgment beam.',
      strategy: [
        'Destroy the Left Arm first (it casts support buffs on Alexander), then focus Alexander directly — both Arms respawn if you keep killing both.',
        'Whenever Homing Laser or Divine Judgment telegraphs, step at least 1 tile away perpendicularly; apply Slow and Dark/ranged bursts.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-08-ch5-ancient-ruins-45f',
    order: 8,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter V · Ancient Ruins',
    floorsAndRules: 'Ancient Ruins — 45F Total (Checkpoints 16F & 31F · Bosses Every 5F: Eta 15F, Sigma 30F, Epsilon 45F)',
    title: 'Chapter V — Ancient Ruins (45F: Eta 15F, Sigma 30F & Epsilon 45F)',
    importantNote:
      'Verified Floor Count: Ancient Ruins is 45F (NOT 40F!) with NO Shop/Duel traps, checkpoints at 16F & 31F, and fixed boss rooms every 5 floors — Eta at 15F, Sigma at 30F, and Epsilon at 45F.',
    summary:
      'Enter from Guardian of the Flame 0F (Fuego Mines) and clear all 45 floors (collecting Glen’s Diary & the 3 Airship parts) to unlock Amouri’s Memories and begin recruiting Eta, Sigma, and Epsilon (10 BP each).',
    steps: [
      'Entry Setup (Guardian of the Flame 0F portal): Pack ample Food, status remedies, Slow/Haste drinks, and Wind-elemental/Wide gear drops along the way (Wind Talons/Saddle spawn here for your ALL Brand!).',
      'Floors 1F–15F → 16F Checkpoint: Clear 5F Big Scissors, 10F Iron Giant, and 15F Eta (Engine Parts + 1 BP toward Eta’s 10 BP recruitment — watch room-wide Inferno + 3×3 burning tiles; use Shell/Manaward).',
      'Floors 16F–30F → 31F Checkpoint: Clear 20F Ahriman, 25F Cockatrice, and 30F Sigma (Frame Parts + 1 BP toward Sigma’s 10 BP recruitment — watch room-wide Tidal Wave + knockback).',
      'Floors 31F–45F Finale: Clear 35F Starshell + Napalm, 40F Iron Giant Steel, and 45F Epsilon (Wing Parts + 1 BP toward Epsilon’s 10 BP recruitment — watch room-wide Megaflare that wipes buffs!). Revisit via Left Mirror later to finish 10 BP for Eta, Sigma & Epsilon.',
      'Exit / Return: Clearing 45F delivers the Airship parts and immediately unlocks Amouri’s Memories in the NW Residence.',
    ],
    pickups: [
      { id: 'pk-08-ruins', name: 'Engine/Frame/Wing Parts + Eta/Sigma/Epsilon BP → Unlocks Amouri’s Memories', location: 'Ancient Ruins 15F, 30F & 45F', category: 'dungeon' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-09-ch5-amouri-volg-ninja',
    order: 9,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter V · Memory Chain #7 (Irma & Ninja)',
    floorsAndRules: 'Amouri (6F, Cap 35, Solo) · Volg (8F, Cap 60, Solo)',
    title: 'Chapter V — Amouri’s Memories (Irma) & Volg’s Memories (Ninja & Volg)',
    summary:
      'Execute the ordered floor-by-floor puzzle battles in Amouri’s Memories (6F, mandatory story trial → Irma Buddy) and Volg’s Memories (8F, 7 consecutive 1v1 duels → Ninja job + Volg Buddy).',
    steps: [
      'Amouri’s Memories (Amouri’s House, NW Residence — mandatory story trial): 6F · Cap 35 · No Buddy · No Carry-In/Out · Identified Items · Cursed Gear · Land of Giants. Every 2×2 enemy here is 100% vulnerable to ALL status effects — burn every supplied item freely!',
      'Amouri Floor-by-Floor Plan: 1F Lamia (clear & grab Sleepga/Meteor Books) → 2F 9× Iron Giant Gold + 1× Tonberry (wait centrally until Giants group, cast Sleepga + Meteor Book, then kite sluggish Tonberry) → 3F Basilisk + Demon (Silence Basilisk, kick 2–3 Damaging Drinks at Demon) → 4F Ice Flan + 3× Bandercoeurl (kill Flan, Confuse Bandercoeurls so they fight each other) → 5F Big Scissors + Sahagin + Gigantoad (kick Damaging & Sleep Drinks; use Antarctic Wind/Bomb Shard/Salt Water) → 6F recruits Irma Buddy (0 BP, 3-tile physical AoE) and opens Guardian of the Dark + Volg’s Memories!',
      'Volg’s Memories (outside Amouri’s House — Memory Chain #7 part 2): 8F · Cap 60 · No Buddy · No Carry-In/Out · Identified Items · Chain Battle (7 solo boss floors with a center Cure Trap on every floor; Dragoon/Thief/White Mage excel!).',
      'Volg Floor-by-Floor Plan: 1F Genbu (pick up No-Silence Collar & hit-and-run Genbu’s sluggish turns!) → 2F Iron Giant Silver (moves every 2 turns, hits every turn — Poison/range) → 3F Bandercoeurl (Protect Book + Blind) → 4F Cryptonberry (status-immune except Poison — kite sluggish attacks) → 5F Dark Basilisk (Silence Book) → 6F Sahagin Zombie (kick Hi-Potions/Ethers at undead!) → 7F Balrog (Poison/Slow/Haste burst) → 8F awards Ninja’s Memories (Lv. 2 Dual Wield = cheapest 1.5-SP Haste!) & Volg Buddy (0 BP, 6-tile Chocobo Kick+).',
    ],
    pickups: [
      { id: 'pk-09-nin', name: 'Irma Buddy (Amouri 6F) + Ninja Job Memory & Volg Buddy (Volg 8F)', location: 'Amouri’s 6F & Volg’s 8F (NW Residence)', category: 'job' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-10-dark-50f',
    order: 10,
    arcId: 'story-ch4-5',
    arcLabel: 'Chapter V · Main Story Finale & Croma Chain',
    floorsAndRules: 'Guardian of the Dark — 50F (Checkpoints 11/21/31/41F · Bosses 10/20/30/40/50F) + Croma (6F)',
    title: 'Chapter V Finale — Guardian of the Dark (50F), Final Boss & Croma’s Memories',
    spoilerTitle: 'Chapter V Finale — Guardian of the Dark (50F), [[SPOILER:Final Story Boss|Raffaello → The Destroyer]] & Croma',
    summary:
      'Clear the 50-floor Airship Hangar climax past Ifrit (10F), Shiva (20F), Ramuh (30F), Bahamut (40F), Behemoth Duels (43F–48F), and the 50F two-phase finale — recruiting Raffaello and unlocking Chapter VI, Pain for Gain, the 48-slot Bag, and Croma’s Memories.',
    steps: [
      'Entry Setup (Airship Hangar near Freja’s Forge): Pack Alexander/Elemental Magicite, Slow/Haste/Damaging Drinks, Poison Books/Talons, status cures (Immobilize!), and look out for Earth Talons/Saddle (for ALL Brand) + Ribbon Collar on 41F–50F (blocks 9 statuses incl. Slow, Immobilize, Confuse & Power/Armor Break — does NOT block Stun!).',
      '10F–40F Summon Gauntlet (Checkpoints 11F/21F/31F/41F): Defeat Ifrit (10F), Shiva (20F), Ramuh (30F), and Bahamut (40F) — each guarantees Magicite + 1 BP and can drop high-tier Platinum/Gemsteel/Rune/Titanium gear. Take Duel Traps in the 41F–50F stretch (43F–48F: 80% Behemoth / 20% Mini Cactuar) to farm Behemoth BP!',
      '49F–50F Climax: Claim the Dark Apple on 49F (final Max SP 6 → 7), prep at the 49F Change Crystal, and defeat [[SPOILER:the two-phase Final Story Boss|Raffaello → The Destroyer]] on 50F (NOTE: [[SPOILER:The final boss|The Destroyer]] is the ONLY unrecruitable boss in Every Buddy!).',
      'Chapter VI Post-Clear Actions: Starting Chapter VI automatically recruits Raffaello Buddy (0 BP — 1.5-SP Ray of Hope casts Protect + Shell!), unlocks Harry’s final 48-slot bag, opens Chocobo’s Memories (Blue Sky Park statue), and unlocks Pain for Gain (read the red book in Mog’s House — #1 JP & Gil farm: 150 JP/foe, 300 JP Duel, 1,000 JP boss + 20,000 Gil/run!).',
      'Memory Chain #8 — Croma’s Memories (Stella’s Farm House, room right of front door; requires Guardian of the Dark): 6F · Cap 90 · No Buddy · No Carry-In/Out · Unidentified · The Looming Shadow. Shadow foes cast Manaward (retreat with magic jobs until it fades); 5F Croma Shade warps whenever hit and unleashes Flare + room-wide Maxym at low HP — burst her down quickly! Recruits Croma Character Buddy (3-tile AoE Maxym — distinct from her Ch. IV Light 30F boss fight).',
    ],
    pickups: [
      { id: 'pk-10-dark-clear', name: 'Raffaello Buddy (Ch. VI) + Pain for Gain + 48-Slot Bag + Croma Buddy', location: 'Guardian of the Dark 50F → Town & Stella’s House', category: 'trophy' },
      { id: 'pk-10-ribbon', name: 'Ribbon Collar (41F–50F Loot Table — 9 Status Immunities, NOT Stun!)', location: 'Guardian of the Dark 41F–50F', category: 'gear' },
    ],
    boss: {
      name: '[[SPOILER:Final Story Boss|Raffaello → The Destroyer]] (50F)',
      floorAndStats: 'Guardian of the Dark 50F · Two-Phase Story Finale (Unrecruitable)',
      threats: 'High HP, teleports, wall knockbacks, dark/beam nukes, and Immobilize/status ailments.',
      strategy: [
        'Inflict Slow + Poison early so damage ticks even when the boss warps or knocks you across the arena.',
        'Dispel buffs with Alexander Magicite, keep Protect/Shell/Haste active, cleanse Immobilize immediately, and burst with Damaging Drinks (25% remaining HP) + Camilla Chocobash.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-11-all-brand-six-elements',
    order: 11,
    arcId: 'postgame-ch6',
    arcLabel: 'Chapter VI · ALL Brand & Six Elements',
    floorsAndRules: 'Six Elements (6F, Cap 20, Buddy Allowed, No Carry-In) + Pain for Gain (8F)',
    title: 'Chapter VI Prep — Fuse 6-Element ALL Brand, Clear Six Elements & Farm JP',
    summary:
      'Fuse the 6 core elemental brands (Fire/Water/Ice/Thunder/Wind/Earth — Light & Dark excluded!) into 1 ALL Brand, redeem Mailbox Secret Ticket 1 for Six Elements (rare elemental buddies + 6-Dragon 5F boss!), and max Freelancer in Pain for Gain.',
    steps: [
      'Forge the ALL Brand: At Freja’s Forge, fuse Fire, Water, Ice, Thunder, Wind, and Earth onto a single 6+ slot Talon or Saddle (Light and Dark DO NOT count!). Once the 6th brand lands, all 6 collapse into 1 ALL Brand — popping Branding the Elements and delivering Secret Ticket 1 to Stella’s Farm mailbox!',
      'Enter Six Elements (read Secret Ticket 1 → Church Mirror of Training): 6F · Cap 20 · Buddy Allowed · No Carry-In/Out · Unidentified · Monster Dens. Floors 1F–3F host all 6 Elementals, rare Flans/Slimes/Mousses, and Bombs/Torpedoes/Claymores (several variants spawn ONLY here — farm BP for Every Buddy!).',
      'Six Elements 4F–5F Dragons: 4F introduces all 6 Elemental Dragons; 5F pits you against all 6 Elemental Dragons at once (Fire, Ice, Thunder, Mist, Storm, Earth). Hoard Earth Drums (100% Stun!) and AoE books/Camilla Chocobash on 1F–4F to neutralize the 5F ambush.',
      'Pain for Gain Grind (Mog’s House red book, 8F, 7F Iron Giant Gold): Max Freelancer to Lv. 8 first (unlocks Camilla’s 396-dmg AoE Chocobash!), grind toward 231,140 JP across all 14 base jobs, farm Ribbon Collars/Polishing Creams/Damaging Drinks, and rotate 1 buddy from each of the 26 monster categories for Through Thick and Thin.',
    ],
    pickups: [
      { id: 'pk-11-all-brand', name: 'ALL Brand Fused → Mailbox Secret Ticket 1 → Six Elements (6F) Cleared', location: 'Freja’s Forge → Mailbox → Church Mirror of Training', category: 'dungeon' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-12-choco-99f',
    order: 12,
    arcId: 'postgame-ch6',
    arcLabel: 'Chapter VI · 99F Summit & 4 Summon Trials',
    floorsAndRules: 'Chocobo’s Memories — 99F (Checkpoints 21/41/66F · Bosses 20/40/65/95/99F)',
    title: 'Chapter VI — Chocobo’s Memories (99F), 4 Mog Letters & First Superboss',
    spoilerTitle: 'Chapter VI — Chocobo’s Memories (99F), 4 Summon Trials & [[SPOILER:Dragon Superboss|Shinryu]]',
    summary:
      'Conquer all 99 floors from Blue Sky Park past Phoenix (20F), Leviathan (40F), Alexander (65F), Bahamut Duels (68F–93F), [[SPOILER:the Story Climax Boss|The Destroyer]] (95F), and [[SPOILER:the Dragon Superboss|Shinryu]] (99F) — unlocking all 4 Summon Mirror Trials and Secret Tickets 2 & 3.',
    steps: [
      'Ordered 99F Boss & Duel Milestones: 3F–18F Ifrit Duel → 20F Phoenix (reach 21F checkpoint → Mog’s Letter 1) → 23F–38F Shiva Duel → 40F Leviathan (reach 41F checkpoint → Mog’s Letter 2) → 43F–63F Ramuh Duel → 65F Alexander (reach 66F checkpoint → Mog’s Letter 3) → 68F–93F Bahamut Duel (66F–95F stretch; drops Irma’s Talons / steal Volg’s Saddle!) → 95F [[SPOILER:Story Climax Boss|The Destroyer]] (reach 96F — NO checkpoint! → Mog’s Letter 4) → 99F [[SPOILER:Dragon Superboss|Shinryu]].',
      'Probabilistic +99 Gear Drops (NOT Guaranteed!): Both 95F [[SPOILER:Weapon Superboss|Omega]] Saddle and 99F [[SPOILER:Dragon Superboss|Shinryu]]’s Talons are low-chance probabilistic drops (~5% datamined, random slot count — never guaranteed on a single kill!). On Normal Mode, Bookmark before 95F and 99F to reload until they drop (2 of ONLY 3 items that reach +99!).',
      '99F Boss Plan: Open Turn 1 with Alexander Magicite to strip Protect/Shell/Haste, immediately inflict Slow, step perpendicular to Atomic Ray’s 10-tile line beam, and burst with Damaging Drinks + Beastmaster buffs + Camilla Chocobash.',
      'Post-Clear Mailbox Sweep (Stella’s Farm): Claim Mog’s Letters 1–4 to unlock the four 6F Summon Mirror Trials in the Church Mirror of Training — Flames of Rebirth (Cap 60, Phoenix), Lord of the Sea (Cap 70, Leviathan), Divine Judgment (Cap 80, Alexander), and The Great Dragon King (Cap 99, Bahamut) — PLUS Secret Tickets 2 & 3 (Dungeon of Heroes! & Mystery Dungeon).',
    ],
    pickups: [
      { id: 'pk-12-omega-saddle', name: '[[SPOILER:Weapon Superboss|Omega]] Saddle (Probabilistic ~5% drop, +94/+99 cap!)', location: 'Chocobo’s Memories 95F (Bookmark!)', category: 'gear' },
      { id: 'pk-12-shinryu-talon', name: '[[SPOILER:Dragon Superboss|Shinryu]]’s Talons (Probabilistic ~5% drop, +94/+99 cap!)', location: 'Chocobo’s Memories 99F (Bookmark!)', category: 'gear' },
      { id: 'pk-12-letters', name: 'Mog’s Letters 1–4 (4 Summon Trials) + Secret Tickets 2 & 3', location: 'Stella’s Farm Mailbox (21/41/66/96F & Clear)', category: 'dungeon' },
    ],
    boss: {
      name: '[[SPOILER:Dragon Superboss|Shinryu]] (99F)',
      floorAndStats: 'Chocobo’s Memories 99F (Repeats Endless 450F) · 20,000/23,984 HP · 5 BP to recruit',
      threats: 'Opens with Protect + Shell + Haste; telegraphed 10-tile Atomic Ray Fire line nuke.',
      strategy: [
        'Turn 1: throw Alexander Magicite to strip Protect/Shell/Haste.',
        'Apply Slow (Talon brand or Slowga book), keep Beastmaster Haste/Brave up, step perpendicular to Atomic Ray, and burst with Damaging Drinks + Camilla.',
      ],
    },
    storyModeEssential: false,
  },
  {
    id: 'wt-13-heroes-and-mystery-50f',
    order: 13,
    arcId: 'postgame-ch6',
    arcLabel: 'Chapter VI · Secret Tickets 2 & 3',
    floorsAndRules: 'Dungeon of Heroes! (6F, Cap 99, Solo, Boss 5F) · Mystery Dungeon (50F, Lv.1, Boss 49F)',
    title: 'Chapter VI — Dungeon of Heroes! (6F) & Lv. 1 Mystery Dungeon (50F)',
    spoilerTitle: 'Chapter VI — Dungeon of Heroes! (5F Hero X) & Lv. 1 Mystery Dungeon (49F [[SPOILER:Weapon Superboss|Omega]])',
    importantNote:
      'Dungeon Hero X Buddy Rule: He NEVER drops BP in Shop Traps — you MUST defeat him on 5F of Dungeon of Heroes! (confirmed 5F of the 6F dungeon across Switch/PS4 datamining, FatRatKnight & JP Every Buddy! guides; 5 BP total). Mystery Dungeon starts at Lv. 1 with NO carry-in, cursed gear & NO bookmark — toggle 2P Co-op for safe 49F positioning!',
    summary:
      'Clear solo Dungeon of Heroes! (6F, Hero X on 5F) to recruit Dungeon Hero X, then survive the classic Lv. 1 Mystery Dungeon (50F, [[SPOILER:Weapon Superboss|Omega]] on 49F) to unlock Secret Ticket 4.',
    steps: [
      'Dungeon of Heroes! (Secret Ticket 2 → Church Mirror): 6F · Cap 99 · Solo (No Buddy) · No Carry-In/Out · Unidentified · No Bookmark. Loot 1F–4F carefully: grab Adaman/Trident/Confuse/Critical Talons, Crystal/Orichalcum Saddles (2F+), Angel’s Robes (2F Goblin Guards), Explosive Drinks (3F–4F Lizards), and Sleep/Blind/Immobilize/Poison/Slow Books.',
      '5F Boss — Dungeon Hero X (6F is victory floor): Swift (7,070/8,478 HP), basic hit knocks across the room, 2-turn charged Mog Beam X deals 777 fixed damage in a 3-tile-wide line (or 77 self-dmg fail — sidestep perpendicularly!). Vulnerable to Poison/Blind/Sleep/Immobilize/Slow (immune to Stun): bait him within 2 tiles of the 8 corner Giant Mines while Blinded, Immobilized, Slowed, or under Angel’s Robe for 999-dmg blasts, heal on the 4 center Cure traps, and finish with Explosive Drinks / Poison Needles! Re-clear until 5 BP.',
      'Mystery Dungeon (Secret Ticket 3 → Church Mirror): 50F · Starts at Lv. 1 · Buddy Allowed · No Carry-In/Out · Unidentified · Cursed Gear · No Bookmark. Bring Camilla (scales with your Freelancer Lv. 8!) or a healer buddy. Level toward Lv. 25–30 across 1F–48F without lingering for Reapers, hold a Dispel Book for cursed equips, save Polishing Creams for strong 40F–48F gear, and hoard Slow Books/Drinks, Haste Drinks, Angel’s Robes, Phoenix Downs, Meteor Books, and Damaging/Explosive Drinks.',
      '49F Boss — [[SPOILER:Weapon Superboss|Omega]] (50F is victory floor): Immune to most statuses EXCEPT Slow! Immediately apply Slow + Haste (and re-Slow every time it casts Accelerator!), step diagonally off charged 2-tile-wide laser lines, wear Angel’s Robe to negate magic + burning floor tiles, re-buff after Erase, and use 2P Co-op decoy positioning if desired.',
      'Post-Clear Action: Return to Stella’s Farm mailbox to collect Secret Ticket 4, unlocking Interdimensional Rift in the Church Mirror of Training!',
    ],
    pickups: [
      { id: 'pk-13-hero-x', name: 'Dungeon Hero X Buddy (5 BP — Heroes Family)', location: 'Dungeon of Heroes! 5F (6F Goal)', category: 'buddy' },
      { id: 'pk-13-mystery-clear', name: 'Mystery Dungeon 50F Cleared → Mailbox Secret Ticket 4', location: 'Mystery Dungeon 49F–50F → Mailbox', category: 'dungeon' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-14-rift-6f',
    order: 14,
    arcId: 'postgame-ch6',
    arcLabel: 'Chapter VI · Interdimensional Rift & 14th Base Job',
    floorsAndRules: 'Interdimensional Rift — 6F (Cap 70, Buddy Allowed, No Carry-In/Bookmark, Unidentified)',
    title: 'Chapter VI — Interdimensional Rift (6F) & Final 14th Base Job',
    spoilerTitle: 'Chapter VI — Interdimensional Rift (5F [[SPOILER:Rift Boss|OMG]]) & [[SPOILER:14th Job|Alpha]]',
    importantNote:
      'Rift Restrictions: 6F · Cap 70 · Buddy Allowed · No Carry-In/Out · Unidentified Items · No Bookmark. Floor drops are NOT pre-cursed, but Black Curse Traps and 1F–2F Lamia Queen’s Cursed Dance WILL curse equipped gear — carry Blessed Rosary or Dispel!',
    summary:
      'Gear up aggressively across 1F–4F (hunting Cactuars for Ribbon Collar and Belials for No-Stun Saddle), read every charged telegraph from [[SPOILER:the Rift Boss|OMG]] on 5F, and claim the 14th base job ([[SPOILER:Final Job|Alpha]]) on 6F.',
    steps: [
      '1F–4F Mandatory Gear Hunt (Secret Ticket 4 → Church Mirror): Do NOT rush to 5F bare-handed — without Talons/Saddle the boss is unwinnable. Farm 2F & 4F Cactuars (25% Ribbon Collar drop — blocks Immobilize, Confuse & Power/Armor Break!), 3F–4F Belials (No-Stun Saddle!), 1F–2F Adamantoises (Damaging Drinks), Malboro Kings (Slow Drinks/Books), 3F–4F Sahagin Princes (Polishing Creams & Angel’s Robes), and Queen Coeurls (Stun Talons & Haste Drinks). Bring Camilla (Freelancer Lv. 8) or a durable buddy.',
      '5F Boss — [[SPOILER:Rift Boss|OMG]] (6,000/7,195 HP · Starts with Shell · Immune to Poison/Sleep/Silence/Immobilize · Vulnerable to Blind/Confuse/Slow/Stun until buildup immunity): Track Self-Repair (5% heal + status cure + toggles Protect ↔ Shell — unleash magic once Shell flips to Protect; physical/fixed damage during Shell), keep your Buddy in front to soak Encircle (6-tile buff wipe), and immediately counter Accelerator (Haste) with Slow Book/Drink!',
      'Dodge & Counter Every [[SPOILER:Rift Boss|OMG]] Attack: [[SPOILER:Room-Wide Finisher|Omega Attack]] (3T zappy circle, room-wide nuke → Angel’s Robe / Manaward / Shell!); Flamethrower (2T orange fire charge, 10-tile cross → step off cardinal lines); Wave Cannon (2T cyan ground particles, 10-tile cross + Confuse, ignores Mind/Shell → step off cardinal lines, Manaward/Ribbon Collar); All-Range Attack (4T overhead particles, 3-tile radius → back 4+ tiles or Manaward); Electric Slide (2T inward ground rings, 1-tile radius + Power/Armor Break → step 2 tiles away / Ribbon); Mustard Bomb (6-tile Fire + Stun → No-Stun Saddle!); Spread Missile (6-tile Fire + Immobilize → Ribbon Collar / Remedy!). Tossing Blind/Confuse or Stun hits during charges can interrupt them.',
      '6F Reward & BP Farm: Collect [[SPOILER:the 14th Base Job|Alpha]]’s Memories on 6F (all 14 playable jobs are base game — pops Bird of All Trades!). Clear 5F repeatedly for 5 BP to recruit [[SPOILER:the Rift Boss|OMG]] for Every Buddy!.',
    ],
    pickups: [
      { id: 'pk-14-alpha-job', name: '[[SPOILER:14th Playable Job|Alpha]] Job Memory (Base Game!) + [[SPOILER:Rift Boss|OMG]] BP (5 BP)', location: 'Interdimensional Rift 5F–6F', category: 'job' },
    ],
    boss: {
      name: '[[SPOILER:Rift Superboss|OMG]] (5F)',
      floorAndStats: 'Interdimensional Rift 5F · 6,000/7,195 HP · Starts with Shell · 5 BP to recruit',
      threats: '[[SPOILER:Room-Wide Finisher|Omega Attack]] (3T room nuke), Wave Cannon (2T cross + Confuse, pierces Mind/Shell), Flamethrower (2T cross), All-Range Attack (4T 3-tile), Electric Slide (2T 1-tile + Breaks), Mustard Bomb (Stun), Spread Missile (Immobilize), Self-Repair (Protect↔Shell toggle), Encircle (buff wipe), Accelerator (Haste).',
      strategy: [
        'Farm 2F/4F Cactuars for Ribbon Collar (blocks Immobilize/Confuse/Breaks) and 3F/4F Belials for No-Stun Saddle (blocks Mustard Bomb Stun).',
        'Pop Angel’s Robe / Manaward for [[SPOILER:Room-Wide Finisher|Omega Attack]] & Wave Cannon; sidestep Flamethrower/Wave Cannon off cardinal axes; immediately Slow every Accelerator; let Buddy soak Encircle; interrupt charges with Blind/Confuse/Stun and toggle 2P Co-op positioning if desired.',
      ],
    },
    storyModeEssential: false,
  },
  {
    id: 'wt-15-insatiable-51f',
    order: 15,
    arcId: 'endless-500f',
    arcLabel: 'Insatiable Hunger · Finite First Clear (51F)',
    floorsAndRules: 'Insatiable Hunger (First Clear — Finite 51F · No Checkpoints · Bosses 25F & 50F)',
    title: 'Insatiable Hunger Finite First Clear (51F) → Endless, Dungeon Master & 7-Slot Farm',
    summary:
      'Complete the finite 51-floor initial version of Insatiable Hunger (unlocked via the Silo chain → Stella’s Farm Scarecrow) to recruit Scarecrow, unlock Endless mode, trigger Dungeon Master at the abandoned train, and farm easy 7-slot gear.',
    steps: [
      'Unlock Chain & Rules: Clear Cid’s Memories → Silo A Maiden’s Memories → Silo A Treasure Hunter’s Memories → inspect the Scarecrow in Stella’s Farm! This first run is a ONE-TIME FINITE 51F dungeon (NOT Endless yet): carry-in/out, Buddy & Bookmark are allowed, but there are NO checkpoints and NO Shop/Duel traps — pack plenty of Food, healing, and Teleport Wings.',
      '25F → 50F → 51F Milestones: Defeat Devil Chocobo on 25F (sidestep Purple Breath line) and Cryshale on 50F (Slow/Haste + Shell vs. Light Arrows/Spinning Smash), then step onto 51F to claim Amethyst’s Memories, recruit Scarecrow Buddy (0 BP), and unlock Insatiable Hunger (Endless) in the Church Mirror!',
      'Dungeon Master Trigger (All 39 Dungeons): Once all 12 Left Mirror + 26 Right Mirror + Pain for Gain are cleared (this finite 51F run counts, NOT 500F Endless!), read Stella’s Farm mailbox until "Letter from Everyone" arrives, then inspect the abandoned train on the far left of Lostime to trigger the cutscene and pop Dungeon Master!',
      'Prep for 500F (Endless 1F–10F Farm): Dive into Endless Insatiable Hunger floors 1F–10F to easily farm 7-slot Irma’s Talons & 7-slot Volg’s Saddle (or polish 7-slot [[SPOILER:Dragon Superboss|Shinryu]]/[[SPOILER:Weapon Superboss|Omega]] gear) and Teleport Wing out!',
    ],
    pickups: [
      { id: 'pk-15-scarecrow', name: 'Amethyst’s Memories + Scarecrow Buddy + Endless Mode Unlocked', location: 'Insatiable Hunger (First Clear) 51F', category: 'buddy' },
      { id: 'pk-15-dungeon-master', name: 'Dungeon Master (All 39 Dungeons → Mailbox → Abandoned Train Cutscene!)', location: 'Stella’s Farm Mailbox → Far-Left Town Train', category: 'trophy' },
    ],
    storyModeEssential: false,
  },
  {
    id: 'wt-16-endless-500f',
    order: 16,
    arcId: 'endless-500f',
    arcLabel: 'Insatiable Hunger · Endless 500F Loop',
    floorsAndRules: 'Endless Loop (500F Cycle · Change Crystals Every 100F · 499F Exclusive Probabilistic Drop!)',
    title: 'Insatiable Hunger Endless (100F → 500F) & 499F Exclusive Talons',
    spoilerTitle: 'Insatiable Hunger Endless (500F) · 450F [[SPOILER:Dragon Superboss|Shinryu]] & 499F [[SPOILER:Weapon Superboss|Omega]]',
    importantNote:
      '[[SPOILER:14th Job|Alpha]] Talons (50 ATK, +94/+99 cap) are a rare drop with a random slot count, available only from 499F [[SPOILER:Weapon Superboss|Omega]]. Save a Bookmark before the fight on Normal Mode if you’re farming them; the drop is not required to reach 500F.',
    summary:
      'Conquer the 500-floor Endless loop (all 10 milestone bosses at 50/99/150/199/250/299/350/399/450/499F) with the Scholar (1–100F) → Beastmaster + Camilla (101–500F) Crystal-swap checklist and 7-slot ALL-Brand/No-Stun Saddle.',
    steps: [
      'Pre-Entry Loadout: 7-slot Talon (Tri-Attack, Critical, Slow, Stun/Sleep, Poison/Rage, Rustproof on Irma’s / open slot on +99 gear; note JP wiki warns ALL Brand on Talons lowers dmg vs. omni-resistant bosses) + 7-slot Saddle (ALL Brand, MANDATORY No-Stun, Evasion, Lightweight, Stealth, Reduce Dark, Rustproof/Life) + Map Collar & Ribbon Collar.',
      'Floors 1F–100F (Scholar + Camilla → 50F Phoenix, 99F Devil Chocobo): Appraise every potion/green once (stays identified all run!) and hoard 7–8+ Damaging Drinks, Alexander Magicite, Slow/Haste Drinks, Angel’s Robes, and Phoenix Downs. Clear 50F Phoenix & 99F Devil Chocobo (plus any Ifrit/Shiva/Ramuh/Bahamut Duels).',
      '100F Change Crystal Swap → Floors 101F–300F (150F Leviathan, 199F Skullhammer, 250F Alexander, 299F Cryshale): Swap to Beastmaster + Camilla (or Reaper). Sprint normal floors with Map Collar; swap to Ribbon Collar for boss floors and Monster Dens! Floors 250F–300F also yield 500–600 EXP/kill for Lv. 90→99.',
      '300F & 400F Change Crystals → Floors 301F–450F (350F [[SPOILER:Final Story Boss|The Destroyer]], 399F Glazguz, 450F [[SPOILER:Dragon Superboss|Shinryu]]): Restock Food/heals, Poison + Damaging Drink 399F Glazguz, and Bookmark before 450F [[SPOILER:Dragon Superboss|Shinryu]] (Alexander Magicite → Slow → sidestep Atomic Ray).',
      '499F–500F Summit: Bookmark before 499F [[SPOILER:Weapon Superboss|Omega]] on Normal Mode. Equip a No-Stun Saddle and Ribbon Collar; use Alexander Magicite, apply Slow, and sidestep Wave Cannon. If you reload for [[SPOILER:14th Job|Alpha]] Talons or the [[SPOILER:Weapon Superboss|Omega]] Saddle, take a safe extra step before the kill or use a different finishing attack. Replaying the same turns can repeat the same loot or miss. Step onto 500F for Never-ending Journey regardless of the drop. The boss cycle repeats, starting with Phoenix at 550F.',
    ],
    pickups: [
      { id: 'pk-16-alpha-talons', name: '[[SPOILER:14th Job|Alpha]] Talons (499F Exclusive Low-Chance Drop — +94/+99 Cap!)', location: 'Insatiable Hunger Endless 499F (Bookmark!)', category: 'gear' },
      { id: 'pk-16-500f', name: 'Floor 500 Reached (Never-ending Journey Gold Trophy)', location: 'Insatiable Hunger Endless 500F', category: 'trophy' },
    ],
    boss: {
      name: '[[SPOILER:Weapon Superboss|Omega]] (499F Endless / 49F Mystery)',
      floorAndStats: 'Insatiable Hunger Endless 499F · 5 BP to recruit · Low-Chance Exclusive Talons Drop',
      threats: 'Stun locks (Ribbon does NOT block Stun!), Accelerator Haste, Erase buff wipes, 6-tile Wave Cannon + Confuse, massive defenses.',
      strategy: [
        'Mandatory No-Stun Brand on Saddle + Ribbon Collar.',
        'Open with Alexander Magicite + Slow (re-Slow after Accelerator!), sidestep Wave Cannon perpendicularly, throw 7–8+ Damaging Drinks (25% remaining HP), and spam Camilla’s 396-damage AoE Chocobash.',
      ],
    },
    storyModeEssential: false,
  },
];

export const OPTIONAL_MEMORIES_DATA: OptionalMemoryDungeon[] = [
  { id: 'mem-01-roche', name: 'Pastor Roche’s Memories (White Mage + Uncurse)', unlockAndLocation: 'Ch. 2 (after Freja) · Church (SE Lostime)', floorsAndCap: '5F · Cap 10 · No Buddy · No Carry-In · Permanent Blind · Unidentified Consumables', bossAndReward: '4F Bloodbones + 6 Ghost Shades (hoard & kick 9+ Potions/Ethers at undead!) → White Mage Job Memory & free Church uncurse.' },
  { id: 'mem-02-flora-meddit', name: 'Flora’s → Meddit’s Memories (Gardening & Medicines)', unlockAndLocation: 'Ch. 2 (after Freja → after Flame) · South Shopping District', floorsAndCap: 'Flora 5F (Cap 10, Solo, Flans) → Meddit 6F (Cap 10, Buddy OK, Bomb Hell)', bossAndReward: 'Flora (4F Flan Princess) → Flora’s Flowers & Farm Mystery Seeds (JP Lasan Flowers!) → Meddit (5F Bomb Shade, Poison-weak) → Meddit’s Medicines.' },
  { id: 'mem-10-marris', name: 'Marris’s Memories (Unlocks Fishing & Blaroo Storage!)', unlockAndLocation: 'Ch. 2 (after Freja) · Marris’s Mola Mola (South Lostime)', floorsAndCap: '5F · Cap 10 · No Buddy · Make a Beeline (1-tile hall fights 1F–4F)', bossAndReward: '4F Sahagin Prince → talk to Marris then Stella for Fishing Lure; feed new fish to Blaroo (+6 Storage slots/species; revisit Marris for lure upgrades!). Required for Dungeon Master.' },
  { id: 'mem-03-harry-charlotte', name: 'Harry’s → Charlotte’s Memories (Bags & Red Mage)', unlockAndLocation: 'Ch. 3 (after Flame) · Harry’s Hardware (NE) → Charlotte (NW Residence)', floorsAndCap: 'Harry 6F (Cap 20, Buddy OK, 0% Food) → Charlotte 8F (Cap 20, Solo, 1 HP, Cursed Gear)', bossAndReward: 'Harry (5F Demon Shade — bring White Mage/Shiroma!) → Elegant Bag+ upgrades → Charlotte (7F Iron Giant Shade — ranged/Thief needles!) → Red Mage Job Memory.' },
  { id: 'mem-04-stella-dardola', name: 'Stella’s & Dardola’s Memories (Goblin Kingdom & Jukebox)', unlockAndLocation: 'After Flame (Farm House) · After Water (South Cafe)', floorsAndCap: 'Stella 5F (Cap 15, Solo, Goblin Kingdom) · Dardola 5F (Cap 30, Buddy OK, Fleet of Foot)', bossAndReward: 'Stella (4F Goblin Prince, required for Dungeon Master) · Dardola (4F fast Monster Den, Blind redirects swift foes) → Cafe Jukebox unlock.' },
  { id: 'mem-05-roddy-claire', name: 'Roddy’s → Claire’s Memories (Dancer · Mirror Migration!)', unlockAndLocation: 'Ch. 4 (after Shirma) · NW Playground (moves to Church Mirror after Light!)', floorsAndCap: 'Roddy 5F (Cap 30, Solo, Pincer) → Claire 5F (Cap 30, Buddy OK, 4 Monster Dens)', bossAndReward: 'Roddy (4F Tonberry Shade/Bloodbones, 7 Potions) → Claire (no boss, AoE/stair sprint) → Dancer Job Memory! Note: post-Light incomplete town memories move to Church Mirror.' },
  { id: 'mem-06-croma', name: 'Croma’s Memories (Post-Dark Character Buddy)', unlockAndLocation: 'Ch. 6 (after Guardian of the Dark) · Stella’s Farm House (right of front door)', floorsAndCap: '6F · Cap 90 · No Buddy · No Carry-In · Unidentified · The Looming Shadow', bossAndReward: '5F Croma Shade (warps on hit, Flare + room-wide Maxym at low HP; Shadow mobs cast Manaward) → Croma Character Buddy (distinct from Light 30F boss!). Note: Amouri → Volg is tracked on Stop 9.' },
  { id: 'mem-07-maiden-hunter', name: 'A Maiden’s → A Treasure Hunter’s Memories (Silo Retro Chain)', unlockAndLocation: 'Ch. 2 (after Cid) · Silo (West of Stella’s Farm)', floorsAndCap: 'Maiden 6F (Cap 15, Buddy OK) → Treasure Hunter 6F (Cap 30 [25 in some guides], Buddy OK, Identified)', bossAndReward: '5F Devil Chocobo (Camilla Buddy — #1 500F meta!) → 5F Cryshale (Slow/Shell!) → Beastmaster Job, Atla Buddy & unlocks Insatiable Hunger at Farm Scarecrow!' },
  { id: 'mem-08-whm-inventor-keeper', name: 'Another White Mage → Genius Inventor → Keeper (Empty House)', unlockAndLocation: 'Ch. 2–3 (Flame 10F door / Ch. 3 Water for Cid) · NW Empty House', floorsAndCap: '6F Cap 20 (No HP/SP Regen) → 6F Cap 55 (Traps) → 6F Cap 65 (0 SP)', bossAndReward: '5F Skullhammer (Shiroma Buddy) → 5F Bahamut (Machinist Job + past Cid Buddy) → 5F Glazguz (Poison + Damaging Drinks → Keeper of Time +83% EB Megaflare Buddy!).' },
  { id: 'mem-09-four-summons', name: '4 Focused Summon Trials (Mog’s Letters 1–4)', unlockAndLocation: 'Chocobo’s Memories 21/41/66/96F → Mailbox → Church Mirror of Training', floorsAndCap: '6F ea. · Buddy Allowed · No Carry-In (Caps 60 / 70 / 80 / 99)', bossAndReward: 'Flames of Rebirth (Phoenix), Lord of the Sea (Leviathan), Divine Judgment (Alexander — Poison Drinks!), Great Dragon King (Bahamut). Required for 39-dungeon Dungeon Master.' },
];
