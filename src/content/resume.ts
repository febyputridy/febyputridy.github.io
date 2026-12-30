import us from './resume.generated.json';
import regions from './resume.regions.generated.json';
import { summariesId } from './resume.id';
import type { L10n } from './types';

export type ResumeKey = 'social' | 'pr' | 'admin' | 'designer';
export type ResumeRegion = 'us' | 'ca' | 'au';

/** The country formats offered on the Resume page. */
export const resumeRegions: { key: ResumeRegion; label: L10n; note: L10n }[] = [
  { key: 'us', label: { en: 'General / United States', id: 'Umum / Amerika Serikat' }, note: { en: 'US Letter paper', id: 'Kertas US Letter' } },
  { key: 'ca', label: { en: 'Canada', id: 'Kanada' }, note: { en: 'US Letter paper, Canadian headings', id: 'Kertas US Letter, format Kanada' } },
  { key: 'au', label: { en: 'Australia', id: 'Australia' }, note: { en: 'A4 paper, Australian format', id: 'Kertas A4, format Australia' } },
];

export const resumeVariants: { key: ResumeKey; label: L10n }[] = [
  { key: 'social', label: { en: 'Social Media', id: 'Social Media' } },
  { key: 'pr', label: { en: 'PR / Marcom', id: 'PR / Marcom' } },
  { key: 'admin', label: { en: 'Admin', id: 'Admin' } },
  { key: 'designer', label: { en: 'Designer', id: 'Desainer' } },
];

/** English is the text of that country's PDF; Indonesian is a translation. */
export const resumeSummary = (region: ResumeRegion, key: ResumeKey): L10n => ({
  en: (region === 'us' ? us.summaries : regions[region])[key],
  id: summariesId[key],
});

/** Path under public/ of the PDF for a country and role (built by scripts/build-resume.mjs). */
export const resumePdfPath = (region: ResumeRegion, key: ResumeKey): string => `resume/feby-putri-resume${region === 'us' ? '' : `-${region}`}-${key}.pdf`;
