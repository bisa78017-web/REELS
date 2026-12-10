// Secuencias de demostración generadas de forma reproducible (no corresponden a genes reales).
import { randomSequence, seededRng, reverseComplement } from '../../lib/dna';

function withSites(len: number, seed: number, sites: [number, string][]) {
  let s = randomSequence(len, 'ACGT', seededRng(seed));
  for (const [pos, site] of sites) s = s.slice(0, pos) + site + s.slice(pos + site.length);
  return s;
}

/** Molde de PCR de 420 pb con cebadores de diseño razonable. */
export const PCR_TEMPLATE = (() => {
  let s = randomSequence(420, 'ACGT', seededRng(2024));
  const fwd = 'GACCTGAAGCTGTCCATCGA';
  const revTarget = 'TGGCAGAACTTCGAGGACAT';
  s = s.slice(0, 40) + fwd + s.slice(60, 330) + revTarget + s.slice(350);
  return { template: s, forward: fwd, reverse: reverseComplement(revTarget) };
})();

/** "Plásmido" circular didáctico de 3000 pb con sitios de restricción colocados. */
export const PLASMID = withSites(3000, 77, [[400, 'GAATTC'], [1250, 'GGATCC'], [2100, 'AAGCTT'], [2600, 'GAATTC']]);

/** Gen diana para CRISPR (CDS didáctica). */
export const CRISPR_TARGET =
  'ATGGCTTCAAAGGTTGAACGCTGGCTTTATCGTGATCCTGGTGGCAAGACCTGGCTACTTCGAGGACCGTATCGCCAACAGCTGGAAGGTTGCCAGCGAATTCTAA';

/** "Genoma" de búsqueda de fuera de diana: 6 kb aleatorias con una copia casi idéntica plantada. */
export function offTargetGenome(guide: string, pamless = false): string {
  let g = randomSequence(6000, 'ACGT', seededRng(99));
  // Copia con 2 desapareamientos en el extremo 5′ (distal al PAM) + PAM
  const mm = (guide[0] === 'A' ? 'C' : 'A') + (guide[1] === 'G' ? 'T' : 'G') + guide.slice(2);
  g = g.slice(0, 3000) + mm + (pamless ? 'TTT' : 'AGG') + g.slice(3023);
  return g;
}

export const SANGER_TEMPLATE = randomSequence(60, 'ACGT', seededRng(5));
