# Bayu Sumantri — Portfolio

Portfolio personal berbasis Next.js App Router, React, TypeScript, Tailwind CSS, dan Framer Motion + CSS motion system.

## Menjalankan di Ubuntu / Linux

```bash
unzip bayusumantri-portfolio.zip
cd bayusumantri-portfolio
npm install
npm run dev
```

Buka http://localhost:3000

## Build production

```bash
npm run build
npm start
```

## Deploy ke Vercel

1. Push folder project ini ke repository GitHub.
2. Buka https://vercel.com/new dan import repository tersebut.
3. Framework akan terdeteksi sebagai Next.js.
4. Biarkan Build Command dan Output Directory menggunakan default.
5. Klik Deploy.

Tidak membutuhkan database atau environment variable untuk versi awal ini.

## Bagian yang perlu kamu personalisasi

- `app/page.tsx`: deskripsi, daftar proyek, tautan, dan kontak.
- `app/layout.tsx`: metadata SEO dan domain.
- Ganti tautan GitHub proyek jika repository berubah.
- Tambahkan email profesional atau LinkedIn di bagian kontak jika ingin ditampilkan.

## Stack

- Next.js 15 + React 19
- TypeScript
- Tailwind CSS
- Framer Motion + CSS motion system
- Lucide React


## Motion & responsive
- Animated hero entrance, orbiting rings, floating elements, and technology marquee.
- Hover interactions on project cards, skill cards, and links.
- Sticky translucent navigation and scroll progress indicator.
- Mobile navigation, adaptive grids, and reduced-motion accessibility support.
