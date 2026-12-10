// Expresión génica: transcripción, procesamiento del pre-ARNm y traducción.
import { complement, dnaToRna } from './dna';
import { translate, findORFs, type TranslationResult } from './geneticCode';

export interface GeneSegment {
  type: 'exon' | 'intron';
  seq: string; // ADN, hebra codificante, mayúsculas
  start: number; // posición en el gen
  index: number; // número de exón o de intrón (1-based)
}

/**
 * Interpreta un gen escrito en la hebra codificante (5'→3'):
 * MAYÚSCULAS = exones, minúsculas = intrones.
 */
export function parseGene(input: string): GeneSegment[] {
  const s = input.replace(/[^ACGTacgt]/g, '');
  const segs: GeneSegment[] = [];
  let ex = 0;
  let intr = 0;
  let i = 0;
  while (i < s.length) {
    const isIntron = s[i] === s[i].toLowerCase();
    let j = i;
    while (j < s.length && (s[j] === s[j].toLowerCase()) === isIntron) j++;
    const seq = s.slice(i, j).toUpperCase();
    segs.push({ type: isIntron ? 'intron' : 'exon', seq, start: i, index: isIntron ? ++intr : ++ex });
    i = j;
  }
  return segs;
}

export interface TranscriptionResult {
  coding: string; // 5'→3'
  template: string; // complementaria, mostrada 3'→5' alineada
  preMRNA: string; // 5'→3'
}

/** La ARN polimerasa lee la hebra molde 3'→5' y sintetiza ARN 5'→3' (idéntico a la codificante con U). */
export function transcribe(coding: string): TranscriptionResult {
  return { coding, template: complement(coding, 'DNA'), preMRNA: dnaToRna(coding) };
}

export interface IntronCheck {
  index: number;
  donorOK: boolean; // empieza por GU (GT en ADN)
  acceptorOK: boolean; // termina en AG
  length: number;
}

export function checkIntrons(segs: GeneSegment[]): IntronCheck[] {
  return segs
    .filter((s) => s.type === 'intron')
    .map((s) => ({
      index: s.index,
      donorOK: s.seq.startsWith('GT'),
      acceptorOK: s.seq.endsWith('AG'),
      length: s.seq.length,
    }));
}

export interface ProcessingResult {
  segments: GeneSegment[];
  includedExons: number[];
  matureCore: string; // ARNm sin caperuza ni cola (5'→3')
  introns: IntronCheck[];
  orf: { start: number; end: number } | null;
  translation: TranslationResult | null;
  utr5: string;
  cds: string;
  utr3: string;
}

/**
 * Procesa el pre-ARNm: elimina intrones (y los exones excluidos en un empalme alternativo)
 * y localiza el ORF: primer AUG del ARNm maduro (modelo de barrido simplificado) hasta el stop en marco.
 */
export function processGene(input: string, excludedExons: number[] = []): ProcessingResult {
  const segments = parseGene(input);
  const included = segments.filter((s) => s.type === 'exon' && !excludedExons.includes(s.index));
  const matureCore = dnaToRna(included.map((s) => s.seq).join(''));
  const firstAug = matureCore.indexOf('AUG');
  let translation: TranslationResult | null = null;
  let orf: { start: number; end: number } | null = null;
  if (firstAug >= 0) {
    translation = translate(matureCore, firstAug);
    const end = translation.stoppedAtStop ? (translation.stopPos as number) + 3 : matureCore.length - translation.incompleteTail.length;
    orf = { start: firstAug, end };
  }
  return {
    segments,
    includedExons: included.map((s) => s.index),
    matureCore,
    introns: checkIntrons(segments),
    orf,
    translation,
    utr5: orf ? matureCore.slice(0, orf.start) : matureCore,
    cds: orf ? matureCore.slice(orf.start, orf.end) : '',
    utr3: orf ? matureCore.slice(orf.end) : '',
  };
}

export { findORFs };

/** Gen de ejemplo didáctico (secuencia construida para la enseñanza, no es un gen humano real). */
export const EXAMPLE_GENE =
  'GCCACCATGGCTTCAAAGgtaagtcctacttctgacttctcagGTTGAACGCTGGCTTTATgtgagtacctgacgttctccacagCGTGATCCTGGTGGCTAAGCAGCCAATAAA';
