# Laporan Tugas Individu Cloud Computing
## Deploy Aplikasi Web "Lapak Preloved" di PaaS Vercel

Nama: [NAMA LENGKAP] | NIM: 241011700709 | Kelas: 05SIFM001
Dosen: Dendi Sunardi, M.Kom.

## 1. Ringkasan
Aplikasi katalog thrift store "Lapak Preloved" dibuat dengan Next.js dan database Neon Postgres (Vercel Marketplace), lalu di-deploy ke Vercel (paket Hobby) langsung dari GitHub.

- URL produksi: https://[ISI].vercel.app
- URL preview deployment: https://[ISI]-git-fitur-ubah-tema-[akun].vercel.app
- Repository GitHub: https://github.com/[USERNAME]/lapak-preloved
- Penggunaan AI: kode awal aplikasi dibuat dengan bantuan Claude (Anthropic). Saya memahami dan dapat menjelaskan setiap konfigurasi (koneksi GitHub, environment variable, integrasi Neon, preview deployment).

## 2. Bukti Deployment
(Setiap screenshot harus memperlihatkan nama akun Vercel/GitHub.)

- Gambar 1. Daftar deployment (produksi dan preview, lebih dari satu push)
- Gambar 2. Preview deployment dari branch fitur-ubah-tema
- Gambar 3. Database Neon terhubung (tab Storage)
- Gambar 4. Environment Variables (nilai disamarkan)
- Gambar 5. Aplikasi menampilkan data dari database
- Gambar 6. Halaman /health (status ok, database connected)

Keterangan singkat: [jelaskan 1-2 kalimat per gambar]

## 3. Perbandingan PaaS (Vercel) vs IaaS (VM Tugas UTS)

| Sisi | PaaS (Vercel) | IaaS (VM pada tugas UTS) |
|---|---|---|
| Langkah deploy | Hubungkan repo GitHub, klik Deploy. Setiap push ke main otomatis rilis. | [ISI: langkah nyata di UTS, misal buat VM, install web server, konfigurasi, upload kode] |
| Waktu yang dibutuhkan | [ISI, misal sekitar 15-30 menit sampai online] | [ISI sesuai pengalaman UTS] |
| Tanggung jawab pengelolaan | Vercel mengelola server, OS, patch, jaringan, dan scaling. Saya mengelola kode, konfigurasi, dan environment variable. | Saya mengelola OS, web server, firewall, update keamanan, dan backup. |
| Biaya | Paket Hobby gratis untuk penggunaan pribadi dan nonkomersial, dengan batas kuota. | [ISI biaya VM UTS] |
| Lokasi data | Mengikuti region database Neon yang dipilih ([ISI region dari dashboard]). | [ISI lokasi data center VM UTS] |

## 4. Refleksi
[Satu paragraf. Contoh arah: UMKM kecil tanpa tenaga admin server sebaiknya memilih PaaS karena cepat online, tanpa mengurus OS dan keamanan server, dan biayanya rendah di awal. IaaS lebih tepat saat UMKM sudah tumbuh dan butuh kontrol penuh, software khusus, biaya yang bisa diprediksi untuk trafik tinggi, atau data harus berada di lokasi tertentu. Tulis dengan bahasamu sendiri dan sertakan pengalaman UTS.]
