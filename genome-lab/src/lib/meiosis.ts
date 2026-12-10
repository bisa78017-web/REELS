// No disyunción meiótica para un par de homólogos (materno M y paterno P) en un progenitor.
// Las cromátidas hermanas se representan como M1/M2 (del homólogo M) y P1/P2 (del homólogo P).
// Se ignora la recombinación (que en realidad hace que las cromátidas hermanas no sean idénticas).

export type Stage = 'normal' | 'MI' | 'MII';

export interface GameteOutcome {
  chromatids: string[]; // p. ej. ['M1','P1'] o []
  copies: number; // n−1, n, n+1 → 0, 1, 2
  label: string;
}

export interface MeiosisResult {
  afterMI: string[][]; // 2 células
  gametes: GameteOutcome[]; // 4 gametos
  explanation: string;
}

/**
 * @param stage dónde ocurre la no disyunción
 * @param mIIcell en MII, en cuál de las dos células secundarias ocurre (0 o 1)
 */
export function meiosis(stage: Stage, mIIcell = 0): MeiosisResult {
  let afterMI: string[][];
  if (stage === 'MI') afterMI = [['M1', 'M2', 'P1', 'P2'], []];
  else afterMI = [['M1', 'M2'], ['P1', 'P2']];

  const gametes: string[][] = [];
  afterMI.forEach((cell, i) => {
    if (cell.length === 0) {
      gametes.push([], []);
      return;
    }
    if (stage === 'MII' && i === mIIcell) {
      gametes.push([...cell], []);
      return;
    }
    if (cell.length === 4) {
      // Ambos homólogos (con dos cromátidas cada uno) pasaron juntos; en MII se separan las hermanas
      gametes.push([cell[0], cell[2]], [cell[1], cell[3]]);
      return;
    }
    gametes.push([cell[0]], [cell[1]]);
  });

  const outcomes = gametes.map((g) => ({
    chromatids: g,
    copies: g.length,
    label: g.length === 0 ? 'n − 1 (nulisómico)' : g.length === 1 ? 'n (normal)' : 'n + 1 (disómico)',
  }));

  const explanation =
    stage === 'normal'
      ? 'Meiosis normal: en MI se separan los homólogos y en MII las cromátidas hermanas. Los 4 gametos son haploides (n).'
      : stage === 'MI'
        ? 'No disyunción en meiosis I: los homólogos no se separan. Resultado: 2 gametos n+1 (con un homólogo de cada progenitor: heterodisomía) y 2 gametos n−1.'
        : 'No disyunción en meiosis II: las cromátidas hermanas de una célula no se separan. Resultado: 1 gameto n+1 (con dos copias del mismo homólogo: isodisomía, salvo zonas recombinadas), 1 gameto n−1 y 2 gametos normales.';
  return { afterMI, gametes: outcomes, explanation };
}

/** Fecundación con un gameto normal (n): número de copias del cromosoma en el cigoto. */
export function zygoteCopies(gameteCopies: number): { copies: number; label: string } {
  const c = gameteCopies + 1;
  return { copies: c, label: c === 3 ? 'Trisomía (2n+1)' : c === 1 ? 'Monosomía (2n−1)' : 'Disomía normal (2n)' };
}
