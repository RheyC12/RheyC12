import { createServer } from 'node:http';
import { readdirSync, readFileSync } from 'node:fs';
import { extname } from 'node:path';

export function preview() {
  const root = new URL('../dist/', import.meta.url);
  const types = {
    '.html': 'text/html',
    '.js': 'text/javascript',
    '.woff2': 'font/woff2',
    '.css': 'text/css',
    '.wasm': 'application/wasm',
  };
  const files = new Map(
    readdirSync(root).map((name) => ['/' + name, readFileSync(new URL(name, root))]),
  );
  return createServer((req, res) => {
    const path = req.url === '/' ? '/index.html' : req.url;
    if (!files.has(path) || req.method !== 'GET') return res.writeHead(404).end();
    res.writeHead(200, { 'Content-Type': types[extname(path)] || 'text/plain' });
    res.end(files.get(path));
  }).listen(0, '127.0.0.1');
}
