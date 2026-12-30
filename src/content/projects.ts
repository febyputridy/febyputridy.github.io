/** KARYA / CAMPAIGN, disusun dari CV. Tambah screenshot: taruh di public/work/ lalu isi `images`. */
import type { L10n } from './types';

export interface Project {
  slug: string;
  category: L10n;
  title: L10n;
  summary: L10n;
  role: L10n;
  period: string;
  platforms: string[];
  result: { value: string; label: L10n };
  /** Either a case study (problem, actions, outcome) or a short intro. */
  intro?: L10n;
  problem?: L10n;
  actions?: L10n<string[]>;
  outcome?: L10n;
  images: string[];
  featured: boolean;
  videos?: Video[];
  events?: { title: string; image: string; results: L10n<string[]> }[];
  links?: { title: string; url?: string; image?: string; group?: L10n }[];
  story?: { title: L10n; parts: { label: L10n; text: L10n }[] };
}

export interface Video {
  title: string;
  platform: 'Instagram' | 'TikTok';
  url: string;
  image: string;
  stats: { plays: number; likes: number; comments: number; shares: number; saved?: number };
  scope: string[];
}

const social = { en: 'Social media', id: 'Media sosial' };
const pressReleases = { en: 'Press releases', id: 'Press release' };
const blogArticles = { en: 'Blog articles', id: 'Artikel blog' };

const full = ['Planning', 'Directing', 'On camera', 'Copywriting', 'Editing'];
const ig = (id: string) => `https://www.instagram.com/reel/${id}/`;
const videos: Video[] = [
  { title: 'Resep mudah nori tabur', platform: 'TikTok', url: 'https://vt.tiktok.com/ZSAAjUSao/', image: 'projects/video-content/screenshots/video-2.webp', stats: { plays: 39000, likes: 624, comments: 22, shares: 119, saved: 469 }, scope: full },
  { title: 'Banchan tauge', platform: 'TikTok', url: 'https://vt.tiktok.com/ZSAAj6FVp/', image: 'projects/video-content/screenshots/video-6.webp', stats: { plays: 16800, likes: 147, comments: 2, shares: 22, saved: 157 }, scope: full },
  { title: 'Makan Korean grill', platform: 'Instagram', url: ig('CskdeBmtZmd'), image: 'projects/video-content/screenshots/video-3.webp', stats: { plays: 4272, likes: 117, comments: 4, shares: 22, saved: 3 }, scope: full },
  { title: 'Style ideas ala Yogya Depok', platform: 'Instagram', url: ig('CrfJ_RGJDhF'), image: 'projects/video-content/screenshots/video-1.webp', stats: { plays: 3163, likes: 75, comments: 7, shares: 1, saved: 0 }, scope: ['Planning', 'Copywriting', 'Editing'] },
  { title: 'Diskon telur member Yogya', platform: 'Instagram', url: ig('CsassAyOLL_'), image: 'projects/video-content/screenshots/video-5.webp', stats: { plays: 2193, likes: 87, comments: 9, shares: 2, saved: 3 }, scope: ['Planning', 'Directing', 'On camera', 'Copywriting'] },
  { title: 'Review mie', platform: 'Instagram', url: ig('CtqZcZ2xcMb'), image: 'projects/video-content/screenshots/video-7.webp', stats: { plays: 1973, likes: 49, comments: 3, shares: 11, saved: 6 }, scope: full },
  { title: 'Exciting games', platform: 'Instagram', url: ig('C9yobfdBzGc'), image: 'projects/video-content/screenshots/video-4.webp', stats: { plays: 1659, likes: 30, comments: 0, shares: 2, saved: 0 }, scope: ['Planning', 'Directing', 'Copywriting', 'Editing'] },
];

export const projects: Project[] = [
  {
    slug: 'video-content',
    category: { en: 'Video', id: 'Video' },
    title: { en: 'Short video content', id: 'Konten video pendek' },
    summary: { en: 'Reels and TikTok videos, planned, shot and edited, with their insights.', id: 'Video Reels dan TikTok yang direncanakan, direkam dan diedit, lengkap dengan insight.' },
    role: { en: 'Content creator', id: 'Content creator' },
    period: '2023 – 2024',
    platforms: ['TikTok', 'Instagram'],
    result: { value: '69K+', label: { en: 'plays from 7 videos', id: 'kali diputar dari 7 video' } },
    problem: { en: 'Introduce products, recipes and promotions in a format people watch.', id: 'Mengenalkan produk, resep dan promo dalam format yang ditonton orang.' },
    actions: { en: ['Planning and directing.', 'Copywriting.', 'Performing on camera.', 'Editing.'], id: ['Perencanaan dan pengarahan.', 'Copywriting.', 'Tampil di depan kamera.', 'Editing.'] },
    outcome: { en: 'The best video reached 39,000 plays, 624 likes and 469 saves on TikTok.', id: 'Video terbaik mencapai 39.000 kali diputar, 624 likes dan 469 kali disimpan di TikTok.' },
    images: [],
    videos,
    featured: true,
  },
  {
    slug: 'graphic-design',
    category: { en: 'Design', id: 'Desain' },
    title: { en: 'Graphic design in Canva', id: 'Desain grafis di Canva' },
    summary: { en: 'E-money card designs for an exhibition and organic Instagram content.', id: 'Desain kartu e-money untuk pameran dan konten organik Instagram.' },
    role: { en: 'Designer', id: 'Desainer' },
    period: '2023 – 2025',
    platforms: ['Canva', 'Instagram'],
    result: { value: '15', label: { en: 'selected designs', id: 'desain pilihan' } },
    problem: { en: 'Visuals were needed for an exhibition, following the principal brand brief, and for daily Instagram content.', id: 'Dibutuhkan visual untuk pameran sesuai brief dari brand principal, serta untuk konten Instagram harian.' },
    actions: { en: ['Designed Flazz e-money cards from the brand brief.', 'Made product knowledge, event leaflet and trivia posts.'], id: ['Mendesain kartu e-money Flazz sesuai brief brand.', 'Membuat konten product knowledge, leaflet event dan trivia.'] },
    outcome: { en: 'Ready-to-publish designs for print and social media.', id: 'Desain siap terbit untuk cetak dan media sosial.' },
    images: ['projects/graphic-design/screenshots/design-1.webp', 'projects/graphic-design/screenshots/design-2.webp', 'projects/graphic-design/screenshots/design-3.webp', 'projects/graphic-design/screenshots/design-4.webp', 'projects/graphic-design/screenshots/design-5.webp', 'projects/graphic-design/screenshots/design-6.webp', 'projects/graphic-design/screenshots/design-7.webp', 'projects/graphic-design/screenshots/design-8.webp', 'projects/graphic-design/screenshots/design-9.webp', 'projects/graphic-design/screenshots/design-10.webp', 'projects/graphic-design/screenshots/design-11.webp', 'projects/graphic-design/screenshots/design-12.webp', 'projects/graphic-design/screenshots/design-14.webp', 'projects/graphic-design/screenshots/design-15.webp', 'projects/graphic-design/screenshots/design-16.webp'],
    featured: true,
  },
  {
    slug: 'kenalidiri',
    category: social,
    title: { en: '#KenaliDiri campaign', id: 'Campaign #KenaliDiri' },
    summary: { en: 'Awareness campaign for an edu-tech start-up, through social media and online events.', id: 'Campaign awareness untuk start-up edu-tech lewat media sosial dan event online.' },
    role: { en: 'Marketing Public Relations (Intern)', id: 'Marketing Public Relations (Magang)' },
    period: '2021 – 2022',
    platforms: ['Instagram', 'Twitter'],
    result: { value: '89%', label: { en: 'Instagram follower growth', id: 'Pertumbuhan followers Instagram' } },
    problem: { en: 'Raise awareness of a start-up that helps students find their interests and talents.', id: 'Meningkatkan awareness start-up yang membantu pelajar mengenali minat dan bakat.' },
    actions: {
      en: ['Set up PR, media relations and promotion strategies.', 'Created and published content.', 'Planned and ran online events with a budget.', 'Wrote and sent press releases.'],
      id: ['Menyusun strategi PR, media relations dan promosi.', 'Membuat dan menerbitkan konten.', 'Merencanakan dan menjalankan event online beserta anggarannya.', 'Menulis dan menyebarkan press release.'],
    },
    outcome: { en: 'Instagram followers up 89% and Twitter followers up 52%, with qualified leads from the events.', id: 'Followers Instagram naik 89% dan Twitter 52%, serta ada calon pelanggan potensial dari event.' },
    images: [],
    featured: true,
    events: [
      {
        title: 'Mengenali Gaya Komunikasi Guru dengan Siswa Sesuai Kepribadian',
        image: 'projects/kenalidiri/screenshots/event-1.webp',
        results: { en: ['Leads: 116 (target 100)', 'Attendees: 199 (target 50)', 'New followers: 211 (target 50)'], id: ['Leads: 116 (target 100)', 'Peserta: 199 (target 50)', 'Followers baru: 211 (target 50)'] },
      },
      {
        title: 'Zona Kendi: Zona Kenali Diri',
        image: 'projects/kenalidiri/screenshots/event-2.webp',
        results: { en: ['Leads: 242 (target 300)', 'Attendees: 160 (target 100)', 'New followers: 324 (target 200)'], id: ['Leads: 242 (target 300)', 'Peserta: 160 (target 100)', 'Followers baru: 324 (target 200)'] },
      },
    ],
  },
  {
    slug: 'yogya-ads-video',
    category: social,
    title: { en: 'Instagram Ads and short video at Yogya Group', id: 'Instagram Ads dan video pendek di Yogya Group' },
    summary: { en: 'Ads and Reels/TikTok videos to raise brand awareness for a retail store.', id: 'Iklan serta video Reels/TikTok untuk menaikkan brand awareness toko ritel.' },
    role: { en: 'Supervisor Customer Relations', id: 'Supervisor Customer Relations' },
    period: '2022 – 2023',
    platforms: ['Instagram', 'TikTok'],
    result: { value: '85%', label: { en: 'more profile visits', id: 'kenaikan kunjungan profil' } },
    problem: { en: 'Make the store and its new tenants and products better known.', id: 'Membuat toko beserta tenant dan produk barunya lebih dikenal.' },
    actions: {
      en: ['Planned, produced and evaluated video content.', 'Optimised Instagram Ads.', 'Wrote scripts and recorded in-store audio ads.'],
      id: ['Merencanakan, memproduksi dan mengevaluasi konten video.', 'Mengoptimalkan Instagram Ads.', 'Menulis naskah dan merekam iklan audio di toko.'],
    },
    outcome: { en: '85% more Instagram profile visits.', id: 'Kunjungan profil Instagram naik 85%.' },
    images: ['projects/video-content/screenshots/video-1.webp', 'projects/video-content/screenshots/video-5.webp', 'projects/video-content/screenshots/video-7.webp'],
    featured: true,
    links: [{ title: 'Audio ads / voice acting (YouTube)', url: 'https://www.youtube.com/watch?v=0khdJn7PpUw' }],
  },
  {
    slug: 'senam-pagi',
    category: { en: 'Events', id: 'Event' },
    title: { en: '"Senam pagi" community and events', id: 'Komunitas dan event senam pagi' },
    summary: { en: 'A morning exercise community to build loyal customer relationships.', id: 'Komunitas senam pagi untuk membangun hubungan pelanggan yang loyal.' },
    role: { en: 'Supervisor Customer Relations', id: 'Supervisor Customer Relations' },
    period: '2022 – 2023',
    platforms: ['Event', 'Community'],
    result: { value: '100%', label: { en: 'of participant target', id: 'target peserta tercapai' } },
    problem: { en: 'Drive sales and keep customers coming back through community events.', id: 'Mendorong penjualan dan membuat pelanggan kembali lewat event komunitas.' },
    actions: {
      en: ['Planned, ran and evaluated community events.', 'Developed and looked after the community.'],
      id: ['Merencanakan, menjalankan dan mengevaluasi event komunitas.', 'Membangun dan merawat komunitas.'],
    },
    outcome: { en: 'The participant target was fully reached.', id: 'Target peserta tercapai penuh.' },
    images: [],
    featured: true,
  },
  {
    slug: 'tts-content',
    category: { en: 'Content & design', id: 'Konten & desain' },
    title: { en: 'Multi-format content for F&B brands', id: 'Konten multi-format untuk brand F&B' },
    summary: { en: 'Social media, blog, video and Canva designs for an F&B import company.', id: 'Media sosial, blog, video dan desain Canva untuk perusahaan impor F&B.' },
    role: { en: 'Digital Marketing', id: 'Digital Marketing' },
    period: '2023 – 2025',
    platforms: ['Canva', 'Reels', 'Blog'],
    result: { value: '5', label: { en: 'content formats managed', id: 'format konten dikelola' } },
    problem: { en: 'Keep the company present and consistent online.', id: 'Menjaga kehadiran online perusahaan tetap aktif dan konsisten.' },
    actions: {
      en: ['Planned content calendars for each platform.', 'Produced feed posts, reels, articles, podcasts and YouTube videos.', 'Designed leaflets and posters in Canva.', 'Answered customers by direct message.'],
      id: ['Menyusun kalender konten tiap platform.', 'Memproduksi feed, reels, artikel, podcast dan video YouTube.', 'Mendesain leaflet dan poster di Canva.', 'Membalas pelanggan lewat DM.'],
    },
    outcome: { en: 'A steady content flow that supported brand awareness and audience engagement.', id: 'Aliran konten yang rutin untuk mendukung brand awareness dan engagement.' },
    images: ['projects/graphic-design/screenshots/design-5.webp', 'projects/graphic-design/screenshots/design-15.webp', 'projects/graphic-design/screenshots/design-16.webp'],
    featured: true,
  },
  {
    slug: 'writing',
    category: { en: 'Writing', id: 'Tulisan' },
    title: { en: 'Writing portfolio', id: 'Portfolio tulisan' },
    summary: { en: 'Press releases and blog articles.', id: 'Press release dan artikel blog.' },
    role: { en: 'Content writer', id: 'Penulis konten' },
    period: '2021 – 2025',
    platforms: ['Kompasiana', 'Blog'],
    result: { value: '7', label: { en: 'selected pieces', id: 'tulisan pilihan' } },
    intro: {
      en: 'I write press releases for events and blog articles about food, drinks and the F&B business.',
      id: 'Saya menulis press release untuk event serta artikel blog tentang makanan, minuman dan bisnis F&B.',
    },
    images: [],
    featured: false,
    links: [
      { group: pressReleases, title: 'Dedikasi untuk Guru, Pilih Jurusan Mengadakan Webinar Khusus Tenaga Pendidik', url: 'https://www.kompasiana.com/febyputri7901/619cabdfc26b770fc44db732/dedikasi-untuk-guru-pilih-jurusan-mengadakan-webinar-khusus-tenaga-pendidik' },
      { group: pressReleases, title: 'Bantu Siswa Mengenal Diri dan Jurusan Kuliah, Pilih Jurusan Mengadakan Webinar Zona Kendi', url: 'https://www.kompasiana.com/febyputri7901/61a4d15b8ab1f106d9115f53/bantu-siswa-mengenal-diri-dan-jurusan-kuliah-pilih-jurusan-mengadakan-webinar-zona-kendi' },
      { group: blogArticles, title: 'Grab and Go: Konsep Bisnis Coffee yang Laris di Kota-kota' },
      { group: blogArticles, title: 'Importir FMCG TTS Mitra Abadi Turut Meramaikan Kembali Food Hospitality Indonesia 2024' },
      { group: blogArticles, title: 'TTS Mitra Abadi Berpartisipasi dalam SIAL Interfood 2023' },
      { group: blogArticles, title: '5 Alasan Kenapa Kamu Harus Mulai Bisnis F&B' },
      { group: blogArticles, title: 'Mu Kratha, Barbecue dan Hot Pot Ala Thailand' },
    ],
  },
  {
    slug: 'customer-service',
    category: { en: 'Customer service', id: 'Layanan pelanggan' },
    title: { en: 'Customer relations at Yogya Department Store', id: 'Customer relations di Yogya Department Store' },
    summary: { en: 'Front-line service, complaint handling and coordination with the store teams.', id: 'Layanan langsung, penanganan komplain dan koordinasi dengan tim toko.' },
    role: { en: 'Supervisor Customer Relations', id: 'Supervisor Customer Relations' },
    period: '2022 – 2023',
    platforms: ['Customer service', 'Instagram DM'],
    result: { value: '3.22/4', label: { en: 'service friendliness score', id: 'skor keramahan layanan' } },
    problem: { en: 'Help visitors and solve complaints quickly, keeping their trust.', id: 'Membantu pengunjung dan menyelesaikan komplain dengan cepat tanpa kehilangan kepercayaan.' },
    actions: {
      en: ['Welcomed and helped 50+ visitors a day.', 'Resolved complaints, lost-and-found cases and incidents.', 'Coordinated with security, tenant managers and maintenance.', 'Linked visitors and management.'],
      id: ['Menyambut dan membantu 50+ pengunjung per hari.', 'Menyelesaikan komplain, barang hilang dan kejadian di toko.', 'Berkoordinasi dengan security, tenant manager dan maintenance.', 'Menjadi penghubung pengunjung dan manajemen.'],
    },
    outcome: { en: 'Friendliness score of 3.22 out of 4 on the Consumer Satisfaction Index (Mar–Apr 2023).', id: 'Skor keramahan 3,22 dari 4 pada Consumer Satisfaction Index (Mar–Apr 2023).' },
    images: [],
    featured: false,
    story: {
      title: { en: 'Case study: an expired product complaint', id: 'Studi kasus: komplain produk kedaluwarsa' },
      parts: [
        { label: { en: 'Situation', id: 'Situasi' }, text: { en: 'A customer sent an Instagram DM: their child had already eaten a chocolate product that turned out to be expired.', id: 'Pelanggan mengirim DM Instagram: anaknya sudah memakan produk cokelat yang ternyata kedaluwarsa.' } },
        { label: { en: 'Action', id: 'Tindakan' }, text: { en: 'I verified the transaction, escalated to management and got approval for a home visit. With the merchandiser I apologised in person, gave a full refund and a fruit basket, and offered to cover medical and lab costs.', id: 'Saya memverifikasi transaksi, meneruskan ke manajemen dan mendapat izin berkunjung. Bersama merchandiser saya meminta maaf langsung, mengembalikan uang penuh, memberi parsel buah, dan menawarkan menanggung biaya dokter serta lab.' } },
        { label: { en: 'Result', id: 'Hasil' }, text: { en: 'The customer accepted the apology, shared a positive review on Instagram Stories and stayed loyal.', id: 'Pelanggan menerima permintaan maaf, membagikan ulasan positif di Instagram Stories dan tetap menjadi pelanggan.' } },
      ],
    },
  },
];
