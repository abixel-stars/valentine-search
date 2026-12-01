# Pages of us

Buku anniversary interaktif dari Abi untuk Awa (React 19 + Vite 6). Satu halaman web, tanpa router.
Dokumen produk: `PRD_Valentine_Interactive_Book.md`. Catatan kerja: `sessions.md`.

```bash
npm install
npm run dev        # pengembangan
npm run build      # produksi (dist/)
```

- **Ganti isi:** semua teks, foto, dan titik fokus wajah ada di `src/content.js`.
- **Ganti aset:** letakkan bahan di `assets/source/bahan/` (dan foto Awa di folder terpisah di luar repo), lalu
  `python3 tools/make_assets.py assets/source/bahan /jalur/foto_awa` (butuh numpy, scipy, opencv, Pillow, fonttools).
- **Deploy (Vercel):** isi env `TELEGRAM_BOT_TOKEN` dan `TELEGRAM_CHAT_ID` (lihat `.env.example`) agar balasan di
  halaman 21 sampai ke Abi. `base` default `/`; untuk sub-path: `VITE_BASE=/nama-repo/ npm run build`.
- **Privasi:** foto Awa di `src/assets/awa/` bersifat pribadi. Gunakan repo privat atau situs berpelindung sandi.
