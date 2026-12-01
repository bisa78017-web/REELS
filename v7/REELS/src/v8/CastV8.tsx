// SHADO CLIPS V8 — cast for Ep07 (Tham Luang): 12 distinct boys, their 25-year-old coach, cave divers, rescuers.
// Each boy differs in height, hair, face proportions (via look), skin tone and clothing — never one clone recoloured.
import { Look7, Outfit7, Pose7 } from '../v7/RigV7';

const SKIN = [
  { skin: '#d9a37e', skinShade: '#a86f55', skinDeep: '#7a4a3c', skinLight: '#f2c7a2', blush: '#cf7a62', lip: '#a35a50' },
  { skin: '#c98e66', skinShade: '#955c45', skinDeep: '#6a3d30', skinLight: '#e6b28a', blush: '#c06a52', lip: '#904c42' },
  { skin: '#e0b08a', skinShade: '#b07a60', skinDeep: '#82503f', skinLight: '#f6d2b0', blush: '#d6846a', lip: '#ac6256' },
  { skin: '#b9805c', skinShade: '#86523c', skinDeep: '#5c3428', skinLight: '#d8a37e', blush: '#ad5e48', lip: '#80443a' },
  { skin: '#cf9a72', skinShade: '#9c654c', skinDeep: '#704434', skinLight: '#ecbd96', blush: '#c47058', lip: '#985248' },
];
const HAIR = { hairBase: '#17110f', hairShade: '#070505', hairLight: '#3e302a', iris: '#2c1a12' };
const kid = (hair: Look7['hair'], skin: number, extra: Partial<Look7> = {}): Look7 => ({ ...SKIN[skin], ...HAIR, hair, ...extra } as Look7);
const kit = (top: string, topShade: string, topLight: string, bottom = '#1f2230', extra: Partial<Outfit7> = {}): Outfit7 => ({
  top, topShade, topLight, inner: top, innerShade: topShade, bottom, bottomShade: '#11131c', bottomLight: '#3a3f52', shoe: '#2a2a2e', shoeShade: '#121214', ...extra,
});

/** The twelve boys: [look, outfit, relative scale]. */
export const BOYS: Array<{ L: Look7; O: Outfit7; s: number; name: string }> = [
  { name: 'b1', L: kid('spiky', 0), O: kit('#c0352f', '#8a2420', '#e06a5e'), s: 0.84 },
  { name: 'b2', L: kid('buzz', 1), O: kit('#2a5aa8', '#1a3a74', '#5a86cc'), s: 0.9 },
  { name: 'b3', L: kid('employeeShort', 2), O: kit('#ececec', '#b8bcc4', '#ffffff', '#2a3040'), s: 0.95 },
  { name: 'b4', L: kid('spiky', 3, { hairBase: '#241a14' }), O: kit('#e8b830', '#a88220', '#f6d870'), s: 0.82 },
  { name: 'b5', L: kid('buzz', 4), O: kit('#2f8a4f', '#1e5a34', '#5ab37a'), s: 0.98 },
  { name: 'b6', L: kid('employeeShort', 0, { glasses: true }), O: kit('#2a2a30', '#141418', '#4a4a54'), s: 0.88 },
  { name: 'b7', L: kid('spiky', 2), O: kit('#d8662a', '#9a441a', '#f29460'), s: 0.8 },
  { name: 'b8', L: kid('buzz', 3), O: kit('#7a3a8a', '#4e2258', '#a266b2'), s: 0.92 },
  { name: 'b9', L: kid('employeeShort', 4), O: kit('#3a8ab8', '#24607e', '#6ab2da'), s: 1.0 },
  { name: 'b10', L: kid('spiky', 1, { hairBase: '#120c0a' }), O: kit('#9a2a3a', '#6a1a28', '#c2566a'), s: 0.86 },
  { name: 'b11', L: kid('buzz', 2), O: kit('#cfcfc4', '#9a9a90', '#efefe6', '#3a2a22'), s: 0.9 },
  { name: 'b12', L: kid('employeeShort', 3), O: kit('#1f6a6a', '#124646', '#4a9a9a'), s: 0.83 },
];
export const COACH: { L: Look7; O: Outfit7; s: number } = { L: kid('buzz', 2, { hairBase: '#221814' }), O: kit('#4a4e58', '#2c2f36', '#6e7380', '#2a2622'), s: 1.06 };
export const DIVER: Look7 = { ...SKIN[2], skin: '#e8b89a', skinShade: '#b9806a', hair: 'helmet', hairBase: '#2e3136', hairShade: '#1a1c20', hairLight: '#5a6068', iris: '#3a5a6a' } as Look7;
export const DIVER2: Look7 = { ...DIVER, skin: '#f0c8ac', skinShade: '#c48a7c', iris: '#4a3a2a' };
export const OUT_DIVER: Outfit7 = kit('#1c1e24', '#0c0d10', '#3a3e48', '#14161c', { inner: '#e8b830', innerShade: '#a88220' });

// Seated poses on rock
export const P_CROSSLEG: Pose7 = {
  hipL: [-62, -60], hipR: [62, -60], kneeL: [-176, -84], kneeR: [176, -84], ankleL: [-40, -40], ankleR: [40, -40],
  shL: [-104, -410], shR: [100, -410], elL: [-150, -250], elR: [146, -250], wrL: [-34, -170], wrR: [30, -170],
  headAt: [-10, -684], headTilt: -2, hands: 'clasp',
};
export const P_LEAN: Pose7 = {
  hipL: [-60, -58], hipR: [60, -58], kneeL: [-110, -230], kneeR: [90, -200], ankleL: [-150, -36], ankleR: [140, -30],
  shL: [-104, -404], shR: [100, -404], elL: [-170, -260], elR: [170, -250], wrL: [-150, -200], wrR: [150, -190],
  headAt: [-14, -680], headTilt: 8, hands: 'none',
};
