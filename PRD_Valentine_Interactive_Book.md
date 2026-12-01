# PRD: Pages of us (buku anniversary interaktif)

Versi 2.0, 2026-11-29. Menggantikan seluruh PRD sebelumnya. Konsep lama (situs mirip Google Search dengan halaman Valentine di baliknya) **dibuang total** atas perintah Abi. Tidak ada lagi halaman Google, pencarian, hasil pencarian, atau halaman rahasia.

## 1. Ringkasan

Satu web interaktif berbentuk **buku/flipbook anniversary** dari Abi untuk Awa, mengikuti referensi "Anniversary template 22 slides" yang dikirim Abi: spread dua halaman, kertas krem dan halaman burgundy, huruf tulisan tangan, hati kecil bertebaran, locket, kalender, photostrip dalam sleeve plastik, hati foto, piringan hitam, dan kolase kaca di akhir.

**Catatan keras dari Abi: web ini interaktif dan BUKAN landing page.** Artinya: tidak ada satu halaman gulir panjang dengan hero dan seksi. Yang ada adalah buku yang dibalik (ketuk tepi, seret, panah, keyboard, daftar halaman), dan hampir setiap halaman punya interaksi sendiri.

Nama: **Pages of us**. Penerima: **Awa**. Pengirim: **Abi**. Satu-satunya tanggal sumber: anniversary **28-04-2025**.

## 2. Tujuan dan non-tujuan

| Tujuan | Ukuran berhasil |
| --- | --- |
| Awa merasa membuka buku miliknya, bukan situs | 22 halaman, balik halaman 3D, tiap spread punya momen sendiri |
| Mengikuti referensi sedekat mungkin | Palet, tipografi, bentuk halaman, dan 10 spread referensi punya padanan di buku |
| Animasi halus dan UI berinteraksi penuh | Flip 3D dengan bayangan, koreografi tiap halaman, seret/ketuk/hover di tiap halaman |
| Liquid glass dinamis | Kaca di bilah alat, pager, daftar halaman; kilau mengikuti pointer; bias cairan di Chromium; sleeve dan kolase dari kaca palsu di dalam lembar 3D |
| Semua orang bisa memakainya | Keyboard penuh, pembaca layar, reduced motion, kontras terukur, target sentuh |

Non-tujuan: landing page; akun/login; menyimpan data pengunjung; audio karangan; lebih dari satu penerima.

## 3. Pengguna dan alur

Pengguna tunggal: Awa, di ponsel (utama) atau laptop. Alur: buka tautan → buku muncul (sampul) → balik halaman satu per satu, atau lompat lewat daftar halaman → bermain dengan tiap halaman (kalender, polaroid, piringan) → menulis balasan di halaman 21 (terkirim ke Abi lewat `/api/wish`) → penutup, bisa "Baca dari awal". Puncak emosi: sampul + locket (pembuka), hati foto (halaman 16), kolase kaca (19-20); akhir tenang: penutup dengan hitungan hari.

## 4. Arah desain

**Palet** (dibaca dari referensi): panggung ceri tua `#5a0a11` → `#2e0408`; kertas krem `#f8f3ea`; burgundy `#6b1d29`; cokelat tua `#2a0f11`; merah hati `#b3202c`; rose `#e9b8bd`. Tinta `#2b1114`.

**Tipografi**: huruf tulisan tangan **TeX Gyre Chorus** (kaligrafi chancery) untuk judul dan kata besar; **Poppins** 300/400/500 untuk teks, sama seperti teks kecil di referensi. Keduanya dibundle lokal (WOFF subset Latin), tanpa permintaan jaringan eksternal.

**Satuan desain**: setiap halaman 560 × 790 (rasio ≈ 5:7 seperti referensi). Seluruh isi ditulis dalam satuan itu lalu diskalakan, sehingga tata letak sama persis di layar apa pun.

**Liquid glass**: panel translusen + blur + saturasi, tepi 1px krem 58% (kontras ≥ 3:1), rim specular, kilau mengikuti pointer, bias cairan (`feDisplacementMap`) untuk kaca kecil di Chromium, fallback solid. Di dalam lembar yang berputar 3D, `backdrop-filter` tidak andal, jadi sleeve photostrip, chip hitungan hari, dan kolase memakai kaca palsu (gradasi, rim, goresan kilau, blur dari salinan foto).

**Motion**: chrome (tombol, dialog, daftar halaman) memakai token 100/150/200/300 ms, ease-out masuk, ease-in keluar. Momen berorkestra (flip halaman 900 ms, koreografi halaman, intro buku) memakai token `--scene-*` sebagai pengecualian yang tercatat. Koreografi halaman diputar penuh pada kunjungan pertama; sesudahnya halaman tampil final (tidak berkedip saat dibalik kembali). Animasi hanya transform/opacity kecuali elemen data (cincin, garis).

## 5. Arsitektur

React 19 + Vite 6 + Tailwind 4 (hanya `preflight`), tanpa router, tanpa library animasi, tanpa dependensi baru. Satu fungsi serverless `api/wish.js` (tidak diubah).

- **Mesin buku** (`src/book/Book.jsx`): halaman dikanonikan sebagai indeks halaman. Mode **spread** (dua halaman) dipakai bila skala spread ≥ 0,58 (halaman ≥ ±325 px), selain itu mode **single** (satu halaman, ponsel). Daun (leaf) berengsel di punggung buku; satu variabel CSS `--p` (0..1, `@property`) menggerakkan rotasi, bayangan (`sin()`), dan transisi. Seret memasang `--p` langsung ke DOM tanpa render ulang React. Perpindahan beberapa halaman membalik daun berurutan (jeda 70 ms, maks 5).
- **Input**: ketuk tepi (zona 56 px, tidak menutupi kontrol), seret (mouse dan sentuh, ambang 30%), panah/PageUp/PageDown/Home/End, tombol pager, daftar halaman, zoom (pan mengikuti pointer), layar penuh.
- **Aksesibilitas struktural**: tiap halaman `role=group` berlabel; halaman yang tidak terlihat `inert`; pengumuman `aria-live` saat halaman berganti; dialog daftar halaman dengan jebakan Tab dan Escape; semua gambar dekoratif beralt kosong, foto bermakna beralt deskriptif.
- **Konten terpusat**: `src/content.js` memuat semua teks, tanggal, foto, dan titik fokus wajah. Kolom opsional tidak ditampilkan bila kosong.
- **Aset**: `tools/make_assets.py` (cutout latar, jendela bingkai, foto Awa, font).

## 6. Halaman per halaman (22 halaman = 11 spread)

| # | Halaman | Isi | Interaksi dan animasi |
| --- | --- | --- | --- |
| 1 | Sampul | "The day of Anniversary", locket dua hati (foto Awa + hati lukis), tanggal | Locket jatuh dan berayun mengikuti pointer; tulisan tertulis |
| 2 | I love you | Kalimat besar, stiker LOVE | Ketuk di mana saja: hati-hati kecil melayang |
| 3 | Pages of us | Judul, bingkai jahitan, pita gingham, tulip | Judul tertulis kata demi kata |
| 4 | Kalender | Kalender bulanan, hati di 28 April, tanda 14 Februari | Navigasi bulan Apr 2025–Des 2027, sel muncul berurutan, hati meletup, hitungan hari naik |
| 5 | Chapter | "2nd Chapter" (dihitung dari tanggal), tulip, cincin progres | Cincin tergambar, hari menuju chapter berikutnya naik |
| 6 | Awal cerita | Kata zigzag tersambung garis, dua polaroid berklip | Garis tergambar, kata muncul berurutan |
| 7 | Abi | Huruf potong, tokoh bersandar tanda tanya, starburst | Muncul berurutan (Abi belum punya foto) |
| 8 | Awa | Huruf potong, foto dalam lengkung stiker, starburst | Foto miring mengikuti hover |
| 9 | Kolase foto | Tiga foto, lajur renda, lajur gingham, pita | Foto naik berurutan |
| 10 | Surat | Sapaan anniversary, tepi kertas sobek | Garis bawah tergambar di kata kunci |
| 11 | Kamu dan aku | Foto + hati = LOVE, kamera dengan foto di layar LCD | Ketuk "=": hati meledak; lingkaran membesar saat hover |
| 12 | Little frames | Photostrip merah dalam sleeve plastik, klip, barcode | Sleeve miring + kilau mengikuti pointer |
| 13 | I love… | Tiga hati foto, 10 butir | Sorot/ketuk butir: hati foto berdenyut dan meledak |
| 14 | Bagian terbaik | Lima polaroid + kata besar | Foto bisa diseret dan ditumpuk |
| 15 | Tiga foto | Halaman gelap, tiga foto berbingkai putih, hati | Foto naik berurutan |
| 16 | Cinta dalam hidupku | Hati foto besar + kata tersebar | Ketuk hati: ledakan 14 hati |
| 17 | Lagu-lagu kita | Piringan hitam besar, tonearm, daftar bergaris | Ketuk piringan: berputar + tonearm turun (audio bila diisi) |
| 18 | Tentang lagu | Paragraf, burung, kamera Leica | Tombol putar yang sama dengan piringan |
| 19-20 | Kolase kaca | Kolase foto blur di balik kaca, kata "Kamu akan jadi yang terakhir" | Paralaks pointer; polaroid tajam bisa dihover |
| 21 | Giliranmu | Form balasan bergaris buku tulis | Kirim ke `/api/wish`; merpati terbang saat terkirim |
| 22 | Penutup | "Happy Anniversary Awa", hitungan hari, tombol baca ulang | Hujan hati sekali per sesi; angka naik |

## 7. Persyaratan fungsional

- **FR1** Buku menampilkan spread di layar lebar dan satu halaman di ponsel, dan berpindah mode saat ukuran berubah.
- **FR2** Pindah halaman lewat ketuk tepi, seret, keyboard, pager, dan daftar halaman. Tombol di ujung buku nonaktif.
- **FR3** Seret di mana saja pada halaman membalik, kecuali pada kontrol (tombol, form, foto yang bisa diseret).
- **FR4** Daftar halaman memuat 11 spread, menandai posisi saat ini, dan melompatkan dengan balikan berurutan.
- **FR5** Hitungan hari, chapter, dan kalender dihitung dari 28-04-2025 dan tanggal hari ini, tanpa angka yang dikarang.
- **FR6** Form balasan: `POST /api/wish` JSON `{message}`; konfirmasi segera; kegagalan tidak pernah ditampilkan; maks 3 percobaan diam-diam, tiap percobaan 12 detik; 422 dan 429 tidak diulang; kirim ganda dicegah.
- **FR7** Zoom 1,75× dengan pan mengikuti pointer; layar penuh bila didukung.
- **FR8** Halaman yang tidak terlihat tidak bisa difokus.

## 8. Persyaratan non-fungsional

- **Kinerja**: foto Awa 13 berkas WebP total ±1,1 MB, tanpa metadata; sisa gambar dimuat di latar; gerbang muat hanya menunggu gambar sampul (maks 3,5 detik); pemuat berupa kerangka dan hanya tampil bila memuat > 100 ms.
- **Aksesibilitas**: kontras terukur (teks ≥ 4,5:1, teks besar ≥ 3:1, tepi kaca ≥ 3:1); target sentuh ≥ 40 px di layar; reduced motion mematikan flip, koreografi, paralaks, dan View Transitions; fokus terlihat.
- **Keamanan**: CSP ketat (`style-src 'self'`, tanpa `unsafe-inline`, tanpa skrip/gaya/font eksternal); tanpa `localStorage`; satu-satunya penyimpanan adalah flag `sessionStorage` hujan hati; endpoint dengan batas panjang, rate limit, dan pemeriksaan origin; token Telegram hanya di env Vercel.
- **Privasi**: foto Awa pribadi. Hanya hasil WebP tanpa EXIF yang ada di repo; foto asli tidak disertakan. Bila repo/situs publik, foto ikut publik (lihat risiko).

## 9. Model konten

Semua teks ada di `src/content.js`. **Fakta pasti dari Abi**: nama, anniversary 28-04-2025. **Naskah bawaan dari asisten** (sapaan umum tanpa klaim peristiwa): semua teks di `content.js` selain nama dan tanggal, termasuk surat (halaman 10), cerita "kamu dan aku" (11), 10 butir "I love…" (13), paragraf lagu (18), ajakan balasan (21), dan penutup (22). Judul dan kata besar mengikuti teks referensi. Semua bisa diganti Abi di satu berkas. Kolom yang butuh fakta Abi dibuat opsional dan tidak muncul bila kosong: profil Abi/Awa (`profileFields`), daftar lagu beserta audio (`songs.list`).

## 10. Aset

Dari `File_bahan.zip` (28 gambar): 13 elemen dipakai (hati lukis, klip polaroid, kamera Canon dan Leica, huruf LOVE, tulip, klip, burst kuning, photostrip merah, burung, merpati, pita gingham, tokoh tanda tanya); 8 elemen diproses tetapi tidak dipakai (tidak masuk bundel); 7 tidak diproses (template Instagram, tokoh menari, kotak seleksi, dock macOS, tangan/jari dengan pola kotak-kotak tertanam, bingkai polaroid berlatar hitam yang digantikan klip polaroid, dan duplikat kamera Fuji). Dari `foto_awa.zip` (17 foto): 13 dipakai; 4 dilewati (kolase 2×2 dengan filter, foto pudar, duplikat). Jendela photostrip, layar kamera, dan polaroid dibolongi agar foto Awa tampil di balik bingkai. Tanggal cetak stok pada photostrip dihapus dan diganti tanggal anniversary.

## 11. Pengujian dan kriteria penerimaan

146 cek otomatis di Chromium sungguhan: struktur dan 22 halaman berlabel; navigasi (pager, tepi, seret, keyboard, daftar halaman, zoom); mode ponsel; interaksi tiap halaman; hitungan tanggal; form balasan (sukses, gagal, macet, kirim ganda); hit-test tiap kontrol di 11 spread desktop dan 22 halaman ponsel; kontras berbasis piksel; reduced motion; gambar termuat; DOM < 4000 elemen; tanpa permintaan lintas-asal; console bersih. Penerimaan: semua cek lolos **dan** `npm run build` Vite sukses di komputer Abi (belum bisa dijalankan di lingkungan pembuatan).

## 12. Estimasi (manual, metode PERT)

CLI `agent-estimate` tidak terpasang di lingkungan ini dan tidak ada jaringan untuk memasangnya, jadi estimasi di bawah dihitung manual sebagai kerja manusia setara (jam). TE = (O + 4M + P) / 6.

| Paket kerja | O | M | P | TE |
| --- | --- | --- | --- | --- |
| Pipeline aset (cutout, foto, font) | 3 | 5 | 9 | 5,3 |
| Mesin buku (flip 3D, seret, mode, a11y) | 6 | 10 | 18 | 10,7 |
| 22 halaman + CSS | 14 | 22 | 36 | 23,0 |
| Liquid glass + koreografi + tilt | 4 | 7 | 12 | 7,3 |
| QA otomatis + perbaikan | 6 | 10 | 16 | 10,3 |
| Dokumen (PRD, sessions, README) | 2 | 3 | 5 | 3,2 |
| **Total** | 35 | 57 | 96 | **59,8** |

Risiko estimasi terbesar: kompatibilitas browser selain Chromium dan performa di ponsel nyata.

## 13. Risiko dan asumsi

- `vite build` belum dijalankan; pengujian memakai bundel esbuild dengan React dan preflight Tailwind yang sama.
- Hanya Chromium yang diuji. Safari/Firefox: bias cairan hanya di Chromium; `@property` dan `sin()` didukung browser modern, tetapi di browser lama flip bisa tanpa animasi.
- Foto Awa pribadi: pertimbangkan repo privat atau situs berpelindung sandi.
- Abi belum punya foto di buku; halaman 7 memakai tokoh tanda tanya sebagai penanda jujur.
- Font: TeX Gyre Chorus (GUST Font License) dan Poppins (SIL OFL) boleh didistribusikan; sertakan catatan lisensi bila repo dipublikasikan.
- Naskah bawaan adalah draf asisten dan harus ditinjau Abi.

## 14. Di luar cakupan

Video showreel (skill `motion-reel`), audio, banyak bahasa, mode gelap/terang sistem, penyimpanan balasan di server selain Telegram.
