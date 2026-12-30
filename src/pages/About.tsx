import { Education, Roles } from '@/components/Background';
import { Chips, PageHeader, TalkBox } from '@/components/Parts';
import { Seo } from '@/components/Seo';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import { organizations } from '@/content/experience';
import { h2, narrow } from '@/lib/ui';
import { cn } from '@/lib/utils';

export default function About() {
  const { t, l } = useI18n();
  return (
    <>
      <Seo title={t('nav.about')} description={l(profile.positioning)} />
      <PageHeader title={t('nav.about')} lead={l(profile.positioning)} />
      <div className={cn(narrow, 'space-y-10 py-10')}>
        <div className="space-y-4 text-lg text-muted-foreground">
          {l(profile.about).map((p) => <p key={p}>{p}</p>)}
        </div>
        <section>
          <h2 className={cn(h2, 'mb-4')}>{t('about.interests')}</h2>
          <Chips items={l(profile.interests)} />
        </section>
        <Education />
        <section>
          <h2 className={cn(h2, 'mb-6')}>{t('about.organizations')}</h2>
          <Roles items={organizations} />
        </section>
      </div>
      <TalkBox />
    </>
  );
}
