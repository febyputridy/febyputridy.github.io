import { useState } from 'react';
import { Download } from 'lucide-react';
import { Seo } from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useI18n } from '@/i18n';
import { resumePdfPath, resumeRegions, resumeSummary, resumeVariants, type ResumeRegion } from '@/content/resume';
import { eyebrow, narrow } from '@/lib/ui';
import { cn } from '@/lib/utils';

export default function Resume() {
  const { t, l } = useI18n();
  const [region, setRegion] = useState<ResumeRegion>('us');
  const info = resumeRegions.find((r) => r.key === region)!;
  return (
    <>
      <Seo title={t('nav.resume')} description={t('resume.lead')} />
      <div className={cn(narrow, 'py-12')}>
        <header className="stagger">
          <h1 className="text-4xl font-extrabold sm:text-5xl">{t('nav.resume')}</h1>
          <p className="mt-3 mb-8 text-lg text-muted-foreground">{t('resume.lead')}</p>
        </header>
        <p className={cn(eyebrow, 'mb-2')}>{t('resume.region')}</p>
        <div className="mb-6 flex flex-wrap gap-2">
          {resumeRegions.map((r) => (
            <Button key={r.key} type="button" size="sm" variant={r.key === region ? 'default' : 'outline'} aria-pressed={r.key === region} onClick={() => setRegion(r.key)}>
              {l(r.label)}
            </Button>
          ))}
        </div>
        <p className={cn(eyebrow, 'mb-2')}>{t('resume.role')}</p>
        <Tabs defaultValue="social">
          <TabsList aria-label={t('resume.role')}>
            {resumeVariants.map((v) => (
              <TabsTrigger key={v.key} value={v.key}>{l(v.label)}</TabsTrigger>
            ))}
          </TabsList>
          {resumeVariants.map((v) => (
            <TabsContent key={v.key} value={v.key}>
              <Card>
                <CardContent className="flex flex-col items-start gap-4">
                  <p className="leading-relaxed">{l(resumeSummary(region, v.key))}</p>
                  <Button asChild>
                    <a href={`${import.meta.env.BASE_URL}${resumePdfPath(region, v.key)}`} download>
                      <Download aria-hidden="true" />
                      {t('resume.download')}
                    </a>
                  </Button>
                  <p className="text-sm text-muted-foreground">{l(info.label)}: {l(info.note)}</p>
                </CardContent>
              </Card>
            </TabsContent>
          ))}
        </Tabs>
        <section className="mt-8 border-t pt-6">
          <h2 className="mb-4 text-xl font-bold">{t('resume.coverLetter')}</h2>
          <Button asChild variant="outline">
            <a href={`${import.meta.env.BASE_URL}cover-letter.html`} target="_blank" rel="noopener noreferrer">{t('resume.openCoverLetter')}</a>
          </Button>
        </section>
      </div>
    </>
  );
}
