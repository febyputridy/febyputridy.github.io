import { createContext, useContext, useEffect } from 'react';
import { useI18n } from '@/i18n';
import { profile } from '@/content/profile';

export interface HeadData {
  lang: string;
  title: string;
  description: string;
}

/** Collects the head data during pre-rendering (see entry-server.tsx). */
export const HeadCtx = createContext<{ data?: HeadData } | null>(null);

export function Seo({ title, description }: { title?: string; description: string }) {
  const { lang, l } = useI18n();
  const full = `${title ? `${title} | ` : ''}${profile.name} | ${l(profile.headline)}`;
  const collector = useContext(HeadCtx);
  if (collector) collector.data = { lang, title: full, description };
  useEffect(() => {
    document.title = full;
    document.querySelector('meta[name="description"]')?.setAttribute('content', description);
  }, [full, description]);
  return null;
}
