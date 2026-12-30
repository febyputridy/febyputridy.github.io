// Reads the role summaries from a resume source (Typst), so the website shows the same text as the PDF.
// The phone number is deliberately never read.
export function extractSummaries(source) {
  const block = source.replace(/\r\n/g, '\n').match(/#let summaries = \(([\s\S]*?)\n\)/);
  if (!block) throw new Error('extract-resume: summaries block not found');
  return Object.fromEntries([...block[1].matchAll(/(\w+):\s*"((?:[^"\\]|\\.)*)"/g)].map((m) => [m[1], m[2].replace(/\\(.)/g, '$1')]));
}
