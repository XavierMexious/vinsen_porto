# website-portfolio

Portfolio pribadi **Vinsensius Adrian Wijaya**, dwibahasa (ID/EN). Dibuat dengan Next.js 15 (App Router),
React 19, dan Tailwind CSS 3, bertema pixel art + Tetris. Di hero ada permainan Tetris sungguhan yang
dimainkan bot, lengkap dengan T-spin.

## Yang dibutuhkan

| Alat | Versi | Keterangan |
|---|---|---|
| Node.js | 20 atau lebih baru (LTS) | <https://nodejs.org>. Cek dengan `node --version` |
| npm | ikut Node.js | cek dengan `npm --version` |
| Git | bebas | hanya untuk mengunduh project |
| Internet | | dipakai saat `npm install` dan saat pertama kali `dev`/`build`, karena font (Press Start 2P dan Geist) diunduh dari Google Fonts lewat `next/font` |

Tidak perlu database, API key, atau file `.env`.

## Menjalankan di komputer sendiri

```bash
git clone https://github.com/XavierMexious/vinsen_porto.git
cd vinsen_porto
npm install
npm run dev
```

Buka <http://localhost:3000>. Setiap file yang disimpan langsung tampil di browser.

Kalau port 3000 sudah dipakai program lain: `npm run dev -- -p 3001`, lalu buka <http://localhost:3001>.

## Perintah

| Perintah | Fungsi |
|---|---|
| `npm run dev` | server pengembangan (hot reload) di port 3000 |
| `npm run build` | membuat versi produksi di folder `.next` |
| `npm run start` | menjalankan hasil `build` (jalankan `build` dulu) |

Jangan menjalankan `npm run build` saat `npm run dev` masih hidup. Keduanya memakai folder `.next` yang sama.
Matikan server dev dulu dengan `Ctrl+C`.

## File yang tidak ikut repo (isi sendiri)

Website tetap jalan tanpa file-file ini, hanya ada bagian yang kosong:

| File | Fungsi | Kalau tidak ada |
|---|---|---|
| `public/images/profile/photo.jpg` | foto profil | muncul kotak berisi inisial |
| `public/images/cv/cv-network-infrastructure.pdf` | file CV | tombol "Unduh CV" membuka halaman 404. Untuk menyembunyikannya, isi `contact.cvHref` dengan `""` di `src/dictionaries/id.json` dan `en.json` |
| `contact.github` di kedua JSON | username GitHub | masih `{{isi username github}}`, barisnya otomatis tersembunyi |

Folder `assets_ignore/` di-git-ignore (dokumen kerja pribadi). Kalau project diunduh dari GitHub, folder itu memang tidak ada,
dan itu tidak mengganggu apa pun.

## Mengubah isi

Semua teks ada di dua file yang harus selalu sama strukturnya:

- `src/dictionaries/id.json` (Bahasa Indonesia)
- `src/dictionaries/en.json` (Bahasa Inggris)

Aturan singkat:

- Pakai tanda kutip ganda dan jangan ada koma di elemen terakhir (JSON harus valid).
- Path gambar selalu mulai dengan `/images/...` (artinya `public/images/...`).
- Menambah proyek jaringan: tambahkan satu objek di `projectsNetwork.items` pada **kedua** file, dengan `slug` yang sama.
  Halamannya otomatis ada di `/network/<slug>`.
- Menambah proyek aplikasi: sama, di `projectsDev.items`, halaman di `/projects/<slug>`.
- Screenshot proyek ditaruh di `public/images/network/` atau `public/images/developer/`, lalu dirujuk dari `gallery`.
  Kalau `src` dikosongkan, tampil kotak "Foto menyusul".

## Mengubah tampilan

- Warna, font, spasi: `src/styles/tokens.css`. Jangan menulis warna langsung di komponen.
- Aturan gaya lengkap: `design.md`.
- Bentuk tombol, kartu, tag: `src/components/ui/`.
- Ingin judul tidak memakai font pixel? Di `tokens.css` ubah `--font-display` menjadi `var(--font-body)`.
- Perilaku bot Tetris di hero: `src/utils/tetris/bot.js` (konstanta `SLOT_*`, `TSPIN_BONUS`, `BEAM`).

## Struktur folder

```
src/
├─ app/           routing: layout.js, page.js (urutan section), projects/[slug], network/[slug]
├─ components/
│  ├─ ui/         potongan tampilan umum (Button, TagList, PageSection, Gallery, ...)
│  ├─ layout/     Header, Footer, pilihan bahasa
│  ├─ home/       Hero (+ latar Tetris), About, Skills, Experience, Contact
│  ├─ developer/  proyek aplikasi (kartu + halaman detail)
│  └─ network/    proyek jaringan (kartu + halaman detail)
├─ providers/     LanguageProvider (ganti bahasa ID/EN)
├─ services/      content.js: satu-satunya pintu ke file JSON teks
├─ utils/         fungsi bantu; utils/tetris/ = mesin dan bot permainan
├─ styles/        tokens.css (warna, font, spasi)
└─ dictionaries/  id.json, en.json (semua teks)
public/images/    foto, screenshot, CV
design.md         aturan gaya visual
```

## Masalah umum

| Gejala | Penyebab / solusi |
|---|---|
| `node` atau `npm` tidak dikenali | Node.js belum terpasang atau terminal belum dibuka ulang setelah instalasi |
| `Cannot find module ...` | belum `npm install`, atau folder `node_modules` rusak: hapus lalu `npm install` lagi |
| Error `EADDRINUSE` / port 3000 dipakai | pakai port lain: `npm run dev -- -p 3001` |
| Tampilan aneh setelah ganti branch | hentikan server, hapus folder `.next`, jalankan `npm run dev` lagi |
| Font judul tidak pixel / gagal diunduh | butuh internet saat pertama kali; website tetap jalan dengan font cadangan |
| Peringatan "hydration" di konsol | biasanya dari ekstensi browser (mis. Grammarly) yang menambah atribut ke `<body>`; coba di jendela tanpa ekstensi |
| Halaman `/projects/...` atau `/network/...` 404 | `slug` di `id.json` belum ada, atau JSON salah tulis (koma berlebih, kutip hilang) |

## Deploy (opsional)

Project ini standar Next.js, jadi bisa langsung di-deploy ke Vercel: impor repo GitHub, biarkan pengaturan bawaan
(Framework: Next.js, Build: `npm run build`), lalu Deploy. Tidak ada variabel lingkungan yang perlu diisi.
