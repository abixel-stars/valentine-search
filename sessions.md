# sessions.md: Pages of us (buku anniversary interaktif)

Dibuat 2026-11-29. Proyek ini adalah **perombakan total**: seluruh situs lama (mirip Google Search + halaman Valentine di baliknya) dibuang atas perintah Abi, dan dibangun ulang sebagai buku/flipbook interaktif mengikuti foto referensi "Anniversary template 22 slides". Dokumen produk ada di `PRD_Valentine_Interactive_Book.md`.

## 1. Status

- Belum di-deploy, belum di-push ke GitHub. Menunggu perintah Abi.
- `npm install` dan `vite build` BELUM dijalankan (lingkungan pembuatan tanpa jaringan). Pengujian memakai bundel esbuild + React 19.2.8 + preflight Tailwind di Chromium sungguhan, ditambah uji asap bundel mode produksi. **Jalankan `npm install && npm run build` sebelum deploy.**
- Hasil uji: 146 cek otomatis, semuanya lolos (lihat bagian 6).

## 2. Fakta proyek

- Penerima **Awa**, pengirim **Abi**. Satu-satunya tanggal sumber: anniversary **28-04-2025**. Valentine = 14 Februari. Tidak ada tanggal lain yang boleh ditebak.
- Satu halaman web, tanpa router. Konsep keras dari Abi: **interaktif dan BUKAN landing page**.
- Semua teks, foto, dan titik fokus wajah ada di `src/content.js`. Teks di sana selain nama dan tanggal adalah **naskah bawaan dari asisten** (sapaan umum tanpa klaim peristiwa); Abi sebaiknya menggantinya dengan kata-katanya sendiri.
- Form balasan (halaman 21): `POST /api/wish` JSON `{message}`. Konfirmasi "Harapanmu sudah terkirim." tampil segera dan kegagalan tidak pernah ditampilkan ke Awa; maks 3 percobaan diam-diam, tiap percobaan 12 detik; 422/429 tidak diulang. Endpoint (tidak diubah): maks 1000 karakter, rate limit 5 per menit per IP, tolak origin lintas situs, kirim ke Telegram lewat env `TELEGRAM_BOT_TOKEN` dan `TELEGRAM_CHAT_ID` (isi di dashboard Vercel, jangan di repo).
- `vite.config.js`: `base` default `/` (Vercel). Untuk GitHub Pages sub-path: `VITE_BASE=/nama-repo/ npm run build` (catatan: `/api/wish` tidak ada di GitHub Pages, jadi balasan gagal diam-diam di sana).
- CSP ketat di `vercel.json` dan `index.html` (`style-src 'self'`, tanpa `unsafe-inline`). Gaya dinamis lewat variabel CSS yang di-set React/JS. Tanpa `localStorage`; satu-satunya penyimpanan adalah flag `sessionStorage` untuk hujan hati penutup.
- Foto Awa pribadi. Repo berisi 13 foto WebP hasil olahan tanpa metadata EXIF di `src/assets/awa/`; **foto asli tidak disertakan**. Bila repo atau situs publik, foto ikut publik: pertimbangkan repo privat atau situs berpelindung sandi.

## 3. Yang dikerjakan sesi ini

**Dibuang:** seluruh dunia Google (home, hasil pencarian, autocomplete, halaman rahasia, mesin pencarian), PRD lama, dan semua halaman bergaya landing.

**Aset (dari `File_bahan.zip` dan `foto_awa.zip`), semua lewat `tools/make_assets.py`:**
- Latar elemen dihapus dengan flood-fill dari tepi gambar, sehingga area putih di dalam objek tetap utuh; tepi di-feather dan di-un-premultiply. 21 elemen diproses, 13 dipakai (sisanya tidak masuk bundel). Gambar yang berlatar krem, abu-abu, hitam, atau pola kotak-kotak tertanam ditangani per gambar.
- Jendela tertutup dibolongi dan koordinatnya dicatat di `meta.json`: photostrip merah (3 jendela), layar LCD kamera Canon, dan klip polaroid (2 jendela), supaya foto Awa tampil di balik bingkai.
- Tanggal cetak bawaan stok pada photostrip ("08/06/2026") dihapus dan diganti tanggal anniversary.
- Foto Awa: 13 dari 17 dipilih; kolase 2×2 diambil satu petak; 3 dilewati (filter anjing, pudar, duplikat).
- Font dibundle lokal: TeX Gyre Chorus (huruf tulisan tangan) dan Poppins 300/400/500, subset Latin, WOFF.

**Buku:** mesin flip 3D (`src/book/Book.jsx`, satu variabel `--p` untuk rotasi, bayangan, dan transisi), mode spread dan single, seret/ketuk tepi/keyboard/pager/daftar halaman/zoom/layar penuh, 22 halaman (`src/pages/spread01..11.jsx`), liquid glass di bilah alat, pager, dan daftar halaman, kaca palsu di dalam lembar 3D (sleeve, chip, kolase), koreografi per halaman, kemiringan buku dan latar mengikuti pointer, hitungan hari/chapter/kalender dari tanggal nyata.

## 4. Keputusan desain dan konflik dengan skill

- Referensi dibaca sebagai: panggung ceri tua, halaman krem dan burgundy, judul kaligrafi, hati kecil, locket, kalender dengan jahitan silang, photostrip dalam sleeve, hati foto, piringan, kolase kaca. Judul besar memakai teks referensi (Inggris), isi memakai Indonesia.
- `anti-slop` menolak glassmorphism; Abi meminta liquid glass. Dibuat dengan pagar dari skill itu: tepi 1px berkontras ≥ 3:1 (terukur), fallback solid, teks ≥ 4,5:1 (terukur).
- `motion` membatasi durasi 100-300 ms dan melarang loop dekoratif: chrome mematuhinya. Flip 900 ms, koreografi halaman, dan intro adalah pengecualian sadar. Satu-satunya loop adalah piringan yang berputar ketika Awa memencet putar (digerakkan interaksi). Reduced motion mematikan semuanya.
- `frontend-design`: satu arah visual yang berani (buku scrapbook), huruf bukan default, gerak khas per halaman terkait isi.
- `colour-palette` melarang bayangan keras: bayangan dipakai lembut dan hanya pada elemen gunting/foto (bagian dari tampilan scrapbook), bukan pada permukaan UI.
- `brainstorming` mensyaratkan persetujuan desain sebelum membangun; Abi memberi arahan lengkap dan langsung, jadi asumsi dicatat (bagian 9).
- Tidak dipakai: `animatedwebs-*` dan `superdesign` (butuh konektor/akun/jaringan), `terminal` (tidak ada Desktop Commander), `motion-reel` (membuat video; tidak diminta), `estimate` (CLI `agent-estimate` tidak terpasang; estimasi PERT dihitung manual di PRD).

## 5. Bug yang ditemukan lewat pengujian dan sudah diperbaiki

Foto bertumpuk di alur normal (aturan `.photo{position:relative}` menimpa posisi absolut); kata zigzag "How we met" menumpuk (pembungkus tak berukuran); bunga menutupi kata "Chapter"; halaman 2 tidak bisa diseret (seluruh halaman ditandai `data-no-flip`); zona tepi menutupi tombol dekat tepi (kalender tidak bisa dipakai, terutama di ponsel) sehingga zona dipersempit dan tombol digeser ke dalam; gambar dekoratif menutupi tombol "Putar piringan" di ponsel (semua gambar gunting kini `pointer-events:none`); tombol dalam halaman terlalu kecil di ponsel (ukuran dikompensasi skala); hit-test di setiap kontrol desktop dan ponsel lolos; kolom bergaris form tidak rata; teks petunjuk di atas kaca krem tak terbaca (dipindah ke pager); `book.css` sempat terhapus karena kesalahan skrip dan ditulis ulang.

## 6. Pengujian

Tiga suite Playwright di Chromium, disertakan di `tools/qa/` (jalur Chromium, esbuild, dan React di sana khusus lingkungan pembuatan; sesuaikan bila dijalankan di tempat lain):
- **A (38):** struktur 22 halaman berlabel, font lokal, pengumuman layar baca, inert, pager, zona tepi, seret (maju/batal/mundur), keyboard, daftar halaman (fokus, jebakan Tab, Escape), zoom, tanpa permintaan lintas-asal, mode ponsel (22 daun, tanpa scroll horizontal, tombol chrome ≥ 44 px).
- **B (32):** kalender (1 April 2025 = Selasa, hati di 28, Februari menandai 14, hitungan hari = selisih tanggal), chapter dan cincin, kata zigzag tersebar, profil, kolase, ledakan hati, photostrip (3 foto di dalam bingkai), daftar I love, polaroid diseret tanpa membalik halaman, piringan dan tonearm, form balasan (sukses, kirim ganda, gagal jaringan, jaringan macet dengan jam palsu), hujan hati sekali per sesi, "Baca dari awal".
- **C (76):** hit-test tiap kontrol di 11 spread desktop dan 22 halaman ponsel, semua gambar termuat, DOM < 4000, tanpa localStorage, reduced motion, **kontras berbasis piksel** untuk 32 elemen teks utama (halaman krem, burgundy, kolase kaca, chip, pager, ikon bilah alat), tidak ada overflow horizontal di ponsel.

## 7. Belum terverifikasi / risiko

- `vite build`, `npm audit`, Lighthouse belum dijalankan.
- Hanya Chromium. Safari/Firefox belum: bias cairan hanya Chromium; `@property`, `sin()` di `calc()`, `color-mix`, dan properti `translate`/`rotate` individual perlu browser modern.
- Performa di ponsel nyata belum diukur (belasan layer berputar 3D, blur di kolase).
- Pengiriman ke Telegram belum diuji nyata (butuh env Vercel).
- Fullscreen hanya diperiksa keberadaan tombolnya (headless tidak mensimulasikan layar penuh).
- Lisensi font: TeX Gyre Chorus (GUST Font License) dan Poppins (SIL OFL) boleh didistribusikan; sertakan catatan lisensi bila repo dipublikasikan.
- Abi belum punya foto di buku; halaman 7 memakai tokoh tanda tanya sebagai penanda jujur.

## 8. Yang menunggu Abi

Meninjau dan mengganti naskah bawaan di `src/content.js` (surat, "kamu dan aku", 10 butir I love, paragraf lagu, ajakan balasan, penutup); mengisi `profileFields` (Abi dan Awa) bila mau menampilkan profil; mengisi `songs.list` (judul, penyanyi, dan `src` audio di `public/audio/`) bila mau lagu sungguhan; foto Abi bila ingin menggantikan tokoh tanda tanya; env Telegram di Vercel; keputusan repo privat atau publik.

## 9. Asumsi

1. Judul halaman besar mengikuti teks referensi (Inggris: Pages of us, I love you, Our favorite songs, dst.) sedangkan isi dan keterangan berbahasa Indonesia.
2. "Liquid glass dynamic" saya artikan: kaca UI dengan kilau mengikuti pointer dan bias cairan, plus kaca palsu di dalam halaman; "UI animation play full" sebagai koreografi penuh tiap halaman pada kunjungan pertama dan interaksi di hampir setiap halaman.
3. Halaman yang di referensi memuat profil dan cerita pribadi (hobi, pertemuan pertama, kencan pertama) saya ganti dengan versi netral yang tidak mengklaim fakta (misalnya "Little frames" untuk photostrip, bukan "Our first date").
4. Form balasan dipertahankan dari versi sebelumnya sebagai halaman interaktif terakhir.

## 10. Aturan kerja

- Jangan deploy atau push tanpa perintah Abi.
- Jangan mengarang fakta, tanggal, atau foto. Naskah bawaan harus dikenali sebagai bawaan.
- Kegagalan form balasan tidak pernah ditampilkan ke Awa.
- Setiap perubahan diuji di browser sungguhan; jangan klaim berhasil dari membaca kode saja.
- Foto asli Awa tidak masuk repo.
- Lampirkan `sessions.md` terbaru beserta SHA-256 di akhir tiap sesi.

## 11. Log

### 2026-11-29: Perombakan total ke buku interaktif

- Perintah Abi: hapus Google dan seluruh konsep lama, bangun ulang sebagai web interaktif BUKAN landing page mengikuti foto referensi, pakai bahan baru dan foto Awa, animasi halus, liquid glass dinamis, animasi UI penuh, ubah PRD total, rombak total.
- Dikerjakan: seluruh bagian 3. Proyek baru `valentine-book` (folder lama `valentine-search` tidak lagi dipakai).
- Tidak disentuh: `api/wish.js`, `vercel.json`, `.env.example`, `.gitignore`.
- Hasil uji: 146/146 lolos (bagian 6). `vite build` belum dijalankan (bagian 1).
- Tidak di-deploy, tidak di-push.

### 2026-12-01: Hapus repo lama, ganti buku, deploy GitHub Pages (Joko)

- Perintah Abi (22:08 WIB): repo GitHub valentine hapus aja, gantiin ke yang baru (zip ini), deploy langsung kasih linknya.
- Repo lama `abixel-stars/valentine-search` (situs Google-search) DIHAPUS via API (204), lalu dibuat ulang dengan nama sama dan diisi penuh proyek ini. Source commit `12ba49eaca7556f20a764bef5caff4e2ae2c7577` (129 file, hanya abixel-stars).
- `.env.example` DIHAPUS dari tree sebelum push (isinya placeholder saja, tanpa secret) dan baris `!.env.example` dihapus dari `.gitignore`, sesuai perintah Abi sebelumnya. Verifikasi: `.env.example` 404 di main. Tidak ada secret di repo (token/chat id hanya nama env var di `api/wish.js`).
- Build Vite ASLI dijalankan: `npm install` + `VITE_BASE=/valentine-search/ npm run build`, 0 error, selesai 3.77 dtk (bundle JS 277.45 kB, CSS 52.07 kB, base path `/valentine-search/` benar).
- Deploy: dist ke branch `gh-pages` commit `2f92edf212773eb72114df216516c86d7dbe741e` (38 file). Pages aktif. LIVE terverifikasi HTTP 200: https://abixel-stars.github.io/valentine-search/ (judul "Pages of us", kalender April 2025, 22 halaman, foto Awa termuat).
- Batasan sama seperti sebelumnya: di GitHub Pages `/api/wish` tidak jalan, jadi balasan di halaman 21 gagal diam-diam (tanpa pesan gagal ke Awa) dan TIDAK sampai ke Telegram. Pengiriman ke Telegram hanya aktif bila deploy ke Vercel dengan env `TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`, perlu perintah Abi + token.
- Zip sumber: `valentine-book.zip`, SHA-256 `c4b7ef2100341dec0e19739f93c02df11a244c8ddce0f5a6a4a100fa1072647d`.

### 2026-12-02: Transformasi dari buku/flipbook ke web editorial interaktif native (v3.0)

- Perintah Abi: web tidak boleh sepenuhnya berbentuk buku; pertahankan isi 22 halaman (teks, foto, dan interaksi), sajikan dalam bentuk web yang terasa native di desktop dan mobile dengan tata letak, animasi, dan tekstur baru yang berkarakter, lanjutkan PRD v2.0 lalu perbarui PRD ke step berikutnya.
- Dikerjakan:
  - Mengganti mesin flipbook (`src/book/*`, `src/styles/book.css`, `src/styles/pages*.css`) dengan shell web native (`src/shell/SiteShell.jsx`, `TopNav.jsx`, `ChapterMenu.jsx`, `SectionWrap.jsx`, `Loader.jsx`) yang mendukung scroll alami, scroll-spy 11 bagian, dialog daftar bagian dengan jebakan fokus, dan rail navigasi cepat di desktop lebar.
  - Merombak 22 momen (`src/pages/spread01.jsx`–`spread11.jsx`, `src/pages/index.jsx`) ke tata letak responsif CSS Grid/Flexbox dan tipografi fluid `clamp()` (`src/styles/sections.css`, `src/styles/sections-b.css`), termasuk kolase kaca panoramik di `Ch10`, adaptasi pita renda/gingham horizontal di ponsel (`P09`), konstelasi persentase (`P06`), papan seret polaroid terukur (`P14`), dan pembungkus penutup responsif (`P22`).
  - Memperbarui animasi dengan `useInView` (`IntersectionObserver`) di `src/lib/motion.js` dan tekstur berlapis di `src/styles/textures.css` (kertas kapas berlinen, beludru burgundy diagonal, matboard gelap, washi tape, sulaman, sobekan kertas) serta memperbarui `src/styles/base.css`, `src/styles/glass.css`, `src/App.jsx`, `src/main.jsx`, `index.html`.
  - Memperbarui `PRD_Valentine_Interactive_Book.md` ke Versi 3.0 beserta langkah berikutnya.
- Tidak disentuh: `src/content.js`, `api/wish.js`, `vercel.json`, dan seluruh foto/aset. Tidak melakukan commit atau push.
- Verifikasi build: `VITE_BASE=/valentine-search/ npm run build` selesai dengan 0 error (94 modul; CSS 60.65 kB, JS 277.69 kB).
- Belum dijalankan di sesi ini: skrip QA browser Playwright (`tools/qa/` masih menargetkan selector flipbook v2.0 dan perlu diperbarui pada step berikutnya).
