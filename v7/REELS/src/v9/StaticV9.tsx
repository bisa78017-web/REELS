// V9 static-layer bake: any registered static background is pre-rendered once (tools/bake_rocks.mjs → public/bake/st_<k>.webp)
// and drawn as one image per frame. Change the key (e.g. _v2) whenever the artwork changes.
import React from 'react';
import { staticFile } from 'remotion';
import { BAKE_MODE, bakedRect } from '../v8/Bake';

export type StaticEntry = { b: [number, number, number, number]; C: React.FC };
export const STATIC: Record<string, StaticEntry> = {};
export const registerStatic = (k: string, e: StaticEntry) => { STATIC[k] = e; return k; };

export const Static: React.FC<{ k: string }> = ({ k }) => {
  const e = STATIC[k];
  if (!e) return null;
  if (BAKE_MODE === 'collect') { console.log(`STATIC ${k} ${e.b.join(',')}`); return null; }
  const r = bakedRect(`st_${k}`);
  if (r) return <image href={staticFile(`bake/st_${k}.webp`)} x={r[0]} y={r[1]} width={r[2]} height={r[3]} preserveAspectRatio="none" />;
  return <e.C />;
};
export const StaticBake: React.FC<{ k: string }> = ({ k }) => {
  const e = STATIC[k];
  if (!e) return null;
  const [x, y, w, h] = e.b;
  return <svg width={w} height={h} viewBox={`${x} ${y} ${w} ${h}`} style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}><e.C /></svg>;
};
