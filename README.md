# Web Portfolio — Muhamad Ramadika Ardiansyah

Website portfolio pribadi yang dibangun menggunakan **Vue 3**, **Vue Router 4**, dan **Tailwind CSS 3**, di-deploy melalui Vercel.

## Fitur Utama

- **Home** — Hero interaktif dengan animasi *typewriter*, tombol download CV, dan *stats/highlight strip* ringkas.
- **About** — Profil singkat, kartu **Education** (ITENAS Bandung, Cumlaude), timeline **Experience** (Work Experience & Organization), serta daftar **Tech Stack & Tools**.
- **Projects Showcase** — Filter kategori interaktif (`All`, `AI & Data`, `Web`, `Mobile`), spotlight proyek unggulan (Skripsi EEG), grid *bento* asimetris, dan modal detail proyek.
- **Certificates** — Daftar sertifikasi dan tautan verifikasi kredensial.
- **Contact** — Email langsung dengan tombol *Copy Email*, LinkedIn, GitHub, WhatsApp, dan Instagram.
- **Responsive Navigation** — Navbar desktop & menu *dropdown* mobile, footer ringkas, serta tombol *Back to Top*.

## Menjalankan Proyek secara Lokal

```bash
# Install dependencies
npm install

# Jalankan mode development
npm run serve

# Lint kode
npm run lint

# Build untuk produksi
npm run build
```

## Struktur Utama

```text
public/
├── CV M.RAMADIKA.pdf      # File resume untuk tombol Download Resume
├── index.html             # Metadata SEO & Open Graph
└── img/                   # Foto profil, thumbnail proyek, logo experience, & sertifikat

src/
├── App.vue                # Layout global, header responsif, footer, & back-to-top
├── router/index.js        # Konfigurasi routing
├── components/
│   ├── ResumeButton.vue   # Tombol unduh CV
│   └── TypeWriter.vue     # Efek mengetik peran di Home
└── views/
    ├── HomeView.vue
    ├── AboutView.vue
    ├── PortfolioView.vue
    ├── CertificateView.vue
    └── ContactView.vue
```
