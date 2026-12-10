// Operaciones sobre secuencias de ácidos nucleicos.
// Todas las funciones trabajan con secuencias en sentido 5'→3' salvo que se indique lo contrario.

export type NucleicKind = 'DNA' | 'RNA';

const DNA_COMP: Record<string, string> = { A: 'T', T: 'A', G: 'C', C: 'G', N: 'N' };
const RNA_COMP: Record<string, string> = { A: 'U', U: 'A', G: 'C', C: 'G', N: 'N' };

/** Limpia una secuencia: mayúsculas, sin espacios, números ni saltos de línea. */
export function clean(seq: string): string {
  return seq.toUpperCase().replace(/[^A-Z]/g, '');
}

export interface ValidationResult {
  ok: boolean;
  seq: string;
  invalid: string[];
  message?: string;
}

export function validate(seq: string, kind: NucleicKind, allowN = false): ValidationResult {
  const s = clean(seq);
  const alphabet = kind === 'DNA' ? 'ACGT' : 'ACGU';
  const allowed = allowN ? alphabet + 'N' : alphabet;
  const invalid = [...new Set([...s].filter((c) => !allowed.includes(c)))];
  if (s.length === 0) return { ok: false, seq: s, invalid, message: 'La secuencia está vacía.' };
  if (invalid.length) {
    const hint =
      kind === 'DNA' && invalid.includes('U')
        ? ' El ADN contiene timina (T), no uracilo (U).'
        : kind === 'RNA' && invalid.includes('T')
          ? ' El ARN contiene uracilo (U), no timina (T).'
          : '';
    return { ok: false, seq: s, invalid, message: `Caracteres no válidos para ${kind === 'DNA' ? 'ADN' : 'ARN'}: ${invalid.join(', ')}.${hint}` };
  }
  return { ok: true, seq: s, invalid: [] };
}

/** Complemento base a base, en la MISMA orientación (alineado debajo, leído 3'→5'). */
export function complement(seq: string, kind: NucleicKind = 'DNA'): string {
  const map = kind === 'DNA' ? DNA_COMP : RNA_COMP;
  return [...seq].map((c) => map[c] ?? 'N').join('');
}

/** Complemento inverso: la hebra complementaria escrita 5'→3'. */
export function reverseComplement(seq: string, kind: NucleicKind = 'DNA'): string {
  return complement(seq, kind).split('').reverse().join('');
}

export function reverse(seq: string): string {
  return seq.split('').reverse().join('');
}

export function dnaToRna(seq: string): string {
  return seq.replace(/T/g, 'U');
}
export function rnaToDna(seq: string): string {
  return seq.replace(/U/g, 'T');
}

export interface Composition {
  A: number;
  C: number;
  G: number;
  T: number;
  U: number;
  length: number;
  gcFraction: number;
}

export function composition(seq: string): Composition {
  const c = { A: 0, C: 0, G: 0, T: 0, U: 0 };
  for (const ch of seq) if (ch in c) c[ch as keyof typeof c]++;
  const len = seq.length;
  return { ...c, length: len, gcFraction: len ? (c.G + c.C) / len : 0 };
}

/** Reglas de Chargaff evaluadas sobre el dúplex (hebra + complementaria). */
export function chargaffDuplex(seq: string) {
  const top = composition(seq);
  const bottom = composition(complement(seq, 'DNA'));
  const A = top.A + bottom.A;
  const T = top.T + bottom.T;
  const G = top.G + bottom.G;
  const C = top.C + bottom.C;
  const total = A + T + G + C;
  return {
    A, T, G, C, total,
    pct: { A: (100 * A) / total, T: (100 * T) / total, G: (100 * G) / total, C: (100 * C) / total },
    purines: A + G,
    pyrimidines: T + C,
    ratioAT: T ? A / T : NaN,
    ratioGC: C ? G / C : NaN,
    purinePyrimidineRatio: (T + C) ? (A + G) / (T + C) : NaN,
    singleStrand: {
      ratioAT: top.T ? top.A / top.T : NaN,
      ratioGC: top.C ? top.G / top.C : NaN,
      purinePyrimidineRatio: (top.T + top.C) ? (top.A + top.G) / (top.T + top.C) : NaN,
    },
  };
}

/** Número de puentes de hidrógeno de Watson-Crick en el dúplex perfecto: A·T = 2, G·C = 3. */
export function hydrogenBonds(seq: string): number {
  let n = 0;
  for (const ch of seq) {
    if (ch === 'A' || ch === 'T' || ch === 'U') n += 2;
    else if (ch === 'G' || ch === 'C') n += 3;
  }
  return n;
}

/**
 * Tm "básica" (fórmulas de OligoCalc):
 *  - < 14 nt: regla de Wallace Tm = 2·(A+T) + 4·(G+C)  (≈50 mM Na+).
 *  - ≥ 14 nt: Tm = 64,9 + 41·(G+C − 16,4)/N.
 * Son aproximaciones empíricas; no consideran concentración ni vecinos.
 */
export function tmBasic(seq: string): { tm: number; method: string } {
  const c = composition(seq);
  const at = c.A + c.T + c.U;
  const gc = c.G + c.C;
  const n = at + gc;
  if (n < 14) return { tm: 2 * at + 4 * gc, method: 'Regla de Wallace: 2·(A+T) + 4·(G+C)' };
  return { tm: 64.9 + (41 * (gc - 16.4)) / n, method: 'Fórmula básica: 64,9 + 41·(G+C − 16,4)/N' };
}

// ---- Termodinámica de vecinos más próximos (SantaLucia, 1998, parámetros unificados, 1 M NaCl) ----
// ΔH en kcal/mol, ΔS en cal/(K·mol). Clave: dinucleótido 5'→3' de la hebra superior.
const NN: Record<string, [number, number]> = {
  AA: [-7.9, -22.2], TT: [-7.9, -22.2],
  AT: [-7.2, -20.4],
  TA: [-7.2, -21.3],
  CA: [-8.5, -22.7], TG: [-8.5, -22.7],
  GT: [-8.4, -22.4], AC: [-8.4, -22.4],
  CT: [-7.8, -21.0], AG: [-7.8, -21.0],
  GA: [-8.2, -22.2], TC: [-8.2, -22.2],
  CG: [-10.6, -27.2],
  GC: [-9.8, -24.4],
  GG: [-8.0, -19.9], CC: [-8.0, -19.9],
};
const INIT_GC: [number, number] = [0.1, -2.8];
const INIT_AT: [number, number] = [2.3, 4.1];
const SYMMETRY: [number, number] = [0, -1.4];
export const R_GAS = 1.987; // cal/(K·mol)

export function isSelfComplementary(seq: string): boolean {
  return seq === reverseComplement(seq, 'DNA');
}

export interface NNThermo {
  dH: number; // kcal/mol
  dS: number; // cal/(K·mol), ya corregido por sal
  dG37: number; // kcal/mol
  tm: number; // °C
  selfComplementary: boolean;
}

/**
 * Termodinámica de dúplex perfecto por vecinos más próximos.
 * @param seq ADN 5'→3' (2–60 nt recomendado)
 * @param naM concentración de Na+ en mol/L
 * @param ctM concentración total de hebras en mol/L
 */
export function nearestNeighbor(seq: string, naM = 0.05, ctM = 0.5e-6): NNThermo {
  const s = rnaToDna(seq);
  if (s.length < 2) throw new Error('Se necesitan al menos 2 nucleótidos.');
  let dH = 0;
  let dS = 0;
  for (let i = 0; i < s.length - 1; i++) {
    const p = NN[s.slice(i, i + 2)];
    if (!p) throw new Error('Secuencia con caracteres no válidos.');
    dH += p[0];
    dS += p[1];
  }
  for (const end of [s[0], s[s.length - 1]]) {
    const init = end === 'G' || end === 'C' ? INIT_GC : INIT_AT;
    dH += init[0];
    dS += init[1];
  }
  const self = isSelfComplementary(s);
  if (self) {
    dH += SYMMETRY[0];
    dS += SYMMETRY[1];
  }
  // Corrección de sal (SantaLucia 1998): ΔS += 0,368 · (N − 1) · ln[Na+]
  dS += 0.368 * (s.length - 1) * Math.log(naM);
  const x = self ? 1 : 4;
  const tmK = (dH * 1000) / (dS + R_GAS * Math.log(ctM / x));
  const dG37 = dH - (310.15 * dS) / 1000;
  return { dH, dS, dG37, tm: tmK - 273.15, selfComplementary: self };
}

/**
 * Fracción de hebras en dúplex en equilibrio (modelo de dos estados).
 * No autocomplementaria, hebras equimolares (cada una CT/2): K = f / ((1−f)² · CT/2).
 * Autocomplementaria: K = f / (2·(1−f)²·CT).
 */
export function fractionDuplex(th: NNThermo, tempC: number, ctM = 0.5e-6): number {
  const T = tempC + 273.15;
  const dG = th.dH * 1000 - T * th.dS; // cal/mol
  const K = Math.exp(-dG / (R_GAS * T));
  // Resolver a·(1−f)² = f con a = K·C
  const a = th.selfComplementary ? 2 * K * ctM : K * (ctM / 2);
  if (!isFinite(a)) return 1;
  if (a < 1e-12) return 0;
  // a f² − (2a + 1) f + a = 0 → raíz en [0,1]
  const b = 2 * a + 1;
  const f = (b - Math.sqrt(b * b - 4 * a * a)) / (2 * a);
  return Math.min(1, Math.max(0, f));
}

export function randomSequence(n: number, alphabet = 'ACGT', rng: () => number = Math.random): string {
  let s = '';
  for (let i = 0; i < n; i++) s += alphabet[Math.floor(rng() * alphabet.length)];
  return s;
}

/** Generador pseudoaleatorio reproducible (mulberry32). */
export function seededRng(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
