// Código genético estándar (nuclear). Codones en ARNm 5'→3'.
import { reverseComplement } from './dna';

const BASES = 'UCAG';
// Tabla clásica ordenada U, C, A, G en 1.ª, 2.ª y 3.ª posición.
const AA_STRING = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG';

export const CODON_TABLE: Record<string, string> = {};
{
  let i = 0;
  for (const a of BASES) for (const b of BASES) for (const c of BASES) CODON_TABLE[a + b + c] = AA_STRING[i++];
}

export interface AminoAcid {
  one: string;
  three: string;
  name: string;
  /** Clasificación por cadena lateral a pH fisiológico (simplificada). */
  group: 'no polar' | 'polar sin carga' | 'ácido (carga −)' | 'básico (carga +)' | 'aromático' | 'stop';
}

export const AMINO_ACIDS: Record<string, AminoAcid> = {
  A: { one: 'A', three: 'Ala', name: 'Alanina', group: 'no polar' },
  R: { one: 'R', three: 'Arg', name: 'Arginina', group: 'básico (carga +)' },
  N: { one: 'N', three: 'Asn', name: 'Asparagina', group: 'polar sin carga' },
  D: { one: 'D', three: 'Asp', name: 'Ácido aspártico', group: 'ácido (carga −)' },
  C: { one: 'C', three: 'Cys', name: 'Cisteína', group: 'polar sin carga' },
  Q: { one: 'Q', three: 'Gln', name: 'Glutamina', group: 'polar sin carga' },
  E: { one: 'E', three: 'Glu', name: 'Ácido glutámico', group: 'ácido (carga −)' },
  G: { one: 'G', three: 'Gly', name: 'Glicina', group: 'no polar' },
  H: { one: 'H', three: 'His', name: 'Histidina', group: 'básico (carga +)' },
  I: { one: 'I', three: 'Ile', name: 'Isoleucina', group: 'no polar' },
  L: { one: 'L', three: 'Leu', name: 'Leucina', group: 'no polar' },
  K: { one: 'K', three: 'Lys', name: 'Lisina', group: 'básico (carga +)' },
  M: { one: 'M', three: 'Met', name: 'Metionina', group: 'no polar' },
  F: { one: 'F', three: 'Phe', name: 'Fenilalanina', group: 'aromático' },
  P: { one: 'P', three: 'Pro', name: 'Prolina', group: 'no polar' },
  S: { one: 'S', three: 'Ser', name: 'Serina', group: 'polar sin carga' },
  T: { one: 'T', three: 'Thr', name: 'Treonina', group: 'polar sin carga' },
  W: { one: 'W', three: 'Trp', name: 'Triptófano', group: 'aromático' },
  Y: { one: 'Y', three: 'Tyr', name: 'Tirosina', group: 'aromático' },
  V: { one: 'V', three: 'Val', name: 'Valina', group: 'no polar' },
  '*': { one: '*', three: 'Stop', name: 'Codón de terminación', group: 'stop' },
};

export const STOP_CODONS = ['UAA', 'UAG', 'UGA'];
export const START_CODON = 'AUG';

export function codonToAA(codon: string): string {
  return CODON_TABLE[codon.replace(/T/g, 'U')] ?? '?';
}

/** Anticodón del ARNt (5'→3') que empareja con el codón dado (asumiendo emparejamiento Watson-Crick estricto). */
export function anticodon(codon: string): string {
  return reverseComplement(codon.replace(/T/g, 'U'), 'RNA');
}

export function codonsFor(aa: string): string[] {
  return Object.entries(CODON_TABLE).filter(([, v]) => v === aa).map(([k]) => k);
}

export interface TranslationStep {
  index: number; // índice del codón dentro del marco
  pos: number; // posición nucleotídica (0-based) en el ARNm
  codon: string;
  anticodon: string;
  aa: string;
}

export interface TranslationResult {
  steps: TranslationStep[];
  protein: string; // código de una letra, sin el '*'
  stoppedAtStop: boolean;
  startPos: number;
  stopPos: number | null; // posición del codón stop
  incompleteTail: string; // nucleótidos sobrantes al final del marco
}

/**
 * Traduce un ARNm comenzando en `start` (0-based). Se detiene en el primer codón de terminación.
 */
export function translate(mrna: string, start = 0): TranslationResult {
  const steps: TranslationStep[] = [];
  let protein = '';
  let stoppedAtStop = false;
  let stopPos: number | null = null;
  let i = start;
  for (; i + 3 <= mrna.length; i += 3) {
    const codon = mrna.slice(i, i + 3);
    const aa = codonToAA(codon);
    steps.push({ index: steps.length, pos: i, codon, anticodon: anticodon(codon), aa });
    if (aa === '*') {
      stoppedAtStop = true;
      stopPos = i;
      i += 3;
      break;
    }
    protein += aa;
  }
  const tail = stoppedAtStop ? '' : mrna.slice(i);
  return { steps, protein, stoppedAtStop, startPos: start, stopPos, incompleteTail: tail };
}

export interface ORF {
  frame: number; // 0,1,2 (en la hebra dada)
  start: number;
  end: number; // exclusivo, incluye el codón stop
  protein: string;
}

/** Marcos abiertos de lectura AUG…stop en los 3 marcos de la secuencia (ARN o ADN). */
export function findORFs(seq: string, minAA = 1): ORF[] {
  const s = seq.replace(/T/g, 'U');
  const orfs: ORF[] = [];
  for (let frame = 0; frame < 3; frame++) {
    for (let i = frame; i + 3 <= s.length; i += 3) {
      if (s.slice(i, i + 3) !== START_CODON) continue;
      const t = translate(s, i);
      if (t.stoppedAtStop && t.protein.length >= minAA) {
        orfs.push({ frame, start: i, end: (t.stopPos as number) + 3, protein: t.protein });
      }
    }
  }
  // Eliminar ORF anidados que comparten el mismo stop (quedarse con el más largo)
  const best = new Map<string, ORF>();
  for (const o of orfs) {
    const key = `${o.frame}-${o.end}`;
    const prev = best.get(key);
    if (!prev || o.start < prev.start) best.set(key, o);
  }
  return [...best.values()].sort((a, b) => b.protein.length - a.protein.length);
}

export function proteinToThree(protein: string): string {
  return [...protein].map((a) => AMINO_ACIDS[a]?.three ?? '???').join('-');
}

/** Masa molecular promedio aproximada de una proteína: suma de residuos (Da) + agua. */
const RESIDUE_MASS: Record<string, number> = {
  A: 71.0788, R: 156.1875, N: 114.1038, D: 115.0886, C: 103.1388, E: 129.1155, Q: 128.1307,
  G: 57.0519, H: 137.1411, I: 113.1594, L: 113.1594, K: 128.1741, M: 131.1926, F: 147.1766,
  P: 97.1167, S: 87.0782, T: 101.1051, W: 186.2132, Y: 163.1760, V: 99.1326,
};
export function proteinMass(protein: string): number {
  if (!protein.length) return 0;
  let m = 18.01528;
  for (const a of protein) m += RESIDUE_MASS[a] ?? 0;
  return m;
}
