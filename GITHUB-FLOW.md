# Alur Lengkap: `npm install` → Build → Push ke GitHub → Deploy

Semua perintah dijalankan di folder proyek `casefile-sql-query-detective`.
Ganti `USERNAME` dengan username GitHub kamu.

## 0. Prasyarat (sekali saja)

```bash
node -v      # harus >= 20.9
npm -v
git --version
git config --global user.name  "Farel Bayone Meijabar"
git config --global user.email "emailgithubmu@contoh.com"
```

## 1. Ekstrak ZIP

```bash
unzip casefile-sql-query-detective-v2.6.0.zip
cd casefile-sql-query-detective
```

## 2. Install dependensi

```bash
npm install
```
`postinstall` otomatis menyalin `sql-wasm.wasm` ke `public/`. Jika gagal: `node scripts/copy-wasm.mjs`.

## 3. Jalankan & cek lokal

```bash
npm run dev          # buka http://localhost:3000
```
Cek: watermark "Farel Bayone Meijabar" muncul di bawah logo, di bawah halaman, dan sudut kanan bawah.

## 4. Validasi sebelum push (wajib hijau semua)

```bash
npm test             # 19/19 lulus
npm run typecheck    # tanpa error
npm run build        # Compiled successfully
```

## 5. Buat repository di GitHub

1. github.com → **New repository** → nama `casefile-sql-query-detective`.
2. Pilih Public/Private.
3. **Jangan** centang README / .gitignore / license (repo harus kosong).

## 6. Inisialisasi Git & commit SEMUA file

```bash
git init
git add -A
git status                      # pastikan tidak ada file yang terlewat
git ls-files | wc -l            # jumlah file yang akan di-push
git commit -m "Release CaseFile SQL Ultimate Edition v2.6.0"
git branch -M main
```
Yang ikut ter-commit: `src/`, `seeds/`, `tests/`, `scripts/`, `public/sql-wasm.wasm`, `package.json`, **`package-lock.json`**, konfigurasi (`next.config.ts`, `tailwind.config.ts`, `postcss.config.mjs`, `tsconfig.json`, `next-env.d.ts`), `.gitignore`, semua `*.md`.
Yang sengaja tidak ikut (sudah di `.gitignore`): `node_modules/`, `.next/`, `.env*`, `*.log`, `casefile-progress.json`.

## 7. Hubungkan & push

```bash
git remote add origin https://github.com/USERNAME/casefile-sql-query-detective.git
git push -u origin main
```
Saat diminta password, pakai **Personal Access Token** (GitHub → Settings → Developer settings → Tokens), atau gunakan SSH:
`git remote set-url origin git@github.com:USERNAME/casefile-sql-query-detective.git`

## 8. Verifikasi di GitHub

Buka repo, pastikan: `package-lock.json`, `public/sql-wasm.wasm`, folder `seeds/`, `tests/`, `scripts/` ada. Jumlah file sama dengan `git ls-files | wc -l`.

## 9. Deploy ke Vercel

1. vercel.com → **Add New → Project** → import repo.
2. Preset **Next.js**, install `npm install`, build `npm run build`, tanpa environment variable.
3. **Deploy**, lalu cek `/sql-wasm.wasm` terbuka di tab Network.

## 10. Update berikutnya

```bash
git add -A
git commit -m "Deskripsi perubahan"
git push
```

## Troubleshooting

| Masalah | Solusi |
|---|---|
| `sql-wasm.wasm` 404 | `node scripts/copy-wasm.mjs`, pastikan lifecycle script aktif di Vercel |
| `remote: Repository not found` | cek `USERNAME` dan nama repo, atau pakai token |
| `rejected (fetch first)` | repo tidak kosong: `git pull origin main --rebase` lalu push |
| Font tidak muncul | butuh internet (Google Fonts) |
