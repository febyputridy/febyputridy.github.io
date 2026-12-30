// Regenerates src/content/resume.generated.json (US) and resume.regions.generated.json (Canada, Australia) from resume/*.typ.
// Runs before `npm run dev` and `npm run build`; a test fails if a committed file is stale.
import { readFileSync, writeFileSync } from 'node:fs';
import { extractSummaries } from './extract-resume-lib.mjs';

const read = (r) => extractSummaries(readFileSync(`resume/resume_${r}.typ`, 'utf8'));
writeFileSync('src/content/resume.generated.json', `${JSON.stringify({ summaries: read('us') }, null, 2)}\n`);
writeFileSync('src/content/resume.regions.generated.json', `${JSON.stringify({ ca: read('ca'), au: read('au') }, null, 2)}\n`);
console.log('extract-resume: summaries written to src/content/');
