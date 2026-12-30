import { ArrowRight, Award, Bookmark, Clapperboard, Handshake, Heart, Headset, Images, Megaphone, MessageCircle, Palette, PenLine, Play, Send, Sparkle, Sparkles, Target, Wand, type LucideIcon } from 'lucide-react';
import { Brand, brands, SkillIcon, statIcons } from '@/components/icons';
import { Link } from '@/components/TransitionLink';
import { RotatingWord } from '@/components/RotatingWord';
import { Seo } from '@/components/Seo';
import { Chips, ProjectCard, TalkBox } from '@/components/Parts';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import { projects } from '@/content/projects';
import { container, h2 } from '@/lib/ui';
import { cn } from '@/lib/utils';

const videos = projects.find((p) => p.slug === 'video-content')!.videos!;
const designs = projects.find((p) => p.slug === 'graphic-design')!.images;
const cases = projects.filter((p) => !['video-content', 'graphic-design'].includes(p.slug));
const asset = (src: string) => `${import.meta.env.BASE_URL}${src}`;
const icons = [Megaphone, PenLine, Handshake, Palette, Headset];
const strip = ['Social Media', 'Reels & TikTok', 'Canva Design', 'Copywriting', 'Instagram Ads', 'Community', 'Events', 'Admin'];
const sticker = 'float absolute rounded-2xl border bg-card px-4 py-2 shadow-xl';

export default function Home() {
  const { t, l, path, lang } = useI18n();
  const roles = l(profile.alsoRoles);
  const compact = new Intl.NumberFormat(lang === 'id' ? 'id-ID' : 'en-US', { notation: 'compact' });

  const head = (Icon: LucideIcon, title: string, to?: string, label?: string) => (
    <div className="mb-8 flex flex-wrap items-end justify-between gap-3">
      <div className="flex items-center gap-4">
        <span aria-hidden="true" className="brand-gradient grid size-12 shrink-0 -rotate-6 place-items-center rounded-2xl text-white shadow-lg">
          <Icon className="size-6" />
        </span>
        <h2 className={h2}>{title}</h2>
      </div>
      {to && (
        <Button asChild variant="outline" className="rounded-full">
          <Link to={path(to)}>
            {label}
            <ArrowRight />
          </Link>
        </Button>
      )}
    </div>
  );

  return (
    <>
      <Seo description={l(profile.positioning)} />

      <section className="glows overflow-hidden">
        <div className={cn(container, 'grid items-center gap-14 pt-12 pb-20 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] lg:py-20')}>
          <div className="stagger text-center lg:text-left">
            {profile.available && (
              <p className="inline-flex items-center gap-2 rounded-full border bg-card px-4 py-1.5 text-sm">
                <span className="size-2 shrink-0 rounded-full bg-success" aria-hidden="true" />
                {l(profile.availability)}
              </p>
            )}
            <p className="mt-6 text-lg font-medium">
              {t('hero.hi')} {profile.name}
            </p>
            <h1 className="mt-2 text-5xl leading-[1.02] font-extrabold text-balance sm:text-6xl xl:text-7xl">
              {t('hero.a')} <span className="text-gradient">{t('hero.b')}</span> {t('hero.c')}
            </h1>
            <p className="mt-5 font-mono text-sm text-muted-foreground">
              <span className="sr-only">{roles.join(', ')}</span>
              <span aria-hidden="true">
                <span className="text-primary"># </span>
                <RotatingWord words={roles} />
              </span>
            </p>
            <p className="mx-auto mt-4 max-w-xl text-lg text-muted-foreground lg:mx-0">{l(profile.positioning)}</p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Button asChild size="lg" className="rounded-full">
                <Link to={path('/work')}>
                  {t('cta.viewWork')}
                  <ArrowRight />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="rounded-full">
                <Link to={path('/contact')}>{t('cta.contact')}</Link>
              </Button>
              <Button asChild size="lg" variant="ghost" className="rounded-full">
                <Link to={path('/resume')}>{t('cta.resume')}</Link>
              </Button>
            </div>
          </div>

          {/* the portrait framed as a social post */}
          <div className="relative mx-auto w-full max-w-80">
            {(
              [
                [brands.instagram, '-top-7 right-6', '0s'],
                [brands.tiktok, 'top-1/2 -left-5 sm:-left-10', '1s'],
              ] as const
            ).map(([icon, pos, delay]) => (
              <span key={icon.title} aria-hidden="true" className={cn('float absolute z-10 grid size-14 place-items-center rounded-2xl border bg-card shadow-xl', pos)} style={{ animationDelay: delay }}>
                <Brand icon={icon} className="size-7" />
              </span>
            ))}
            <Sparkles aria-hidden="true" className="float absolute -top-10 -left-6 size-10 text-accent-2" />
            <Heart aria-hidden="true" className="float absolute top-6 -right-6 size-8 rotate-12 fill-primary text-primary" style={{ animationDelay: '2s' }} />
            <div aria-hidden="true" className="brand-gradient absolute inset-0 rotate-6 rounded-[2.5rem]" />
            <figure className="relative -rotate-2 rounded-[2rem] border bg-card p-3 shadow-2xl">
              <figcaption className="flex items-center gap-2 px-1 pb-3 text-sm">
                <span className="brand-gradient rounded-full p-0.5">
                  <img src={asset(profile.photo)} alt="" className="size-8 rounded-full border-2 border-card object-cover object-top" />
                </span>
                <span>
                  <strong className="block leading-tight">febyylnt</strong>
                  <span className="text-xs text-muted-foreground">{l(profile.location)}</span>
                </span>
              </figcaption>
              <img src={asset(profile.photo)} alt={profile.name} width={900} height={1125} className="aspect-[4/5] w-full rounded-2xl object-cover" />
              <div aria-hidden="true" className="flex items-center gap-4 px-1 pt-3">
                <Heart className="size-6 fill-primary text-primary" />
                <MessageCircle className="size-6" />
                <Send className="size-6" />
                <Bookmark className="ml-auto size-6" />
              </div>
            </figure>
            <p className={cn(sticker, 'top-24 -left-3 sm:-left-14')}>
              <strong className="block font-display text-2xl">{compact.format(videos[0].stats.plays)}</strong>
              <span className="text-xs text-muted-foreground">{t('hero.plays')}</span>
            </p>
            <p className={cn(sticker, '-right-2 bottom-36 sm:-right-10')} style={{ animationDelay: '1.6s' }}>
              <strong className="text-gradient block font-display text-2xl">+89%</strong>
              <span className="text-xs text-muted-foreground">{t('hero.followers')}</span>
            </p>
            <p className={cn(sticker, '-bottom-14 left-6 sm:-left-6')} style={{ animationDelay: '3.1s' }}>
              <strong className="block font-display text-2xl">+85%</strong>
              <span className="text-xs text-muted-foreground">{t('hero.visits')}</span>
            </p>
          </div>
        </div>
      </section>

      <div aria-hidden="true" className="overflow-hidden py-6">
        <div className="-rotate-1 overflow-hidden bg-foreground py-4 text-background">
        <div className="marquee flex w-max">
          {[...strip, ...strip].map((s, i) => (
            <span key={i} className="flex items-center gap-6 pr-6 font-display text-xl font-bold whitespace-nowrap uppercase">
              <SkillIcon name={s} className="size-6" mono />
              {s}
              <Sparkle className="size-4 fill-current opacity-60" />
            </span>
          ))}
        </div>
      </div>
      </div>

      <section className="py-12 sm:py-20">
        <div className={container}>
          {head(Wand, t('home.services'))}
          <div className="reveal-items grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.skills.map((g, i) => {
              const Icon = icons[i];
              return (
                <div key={g.group.en} className="rounded-3xl border bg-card p-6">
                  <span className="brand-gradient mb-5 grid size-12 place-items-center rounded-2xl text-white">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3 className="mb-4 text-xl font-bold">{l(g.group)}</h3>
                  <Chips items={g.items} />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className={container}>
          {head(Clapperboard, t('home.reels'), '/work/video-content', t('home.reelsAll'))}
          <ul tabIndex={0} aria-label={t('home.reels')} className="flex snap-x gap-4 overflow-x-auto pb-4">
            {videos.map((v) => (
              <li key={v.url} className="w-52 shrink-0 snap-start sm:w-60">
                <a href={v.url} target="_blank" rel="noopener noreferrer" className="group relative block aspect-[9/16] overflow-hidden rounded-3xl bg-black">
                  <img src={asset(v.image)} alt={v.title} loading="lazy" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/95 via-black/70 to-transparent p-4 pt-12 text-white">
                    <span className="flex items-center gap-1.5 font-display text-2xl font-extrabold">
                      <Play className="size-5 fill-current" aria-hidden="true" />
                      {compact.format(v.stats.plays)}
                    </span>
                    <span className="block text-sm">{v.title}</span>
                    <span className="block text-xs text-white/75">{v.platform}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className={container}>
          {head(Images, t('home.designs'), '/work/graphic-design', t('home.designsAll'))}
          <div className="columns-2 gap-3 md:columns-3 lg:columns-4">
            {designs.map((src, i) => (
              <Link key={src} to={path('/work/graphic-design')} className="mb-3 block overflow-hidden rounded-2xl border">
                <img src={asset(src)} alt={`Design ${i + 1}`} loading="lazy" className="w-full transition-transform duration-500 hover:scale-105" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className={container}>
          {head(Target, t('home.cases'), '/work', t('cta.allWork'))}
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {cases.map((p) => (
              <ProjectCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>

      <section className="border-y bg-muted py-10">
        <dl className={cn(container, 'grid grid-cols-2 gap-6 lg:grid-cols-4')}>
          {profile.stats.map((s, i) => {
            const Icon = statIcons[i];
            return (
            <div key={s.label.en} className="flex flex-col-reverse items-center text-center">
              <dt className="text-sm text-muted-foreground">{l(s.label)}</dt>
              <dd className="text-gradient font-display text-5xl font-extrabold">{s.value}</dd>
              <dd aria-hidden="true" className="mb-2 grid size-11 place-items-center rounded-full border bg-card text-primary">
                <Icon className="size-5" />
              </dd>
            </div>
            );
          })}
        </dl>
        <ul className={cn(container, 'mt-8 flex flex-wrap justify-center gap-2')}>
          {profile.certifications.map((c) => (
            <li key={c.name} className="flex items-center gap-1.5 rounded-full border bg-card px-4 py-1.5 text-sm">
              <Award className="size-4 text-primary" aria-hidden="true" />
              {c.name} · {c.issuer}
            </li>
          ))}
        </ul>
      </section>

      <TalkBox />
    </>
  );
}
