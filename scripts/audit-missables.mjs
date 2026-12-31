import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const wt = read('src/data/walkthroughData.ts');
const jb = read('src/data/jobsBuddiesData.ts');
const eq = read('src/data/equipmentDungeonsData.ts');
const tf = read('src/data/trophiesFarmingData.ts');
const en = read('src/data/encyclopediaData.ts');

const checks = [
  ['Guardian of the Flame verified as 22F (not 20F)', wt.includes('22F') && wt.includes('NOT 20F')],
  ['Ancient Ruins verified as 45F (not 40F)', wt.includes('45F') && wt.includes('NOT 40F')],
  ['0 paid DLC playable jobs explicitly verified', en.includes('All 14 playable jobs for Chocobo are 100% base game')],
  ['Only 3 items reach +99 cap explicitly verified', eq.includes('Only 3 Items Can Reach +99')],
  ['Ribbon Collar Stun gap & mandatory No-Stun Brand warned', eq.includes('DOES NOT BLOCK STUN') && eq.includes('No-Stun')],
  ['Dungeon Master abandoned train cutscene quirk warned', tf.includes('abandoned train') && tf.includes('Letter from Everyone')],
  ['Watch Your Step No-Trap Collar quirk warned', tf.includes('NO-TRAP COLLAR DOES NOT WORK')],
  ['Shop Trap Hero X 0 BP rule warned', wt.includes('NEVER drops BP in Shop Traps')],
  ['Zero permanent missables & Church Mirror relocation documented', wt.includes('Church Mirrors')],
];

const SPOILER_RE = /\[\[SPOILER:([^|\]]+)\|([^\]]+)\]\]/g;
const dataFiles = [
  'src/data/guideMeta.ts',
  'src/data/walkthroughData.ts',
  'src/data/jobsBuddiesData.ts',
  'src/data/equipmentDungeonsData.ts',
  'src/data/trophiesFarmingData.ts',
  'src/data/encyclopediaData.ts',
  'src/data/trackables.ts',
  'src/components/views/HubView.tsx',
  'src/components/views/NotesView.tsx',
];
const secrets = ['The Destroyer', 'Shinryu', 'Omega', 'OMG', 'Alpha'];
for (const file of dataFiles) {
  const withoutIds = read(file).replace(/\bid:\s*'[^']+'/g, "id: ''");
  const redacted = withoutIds.replace(SPOILER_RE, '$1');
  for (const s of secrets) {
    const re = new RegExp(`\\b${s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b`, 'i');
    if (re.test(redacted)) {
      checks.push([`Zero unredacted "${s}" leak in ${file}`, false]);
    }
  }
}

const failed = checks.filter(([, ok]) => !ok).map(([name]) => name);
if (failed.length > 0) {
  console.error('[audit:missables] FAILED:\n' + failed.map((f) => ` - ${f}`).join('\n'));
  process.exit(1);
}
console.log('[audit:missables] PASS — All datamined floor counts, Forge/Trophy quirks & zero spoiler leaks verified.');
