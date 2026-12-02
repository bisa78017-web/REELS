// Ep13 kit: re-exports + phone screens, boxes, the hood-up look and the memory grade. Nothing rebuilt.
import React from 'react';
import { INK7 } from '../../v7/GeometryV7';
import { Look7 } from '../../v7/RigV7';
import { ELIAN } from '../../v12/CastV12';

export { at, Mug, Plaque, S8, TableFG, Wash } from '../ep11_alerta/Kit11';
export { Bear, ToyCar } from '../ep11_alerta/ValidationV12';
export { RimSil } from '../ep09_bukele/Kit09';
export { Blanket, LyingPerson, PhoneHand } from '../../v12/BedV12';
export { RGlow } from '../../v12/RoomV12';
export { TopHand } from '../ep12_casa/Kit12';
export { ChatDraft, kneesUpPose } from './ValidationEp13';

/** His protective shell: the signature hoodie with the hood UP (same identity, face framed and half-hidden). */
export const EL_HOOD: Look7 = { ...ELIAN.L, hoodUp: '#5a7894' };
/** Old conversation scrolling up (warm memories), ending on a photo of the two of them. scroll 0..1. */
export const ChatHistory: React.FC<{ scroll: number }> = ({ scroll }) => {
  const msgs: Array<[boolean, string]> = [[false, 'jajaja no puedo contigo'], [true, '¿mañana en la azotea?'], [false, '¡sí! llevo algo de cena 🍕'], [true, 'eres la mejor'], [false, 'gracias por lo de hoy ❤'], [true, 'siempre'], [false, 'mira qué foto 📷']];
  const y0 = 40 - scroll * 150;
  return <g><clipPath id="chc"><rect x={-35} y={-56} width={70} height={116} /></clipPath>
    <rect x={-35} y={-70} width={70} height={14} fill="#e8eef4" /><circle cx={-26} cy={-63} r={5} fill="#c86a4a" /><text x={-18} y={-60} fontSize={7} fontFamily="Arial" fill="#2a2a2a" fontWeight={700}>Lucía</text>
    <g clipPath="url(#chc)">{msgs.map(([me, t], i) => { const y = y0 + i * 22 - 120; return <g key={i}><rect x={me ? -6 : -32} y={y} width={38} height={16} rx={5} fill={me ? '#9be08a' : '#ffffff'} stroke="#c8d0d8" strokeWidth={0.6} /><text x={me ? -4 : -30} y={y + 10} fontSize={4.4} fontFamily="Arial" fill="#2a2a2a">{t}</text></g>; })}
      <g transform={`translate(-30,${y0 + msgs.length * 22 - 116})`}><rect width={44} height={40} rx={4} fill="#f0a868" /><rect y={26} width={44} height={14} fill="#3a2e4a" /><circle cx={14} cy={20} r={6} fill="#2a1c14" /><circle cx={28} cy={21} r={6} fill="#8a3a22" /><path d="M8,40 L8,28 L20,28 L20,40 M22,40 L22,29 L34,29 L34,40" fill="#4a5a7a" /></g></g></g>;
};
/** The message finally sent. sent 0..1 (bubble pops in), chars typed before. */
export const ChatSend: React.FC<{ chars: number; sent: number; f: number }> = ({ chars, sent, f }) => {
  const t = 'Te echo de menos';
  return <g><rect x={-35} y={-70} width={70} height={14} fill="#e8eef4" /><circle cx={-26} cy={-63} r={5} fill="#c86a4a" /><text x={-18} y={-60} fontSize={7} fontFamily="Arial" fill="#2a2a2a" fontWeight={700}>Lucía</text>
    <rect x={-31} y={-48} width={56} height={22} rx={6} fill="#ffffff" stroke="#c8d0d8" strokeWidth={0.8} /><text x={-28} y={-40} fontSize={5.4} fontFamily="Arial" fill="#2a2a2a">¿Estás bien? Hace días</text><text x={-28} y={-32} fontSize={5.4} fontFamily="Arial" fill="#2a2a2a">que no sé de ti.</text>
    {sent > 0 ? <g transform={`translate(0,${(1 - sent) * 30})`} opacity={sent}><rect x={-14} y={-16} width={46} height={15} rx={6} fill="#9be08a" /><text x={-11} y={-6} fontSize={5.6} fontFamily="Arial" fill="#1a3a1a">{t}</text><text x={24} y={4} fontSize={5} fill="#4a8ab0">✓✓</text></g> : null}
    <rect x={-33} y={44} width={66} height={14} rx={6} fill="#ffffff" stroke="#9ab0c4" strokeWidth={1} />
    {sent < 0.3 ? <text x={-30} y={53} fontSize={5.8} fontFamily="Arial" fill="#2a2a2a">{t.slice(0, Math.floor(chars))}{Math.floor(f / 15) % 2 ? '|' : ''}</text> : null}
    <circle cx={28} cy={51} r={5} fill={chars >= t.length ? '#3a8ad0' : '#c8d0d8'} /></g>;
};
/** A cardboard box (or a stack). */
export const Boxes: React.FC<{ n?: number }> = ({ n = 1 }) => (
  <g>{Array.from({ length: n }, (_, i) => <g key={i} transform={`translate(${(i % 2) * 8},${-i * 96})`}><rect x={-90} y={-96} width={180} height={96} fill="#c8a070" stroke={INK7} strokeWidth={4} /><path d="M-90,-96 L0,-80 L90,-96 M0,-80 L0,0" stroke="#a8804a" strokeWidth={4} fill="none" /><rect x={-20} y={-96} width={40} height={20} fill="#e8d8b0" opacity={0.7} /></g>)}</g>
);
/** The past: violet-warm, slightly desaturated, soft vignette (cheap overlay). */
export const PastGrade: React.FC<{ o?: number }> = ({ o = 1 }) => (
  <svg width={1080} height={1920} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }} opacity={o}>
    <defs><radialGradient id="pastv" cx="0.5" cy="0.45" r="0.75"><stop offset="0.6" stopColor="#1a1020" stopOpacity={0} /><stop offset="1" stopColor="#0a0612" stopOpacity={0.6} /></radialGradient></defs>
    <rect width={1080} height={1920} fill="#9a8ab0" opacity={0.2} style={{ mixBlendMode: 'color' }} /><rect width={1080} height={1920} fill="url(#pastv)" />
  </svg>
);
/** Dawn painted into the EP10 night bedroom: sky in the window, a soft shaft, warm wash (bgExtra + overlay pair). k 0..1. */
export const DawnWindow: React.FC<{ k: number }> = ({ k }) => (
  <g opacity={k}><defs><linearGradient id="dwn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#8aa4d0" /><stop offset="0.7" stopColor="#f0c8a0" /><stop offset="1" stopColor="#ffe0b0" /></linearGradient></defs>
    <rect x={-150} y={250} width={620} height={800} fill="url(#dwn)" />{Array.from({ length: 10 }, (_, i) => <rect key={i} x={-150 + i * 62} y={760 + (i % 4) * 40} width={48} height={300 - (i % 4) * 40} fill="#6a6a8a" opacity={0.8} />)}
    <rect x={150} y={240} width={16} height={820} fill="#1a2232" /><rect x={-160} y={640} width={640} height={14} fill="#1a2232" />
    <polygon points="-150,1060 470,1060 1300,2400 300,2400" fill="#ffe0b0" opacity={0.16} style={{ mixBlendMode: 'screen' }} /></g>
);
