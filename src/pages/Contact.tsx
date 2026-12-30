import { PageHeader, TalkBox } from '@/components/Parts';
import { Seo } from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import { narrow } from '@/lib/ui';
import { cn } from '@/lib/utils';

export default function Contact() {
  const { t } = useI18n();
  return (
    <>
      <Seo title={t('nav.contact')} description={t('contact.lead')} />
      <PageHeader title={t('nav.contact')} lead={t('contact.lead')} />
      <ul className={cn(narrow, 'grid gap-4 py-10 sm:grid-cols-2')}>
        {[
          ['LinkedIn', profile.linkedin],
          [t('contact.website'), profile.website],
        ].map(([label, href]) => (
          <li key={label}>
            <Button asChild variant="outline" size="lg" className="w-full">
              <a href={href} target="_blank" rel="noopener noreferrer">{label}</a>
            </Button>
          </li>
        ))}
      </ul>
      <TalkBox />
    </>
  );
}
