import { rmSync, mkdirSync, writeFileSync, copyFileSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import * as sass from 'sass';

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT  = join(__dirname, '..');
const SRC   = join(ROOT, 'src');
const DIST  = join(ROOT, 'dist');

function require_src(rel) {
  const p = join(SRC, rel);
  if (!existsSync(p)) {
    console.error(`BUILD ERROR: missing required source file: src/${rel}`);
    process.exit(1);
  }
}

// --- Guard: required source files must exist ---
for (const f of [
  'index.html', 'rules.html', 'join.html', 'status.html', '404.html',
  'assets/scss/main.scss', 'assets/js/main.js',
]) require_src(f);

// --- Clean dist ---
if (existsSync(DIST)) rmSync(DIST, { recursive: true, force: true });
mkdirSync(join(DIST, 'assets'), { recursive: true });

// --- Copy HTML pages ---
for (const html of ['index.html', 'rules.html', 'join.html', 'status.html', '404.html']) {
  copyFileSync(join(SRC, html), join(DIST, html));
  console.log(`copied   ${html}`);
}

// --- Compile SCSS -> CSS ---
const css = sass.compile(join(SRC, 'assets/scss/main.scss'), { style: 'compressed' });
writeFileSync(join(DIST, 'assets/main.css'), css.css);
console.log('compiled assets/main.css');

// --- Copy JS ---
copyFileSync(join(SRC, 'assets/js/main.js'), join(DIST, 'assets/main.js'));
console.log('copied   assets/main.js');

// --- Write CNAME (exactly one line, no trailing whitespace) ---
writeFileSync(join(DIST, 'CNAME'), 'deadmtl.com\n');
console.log('wrote    CNAME');

// --- Write .nojekyll ---
writeFileSync(join(DIST, '.nojekyll'), '');
console.log('wrote    .nojekyll');

console.log('\nBuild complete.');
