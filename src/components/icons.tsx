import { siGoogle, siGoogleads, siGoogleanalytics, siInstagram, siMeta, siTiktok, siWordpress, siX, type SimpleIcon } from 'simple-icons';
import {
  AudioLines, Briefcase, Calculator, CalendarDays, CalendarHeart, ChartColumn, Clapperboard, Crown, FileText, Headset, Images, LayoutGrid, Mail, Megaphone,
  Mic, Palette, PenLine, Presentation, Scissors, Search, ScrollText, Sparkles, Target, UserRound, Users, Video, type LucideIcon,
} from 'lucide-react';
import { cn } from '@/lib/utils';

/** A brand logo in its own colour; black logos follow the text colour so they stay visible in dark mode. */
export function Brand({ icon, className, mono }: { icon: SimpleIcon; className?: string; mono?: boolean }) {
  const plain = mono || ['000000', '010101'].includes(icon.hex);
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" className={cn('size-4 shrink-0', className)} fill={plain ? 'currentColor' : `#${icon.hex}`}>
      <path d={icon.path} />
    </svg>
  );
}

export const brands = { instagram: siInstagram, tiktok: siTiktok };

const brandFor: Record<string, SimpleIcon> = {
  'Social Media Management': siMeta, 'Instagram Ads': siInstagram, 'Instagram Reels': siInstagram, Instagram: siInstagram, TikTok: siTiktok,
  WordPress: siWordpress, 'Google Workspace': siGoogle, 'Google Trends': siGoogle, 'Keyword Research': siGoogleanalytics, SEO: siGoogleads, Twitter: siX,
  Reels: siInstagram,
};

const lineFor: Record<string, LucideIcon> = {
  'Public Relations': Users, 'Marketing Communication': Megaphone, 'Media Relations': Presentation, 'Press Release': ScrollText, 'Government Relations': Briefcase, 'Creative Writing': PenLine,
  Canva: Palette, 'Video Editing': Scissors, Directing: Clapperboard, 'Content Creation': Sparkles, 'Market Research': Search, 'Content Planning': CalendarDays,
  'Event Planning': CalendarHeart, Copywriting: PenLine, 'Content Writing': FileText, 'Script Writing': ScrollText, 'Voice Acting': Mic, 'Audio Ads': AudioLines,
  'Public Speaking': Presentation, 'Microsoft Office': FileText, 'Customer Service': Headset, 'Complaint Handling': Headset, Leadership: Crown,
  Event: CalendarHeart, Community: Users, Blog: PenLine, Kompasiana: PenLine, 'Instagram DM': Mail, Admin: Calculator, 'Social Media': Megaphone,
  'Reels & TikTok': Video, 'Canva Design': Palette, Events: CalendarHeart,
};

export function SkillIcon({ name, className, mono }: { name: string; className?: string; mono?: boolean }) {
  if (name === 'Instagram Ads' || brandFor[name]) return <Brand icon={brandFor[name]} className={className} mono={mono} />;
  const Icon = lineFor[name] ?? Sparkles;
  return <Icon aria-hidden="true" className={cn('size-4 shrink-0', className)} />;
}

export const categoryIcons: Record<string, LucideIcon> = {
  Video: Clapperboard, Design: Palette, 'Social media': Megaphone, Events: CalendarHeart, 'Content & design': Images, Writing: PenLine, 'Customer service': Headset,
};

export const pageIcons: Record<string, LucideIcon> = {
  work: LayoutGrid, experience: Briefcase, about: UserRound, resume: FileText, contact: Mail,
};

export const statIcons: LucideIcon[] = [Users, Target, ChartColumn, Crown];
