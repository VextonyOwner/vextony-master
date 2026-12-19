const fs = require('fs'), p = require('path');
function walk(d) { return fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(p.join(d, f.name)) : p.join(d, f.name)) : []; }
const files = [...walk('src'), ...(fs.existsSync('middleware.ts') ? ['middleware.ts'] : [])];
const out = files.map(f => {
  const txt = fs.readFileSync(f, 'utf8');
  const imp = (txt.match(/from\s+['"]([^'"]+)['"]/g) || []).map(s => s.replace(/from\s+['"]|['"]/g, '')).join(', ') || 'None';
  return `File: ${f.replace(/\\/g, '/')}\nImports: ${imp}`;
}).join('\n\n');
const inventoryPath = 'latest_project_inventory.txt';
fs.writeFileSync(inventoryPath, `TOTAL FILES: ${files.length}\n========================\n\n` + out);

const sourceExtensions = new Set(['.ts', '.tsx', '.js', '.jsx', '.py']);
const inventoryFiles = fs.readFileSync(inventoryPath, 'utf8')
  .split(/\r?\n/)
  .filter(line => line.startsWith('File: '))
  .map(line => line.slice('File: '.length).trim())
  .filter(file => !file.endsWith('.d.ts') && sourceExtensions.has(p.extname(file)));
const done = [...new Set(inventoryFiles)].sort();
const backupPath = p.join('docs', 'vextony-progress-backup.json');
fs.writeFileSync(backupPath, JSON.stringify({ app: 'vextony-plan', done }, null, 2) + '\n');

console.log('DONE! Updated latest_project_inventory.txt with ' + files.length + ' files.');
console.log('Generated ' + backupPath + ' with ' + done.length + ' source-file keys marked done.');
