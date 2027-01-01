import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { pathToFileURL } from 'node:url';

const files = new Set([
  'index.html', 'style.css', 'app.js', 'plan.js', 'progress.js', 'java.js', 'algo.js', 'fullstack.js',
  'quiz.html', 'quiz.css', 'quiz.js', 'cards.js', 'quiz-engine.js', 'notebook.js',
  'data.html', 'data.js', 'data.css', 'backup.js'
]);
const types = { html: 'text/html', css: 'text/css', js: 'text/javascript' };
async function serve(req, res) {
  const pathname = (req.url || '/').split('?')[0];
  const file = pathname === '/' ? 'index.html' : pathname.slice(1);
  if (!files.has(file)) return res.writeHead(404).end();
  try {
    const body = await readFile(new URL(file, import.meta.url));
    res.writeHead(200, { 'Content-Type': types[file.split('.').pop()] + '; charset=utf-8' }).end(body);
  } catch {
    res.writeHead(404).end();
  }
}

export function studyServer() {
  return createServer(serve);
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  const server = studyServer();
  server.listen(Number(process.env.PORT || 4173), '127.0.0.1', () => {
    console.log('Daily Forge: http://127.0.0.1:' + server.address().port);
  });
}
