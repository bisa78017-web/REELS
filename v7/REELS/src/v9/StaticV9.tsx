// V9 static-layer bake: any registered static background is pre-rendered once (tools/bake_rocks.mjs → public/bake/st_<k>.webp)
// and drawn as one image per frame. Change the key (e.g. _v2) whenever the artwork changes.
import React from 'react';
import { staticFile } from 'remotion';
import { BAKE_MODE, bakedRect } from '../v8/Bake';

/** blur > 0 also bakes a defocused copy (`st_<k>_b`) so rack focus is a cheap crossfade instead of a live blur filter. */
export type StaticEntry = { b: [number, number, number, number]; C: React.FC; blur?: number };
export const STATIC: Record<string, StaticEntry> = {};
export const registerStatic = (k: string, e: StaticEntry) => { STATIC[k] = e; return k; };

/** focus: 1 = sharp, 0 = fully defocused (needs `blur` in the entry). */
export const Static: React.FC<{ k: string; focus?: number }> = ({ k, focus = 1 }) => {
  const e = STATIC[k];
  if (!e) return null;
  if (BAKE_MODE === 'collect') { console.log(`STATIC ${k} ${e.b.join(',')} ${e.blur ?? 0}`); return null; }
  const r = bakedRect(`st_${k}`), rb = e.blur ? bakedRect(`st_${k}_b`) : undefined;
  const img = (key: string, q: [number, number, number, number], o = 1) => <image href={staticFile(`bake/${key}.webp`)} x={q[0]} y={q[1]} width={q[2]} height={q[3]} preserveAspectRatio="none" opacity={o} />;
  if (r && rb && focus < 1) return focus <= 0 ? img(`st_${k}_b`, rb) : <g>{img(`st_${k}_b`, rb)}{img(`st_${k}`, r, focus)}</g>;
  if (r) return img(`st_${k}`, r);
  return focus < 1 && e.blur ? <g filter={`url(#stb_${k})`}><defs><filter id={`stb_${k}`} x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation={e.blur * (1 - focus)} /></filter></defs><e.C /></g> : <e.C />;
};
export const StaticBake: React.FC<{ k: string; blur?: boolean }> = ({ k, blur }) => {
  const e = STATIC[k];
  if (!e) return null;
  const [x, y, w, h] = e.b;
  return <svg width={w} height={h} viewBox={`${x} ${y} ${w} ${h}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
    {blur ? <defs><filter id="stbake" x="0" y="0" width="100%" height="100%"><feGaussianBlur stdDeviation={e.blur ?? 8} edgeMode="duplicate" /></filter></defs> : null}
    <g filter={blur ? 'url(#stbake)' : undefined}><e.C /></g></svg>;
};
