import { neon } from '@neondatabase/serverless';

const url = process.env.DATABASE_URL || process.env.POSTGRES_URL;

export function getSql() {
  if (!url) throw new Error('DATABASE_URL belum diatur di environment variable');
  return neon(url);
}

export async function ensureTable() {
  const sql = getSql();
  await sql`
    CREATE TABLE IF NOT EXISTS produk (
      id SERIAL PRIMARY KEY,
      nama TEXT NOT NULL,
      harga INTEGER NOT NULL,
      ukuran TEXT,
      kondisi TEXT,
      deskripsi TEXT,
      dibuat_pada TIMESTAMPTZ DEFAULT NOW()
    )
  `;
}
