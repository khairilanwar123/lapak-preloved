import { revalidatePath } from 'next/cache';
import { getSql, ensureTable } from '../lib/db';

export const dynamic = 'force-dynamic';

// ====== GANTI NAMA LENGKAP KAMU DI SINI ======
const NAMA_MAHASISWA = 'Khairil anwar';
const NIM = '241011700709';
// =============================================

async function tambahProduk(formData) {
  'use server';
  const nama = String(formData.get('nama') || '').trim();
  const harga = parseInt(String(formData.get('harga') || '').replace(/\D/g, ''), 10);
  const ukuran = String(formData.get('ukuran') || '').trim();
  const kondisi = String(formData.get('kondisi') || '').trim();
  const deskripsi = String(formData.get('deskripsi') || '').trim();

  if (!nama || Number.isNaN(harga) || harga < 0) return;

  await ensureTable();
  const sql = getSql();
  await sql`
    INSERT INTO produk (nama, harga, ukuran, kondisi, deskripsi)
    VALUES (${nama}, ${harga}, ${ukuran}, ${kondisi}, ${deskripsi})
  `;
  revalidatePath('/');
}

async function hapusProduk(formData) {
  'use server';
  const id = parseInt(String(formData.get('id') || ''), 10);
  if (Number.isNaN(id)) return;
  const sql = getSql();
  await sql`DELETE FROM produk WHERE id = ${id}`;
  revalidatePath('/');
}

function rupiah(n) {
  return 'Rp' + Number(n).toLocaleString('id-ID');
}

export default async function Home() {
  let produk = [];
  let galat = null;

  try {
    await ensureTable();
    const sql = getSql();
    produk = await sql`
      SELECT id, nama, harga, ukuran, kondisi, deskripsi
      FROM produk ORDER BY id DESC
    `;
  } catch (e) {
    galat = e.message;
  }

  return (
    <main className="wrap">
      <header>
        <p className="eyebrow">KATALOG THRIFT</p>
        <h1>Lapak Preloved</h1>
        <p className="sub">Pakaian dan aksesori preloved pilihan, murah dan masih layak pakai.</p>
      </header>

      <div className="grid">
        <section className="card">
          <h2>Tambah produk</h2>
          <p className="muted">Data disimpan ke database Postgres.</p>
          <form action={tambahProduk}>
            <label htmlFor="nama">Nama produk</label>
            <input id="nama" name="nama" placeholder="Contoh: Jaket Denim Levi's" required />

            <label htmlFor="harga">Harga (Rp)</label>
            <input id="harga" name="harga" type="text" inputMode="numeric" placeholder="95000" required />

            <div className="row">
              <div>
                <label htmlFor="ukuran">Ukuran</label>
                <select id="ukuran" name="ukuran" defaultValue="M">
                  <option>S</option>
                  <option>M</option>
                  <option>L</option>
                  <option>XL</option>
                  <option>All Size</option>
                </select>
              </div>
              <div>
                <label htmlFor="kondisi">Kondisi</label>
                <select id="kondisi" name="kondisi" defaultValue="Bagus">
                  <option>Like New</option>
                  <option>Bagus</option>
                  <option>Cukup</option>
                </select>
              </div>
            </div>

            <label htmlFor="deskripsi">Deskripsi</label>
            <textarea id="deskripsi" name="deskripsi" rows="3" placeholder="Keterangan singkat, misal minus kecil" />

            <button type="submit">Simpan produk</button>
          </form>
        </section>

        <section>
          <div className="listhead">
            <h2>Daftar produk</h2>
            <span className="muted">{produk.length} produk</span>
          </div>

          {galat && <p className="error">Database belum terhubung: {galat}</p>}

          <ul className="list">
            {produk.length === 0 && !galat && (
              <li className="empty">Belum ada produk. Tambahkan lewat formulir.</li>
            )}
            {produk.map((p) => (
              <li key={p.id}>
                <div>
                  <strong>{p.nama}</strong>
                  <div className="tags">
                    {p.ukuran && <span className="tag">Ukuran {p.ukuran}</span>}
                    {p.kondisi && <span className="tag alt">{p.kondisi}</span>}
                  </div>
                  {p.deskripsi && <div className="muted">{p.deskripsi}</div>}
                </div>
                <div className="side">
                  <span className="price">{rupiah(p.harga)}</span>
                  <form action={hapusProduk}>
                    <input type="hidden" name="id" value={p.id} />
                    <button type="submit" className="del">Hapus</button>
                  </form>
                </div>
              </li>
            ))}
          </ul>
        </section>
      </div>

      <footer>
        <span>Dibuat oleh {NAMA_MAHASISWA}, NIM {NIM}</span>
        <span>Tugas Cloud Computing, di-deploy di Vercel</span>
      </footer>
    </main>
  );
}
