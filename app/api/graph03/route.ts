import { NextResponse } from 'next/server';
import { executeQuery } from '@/app/lib/db';

export async function GET() {
  try {
    const sql = `
      SELECT distributor, ROUND(AVG(total_gross), 2) AS avg_total_gross
      FROM topopening
      WHERE distributor != '-'
      GROUP BY distributor
      ORDER BY avg_total_gross DESC
      LIMIT 10
    `;
    const data = await executeQuery({ query: sql });
    return NextResponse.json(data);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}