// SHADO CLIPS V10 — Ep09 cast. Each role has a distinct silhouette (build/height via st.body), wardrobe layer and palette,
// so secondary characters never read as recoloured clones. Real people are drawn as recognisable but sober stylisations.
import { Look7, Outfit7 } from '../v7/RigV7';
import { Stand7 } from '../v7/RigV7Motion';
import { rr } from '../v9/KitV9';

export type Role = { L: Look7; O: Outfit7; body?: Stand7['body'] };
const sk = {
  latamL: { skin: '#e0b090', skinShade: '#b07e62', skinDeep: '#80523e', skinLight: '#f4cfac', blush: '#d4826a', lip: '#a86058' },
  latam: { skin: '#c99068', skinShade: '#986048', skinDeep: '#6c4034', skinLight: '#e8b48c', blush: '#c46c54', lip: '#94524a' },
  latamD: { skin: '#a87452', skinShade: '#7a4c36', skinDeep: '#54301f', skinLight: '#c89470', blush: '#a8604a', lip: '#7a4036' },
  hai1: { skin: '#7a4e36', skinShade: '#553220', skinDeep: '#3a2014', skinLight: '#9a6a4c', blush: '#86452e', lip: '#583024' },
  hai2: { skin: '#5e3a28', skinShade: '#3e2418', skinDeep: '#28160e', skinLight: '#7e543c', blush: '#6c3424', lip: '#422218' },
  hai3: { skin: '#946044', skinShade: '#6a3e2a', skinDeep: '#48261a', skinLight: '#b4805e', blush: '#9a5038', lip: '#6a3a2c' },
  eu: { skin: '#f0c8ac', skinShade: '#c48a7c', skinDeep: '#9a6262', skinLight: '#ffe8d4', blush: '#e89080', lip: '#c06a68' },
};
const L = (s: keyof typeof sk, o: Partial<Look7>): Look7 => ({ ...sk[s], hairShade: '#0a0707', hairLight: '#4a3a30', iris: '#2a1a12', ...o } as Look7);
const O = (top: string, topShade: string, topLight: string, inner: string, innerShade: string, bottom: string, extra: Partial<Outfit7> = {}): Outfit7 =>
  ({ top, topShade, topLight, inner, innerShade, bottom, bottomShade: '#16171c', bottomLight: '#4a4c58', shoe: '#1c1c20', shoeShade: '#0a0a0c', ...extra });

/** Nayib Bukele — short dark hair, trimmed full beard, dark suit with open white shirt (institutional look). */
export const BUKELE: Role = { L: L('latamL', { hair: 'quiff', hairBase: '#18110e', hairLight: '#4a3a32', beard: '#1e1612', mustache: true, browK: 1.35, iris: '#2a1a10' }), O: O('#1c2230', '#10141e', '#3a4458', '#f4f4f0', '#c8ccd0', '#1c2230'), body: { w: 1.02, h: 1.0 } };
/** Wilson Joseph ("Lanmò Sanjou") — only ever shown in partial shadow / silhouette (no glorification). */
export const WILSON: Role = { L: L('hai2', { hair: 'buzz', hairBase: '#0e0a08', beard: '#0e0a08' }), O: O('#2a2a2e', '#16161a', '#46464e', '#2a2a2e', '#16161a', '#2a2c34'), body: { w: 1.15, h: 1.02 } };
/** Four Salvadoran Air Force aviation technicians: olive flight coveralls, distinct ages/builds/heights. Names are not shown (not in narration). */
const FLIGHT = (seed: number) => O(['#5a6448', '#4e5a44', '#606a4e', '#56603f'][seed], '#363e2c', '#7a8664', ['#5a6448', '#4e5a44', '#606a4e', '#56603f'][seed], '#363e2c', '#4a5238', { shoe: '#2a2420', shoeShade: '#120e0a' });
export const TECHS: Role[] = [
  { L: L('latam', { hair: 'employeeShort', hairBase: '#140e0c', mustache: true }), O: FLIGHT(0), body: { w: 1.08, h: 0.98 } },
  { L: L('latamL', { hair: 'buzz', hairBase: '#1a1210' }), O: FLIGHT(1), body: { w: 0.92, h: 1.05 } },
  { L: L('latamD', { hair: 'spiky', hairBase: '#120c0a', glasses: true }), O: FLIGHT(2), body: { w: 0.98, h: 0.95 } },
  { L: L('latam', { hair: 'husbandGrey', hairBase: '#5a5048', hairShade: '#2a241e', hairLight: '#8a8076', beard: '#4a4038' }), O: FLIGHT(3), body: { w: 1.14, h: 1.0 } },
];
/** Salvadoran soldier: digital camo, plate-carrier vest, olive patrol cap. */
export const soldier = (i: number): Role => ({ L: L((['latam', 'latamL', 'latamD'] as const)[i % 3], { hair: 'cap', hairBase: '#4a5238' }), O: O('#6a7056', '#464c38', '#8a9070', '#6a7056', '#464c38', '#5a604a', { camo: ['#4a5038', '#8a8a66', '#3a3e2c'], vest: '#4a5038', shoe: '#2a2420' }), body: { w: 1.0 + (i % 3) * 0.06, h: 0.96 + (i % 2) * 0.06 } });
/** Haitian National Police officer: navy uniform. */
export const police = (i: number): Role => ({ L: L((['hai1', 'hai2', 'hai3'] as const)[i % 3], { hair: 'cap', hairBase: '#141c30' }), O: O('#1e2a44', '#121a2e', '#3a4a6a', '#1e2a44', '#121a2e', '#1e2a44', { vest: '#141c2e' }), body: { w: 1.04, h: 1.0 } });
/** Journalist: press vest, camera or phone. */
export const journalist = (i: number): Role => ({ L: L((['eu', 'latam', 'hai3'] as const)[i % 3], { hair: (['bob', 'employeeShort', 'curly'] as const)[i % 3], hairBase: ['#5a3a22', '#1a1210', '#2a1c14'][i % 3], glasses: i % 2 === 0 }), O: O('#e8e4da', '#b8b4aa', '#ffffff', '#e8e4da', '#b8b4aa', '#3a3e4a', { pressVest: true }), body: { w: 0.95, h: 1.0 } });
/** International representative (UN-style): suit, light-blue lanyard (no real emblem). */
export const diplomat = (i: number): Role => ({ L: L((['eu', 'hai3', 'latamL'] as const)[i % 3], { hair: (['husbandGrey', 'bun', 'employeeShort'] as const)[i % 3], hairBase: ['#b8b0a6', '#1a1210', '#3a2a20'][i % 3], glasses: i % 2 === 0 }), O: O('#2a3448', '#1a2030', '#46526a', '#f4f4f0', '#c8ccd0', '#2a3448', { lanyard: '#4aa0e0' }), body: { w: 1.0, h: 1.02 } });
/** Haitian civilians: age, build, headwraps, skirts, work clothes — sampled so neighbours never share a silhouette. */
const CIV_TOP: Array<[string, string, string]> = [['#e8a040', '#b07020', '#f8c870'], ['#3a7ab0', '#22507a', '#6aa0d0'], ['#d8d0c0', '#a8a090', '#f4ece0'], ['#a83a4a', '#782430', '#c86070'], ['#4a8a5a', '#2e5e3a', '#78b088'], ['#f2e8a0', '#c0b470', '#fff8c8'], ['#6a4a8a', '#46305e', '#9a7ab8'], ['#2a2c34', '#16181c', '#4a4c58']];
export const civilian = (i: number): Role => {
  const female = rr(i * 3 + 1) < 0.5, age = rr(i * 7 + 2), t = CIV_TOP[(i * 5) % CIV_TOP.length], skin = (['hai1', 'hai2', 'hai3'] as const)[i % 3];
  const hair = female ? ((['wrap', 'bun', 'curly', 'bob'] as const)[i % 4]) : ((['buzz', 'employeeShort', 'quiff', 'spiky'] as const)[i % 4]);
  const look = L(skin, { hair, hairBase: hair === 'wrap' ? ['#c83a3a', '#e8a020', '#2a6ab0', '#3a8a4a'][i % 4] : age > 0.8 ? '#9a928a' : '#0e0a08', hairShade: hair === 'wrap' ? '#4a1a1a' : '#0a0707', hairLight: hair === 'wrap' ? '#f8e8c0' : '#3a2a20', glasses: age > 0.75 && rr(i) < 0.5, beard: !female && rr(i + 5) < 0.3 ? '#0e0a08' : undefined });
  const wear = O(t[0], t[1], t[2], t[0], t[1], female && rr(i + 8) < 0.6 ? t[1] : ['#3a3226', '#2a3448', '#4a4a50', '#5a4a38'][i % 4], female && rr(i + 8) < 0.6 ? { skirt: ['#3a5a8a', '#8a3a3a', '#d8b060', '#4a6a4a'][i % 4], skirtShade: '#1c1c22' } : {});
  return { L: look, O: wear, body: { w: 0.88 + rr(i * 11) * 0.32, h: age < 0.12 ? 0.78 : 0.92 + rr(i * 13) * 0.14 } };
};
/** Salvadoran civilians / officials (institutional settings). */
export const salvadoran = (i: number): Role => ({ L: L((['latam', 'latamL', 'latamD'] as const)[i % 3], { hair: (['employeeShort', 'bob', 'buzz', 'bun'] as const)[i % 4], hairBase: '#1a1210', glasses: i % 3 === 1 }), O: O(['#2a3a5a', '#e8e8ec', '#1e2430'][i % 3], ['#1a2440', '#b8b8c0', '#10141c'][i % 3], ['#4a5a7a', '#ffffff', '#3a4250'][i % 3], '#f4f4f0', '#c8ccd0', '#2a2c34'), body: { w: 0.92 + (i % 4) * 0.07, h: 0.95 + (i % 3) * 0.05 } });
