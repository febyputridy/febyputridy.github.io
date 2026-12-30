import { ArrowRight, Award, CalendarDays, ChartColumn, MessageCircle, Search } from 'lucide-react';
import { Link } from '@/components/TransitionLink';
import { Seo } from '@/components/Seo';
import { RotatingWord } from '@/components/RotatingWord';
import { Chips, ProjectCard, Section, TalkBox } from '@/components/Parts';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { container, eyebrow } from '@/lib/ui';
import { cn } from '@/lib/utils';

const icons = { search: Search, calendar: CalendarDays, message: MessageCircle, chart: ChartColumn };
const rise = 'animate-in fade-in slide-in-from-bottom-3 duration-500 fill-mode-both motion-reduce:animate-none';

export default function Home() {
  const { t, l, path } = useI18n();
  const roles = l(profile.alsoRoles);
  return (
    <>
      <Seo description={l(profile.positioning)} />
      <section className="relative overflow-hidden border-b bg-[radial-gradient(60rem_28rem_at_75%_-10%,var(--glow),transparent_70%)]">
        <div className={cn(container, 'grid items-center gap-10 py-14 sm:py-20 xl:grid-cols-[minmax(0,1fr)_auto] xl:gap-16 xl:py-24')}>
          <div className={cn(rise, 'relative mx-auto w-56 sm:w-64 xl:order-last xl:w-80')}>
            <div aria-hidden="true" className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-primary/40" />
            <img src={`${import.meta.env.BASE_URL}${profile.photo}`} alt={profile.name} width={900} height={1125} className="relative aspect-[4/5] w-full rounded-[2rem] object-cover ring-1 ring-border" />
          </div>
          <div className="flex flex-col items-center text-center xl:items-start xl:text-left">
            {profile.available && (
              <Badge variant="outline" className={cn(rise, 'gap-2 px-3 py-1 text-sm font-normal whitespace-normal text-muted-foreground')}>
                <span className="size-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
                {l(profile.availability)}
              </Badge>
            )}
            <h1 className="mt-6 text-4xl font-extrabold text-balance sm:text-5xl lg:text-6xl">{profile.name}</h1>
            <p className="text-gradient mt-4 text-xl font-semibold sm:text-2xl">{l(profile.headline)}</p>
            <p className="mt-3 h-5 font-mono text-sm text-muted-foreground">
              <span className="sr-only">{roles.join(', ')}</span>
              <span aria-hidden="true">
                <span className="text-primary">&gt; </span>
                <RotatingWord words={roles} />
              </span>
            </p>
            <p className="mt-4 max-w-2xl text-lg text-muted-foreground">{l(profile.positioning)}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 xl:justify-start">
              <Button asChild size="lg">
                <Link to={path('/work')}>
                  {t('cta.viewWork')}
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <Link to={path('/contact')}>{t('cta.contact')}</Link>
              </Button>
              <Button asChild size="lg" variant="ghost">
                <Link to={path('/resume')}>{t('cta.resume')}</Link>
              </Button>
            </div>
            <p className="mt-6 text-sm text-muted-foreground">
              {profile.years} {t('home.years')} · {l(profile.location)}
            </p>
          </div>
        </div>
      </section>

      <section aria-label={t('home.stats')} className="border-b py-6">
        <dl className={cn(container, 'grid grid-cols-2 gap-4 lg:grid-cols-4')}>
          {profile.stats.map((s) => (
            <div key={s.label.en} className="flex flex-col-reverse text-center">
              <dt className="text-sm text-muted-foreground">{l(s.label)}</dt>
              <dd className="text-gradient text-3xl font-extrabold">{s.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section aria-labelledby="cert-h" className="border-b py-6">
        <div className={container}>
          <h2 id="cert-h" className={cn(eyebrow, 'mb-3')}>{t('home.certs')}</h2>
          <ul className="grid gap-3 md:grid-cols-2">
            {profile.certifications.map((c) => (
              <li key={c.name} className="flex items-center gap-3 rounded-xl border bg-card p-4">
                <Award className="size-8 shrink-0 text-primary" aria-hidden="true" />
                <div>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-muted-foreground">{c.issuer} · {c.year}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <Section
        title={t('home.featured')}
        action={
          <Button asChild variant="ghost" size="sm">
            <Link to={path('/work')}>
              {t('cta.allWork')}
              <ArrowRight />
            </Link>
          </Button>
        }
      >
        <div className="grid gap-5 md:grid-cols-2">
          {projects.filter((p) => p.featured).map((p) => (
            <ProjectCard key={p.slug} p={p} />
          ))}
        </div>
      </Section>

      <Section title={t('home.how')}>
        <ol className="reveal-items grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {profile.howIWork.map((h) => {
            const Icon = icons[h.icon];
            return (
              <li key={h.icon}>
                <Card className="h-full">
                  <CardContent>
                    <Icon className="mb-3 size-6 text-primary" aria-hidden="true" />
                    <h3 className="font-semibold">{l(h.title)}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{l(h.body)}</p>
                  </CardContent>
                </Card>
              </li>
            );
          })}
        </ol>
      </Section>

      <Section title={t('home.skills')}>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {profile.skills.map((g) => (
            <div key={g.group.en}>
              <h3 className={cn(eyebrow, 'mb-2')}>{l(g.group)}</h3>
              <Chips items={g.items} />
            </div>
          ))}
        </div>
      </Section>

      <TalkBox />
    </>
  );
}
