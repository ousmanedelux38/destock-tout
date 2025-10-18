const fs = require('fs');
const path = require('path');

function normalize(s){
  return s.normalize('NFD').replace(/\p{Diacritic}/gu,'').toLowerCase().replace(/[^a-z0-9]/g,'');
}

const assetsDir = path.resolve(__dirname, '../public/assets');
const assets = fs.readdirSync(assetsDir);

const want = [
  'Dash pods ambre & orchidee (30)',
  'Airun Désodorisant Spray',
  "L'Oréal Elseve Color Vive",
  'L’oreal elseve nutrition Gloss',
  'Ushuaïa Délassant Lavande',
  'Ushuaïa Vanille',
  'Ushuaïa Hydratant',
  'Instituto Español Avena'
];

function levenshtein(a,b){
  const dp = Array(a.length+1).fill(null).map(()=>Array(b.length+1).fill(0));
  for(let i=0;i<=a.length;i++) dp[i][0]=i;
  for(let j=0;j<=b.length;j++) dp[0][j]=j;
  for(let i=1;i<=a.length;i++){
    for(let j=1;j<=b.length;j++){
      const cost = a[i-1]===b[j-1]?0:1;
      dp[i][j]=Math.min(dp[i-1][j]+1,dp[i][j-1]+1,dp[i-1][j-1]+cost);
    }
  }
  return dp[a.length][b.length];
}

console.log('Assets count:', assets.length);

for(const w of want){
  const nw = normalize(w);
  const exact = assets.find(f => f.toLowerCase()===w.toLowerCase());
  const norm = assets.find(f => normalize(f)===nw);
  console.log('\n==', w);
  console.log(' exact match:', exact || 'none');
  console.log(' normalized match:', norm || 'none');
  if(!exact && !norm){
    const cand = assets.map(f => ({f, dist: levenshtein(nw, normalize(f))})).sort((a,b)=>a.dist-b.dist).slice(0,6);
    console.log(' top candidates (dist, file):');
    cand.forEach(c => console.log(' ', c.dist, c.f));
  }
}
