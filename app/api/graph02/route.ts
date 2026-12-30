import { NextResponse } from 'next/server';
import { executeQuery } from '@/app/lib/db';

export async function GET() {
  try {
    const sql = `
      SELECT YEAR(release_date) AS release_year, COUNT(*) AS movie_count
      FROM topopening
      GROUP BY YEAR(release_date)
      ORDER BY release_year DESC
      LIMIT 10
    `;
    const data = await executeQuery({ query: sql });
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}