import { NextResponse } from 'next/server';
import { executeQuery } from '@/app/lib/db';

export async function GET() {
  try {
    const sql = `
      SELECT distributor, SUM(opening) AS total_opening
      FROM topopening
      WHERE distributor != '-'
      GROUP BY distributor
      ORDER BY total_opening DESC
      LIMIT 10
    `;
    const data = await executeQuery({ query: sql });
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}