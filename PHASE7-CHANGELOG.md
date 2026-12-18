# Phase 7 — Design polish, watermark & release flow (v2.6.0)

## Fixed
- `npm run typecheck` / `npm run build` gagal karena tipe `sql.js` tidak ada → ditambahkan devDependency `@types/sql.js`.
- `package-lock.json` kini disertakan agar instalasi reprodusibel.

## Design
- Lapisan desain baru `src/app/polish.css` (token, fokus keyboard, skip-link, scrollbar, topbar glass, indikator menu aktif, tombol, tabel zebra, heading dengan aksen).
- Semua teks 7–9px di `globals.css` dinaikkan ke 10–11px agar terbaca.
- Preconnect Google Fonts, `viewport`/`themeColor`, metadata author.

## Watermark — Farel Bayone Meijabar
- Di bawah logo (topbar), plate tanda tangan di bawah setiap halaman, badge sudut tetap, dan pola diagonal tipis (ikut tercetak pada Case Report / Certificate).

## Verifikasi
typecheck PASS · test 19/19 PASS · `next build` PASS.
