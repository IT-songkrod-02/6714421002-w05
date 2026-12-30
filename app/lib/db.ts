import mysql from 'mysql2/promise';

export async function executeQuery({ query, values = [] }: { query: string; values?: any[] }) {
  const connection = await mysql.createConnection({
    host: '127.0.0.1',
    user: 'root',
    password: '',
    database: 'ws_db',
  });

  try {
    const [results] = await connection.execute(query, values);
    return results;
  } finally {
    await connection.end();
  }
}