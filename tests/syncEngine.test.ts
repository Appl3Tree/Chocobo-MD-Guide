import { describe, expect, it } from 'vitest';
import { createEmptyState } from '../src/lib/storage';
import { diffGuideStates, mergeGuideStates, statesEquivalent } from '../src/lib/syncEngine';

describe('syncEngine conflict & merge', () => {
  it('detects conflicts and merges disjoint checkmarks & notes safely', () => {
    const local = createEmptyState();
    local.checked['job-01-freelancer'] = true;
    local.notes = 'Local note';
    local.updatedAt = 2000;

    const cloud = createEmptyState();
    cloud.checked['bud-01-camilla'] = true;
    cloud.notes = 'Cloud note';
    cloud.updatedAt = 1000;

    const diff = diffGuideStates(local, cloud);
    expect(diff.hasConflict).toBe(true);
    const merged = mergeGuideStates(local, cloud);
    expect(merged.checked['job-01-freelancer']).toBe(true);
    expect(merged.checked['bud-01-camilla']).toBe(true);
    expect(statesEquivalent(local, merged)).toBe(false);
  });
});
