// Bake cache: static painterly elements (Rock) are pre-rendered once to WebP and reused on every frame.
// Modes (REMOTION_BAKE env): '' = use baked images when present, 'collect' = log props of every Rock (no draw), 'live' = never use cache.
import { BAKED } from './bakeManifest';

export const BAKE_MODE: string = (typeof process !== 'undefined' && process.env && process.env.REMOTION_BAKE) || '';
export const hashStr = (s: string): string => {
  let h1 = 0x811c9dc5, h2 = 0x01000193;
  for (let i = 0; i < s.length; i++) { const c = s.charCodeAt(i); h1 = Math.imul(h1 ^ c, 16777619); h2 = Math.imul(h2 + c, 2654435761); }
  return (h1 >>> 0).toString(16).padStart(8, '0') + (h2 >>> 0).toString(16).padStart(8, '0');
};
/** Bounds of an SVG path from its coordinate pairs (control points included → conservative). */
export const pathBounds = (d: string, pad: number): [number, number, number, number] => {
  const n = (d.match(/-?\d+(\.\d+)?/g) || []).map(Number);
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (let i = 0; i + 1 < n.length; i += 2) { x0 = Math.min(x0, n[i]); x1 = Math.max(x1, n[i]); y0 = Math.min(y0, n[i + 1]); y1 = Math.max(y1, n[i + 1]); }
  return [Math.floor(x0 - pad), Math.floor(y0 - pad), Math.ceil(x1 - x0 + 2 * pad), Math.ceil(y1 - y0 + 2 * pad)];
};
export const bakedRect = (key: string): [number, number, number, number] | undefined => (BAKE_MODE ? undefined : BAKED[key]);
