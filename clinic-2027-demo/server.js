import { createServer } from 'node:http';
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createClinic, Failure } from './clinic.js';

const assets = new Map(
  [
    ['/', 'public/index.html', 'text/html'],
    ['/ui.css', 'public/ui.css', 'text/css'],
    ['/transport.js', 'public/transport.js', 'text/javascript'],
    ['/app.js', 'public/app.js', 'text/javascript'],
    [
      '/inter.woff2',
      'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2',
      'font/woff2',
    ],
  ].map(([url, path, type]) => [url, [readFileSync(new URL(path, import.meta.url)), type]]),
);

export function start(port = 4270) {
  let clinic = createClinic();
  const server = createServer(async (req, res) => {
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader(
      'Content-Security-Policy',
      "default-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; img-src 'self' data:",
    );
    function send(code, data, type = 'application/json') {
      res.writeHead(code, { 'Content-Type': type });
      res.end(type === 'application/json' ? JSON.stringify(data) : data);
    }
    try {
      const host = '127.0.0.1:' + server.address().port;
      if (req.headers.host !== host || (req.headers.origin && req.headers.origin !== 'http://' + host))
        throw new Failure(403, 'Use the local demo URL.');
      if (req.method === 'GET') {
        if (assets.has(req.url)) return send(200, ...assets.get(req.url));
        if (req.url === '/api/state') return send(200, clinic.state());
        if (req.url === '/api/summary.csv') {
          const text = clinic.csv('2027-06');
          res.setHeader('Content-Disposition', 'attachment; filename="synthetic-june-2027.csv"');
          return send(200, text, 'text/csv; charset=utf-8');
        }
      }
      if (req.method === 'POST' && /^\/api\/(visit|issue|complete|release|reset)$/.test(req.url)) {
        if (req.headers['content-type'] !== 'application/json') throw new Failure(415, 'Expected JSON');
        let raw = '';
        req.setEncoding('utf8');
        for await (const chunk of req) {
          raw += chunk;
          if (raw.length > 2048) throw new Failure(413, 'Request too large');
        }
        let data;
        try {
          data = JSON.parse(raw);
        } catch {
          throw new Failure(400, 'Malformed JSON');
        }
        if (req.url === '/api/reset') {
          if (!data || data.instance !== clinic.state().epoch)
            throw new Failure(409, 'Reload the demo.');
          const fresh = createClinic();
          clinic.close();
          clinic = fresh;
          return send(200, { reset: true });
        }
        return send(200, clinic.execute(req.url.slice(5), data));
      }
      throw new Failure(404, 'Not found');
    } catch (error) {
      if (error instanceof Failure) send(error.status, { error: error.message });
      else send(500, { error: 'Could not confirm the change.' });
    }
  });
  server.on('close', () => clinic.close());
  return server.listen(port, '127.0.0.1');
}
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const app = start();
  app.on('listening', () => console.log('CLINIC 2027 · synthetic demo · http://127.0.0.1:4270'));
}
