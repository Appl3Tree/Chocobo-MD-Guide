import fs from 'node:fs';
import path from 'node:path';

const read = (p) => fs.readFileSync(path.resolve(p), 'utf8');
const corpus = [
  read('src/data/walkthroughData.ts'),
  read('src/data/jobsBuddiesData.ts'),
  read('src/data/equipmentDungeonsData.ts'),
  read('src/data/trophiesFarmingData.ts'),
  read('src/data/encyclopediaData.ts'),
].join('\n').toLowerCase();

const probes = [
  'guardian of the flame',
  '22f',
  'ancient ruins',
  '45f',
  'camilla',
  'beastmaster',
  'pain for gain',
  'all brand',
  'six elements',
  'no-stun',
  'ribbon collar',
  'dungeon hero x',
  'reaper',
  'interdimensional rift',
  'insatiable hunger',
  '500f',
  'beak performance',
  'abandoned train',
  'blessed rosary',
  'watch your step',
  'mini cactuar',
  'mist dragon',
  'green slime',
  'no-stun saddle',
  'no-stun collar',
  'trident talons',
  'appraiser’s collar',
  'holy saddle',
  'gemsteel talons',
];

const missing = probes.filter((p) => !corpus.includes(p));
if (missing.length > 0) {
  console.error('[audit:search] FAILED — missing probes:', missing);
  process.exit(1);
}

const appSrc = read('src/App.tsx');
const trackSrc = read('src/data/trackables.ts');
const forbidden = ['jobsBuddiesData', 'equipmentDungeonsData', 'trophiesFarmingData', 'encyclopediaData'];
const leaks = forbidden.filter((f) => appSrc.includes(f) || trackSrc.includes(f));
if (leaks.length > 0) {
  console.error('[audit:search] FAILED — eager import of lazy chunks in App/trackables:', leaks);
  process.exit(1);
}

const distAssets = path.resolve('dist/assets');
if (fs.existsSync(distAssets)) {
  const indexFile = fs.readdirSync(distAssets).find((f) => f.startsWith('index-') && f.endsWith('.js'));
  if (indexFile) {
    const bundle = fs.readFileSync(path.join(distAssets, indexFile), 'utf8');
    const staticImports = [...bundle.matchAll(/import\s*[^;]*from\s*["']\.\/([^"']+)["']/g)].map((m) => m[1]);
    const badStatic = staticImports.filter((f) =>
      /^(firebase|jobs-buddies-data|equipment-dungeons-data|trophies-farming-data|encyclopedia-reference)-/.test(f),
    );
    if (badStatic.length > 0) {
      console.error('[audit:search] FAILED — static eager import in dist index bundle:', badStatic);
      process.exit(1);
    }
  }
}

console.log(`[audit:search] PASS — all ${probes.length} search probes present & all 4 lazy chunks + firebase isolated.`);
