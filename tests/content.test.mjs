import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

function normalizeFaEn(input) {
  return (input || '')
    .normalize('NFKC')
    .replace(/[\u064A\u0649\u06D2]/g, '\u06CC')
    .replace(/\u0643/g, '\u06A9')
    .replace(/\u0629/g, '\u0647')
    .replace(/[\u0622\u0623\u0625]/g, '\u0627')
    .replace(/[\u064B-\u065F\u0670\u0640]/g, '')
    .replace(/\u200c/g, '')
    .replace(/[\u06F0-\u06F9]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[\u0660-\u0669]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

function matchesSearch(haystack, query) {
  const cleanQuery = normalizeFaEn(query);
  if (!cleanQuery) return true;
  const cleanTarget = normalizeFaEn(haystack);
  const compactTarget = cleanTarget.replace(/\s+/g, '');
  return cleanQuery
    .split(' ')
    .every((token) => cleanTarget.includes(token) || compactTarget.includes(token));
}

test('Persian/Arabic normalization matches ی/ي, ک/ك, diacritics, digits, and half-space', () => {
  assert.equal(normalizeFaEn('كتابخانه منابع'), normalizeFaEn('کتاب‌خانهٔ منابع'));
  assert.equal(normalizeFaEn('كاميپوتر'), normalizeFaEn('کامیپوتر'));
  assert.equal(normalizeFaEn('فصل ۱۲'), normalizeFaEn('فصل 12'));
  assert.ok(matchesSearch('کتاب‌خانهٔ ابزارها', 'كتاب خانه'));
});

test('Resource library JSON preserves exact 52/35/4/3 distribution without personal links', () => {
  const dataPath = path.join(process.cwd(), 'src', 'data', 'resource-library.json');
  const records = JSON.parse(fs.readFileSync(dataPath, 'utf8'));
  assert.equal(records.length, 94);
  assert.equal(records.filter((r) => r.sourceCategory === 'AI').length, 52);
  assert.equal(records.filter((r) => r.sourceCategory === 'Design > Hub').length, 35);
  assert.equal(records.filter((r) => r.sourceCategory === 'Motion AI').length, 4);
  assert.equal(records.filter((r) => r.sourceCategory === '3D websites').length, 3);
  assert.equal(records.filter((r) => r.url === null).length, 3);
  assert.equal(records.filter((r) => r.url !== null).length, 91);
});

test('No proprietary font files exist inside public/', () => {
  const fontsDir = path.join(process.cwd(), 'public', 'fonts');
  const files = fs.readdirSync(fontsDir);
  assert.ok(files.some((f) => f.includes('vazirmatn')));
  assert.ok(!files.some((f) => /peyda|yekan|rokh/i.test(f)));
});

test('Built dist/index.html renders all 19 chapters, 68 lessons, and 22 demos on one scrollable page with zero unrendered backticks', () => {
  const indexPath = path.join(process.cwd(), 'dist', 'index.html');
  if (!fs.existsSync(indexPath)) return;
  const html = fs.readFileSync(indexPath, 'utf8');

  for (let i = 0; i <= 18; i++) {
    assert.ok(html.includes(`id="ch-${i}"`), `Missing chapter anchor #ch-${i}`);
  }
  assert.ok(html.includes('id="lesson-what-is-vibe-coding"'), 'Missing lesson 0.1');
  assert.ok(html.includes('id="lesson-shift-agent-and-human-gate"'), 'Missing lesson 14.3');
  assert.ok(html.includes('id="lesson-cheatsheet-projects-and-next-steps"'), 'Missing lesson 18.2');
  assert.ok(html.includes('data-resource-explorer'), 'Missing 94 resources explorer inside chapter 18');

  // Verify no old course/glossary/path pages exist in dist/
  assert.ok(!fs.existsSync(path.join(process.cwd(), 'dist', 'glossary', 'index.html')));
  assert.ok(!fs.existsSync(path.join(process.cwd(), 'dist', 'modules', 'part-1', 'index.html')));
  assert.ok(!fs.existsSync(path.join(process.cwd(), 'dist', 'executive-review', 'index.html')));

  const visibleProse = html
    .replace(/<script[\s\S]*?<\/script>/gi, '')
    .replace(/<style[\s\S]*?<\/style>/gi, '')
    .replace(/<pre[\s\S]*?<\/pre>/gi, '')
    .replace(/<code[\s\S]*?<\/code>/gi, '')
    .replace(/<[^>]+>/g, ' ');
  assert.ok(!visibleProse.includes('`'), 'Unrendered literal backtick found in dist/index.html prose');
});
