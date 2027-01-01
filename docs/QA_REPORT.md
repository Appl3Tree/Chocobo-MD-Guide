# QA & Browser Verification Report — `Chocobo-MD-Guide` (`chocobo-md`)

## 1. Automated Verification Gates (Post-Final-Edit)
- **`npm run typecheck` (`tsc -b`):** PASS (0 errors)
- **`npm run lint` (`eslint .`):** PASS (0 warnings, 0 errors)
- **`npm test` (`vitest run`):** PASS — 4 test files, **6/6 tests passed** (74-ID allowlist, prototype-property rejection, null `checked` & hostile `guideSlug` rejection, 16,384-byte UTF-8 clamp, conflict merge, memory gates, spoiler parser).
- **`npm run audit:data`:** PASS — 16 Stops, 10 Optional Memory chains (incl. `Marris’s Memories`), 14 Base Jobs, 9 Buddy groups (144 base), 8 Gear items, 17 Trophy groups (34 PS4 trophies) = **74 unique trackables aligned 1:1 with `firestore.rules`**.
- **`npm run audit:missables`:** PASS — Flame `22F`, Ancient Ruins `45F`, `0` DLC playable jobs, only 3 `+99` items, Ribbon Stun gap + No-Stun Brand, Dungeon Master abandoned train quirk, Watch Your Step No-Trap Collar quirk, Hero X Shop Trap `0 BP` rule, Church Mirrors zero-missables, and **0 unredacted spoiler leaks** across data & view files.
- **`npm run audit:search`:** PASS — all 20 search probes present & all 4 lazy chunks + `firebase` strictly isolated in `dist/assets/index-*.js`.
- **`npm run build` + `scripts/postbuild.mjs`:** PASS — `dist/index.html` + `dist/404.html` SPA fallback verified, 10-directive strict parsed CSP verified, `index.js` `33.78 kB` gzipped, `0 B` cold load of lazy chunks and Firebase SDK.

## 2. Real Headless Chromium QA (`vite preview` @ `127.0.0.1:4198`)
- **Viewports Verified:** Desktop (`1440x900` Dark & Light), Tablet (`768x1024`), Mobile (`390x844`), and Narrow Mobile (`320x844`).
- **Cold-Load Bundle Isolation:** Only `index-*.js` and `vendor-*.js` loaded on cold start (`0 B` of lazy chunks and `firebase`).
- **Spoiler-Safe DOM, ARIA & Placeholder Audit:** **0 leaks** of `The Destroyer`, `Shinryu`, `Omega`, `OMG`, or `Alpha` across all 7 tabs in `innerText`, `[aria-label]`, and `[placeholder]`.
- **Interactive & A11y Checks:**
  - `Marris’s Memories` verified visible in Walkthrough.
  - Checkbox toggle + full reload persistence (`aria-checked="true"`).
  - Global Command Palette (`Ctrl+K`) query `"Pain for Gain"` returns 4 matches; empty-result combobox sets `aria-expanded="false"` and omits dangling `aria-controls` with explicit `aria-label`.
  - Horizontal overflow: `false` across `1440x900`, `768x1024`, `390x844`, and `320x844`.
- **Visual SVG Inspection:** All 3 custom inline SVGs (`LostimeProgressionSchematic`, `JobsAndBuddyScaleSchematic`, `ForgeAnd500FSchematic`) visually verified in Dark & Light modes — zero text clipping, zero overlap, flush inset accent bars.
- **Runtime Errors:** **0 console errors · 0 uncaught page errors · 0 failed asset/network requests.**

---

## 3. T2-12 GameFAQs Deepening Pass Verification (Post-Final-Edit)
- **Automated Checks (All Green):**
  - `npm run typecheck` (`tsc -b`): **PASS** (`0` errors)
  - `npm run lint` (`eslint .`): **PASS** (`0` warnings, `0` errors)
  - `npm test` (`vitest run`): **PASS** — **6 test files, 19/19 tests passed** (including `tests/buddiesCatalog.test.ts` 6/6 and `tests/gearForgeCatalog.test.ts` 7/7)
  - `npm run audit:data`: **PASS** — `14 chars + 26 families/112 monsters + 18 bosses = 144 base, 14 DLC`; `59 Talons, 53 Saddles, 28 Collars, 33+28 Brands`; `74` canonical trackables aligned 1:1 with `firestore.rules`
  - `npm run audit:missables`: **PASS** (`0` spoiler leaks)
  - `npm run audit:search` (pre- & post-build): **PASS** — all `29` search probes present; `jobs-buddies-data` (`54.78 kB` / `12.31 kB` gzip) and `equipment-dungeons-data` (`54.67 kB` / `10.35 kB` gzip) strictly isolated from cold bundle
  - `npm run build` + `scripts/postbuild.mjs`: **PASS** (`dist/404.html`, 10-directive strict CSP)
  - `node ff-guides-orchestration/scripts/audit-player-voice.mjs Chocobo-MD-Guide --check`: **PASS** (`0 copy candidates`)
- **Real Headless Chromium 4-Viewport QA (`1440×900`, `1024×768`, `768×1024`, `390×844` @ `http://127.0.0.1:4191/Chocobo-MD-Guide/`):**
  - **21/21 viewport/sub-tab checks:** `overflow: 0`, `hits: []` (`0` raw `[[SPOILER:` tokens and `0` unredacted secret leaks in visible text or `[aria-label]`) across Hub, Jobs & Buddies (all 3 sub-tabs including all 26 Monster Families expanded), Forge & Gear (all 3 sub-tabs including 59 Talons / 53 Saddles / 28 Collars / 61 Brands), and Walkthrough inline drawers.
  - **Interactive Verification:** Family search (`Mini Cactuar`) + `"Hide Monsters ▲"` collapse toggle confirmed; Walkthrough inline `"Dungeon Buddies & Key Gear Drops"` drawers verified on Stops 3 (`Mini Cactuar`), 5 (`Mini Cactuar` + `Bejeweled Collar`), 12 (excludes `Dungeon Hero X`), 13 (excludes `Alpha Talons` & `OMG`), and 16 (all 13 Endless bosses + `Thunder Talons`/`Thunder Saddle`); Command Palette lazy search & deep-link (`No-Trap Collar` -> `#col-14`) verified; canonical `wt-01` checkbox persistence across `page.reload()` verified; Dark & Light themes visually inspected at Desktop (`1440×900`) and Mobile (`390×844`).
  - **Runtime Errors:** **0 console errors · 0 page errors · 0 failed requests.**
