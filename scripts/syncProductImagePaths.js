const fs = require('fs');
const path = require('path');

function normalizeName(name) {
  return name
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/[^a-z0-9]/g, '');
}

function levenshtein(a, b) {
  const dp = Array(a.length + 1).fill(null).map(() => Array(b.length + 1).fill(0));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost);
    }
  }
  return dp[a.length][b.length];
}

const productsPath = path.resolve(__dirname, '../src/data/products.ts');
const assetsDir = path.resolve(__dirname, '../public/assets');
const outPath = path.resolve(__dirname, '../src/data/products.updated.ts');

const productsSrc = fs.readFileSync(productsPath, 'utf8');
const imgRegex = /image:\s*\"(\/assets\/[^"]+)\"/g;
let m; const images = [];
while ((m = imgRegex.exec(productsSrc)) !== null) images.push(m[1]);

const files = fs.readdirSync(assetsDir);
const candidates = files.map(f => ({
  name: f,
  base: path.basename(f),
  norm: normalizeName(path.basename(f))
}));

const changes = [];
let updatedSrc = productsSrc;

for (const img of images) {
  const base = path.basename(img);
  const normBase = normalizeName(base);

  // exact (case-insensitive) match
  const exact = candidates.find(c => c.base.toLowerCase() === base.toLowerCase());
  if (exact) {
    if (exact.base !== base) {
      changes.push({from: img, to: '/assets/' + exact.base, reason: 'case/extension fix'});
      updatedSrc = updatedSrc.split(img).join('/assets/' + exact.base);
    }
    continue;
  }

  // normalized exact
  const normMatch = candidates.find(c => c.norm === normBase);
  if (normMatch) {
    changes.push({from: img, to: '/assets/' + normMatch.base, reason: 'normalized match'});
    updatedSrc = updatedSrc.split(img).join('/assets/' + normMatch.base);
    continue;
  }

  // fuzzy
  let best = null; let bestScore = Infinity;
  for (const c of candidates) {
    const score = levenshtein(normBase, c.norm);
    if (score < bestScore) { bestScore = score; best = c; }
  }
  // decide threshold: allow if small relative to length
  const threshold = Math.max(1, Math.floor(normBase.length * 0.25));
  if (best && bestScore <= threshold) {
    changes.push({from: img, to: '/assets/' + best.base, reason: `fuzzy(${bestScore})`});
    updatedSrc = updatedSrc.split(img).join('/assets/' + best.base);
    continue;
  }

  // not found
  changes.push({from: img, to: null, reason: 'not found'});
}

fs.writeFileSync(outPath, updatedSrc, 'utf8');

console.log('Wrote', outPath);
console.log('Summary:');
for (const c of changes) console.log(c.from, '->', c.to, '(', c.reason, ')');

const summary = {changes, outPath};
fs.writeFileSync(path.resolve(__dirname, 'sync-report.json'), JSON.stringify(summary, null, 2));
console.log('Report saved to scripts/sync-report.json');
