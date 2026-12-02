// SHADO CLIPS V11 — Ep10 cast (psychology series). The protagonist stands for the viewer: a young adult with a signature
// silhouette (dusty-blue hoodie with drawstrings, tousled dark hair, white trainers) readable in every light.
import { Look7, Outfit7 } from '../v7/RigV7';
import { Stand7 } from '../v7/RigV7Motion';

export type Role = { L: Look7; O: Outfit7; body?: Stand7['body'] };
const base = { hairShade: '#0a0707', hairLight: '#5a4636', iris: '#3a2416' };
/** Protagonist (~25): medium-brown skin, tousled dark-brown hair, thick-ish brows, dusty-blue hoodie over a cream tee, dark jeans. */
export const ELIAN: Role = {
  L: { skin: '#d4a07c', skinShade: '#a8705a', skinDeep: '#7a4a3c', skinLight: '#f0c8a4', blush: '#cc7a64', lip: '#a45c52', ...base, hair: 'tousled', hairBase: '#2a1c14', hairLight: '#6a4e3a', browK: 1.15, headK: 0.88 } as Look7,
  O: { top: '#5f7d98', topShade: '#3e566e', topLight: '#86a2ba', inner: '#5f7d98', innerShade: '#3e566e', bottom: '#2e3a50', bottomShade: '#1a2232', bottomLight: '#4a5a74', shoe: '#ecebe6', shoeShade: '#b8b6ae', hood: '#567290' },
  body: { w: 1.0, h: 1.08 },
};
/** Clara — the person he struggles to talk to (close friend / partner): bun, oat cardigan, attentive. */
export const CLARA: Role = {
  L: { skin: '#e8c0a0', skinShade: '#b88870', skinDeep: '#8a5a4c', skinLight: '#fbe0c8', blush: '#e09080', lip: '#b8605e', ...base, hair: 'bun', hairBase: '#4a2e20', hairLight: '#8a5a3e', iris: '#4a3a2a', headK: 0.92 } as Look7,
  O: { top: '#d8c4a4', topShade: '#ae9878', topLight: '#f0e0c4', inner: '#6a4a5a', innerShade: '#4a3040', bottom: '#3a3440', bottomShade: '#221e28', bottomLight: '#56506a', shoe: '#5a3a2a', shoeShade: '#3a2418' },
  body: { w: 0.92, h: 0.97 },
};
/** Friends (café): each with a distinct silhouette, palette and energy. */
export const FRIENDS: Role[] = [
  { L: { skin: '#a87452', skinShade: '#7a4c36', skinDeep: '#54301f', skinLight: '#c89470', blush: '#a8604a', lip: '#7a4036', ...base, hair: 'curly', hairBase: '#1c120c', hairLight: '#5a3e2a' } as Look7, O: { top: '#e0a040', topShade: '#b07820', topLight: '#f4c870', inner: '#e0a040', innerShade: '#b07820', bottom: '#3a3a44', bottomShade: '#1e1e26', bottomLight: '#5a5a66', shoe: '#2a2a2e', shoeShade: '#141416' }, body: { w: 0.94, h: 0.96 } },
  { L: { skin: '#f0c8ac', skinShade: '#c48a7c', skinDeep: '#9a6262', skinLight: '#ffe8d4', blush: '#e89080', lip: '#c06a68', ...base, hair: 'buzz', hairBase: '#6a4a30', glasses: true, beard: '#6a4a30' } as Look7, O: { top: '#4a6a4a', topShade: '#2e4a32', topLight: '#6a8a64', inner: '#e8e4da', innerShade: '#b8b4aa', bottom: '#4a3e30', bottomShade: '#2a2218', bottomLight: '#6a5a48', shoe: '#6a4a2a', shoeShade: '#3a2818' }, body: { w: 1.12, h: 1.04 } },
  { L: { skin: '#e8b896', skinShade: '#b8846a', skinDeep: '#8a564a', skinLight: '#f8d8bc', blush: '#d8866e', lip: '#b0645a', ...base, hair: 'bob', hairBase: '#141012', hairLight: '#4a4048' } as Look7, O: { top: '#a83a4a', topShade: '#782430', topLight: '#c86070', inner: '#a83a4a', innerShade: '#782430', bottom: '#2a2c38', bottomShade: '#16171e', bottomLight: '#4a4c5a', shoe: '#e8e4da', shoeShade: '#b8b4aa' }, body: { w: 0.9, h: 0.94 } },
];
