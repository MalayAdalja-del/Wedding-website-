// Builds the site into dist/ with hashed file names (safe to cache forever).
// `node build.mjs --serve` serves an unminified build on :8790.
import * as esbuild from 'esbuild';
import { cpSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';

const serve = process.argv.includes('--serve');
rmSync('dist', { recursive: true, force: true });
mkdirSync('dist', { recursive: true });
cpSync('public', 'dist', { recursive: true });

const result = await esbuild.build({
  entryPoints: ['src/main.tsx'],
  bundle: true,
  splitting: true,
  format: 'esm',
  outdir: 'dist/assets',
  entryNames: '[name]-[hash]',
  chunkNames: 'c-[hash]',
  assetNames: '[name]-[hash]',
  minify: !serve,
  sourcemap: serve,
  metafile: true,
  target: ['es2020', 'safari15'],
  jsx: 'automatic',
  alias: { three: './vendor/three/three.module.js' },
  nodePaths: process.env.NODE_PATH ? process.env.NODE_PATH.split(':') : [],
  logLevel: 'info',
});

const outs = Object.entries(result.metafile.outputs);
const js = outs.find(([, o]) => o.entryPoint === 'src/main.tsx')[0];
const css = outs.find(([f]) => f.endsWith('.css') && basename(f).startsWith('main-'))?.[0];
const html = readFileSync('src/index.html', 'utf8')
  .replace('<!--CSS-->', css ? `<link rel="stylesheet" href="/assets/${basename(css)}">` : '')
  .replace('<!--JS-->', `<script type="module" src="/assets/${basename(js)}"></script>`);
writeFileSync('dist/index.html', html);
console.log('built', basename(js), css ? basename(css) : '(no css)');

if (serve) {
  const { createServer } = await import('node:http');
  const { extname, join } = await import('node:path');
  const types = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.jpg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.mp3': 'audio/mpeg' };
  createServer((q, r) => {
    let p = decodeURIComponent(q.url.split('?')[0]); if (p.endsWith('/')) p += 'index.html';
    try { r.writeHead(200, { 'content-type': types[extname(p)] || 'application/octet-stream' }); r.end(readFileSync(join('dist', p))); }
    catch { r.writeHead(200, { 'content-type': 'text/html' }); r.end(readFileSync('dist/index.html')); }
  }).listen(8790, () => console.log('http://localhost:8790'));
}
