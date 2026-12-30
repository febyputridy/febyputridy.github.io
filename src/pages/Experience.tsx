import { Roles } from '@/components/Background';
import { PageHeader, TalkBox } from '@/components/Parts';
import { Seo } from '@/components/Seo';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import { narrow } from '@/lib/ui';
import { cn } from '@/lib/utils';

export default function Experience() {
  const { t, l } = useI18n();
  return (
    <>
      <Seo title={t('nav.experience')} description={l(profile.positioning)} />
      <PageHeader title={t('nav.experience')} />
      <div className={cn(narrow, 'py-10')}>
        <Roles />
      </div>
      <TalkBox />
    </>
  );
}
