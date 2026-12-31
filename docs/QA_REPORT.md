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
