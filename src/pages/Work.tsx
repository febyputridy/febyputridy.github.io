import { useState } from 'react';
import { PageHeader, ProjectCard, TalkBox } from '@/components/Parts';
import { Seo } from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n';
import { projects } from '@/content/projects';
import { container } from '@/lib/ui';
import { cn } from '@/lib/utils';

export default function Work() {
  const { t, l } = useI18n();
  const [filter, setFilter] = useState('');
  const categories = [...new Map(projects.map((p) => [p.category.en, p.category])).values()];
  return (
    <>
      <Seo title={t('nav.work')} description={t('work.lead')} />
      <PageHeader title={t('nav.work')} lead={t('work.lead')} />
      <div className={cn(container, 'py-10')}>
        <div className="mb-6 flex flex-wrap gap-2">
          {[null, ...categories].map((c) => {
            const key = c?.en ?? '';
            return (
              <Button key={key} type="button" size="sm" variant={filter === key ? 'default' : 'outline'} aria-pressed={filter === key} onClick={() => setFilter(key)}>
                {c ? l(c) : t('work.all')}
              </Button>
            );
          })}
        </div>
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {projects.filter((p) => !filter || p.category.en === filter).map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </div>
      <TalkBox />
    </>
  );
}
