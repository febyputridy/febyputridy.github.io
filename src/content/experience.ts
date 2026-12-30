/** PENGALAMAN dan ORGANISASI, diambil dari CV. */
import type { L10n } from './types';

export interface Role {
  role: L10n;
  company: string;
  period: L10n;
  bullets: L10n<string[]>;
}

export const experience: Role[] = [
  {
    role: { en: 'Digital Marketing', id: 'Digital Marketing' },
    company: 'PT TTS Mitra Abadi',
    period: { en: 'Aug 2023 – Apr 2025', id: 'Agu 2023 – Apr 2025' },
    bullets: {
      en: [
        'Developed and carried out the social media strategy by following trends, tools and best practices.',
        'Created and managed content: feed, reels, articles, podcasts and YouTube videos.',
        'Planned daily and event content calendars for each platform.',
        'Wrote articles for the company website blog.',
        'Designed leaflets and posters in Canva for marketing campaigns.',
        'Answered customer questions through direct messages.',
        'Helped run offline marketing campaigns, especially events.',
      ],
      id: [
        'Menyusun dan menjalankan strategi media sosial dengan mengikuti tren, tools dan praktik terbaik.',
        'Membuat dan mengelola konten: feed, reels, artikel, podcast dan video YouTube.',
        'Menyusun kalender konten harian dan event untuk tiap platform.',
        'Menulis artikel untuk blog website perusahaan.',
        'Mendesain leaflet dan poster di Canva untuk campaign marketing.',
        'Menjawab pertanyaan pelanggan lewat DM.',
        'Membantu pelaksanaan campaign marketing offline, terutama event.',
      ],
    },
  },
  {
    role: { en: 'Supervisor Customer Relations', id: 'Supervisor Customer Relations' },
    company: 'Yogya Group, Depok',
    period: { en: 'Dec 2022 – Jun 2023', id: 'Des 2022 – Jun 2023' },
    bullets: {
      en: [
        'Supervised and evaluated team members against work targets.',
        'Handled escalated customer issues; service friendliness score 3.22 out of 4 (Mar–Apr 2023).',
        'Planned and ran community events, reaching 100% of the participant target for the morning exercise event.',
        'Coordinated with suppliers to reach 100% of the target attendance for a factory visit.',
        'Produced Instagram Reels and TikTok videos from planning to evaluation.',
        'Optimised Instagram Ads for 85% more profile visits.',
        'Wrote scripts and recorded in-store audio ads.',
      ],
      id: [
        'Mengawasi dan mengevaluasi anggota tim terhadap target kerja.',
        'Menangani keluhan pelanggan yang dieskalasi; skor keramahan layanan 3,22 dari 4 (Mar–Apr 2023).',
        'Merencanakan dan menjalankan event komunitas, mencapai 100% target peserta senam pagi.',
        'Berkoordinasi dengan supplier hingga 100% target peserta factory visit terpenuhi.',
        'Memproduksi video Instagram Reels dan TikTok dari perencanaan sampai evaluasi.',
        'Mengoptimalkan Instagram Ads hingga kunjungan profil naik 85%.',
        'Menulis naskah dan merekam iklan audio di toko.',
      ],
    },
  },
  {
    role: { en: 'Marketing Public Relations (Intern)', id: 'Marketing Public Relations (Magang)' },
    company: 'PT Pilihanmu Indonesia Jaya (WFH)',
    period: { en: 'Aug 2021 – Feb 2022', id: 'Agu 2021 – Feb 2022' },
    bullets: {
      en: [
        'Ran public relations, media relations and promotion for the #KenaliDiri campaign.',
        'Grew Instagram followers by 89% and Twitter followers by 52%.',
        'Planned, ran and evaluated online events that brought qualified leads.',
        'Prepared event budgets and reported to management.',
        'Wrote and sent press releases.',
      ],
      id: [
        'Menjalankan public relations, media relations dan promosi untuk campaign #KenaliDiri.',
        'Menaikkan followers Instagram 89% dan Twitter 52%.',
        'Merencanakan, menjalankan dan mengevaluasi event online yang menghasilkan calon pelanggan potensial.',
        'Menyusun anggaran event dan melaporkannya ke manajemen.',
        'Menulis dan menyebarkan press release.',
      ],
    },
  },
];

export const organizations: Role[] = [
  {
    role: { en: 'Vice Chair', id: 'Wakil Ketua' },
    company: 'Jembatan Mimpi, Bogor',
    period: { en: 'Jan 2019 – Jan 2022', id: 'Jan 2019 – Jan 2022' },
    bullets: {
      en: ['Managed and ran work programs together with the General Chair.', 'Led several programs as chief executive.', 'Liaised with the Youth and Sports office of Bogor Regency.'],
      id: ['Mengelola dan menjalankan program kerja bersama Ketua Umum.', 'Memimpin beberapa program sebagai ketua pelaksana.', 'Menjadi penghubung dengan Dinas Pemuda dan Olahraga Kabupaten Bogor.'],
    },
  },
];
