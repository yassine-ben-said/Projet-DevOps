import test from 'node:test';
import assert from 'node:assert';
import { createApp } from './app.js';

test('GET /api/health répond 200', async (t) => {
  const server = createApp({}).listen(0);
  t.after(() => server.close());
  const res = await fetch(`http://localhost:${server.address().port}/api/health`);
  assert.strictEqual(res.status, 200);
});

test('POST sans titre répond 400', async (t) => {
  const server = createApp({}).listen(0);
  t.after(() => server.close());
  const res = await fetch(`http://localhost:${server.address().port}/api/tasks`,
    { method: 'POST' });
  assert.strictEqual(res.status, 400);
});