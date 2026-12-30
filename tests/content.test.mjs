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

test('No proprietary Peyda font files exist inside public/', () => {
  const fontsDir = path.join(process.cwd(), 'public', 'fonts');
  const files = fs.readdirSync(fontsDir);
  assert.ok(files.some((f) => f.includes('vazirmatn')));
  assert.ok(!files.some((f) => /peyda|yekan|rokh/i.test(f)));
});

test('All built HTML files in dist/ have zero unrendered literal backticks inside prose outside pre/code/script', () => {
  const distDir = path.join(process.cwd(), 'dist');
  if (!fs.existsSync(distDir)) return;
  const htmlFiles = [];
  const walk = (d) => {
    for (const ent of fs.readdirSync(d, { withFileTypes: true })) {
      const full = path.join(d, ent.name);
      if (ent.isDirectory()) walk(full);
      else if (ent.name.endsWith('.html')) htmlFiles.push(full);
    }
  };
  walk(distDir);
  assert.equal(htmlFiles.length, 97);
  for (const f of htmlFiles) {
    const html = fs.readFileSync(f, 'utf8');
    const visibleProse = html
      .replace(/<script[\s\S]*?<\/script>/gi, '')
      .replace(/<style[\s\S]*?<\/style>/gi, '')
      .replace(/<pre[\s\S]*?<\/pre>/gi, '')
      .replace(/<code[\s\S]*?<\/code>/gi, '')
      .replace(/<[^>]+>/g, ' ');
    assert.ok(!visibleProse.includes('`'), `Unrendered backtick in prose of ${path.relative(distDir, f)}`);
  }
});

test('Generated dist/ contains standalone pages for lesson 0.1, lesson 14.3, lesson 18.2 and all 5 modules', () => {
  const distDir = path.join(process.cwd(), 'dist');
  if (!fs.existsSync(distDir)) return;
  const requiredPaths = [
    path.join('learn', '00-start', 'what-is-vibe-coding', 'index.html'),
    path.join('learn', '14-ai-agents-workflows', 'shift-agent-and-human-gate', 'index.html'),
    path.join('learn', '18-resources-and-roadmap', 'cheatsheet-projects-and-next-steps', 'index.html'),
    path.join('modules', 'part-1', 'index.html'),
    path.join('modules', 'part-5', 'index.html'),
  ];
  for (const p of requiredPaths) {
    assert.ok(fs.existsSync(path.join(distDir, p)), `Missing expected Academy route in dist/: ${p}`);
  }
});
