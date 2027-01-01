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
const cbIds = assertCount(jb, /id:\s*'(cb-\d+)'/g, 14, 'Character buddies');
const famIds = assertCount(jb, /id:\s*'(fam-\d+)'/g, 26, 'Monster families');
const mbIds = assertCount(jb, /id:\s*'(mb-\d+)'/g, 112, 'Monster buddies');
const ebIds = assertCount(jb, /id:\s*'(eb-\d+)'/g, 18, 'Extra boss buddies');
const dlcIds = assertCount(jb, /id:\s*'(dlc-\d+)'/g, 14, 'Optional DLC buddies');
const gearIds = assertCount(eq, /id:\s*'(gear-\d+-[a-z0-9-]+)'/g, 8, 'Endgame gear items');
const talIds = assertCount(eq, /id:\s*'(tal-\d+)'/g, 59, 'Switch/PS4 Talons');
const sadIds = assertCount(eq, /id:\s*'(sad-\d+)'/g, 53, 'Switch/PS4 Saddles');
const colIds = assertCount(eq, /id:\s*'(col-\d+)'/g, 28, 'Switch/PS4 Collars');
const tbrIds = assertCount(eq, /id:\s*'(tbr-\d+)'/g, 33, 'Talon Brands');
const sbrIds = assertCount(eq, /id:\s*'(sbr-\d+)'/g, 28, 'Saddle Brands');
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
  `[audit:data] PASS — ${stopIds.length} Stops, ${memIds.length} Memory chains, ${jobIds.length} Base Jobs, ${budIds.length} Buddy milestones (${cbIds.length} chars + ${famIds.length} families/${mbIds.length} monsters + ${ebIds.length} bosses = ${cbIds.length + mbIds.length + ebIds.length} base, ${dlcIds.length} DLC), ${gearIds.length} Gear milestones (${talIds.length} Talons, ${sadIds.length} Saddles, ${colIds.length} Collars, ${tbrIds.length}+${sbrIds.length} Brands), ${trIds.length} Trophy groups = ${uniqueIds.size} unique trackables aligned with firestore.rules.`,
);
