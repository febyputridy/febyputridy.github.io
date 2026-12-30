import { useParams } from 'react-router-dom';
import { ArrowLeft, ExternalLink } from 'lucide-react';
import { Link } from '@/components/TransitionLink';
import { Seo } from '@/components/Seo';
import { Chips, PageHeader } from '@/components/Parts';
import { Button } from '@/components/ui/button';
import { useI18n } from '@/i18n';
import { projects } from '@/content/projects';
import { bullets, h2, narrow } from '@/lib/ui';
import { cn } from '@/lib/utils';
import NotFound from './NotFound';

export default function WorkDetail() {
  const { slug } = useParams();
  const { t, l, path, lang } = useI18n();
  const asset = (src: string) => `${import.meta.env.BASE_URL}${src}`;
  const locale = lang === 'id' ? 'id-ID' : 'en-US';
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <NotFound />;
  return (
    <>
      <Seo title={l(p.title)} description={l(p.summary)} />
      <PageHeader title={l(p.title)} lead={l(p.summary)} />
      <article className={cn(narrow, 'space-y-10 py-10')}>
        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border bg-card p-5">
          <p className="text-sm text-muted-foreground">{l(p.role)} · {p.period}</p>
          <p>
            <strong className="text-gradient text-2xl">{p.result.value}</strong> <span className="text-sm">{l(p.result.label)}</span>
          </p>
          <Chips items={p.platforms} />
        </div>
        {p.intro && <p className="text-lg text-muted-foreground">{l(p.intro)}</p>}
        {p.problem && (
          <section>
            <h2 className={h2}>{t('work.problem')}</h2>
            <p className="mt-4 text-muted-foreground">{l(p.problem)}</p>
          </section>
        )}
        {p.actions && (
          <section>
            <h2 className={h2}>{t('work.actions')}</h2>
            <ul className={cn(bullets, 'mt-4')}>
              {l(p.actions).map((a) => <li key={a}>{a}</li>)}
            </ul>
          </section>
        )}
        {p.outcome && (
          <section>
            <h2 className={h2}>{t('work.outcome')}</h2>
            <p className="mt-4 text-muted-foreground">{l(p.outcome)}</p>
          </section>
        )}
        {p.story && (
          <section>
            <h2 className={h2}>{l(p.story.title)}</h2>
            <dl className="mt-4 space-y-3">
              {p.story.parts.map((x) => (
                <div key={x.label.en}>
                  <dt className="font-semibold">{l(x.label)}</dt>
                  <dd className="text-muted-foreground">{l(x.text)}</dd>
                </div>
              ))}
            </dl>
          </section>
        )}
        {p.videos && (
          <section>
            <h2 className={h2}>{t('work.videos')}</h2>
            <ul className="mt-4 grid gap-5 sm:grid-cols-2">
              {p.videos.map((v) => (
                <li key={v.url} className="overflow-hidden rounded-xl border bg-card">
                  <a href={v.url} target="_blank" rel="noopener noreferrer">
                    <img src={asset(v.image)} alt={v.title} loading="lazy" className="aspect-[4/5] w-full bg-muted object-contain" />
                  </a>
                  <div className="space-y-2 p-4">
                    <a className="inline-flex items-center gap-1.5 font-semibold hover:text-primary" href={v.url} target="_blank" rel="noopener noreferrer">
                      {v.title}
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </a>
                    <p className="text-sm">
                      {v.platform} · {v.stats.plays.toLocaleString(locale)} {t('work.plays')} · {v.stats.likes} likes · {v.stats.comments} {t('work.comments')} · {v.stats.shares} shares
                      {v.stats.saved ? ` · ${v.stats.saved} ${t('work.saved')}` : ''}
                    </p>
                    <p className="text-xs text-muted-foreground">{v.scope.join(' · ')}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
        {p.events && (
          <section>
            <h2 className={h2}>{t('work.events')}</h2>
            <ul className="mt-4 grid gap-5 sm:grid-cols-2">
              {p.events.map((e) => (
                <li key={e.title} className="overflow-hidden rounded-xl border bg-card">
                  <a href={asset(e.image)} target="_blank" rel="noopener noreferrer">
                    <img src={asset(e.image)} alt={e.title} loading="lazy" className="w-full" />
                  </a>
                  <div className="p-4">
                    <h3 className="font-semibold">{e.title}</h3>
                    <ul className={cn(bullets, 'mt-2 text-sm')}>
                      {l(e.results).map((r) => <li key={r}>{r}</li>)}
                    </ul>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
        {p.links &&
          [...new Set(p.links.map((x) => x.group))].map((group) => (
            <section key={group?.en ?? 'links'}>
              <h2 className={h2}>{group ? l(group) : t('work.writing')}</h2>
              <ul className="mt-4 space-y-3">
                {p.links!.filter((x) => x.group === group).map((x) => (
                  <li key={x.title} className="flex items-center gap-4 rounded-xl border bg-card p-4">
                    {x.image && <img src={asset(x.image)} alt="" loading="lazy" className="size-20 shrink-0 rounded-md object-cover" />}
                    {x.url ? (
                      <a className="font-medium hover:text-primary" href={x.url} target="_blank" rel="noopener noreferrer">
                        {x.title} <ExternalLink className="inline size-4" aria-hidden="true" />
                      </a>
                    ) : (
                      <span className="font-medium">{x.title}</span>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          ))}
        {p.images.length > 0 && (
        <section>
          <h2 className={h2}>{t('work.gallery')}</h2>
          <div className="mt-4 grid items-start gap-4 sm:grid-cols-2">
              {p.images.map((src, i) => (
                <a key={src} href={asset(src)} target="_blank" rel="noopener noreferrer">
                  <img src={asset(src)} alt={`${l(p.title)} ${i + 1}`} loading="lazy" className="w-full rounded-xl border" />
                </a>
              ))}
          </div>
        </section>
        )}
        <Button asChild variant="outline">
          <Link to={path('/work')}>
            <ArrowLeft />
            {t('work.back')}
          </Link>
        </Button>
      </article>
    </>
  );
}
