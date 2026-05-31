import { rmSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const DIST = join(__dirname, '..', 'dist');

if (existsSync(DIST)) {
  rmSync(DIST, { recursive: true, force: true });
  console.log('Cleaned dist/');
} else {
  console.log('dist/ not found, nothing to clean.');
}
