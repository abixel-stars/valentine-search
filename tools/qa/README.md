# Skrip uji (Playwright)

Dipakai saat pembuatan di lingkungan tanpa jaringan: `build.sh` membundle `src/` dengan esbuild
(pengganti Vite), lalu `qa_a.mjs` (struktur, navigasi), `qa_b.mjs` (interaksi halaman), dan
`qa_c.mjs` (hit-test, reduced motion, kontras piksel) dijalankan di Chromium. Jalur absolut di
dalamnya (`/opt/npm-tools`, `/opt/pw-browsers`, `/home/claude/...`) khusus lingkungan itu.
Di komputer lain: `npm i -D playwright`, bangun dengan `npm run build`, sajikan `dist/`, dan
ubah `serve()`/`launch()` di `lib.mjs`.
