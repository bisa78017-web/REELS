import path from 'node:path';
import fs from 'node:fs';
import { bundle } from '@remotion/bundler';
import { renderStill, selectComposition } from '@remotion/renderer';

const rootDir = process.cwd();
const compId = process.argv[2] || 'Ref01CienMil';
const outDir = path.resolve(rootDir, process.argv[3] || 'out/stills');
const scale = Number(process.argv[4] || '0.35');
const framesArg = process.argv[5] || '30,130,235,340,420,505,575,665,735,775,830,870,940,1095,1180,1265,1350,1415,1475,1560,1655,1750,1920,2100';
const frames = framesArg.split(',').map((x) => Number(x.trim())).filter((n) => Number.isFinite(n));

fs.mkdirSync(outDir, { recursive: true });
const browserExecutable = process.env.CHROME_EXE || (fs.existsSync('C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe')
  ? 'C:\\Program Files (x86)\\Google\\Chrome\\Application\\chrome.exe'
  : undefined);

console.log(`Bundling ${compId} (${frames.length} stills @ scale=${scale})...`);
const t0 = Date.now();
const serveUrl = await bundle({ entryPoint: path.resolve(rootDir, 'src/index.ts') });
const composition = await selectComposition({ serveUrl, id: compId, browserExecutable });

for (let i = 0; i < frames.length; i++) {
  const f = frames[i];
  const outPath = path.join(outDir, `s${String(i + 1).padStart(2, '0')}_f${String(f).padStart(4, '0')}.jpg`);
  if (fs.existsSync(outPath) && fs.statSync(outPath).size > 2000) {
    continue;
  }
  await renderStill({
    composition,
    serveUrl,
    frame: f,
    output: outPath,
    imageFormat: 'jpeg',
    jpegQuality: 90,
    scale,
    browserExecutable,
  });
  if ((i + 1) % 6 === 0 || i === frames.length - 1) {
    console.log(`Rendered ${i + 1}/${frames.length} stills (${((Date.now() - t0) / 1000).toFixed(1)}s)`);
  }
}
console.log(`ALL_STILLS_OK -> ${outDir}`);
