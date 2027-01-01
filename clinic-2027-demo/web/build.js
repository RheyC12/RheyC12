import { copyFile, readFile, writeFile, mkdir, rm } from 'node:fs/promises';

// Publish only the app and its runtime files. No server, npm cache, or test artifacts.
const out = new URL('../dist/', import.meta.url);
await rm(out, { recursive: true, force: true });
await mkdir(out);
const assets = {
  'public/app.js': 'app.js',
  'public/ui.css': 'ui.css',
  'clinic.js': 'clinic.js',
  'web/sqlite.js': 'sqlite.js',
  'web/transport.js': 'transport.js',
  'node_modules/sql.js/dist/sql-wasm-browser.js': 'sql-wasm-browser.js',
  'node_modules/sql.js/dist/sql-wasm-browser.wasm': 'sql-wasm-browser.wasm',
  'node_modules/sql.js/LICENSE': 'sqlite-js-license.txt',
  'node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2': 'inter.woff2',
  'node_modules/@fontsource-variable/inter/LICENSE': 'inter-license.txt',
};
for (const [file, name] of Object.entries(assets)) {
  await copyFile(new URL('../' + file, import.meta.url), new URL(name, out));
}
const index = await readFile(new URL('../public/index.html', import.meta.url), 'utf8');
await writeFile(
  new URL('index.html', out),
  index
    .replace(
      '<script type="module" src="/app.js"></script>',
      '<script src="/sql-wasm-browser.js"></script>\n    <script type="module" src="/start.js"></script>',
    )
    .replace(
      '<div id="app"></div>',
      '<div id="app"><main><h1>CLINIC 2027</h1><p role="status">Preparing your sample records…</p><noscript>Enable JavaScript to try the demo.</noscript></main></div>',
    ),
);
await writeFile(
  new URL('start.js', out),
  `import('./app.js').catch(() => {
  document.querySelector('#app').innerHTML = '<main><h1>CLINIC 2027</h1><p>Unable to load the demo. Check your connection and enable WebAssembly.</p><a href="/">Try again</a></main>';
});`,
);
