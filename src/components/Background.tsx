import { Chips } from '@/components/Parts';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import { experience, type Role } from '@/content/experience';
import { bullets, eyebrow, h2 } from '@/lib/ui';
import { cn } from '@/lib/utils';

export function Roles({ items = experience }: { items?: Role[] }) {
  const { l } = useI18n();
  return (
    <ol className="timeline-progress relative space-y-8 border-l-2 pl-6">
      {items.map((e) => (
        <li key={e.company} className="relative">
          <span aria-hidden="true" className="timeline-dot absolute top-1.5 -left-[31px] size-3 rounded-full border-2 border-primary bg-background" />
          <h3 className="text-lg font-semibold">{l(e.role)}</h3>
          <p className="text-sm text-primary">{e.company} · <span className="text-muted-foreground">{l(e.period)}</span></p>
          <ul className={cn(bullets, 'mt-3 text-sm text-muted-foreground')}>
            {l(e.bullets).map((b) => <li key={b}>{b}</li>)}
          </ul>
        </li>
      ))}
    </ol>
  );
}

export function Education() {
  const { t, l } = useI18n();
  return (
    <>
      <section>
        <h2 className={h2}>{t('about.education')}</h2>
        {profile.education.map((e) => (
          <p key={e.school} className="mt-4">
            <strong>{e.school}</strong>
            <span className="block text-sm text-muted-foreground">{l(e.degree)} · {e.period}</span>
          </p>
        ))}
      </section>
      <section>
        <h2 className={h2}>{t('home.skills')}</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {profile.skills.map((g) => (
            <div key={g.group.en}>
              <h3 className={cn(eyebrow, 'mb-2')}>{l(g.group)}</h3>
              <Chips items={g.items} />
            </div>
          ))}
        </div>
      </section>
      <section>
        <h2 className={h2}>{t('home.certs')}</h2>
        <ul className={cn(bullets, 'mt-4')}>
          {profile.certifications.map((c) => <li key={c.name}>{c.name}, {c.issuer} ({c.year})</li>)}
        </ul>
      </section>
    </>
  );
}
