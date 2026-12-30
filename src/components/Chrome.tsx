import { useEffect, useState } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { ArrowUp, Mail, Menu, Moon, Sun } from 'lucide-react';
import { Link, NavLink } from '@/components/TransitionLink';
import { LinkedinIcon } from '@/components/BrandIcons';
import { Brand, brands, pageIcons } from '@/components/icons';
import { Button } from '@/components/ui/button';
import { Sheet, SheetClose, SheetContent, SheetDescription, SheetHeader, SheetTitle, SheetTrigger } from '@/components/ui/sheet';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';
import { container } from '@/lib/ui';
import { cn } from '@/lib/utils';

function ThemeToggle() {
  const { t } = useI18n();
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.classList.contains('dark')), []);
  const toggle = () => {
    document.documentElement.classList.toggle('dark', !dark);
    try {
      localStorage.setItem('theme', !dark ? 'dark' : 'light');
    } catch {
      /* storage may be unavailable */
    }
    setDark(!dark);
  };
  return (
    <Button type="button" variant="outline" size="icon" className="size-10 sm:size-9" onClick={toggle} aria-label={t('theme.toggle')} title={t('theme.toggle')}>
      {dark ? <Sun /> : <Moon />}
    </Button>
  );
}

export function Layout() {
  const { t, l, path, lang, switchPath, otherLang } = useI18n();
  const { pathname } = useLocation();
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    document.documentElement.lang = lang;
  }, [pathname, lang]);
  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 20);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  const links = ['work', 'experience', 'about', 'resume', 'contact'].map((k) => [`/${k}`, t(`nav.${k}`), pageIcons[k]] as const);

  return (
    <div className="flex min-h-screen flex-col">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground">
        {t('nav.skip')}
      </a>
      <header className={cn('site-header sticky top-0 z-40 w-full border-b transition-colors duration-300', scrolled ? 'border-border bg-background/80 backdrop-blur-md' : 'border-transparent')}>
        <div className={cn(container, 'flex h-16 items-center justify-between gap-4')}>
          <Link to={path('/')} className="flex items-center gap-2 font-display text-xl font-extrabold">
            <span aria-hidden="true" className="brand-gradient grid size-8 place-items-center rounded-xl text-base text-white">{profile.shortName[0]}</span>
            {profile.shortName}
          </Link>
          <nav className="hidden items-center gap-1 md:flex" aria-label="Primary">
            {links.map(([to, label, Icon]) => (
              <NavLink key={to} to={path(to)} className={({ isActive }) => cn('inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm transition-colors hover:text-foreground', isActive ? 'bg-foreground font-medium !text-background' : 'text-muted-foreground')}>
                <Icon className="size-3.5" aria-hidden="true" />
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <Button asChild variant="outline" size="icon" className="size-10 text-xs font-bold sm:size-9">
              <Link to={switchPath} hrefLang={otherLang} aria-label={t('lang.switchLabel')} title={t('lang.switchLabel')}>
                {otherLang.toUpperCase()}
              </Link>
            </Button>
            <ThemeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button type="button" variant="outline" size="icon" className="size-10 md:hidden" aria-label={t('nav.menu')}>
                  <Menu />
                </Button>
              </SheetTrigger>
              <SheetContent closeLabel={t('nav.close')}>
                <SheetHeader>
                  <SheetTitle>{t('nav.menu')}</SheetTitle>
                  <SheetDescription className="sr-only">{profile.name}</SheetDescription>
                </SheetHeader>
                <nav className="flex flex-col gap-1 px-4" aria-label="Mobile">
                  {links.map(([to, label, Icon]) => (
                    <SheetClose asChild key={to}>
                      <NavLink to={path(to)} className="flex items-center gap-3 rounded-md px-3 py-2.5 text-muted-foreground hover:bg-accent aria-[current=page]:bg-accent aria-[current=page]:text-foreground">
                        <Icon className="size-4" aria-hidden="true" />
                        {label}
                      </NavLink>
                    </SheetClose>
                  ))}
                </nav>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <main id="main" className="flex-1">
        <Outlet />
      </main>

      <footer className="relative mt-8 overflow-hidden">
        <div aria-hidden="true" className="h-px bg-[linear-gradient(to_right,transparent,var(--primary),transparent)] opacity-60" />
        <div className={cn(container, 'flex flex-col gap-6 py-12 lg:flex-row lg:items-end lg:justify-between')}>
          <div>
            <p className="text-2xl font-extrabold tracking-tight">{profile.name}</p>
            <p className="mt-1 font-medium text-primary">{l(profile.headline)}</p>
          </div>
          <nav aria-label={t('footer.links')} className="flex flex-wrap items-center gap-5 text-sm">
            <a className="link-underline" href={profile.website} target="_blank" rel="noopener noreferrer">{t('contact.website')}</a>
            <a className="link-underline inline-flex items-center gap-1.5" href={profile.linkedin} target="_blank" rel="noopener noreferrer">
              <LinkedinIcon className="size-4" aria-hidden="true" />
              LinkedIn
            </a>
            <a className="link-underline inline-flex items-center gap-1.5" href={profile.instagram} target="_blank" rel="noopener noreferrer">
              <Brand icon={brands.instagram} />
              Instagram
            </a>
            <a className="link-underline inline-flex items-center gap-1.5" href={`mailto:${profile.email}`}>
              <Mail className="size-4" aria-hidden="true" />
              Email
            </a>
            <Button type="button" variant="outline" size="sm" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
              <ArrowUp aria-hidden="true" />
              {t('footer.top')}
            </Button>
          </nav>
        </div>
      </footer>
    </div>
  );
}
