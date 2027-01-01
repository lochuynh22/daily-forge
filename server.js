import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';

const files = new Set(['index.html', 'style.css', 'app.js', 'plan.js', 'progress.js', 'java.js', 'algo.js', 'fullstack.js']);
const types = { html: 'text/html', css: 'text/css', js: 'text/javascript' };
createServer(async (req, res) => {
  const pathname = (req.url || '/').split('?')[0];
  const file = pathname === '/' ? 'index.html' : pathname.slice(1);
  if (!files.has(file)) return res.writeHead(404).end();
  try {
    const body = await readFile(new URL(file, import.meta.url));
    res.writeHead(200, { 'Content-Type': types[file.split('.').pop()] + '; charset=utf-8' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}).listen(Number(process.env.PORT || 4173), '127.0.0.1', () => console.log('Daily Forge đang chạy trên localhost, cổng ' + (process.env.PORT || 4173)));
