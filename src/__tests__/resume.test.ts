import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { extractSummaries } from '../../scripts/extract-resume-lib.mjs';
import { findPhones } from '../../scripts/guardrail-lib.mjs';
import us from '../content/resume.generated.json';
import regions from '../content/resume.regions.generated.json';
import { resumeVariants } from '../content/resume';

const source = (r: string) => readFileSync(`resume/resume_${r}.typ`, 'utf8');

describe('resume', () => {
  it.each(['us', 'ca', 'au'] as const)('%s: generated summaries are up to date (npm run extract)', (r) => {
    const committed = r === 'us' ? us.summaries : regions[r];
    expect(committed).toEqual(extractSummaries(source(r)));
    expect(Object.keys(committed).sort()).toEqual(resumeVariants.map((v) => v.key).sort());
  });
  it.each(['us', 'ca', 'au'])('%s: has no phone number', (r) => {
    expect(findPhones(source(r))).toEqual([]);
  });
  it('the phone check recognises the usual formats', () => {
    for (const n of ['+62 812 3456 7890', '(+62) 81234567890', '081234567890', '62812-3456-7890']) expect(findPhones(n)).toEqual([1]);
  });
});
