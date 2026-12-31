import { describe, expect, it } from 'vitest';
import { formatSpoilerText, parseSpoilerTokens } from '../src/lib/spoilerText';

describe('spoilerText parser', () => {
  it('redacts Shinryu, Omega, and Alpha when spoilerSafe is true', () => {
    const sample = 'Beat [[SPOILER:Dragon Superboss|Shinryu]] and [[SPOILER:Weapon Superboss|Omega]] for [[SPOILER:14th Job|Alpha]] Talons.';
    expect(formatSpoilerText(sample, true)).toBe('Beat Dragon Superboss and Weapon Superboss for 14th Job Talons.');
    expect(formatSpoilerText(sample, false)).toBe('Beat Shinryu and Omega for Alpha Talons.');
    expect(parseSpoilerTokens(sample).filter((s) => s.type === 'spoiler').length).toBe(3);
  });
});
