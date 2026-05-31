import { existsSync, readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');

let ok = true;

function check(rel) {
  const p = join(DIST, rel);
  if (existsSync(p)) {
    console.log(`OK      dist/${rel}`);
  } else {
    console.error(`MISSING dist/${rel}`);
    ok = false;
  }
}

const required = [
  'index.html', 'rules.html', 'join.html', 'status.html', '404.html',
  'assets/main.css', 'assets/main.js', 'CNAME', '.nojekyll',
];

for (const f of required) check(f);

// CNAME content
if (existsSync(join(DIST, 'CNAME'))) {
  const cname = readFileSync(join(DIST, 'CNAME'), 'utf8').trim();
  if (cname === 'deadmtl.com') {
    console.log('OK      CNAME content: deadmtl.com');
  } else {
    console.error(`WRONG   CNAME content: "${cname}" (expected "deadmtl.com")`);
    ok = false;
  }
}

console.log(ok ? '\nAll checks passed.' : '\nCheck FAILED.');
if (!ok) process.exit(1);
