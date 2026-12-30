# Portfolio Feby Putri Dwi Yulianti

Social Media Specialist · Admin · Designer. React, Vite, Tailwind. Bahasa: EN (`/`) dan ID (`/id`).

## Menjalankan

| Perintah | Fungsi |
|---|---|
| `npm install` | Sekali di awal |
| `npm run dev` | http://localhost:5181 |
| `npm run resume` | CV PDF tanpa nomor HP ke `public/resume/` (dipakai website) |
| `npm run resume:private` | CV PDF dengan nomor HP ke `SourceBio/cv/` (untuk melamar) |
| `npm run og` | Buat ulang gambar pratinjau link `public/og.png` |
| `npm test` | Test konten, CV dan semua halaman |
| `npm run build` | Hasil di `dist/` |
| `npm run test:e2e` | Test tampilan di browser (jalankan setelah build) |

CV butuh Typst: `winget install Typst.Typst`.

## Struktur

| Folder | Isi |
|---|---|
| `resume/` | Sumber CV (US, Canada, Australia; varian social, pr, admin, designer) |
| `src/content/` | Data diri, pengalaman, karya |
| `src/pages/`, `src/components/` | Tampilan |
| `public/projects/<slug>/screenshots/` | Gambar karya |
| `scripts/` | Build CV, extract ringkasan CV, guardrail nomor HP, prerender |
| `e2e/`, `src/__tests__/` | Test |
| `.github/` | Deploy ke GitHub Pages dan Dependabot |

## Privasi

Repository ini publik. Nomor HP dan file asli CV hanya ada di `SourceBio/`, yang tidak ikut git. `npm run guardrail` menggagalkan build bila nomor HP ada di file teks yang dipublikasikan (gambar tidak diperiksa).

## Mengubah CV

Ubah `resume/resume_us.typ`, lalu samakan `resume_ca.typ` dan `resume_au.typ`. Terjemahan ringkasan ada di `src/content/resume.id.ts`.

## Publikasi

Push ke `main`, lalu di GitHub pilih Settings > Pages > Source = GitHub Actions. Alamatnya https://febyputridy.github.io/ (nama repository harus `febyputridy.github.io`).
