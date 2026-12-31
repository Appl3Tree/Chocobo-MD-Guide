import { describe, expect, it } from 'vitest';
import {
  clampNotesToUtf8Bytes,
  createEmptyState,
  exportStateJson,
  MAX_NOTES_UTF8_BYTES,
  parseImportJson,
  sanitizeCheckedMap,
  scopedStorageKey,
  utf8ByteLength,
} from '../src/lib/storage';

describe('storage security & backup round-trip', () => {
  it('enforces exact 73-ID allowlist and blocks Object.prototype property names', () => {
    const clean = sanitizeCheckedMap({
      __proto__: true,
      constructor: true,
      prototype: true,
      toString: true,
      hasOwnProperty: true,
      'wt-01-ch1-sands-gale-cid': true,
      'invalid-key': true,
      'job-01-freelancer': false,
    });
    expect(clean).toEqual({ 'wt-01-ch1-sands-gale-cid': true });
  });

  it('rejects null checked, hostile guideSlug objects, wrong guideSlug, and clamps notes to 16384 UTF-8 bytes', () => {
    expect(parseImportJson(JSON.stringify({ guideSlug: { toString: null }, schemaVersion: 2, state: { schemaVersion: 2, checked: {} } })).ok).toBe(false);
    expect(parseImportJson(JSON.stringify({ guideSlug: 'chocobo-md', schemaVersion: 2, state: { schemaVersion: 2, checked: null } })).ok).toBe(false);
    expect(parseImportJson(JSON.stringify({ guideSlug: 'ff13', schemaVersion: 2, state: { schemaVersion: 2, checked: {} } })).ok).toBe(false);
    const clamped = clampNotesToUtf8Bytes('★'.repeat(7000));
    expect(utf8ByteLength(clamped)).toBeLessThanOrEqual(MAX_NOTES_UTF8_BYTES);
  });

  it('round-trips valid backup with telemetry and scopes keys by uid', () => {
    const st = createEmptyState({ theme: 'light', platformMode: 'switch-complete' });
    st.checked['job-06-beastmaster'] = true;
    const raw = exportStateJson(st, { telemetry: { activeBuddy: 'Camilla' } });
    const res = parseImportJson(raw);
    expect(res.ok).toBe(true);
    expect(res.state?.checked['job-06-beastmaster']).toBe(true);
    expect(res.extra?.telemetry).toEqual({ activeBuddy: 'Camilla' });
    expect(scopedStorageKey('u42')).toBe('chocoboMdGuide.state.v2:uid:u42');
  });
});
