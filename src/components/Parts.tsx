import type { ReactNode } from 'react';
import { useLocation } from 'react-router-dom';
import { ArrowRight, Mail, Sparkles } from 'lucide-react';
import { categoryIcons, pageIcons, SkillIcon } from '@/components/icons';
import { stripLang } from '@/i18n';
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
  const section = stripLang(useLocation().pathname).split('/')[1];
  const Icon = pageIcons[section] ?? Sparkles;
  return (
    <div className="glows border-b print:hidden">
      <div className={cn(container, 'stagger py-12 sm:py-16')}>
        <span aria-hidden="true" className="brand-gradient mb-5 grid size-16 -rotate-6 place-items-center rounded-3xl text-white shadow-lg">
          <Icon className="size-8" />
        </span>
        <h1 className="text-5xl font-extrabold sm:text-7xl">{title}</h1>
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
          <Badge variant="secondary" className="gap-1.5 py-1">
            <SkillIcon name={i} className="size-3.5" />
            {i}
          </Badge>
        </li>
      ))}
    </ul>
  );
}

/** Card cover: up to three pictures as a fanned collage, or a type poster for work without pictures. */
function Cover({ p }: { p: Project }) {
  const { l } = useI18n();
  const shots = (p.videos?.map((v) => v.image) ?? (p.images.length ? p.images : (p.events?.map((e) => e.image) ?? []))).slice(0, 3);
  return (
    <div aria-hidden="true" className="-mt-5 flex aspect-video items-center justify-center overflow-hidden bg-[linear-gradient(135deg,#b4234a,#5b259f)] text-white">
      {shots.length ? (
        shots.map((src, i) => (
          <img
            key={src}
            src={`${import.meta.env.BASE_URL}${src}`}
            alt=""
            loading="lazy"
            className={cn('-mx-1.5 h-[82%] w-[31%] rounded-lg object-cover shadow-xl ring-2 ring-white/80', i === 0 && '-rotate-6', i === 1 && shots.length === 3 && 'z-10 h-[90%]', i === shots.length - 1 && 'rotate-6')}
          />
        ))
      ) : (
        <p className="px-6 text-center">
          <span className="block font-display text-6xl font-extrabold">{p.result.value}</span>
          <span className="mt-1 block text-xs font-semibold tracking-[0.2em] uppercase">{l(p.category)}</span>
        </p>
      )}
    </div>
  );
}

export function ProjectCard({ p }: { p: Project }) {
  const { l, path } = useI18n();
  const CategoryIcon = categoryIcons[p.category.en] ?? Sparkles;
  return (
    <Link to={path(`/work/${p.slug}`)} className="reveal block h-full rounded-2xl focus-visible:ring-[3px] focus-visible:ring-ring/60 focus-visible:outline-none">
      <Card className="h-full overflow-hidden">
        <Cover p={p} />
        <CardContent className="flex h-full flex-col items-start gap-3">
          <p className={cn(eyebrow, 'flex items-center gap-2')}>
            <CategoryIcon className="size-4 text-primary" aria-hidden="true" />
            {l(p.category)}
          </p>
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
        <div className="brand-gradient relative overflow-hidden rounded-[2.5rem] p-1.5">
        <div className="flex flex-col items-center rounded-[2.1rem] bg-card px-6 py-14 text-center sm:py-20">
          <div className="relative flex flex-col items-center">
            <h2 className="font-display text-4xl font-extrabold text-balance sm:text-6xl">{t('home.ctaTitle')}</h2>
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
      </div>
    </section>
  );
}
