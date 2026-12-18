const fs = require('fs'), p = require('path');
function walk(d) { return fs.existsSync(d) ? fs.readdirSync(d, { withFileTypes: true }).flatMap(f => f.isDirectory() ? walk(p.join(d, f.name)) : p.join(d, f.name)) : []; }
const files = [...walk('src'), ...(fs.existsSync('middleware.ts') ? ['middleware.ts'] : [])];
const out = files.map(f => {
  const txt = fs.readFileSync(f, 'utf8');
  const imp = (txt.match(/from\s+['"]([^'"]+)['"]/g) || []).map(s => s.replace(/from\s+['"]|['"]/g, '')).join(', ') || 'None';
  return `File: ${f.replace(/\\/g, '/')}\nImports: ${imp}`;
}).join('\n\n');
fs.writeFileSync('latest_project_inventory.txt', `TOTAL FILES: ${files.length}\n========================\n\n` + out);
console.log('DONE! Updated latest_project_inventory.txt with ' + files.length + ' files.');
