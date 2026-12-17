import pg from 'pg';
import { createApp } from './app.js';

const pool = new pg.Pool(); // lit les variables PGHOST, PGUSER, etc.

async function start() {
  try {
    await pool.query(
      'CREATE TABLE IF NOT EXISTS tasks(id SERIAL PRIMARY KEY, title TEXT NOT NULL)');
    createApp(pool).listen(3000, () => console.log('API sur le port 3000'));
  } catch (error) {
    console.log('Base pas prête, nouvel essai...', error.message);
    setTimeout(start, 3000);
  }
}

start();