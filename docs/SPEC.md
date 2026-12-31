# Technical & Design Specification — Chocobo's Mystery Dungeon Every Buddy! (`Chocobo-MD-Guide`)

## 1. Visual Identity — Lostime Clocktower Amber & Memory Sky Codex
- **Atmosphere:** Warm storybook Lostime town square, sunlit Chocobo plumage amber, cerulean Memory-Bell glow, and clocktower crimson accents across Twilight Espresso (Dark Mode) and Sunlit Parchment (Light Mode).
- **Strict WCAG AA+ Contrast (`>= 5.3:1` text, `>= 3.8:1` non-text borders/inputs/checkboxes):**
  - **Dark Mode:** `#12100d` canvas, `#1c1813` cards, `#28221a` elevated, opaque `#12100d` topbar, Plumage Gold (`#fbbf24`), Memory Sky (`#38bdf8`), Clocktower Coral (`#fda4af`), Meadow Mint (`#34d399`), primary buttons `#9a3412 → #7c2d12` with `#ffffff` (`7.1:1`+).
  - **Light Mode:** `#faf7f0` canvas, `#ffffff` cards, `#f0ebe0` elevated, opaque `#faf7f0` topbar, Deep Amber (`#78350f`), Memory Cerulean (`#0369a1`), Clocktower Crimson (`#9f1239`), Meadow Pine (`#047857`), `--border-strong: #64748b`, primary buttons `#9a3412 → #7c2d12` with `#ffffff` (`7.1:1`+).
- **Typography:** Self-hosted `@fontsource/cinzel`, `@fontsource/inter`, `@fontsource/jetbrains-mono`.

## 2. Navigation & Core Completionist Features
- **7 Sections:**
  1. `Hub` — Overall 100% progress, Platform Lens (`PS4 Platinum 34 Trophies` vs `Switch Complete`), Playstyle Lens (`True 100% Memory Codex` vs `Story Ch. I–V`), Critical Gates (ALL Brand / Six Elements, 14 Jobs Lv. 8, Chocobo's Memories 99F, Mystery Dungeon 50F / Interdimensional Rift, Insatiable Hunger 500F, 144 Base Buddies), and interactive `LostimeProgressionSchematic` SVG (`role="group"`, keyboard-accessible nodes).
  2. `Walkthrough & Memories` — 16 chronological stops across Chapters I–VI (including exact datamined `22F` Flame, `45F` Ancient Ruins, `50F` Dark, `99F` Chocobo's Memories, `51F` → `500F` Endless Insatiable Hunger, `50F` Lv. 1 Mystery Dungeon, `6F` Interdimensional Rift) + complete Optional Townspeople & Retro-Character Memory Dungeons tracker.
  3. `14 Jobs & 144 Buddies` — All **14 base-game playable jobs** (`0` paid DLC jobs!, exact JP totals summing to `231,140 JP`, Lv. 8 mastery abilities), **144 base buddies** (`14` Characters + `112` Monsters across `26` families + `18` Extra Bosses; `The Destroyer` unrecruitable; `14` DLC Buddy Chocobos explicitly excluded from trophies), top 500F buddies (`Camilla`, `Keeper of Time`, `Phoenix`, `Reaper`), and `JobsAndBuddyScaleSchematic` SVG.
  4. `Gear, Brands & Forge` — Complete **Freja's Forge** guide (`59` Talons, `53` Saddles, `28` Collars; **only 3 pieces reach `+99`**, Innate-Trait erase trick, **6-element `ALL` Brand** fusion, Ribbon Collar Stun gap → mandatory `No-Stun Brand`), endgame 7-slot Talon/Saddle builds, and `ForgeAnd500FSchematic` SVG.
  5. `Superbosses & 500F Tactics` — Proven tactics for **Reaper (`1 BP`, Freelancer `???` + Camilla)**, **Shinryu (`99F` / `450F`)**, **Omega (`49F` / `499F`)**, **OMG (`Interdimensional Rift 5F`)**, **Dungeon Hero X (`Dungeon of Heroes!` 5F + safe Shop Trap shoplifting)**, plus Hard Mode 6-rule delta & Wii/DS+ version matrix.
  6. `34 Trophies & Farming` — Complete **34 PS4 Trophies** (`Beak Performance` Platinum: 1P / 5G / 12S / 16B = 1,350 pts; **0 missable, 0 online, 0 DLC required**), **Pain for Gain** JP/Gil farming, Lv. 99 EXP tricks, and 2P Co-op exploit.
  7. `Lostime Journal` — Per-account local telemetry (Current Job, Main Buddy, Talon/Saddle Hone, Endless Floor), synced notes (`<= 16,384` UTF-8 bytes), validated 512 KiB JSON Export/Import, and lazy Firebase Cloud Sync (`/users/{uid}/guides/chocobo-md`) with exact `firestore.rules` ID allowlist.

## 3. Architecture, Security & Performance Contract
- 4 lazy-loaded data chunks (`jobs-buddies-data`, `equipment-dungeons-data`, `trophies-farming-data`, `encyclopedia-reference`) + lazy dynamic `firebase@^13.5.1` (`authHint`-gated `0 B` cold load!).
- Default **Spoiler-Safe Mode ON** (`[[SPOILER:alias|secret]]` redacting `The Destroyer`, `Raffaello`'s true nature, `Alpha`, `Shinryu`, `Omega`, `OMG`) with `0` DOM & `aria-label` leaks.
- Strictly aligned 8-key `firestore.rules` (`serverTimestamp()`, exact trackable ID allowlist), 10-directive parsed CSP, SHA-pinned CI actions, and password-manager-safe non-stacking `inert` modals.
