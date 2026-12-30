// Compiles the resume variants to PDF with the Typst CLI (winget install Typst.Typst): three regions times four roles.
//   npm run resume          -> public/resume/*.pdf, WITHOUT the phone number (published on the website)
//   npm run resume:private  -> SourceBio/cv/*.pdf, WITH the phone number, for job applications (never committed).
//                              The number is read from SourceBio/phone.txt or the PHONE environment variable.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync } from 'node:fs';

const isPrivate = process.argv.includes('--private');
const OUT_DIR = isPrivate ? 'SourceBio/cv' : 'public/resume';
const REGIONS = ['us', 'ca', 'au'];
const ROLES = ['social', 'pr', 'admin', 'designer'];

const phone = isPrivate ? (process.env.PHONE ?? (existsSync('SourceBio/phone.txt') ? readFileSync('SourceBio/phone.txt', 'utf8') : '')).trim() : '';
if (isPrivate && !phone) {
  console.error('resume: put your phone number in SourceBio/phone.txt first');
  process.exit(1);
}

mkdirSync(OUT_DIR, { recursive: true });

for (const region of REGIONS) {
  for (const role of ROLES) {
    const out = `${OUT_DIR}/feby-putri-resume${region === 'us' ? '' : `-${region}`}-${role}.pdf`;
    const args = ['compile', '--input', `role=${role}`, '--input', `public=${!isPrivate}`];
    if (isPrivate) args.push('--input', `phone=${phone}`);
    // no shell: the phone number contains spaces
    const r = spawnSync('typst', [...args, `resume/resume_${region}.typ`, out], { stdio: ['ignore', 'ignore', 'pipe'], encoding: 'utf8' });
    if (r.error || r.status !== 0) {
      console.error(r.error ? `resume: could not run "typst" (${r.error.message}). Install it: winget install Typst.Typst` : r.stderr);
      process.exit(1);
    }
    console.log(`resume: wrote ${out}`);
  }
}
