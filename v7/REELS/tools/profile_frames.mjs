// Per-frame render timing with optional REMOTION_PERF toggles (tex,rough,blur,grain,lit,refl,night) to find costly layers.
// Usage: node tools/profile_frames.mjs <Comp> <frames> [toggles]
import path from 'node:path';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';
const be = '/opt/pw-browsers/chromium_headless_shell';
const serveUrl = await bundle({ entryPoint: path.resolve(process.cwd(), 'src/index.ts') });
const ip = { audio: '' };
const comp = await selectComposition({ serveUrl, id: process.argv[2], browserExecutable: be, inputProps: ip, envVariables: { REMOTION_PERF: process.argv[4] || '' } });
let tot = 0; const out = [];
for (const f of process.argv[3].split(',').map(Number)) {
  const t = Date.now();
  await renderStill({ composition: comp, serveUrl, frame: f, output: `/tmp/prof_${process.argv[4] || 'base'}_${f}.jpg`, imageFormat: 'jpeg', scale: 1, browserExecutable: be, inputProps: ip, envVariables: { REMOTION_PERF: process.argv[4] || '' } });
  const d = (Date.now() - t) / 1000; tot += d; out.push(`${f}:${d.toFixed(1)}`);
}
console.log((process.argv[4] || 'base').padEnd(16), out.join(' '), 'total', tot.toFixed(1));
