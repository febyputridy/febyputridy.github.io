import { Link } from '@/components/TransitionLink';
import { Seo } from '@/components/Seo';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import { narrow } from '@/lib/ui';
import { cn } from '@/lib/utils';

export default function NotFound() {
  const { t, path } = useI18n();
  return (
    <div className={cn(narrow, 'py-24 text-center')}>
      <Seo title={t('notFound')} description={t('notFound')} />
      <h1 className="text-3xl font-bold">{t('notFound')}</h1>
      <Button asChild className="mt-6">
        <Link to={path('/')}>{profile.shortName}</Link>
      </Button>
    </div>
  );
}
