import fs from 'node:fs';
import { describe, expect, it } from 'vitest';
import {
  CHARACTER_BUDDIES_DATA,
  DLC_BUDDIES_DATA,
  EXTRA_BOSS_BUDDIES_DATA,
  JOBS_DATA,
  KEY_BUDDIES_DATA,
  MONSTER_FAMILIES_DATA,
} from '../src/data/jobsBuddiesData';
import { formatSpoilerText, SPOILER_TOKEN_REGEX } from '../src/lib/spoilerText';

const FIRESTORE_ID_RE = /^[a-z0-9-]+$/;
const SPOILER_SECRETS = ['The Destroyer', 'Shinryu', 'Omega', 'OMG', 'Alpha'] as const;
const FORBIDDEN_JARGON_RE =
  /\b(?:AoE|DPS|RNG|QoL|HUD|KB|S-tier|nuke|bruiser|canonical|schema|telemetry|payload|PONR|TODO|TBD)\b|EB%/i;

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

describe('144 Base Buddies & DLC Buddy Catalog', () => {
  const allMonsters = MONSTER_FAMILIES_DATA.flatMap((family) => family.members);

  it('enforces exact verified Switch/PS4 roster counts totaling 144 base buddies + 14 DLC', () => {
    expect(JOBS_DATA).toHaveLength(14);
    expect(KEY_BUDDIES_DATA).toHaveLength(9);
    expect(CHARACTER_BUDDIES_DATA).toHaveLength(14);
    expect(MONSTER_FAMILIES_DATA).toHaveLength(26);
    expect(allMonsters).toHaveLength(112);
    expect(EXTRA_BOSS_BUDDIES_DATA).toHaveLength(18);
    expect(DLC_BUDDIES_DATA).toHaveLength(14);

    // Total base buddies required for Every Buddy! trophy
    expect(CHARACTER_BUDDIES_DATA.length + allMonsters.length + EXTRA_BOSS_BUDDIES_DATA.length).toBe(144);

    // Verified family size distribution: 18x4 + 4x8 + 1x5 + 3x1 = 112
    const sizeCounts = new Map<number, number>();
    for (const family of MONSTER_FAMILIES_DATA) {
      sizeCounts.set(family.members.length, (sizeCounts.get(family.members.length) ?? 0) + 1);
    }
    expect(sizeCounts.get(4)).toBe(18);
    expect(sizeCounts.get(8)).toBe(4);
    expect(sizeCounts.get(5)).toBe(1);
    expect(sizeCounts.get(1)).toBe(3);
  });

  it('preserves all 14 existing job IDs and 9 existing key buddy IDs 1:1', () => {
    expect(JOBS_DATA.map((j) => j.id)).toEqual([
      'job-01-freelancer',
      'job-02-knight',
      'job-03-whm',
      'job-04-blm',
      'job-05-thief',
      'job-06-beastmaster',
      'job-07-dragoon',
      'job-08-redmage',
      'job-09-scholar',
      'job-10-dancer',
      'job-11-drk',
      'job-12-machinist',
      'job-13-ninja',
      'job-14-alpha',
    ]);

    expect(KEY_BUDDIES_DATA.map((b) => b.id)).toEqual([
      'bud-01-camilla',
      'bud-02-keeper',
      'bud-03-reaper',
      'bud-04-herox',
      'bud-05-shinryu',
      'bud-06-omega',
      'bud-07-omg',
      'bud-08-phoenix-shirma',
      'bud-09-144-roster',
    ]);
  });

  it('uses unique Firestore-safe IDs and non-empty fields on every entry', () => {
    const allIds = [
      ...JOBS_DATA.map((e) => e.id),
      ...KEY_BUDDIES_DATA.map((e) => e.id),
      ...CHARACTER_BUDDIES_DATA.map((e) => e.id),
      ...MONSTER_FAMILIES_DATA.map((e) => e.id),
      ...allMonsters.map((e) => e.id),
      ...EXTRA_BOSS_BUDDIES_DATA.map((e) => e.id),
      ...DLC_BUDDIES_DATA.map((e) => e.id),
    ];

    expect(new Set(allIds).size).toBe(allIds.length);
    for (const id of allIds) {
      expect(id).toMatch(FIRESTORE_ID_RE);
    }

    expect(CHARACTER_BUDDIES_DATA.map((e) => e.id)).toEqual(
      Array.from({ length: 14 }, (_, idx) => `cb-${String(idx + 1).padStart(2, '0')}`),
    );
    expect(MONSTER_FAMILIES_DATA.map((e) => e.id)).toEqual(
      Array.from({ length: 26 }, (_, idx) => `fam-${String(idx + 1).padStart(2, '0')}`),
    );
    expect(allMonsters.map((e) => e.id)).toEqual(
      Array.from({ length: 112 }, (_, idx) => `mb-${String(idx + 1).padStart(3, '0')}`),
    );
    expect(EXTRA_BOSS_BUDDIES_DATA.map((e) => e.id)).toEqual(
      Array.from({ length: 18 }, (_, idx) => `eb-${String(idx + 1).padStart(2, '0')}`),
    );
    expect(DLC_BUDDIES_DATA.map((e) => e.id)).toEqual(
      Array.from({ length: 14 }, (_, idx) => `dlc-${String(idx + 1).padStart(2, '0')}`),
    );

    const checkNonEmpty = (values: string[], label: string) => {
      for (const value of values) {
        expect(value.trim().length, `${label} must be non-empty`).toBeGreaterThan(0);
      }
    };

    for (const c of CHARACTER_BUDDIES_DATA) {
      checkNonEmpty([c.name, c.unlock, c.ability, c.spCost, c.equipBonus, c.role], c.id);
    }
    for (const f of MONSTER_FAMILIES_DATA) {
      checkNonEmpty([f.familyName], f.id);
      for (const m of f.members) {
        checkNonEmpty([m.name, m.ability, m.spCost, m.equipBonus, m.locations], m.id);
        if (m.trickyNote !== undefined) {
          checkNonEmpty([m.trickyNote], `${m.id}.trickyNote`);
        }
      }
    }
    for (const eb of EXTRA_BOSS_BUDDIES_DATA) {
      checkNonEmpty([eb.name, eb.bpCost, eb.ability, eb.spCost, eb.equipBonus, eb.locations], eb.id);
    }
    for (const dlc of DLC_BUDDIES_DATA) {
      checkNonEmpty([dlc.name, dlc.ability, dlc.spCost, dlc.sourceNote], dlc.id);
    }
  });

  it('captures verified Switch/PS4 ground-truth facts and tricky recruitment rules', () => {
    // Character Buddies ground truth (including both Cids)
    const characterByName = new Map(CHARACTER_BUDDIES_DATA.map((c) => [c.name, c]));
    expect(characterByName.has('Cid')).toBe(true);
    expect(characterByName.has('Cid (Chocobo’s Dungeon 2)')).toBe(true);
    expect(characterByName.get('Camilla')?.ability).toContain('Chocobash');
    expect(characterByName.get('Raffaello')?.ability).toContain('Ray of Hope');
    expect(characterByName.get('Meja')?.ability).toContain('Cleansing Prayer');

    // Monster Buddies ground truth
    const monsterByName = new Map(allMonsters.map((m) => [m.name, m]));

    const miniCactuar = monsterByName.get('Mini Cactuar');
    expect(miniCactuar?.locations).toContain('Duel Traps ONLY');
    expect(miniCactuar?.trickyNote).toContain('Duel Traps');

    const heroX = monsterByName.get('Dungeon Hero X');
    expect(heroX?.locations).toContain('Dungeon of Heroes!');
    expect(heroX?.locations).toContain('5F');
    expect(heroX?.trickyNote).toContain('5 BP');
    expect(heroX?.trickyNote).toMatch(/NEVER drops BP.*Shop Trap/i);

    const magicPot = monsterByName.get('Magic Pot');
    expect(magicPot?.trickyNote).toContain('30 BP');

    const reaper = monsterByName.get('Reaper');
    expect(reaper?.locations).toMatch(/timeout/i);
    expect(reaper?.trickyNote).toContain('1 BP');

    for (const rareName of ['Mist Dragon', 'Storm Dragon', 'Green Slime', 'Air Elemental']) {
      const rare = monsterByName.get(rareName);
      expect(rare?.locations, `${rareName} location`).toContain('Six Elements');
      expect(rare?.trickyNote, `${rareName} trickyNote`).toContain('Six Elements');
    }

    // Verified Switch/PS4 EN spelling: Moloch
    expect(monsterByName.has('Moloch')).toBe(true);

    // All 8 Bombs warn that player must deal the killing blow (not Self-Destruct)
    const bombsFamily = MONSTER_FAMILIES_DATA.find((f) => f.familyName === 'Bombs');
    expect(bombsFamily?.members).toHaveLength(8);
    for (const bomb of bombsFamily?.members ?? []) {
      expect(bomb.trickyNote).toMatch(/killing blow/i);
      expect(bomb.trickyNote).toContain('Self-Destruct');
    }

    // Extra Bosses ground truth
    const extraByRevealedName = new Map(
      EXTRA_BOSS_BUDDIES_DATA.map((eb) => [formatSpoilerText(eb.name, false), eb]),
    );
    expect(extraByRevealedName.get('Phoenix')?.locations).toContain('Guardian of the Flame 22F');
    expect(extraByRevealedName.get('Skullhammer')?.ability).toContain('Quake');
    expect(extraByRevealedName.get('Omega')?.ability).toContain('Wave Cannon');
    expect(extraByRevealedName.get('Omega')?.bpCost).toBe('5 BP');
    expect(extraByRevealedName.get('Shinryu')?.bpCost).toBe('5 BP');
    expect(extraByRevealedName.get('OMG')?.bpCost).toBe('5 BP');
    expect(EXTRA_BOSS_BUDDIES_DATA.filter((eb) => eb.bpCost === '10 BP')).toHaveLength(15);
    expect(EXTRA_BOSS_BUDDIES_DATA.filter((eb) => eb.bpCost === '5 BP')).toHaveLength(3);

    // DLC Bonus Buddy reveals cleanly when spoiler-safe mode is disabled
    const dlcRevealedNames = DLC_BUDDIES_DATA.map((d) => formatSpoilerText(d.name, false));
    expect(dlcRevealedNames).toContain('Alpha');
  });

  it('leaks zero unredacted spoiler names via spoiler formatter and raw file audit', () => {
    const allCopy = collectStrings([
      JOBS_DATA,
      KEY_BUDDIES_DATA,
      CHARACTER_BUDDIES_DATA,
      MONSTER_FAMILIES_DATA,
      EXTRA_BOSS_BUDDIES_DATA,
      DLC_BUDDIES_DATA,
    ]);

    for (const text of allCopy) {
      const safe = formatSpoilerText(text, true);
      for (const secret of SPOILER_SECRETS) {
        const re = new RegExp(`\\b${secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
        expect(safe, `Unredacted "${secret}" leaked in "${text}"`).not.toMatch(re);
      }
    }

    // Raw file scan matching scripts/audit-missables.mjs (strips id: '...' only, checks comments too)
    const rawFile = fs.readFileSync(new URL('../src/data/jobsBuddiesData.ts', import.meta.url), 'utf8');
    const withoutIds = rawFile.replace(/\bid:\s*'[^']+'/g, "id: ''");
    const redacted = withoutIds.replace(SPOILER_TOKEN_REGEX, '$1');
    for (const secret of SPOILER_SECRETS) {
      const re = new RegExp(`\\b${secret.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
      expect(redacted, `Raw source leak of "${secret}" in jobsBuddiesData.ts`).not.toMatch(re);
    }
  });

  it('contains zero forbidden player-voice jargon across all exported copy', () => {
    const allCopy = collectStrings([
      JOBS_DATA,
      KEY_BUDDIES_DATA,
      CHARACTER_BUDDIES_DATA,
      MONSTER_FAMILIES_DATA,
      EXTRA_BOSS_BUDDIES_DATA,
      DLC_BUDDIES_DATA,
    ]);

    for (const text of allCopy) {
      expect(text, `Forbidden jargon found in: "${text}"`).not.toMatch(FORBIDDEN_JARGON_RE);
    }
  });
});
