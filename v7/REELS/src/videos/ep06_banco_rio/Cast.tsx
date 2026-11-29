// Ep06 cast poses & variants (V7 rig).
import { P2 } from '../../v7/GeometryV7';
import { Look7, MARIA, Pose7 } from '../../v7/RigV7';

export const L_HALL: P2 = [-0.86, -0.5];
export const L_DESK: P2 = [0.92, -0.35];
export const L_MORNING: P2 = [-0.8, -0.6];
export const L_AFTER: P2 = [-0.6, -0.8];
export const L_DUSK: P2 = [0.8, -0.45];
export const L_COURT: P2 = [-0.7, -0.7];
export const L_OFFICE: P2 = [0.6, -0.8];
export const L_KITCHEN: P2 = [0.5, -0.85];
export const L_TOP: P2 = [0.05, -1];

export const MARIA_OLD: Look7 = { ...MARIA, hairBase: '#6b5a50', hairShade: '#3e322c', hairLight: '#a89484' };

export const P_HUG: Pose7 = {
  hipL: [-60, -58], hipR: [60, -58], kneeL: [-84, -262], kneeR: [38, -276], ankleL: [-108, -40], ankleR: [50, -40],
  shL: [-104, -410], shR: [100, -410], elL: [-152, -250], elR: [128, -244], wrL: [-48, -292], wrR: [6, -298],
  headAt: [-14, -684], headTilt: -4, hands: 'clasp',
};
export const P_HUSBAND: Pose7 = {
  hipL: [-64, -60], hipR: [64, -60], kneeL: [-150, -250], kneeR: [96, -236], ankleL: [-176, -38], ankleR: [140, -34],
  shL: [-110, -414], shR: [110, -414], elL: [-188, -290], elR: [180, -280], wrL: [-140, -266], wrR: [124, -254],
  headAt: [6, -686], headTilt: 5, hands: 'kneeRest',
};
export const P_EMPLOYEE: Pose7 = {
  hipL: [-66, -60], hipR: [66, -60], kneeL: [-124, -296], kneeR: [116, -292], ankleL: [-128, -40], ankleR: [124, -40],
  shL: [-106, -414], shR: [106, -414], elL: [-118, -336], elR: [112, -334], wrL: [-34, -262], wrR: [34, -264],
  headAt: [-10, -684], headTilt: -9, hands: 'hang',
};
/** Seated on a chair (hips at seat height), hands together in the lap / on a table. */
export const P_CHAIR: Pose7 = {
  hipL: [-62, -250], hipR: [62, -250], kneeL: [-72, -236], kneeR: [66, -236], ankleL: [-84, -40], ankleR: [76, -40],
  shL: [-104, -594], shR: [100, -594], elL: [-150, -440], elR: [140, -440], wrL: [-56, -392], wrR: [4, -396],
  headAt: [-12, -868], headTilt: -3, hands: 'clasp',
};
