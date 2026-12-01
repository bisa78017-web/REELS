// Bake cache builder: collects every Rock used by a composition (REMOTION_BAKE=collect), pre-renders each unique Rock
// once to public/bake/<hash>.webp (scale 2, transparent) and writes src/v8/bakeManifest.ts. Also bakes the grain tile.
// Usage: node tools/bake_rocks.mjs <CompositionId> <frames comma list | "auto07"> [concurrency]
import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { openBrowser, renderStill, selectComposition } from '@remotion/renderer';

const root = process.cwd(), be = process.env.CHROME_EXE || '/opt/pw-browsers/chromium_headless_shell';
const compId = process.argv[2] || 'Ep07ThamLuang';
const CONC = Number(process.argv[4] || 4);
const bakeDir = path.join(root, 'public/bake'); fs.mkdirSync(bakeDir, { recursive: true });
const manPath = path.join(root, 'src/v8/bakeManifest.ts');
const ep07 = [0.0, 6.2, 9.8, 14.9, 19.0, 23.1, 25.9, 32.65, 34.6, 36.3, 39.7, 44.75, 48.8, 53.2, 56.85, 60.1, 64.8, 67.05, 69.7, 75.2, 76.6,
  79.6, 86.3, 91.0, 95.2, 102.75, 105.8, 111.5, 113.9, 117.7, 120.3, 124.15, 126.6, 135.45, 140.3, 150.1, 156.8, 162.9, 167.45,
  171.2, 177.8, 186.75, 190.05, 196.9, 198.9, 202.5, 207.9, 212.8, 218.0, 220.1, 227.5, 7021 / 30];
const frames = process.argv[3] === 'auto07' || !process.argv[3]
  ? ep07.slice(0, -1).flatMap((t, i) => { const a = Math.round(t * 30), b = Math.round(ep07[i + 1] * 30); return [a + 2, Math.round((a + b) / 2), b - 2]; })
  : process.argv[3].split(',').map(Number);

const pathBounds = (d, pad) => {
  const n = (d.match(/-?\d+(\.\d+)?/g) || []).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 1 < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]); }
  return [Math.floor(x0 - pad), Math.floor(y0 - pad), Math.ceil(x1 - x0 + 2 * pad), Math.ceil(y1 - y0 + 2 * pad)];
};
const pool = async (items, n, fn) => { let i = 0; await Promise.all(Array.from({ length: n }, async () => { while (i < items.length) { const k = i++; await fn(items[k], k); } })); };

const t0 = Date.now();
const serveUrl = await bundle({ entryPoint: path.resolve(root, 'src/index.ts') });
const browser = await openBrowser('chrome', { browserExecutable: be });
// ---- 1. collect
const rocks = new Map();
const statics = new Map();
const envC = { REMOTION_BAKE: 'collect' };
const comp = await selectComposition({ serveUrl, id: compId, browserExecutable: be, puppeteerInstance: browser, inputProps: { audio: '' }, envVariables: envC });
await pool(frames, CONC, async (f) => {
  await renderStill({ composition: comp, serveUrl, frame: f, output: path.join('/tmp', `collect_${process.pid}_${f}.jpg`), imageFormat: 'jpeg', scale: 0.1, puppeteerInstance: browser, inputProps: { audio: '' }, envVariables: envC,
    onBrowserLog: (l) => { const m = /^ROCK ([0-9a-f]{16}) (.*)$/s.exec(l.text); if (m && !rocks.has(m[1])) rocks.set(m[1], JSON.parse(m[2])); const q = /^STATIC (\S+) (-?\d+),(-?\d+),(\d+),(\d+) ?([\d.]*)$/.exec(l.text); if (q) statics.set(q[1], { b: [q[2], q[3], q[4], q[5]].map(Number), blur: Number(q[6] || 0) }); } });
  fs.rmSync(path.join('/tmp', `collect_${process.pid}_${f}.jpg`), { force: true });
});
console.log(`collected ${statics.size} statics, ${rocks.size} unique rocks from ${frames.length} frames (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
// ---- 2. bake
const manifest = {};
const todo = [];
for (const [key, rock] of rocks) {
  const b = pathBounds(rock.d, 30); manifest[key] = b;
  if (!fs.existsSync(path.join(bakeDir, `${key}.webp`))) todo.push([key, rock, b]);
}
const envB = { REMOTION_BAKE: 'live' };
await pool(todo, CONC, async ([key, rock, b], k) => {
  const c = await selectComposition({ serveUrl, id: 'RockBake', browserExecutable: be, puppeteerInstance: browser, inputProps: { rock, b }, envVariables: envB });
  await renderStill({ composition: c, serveUrl, frame: 0, output: path.join(bakeDir, `${key}.png`), imageFormat: 'png', scale: 2, puppeteerInstance: browser, inputProps: { rock, b }, envVariables: envB });
  if ((k + 1) % 20 === 0) console.log(`baked ${k + 1}/${todo.length} (${((Date.now() - t0) / 1000).toFixed(0)}s)`);
});
const sjobs = [];
for (const [k, { b, blur }] of statics) {
  manifest[`st_${k}`] = b; if (blur) manifest[`st_${k}_b`] = b;
  if (!fs.existsSync(path.join(bakeDir, `st_${k}.webp`))) sjobs.push([k, false]);
  if (blur && !fs.existsSync(path.join(bakeDir, `st_${k}_b.webp`))) sjobs.push([k, true]);
}
await pool(sjobs, CONC, async ([k, blur]) => {
  const ip = { k, blur };
  const c = await selectComposition({ serveUrl, id: 'StaticBake', browserExecutable: be, puppeteerInstance: browser, inputProps: ip, envVariables: envB });
  await renderStill({ composition: c, serveUrl, frame: 0, output: path.join(bakeDir, `st_${k}${blur ? '_b' : ''}.png`), imageFormat: 'png', scale: blur ? 1 : 2, puppeteerInstance: browser, inputProps: ip, envVariables: envB });
  todo.push(k);
});
console.log(`baked ${sjobs.length} static layers`);
if (!fs.existsSync(path.join(bakeDir, 'grain.png'))) {
  const g = await selectComposition({ serveUrl, id: 'GrainBake', browserExecutable: be, puppeteerInstance: browser, envVariables: envB });
  await renderStill({ composition: g, serveUrl, frame: 0, output: path.join(bakeDir, 'grain.png'), imageFormat: 'png', scale: 1, puppeteerInstance: browser, envVariables: envB });
}
manifest.grain = [0, 0, 512, 512];
// PNG (alpha) → WebP q90 with alpha (≈10× smaller, fast decode)
if (todo.length) { const { execFileSync } = await import('node:child_process'); execFileSync('python3', ['-I', path.join(root, 'tools/png2webp.py'), bakeDir], { stdio: 'inherit' }); }
// merge with previous manifest entries whose files still exist
const prev = fs.existsSync(manPath) ? fs.readFileSync(manPath, 'utf8') : '';
for (const m of prev.matchAll(/"((?:st_)?[0-9a-zA-Z_]+)": \[(-?\d+), (-?\d+), (\d+), (\d+)\]/g)) if (!manifest[m[1]] && m[1] !== 'grain' && fs.existsSync(path.join(bakeDir, `${m[1]}.webp`))) manifest[m[1]] = [m[2], m[3], m[4], m[5]].map(Number);
fs.writeFileSync(manPath, `// GENERATED by tools/bake_rocks.mjs — pre-rendered static Rock layers (key → world rect).\nexport const BAKED: Record<string, [number, number, number, number]> = ${JSON.stringify(manifest, null, 0).replace(/,"/g, ',\n  "').replace(/:\[/g, ': [').replace(/,(-?\d)/g, ', $1')};\n`);
await browser.close({ silent: true });
console.log(`BAKE_OK ${Object.keys(manifest).length - 1} rocks, ${todo.length} new, ${((Date.now() - t0) / 1000).toFixed(0)}s`);
