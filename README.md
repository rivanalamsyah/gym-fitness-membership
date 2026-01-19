# Gym Pro - Landing Page Keanggotaan Fitness Premium

## Deskripsi Proyek

Gym Pro adalah landing page modern untuk keanggotaan fitness premium yang dibangun menggunakan teknologi web terkini. Website ini dirancang untuk menarik calon anggota dengan antarmuka yang elegan, animasi yang halus, dan informasi lengkap tentang fasilitas gym, program latihan, dan paket keanggotaan.

## Teknologi yang Digunakan

- **Framework**: Next.js 15 dengan App Router
- **Bahasa Pemrograman**: TypeScript
- **Styling**: Tailwind CSS dengan ShadCN UI components
- **Animasi**: Framer Motion
- **Database**: Prisma ORM
- **Icons**: Lucide React
- **Form Handling**: React Hook Form dengan Zod validation
- **State Management**: Zustand
- **Deployment**: Next.js standalone build

## Fitur Utama

### 🏠 Halaman Utama (Hero)
- Desain hero yang menarik dengan countdown timer untuk promo terbatas
- Statistik gym (5000+ anggota, 50+ trainer, akses 24/7)
- Call-to-action untuk trial gratis dan lihat paket keanggotaan

### 📖 Tentang Kami
- Informasi tentang Gym Pro dan visi misi
- Fitur-fitur unggulan dengan checklist
- Gambar fasilitas gym

### 🏋️ Fasilitas Premium
- Galeri fasilitas dengan deskripsi detail
- Equipment modern dan area latihan khusus

### 📅 Jadwal Kelas
- Jadwal mingguan interaktif untuk berbagai kelas
- Informasi instructor, level kesulitan, dan kapasitas

### 💰 Paket Keanggotaan
- Berbagai pilihan paket dengan harga kompetitif
- Diskon untuk paket tahunan
- Sistem pembayaran terintegrasi

### 🌟 Testimoni Anggota
- Review dan rating dari anggota
- Cerita sukses transformasi

### 👨‍🏫 Trainer Ahli
- Profil trainer bersertifikat
- Spesialisasi dan pengalaman
- Prestasi dan media sosial

### 📞 Kontak
- Informasi kontak lengkap
- Formulir kontak
- Peta lokasi gym

### ❓ FAQ
- Pertanyaan umum tentang gym dan keanggotaan

## Instalasi

1. Clone repository ini:
```bash
git clone <repository-url>
cd gym-pro
```

2. Install dependencies:
```bash
npm install
```

3. Setup database dengan Prisma:
```bash
npm run db:generate
npm run db:push
```

4. Jalankan development server:
```bash
npm run dev
```

Buka [http://localhost:3000](http://localhost:3000) di browser Anda.

## Build untuk Production

```bash
npm run build
npm start
```

## Struktur Proyek

```
gym-pro/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Halaman utama
│   ├── components/
│   │   ├── gym/             # Komponen spesifik gym
│   │   └── ui/              # ShadCN UI components
│   ├── data/                # Data JSON untuk konten
│   ├── hooks/               # Custom React hooks
│   └── lib/                 # Utility functions dan config
├── public/                  # Static assets
├── prisma/                  # Database schema
└── package.json
```

## Skrip yang Tersedia

- `npm run dev` - Jalankan development server
- `npm run build` - Build untuk production
- `npm run start` - Jalankan production server
- `npm run lint` - Jalankan ESLint
- `npm run db:push` - Push schema ke database
- `npm run db:generate` - Generate Prisma client
- `npm run db:migrate` - Jalankan migrasi database

## Kontribusi

Kontribusi sangat diterima! Silakan buat issue atau pull request untuk perbaikan dan fitur baru.

## Lisensi

Proyek ini dibuat dengan ❤️ untuk para pecinta fitness oleh Rivan Alamsyah.

---

*Dibangun dengan Next.js, Tailwind CSS, dan ShadCN UI*