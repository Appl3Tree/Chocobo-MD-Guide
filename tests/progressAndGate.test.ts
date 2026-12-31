import { describe, expect, it } from 'vitest';
import { computeMemoryGates, computeProgress } from '../src/lib/progressAndGate';
import { ALL_TRACKABLES } from '../src/data/trackables';

describe('progressAndGate invariants', () => {
  it('tracks all 74 canonical milestones and evaluates progression gates accurately', () => {
    expect(ALL_TRACKABLES.length).toBe(74);
    expect(computeProgress({}).total).toBe(74);
    const gates = computeMemoryGates({ 'wt-10-dark-50f': true, 'wt-11-all-brand-six-elements': true });
    expect(gates.find((g) => g.id === 'gate-story-v')?.cleared).toBe(true);
    expect(gates.find((g) => g.id === 'gate-all-brand')?.cleared).toBe(true);
    expect(gates.find((g) => g.id === 'gate-500f')?.cleared).toBe(false);
  });
});
