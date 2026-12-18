# Sosiego

Website untuk **Sosiego Coffee**, coffee truck di Plaza Soedieman, Cilacap.

![Tampilan desktop](docs/screenshots/desktop-hero.webp)

|        |                                                |
| ------ | ---------------------------------------------- |
| Peran  | Desainer dan developer (dikerjakan sendiri)    |
| Tahun  | 2026                                           |
| Stack  | React 19, TypeScript, Vite, CSS buatan sendiri |
| Status | Dipakai oleh Sosiego Coffee                    |

## Yang saya kerjakan

Saya mengerjakan semuanya dari awal: tata letak, pemilihan warna dan font, pengolahan foto, sampai kode dan deploy. Tujuannya satu, orang yang lewat di Plaza Soedieman bisa buka situs ini dari HP, lihat menunya, dan langsung tahu harus ke mana.

## Tampilan

|                             Menu                             |                     Pop-up item                     |
| :----------------------------------------------------------: | :-------------------------------------------------: |
| ![Menu dengan thumbnail](docs/screenshots/desktop-menu.webp) | ![Pop-up foto](docs/screenshots/desktop-popup.webp) |

![Tampilan HP: hero, menu, dan galeri](docs/screenshots/mobile.webp)

## Fitur

- **Menu yang gampang dijelajahi.** Ada tab Drinks dan Food & Snack, tiap item punya thumbnail, dan kalau diklik muncul pop-up dengan foto besar dan harga.
- **Dibuat untuk HP dulu.** Di layar kecil menu tampil per kategori, galeri bisa digeser ke samping, dan tampilannya sudah dicek di lebar 360, 390, 768, 1024, 1440, dan 1920 px.
- **Isi yang asli.** Harga diambil dari menu sebenarnya, dan lima testimoni adalah ulasan Google Maps yang dikutip apa adanya.
- **Ringan.** Semua gambar berformat WebP dengan ukuran sesuai tempatnya. Totalnya sekitar 4 MB untuk 78 gambar.
- **Enak dibagikan.** Ada tag Open Graph dan Twitter Card, lengkap dengan gambar pratinjau 1200 × 630 yang saya desain sendiri.
- **Aksesibel.** Animasi scroll mati kalau pengguna mengaktifkan `prefers-reduced-motion`, pop-up memakai elemen `<dialog>` bawaan browser, dan navigasi bisa dipakai dengan keyboard.

## Keputusan dan tantangan

Beberapa keputusan yang paling berpengaruh pada hasil akhir:

|                  | Sebelum        | Sesudah                             |
| ---------------- | -------------- | ----------------------------------- |
| Berat semua foto | 21,9 MB        | sekitar 3,9 MB                      |
| Daftar menu      | sekitar 1,3 MB | sekitar 100 KB (thumbnail terpisah) |
| Selisih tampilan | -              | 0 setelah kode dipecah              |

### 1. Foto terlalu berat untuk pengunjung di jalan

**Masalah.** Pengunjung situs ini kebanyakan membukanya dari HP, sering lewat data seluler. Foto awal totalnya hampir 22 MB, dan daftar menu memuat puluhan foto sekaligus padahal yang tampil cuma kotak kecil.

**Keputusan.** Semua foto saya ubah ke WebP. Untuk daftar menu saya buat thumbnail 46 px sendiri, sekitar 3 KB per gambar. Foto penuh baru diunduh saat pop-up dibuka. Foto tempat yang tadinya buram saya perbesar dulu dengan Real-ESRGAN sebelum dikonversi.

**Hasil.** Total sekitar 3,9 MB untuk 78 gambar, dan daftar menu tidak lagi memuat foto penuh.

### 2. Hero sengaja dibuat minimal

**Masalah.** Saya sempat mencoba beberapa versi hero yang lebih ramai. Hasilnya terasa seperti template, dan tidak ada yang khas Sosiego.

**Keputusan.** Saya kembali ke tata letak awal, lalu menaruh hanya tiga hal di atas foto: headline, satu baris lokasi, dan jam buka. Tanpa ikon, tanpa tombol.

**Hasil.** Foto truknya yang jadi pusat perhatian, dan pengunjung langsung tahu lokasi dan jam bukanya.

### 3. Menu yang nyaman di layar kecil

**Masalah.** Di desktop kategori menu tampil berdampingan. Di HP, susunan yang sama jadi daftar yang sangat panjang dan melelahkan untuk di-scroll.

**Keputusan.** Di layar kecil, kategori diganti chip yang bisa dipilih dan hanya satu kategori yang tampil. Galeri foto juga diubah jadi bisa digeser ke samping.

**Hasil.** Layar HP tidak penuh dengan satu daftar panjang, dan tiap item tetap terbuka lewat pop-up foto.

### 4. Kode dipecah supaya gampang dirawat

**Masalah.** Awalnya semua section, data menu, dan logika animasi ada di satu `App.tsx`. Mengganti satu harga berarti mencari di tengah file yang panjang.

**Keputusan.** Tiap section jadi komponen sendiri, konten dipindah ke `src/data/`, dan logika animasi dikumpulkan di satu hook. Menu dipecah lagi jadi `MenuCard` dan `MenuRow`.

**Hasil.** Ganti harga, jam buka, atau ulasan cukup dengan mengedit file data, tanpa menyentuh komponen. Supaya tampilannya tidak bergeser, saya bandingkan computed style sebelum dan sesudah di tiap breakpoint, dan selisihnya nol.

## Tech stack

- [React 19](https://react.dev) dan [TypeScript](https://www.typescriptlang.org) (strict mode)
- [Vite](https://vite.dev) untuk dev server dan build
- CSS buatan sendiri, dipecah per section
- [Inter](https://rsms.me/inter/) variable font lewat `@fontsource-variable/inter`
- ESLint dan Prettier

Tidak ada library UI atau animasi. Scroll reveal, parallax di foto hero, dan slider testimoni semuanya React dan CSS biasa.

## Struktur proyek

```
src/
├── App.tsx              Menyusun semua section
├── sections/            Hero, About, Menu, Story, Gallery, Reviews, Visit, Footer
├── components/          Navbar, BackToTop, ItemPreview, Icon, Mark
├── data/                menu.ts, testimonials.ts, site.ts
├── hooks/               useMotion (scroll reveal dan parallax hero)
└── styles/              Satu file CSS per section
public/
├── assets/place/        Foto truk dan tempat
├── assets/menu/         Gambar kategori, items/ (foto), items/thumb/ (thumbnail)
└── og-image.jpg         Gambar pratinjau link
```

## Menjalankan di lokal

Butuh [Node.js](https://nodejs.org) versi LTS dan [pnpm](https://pnpm.io).

```bash
pnpm install
pnpm dev        # http://localhost:5173
```

| Perintah            | Fungsi                               |
| ------------------- | ------------------------------------ |
| `pnpm dev`          | Menjalankan dev server               |
| `pnpm build`        | Cek tipe, lalu build ke `dist/`      |
| `pnpm preview`      | Menjalankan hasil build secara lokal |
| `pnpm lint`         | Menjalankan ESLint                   |
| `pnpm format`       | Merapikan kode dengan Prettier       |
| `pnpm format:check` | Mengecek format tanpa mengubah file  |

## Deploy

Situs ini di-deploy di [Vercel](https://vercel.com). Vercel mengenali proyek Vite secara otomatis, jadi pengaturan bawaannya sudah cukup (build command `pnpm build`, output folder `dist`).

Pratinjau link di WhatsApp dan Facebook butuh alamat gambar yang absolut. Karena itu di Vercel saya isi satu environment variable lewat Settings, Environment Variables:

```
VITE_SITE_URL=https://nama-proyek.vercel.app
```

Untuk build di lokal, salin `.env.example` jadi `.env.production` dan isi nilai yang sama.

## Catatan konten

Ulasan di bagian testimoni dikutip dari Google Maps tanpa diubah. Foto tempat diperbesar dengan Real-ESRGAN supaya tidak buram di layar besar. Sosiego tidak punya foto produk, jadi foto menu saya render sendiri dan sudah dikonfirmasi oleh pihak Sosiego. Tampilannya bisa sedikit berbeda dari sajian aslinya. Menu dan harga mengikuti menu Sosiego saat situs ini dibuat.

## Tentang saya

Saya Rizal Nurdianto, desainer dan developer web yang mengerjakan desain dan kodenya sendiri. Sosiego adalah proyek yang saya buat untuk usaha nyata di Cilacap.

- GitHub: https://github.com/rizallnurdianto
- LinkedIn: https://www.linkedin.com/in/rizalnurdianto/
- Email: rizallnurdianto@gmail.com
