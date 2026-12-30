import type { ReactNode } from 'react';
import { ArrowRight, Mail } from 'lucide-react';
import { Link } from '@/components/TransitionLink';
import { CopyButton } from '@/components/CopyButton';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import type { Project } from '@/content/projects';
import { container, eyebrow, h2 } from '@/lib/ui';
import { cn } from '@/lib/utils';

export function Section({ title, action, children }: { title: string; action?: ReactNode; children: ReactNode }) {
  return (
    <section className="py-10 sm:py-14">
      <div className={container}>
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <h2 className={h2}>{title}</h2>
          {action}
        </div>
        {children}
      </div>
    </section>
  );
}

export function PageHeader({ title, lead }: { title: string; lead?: string }) {
  return (
    <div className="border-b bg-[radial-gradient(50rem_20rem_at_75%_-10%,var(--glow),transparent_70%)] print:hidden">
      <div className={cn(container, 'stagger py-12 sm:py-16')}>
        <h1 className="text-4xl font-extrabold sm:text-5xl">{title}</h1>
        {lead && <p className="mt-3 max-w-2xl text-lg text-muted-foreground">{lead}</p>}
      </div>
    </div>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((i) => (
        <li key={i}>
          <Badge variant="secondary">{i}</Badge>
        </li>
      ))}
    </ul>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  const { l, path } = useI18n();
  const cover = p.images[0] ?? p.videos?.[0].image ?? p.events?.[0].image ?? p.links?.[0].image;
  return (
    <Link to={path(`/work/${p.slug}`)} className="reveal block h-full rounded-2xl focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none">
      <Card className="h-full overflow-hidden">
        {cover && <img src={`${import.meta.env.BASE_URL}${cover}`} alt="" loading="lazy" className="-mt-5 aspect-video w-full bg-muted object-contain" />}
        <CardContent className="flex h-full flex-col items-start gap-3">
          <p className={eyebrow}>{l(p.category)}</p>
          <h3 className="text-lg font-semibold">{l(p.title)}</h3>
          <p className="text-sm text-muted-foreground">{l(p.summary)}</p>
          <p className="mt-auto">
            <strong className="text-gradient text-2xl">{p.result.value}</strong>{' '}
            <span className="text-sm text-muted-foreground">{l(p.result.label)}</span>
          </p>
          <div className="flex w-full items-center justify-between gap-2">
            <Chips items={p.platforms} />
            <ArrowRight className="size-4 shrink-0 text-primary" aria-hidden="true" />
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}

export function TalkBox() {
  const { t } = useI18n();
  return (
    <section className="py-12 sm:py-16">
      <div className={container}>
        <div className="megamendung megamendung-garis megamendung-pair relative flex flex-col items-center overflow-hidden rounded-3xl border bg-card/60 px-6 py-12 text-center [--mega-size:12rem] sm:[--mega-size:19rem]">
          <div className="relative flex flex-col items-center">
            <h2 className={h2}>{t('home.ctaTitle')}</h2>
            <p className="mt-3 max-w-xl text-muted-foreground">{t('contact.lead')}</p>
            <Button asChild size="lg" className="mt-6">
              <a href={`mailto:${profile.email}`}>
                <Mail aria-hidden="true" />
                {t('contact.cta')}
              </a>
            </Button>
            <p className="mt-4 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground">
              <span>{profile.email}</span>
              <CopyButton value={profile.email} />
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
