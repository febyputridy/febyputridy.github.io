// Fails the build when a phone number is found in a text file that gets published. Images are not scanned.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { findPhones } from './guardrail-lib.mjs';

const walk = (p) => (statSync(p).isDirectory() ? readdirSync(p).flatMap((f) => walk(join(p, f))) : [p]);
const files = ['src', 'public', 'resume', 'docs', 'index.html', 'README.md'].flatMap(walk).filter((f) => /\.(tsx?|json|typ|html|md|svg|webmanifest)$/.test(f) && !f.includes('__tests__'));
const bad = files.flatMap((f) => findPhones(readFileSync(f, 'utf8')).map((n) => `${f}:${n}`));
if (bad.length) {
  console.error(`guardrail: phone number found in\n  ${bad.join('\n  ')}`);
  process.exit(1);
}
console.log(`guardrail: ${files.length} files clean`);
