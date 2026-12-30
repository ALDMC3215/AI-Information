import fs from 'node:fs';
import path from 'node:path';
import assert from 'node:assert/strict';

const root = process.cwd();
const resourcesPath = path.join(root, 'src', 'data', 'resource-library.json');
const resources = JSON.parse(fs.readFileSync(resourcesPath, 'utf8'));

// 1. Validate 94 resource records & category totals
assert.equal(resources.length, 94, `Expected 94 resources, got ${resources.length}`);
const byCat = resources.reduce((acc, r) => {
  acc[r.sourceCategory] = (acc[r.sourceCategory] || 0) + 1;
  return acc;
}, {});

assert.equal(byCat['AI'], 52, 'Expected 52 AI records');
assert.equal(byCat['Design > Hub'], 35, 'Expected 35 Design > Hub records');
assert.equal(byCat['Motion AI'], 4, 'Expected 4 Motion AI records');
assert.equal(byCat['3D websites'], 3, 'Expected 3 3D websites records');

// 2. Validate unique IDs & personal/tracking sanitization across src/ & docs/
const ids = new Set();
for (const r of resources) {
  assert.ok(r.id && !ids.has(r.id), `Duplicate or missing resource id: ${r.id}`);
  ids.add(r.id);
  if (r.url !== null) {
    assert.ok(r.url.startsWith('https://'), `URL must be HTTPS: ${r.url}`);
  } else {
    assert.equal(r.linkStatus, 'personal-omitted', `Null URL must be marked personal-omitted: ${r.id}`);
  }
}

const forbiddenPatterns = [
  new RegExp('01a1' + 'c59e', 'i'),
  new RegExp('dad8' + '7573', 'i'),
  new RegExp('159Q' + 'RSr', 'i'),
  new RegExp('5451' + '0cc8', 'i'),
  new RegExp('1Sd9' + '8RN8', 'i'),
  new RegExp('utm_' + 'source=', 'i'),
  new RegExp('gclid' + '=', 'i'),
  new RegExp('thiings' + '-ad', 'i'),
  new RegExp('dudly-financial' + '-intelligence', 'i'),
  new RegExp('github\\.com/ALDMC3215/' + 'Dudly', 'i'),
  /AIzaSy[A-Za-z0-9_-]{20,}/,
  /sk-[A-Za-z0-9]{20,}/,
  /sb_secret_[A-Za-z0-9_-]{10,}/,
  /اینجا بعداً تکمیل شود/,
  /TODO:/,
];

function walkFiles(dir) {
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (
      entry.name === 'node_modules' ||
      entry.name === 'dist' ||
      entry.name === '.git' ||
      entry.name === '.astro' ||
      entry.name === 'scripts'
    ) {
      continue;
    }
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) results.push(...walkFiles(full));
    else if (/\.(ts|tsx|astro|json|mjs|md|css)$/.test(entry.name)) results.push(full);
  }
  return results;
}

for (const file of walkFiles(root)) {
  const content = fs.readFileSync(file, 'utf8');
  for (const pat of forbiddenPatterns) {
    assert.ok(!pat.test(content), `Forbidden pattern ${pat} found in ${path.relative(root, file)}`);
  }
}

// 3. Validate all 19 chapter files & lesson counts from TS sources
const chapterDir = path.join(root, 'src', 'content', 'chapters');
const chapterFiles = fs.readdirSync(chapterDir).filter((f) => f.endsWith('.ts'));
let chapterNumbers = [];
let lessonMatches = 0;
const demoIdsFound = new Set();

for (const f of chapterFiles) {
  const src = fs.readFileSync(path.join(chapterDir, f), 'utf8');
  for (const m of src.matchAll(/\n  \{\s*\n\s*number:\s*(\d+),/g)) {
    chapterNumbers.push(Number(m[1]));
  }
  for (const m of src.matchAll(/\n\s+id:\s*'([^']+)',\s*\n\s+number:\s*'([^']+)',/g)) {
    lessonMatches += 1;
  }
  for (const m of src.matchAll(/demoId:\s*'([^']+)'/g)) {
    demoIdsFound.add(m[1]);
  }
}

chapterNumbers.sort((a, b) => a - b);
assert.deepEqual(
  chapterNumbers,
  Array.from({ length: 19 }, (_, i) => i),
  `Expected chapters 0..18, got ${chapterNumbers.join(',')}`
);
assert.ok(lessonMatches >= 50, `Expected comprehensive lessons across 19 chapters, got ${lessonMatches}`);

for (let i = 1; i <= 20; i++) {
  const id = `demo-${String(i).padStart(2, '0')}`;
  assert.ok(demoIdsFound.has(id), `Missing required demo ${id} in chapters`);
}

// 4. Verify all 68 lessons have dedicated per-lesson assessments in lesson-quizzes-part*.ts
const lessonIdsFound = new Set();
for (const f of chapterFiles) {
  const src = fs.readFileSync(path.join(chapterDir, f), 'utf8');
  for (const m of src.matchAll(/\n\s+id:\s*'([^']+)',\s*\n\s+number:\s*'([^']+)',/g)) {
    lessonIdsFound.add(m[1]);
  }
}
const quizSrc1 = fs.readFileSync(path.join(root, 'src', 'data', 'lesson-quizzes-part1.ts'), 'utf8');
const quizSrc2 = fs.readFileSync(path.join(root, 'src', 'data', 'lesson-quizzes-part2.ts'), 'utf8');
const combinedQuizSrc = quizSrc1 + '\n' + quizSrc2;
for (const lid of lessonIdsFound) {
  assert.ok(combinedQuizSrc.includes(`'${lid}':`), `Missing per-lesson assessment for lesson ${lid}`);
}

console.log(
  `validate-content OK: 19 chapters (0..18), ${lessonMatches} lessons, ${demoIdsFound.size} demos, ${lessonIdsFound.size} lesson quizzes, ${resources.length} resources (${resources.filter((r) => r.url).length} public clickable)`
);
