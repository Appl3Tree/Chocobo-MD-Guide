import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const wt = read('src/data/walkthroughData.ts');
const jb = read('src/data/jobsBuddiesData.ts');
const eq = read('src/data/equipmentDungeonsData.ts');
const tf = read('src/data/trophiesFarmingData.ts');
const tr = read('src/data/trackables.ts');
const rules = read('firestore.rules');

const errors = [];
const assertCount = (text, regex, expected, label) => {
  const matches = [...text.matchAll(regex)];
  if (matches.length !== expected) {
    errors.push(`${label}: expected ${expected}, found ${matches.length}`);
  }
  return matches.map((m) => m[1]);
};

const stopIds = assertCount(wt, /id:\s*'(wt-\d+-[a-z0-9-]+)'/g, 16, 'Walkthrough stops');
const memIds = assertCount(wt, /id:\s*'(mem-\d+-[a-z0-9-]+)'/g, 10, 'Optional memory chains');
const jobIds = assertCount(jb, /id:\s*'(job-\d+-[a-z0-9-]+)'/g, 14, 'Base playable jobs');
const budIds = assertCount(jb, /id:\s*'(bud-\d+-[a-z0-9-]+)'/g, 9, 'Key buddy milestones');
const gearIds = assertCount(eq, /id:\s*'(gear-\d+-[a-z0-9-]+)'/g, 8, 'Endgame gear items');
const trIds = assertCount(tf, /id:\s*'(tr-\d+-[a-z0-9-]+)'/g, 17, 'Trophy milestones');

const allIds = [...stopIds, ...memIds, ...jobIds, ...budIds, ...gearIds, ...trIds];
const uniqueIds = new Set(allIds);
if (uniqueIds.size !== allIds.length) {
  errors.push(`Duplicate trackable IDs (${allIds.length} vs ${uniqueIds.size})`);
}
for (const id of allIds) {
  if (!tr.includes(`'${id}'`) && !id.startsWith('wt-') && !id.startsWith('mem-')) {
    errors.push(`Missing from trackables.ts: ${id}`);
  }
  if (!rules.includes(`'${id}'`)) {
    errors.push(`Missing from firestore.rules allowlist: ${id}`);
  }
}

if (errors.length > 0) {
  console.error('[audit:data] FAILED:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}
console.log(
  `[audit:data] PASS — ${stopIds.length} Stops, ${memIds.length} Memory chains, ${jobIds.length} Base Jobs, ${budIds.length} Buddy groups (144 base), ${gearIds.length} Gear items, ${trIds.length} Trophy groups (34 PS4 trophies) = ${uniqueIds.size} unique trackables aligned with firestore.rules.`,
);
