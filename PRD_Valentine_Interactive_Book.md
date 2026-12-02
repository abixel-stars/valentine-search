# PRD: Pages of us (web editorial interaktif anniversary)

Versi 3.0, 2026-12-02. Melanjutkan PRD v2.0 (2026-11-29). Atas perintah Abi, bentuk penyajian diubah dari **buku/flipbook 3D berkanvas tetap** menjadi **web editorial interaktif yang terasa native di desktop dan mobile**, dengan tata letak, animasi, dan tekstur yang diperbarui. Seluruh isi 22 momen, fakta, tanggal, nama, foto, dan interaksi tetap dipertahankan.

## 1. Ringkasan

Satu pengalaman web editorial interaktif dari Abi untuk Awa, meneruskan seluruh materi visual dan emosional referensi "Anniversary template 22 slides" dalam format situs web responsif native: hero sampul dengan locket, kanvas hati interaktif, kalender, ring progres chapter, peta awal cerita, profil Abi & Awa, kolase renda/gingham, surat bertepi sobek, persamaan "Kamu dan aku", photostrip dalam sleeve kaca, daftar "I love…", papan polaroid yang bisa diseret, galeri matboard gelap, hati foto interaktif, pemutar piringan hitam, kolase kaca panoramik, formulir balasan, dan penutup dengan hitungan hari.

Nama: **Pages of us**. Penerima: **Awa**. Pengirim: **Abi**. Satu-satunya tanggal sumber: anniversary **28-04-2025**. Valentine = **14 Februari**.

## 2. Perubahan pada Langkah Ini (v2.0 → v3.0)

| Aspek | Sebelumnya (v2.0) | Pembaruan Saat Ini (v3.0) |
| --- | --- | --- |
| Bentuk penyajian | Flipbook 3D (`src/book/Book.jsx`) dengan kanvas tetap 560×790 yang diskalakan `transform: scale()` | Web editorial native (`src/shell/SiteShell.jsx`) dengan alur gulir vertikal alami dalam 11 bagian terstruktur (`Ch01`–`Ch11`) yang memuat seluruh 22 momen |
| Navigasi & chrome | Pager bawah, tepi ketuk 56 px, seret lipat halaman, zoom pan | Sticky Liquid Glass `TopNav` (judul, pill bagian aktif, progres gulir, tombol langkah bagian, fullscreen), dialog `ChapterMenu` (11 bagian), dan rail titik cepat di desktop lebar (`>= 1280px`) |
| Responsif desktop & mobile | Satu kanvas 560×790 diperkecil di ponsel dan ditampilkan sebagai spread kaku di desktop | Grid & Flexbox responsif (`clamp()`, breakpoint `960px`/`860px`/`820px`/`640px`): komposisi dua kolom asimetris & kolase kaca panoramik di desktop; susunan ulang natural di ponsel (pita gingham horizontal di `P09`, tata ulang kartu polaroid `P14`, penutup & kalender tanpa terpotong) |
| Animasi | Flip daun CSS `--p` dan timer 4200 ms `PageShell` | Koreografi berbasis `IntersectionObserver` (`useInView`) lewat `SectionWrap` (terputar halus sekali saat masuk viewport lalu menetap dengan `has-played`), paralaks pointer halus, glare kaca, dan spring reveal |
| Tekstur | Noise tipis tunggal dan latar panggung polos | Sistem permukaan berlapis (`src/styles/textures.css`): kertas kapas berlinen (`surface-paper`), beludru burgundy diagonal (`surface-cherry`), matboard espresso (`surface-dark`), selotip washi (`washi-tape`), sulaman silang, tepi kertas sobek, dan Liquid Glass |

## 3. Tujuan dan non-tujuan

| Tujuan | Ukuran berhasil |
| --- | --- |
| Terasa seperti situs web interaktif native, bukan buku | Alur gulir alami, tanpa flipbook 3D, tanpa skala kanvas kaku, navigasi sticky glass + lompat bagian |
| Terasa native di desktop dan mobile | Layout adaptif per bagian di layar laptop/desktop dan ponsel (`>= 360px`), target sentuh nyaman, tanpa overflow horizontal |
| Mempertahankan 100% isi & interaksi 22 halaman | Semua teks di `src/content.js`, 13 foto Awa, 13 cutout, 4 huruf ransom, dan seluruh interaksi tetap berfungsi penuh |
| Tata letak, animasi, dan tekstur berkarakter | Permukaan kertas/beludru/matboard berlapis, washi tape, torehan kertas, animasi scroll halus, dan Liquid Glass |
| Aksesibilitas & privasi terjaga | Keyboard penuh, fokus terlihat, `aria-live`, reduced motion, CSP ketat tanpa `unsafe-inline` |

Non-tujuan: flipbook 3D paksa; akun/login; menyimpan data pengunjung di luar `sessionStorage` flag hujan hati; audio karangan; lebih dari satu penerima.

## 4. Pengguna dan alur

Pengguna tunggal: Awa, di ponsel atau laptop. Alur: buka tautan → hero sampul dengan locket muncul → gulir alami atau lompat lewat menu bagian / rail → berinteraksi di tiap momen (ketuk hati, kalender, tanda `=`, daftar "I love…", seret polaroid, putar piringan) → tulis balasan di "Giliranmu" (terkirim ke Abi lewat `/api/wish`) → penutup dengan hitungan hari dan tombol "Baca dari awal" (gulir halus kembali ke atas).

## 5. Arah desain & tekstur

**Palet**: panggung ceri tua `#5a0a11` → `#240307`; kertas krem `#f8f3ea` / `#f2e8d7`; burgundy `#6b1d29` → `#480e18`; cokelat tua `#2a0f11` → `#1a0709`; merah hati `#b3202c`; rose `#e9b8bd`. Tinta `#2b1114`.

**Tipografi**: **TeX Gyre Chorus** (kaligrafi chancery) untuk judul dan kata ekspresif dengan skala fluid `clamp()`; **Poppins** 300/400/500 untuk teks isi. Keduanya dibundle lokal (WOFF subset Latin).

**Tekstur**:
- `.surface-paper`: gradien kertas hangat + tenunan linen halus + serat SVG fractal noise.
- `.surface-cherry`: beludru burgundy bertekstur diagonal halus + noise `soft-light`.
- `.surface-dark`: matboard espresso gelap + pola hati tipis.
- Properti scrapbook: `.washi-tape`, `.stitch-band`, `.stitch-frame`, `.torn`, kertas bergaris buku tulis, dan panel `.glass` dengan `#lg-refract` di Chromium.

**Motion**: chrome memakai token 100/150/200/300 ms (`ease-out` / `ease-in`); momen berorkestra memakai `IntersectionObserver` (`useInView`) dengan spring easing (`--ease-spring`) dan hanya memutar koreografi penuh pada kemunculan pertama (`has-played`). `prefers-reduced-motion: reduce` langsung menampilkan keadaan final tanpa gerak.

## 6. Arsitektur

React 19 + Vite 6 + Tailwind 4 (`@import "tailwindcss"`), tanpa router, tanpa library animasi tambahan. Satu fungsi serverless `api/wish.js` (tidak diubah).

- **Shell web** (`src/shell/`): `SiteShell.jsx` (scroll-spy 11 bagian, smooth scroll, rail desktop, kontrol penuh keyboard), `TopNav.jsx` (bilah atas Liquid Glass + progres gulir), `ChapterMenu.jsx` (dialog kaca dengan jebakan Tab dan Escape), `SectionWrap.jsx` (pembungkus 22 momen berbasis `useInView`), dan `Loader.jsx`.
- **Bagian & momen** (`src/pages/spread01.jsx`–`spread11.jsx`, `src/pages/index.jsx`): 11 komponen bagian (`Ch01`–`Ch11`) yang memetakan 22 momen (`P01`–`P22`) ke grid/fleks responsif, termasuk penggabungan kolase kaca panoramik (`Ch10`).
- **Gaya modular** (`src/styles/`): `base.css`, `glass.css`, `textures.css`, `shell.css`, `sections.css`, `sections-b.css`.
- **Konten terpusat**: `src/content.js` dipertahankan utuh.
- **Aset**: `src/assets.js` & `tools/make_assets.py` dipertahankan utuh.

## 7. Daftar 22 Momen dalam 11 Bagian

| Bagian | Momen | Isi | Interaksi dan animasi |
| --- | --- | --- | --- |
| 1. Sampul | 1–2 | Hero "The day of Anniversary" + locket dua hati + tanggal; kanvas "I love you." + stiker LOVE | Locket berayun mengikuti pointer & terbuka saat hover; ketuk area "I love you." memunculkan hati melayang |
| 2. Pages of us | 3–4 | Bingkai jahitan, pita gingham, tulip; kalender bulanan Apr 2025–Des 2027 | Judul tertulis halus; navigasi bulan, hati di 28 April, tanda 14 Feb, hitung naik jumlah hari |
| 3. Chapter & awal cerita | 5–6 | "2nd Chapter", tulip, cincin progres; 7 kata zigzag + polaroid clips | Cincin tergambar + hitung mundur hari; garis SVG zigzag tergambar menghubungkan kata |
| 4. Abi & Awa | 7–8 | Huruf potong `abi` & `awa`, starburst, tokoh tanda tanya, foto lengkung Awa | Muncul bertahap; foto lengkung Awa miring saat hover |
| 5. Surat anniversary | 9–10 | Kolase 3 foto + lajur renda & gingham (adaptif horizontal di ponsel); surat bertepi sobek | Foto naik bertahap; garis bawah tangan tergambar pada kata kunci |
| 6. Kamu dan aku | 11–12 | Persamaan foto + hati = LOVE + kamera Canon LCD; photostrip merah dalam sleeve akrilik | Ketuk `=` meledakkan hati; glare sleeve mengikuti pointer |
| 7. I love… & Bagian terbaik | 13–14 | Tiga hati foto + 10 butir daftar; papan polaroid "You're the best part" (5 foto) | Sorot/ketuk butir membuat hati berdenyut & meletup; 5 polaroid bisa diseret & ditumpuk di papan |
| 8. Tiga foto & Cinta dalam hidupku | 15–16 | Galeri matboard gelap 3 foto; hati foto besar "You're the love of my life." | Foto naik bertahap; ketuk hati besar memicu ledakan 14 hati |
| 9. Lagu-lagu kita | 17–18 | Piringan hitam + tonearm + 5 slot daftar lagu; paragraf drop-cap + burung + Leica | Ketuk piringan atau tombol putar: piringan berputar & tonearm turun (tersinkron) |
| 10. Yang terakhir | 19–20 | Kolase kaca panoramik: 8 foto latar blur, streak cahaya, 4 polaroid tajam, "Kamu akan jadi yang terakhir" | Paralaks pointer pada latar & glare kaca; polaroid terangkat saat hover |
| 11. Giliranmu & Penutup | 21–22 | Form balasan buku tulis bergaris; penutup "Happy Anniversary Awa" + 2 kartu statistik + tombol kembali | Kirim `/api/wish` (3 percobaan diam-diam) + merpati terbang; hujan hati sekali per sesi + gulir ke atas |

## 8. Persyaratan fungsional & non-fungsional

- **FR1–FR8 (diperbarui untuk web native)**:
  - **FR1**: Tata letak otomatis beradaptasi antara komposisi multi-kolom desktop dan alur vertikal mobile tanpa skala kanvas tetap.
  - **FR2**: Navigasi lewat gulir alami, sticky `TopNav` (prev/next bagian), dialog `ChapterMenu`, dan rail titik desktop.
  - **FR3**: Papan polaroid (`P14`) hanya menangkap gestur seret pada kartu (`.drag-card`), sehingga gulir halaman di luar kartu tetap lancar di ponsel.
  - **FR4–FR6**: Perhitungan tanggal dari `28-04-2025`, pengiriman `/api/wish` (maks 3 percobaan diam-diam, batas 12 detik, tanpa pesan gagal, cegah kirim ganda), dan kontrol audio piringan tetap identik dengan v2.0.
- **NFR**: `VITE_BASE=/valentine-search/ npm run build` bersih (0 error, 94 modul). CSP ketat (`style-src 'self'`), tanpa `localStorage`, foto WebP tanpa EXIF.

## 9. Langkah Berikutnya (Rencana v3.1 / v4.0)

1. **Pembaruan QA otomatis di browser nyata (Desktop & Mobile)**: perbarui `tools/qa/` untuk menguji arsitektur `SiteShell` baru — verifikasi scroll-spy, `ChapterMenu` (Tab trap & Escape), `IntersectionObserver` reveal, nol overflow horizontal di viewport `360px` & `1280px`, seret polaroid di `.best-board`, interaksi tiap momen (1–22), serta uji kontras berbasis piksel di atas tekstur baru.
2. **Personalisasi konten oleh Abi (`src/content.js`)**: peninjauan & penggantian naskah bawaan asisten (surat, cerita "kamu dan aku", 10 butir, paragraf lagu, ajakan balasan, penutup), pengisian opsional `profileFields`, daftar lagu/audio di `public/audio/`, dan foto Abi bila tersedia.
3. **Verifikasi deploy & endpoint `/api/wish`**: uji pengiriman nyata ke Telegram lewat deploy Vercel dengan env `TELEGRAM_BOT_TOKEN` & `TELEGRAM_CHAT_ID` (atau rilis `dist/` ke hosting pilihan Abi saat diperintahkan).
