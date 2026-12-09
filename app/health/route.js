import { getSql } from '../../lib/db';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const sql = getSql();
    await sql`SELECT 1`;
    return Response.json({
      status: 'ok',
      database: 'connected',
      time: new Date().toISOString(),
    });
  } catch (err) {
    return Response.json(
      { status: 'error', database: 'unreachable', message: err.message },
      { status: 503 }
    );
  }
}
