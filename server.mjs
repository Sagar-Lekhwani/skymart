import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join } from 'node:path';

const root = process.cwd();
const types = { '.html': 'text/html', '.js': 'text/javascript', '.jsx': 'text/javascript', '.css': 'text/css' };
createServer(async (req, res) => {
  const path = join(root, (req.url === '/' ? '/index.html' : req.url).split('?')[0]);
  try { const content = await readFile(path); res.writeHead(200, { 'Content-Type': `${types[extname(path)] || 'application/octet-stream'}; charset=utf-8` }); res.end(content); }
  catch { res.writeHead(404); res.end('Not found'); }
}).listen(5173, () => console.log('http://localhost:5173'));
