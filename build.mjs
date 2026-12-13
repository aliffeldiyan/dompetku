// Builds a single, fully offline www/index.html (CSS, JS, icons and Inter font inlined).
import { execFileSync } from 'node:child_process';
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { build } from 'esbuild';

mkdirSync('www', { recursive: true });
mkdirSync('.build', { recursive: true });

// 1) Tailwind (v3 JIT) — scans src/index.html and src/app.js for classes
execFileSync('npx', ['tailwindcss', '-c', 'tailwind.config.cjs', '-i', 'src/styles.css', '-o', '.build/app.css', '--minify'], { stdio: 'inherit' });

// 2) JS bundle (Capacitor + only the Lucide icons we use)
await build({
  entryPoints: ['src/app.js'],
  bundle: true,
  minify: true,
  format: 'iife',
  target: ['chrome90', 'safari15'],
  outfile: '.build/app.js',
  legalComments: 'none'
});

// 3) Inter font, embedded so the app looks the same with no internet
const fonts = [400, 500, 600, 700, 800].map((w) => {
  const b64 = readFileSync(`node_modules/@fontsource/inter/files/inter-latin-${w}-normal.woff2`).toString('base64');
  return `@font-face{font-family:'Inter';font-style:normal;font-weight:${w};font-display:swap;src:url(data:font/woff2;base64,${b64}) format('woff2');}`;
}).join('');

const css = readFileSync('.build/app.css', 'utf8');
const js = readFileSync('.build/app.js', 'utf8').replace(/<\/script/gi, '<\\/script');
const html = readFileSync('src/index.html', 'utf8')
  .replace('/*__FONTS__*/', () => fonts)
  .replace('/*__CSS__*/', () => css)
  .replace('/*__JS__*/', () => js);

writeFileSync('www/index.html', html);
console.log(`www/index.html built (${(html.length / 1024).toFixed(0)} KB)`);
