// SHADO CLIPS V12 — Ep11 cast. The series protagonist (ELIAN, V11) now has a CHILD version (~8): same skin, hair colour and
// tousled shape, same dusty-blue as a signature colour (a knitted jumper instead of the hoodie), but a child face (Look7.child),
// a larger head (headK) and short body proportions. Parents are ordinary, tired people — never villains.
import { Look7 } from '../v7/RigV7';
import { ELIAN, Role } from '../v11/CastV11';

export { ELIAN, CLARA } from '../v11/CastV11';
/** Elian at ~8: rounder face, bigger eyes, finer brows; jumper in the series' dusty blue. Use with StandingPerson s ≈ 0.62–0.68 of the adult. */
export const ELIAN_KID: Role = {
  L: { ...ELIAN.L, child: true, headK: 1.16, browK: 0.9, skinLight: '#f6d0ae', blush: '#e08a70' } as Look7,
  O: { top: '#6a8aa8', topShade: '#48647e', topLight: '#90acc4', inner: '#6a8aa8', innerShade: '#48647e', bottom: '#4a5a72', bottomShade: '#2e3a4e', bottomLight: '#6a7a94', shoe: '#d8584a', shoeShade: '#a83a32' },
  body: { w: 0.84, h: 0.74 },
};
/** Pyjamas for the night scenes. */
export const ELIAN_KID_PJ: Role = { ...ELIAN_KID, O: { ...ELIAN_KID.O, top: '#8a9ac8', topShade: '#5e6e9c', topLight: '#b0bce0', inner: '#8a9ac8', innerShade: '#5e6e9c', bottom: '#8a9ac8', bottomShade: '#5e6e9c', bottomLight: '#b0bce0', shoe: '#e8d8c8', shoeShade: '#b8a898' } };
/** Mother (~35): wavy dark hair, terracotta cardigan; warm when she can be, overwhelmed when she can't. */
export const MOTHER: Role = {
  L: { skin: '#d8a882', skinShade: '#a87460', skinDeep: '#7a4a3e', skinLight: '#f2cca8', blush: '#d4826a', lip: '#a85a52', hair: 'mariaWavy', hairBase: '#3a2418', hairShade: '#1c100a', hairLight: '#7a5038', iris: '#3a2416', headK: 0.92 } as Look7,
  O: { top: '#b8684a', topShade: '#8a4632', topLight: '#d88a6a', inner: '#efe2cc', innerShade: '#c0a990', bottom: '#4a3e4a', bottomShade: '#2e2630', bottomLight: '#6a5e6a', shoe: '#5a3a2a', shoeShade: '#3a2418' },
  body: { w: 0.96, h: 1.0 },
};
/** Father (~38): short hair, light stubble, grey-green work shirt; present in the room, somewhere else in his head. */
export const FATHER: Role = {
  L: { skin: '#cf9a78', skinShade: '#9a6450', skinDeep: '#6c3e34', skinLight: '#eabc98', blush: '#c47660', lip: '#985248', hair: 'employeeShort', hairBase: '#2a1c14', hairShade: '#140c08', hairLight: '#5a4030', iris: '#2e2016', beard: '#4a3428', headK: 0.9 } as Look7,
  O: { top: '#6a7a6a', topShade: '#4a584a', topLight: '#8a9a88', inner: '#e8e4da', innerShade: '#b8b4aa', bottom: '#3a3e4a', bottomShade: '#22242c', bottomLight: '#5a5e6a', shoe: '#2a2220', shoeShade: '#141010' },
  body: { w: 1.1, h: 1.06 },
};
/** Nadia — the colleague in the hook: glasses, black bob, mustard blouse. Her micro-change of tone is the trigger. */
export const NADIA: Role = {
  L: { skin: '#b07a56', skinShade: '#80503a', skinDeep: '#583224', skinLight: '#d09a74', blush: '#b0624a', lip: '#8a4a40', hair: 'bob', hairBase: '#120e10', hairShade: '#060406', hairLight: '#3a3438', iris: '#2a1a10', glasses: true, headK: 0.92 } as Look7,
  O: { top: '#d8a040', topShade: '#a87420', topLight: '#f0c470', inner: '#d8a040', innerShade: '#a87420', bottom: '#2a2c38', bottomShade: '#16171e', bottomLight: '#4a4c5a', shoe: '#1c1c20', shoeShade: '#0c0c0e' },
  body: { w: 0.94, h: 0.98 },
};
