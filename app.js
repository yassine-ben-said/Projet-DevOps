import express from 'express';

export function createApp(pool) {
  const app = express();
  app.use(express.json());

  app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

  app.get('/api/tasks', async (req, res) => {
    const { rows } = await pool.query('SELECT * FROM tasks ORDER BY id');
    res.json(rows);
  });

  app.post('/api/tasks', async (req, res) => {
    const title = req.body?.title;
    if (typeof title !== 'string' || !title.trim()) {
      return res.status(400).json({ error: 'title requis' });
    }
    const { rows } = await pool.query(
      'INSERT INTO tasks(title) VALUES($1) RETURNING *', [title.trim()]);
    res.status(201).json(rows[0]);
  });

  return app;
}