import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  COLLARS_CATALOG_DATA,
  ENDGAME_GEAR_DATA,
  FORGE_AND_BRAND_RULES,
  GEAR_TROPHY_NOTES,
  SADDLE_BRANDS_DATA,
  SADDLES_CATALOG_DATA,
  TALON_BRANDS_DATA,
  TALONS_CATALOG_DATA,
} from '../src/data/equipmentDungeonsData';
import { formatSpoilerText, SPOILER_TOKEN_REGEX } from '../src/lib/spoilerText';

const FIRESTORE_ID_RE = /^[a-z0-9-]+$/;
const SPOILER_SECRETS = ['The Destroyer', 'Shinryu', 'Omega', 'OMG', 'Alpha'] as const;
const FORBIDDEN_JARGON_RE =
  /\b(?:AoE|DPS|RNG|QoL|HUD|KB|S-tier|nuke|bruiser|datamine|datamined|canonical|schema|telemetry|payload|PONR|TODO|TBD)\b|internal ID|EB%/i;

function collectStrings(value: unknown): string[] {
  if (typeof value === 'string') return [value];
  if (Array.isArray(value)) return value.flatMap(collectStrings);
  if (value && typeof value === 'object') {
    return Object.entries(value)
      .filter(([key]) => key !== 'id')
      .flatMap(([, entry]) => collectStrings(entry));
  }
  return [];
}

describe('Switch/PS4 Equipment & Brand Catalog (140 Gear + 61 Brands)', () => {
  it('enforces exact verified Switch/PS4 counts for gear milestones, catalogs, brands, and trophy notes', () => {
    expect(ENDGAME_GEAR_DATA).toHaveLength(8);
    expect(FORGE_AND_BRAND_RULES).toHaveLength(4);
    expect(TALONS_CATALOG_DATA).toHaveLength(59);
    expect(SADDLES_CATALOG_DATA).toHaveLength(53);
    expect(COLLARS_CATALOG_DATA).toHaveLength(28);
    expect(
      TALONS_CATALOG_DATA.length + SADDLES_CATALOG_DATA.length + COLLARS_CATALOG_DATA.length,
    ).toBe(140);

    expect(TALON_BRANDS_DATA).toHaveLength(33);
    expect(TALON_BRANDS_DATA.filter((b) => b.fusable)).toHaveLength(32);
    expect(TALON_BRANDS_DATA.filter((b) => !b.fusable).map((b) => b.name)).toEqual(['Absolute']);

    expect(SADDLE_BRANDS_DATA).toHaveLength(28);
    expect(SADDLE_BRANDS_DATA.filter((b) => b.fusable)).toHaveLength(27);
    expect(SADDLE_BRANDS_DATA.filter((b) => !b.fusable).map((b) => b.name)).toEqual(['Absolute']);

    expect(GEAR_TROPHY_NOTES.length).toBeGreaterThanOrEqual(6);
  });

  it('preserves all 8 existing endgame gear IDs and required audit-missables strings', () => {
    expect(ENDGAME_GEAR_DATA.map((g) => g.id)).toEqual([
      'gear-01-shinryu-talons',
      'gear-02-alpha-talons',
      'gear-03-irma-talons',
      'gear-04-genji-talons',
      'gear-05-omega-saddle',
      'gear-06-volg-saddle',
      'gear-07-ribbon-collar',
      'gear-08-map-sp-collars',
    ]);

    const combinedText = collectStrings([ENDGAME_GEAR_DATA, FORGE_AND_BRAND_RULES]).join('\n');
    expect(combinedText).toContain('Only 3 Items Can Reach +99');
    expect(combinedText).toContain('DOES NOT BLOCK STUN');
    expect(combinedText).toContain('No-Stun');
  });

  it('uses unique Firestore-safe IDs, sequential numbers, and non-empty fields on every entry', () => {
    const allIds = [
      ...ENDGAME_GEAR_DATA.map((g) => g.id),
      ...TALONS_CATALOG_DATA.map((t) => t.id),
      ...SADDLES_CATALOG_DATA.map((s) => s.id),
      ...COLLARS_CATALOG_DATA.map((c) => c.id),
      ...TALON_BRANDS_DATA.map((b) => b.id),
      ...SADDLE_BRANDS_DATA.map((b) => b.id),
    ];

    expect(new Set(allIds).size).toBe(allIds.length);
    for (const id of allIds) {
      expect(id, `Invalid Firestore ID: ${id}`).toMatch(FIRESTORE_ID_RE);
    }

    const checkNonEmpty = (fields: string[], label: string) => {
      for (const field of fields) {
        expect(field.trim().length, `Empty field in ${label}`).toBeGreaterThan(0);
      }
    };

    TALONS_CATALOG_DATA.forEach((talon, idx) => {
      expect(talon.number).toBe(idx + 1);
      expect(talon.id).toBe(`tal-${String(idx + 1).padStart(2, '0')}`);
      expect(talon.baseAtk).toBeGreaterThan(0);
      expect(talon.maxSlots).toBeGreaterThanOrEqual(2);
      checkNonEmpty([talon.name, talon.innateBrand, talon.sources], talon.id);
    });

    SADDLES_CATALOG_DATA.forEach((saddle, idx) => {
      expect(saddle.number).toBe(idx + 1);
      expect(saddle.id).toBe(`sad-${String(idx + 1).padStart(2, '0')}`);
      expect(saddle.baseDef).toBeGreaterThan(0);
      expect(saddle.maxSlots).toBeGreaterThanOrEqual(2);
      checkNonEmpty([saddle.name, saddle.innateBrand, saddle.sources], saddle.id);
    });

    COLLARS_CATALOG_DATA.forEach((collar, idx) => {
      expect(collar.number).toBe(idx + 1);
      expect(collar.id).toBe(`col-${String(idx + 1).padStart(2, '0')}`);
      checkNonEmpty([collar.name, collar.effect, collar.sources], collar.id);
    });

    TALON_BRANDS_DATA.forEach((brand, idx) => {
      expect(brand.id).toBe(`tbr-${String(idx + 1).padStart(2, '0')}`);
      checkNonEmpty([brand.name, brand.category, brand.effect, brand.sourceGear], brand.id);
    });

    SADDLE_BRANDS_DATA.forEach((brand, idx) => {
      expect(brand.id).toBe(`sbr-${String(idx + 1).padStart(2, '0')}`);
      checkNonEmpty([brand.name, brand.category, brand.effect, brand.sourceGear], brand.id);
    });

    GEAR_TROPHY_NOTES.forEach((note, idx) => {
      checkNonEmpty([note], `GEAR_TROPHY_NOTES[${idx}]`);
    });
  });

  it('verifies +99 overhone caps, Absolute 0-hone rules, and verified Switch/PS4 stats', () => {
    const plus99Talons = TALONS_CATALOG_DATA.filter(
      (t) => t.honeCap === 94 && t.overhoneCap === 99,
    );
    expect(plus99Talons.map((t) => t.id)).toEqual(['tal-26', 'tal-27']);
    expect(plus99Talons.map((t) => formatSpoilerText(t.name, false))).toEqual([
      'Shinryu’s Talons',
      'Alpha Talons',
    ]);
    expect(TALONS_CATALOG_DATA.filter((t) => t.overhoneCap >= 99)).toHaveLength(2);

    const plus99Saddles = SADDLES_CATALOG_DATA.filter(
      (s) => s.honeCap === 94 && s.overhoneCap === 99,
    );
    expect(plus99Saddles.map((s) => s.id)).toEqual(['sad-26']);
    expect(plus99Saddles.map((s) => formatSpoilerText(s.name, false))).toEqual(['Omega Saddle']);
    expect(SADDLES_CATALOG_DATA.filter((s) => s.overhoneCap >= 99)).toHaveLength(1);

    const absoluteTalons = TALONS_CATALOG_DATA.find((t) => t.name === 'Absolute Talons');
    expect(absoluteTalons).toBeDefined();
    expect(absoluteTalons?.honeCap).toBe(0);
    expect(absoluteTalons?.overhoneCap).toBe(0);

    const absoluteSaddle = SADDLES_CATALOG_DATA.find((s) => s.name === 'Absolute Saddle');
    expect(absoluteSaddle).toBeDefined();
    expect(absoluteSaddle?.honeCap).toBe(0);
    expect(absoluteSaddle?.overhoneCap).toBe(0);

    const holySaddle = SADDLES_CATALOG_DATA.find((s) => s.name === 'Holy Saddle');
    expect(holySaddle?.baseDef).toBe(50);

    const waterTalons = TALONS_CATALOG_DATA.find((t) => t.name === 'Water Talons');
    expect(waterTalons?.innateRustproof).toBe(false);
  });

  it('enforces Switch/PS4-only exclusions and critical Collar/Saddle trophy warnings', () => {
    const talonNames = TALONS_CATALOG_DATA.map((t) => formatSpoilerText(t.name, false));
    const saddleNames = SADDLES_CATALOG_DATA.map((s) => formatSpoilerText(s.name, false));
    const collarNames = COLLARS_CATALOG_DATA.map((c) => formatSpoilerText(c.name, false));
    const talonBrandNames = TALON_BRANDS_DATA.map((b) => b.name);

    expect(talonNames).not.toContain('Ultima Talons');
    expect(talonNames).not.toContain('Six-Element Talons');
    expect(saddleNames).not.toContain('Six-Element Saddle');
    expect(talonBrandNames.some((name) => /\bDrain\b/i.test(name))).toBe(false);
    expect(collarNames).not.toContain('Blessed Rosary');

    const ribbon = COLLARS_CATALOG_DATA.find((c) => c.name === 'Ribbon Collar');
    expect(ribbon?.effect).toMatch(/9 bad statuses/i);
    expect(ribbon?.effect).toContain('Slow');
    expect(ribbon?.effect).toMatch(/Does NOT block Stun/i);
    expect(ribbon?.warningNote).toMatch(/Does NOT block Stun/i);

    const noTrap = COLLARS_CATALOG_DATA.find((c) => c.name === 'No-Trap Collar');
    expect(noTrap?.warningNote).toContain('Watch Your Step!');
    expect(noTrap?.warningNote).toMatch(/Does NOT work/i);

    expect(saddleNames).toContain('No-Stun Saddle');
    expect(collarNames).toContain('No-Stun Collar');
  });

  it('leaks zero unredacted spoiler names via spoiler formatter and raw source audit', () => {
    const allCopy = collectStrings([
      ENDGAME_GEAR_DATA,
      FORGE_AND_BRAND_RULES,
      TALONS_CATALOG_DATA,
      SADDLES_CATALOG_DATA,
      COLLARS_CATALOG_DATA,
      TALON_BRANDS_DATA,
      SADDLE_BRANDS_DATA,
      GEAR_TROPHY_NOTES,
    ]);

    for (const text of allCopy) {
      const safe = formatSpoilerText(text, true);
      for (const secret of SPOILER_SECRETS) {
        const re = new RegExp(`\\b${secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        expect(safe, `Unredacted "${secret}" leaked in "${text}"`).not.toMatch(re);
      }
    }

    // Raw file scan matching scripts/audit-missables.mjs (strips id: '...' only, checks comments too)
    const rawFile = fs.readFileSync(
      new URL('../src/data/equipmentDungeonsData.ts', import.meta.url),
      'utf8',
    );
    const withoutIds = rawFile.replace(/\bid:\s*'[^']+'/g, "id: ''");
    const redacted = withoutIds.replace(SPOILER_TOKEN_REGEX, '$1');
    for (const secret of SPOILER_SECRETS) {
      const re = new RegExp(`\\b${secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      expect(redacted, `Raw source leak of "${secret}" in equipmentDungeonsData.ts`).not.toMatch(re);
    }
  });

  it('contains zero forbidden player-voice jargon across all exported copy', () => {
    const allCopy = collectStrings([
      ENDGAME_GEAR_DATA,
      FORGE_AND_BRAND_RULES,
      TALONS_CATALOG_DATA,
      SADDLES_CATALOG_DATA,
      COLLARS_CATALOG_DATA,
      TALON_BRANDS_DATA,
      SADDLE_BRANDS_DATA,
      GEAR_TROPHY_NOTES,
    ]);

    for (const text of allCopy) {
      expect(text, `Forbidden jargon found in "${text}"`).not.toMatch(FORBIDDEN_JARGON_RE);
    }
  });
});
