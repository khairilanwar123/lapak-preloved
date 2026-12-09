# Lapak Preloved - Tugas Cloud Computing (PaaS Vercel)

Katalog thrift store sederhana: Next.js 14 + Neon Postgres, di-deploy di Vercel.

## Jalankan lokal
```bash
npm install
cp .env.example .env.local   # isi DATABASE_URL dari dashboard Neon
npm run dev
```

## Endpoint
- `/` katalog produk + formulir tambah produk
- `/health` cek status aplikasi dan koneksi database
