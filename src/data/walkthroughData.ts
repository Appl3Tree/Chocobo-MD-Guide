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
      'Pick Normal Mode for your first run. On Normal, a knockout costs the items in your bag and your Gil, but you keep the gear you have equipped. On Hard, you lose your equipped gear too. You cannot change difficulty after starting, and no trophy requires Hard Mode.',
    summary:
      'Learn the basics in the Tower in the Sands, then help Mayor Gale and Cid get their memories back. The tutorial is the only Chapter I dungeon you cannot replay, and none of its items are exclusive to it.',
    steps: [
      'The Tower in the Sands is a four-floor tutorial. Pick up and equip the Rusty Talons (your weapon) and Rusty Saddle (your armor) at the entrance, marked 0F.',
      'Dungeons are laid out in squares and play in turns. Every time you move, attack, or use an item, the monsters get a turn too, so back into a one-tile hallway to fight them one at a time.',
      'Hold R on Switch or R1 on PS4 to see the grid and move diagonally with the direction buttons. Hold Y on Switch or Square on PS4 and press a direction to turn without moving.',
      'Watch your Food meter as you explore. Eat Gysahl Greens before Food reaches 0%, or you lose 1 HP per turn.',
      'Your starting job, Freelancer, has special moves in the Ability menu. These cost SP, which you regain as you move and fight. After the Steel Bats on 1F and 2F, use Chocobo Kick against Werebat on 3F. You can assign it to L+A on Switch in the Ability menu. Cid heals you if your HP gets low. Reaching 4F opens Goblin’s Fortune.',
      'In Lostime, people lose their memories when the clocktower bell rings. Go to Clocktower Piazza and enter Mayor Gale’s Memory Dungeon to help him remember. Where allowed, choose Bookmark in the in-game menu to save your place. On Normal, you can reload a Bookmark more than once. On Hard, it is single-use and can be disabled on boss floors.',
      'Buddies are partners you can choose to bring into dungeons that allow them. In Mayor Gale’s Memories, pick up Buddy Points (BP) that monsters sometimes drop; they raise the rank of that monster family. To recruit a monster, defeat that kind of monster and reach the required family rank. In a narrow hall, hold A on Switch or Circle on PS4 and move toward your Buddy to swap places.',
      'Attack an empty tile before walking onto it to reveal hidden traps. A green Cure Trap heals you when you step on it. Leave gear marked “???” unequipped until you know what it is.',
      'On 4F of Mayor Gale’s Memories, hit Turtle Shade and back away from its Rush attack. Claim Knight’s Memories on 5F to unlock the Knight job, Blaroo’s Storage, and Noiroo’s Bookstore. Leave spare gear in Storage so you cannot lose it in a dungeon.',
      'Go to Stella’s House for Cid’s Memories. Use the Change Crystal on 0F to switch to Knight; Power Smack pushes enemies away. Some enemies drop Job Points (JP), which raise the level of the job you are using and teach you new abilities.',
      'Defeat Mandra Shade on 6F and reach 7F to recruit Cid without spending Buddy Points. His A.R.T. attack reaches up to four tiles and uses his own SP. In town, buy the Cloth Bag for 200 Gil at Harry’s Hardware to make more room for supplies. Carry Teleport Wings when you find or buy them, and use them to leave with your gear and loot before you are knocked out.',
    ],
    pickups: [
      { id: 'pk-01-knight', name: 'Knight Job Memory + Blaroo’s Storage & Noiroo’s Bookstore', location: 'Mayor Gale’s Memories 5F', category: 'job' },
      { id: 'pk-01-cid', name: 'Cid (Lostime) Buddy (0 BP) + Harry’s Hardware (Cloth Bag)', location: 'Cid’s Memories 7F', category: 'buddy' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-02-ch2-freja-roche-silo',
    order: 2,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter II · Freja and Lostime’s Side Dungeons',
    floorsAndRules: 'Freja (9F) · Roche (5F) · Flora (5F) · Marris (5F) · Silo (6F each)',
    title: 'Chapter II Prep — Freja’s Forge, Roche, Flora, Marris & the Silo',
    importantNote:
      'For the most storage space, clear Marris’s Memories and get the first fishing lure from Stella before you finish Chapter II, and check in with Marris each later chapter for upgrades (exact chapter cutoffs for upgraded lures are not confirmed). Give the first fish you catch of each kind to Blaroo instead of selling it.',
    summary:
      'Help Freja open her Forge. Then try the optional Memory Dungeons for White Mage, gardening, fishing, Camilla, and Beastmaster.',
    steps: [
      'Enter Freja’s Memories from her workshop. Beat Skeleton Shade on 8F and collect the memories on 9F. Freja joins without BP and can stun enemies with Earth Hammer. Her shop, Guardian of the Flame, and the town challenges below are now open.',
      'At Freja’s Forge, choose Hone to raise the + number on your Talons or Saddle. This makes them stronger. Choose Fuse to move a Brand, such as Fire damage or protection from rust, into an open slot on your gear. Fusing uses up the piece that gives the Brand.',
      'Keep your best upgraded gear equipped on Normal and leave spares with Blaroo. On Hard, even equipped gear is lost if you collapse, so take gear you can replace on risky runs. Use Teleport Wings to leave before you run out of healing. If you have a Phoenix Down, use it before a dangerous fight to revive once on that floor.',
      'In the church in southeast Lostime, try Pastor Roche’s Memories. It is 5F, capped at Lv. 10, and you cannot bring a Buddy or items. You are Blinded the whole time, and consumables start unidentified. Hold the aim button to spot faint red enemy outlines and use moves that cannot miss, like Knight’s Power Smack.',
      'Save at least nine Potions or Ethers from 1F–3F. On 4F, kick them directly at the undead: one for each of the six Ghost Shades and three for Bloodbones. Pick up White Mage’s Memories on 5F. You can now ask Roche to remove curses for free, so you are not stuck wearing cursed gear.',
      'The Mirror of Training is the right-hand mirror in the church. After clearing a challenge like Roche’s, use it to play that dungeon again. Check each challenge’s entry rules; some set a level limit or make you leave your gear or Buddy behind.',
      'At Flora’s Flowers in south Lostime, enter Flora’s Memories (5F, Lv. 10 cap, no Buddy). In Flan Fantasy, defeat the dividing Flans on 1F–4F, including Ice Flan, Flan Amarillo, and Flan Princess on 4F. The shop opens when you clear it. Buy Large Gysahl Greens or plant its Mystery Seeds at Stella’s Farm for flowers such as Lasan Flowers, which grant JP.',
      'At Marris’s Mola Mola in south Lostime, enter Marris’s Memories (5F, Lv. 10 cap, no Buddy). In Make a Beeline, fight Red Marshmallow on 1F, Water Elemental on 2F, Fire Dragon on 3F, and Sahagin Prince on 4F in one-tile hallways. Watch for dividing Flans on 1F.',
      'After Marris’s Memories, talk to Marris and then Stella at the farm for your Fishing Lure. Fish at the Stream, Goddess Spring, Seaside Park, and Levia Point. Blaroo adds six storage slots for each new kind of fish you give him.',
      'After Cid’s Memories, check the silo west of Stella’s Farm. Start with A Maiden’s Memories (6F, Lv. 15 cap; you may bring a Buddy but no items). Find your way through the Botanical Garden to Devil Chocobo on 5F. Stay clear of Devil Claw, step sideways out of the two-turn Purple Breath charge to avoid Poison, and use Shell or heal before the three-tile Lucid Eye hits.',
      'Reaching 6F recruits Camilla without BP. As your Freelancer Job Level rises, she learns stronger moves. At Freelancer Lv. 8 she learns Chocobash, which costs 2 SP and hits enemies within three tiles. It does 396 fixed damage once Chocobo himself is Lv. 99.',
      'Next, enter A Treasure Hunter’s Memories from the same silo. It is 6F with a Max Level 30 cap, allows a Buddy, does not allow bringing in or taking out items, disables Bookmarks, and starts with a hallway full of identified gear and supplies. Watch for Magic Pot stealing items, Ghost rust and rot attacks, and Lamia curses on 4F.',
      'On 5F, Cryshale is immune to Poison, Sleep, Silence, and Blind. Slow it, use Haste, and keep Shell up for Ram, Light Arrows, Spinning Smash, and Plasga. Reach 6F for Beastmaster’s Memories and Atla, whose ability is Mug.',
      'After those two silo dungeons, inspect the scarecrow at Stella’s Farm to open Insatiable Hunger. This optional 51-floor dungeon lets you bring a Buddy and your own gear but has no checkpoints. It is already open in Chapter II, but you can save it for Stop 15 after the story.',
    ],
    pickups: [
      { id: 'pk-02-whm', name: 'White Mage Job Memory + Free Church Curse Removal (Pastor Roche)', location: 'Church — Pastor Roche’s Memories 5F', category: 'job' },
      { id: 'pk-02-marris-flora', name: 'Flora’s Flowers (Gardening) + Marris Fishing & Blaroo Storage', location: 'South Shopping District — Flora & Marris 5F', category: 'dungeon' },
      { id: 'pk-02-camilla', name: 'Camilla Buddy, Beastmaster Job & Atla Buddy', location: 'Farm Silo — Maiden’s & Treasure Hunter’s 6F', category: 'buddy' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-03-ch2-flame-22f',
    order: 3,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter II · Fire Crystal',
    floorsAndRules: 'Guardian of the Flame — 22F Total (Checkpoint 10F, Fire Apple 21F, Boss 22F)',
    title: 'Chapter II — Guardian of the Flame (22F), Black Mage & Thief Steal',
    importantNote:
      'Floor Count Reminder: Guardian of the Flame is 22F on Switch and PS4 (NOT 20F — regular floors run 1F–20F, the Fire Apple and Change Crystal sit on 21F, and Phoenix waits on 22F). To unlock Thief, steal the sparkling sack from Dungeon Hero X inside an Item Shop Trap and reach the floor stairs on foot WITHOUT using Teleport Wings!',
    summary:
      'Climb Fuego Mines (22F): grab Black Mage on 10F (and check the 10F door to open a hidden Empty House dungeon), watch for Duel Traps, Item Shop Traps (for Thief), and Fire/Gold gear, pick up the Fire Apple on 21F, and defeat Phoenix on 22F.',
    steps: [
      'Enter at Fuego Mines in northeast Lostime with Water or Blizzard books, Potions or Hi-Potions, Gysahl Greens, and Teleport Wings. Red Marshmallows divide when hit, Bombs use Self-Destruct, and Fire Dragons appear on 17F–20F. Save spare Fire Talons or Saddles in Storage and keep Gold Talons or Saddles for their Rustproof Brand.',
      'Duel Traps have a 30% chance to appear on 3F–8F and 13F–20F. The lower floors pit you against Flan Princess or Mini Cactuar; the upper floors pit you against Ifrit (80%) or Mini Cactuar (20%). Beat Mini Cactuar before it flees. Ifrit always drops Ifrit Magicite, a one-use summoning stone, and his points count toward the 10 BP it takes to recruit him.',
      'On 3F–8F and 13F–20F, Item Shop Traps can also open a shop run by Dungeon Hero X. Only the item shop, not the forge, has the sparkling sack you need for Thief. Drink a Haste Drink first, approach the sack from below, let your Buddy draw his attention, and move sideways out of his three-tile-wide Mog Beam X (777 fixed damage). Leave by the stairs, not with Teleport Wings, or you will lose Thief’s Memories. You can come back for this when you are stronger.',
      'On 10F, pick up Black Mage’s Memories to the left of the checkpoint door. Inspect the door before moving on or returning to town. This opens Another White Mage’s Memories in the Empty House in northwest Lostime.',
      '21F–22F Finale: Pick up the Fire Apple on 21F (permanently raises your Max SP from 3 to 4) and use the 21F Change Crystal to prepare for Phoenix on 22F. (Meddit’s Memories already unlocks in Chapter II once you enter Guardian of the Flame, before defeating Phoenix.) Clearing 22F starts Chapter III and opens Meja’s, Harry’s, and Stella’s Memories.',
    ],
    pickups: [
      { id: 'pk-03-blm', name: 'Black Mage Job Memory + Empty House Trigger (check 10F door)', location: 'Guardian of the Flame 10F (left of door)', category: 'job' },
      { id: 'pk-03-thief', name: 'Thief Job Memory (Item Shop Trap Steal → Stairs)', location: 'Any Dungeon Item Shop Trap (first in Flame 3F–8F / 13F–20F)', category: 'job' },
      { id: 'pk-03-apple', name: 'Fire Apple (Max SP 3 → 4) & Phoenix Magicite', location: 'Guardian of the Flame 21F & 22F', category: 'dungeon' },
    ],
    boss: {
      name: 'Phoenix (22F)',
      floorAndStats: 'Guardian of the Flame 22F · 570 HP (Normal) / 683 HP (Hard) · Floating · Weak to Water & Ice',
      threats: 'Summons Mach allies, darts away across the room, heals itself with Revivifying Flames (10% heal + status cure), and casts room-wide Flames of Rebirth (Fire area attack + heal).',
      strategy: [
        'Keep White Mage Protect and Shell (or Knight Slow Burner) active; Poison and ranged Water or Blizzard books punish Phoenix whenever it flies back.',
        'Clear summoned Mach quickly or focus Phoenix down before Flames of Rebirth resets the fight. Bring Hi-Potions, and use a Phoenix Down once you arrive on 22F if you want a revival safety net (Raise only lasts on the current floor).',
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
      'Restore Meja’s Memories for Dragoon (12F), then tackle Chapter III’s optional Memory chains: Meddit (Medicines shop), Harry → Charlotte (bigger Bags + Red Mage 1-HP trial), Stella (Goblin Kingdom), and the 3-part Empty House chain (defer the Lv. 55–65 parts until later if needed!).',
    steps: [
      'Dardola’s Dining → Meja’s Memories (12F, 11F Sahagin Shade): Clear to unlock Dragoon’s Memories, recruit Meja (0 BP, cheap 0.5-SP status cleanse), and open Guardian of the Water at Levia Point.',
      'Meddit’s Memories — Talk to Meddit in the South Shopping District (unlocks in Chapter II after entering Guardian of the Flame, before defeating Phoenix — you can clear it either then or here in Chapter III). This 6F dungeon has a Lv. 10 cap, allows a Buddy, and gives you identified items. Bombs, Clusters, and fast Grenades self-destruct for 50% of your current HP. Swing ahead to find Meteor traps and poison the slow 3×3 Bomb Shade on 5F to open Meddit’s Medicines.',
      'After Flame, enter Harry’s Memories at Harry’s Hardware in the northeast mining area. It is 6F, capped at Lv. 20, allows a Buddy, and has unidentified items and cursed gear. Food stays at 0%, so you lose 1 HP per turn. Bring White Mage Cure or a healing Buddy such as Shiroma to beat Demon Shade on 5F. Clear the dungeon to buy the Elegant Bag and later bag upgrades.',
      'Clearing Harry’s Memories also opens Charlotte’s Memories in the northwest housing area. It is 8F, capped at Lv. 20, and has unidentified items and cursed gear. You are alone and stuck at 1 HP. Any hit or reaching 0% Food ends the run. Reveal Hunger Traps by attacking empty tiles and use ranged Black Mage spells or Thief’s Blinding Needles and Poison Needles against Iron Giant Shade on 7F. Reach 8F for Red Mage’s Memories.',
      'After Flame, enter Stella’s Memories at the farmhouse (5F, Lv. 15 cap, no Buddy, identified items). In Goblin Kingdom, defeat every goblin on each floor, including Goblin Guards and Red Caps on 3F–4F and Goblin Prince on 4F. Status effects on goblin bosses wear off twice as fast. This clear counts toward Dungeon Master.',
      'In the Empty House in northwest Lostime, start with Another White Mage’s Memories (6F, Lv. 20 cap, Buddy allowed). HP and SP do not recover on their own, even while fighting. On 5F, Skullhammer stuns with Quake and splits into Skull, Left Hammer, Right Hammer, and Skull Heart. Clear the dungeon to recruit Shiroma, whose Cure costs 1.5 SP.',
      'The Genius Inventor’s Memories opens after Guardian of the Flame and Another White Mage’s Memories. If the inventor is not in the Empty House yet, move on until Guardian of the Water opens. The dungeon is 6F with a Lv. 55 cap, a Buddy allowed, unidentified items, and many traps. Beat Bahamut on 5F to earn Machinist’s Memories and recruit the inventor Cid. You can save this for Lv. 50 or higher.',
      'The Keeper’s Memories opens afterward (6F, Lv. 65 cap, Buddy allowed). SP stays at 0 for both you and your Buddy, so pick a job with high Attack and bring a Thunder Elemental. Watch for Lamia’s Cursed Dance and look for Dispel or a Blessed Rosary inside. Glazguz on 5F has 5,000 HP on Normal or 5,996 on Hard; watch for Double Attack, Jump, and its 10-tile Devastating Flash. Use Poison and Damaging Drinks. Clear it to recruit Keeper of Time, who can hit the whole room with Megaflare and has an 83% Equipment Bonus.',
    ],
    pickups: [
      { id: 'pk-04-drg-rdm', name: 'Dragoon (Meja 12F), Meddit’s Medicines & Harry’s Bag Upgrades → Red Mage (Charlotte 8F)', location: 'Dining, Shopping, Mining & NW Residence', category: 'job' },
      { id: 'pk-04-mch', name: 'Shiroma, Machinist + Cid & Keeper of Time Buddies (Defer Cap 55/65 parts if low Lv.)', location: 'NW Empty House — 3-Part Retro Memory Chain', category: 'job' },
    ],
    storyModeEssential: true,
  },
  {
    id: 'wt-05-ch3-water-30f',
    order: 5,
    arcId: 'story-ch1-3',
    arcLabel: 'Chapter III · Water Crystal',
    floorsAndRules: 'Guardian of the Water — 30F Total (Scholar 10F, Mid-Boss 20F, Water Apple 29F, Boss 30F)',
    title: 'Chapter III — Guardian of the Water (30F), Scholar, Shiva Duels & Leviathan',
    summary:
      'Explore Levia Point (30F): pick up Scholar on 10F, beat the Four Elementals on 20F, challenge Shiva Duel Traps on 23F–28F, claim the Water Apple on 29F, and defeat Leviathan on 30F.',
    steps: [
      'Enter at Levia Point with Thunder books or spells, Antidotes, and Teleport Wings. Save spare Water and Ice Talons or Saddles in Storage for later. Watch out for Monster Dens: if you walk into a room full of sleeping monsters, they wake up together.',
      '10F Checkpoint & Scholar Unlock: Grab Scholar’s Memories on 10F. Leveling Scholar to Lv. 2 (Appraise identifies every item in your bag at once) and Lv. 4 (Secret Elixir restores HP plus 10% Food) makes item appraisal and hunger much easier for the rest of the game.',
      '20F Mid-Boss & Checkpoint — Four Elementals: Defeat Fire, Water, Light, and Dark Elementals at the same time. They have 99 Defense against physical hits but very low HP and Magic Defense (Mind), so knock them out quickly with elemental books, spells, or fixed-damage abilities.',
      'Duel Traps (30% spawn — 3F–8F: Wraith; 13F–18F: Genbu; 23F–28F: Shiva 80% / Mini Cactuar 20%): Step on Duel Traps in floors 23F–28F to fight Shiva for guaranteed Magicite and early Buddy Points toward recruiting her (10 BP total).',
      '29F–30F Finale: Pick up the Water Apple on 29F (permanently raises Max SP from 4 to 5), adjust your Job at the 29F Change Crystal, and defeat Leviathan on 30F. Clearing 30F starts Chapter IV (town shops close briefly until you clear Shirma’s Memories) and unlocks Dardola’s Memories once town reopens.',
    ],
    pickups: [
      { id: 'pk-05-sch', name: 'Scholar Job Memory + Water Apple (Max SP 4 → 5)', location: 'Guardian of the Water 10F & 29F', category: 'job' },
    ],
    boss: {
      name: 'Leviathan (30F)',
      floorAndStats: 'Guardian of the Water 30F · 1,020 HP (Normal) / 1,223 HP (Hard) · Floating · Resists Fire & Water · Weak to Thunder',
      threats: 'Room-wide Tidal Wave deals Water damage and knocks you across the arena; can also cleanse status effects like Poison.',
      strategy: [
        'Keep Shell or Manaward active before Tidal Wave hits, inflict Slow, and burst with Thunder, Thundara, or Thundaga spells and books.',
        'Ranged skills or Dragoon’s Jump close the knockback gap right away. Reapply Poison whenever Leviathan clears it.',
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
      'Town shops close at the start of Chapter IV. Clear Shirma’s Memories (14F) to reopen them. After Guardian of the Light, use the right-hand mirror in the church for unfinished town memories that are no longer offered by the townspeople.',
    summary:
      'Clear Shirma’s Memories (14F) to reopen all of Lostime and recruit Shirma, then clear Dardola’s Memories (Cafe Jukebox) and Roddy → Claire’s Memories (Dancer) before climbing Guardian of the Light.',
    steps: [
      'Stella’s House → Shirma’s Memories (14F, 13F Iron Giant Shade): Clear to recruit Shirma (0 BP, cheap 1.5-SP Cure with 5 Max SP), reopen every shop, Forge, and Storage counter in Lostime, and unlock Guardian of the Light plus Roddy’s Memories.',
      'Memory Chain #5 (Part 2) — Dardola’s Memories (Cafe, South Lostime; after Water): 5F · Level Cap 30 · Buddy Allowed · Unidentified · Every monster moves 2 tiles per turn (Coeurls and Iron Giants hit twice; 4F is a big Monster Den with no boss). Toss Blind Books or Blinding Needles from 2–3 tiles away in hallways so fast enemies turn around, or sprint straight to the stairs. Unlocks the Cafe Jukebox.',
      'After Shirma, talk to Roddy at the playground in the northwest housing area. Roddy’s Memories is 5F, caps you at Lv. 30, and has identified items but no Buddy. In Pincer Attack, enemies rush from both ends of the hall: Dark Dragon and Panther on 2F, Land Turtle and Dark Basilisk on 3F, Tonberry Shade and Bloodbones on 4F. There are only seven guaranteed Potions, so keep food in your belly to heal over time or use a job that can heal.',
      'Claire’s Memories opens at the same playground after Roddy (5F, Lv. 30 cap, Buddy allowed, unidentified items). In Rooms of All Sizes, you face four shrinking, single-room Monster Dens with 10 awake enemies each and no boss. Bring Camilla or a job with attacks that hit several enemies, or head straight to the stairs. Clear it for Dancer’s Memories.',
      'Buy the newest bag at Harry’s Hardware each chapter. Your bag starts at 18 slots and can grow to 48 after the story. Buy the Blessed Rosary once Harry stocks it; it counts toward Treasure Hunter.',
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
    floorsAndRules: 'Guardian of the Light — 40F Total (0F Checkpoint Warps: 11F, 21F & 31F after clearing 10F/20F/30F; Behemoth 10F, Croma 30F, Light Apple 39F, Alexander 40F)',
    title: 'Chapter IV — Guardian of the Light (40F), Behemoth, Croma (Dark Knight), Ramuh & Alexander',
    summary:
      'Ascend Clocktower Piazza (40F): defeat Behemoth (10F) and Croma Shade → Croma (30F → Dark Knight job!), challenge Ramuh Duel Traps (33F–38F), claim the Light Apple (39F), and defeat Alexander (40F).',
    steps: [
      'Enter at Clocktower Piazza with Dark books or spells, Angel’s Robes or Manaward, and items that cure status effects. Store spare Thunder Talons or Saddles and keep Holy Talons or Saddles for their Curse-proof Brand. For The Birdinator trophy, look for a single-room Monster Den here and defeat 10 monsters with one attack.',
      'Fight Behemoth on 10F. Watch out for Meteor, which hits within three tiles. Keep HP high, use Slow, and pick up any Behemoth Buddy Points and Thunder gear. Return devices sit on the 10F, 20F, and 30F landmark floors, unlocking 0F checkpoint warps straight to 11F, 21F, and (after clearing 30F) 31F.',
      'Fight Croma Shade and then Croma on 30F. Use an Angel’s Robe or Manaward to handle their magic and attack from a distance. Pick up Dark Knight’s Memories from the floor after the fights.',
      'Duel Traps (30% spawn — 3F–8F: Malboro; 13F–18F: Gigantuar; 23F–28F: Moloch; 33F–38F: Ramuh 80% / Mini Cactuar 20%): Take Duel Traps on 33F–38F to collect Ramuh Buddy Points toward his 10 BP recruitment.',
      'Pick up the Light Apple on 39F to permanently raise Max SP from 5 to 6. Switch jobs at the Change Crystal there if needed, then beat Alexander on 40F to start Chapter V. Use the Church Mirrors for any town challenges that are no longer available from the townspeople: choose the Mirror of Training on the right to keep going.',
    ],
    pickups: [
      { id: 'pk-07-drk', name: 'Dark Knight Job Memory + Light Apple (Max SP 5 → 6)', location: 'Guardian of the Light 30F & 39F', category: 'job' },
    ],
    boss: {
      name: 'Alexander (40F)',
      floorAndStats: 'Guardian of the Light 40F · 1,800 HP (Normal) / 2,158 HP (Hard) · Floating · Immobile · Resists Light · Weak to Dark',
      threats: 'Left and Right Arms buff and attack; Homing Laser locks onto the tile you stood on and strikes 1 turn later; Divine Judgment fires a heavy beam.',
      strategy: [
        'Destroy the Left Arm first (it casts support buffs on Alexander), then focus straight on Alexander — if you keep knocking out both Arms, they respawn together.',
        'Whenever Homing Laser or Divine Judgment charges up, step at least 1 tile sideways out of the beam line, keep Slow applied, and hit hard with Dark books or ranged skills.',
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
      'Floor Count Reminder: Ancient Ruins is 45F (NOT 40F!) with NO Shop or Duel traps, checkpoints at 16F and 31F, and fixed boss rooms every 5 floors — Eta at 15F, Sigma at 30F, and Epsilon at 45F.',
    summary:
      'Enter from the 0F portal in Guardian of the Flame (Fuego Mines) and clear all 45 floors to collect Glen’s Diary and the 3 Airship parts, unlocking Amouri’s Memories and starting your 10 BP recruitment for Eta, Sigma, and Epsilon.',
    steps: [
      'Use the portal on 0F of Guardian of the Flame. Pack Gysahl Greens, items that cure status effects, and Slow Drinks and Haste Drinks. Keep any spare Wind Talons or Saddles in Storage. Look for Wide Talons: their Tri-Attack Brand hits three tiles in front of you at once.',
      'Floors 1F–15F → 16F Checkpoint: Defeat 5F Big Scissors, 10F Iron Giant, and 15F Eta (Engine Parts + 1 BP toward Eta’s 10 BP recruitment — use Shell or Manaward against room-wide Inferno and avoid the 3×3 burning floor tiles).',
      'Floors 16F–30F → 31F Checkpoint: Defeat 20F Ahriman, 25F Cockatrice, and 30F Sigma (Frame Parts + 1 BP toward Sigma’s 10 BP recruitment — brace with Shell against room-wide Tidal Wave knockback).',
      'Floors 31F–45F Finale: Defeat 35F Starshell + Napalm, 40F Iron Giant Steel, and 45F Epsilon (Wing Parts + 1 BP toward Epsilon’s 10 BP recruitment — watch for room-wide Megaflare, which strips your buffs!). You can revisit via the Church’s Left Mirror (Mirror of Memory) later to finish all 10 BP for Eta, Sigma, and Epsilon.',
      'Return to Lostime: Clearing 45F delivers the Airship parts and immediately unlocks Amouri’s Memories in the NW Residence.',
    ],
    pickups: [
      { id: 'pk-08-ruins', name: 'Engine, Frame & Wing Parts + Eta, Sigma & Epsilon BP → Unlocks Amouri’s Memories', location: 'Ancient Ruins 15F, 30F & 45F', category: 'dungeon' },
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
      'Beat the puzzle floors in Amouri’s Memories (6F mandatory story trial → Irma Buddy) and the seven back-to-back one-on-one boss duels in Volg’s Memories (8F → Ninja job + Volg Buddy).',
    steps: [
      'Amouri’s Memories (Amouri’s House, NW Residence — required for the story): 6F · Level Cap 35 · No Buddy · No Carry-In/Out · Identified Items · Cursed Gear. Every giant 2×2 enemy here is vulnerable to ALL status effects — use the items given on each floor freely!',
      'On 1F, defeat Lamia and pick up the Sleepga and Meteor Books. On 2F, wait near the center for the nine Iron Giant Gold enemies to group up, then use those two books. Hit the remaining Tonberry and back away between attacks.',
      'On 3F, Silence Basilisk and kick two or three Damaging Drinks at Demon. On 4F, defeat Ice Flan and Confuse the three Bandercoeurls so they fight one another.',
      'On 5F, kick Damaging Drinks and Sleep Drinks at Big Scissors, Sahagin, and Gigantoad. Use Antarctic Wind, Bomb Shards, or Salt Water to finish the fight. Reaching 6F recruits Irma (0 BP, physical attack that reaches three tiles) and opens Guardian of the Dark and Volg’s Memories.',
      'Enter Volg’s Memories outside Amouri’s House. The 8-floor Chain Battle caps you at Lv. 60, allows no Buddy, and does not let you bring or take out gear. The items inside are already identified. Dragoon, Thief, and White Mage all work well for the seven solo boss fights. Each arena has a Cure Trap in the middle.',
      'On 1F, pick up the No-Silence Collar and move between Genbu’s slow attacks. On 2F, use Poison or ranged attacks against Iron Giant Silver: it only moves every other turn, but it can attack each turn. On 3F, use a Protect Book and Blind against Bandercoeurl. On 4F, Poison Cryptonberry and step back between its slow swings; it is immune to the other status effects.',
      'On 5F, use a Silence Book on Dark Basilisk. On 6F, kick Hi-Potions or Ethers at Sahagin Zombie to damage it. On 7F, use Poison, Slow, and Haste against Balrog. Reach 8F for Ninja’s Memories and Volg (0 BP, Chocobo Kick+ reaches up to six tiles). Ninja’s Lv. 2 Dual Wield casts Haste for just 1.5 SP, the lowest cost in the game.',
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
      'Conquer the 50-floor Airship Hangar finale past Ifrit (10F), Shiva (20F), Ramuh (30F), Bahamut (40F), Behemoth Duels (43F–48F), and the 50F two-phase climax — unlocking Chapter VI postgame, Raffaello Buddy, Pain for Gain, the 48-slot Bag, and Croma’s Memories.',
    steps: [
      'Entry Setup (Airship Hangar near Freja’s Forge): Pack Alexander and elemental Magicite, Slow/Haste/Damaging Drinks, Poison Books or Talons, and remedies for Immobilize. Store any Earth Talons or Saddles (giving you all 6 core elements for your Chapter VI Forge fusion!) and watch for the Ribbon Collar on 41F–50F (blocks 9 statuses including Slow, Immobilize, Confuse, and Power/Armor Break — but does NOT block Stun!).',
      '10F–40F Summon Gauntlet (Checkpoints at 11F, 21F, 31F & 41F): Defeat Ifrit (10F), Shiva (20F), Ramuh (30F), and Bahamut (40F) — each guarantees Magicite plus 1 BP and can drop strong Platinum, Gemsteel, Rune, or Titanium gear. Step on Duel Traps on 43F–48F (80% Behemoth / 20% Mini Cactuar) to farm Behemoth BP.',
      '49F–50F Climax: Claim the Dark Apple on 49F (final Max SP upgrade from 6 to 7), prepare at the 49F Change Crystal, and defeat [[SPOILER:the two-phase Final Story Boss|Raffaello → The Destroyer]] on 50F. Note: [[SPOILER:The final boss|The Destroyer]] is the ONLY boss in Every Buddy! that cannot be recruited as a Buddy.',
      'Chapter VI Postgame Unlocks: Starting Chapter VI automatically recruits Raffaello (0 BP — 1.5-SP Ray of Hope casts both Protect and Shell!), unlocks Harry’s final 48-slot Bag, opens the 99-floor postgame dungeon Chocobo’s Memories at the Blue Sky Park statue, and opens Pain for Gain (read the red book in Mog’s House — the #1 JP and Gil farm in the game: 150 JP per enemy, 300 JP in Duel rooms, 1,000 JP from the boss, plus 20,000 Gil per run!).',
      'Memory Chain #8 — Croma’s Memories (Stella’s Farm House, room right of the front door; after Guardian of the Dark): 6F · Level Cap 90 · No Buddy · No Carry-In/Out · Unidentified. Shadow enemies cast Manaward (step back with magic jobs until it fades), and 5F Croma Shade teleports whenever hit and casts Flare plus room-wide Maxym at low HP — burst her down fast! Recruits Croma (3-tile area Maxym — separate from her Ch. IV Light 30F boss fight).',
    ],
    pickups: [
      { id: 'pk-10-dark-clear', name: 'Raffaello Buddy (Ch. VI) + Pain for Gain + 48-Slot Bag + Croma Buddy', location: 'Guardian of the Dark 50F → Town & Stella’s House', category: 'trophy' },
      { id: 'pk-10-ribbon', name: 'Ribbon Collar (41F–50F Loot — 9 Status Immunities, NOT Stun!)', location: 'Guardian of the Dark 41F–50F', category: 'gear' },
    ],
    boss: {
      name: '[[SPOILER:Final Story Boss|Raffaello → The Destroyer]] (50F)',
      floorAndStats: 'Guardian of the Dark 50F · Phase 1: 4,500 / 5,396 HP · Phase 2: 15,000 / 17,988 HP (Normal / Hard)',
      threats: 'Two-phase boss fight with teleports, wall knockbacks, heavy dark and beam attacks, and Immobilize/status ailments.',
      strategy: [
        'Inflict Slow and Poison early so damage keeps ticking even when the boss warps or knocks you across the room.',
        'Strip buffs with Alexander Magicite, keep Protect, Shell, and Haste active, cure Immobilize right away, and burst with Damaging Drinks (25% of remaining HP) plus Camilla’s Chocobash.',
      ],
    },
    storyModeEssential: true,
  },
  {
    id: 'wt-11-all-brand-six-elements',
    order: 11,
    arcId: 'postgame-ch6',
    arcLabel: 'Chapter VI · ALL Brand & Postgame Mirror Tickets',
    floorsAndRules: 'Six Elements (6F, Cap 20, Buddy Allowed, No Carry-In) + Pain for Gain (8F)',
    title: 'Chapter VI Prep — Fuse the 6-Element ALL Brand, Clear Six Elements & Farm JP',
    summary:
      'Fuse the 6 core elemental Brands into a single ALL Brand, learn how Postgame Mirror of Training Secret Tickets work by clearing Six Elements, and max Freelancer in Pain for Gain.',
    steps: [
      'Some Chapter VI challenges are unlocked by letters. Read each Secret Ticket in the mailbox at Stella’s Farm, then pick its dungeon from the Mirror of Training on the right inside the church.',
      'Forge the ALL Brand: At Freja’s Forge, fuse Fire, Water, Ice, Thunder, Wind, and Earth onto one Talon or Saddle with 6+ open Brand slots (Light and Dark do NOT count!). When the 6th element lands, all 6 merge into a single ALL Brand — freeing 5 slots, popping the Branding the Elements trophy, and delivering Secret Ticket 1 to your mailbox.',
      'Clear Six Elements (read Secret Ticket 1 → Church Mirror of Training): 6F · Level Cap 20 · Buddy Allowed · No Carry-In/Out · Unidentified · Monster Dens. Floors 1F–3F feature all 6 Elementals plus rare Flan, Slime, Mousse, Bomb, Torpedo, and Claymore variants (several spawn ONLY here — farm their BP for Every Buddy!). On 4F–5F you face the 6 Elemental Dragons, culminating in all 6 Dragons at once on 5F — save Earth Drums (100% Stun!) and area books or Camilla’s Chocobash from 1F–4F to control the 5F ambush.',
      'Pain for Gain Grind (Mog’s House red book, 8F, 7F Iron Giant Gold): Max Freelancer to Lv. 8 first so Camilla unlocks her 396-damage area Chocobash, work toward 231,140 JP across all 14 base jobs, stock up on Ribbon Collars, Polishing Creams, and Damaging Drinks, and bring 1 Buddy from each of the 26 monster families for Through Thick and Thin.',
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
      'Climb all 99 floors of Chocobo’s Memories from Blue Sky Park past Phoenix (20F), Leviathan (40F), Alexander (65F), Bahamut Duels (68F–93F), [[SPOILER:the Story Climax Boss|The Destroyer]] (95F), and [[SPOILER:the Dragon Superboss|Shinryu]] (99F) — unlocking all 4 Summon Mirror Trials and Secret Tickets 2 & 3.',
    steps: [
      'Enter at the statue in Blue Sky Park with your own gear and Buddy. Ifrit Duels can appear on 3F–18F, and Phoenix is on 20F. Reach the 21F checkpoint for Mog’s Letter 1. Shiva Duels can appear on 23F–38F, and Leviathan is on 40F. Reach the 41F checkpoint for Mog’s Letter 2.',
      'Ramuh Duels can appear on 43F–63F. Defeat Alexander on 65F and reach the 66F checkpoint for Mog’s Letter 3. On 68F–93F, Bahamut Duels give you a chance to get Irma’s Talons as a drop and steal Volg’s Saddle.',
      'Fight [[SPOILER:Story Climax Boss|The Destroyer]] on 95F. Reach 96F for Mog’s Letter 4, but do not count on a checkpoint there. The final boss is [[SPOILER:Dragon Superboss|Shinryu]] on 99F.',
      'The 95F boss has a 5% chance to drop the [[SPOILER:Weapon Superboss|Omega]] Saddle. The 99F boss has a 5% chance to drop [[SPOILER:Dragon Superboss|Shinryu]]’s Talons. Drops have a random number of Brand slots. These are two of the only three pieces that can reach +99. On Normal, save a Bookmark before each fight if you want to retry for the drop.',
      '99F Boss Plan: On Turn 1, throw Alexander Magicite to strip Protect, Shell, and Haste. Immediately inflict Slow, step sideways out of Atomic Ray’s 10-tile line beam, and burst with Damaging Drinks, Beastmaster buffs, and Camilla’s Chocobash.',
      'Post-Clear Mailbox Sweep (Stella’s Farm): Open Mog’s Letters 1–4 to add the four 6-floor Summon Trials to the Church Mirror of Training — Flames of Rebirth (Cap 60, Phoenix), Lord of the Sea (Cap 70, Leviathan), Divine Judgment (Cap 80, Alexander), and The Great Dragon King (Cap 99, Bahamut) — PLUS Secret Tickets 2 & 3 (Dungeon of Heroes! and Mystery Dungeon).',
    ],
    pickups: [
      { id: 'pk-12-omega-saddle', name: '[[SPOILER:Weapon Superboss|Omega]] Saddle (5% drop, +94/+99 cap)', location: 'Chocobo’s Memories 95F', category: 'gear' },
      { id: 'pk-12-shinryu-talon', name: '[[SPOILER:Dragon Superboss|Shinryu]]’s Talons (5% drop, +94/+99 cap)', location: 'Chocobo’s Memories 99F', category: 'gear' },
      { id: 'pk-12-letters', name: 'Mog’s Letters 1–4 (4 Summon Trials) + Secret Tickets 2 & 3', location: 'Stella’s Farm Mailbox (21/41/66/96F & Clear)', category: 'dungeon' },
    ],
    boss: {
      name: '[[SPOILER:Dragon Superboss|Shinryu]] (99F)',
      floorAndStats: 'Chocobo’s Memories 99F (Repeats Endless 450F) · 20,000 HP (Normal) / 23,984 HP (Hard) · 5 BP to recruit',
      threats: 'Opens with Protect, Shell, and Haste; charges a 10-tile Atomic Ray Fire beam in a straight line.',
      strategy: [
        'Turn 1: throw Alexander Magicite to wipe Protect, Shell, and Haste.',
        'Inflict Slow (Talon Brand or Slowga Book), keep Beastmaster Haste and Bravery active, step sideways out of Atomic Ray, and burst with Damaging Drinks plus Camilla.',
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
      'Dungeon Hero X Buddy Rule: He NEVER drops BP in Shop Traps — you MUST defeat him on 5F of Dungeon of Heroes! (the 5th floor of this 6-floor dungeon; 5 BP total to recruit). Mystery Dungeon resets you to Lv. 1 with no carry-in items, cursed gear, and no Bookmarks — you can turn on 2-Player Co-op in Options to move your Buddy freely during the 49F boss fight!',
    summary:
      'Beat solo Dungeon of Heroes! (6F, Hero X on 5F) to recruit Dungeon Hero X, then survive the classic Lv. 1 Mystery Dungeon (50F, [[SPOILER:Weapon Superboss|Omega]] on 49F) to unlock Secret Ticket 4.',
    steps: [
      'Dungeon of Heroes! (Secret Ticket 2 → Church Mirror of Training): 6F · Level Cap 99 · Solo (No Buddy) · No Carry-In/Out · Unidentified · No Bookmark. Loot 1F–4F thoroughly for Adaman/Trident/Confuse/Critical Talons, Crystal or Orichalcum Saddles (2F+), Angel’s Robes (2F Goblin Guards), Explosive Drinks (3F–4F Lizards), and Sleep, Blind, Immobilize, Poison, and Slow Books.',
      '5F Boss — Dungeon Hero X (6F is the victory floor): Moves twice per turn (7,070 HP Normal / 8,478 HP Hard), knocks you across the room with melee hits, and charges 2-turn Mog Beam X for 777 fixed damage in a 3-tile-wide line (step sideways out of the beam!). He is immune to Stun but vulnerable to Poison, Blind, Sleep, Immobilize, and Slow: lure him within 2 tiles of the 8 corner Giant Mines while he is disabled (or after using an Angel’s Robe) for 999-damage blasts, heal on the 4 center Cure Traps, and finish with Explosive Drinks and Poison Needles. Repeat until you have 5 BP.',
      'Mystery Dungeon (Secret Ticket 3 → Church Mirror of Training): 50F · Starts at Lv. 1 · Buddy Allowed · No Carry-In/Out · Unidentified · Cursed Gear · No Bookmark. This classic survival climb resets your level and strips your bag, so you build from scratch inside. Bring Camilla (who still scales with your Freelancer Lv. 8!) or a healer Buddy. Aim for Lv. 25–30 across 1F–48F without staying too long on one floor (Reapers spawn!), keep a Dispel Book ready for cursed gear, save Polishing Creams for strong 40F–48F equipment, and hoard Slow Books/Drinks, Haste Drinks, Angel’s Robes, Phoenix Downs, Meteor Books, and Damaging or Explosive Drinks.',
      '49F Boss — [[SPOILER:Weapon Superboss|Omega]] (1,200 HP Normal / 1,439 HP Hard · 50F is the victory floor): Immune to almost every status EXCEPT Slow! Apply Slow and Haste right away (and re-Slow every time it casts Accelerator), step diagonally off its 2-tile-wide charged laser lines, use Angel’s Robe to block magic and burning floor tiles, re-buff after Erase, and use 2-Player Co-op decoy positioning if you want extra breathing room.',
      'Post-Clear Action: Check Stella’s Farm mailbox for Secret Ticket 4, which unlocks the final Mirror of Training dungeon — Interdimensional Rift!',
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
      'Interdimensional Rift Rules: 6F · Level Cap 70 · Buddy Allowed · No Carry-In/Out · Unidentified Items · No Bookmark. Equipment dropped on the floor is NOT pre-cursed, but Black Curse Traps and 1F–2F Lamia Queen’s Cursed Dance WILL curse your equipped gear — keep a Dispel Book or a Blessed Rosary (dropped by 1F–2F Lamia Queens) on hand!',
    summary:
      'Enter the final postgame Mirror of Training gauntlet (Interdimensional Rift): hunt Ribbon Collar and No-Stun Saddle on 1F–4F, read every charged attack from [[SPOILER:the Rift Boss|OMG]] on 5F, and claim the 14th base job ([[SPOILER:Final Job|Alpha]]) on 6F.',
    steps: [
      'Read Secret Ticket 4 after clearing Mystery Dungeon, then enter Interdimensional Rift at the church’s Mirror of Training. This six-floor challenge caps your level at 70 and starts you without items or gear, so use 1F–4F to get ready for the boss. Bring Camilla (with Freelancer at Lv. 8) or a Buddy that can take hits.',
      'Look for a Ribbon Collar from Cactuars on 2F and 4F (25% drop chance) and a No-Stun Saddle from Belials on 3F–4F. On 1F–2F, fight Adamantoises for Damaging Drinks and Malboro Kings for Slow Drinks or Books. On 3F–4F, fight Sahagin Princes for Polishing Creams and Angel’s Robes, and Queen Coeurls for Stun Talons and Haste Drinks.',
      'Defeat the 5F boss, then claim [[SPOILER:the 14th Base Job|Alpha]]’s Memories on 6F. It is the last of the 14 jobs needed for Bird of All Trades; none are paid add-ons. Clear 5F again until you have 5 BP to recruit [[SPOILER:the Rift Boss|OMG]] for Every Buddy!.',
    ],
    pickups: [
      { id: 'pk-14-alpha-job', name: '[[SPOILER:14th Playable Job|Alpha]] Job Memory (Base Game!) + [[SPOILER:Rift Boss|OMG]] BP (5 BP)', location: 'Interdimensional Rift 5F–6F', category: 'job' },
    ],
    boss: {
      name: '[[SPOILER:Rift Superboss|OMG]] (5F)',
      floorAndStats: 'Interdimensional Rift 5F · 6,000 HP (Normal) / 7,195 HP (Hard) · Starts with Shell · 5 BP to recruit',
      threats: 'Poison, Sleep, Silence, and Immobilize do not work. Blind, Confuse, Slow, and Stun can work, but repeated use can make the boss immune.',
      strategy: [
        'Self-Repair restores 5% HP, cures status effects, and switches between Protect and Shell. Use magic against Protect and physical or fixed damage against Shell. Use a Slow Book or Drink as soon as Accelerator gives the boss Haste. Keep your Buddy ahead of you to take Encircle, which removes buffs from up to six tiles away.',
        'When you see a glowing circle, you have three turns before the room-wide [[SPOILER:Room-Wide Finisher|Omega Attack]]. Use an Angel’s Robe, Manaward, or Shell. Flamethrower (orange fire) and Wave Cannon (blue ground sparks) charge for two turns and hit in a 10-tile cross. Move off that cross. Wave Cannon ignores Mind and Shell and causes Confuse, so use Manaward to block the hit or Ribbon Collar to block Confuse.',
        'When particles gather overhead, All-Range Attack takes four turns to charge. Back at least four tiles away or use Manaward. When you see rings closing in on the ground, Electric Slide takes two turns to charge. Stand at least two tiles away for that attack, or block its Power and Armor Break with Ribbon Collar.',
        'Mustard Bomb and Spread Missile can hit with Fire damage from six tiles away. A No-Stun Saddle stops Mustard Bomb’s Stun. Use Ribbon Collar or Remedy for Spread Missile’s Immobilize. Try Blind, Confuse, or Stun to interrupt charges, or use 2-player co-op to move your Buddy out of danger.',
      ],
    },
    storyModeEssential: false,
  },
  {
    id: 'wt-15-insatiable-51f',
    order: 15,
    arcId: 'endless-500f',
    arcLabel: 'Insatiable Hunger · First Clear (51F)',
    floorsAndRules: '51F · No Checkpoints · Bosses on 25F & 50F',
    title: 'Insatiable Hunger — First Clear (51F)',
    summary:
      'Finish the 51-floor version of Insatiable Hunger to recruit Scarecrow. You can enter as early as Chapter II, but it is easier to come back after the main story.',
    steps: [
      'To open the dungeon, finish Cid’s Memories, A Maiden’s Memories, and A Treasure Hunter’s Memories, then check the scarecrow at Stella’s Farm. You may bring your gear and a Buddy, take your loot out, and use Bookmarks where allowed. There are no checkpoints or Shop or Duel Traps, so pack enough Greens, healing, and Teleport Wings for the whole trip.',
      'Defeat Devil Chocobo on 25F by stepping sideways out of Purple Breath. On 50F, use Slow, Haste, and Shell against Cryshale’s Light Arrows and Spinning Smash. Reach 51F to claim Amethyst’s Memories and recruit Scarecrow without BP. You cannot replay this 51-floor version after clearing it, but all its rewards can still be collected on this clear.',
      'That clear opens Insatiable Hunger (Endless) at the church’s Mirror of Memory. It keeps going after the 500th floor by repeating the boss order. To get gear for the long run, look for 7-slot Irma’s Talons and Volg’s Saddle on floors 1F–10F, then leave with Teleport Wings. You can also polish 7-slot [[SPOILER:Dragon Superboss|Shinryu]] or [[SPOILER:Weapon Superboss|Omega]] gear instead.',
      'For Dungeon Master, clear all 12 left-mirror dungeons, all 26 right-mirror dungeons, and Pain for Gain. This 51-floor clear counts; you do not need the Endless run. Read Stella’s Farm mailbox until you get “Letter from Everyone,” then inspect the abandoned train on the far left of Lostime to see the scene that awards the trophy.',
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
    floorsAndRules: 'Endless Loop (500F Cycle · Change Crystals Every 100F · 499F Exclusive Rare Drop!)',
    title: 'Insatiable Hunger Endless (100F → 500F) & 499F Exclusive Talons',
    spoilerTitle: 'Insatiable Hunger Endless (500F) · 450F [[SPOILER:Dragon Superboss|Shinryu]] & 499F [[SPOILER:Weapon Superboss|Omega]]',
    importantNote:
      '[[SPOILER:14th Job|Alpha]] Talons (50 ATK, +94/+99 cap) are a rare drop with a random slot count, available only from 499F [[SPOILER:Weapon Superboss|Omega]]. Save a Bookmark before the fight on Normal Mode if you are farming them; the drop is not required to reach 500F.',
    summary:
      'Conquer the 500-floor Endless loop (all 10 milestone bosses at 50, 99, 150, 199, 250, 299, 350, 399, 450, and 499F) using the Scholar (1–100F) → Beastmaster + Camilla (101–500F) swap plan and a 7-slot ALL-Brand / No-Stun Saddle.',
    steps: [
      'Pre-Entry Loadout: Bring a 7-slot Talon (Tri-Attack, Critical, Slow, Stun or Sleep, Poison or Rage, Rustproof on Irma’s / open slot on +99 gear; note that putting an ALL Brand on Talons lowers damage against bosses that resist all elements, so skip ALL on Talons if you prefer Dragon or Floater Basher), a 7-slot Saddle (ALL Brand, MANDATORY No-Stun, Evasion, Lightweight, Stealth, Reduce Dark, and Rustproof or Life), plus both a Map Collar and a Ribbon Collar.',
      'Floors 1F–100F (Scholar + Camilla → 50F Phoenix, 99F Devil Chocobo): Appraise every drink and green once (they stay identified for the rest of the run!) and hoard 7–8+ Damaging Drinks, Alexander Magicite, Slow and Haste Drinks, Angel’s Robes, and Phoenix Downs. Clear 50F Phoenix and 99F Devil Chocobo along with any summon Duels.',
      '100F Change Crystal Swap → Floors 101F–300F (150F Leviathan, 199F Skullhammer, 250F Alexander, 299F Cryshale): Switch to Beastmaster + Camilla (or Reaper). Sprint normal floors with a Map Collar, then swap to your Ribbon Collar for boss floors and Monster Dens! Floors 250F–300F also pay out 500–600 EXP per kill for fast Lv. 90→99 leveling.',
      '300F & 400F Change Crystals → Floors 301F–450F (350F [[SPOILER:Final Story Boss|The Destroyer]], 399F Glazguz, 450F [[SPOILER:Dragon Superboss|Shinryu]]): Restock Food and heals, shred 399F Glazguz with Poison and Damaging Drinks, and Bookmark before 450F [[SPOILER:Dragon Superboss|Shinryu]] (Alexander Magicite → Slow → step sideways out of Atomic Ray).',
      '499F–500F Summit: Save a Bookmark before 499F [[SPOILER:Weapon Superboss|Omega]] on Normal Mode. Equip your No-Stun Saddle and Ribbon Collar, open with Alexander Magicite and Slow, and step sideways out of Wave Cannon. If you reload for [[SPOILER:14th Job|Alpha]] Talons or the [[SPOILER:Weapon Superboss|Omega]] Saddle, take a safe extra step before the kill or use a different finishing attack — replaying the exact same turns can repeat the same loot or miss. Step onto 500F to earn Never-ending Journey regardless of the drop! The boss cycle then repeats starting with Phoenix at 550F.',
    ],
    pickups: [
      { id: 'pk-16-alpha-talons', name: '[[SPOILER:14th Job|Alpha]] Talons (499F Exclusive Rare Drop — +94/+99 Cap!)', location: 'Insatiable Hunger Endless 499F (Bookmark!)', category: 'gear' },
      { id: 'pk-16-500f', name: 'Floor 500 Reached (Never-ending Journey Gold Trophy)', location: 'Insatiable Hunger Endless 500F', category: 'trophy' },
    ],
    boss: {
      name: '[[SPOILER:Weapon Superboss|Omega]] (499F Endless / 49F Mystery)',
      floorAndStats: 'Insatiable Hunger Endless 499F · Exact 499F HP & drop rate not confirmed · 5 BP to recruit · Rare Exclusive Talons Drop',
      threats: 'Stun locks (Ribbon Collar does NOT block Stun!), Accelerator Haste, Erase buff wipes, 6-tile Wave Cannon + Confuse, and massive defenses.',
      strategy: [
        'Mandatory No-Stun Brand on your Saddle plus a Ribbon Collar.',
        'Open with Alexander Magicite and Slow (re-apply Slow after every Accelerator), step sideways out of Wave Cannon, throw 7–8+ Damaging Drinks (25% of remaining HP), and spam Camilla’s 396-damage area Chocobash.',
      ],
    },
    storyModeEssential: false,
  },
];

export const OPTIONAL_MEMORIES_DATA: OptionalMemoryDungeon[] = [
  { id: 'mem-01-roche', name: 'Pastor Roche’s Memories (White Mage + Curse Removal)', unlockAndLocation: 'Ch. 2 (after Freja) · Church (SE Lostime)', floorsAndCap: '5F · Level Cap 10 · No Buddy · No Carry-In · Permanent Blind · Unidentified Consumables', bossAndReward: 'Defeat 4F Bloodbones + 6 Ghost Shades (save and kick 9+ Potions and Ethers at the undead!) to earn White Mage’s Memories and free Church curse removal.' },
  { id: 'mem-02-flora-meddit', name: 'Flora’s → Meddit’s Memories (Gardening & Medicines)', unlockAndLocation: 'South Shopping District · Flora after Freja in Ch. 2; Meddit unlocks in Ch. 2 after entering Guardian of the Flame (before defeating Phoenix)', floorsAndCap: 'Flora 5F (Cap 10, Solo, Flans) → Meddit 6F (Cap 10, Buddy OK, Bomb Hell)', bossAndReward: 'Beat Flora’s 4F Flan Princess for Flora’s Flowers & Farm Mystery Seeds (including JP-giving Lasan Flowers), then beat Meddit’s Poison-weak 5F Bomb Shade to open Meddit’s Medicines.' },
  { id: 'mem-10-marris', name: 'Marris’s Memories (Unlocks Fishing & Larger Storage!)', unlockAndLocation: 'Ch. 2 (after Freja) · Marris’s Mola Mola (South Lostime)', floorsAndCap: '5F · Level Cap 10 · No Buddy · 1-tile hallway fights on 1F–4F', bossAndReward: 'Defeat 4F Sahagin Prince, then talk to Marris and Stella for your Fishing Lure. Give each new fish species to Blaroo (+6 Storage slots each) and revisit Marris for upgraded lures. Required for Dungeon Master.' },
  { id: 'mem-03-harry-charlotte', name: 'Harry’s → Charlotte’s Memories (Bags & Red Mage)', unlockAndLocation: 'Ch. 3 (after Flame) · Harry’s Hardware (NE) → Charlotte (NW Residence)', floorsAndCap: 'Harry 6F (Cap 20, Buddy OK, 0% Food) → Charlotte 8F (Cap 20, Solo, 1 HP, Cursed Gear)', bossAndReward: 'Clear Harry’s 5F Demon Shade (bring White Mage or a healer Buddy) for bigger Bags, then beat Charlotte’s 7F Iron Giant Shade from range (Black Mage spells or Thief needles) for Red Mage’s Memories.' },
  { id: 'mem-04-stella-dardola', name: 'Stella’s & Dardola’s Memories (Goblin Kingdom & Jukebox)', unlockAndLocation: 'After Flame (Farm House) · After Water (South Cafe)', floorsAndCap: 'Stella 5F (Cap 15, Solo, Goblins) · Dardola 5F (Cap 30, Buddy OK, 2-tile-speed enemies)', bossAndReward: 'Clear Stella’s 4F Goblin Prince (required for Dungeon Master) and Dardola’s 4F fast Monster Den (Blind turns speedy foes around) to unlock the Cafe Jukebox.' },
  { id: 'mem-05-roddy-claire', name: 'Roddy’s → Claire’s Memories (Dancer · Moves to Church Mirror!)', unlockAndLocation: 'Ch. 4 (after Shirma) · NW Playground (moves to Church Mirror after Light!)', floorsAndCap: 'Roddy 5F (Cap 30, Solo, Pincer) → Claire 5F (Cap 30, Buddy OK, 4 Monster Dens)', bossAndReward: 'Clear Roddy’s 4F Tonberry Shade/Bloodbones corridor (7 Potions total), then clear Claire’s 4 shrinking Monster Dens (area attacks or stair sprints) for Dancer’s Memories. Any unfinished town memory moves to the Church Mirror after Light.' },
  { id: 'mem-06-croma', name: 'Croma’s Memories (Post-Dark Character Buddy)', unlockAndLocation: 'Ch. 6 (after Guardian of the Dark) · Stella’s Farm House (right of front door)', floorsAndCap: '6F · Level Cap 90 · No Buddy · No Carry-In · Unidentified', bossAndReward: 'Defeat 5F Croma Shade (warps when hit; casts Flare and room-wide Maxym at low HP; Shadow enemies cast Manaward) to recruit Croma (separate from her Light 30F boss fight). Amouri → Volg is tracked on Stop 9.' },
  { id: 'mem-07-maiden-hunter', name: 'A Maiden’s Memories & A Treasure Hunter’s Memories', unlockAndLocation: 'Ch. 2, after Cid · Silo west of Stella’s Farm', floorsAndCap: '6F each · Buddy allowed in both · No carry-in/out or Bookmarks · Maiden: Max Level 15 · Treasure Hunter: Max Level 30', bossAndReward: 'Beat Devil Chocobo on 5F of A Maiden’s Memories to recruit Camilla. Then use Slow and Shell against Cryshale on 5F of A Treasure Hunter’s Memories to get Beastmaster and Atla. Check the farm scarecrow afterward to open Insatiable Hunger.' },
  { id: 'mem-08-whm-inventor-keeper', name: 'Another White Mage → Genius Inventor → Keeper (Empty House)', unlockAndLocation: 'Ch. 2–3 (Flame 10F door / Ch. 3 Water for Cid) · NW Empty House', floorsAndCap: '6F Cap 20 (No HP/SP Regen) → 6F Cap 55 (Traps) → 6F Cap 65 (0 SP)', bossAndReward: 'Clear 5F Skullhammer (Shiroma Buddy), 5F Bahamut (Machinist Job + past Cid Buddy), and 5F Glazguz (Poison + Damaging Drinks → Keeper of Time Buddy with +83% Equipment Bonus room-wide Megaflare!).' },
  { id: 'mem-09-four-summons', name: '4 Focused Summon Trials (Mog’s Letters 1–4)', unlockAndLocation: 'Chocobo’s Memories 21/41/66/96F → Mailbox → Church Mirror of Training', floorsAndCap: '6F each · Buddy Allowed · No Carry-In (Level Caps 60 / 70 / 80 / 99)', bossAndReward: 'Flames of Rebirth (Phoenix), Lord of the Sea (Leviathan), Divine Judgment (Alexander — Poison Drinks help!), and The Great Dragon King (Bahamut). Required for clearing all 39 dungeons (Dungeon Master).' },
];
