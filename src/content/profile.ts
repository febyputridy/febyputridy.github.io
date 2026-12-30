/** DATA DIRI, diambil dari CV. Setiap teks punya dua versi: en (English) dan id (Indonesia). Nomor HP sengaja tidak dicantumkan. */
import type { L10n } from './types';

const same = (s: string): L10n => ({ en: s, id: s });

export const profile = {
  name: 'Feby Putri Dwi Yulianti',
  shortName: 'Feby',
  photo: 'profile.webp',
  email: 'febyputridy@gmail.com',
  linkedin: 'https://www.linkedin.com/in/febyputridy/',
  website: 'https://sites.google.com/view/portfolionyafebyputri/',
  instagram: 'https://www.instagram.com/febyylnt/',
  available: true,
  availability: {
    en: 'Open to Social Media Manager, Admin, Design and Copywriting roles, remote or freelance',
    id: 'Terbuka untuk posisi Social Media Manager, Admin, Desain, Copywriting, kerja remote dan freelance',
  },
  headline: same('Social Media Specialist · Admin · Designer'),
  alsoRoles: {
    en: ['Social Media Specialist', 'Social Media Manager', 'Admin', 'Canva Designer', 'Video Editor', 'Copywriter', 'Public Relations', 'Marcom', 'Freelancer', 'Remote Worker'],
    id: ['Social Media Specialist', 'Social Media Manager', 'Admin', 'Desainer Canva', 'Editor Video', 'Copywriter', 'Public Relations', 'Marcom', 'Freelancer', 'Remote Worker'],
  } as L10n<string[]>,
  positioning: {
    en: 'I manage social media, write copy, design in Canva, edit short videos and run events, from planning to evaluation.',
    id: 'Saya mengelola media sosial, menulis copy, mendesain di Canva, mengedit video pendek dan menjalankan event, dari perencanaan sampai evaluasi.',
  },
  location: { en: 'Bekasi Regency, Indonesia', id: 'Kabupaten Bekasi, Indonesia' },
  years: '1+',
  about: {
    en: [
      'I am Feby, a Communication Management graduate working in digital marketing and social media, with a public relations background. I love social media and keep up with the latest trends and viral content.',
      'I am driven to build strong and engaged online communities. I have managed social media accounts, campaigns and events from planning to evaluation, and I have a strong interest in branding and marketing events.',
    ],
    id: [
      'Saya Feby, lulusan Manajemen Komunikasi yang berkarya di digital marketing dan media sosial, dengan latar public relations. Saya menyukai dunia media sosial dan selalu mengikuti tren serta konten viral terbaru.',
      'Saya bersemangat membangun komunitas online yang kuat dan aktif. Saya terbiasa mengelola akun media sosial, campaign dan event dari perencanaan sampai evaluasi, serta sangat tertarik pada branding dan marketing event.',
    ],
  } as L10n<string[]>,
  stats: [
    { value: '89%', label: { en: 'Instagram follower growth', id: 'Pertumbuhan followers Instagram' } },
    { value: '85%', label: { en: 'More profile visits from ads', id: 'Kenaikan kunjungan profil dari iklan' } },
    { value: '52%', label: { en: 'Twitter follower growth', id: 'Pertumbuhan followers Twitter' } },
    { value: '3.87', label: { en: 'GPA out of 4.00 (cum laude)', id: 'IPK dari 4.00 (cumlaude)' } },
  ],
  howIWork: [
    { icon: 'search', title: { en: 'Research', id: 'Riset' }, body: { en: 'Follow trends, tools and the market before making ideas.', id: 'Mengikuti tren, tools dan pasar sebelum membuat ide.' } },
    { icon: 'calendar', title: { en: 'Plan', id: 'Rencana' }, body: { en: 'Daily and event content calendars for each platform.', id: 'Kalender konten harian dan event untuk tiap platform.' } },
    { icon: 'message', title: { en: 'Engage', id: 'Interaksi' }, body: { en: 'Answer direct messages and keep the community close.', id: 'Membalas DM dan menjaga kedekatan dengan komunitas.' } },
    { icon: 'chart', title: { en: 'Evaluate', id: 'Evaluasi' }, body: { en: 'Check the results and report them to management.', id: 'Memeriksa hasil dan melaporkannya ke manajemen.' } },
  ] as const,
  interests: {
    en: ['Child development and media', 'Social media promotion'],
    id: ['Ilmu perkembangan anak dan media', 'Promosi media sosial'],
  } as L10n<string[]>,
  skills: [
    { group: { en: 'Social media & marketing', id: 'Media sosial & marketing' }, items: ['Social Media Management', 'Instagram Ads', 'Google Trends', 'Keyword Research', 'Market Research', 'Content Planning', 'Event Planning'] },
    { group: { en: 'Writing & voice', id: 'Menulis & suara' }, items: ['Copywriting', 'Content Writing', 'Script Writing', 'Creative Writing', 'Voice Acting', 'Audio Ads', 'Public Speaking', 'WordPress'] },
    { group: { en: 'PR & communication', id: 'PR & komunikasi' }, items: ['Public Relations', 'Marketing Communication', 'Media Relations', 'Press Release', 'Government Relations'] },
    { group: { en: 'Design & video', id: 'Desain & video' }, items: ['Canva', 'Video Editing', 'Directing', 'Content Creation', 'Instagram Reels', 'TikTok'] },
    { group: { en: 'Administration', id: 'Administrasi' }, items: ['Microsoft Office', 'Google Workspace', 'Customer Service', 'Complaint Handling', 'Leadership'] },
  ],
  certifications: [
    { name: 'Kickstart Digital Marketing', issuer: 'Rakamin Academy', year: 'Sep 2022' },
    { name: 'Fundamentals of Digital Marketing', issuer: 'Google Digital Garage', year: 'Aug 2022' },
    { name: 'Introduction to SEO', issuer: 'RevoU', year: 'Jul 2021' },
    { name: 'Mini Course Digital Marketing', issuer: 'RevoU', year: 'Jun 2021' },
  ],
  education: [
    { school: 'Institut STIAMI', degree: { en: 'Communication Management, GPA 3.87/4.00 (cum laude). Interests: Public Relations, Creative Writing, Marketing Communication', id: 'Manajemen Komunikasi, IPK 3.87/4.00 (cumlaude). Minat studi: Public Relations, Creative Writing, Marketing Communication' }, period: '2018 – 2022' },
  ],
  languages: [] as { name: L10n; level: L10n }[],
};
