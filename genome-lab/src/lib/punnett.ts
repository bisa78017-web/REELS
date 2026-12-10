// Cruzamientos mendelianos generales con cuadros de Punnett.

export type Dominance = 'complete' | 'incomplete' | 'codominant';

export interface LocusDef {
  id: string; // p. ej. 'A'
  name: string; // nombre del carácter
  /** Alelos en orden de dominancia descendente (para dominancia completa). */
  alleles: string[];
  dominance: Dominance;
  /** Fenotipo a partir de un genotipo (par de alelos ordenado canónicamente). */
  phenotype: (a: string, b: string) => string;
  xLinked?: boolean;
}

/** Genotipo diploide de un locus: par de alelos. En ligados al X, el varón lleva 'Y' como segundo "alelo". */
export type LocusGenotype = [string, string];

export interface Individual {
  sex?: 'F' | 'M';
  loci: LocusGenotype[]; // uno por locus
}

export interface Gamete {
  alleles: string[]; // uno por locus
  prob: number;
  label: string;
}

/** Ordena un par de alelos según el orden del locus (el dominante primero). */
export function canonicalPair(locus: LocusDef, a: string, b: string): [string, string] {
  if (a === 'Y') return [b, a];
  if (b === 'Y') return [a, b];
  const ia = locus.alleles.indexOf(a);
  const ib = locus.alleles.indexOf(b);
  return ia <= ib ? [a, b] : [b, a];
}

export function formatAllele(locus: LocusDef, a: string): string {
  if (!locus.xLinked) return a;
  return a === 'Y' ? 'Y' : `X${a}`;
}

export function genotypeLabel(locus: LocusDef, g: LocusGenotype): string {
  const [a, b] = canonicalPair(locus, g[0], g[1]);
  if (locus.xLinked) return `${formatAllele(locus, a)}${formatAllele(locus, b)}`;
  return `${a}${b}`;
}

/** Gametos de un individuo suponiendo segregación (1.ª ley) y distribución independiente (2.ª ley). */
export function gametes(loci: LocusDef[], ind: Individual): Gamete[] {
  let acc: Gamete[] = [{ alleles: [], prob: 1, label: '' }];
  loci.forEach((locus, i) => {
    const [a, b] = ind.loci[i];
    const next: Gamete[] = [];
    for (const g of acc) {
      for (const allele of [a, b]) {
        next.push({ alleles: [...g.alleles, allele], prob: g.prob * 0.5, label: g.label + formatAllele(locus, allele) });
      }
    }
    acc = next;
  });
  // Fusionar gametos idénticos
  const merged = new Map<string, Gamete>();
  for (const g of acc) {
    const prev = merged.get(g.label);
    if (prev) prev.prob += g.prob;
    else merged.set(g.label, { ...g });
  }
  return [...merged.values()];
}

export interface Offspring {
  genotype: LocusGenotype[];
  genotypeLabel: string;
  phenotype: string;
  sex?: 'F' | 'M';
  prob: number;
}

export interface CrossResult {
  motherGametes: Gamete[];
  fatherGametes: Gamete[];
  grid: Offspring[][]; // [fila = gameto materno][columna = gameto paterno]
  genotypes: { label: string; prob: number; phenotype: string }[];
  phenotypes: { label: string; prob: number }[];
}

function sexOf(loci: LocusDef[], g: LocusGenotype[]): 'F' | 'M' | undefined {
  const idx = loci.findIndex((l) => l.xLinked);
  if (idx < 0) return undefined;
  return g[idx].includes('Y') ? 'M' : 'F';
}

export function phenotypeOf(loci: LocusDef[], g: LocusGenotype[]): string {
  return loci
    .map((l, i) => {
      const [a, b] = canonicalPair(l, g[i][0], g[i][1]);
      return l.phenotype(a, b);
    })
    .join(' · ');
}

export function cross(loci: LocusDef[], mother: Individual, father: Individual): CrossResult {
  const mg = gametes(loci, mother);
  const fg = gametes(loci, father);
  const grid: Offspring[][] = mg.map((m) =>
    fg.map((f) => {
      const genotype: LocusGenotype[] = loci.map((l, i) => canonicalPair(l, m.alleles[i], f.alleles[i]));
      const sex = sexOf(loci, genotype);
      const genotypeLabelStr = loci.map((l, i) => genotypeLabel(l, genotype[i])).join(' ');
      let phen = phenotypeOf(loci, genotype);
      if (sex) phen = `${sex === 'F' ? '♀' : '♂'} ${phen}`;
      return { genotype, genotypeLabel: genotypeLabelStr, phenotype: phen, sex, prob: m.prob * f.prob };
    }),
  );
  const gmap = new Map<string, { label: string; prob: number; phenotype: string }>();
  const pmap = new Map<string, number>();
  for (const row of grid)
    for (const c of row) {
      const k = c.genotypeLabel;
      const prev = gmap.get(k);
      if (prev) prev.prob += c.prob;
      else gmap.set(k, { label: k, prob: c.prob, phenotype: c.phenotype });
      pmap.set(c.phenotype, (pmap.get(c.phenotype) ?? 0) + c.prob);
    }
  return {
    motherGametes: mg,
    fatherGametes: fg,
    grid,
    genotypes: [...gmap.values()].sort((a, b) => b.prob - a.prob),
    phenotypes: [...pmap.entries()].map(([label, prob]) => ({ label, prob })).sort((a, b) => b.prob - a.prob),
  };
}

/** Expresa probabilidades como proporción entera mínima (p. ej. 9:3:3:1). */
export function toRatio(probs: number[]): number[] {
  // Todas las probabilidades de Punnett son múltiplos de 1/4^n
  const denom = 1 << 12;
  const ints = probs.map((p) => Math.round(p * denom));
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  const g = ints.reduce((a, b) => gcd(a, b));
  return ints.map((x) => x / g);
}

// ---------- Loci predefinidos ----------

export const LOCI = {
  seed: {
    id: 'Y', name: 'Color de la semilla (Mendel)', alleles: ['Y', 'y'], dominance: 'complete',
    phenotype: (a: string) => (a === 'Y' ? 'Amarilla' : 'Verde'),
  } as LocusDef,
  shape: {
    id: 'R', name: 'Forma de la semilla (Mendel)', alleles: ['R', 'r'], dominance: 'complete',
    phenotype: (a: string) => (a === 'R' ? 'Lisa' : 'Rugosa'),
  } as LocusDef,
  abo: {
    id: 'ABO', name: 'Grupo sanguíneo ABO', alleles: ['IA', 'IB', 'i'], dominance: 'codominant',
    phenotype: (a: string, b: string) => {
      const s = new Set([a, b]);
      if (s.has('IA') && s.has('IB')) return 'Grupo AB';
      if (s.has('IA')) return 'Grupo A';
      if (s.has('IB')) return 'Grupo B';
      return 'Grupo O';
    },
  } as LocusDef,
  rh: {
    id: 'D', name: 'Factor Rh (antígeno D)', alleles: ['D', 'd'], dominance: 'complete',
    phenotype: (a: string) => (a === 'D' ? 'Rh+' : 'Rh−'),
  } as LocusDef,
  hemophiliaA: {
    id: 'H', name: 'Hemofilia A (F8, Xq28)', alleles: ['H', 'h'], dominance: 'complete', xLinked: true,
    phenotype: (a: string, b: string) => {
      if (b === 'Y') return a === 'h' ? 'Hemofilia A' : 'Sano';
      if (a === 'h' && b === 'h') return 'Hemofilia A';
      return a === 'H' && b === 'h' ? 'Portadora' : 'Sana';
    },
  } as LocusDef,
  colorBlind: {
    id: 'Xd', name: 'Daltonismo rojo-verde (ligado al X)', alleles: ['D', 'd'], dominance: 'complete', xLinked: true,
    phenotype: (a: string, b: string) => {
      if (b === 'Y') return a === 'd' ? 'Daltónico' : 'Visión normal';
      if (a === 'd' && b === 'd') return 'Daltónica';
      return a === 'D' && b === 'd' ? 'Portadora' : 'Visión normal';
    },
  } as LocusDef,
  snapdragon: {
    id: 'R', name: 'Color de la flor (boca de dragón)', alleles: ['R', 'r'], dominance: 'incomplete',
    phenotype: (a: string, b: string) => (a === 'R' && b === 'R' ? 'Roja' : a === 'R' ? 'Rosa (intermedia)' : 'Blanca'),
  } as LocusDef,
  cf: {
    id: 'F', name: 'Fibrosis quística (CFTR)', alleles: ['F', 'f'], dominance: 'complete',
    phenotype: (a: string, b: string) => (a === 'F' && b === 'F' ? 'Sano' : a === 'F' ? 'Portador sano' : 'Fibrosis quística'),
  } as LocusDef,
} satisfies Record<string, LocusDef>;

export type LocusKey = keyof typeof LOCI;

/** Genotipos posibles para un locus según sexo. */
export function possibleGenotypes(locus: LocusDef, sex: 'F' | 'M'): LocusGenotype[] {
  if (locus.xLinked && sex === 'M') return locus.alleles.map((a) => [a, 'Y'] as LocusGenotype);
  const out: LocusGenotype[] = [];
  locus.alleles.forEach((a, i) => locus.alleles.slice(i).forEach((b) => out.push([a, b])));
  return out;
}

// ---------- Hardy-Weinberg ----------
export function hardyWeinbergFromRecessive(qSquared: number) {
  const q = Math.sqrt(qSquared);
  const p = 1 - q;
  return { p, q, p2: p * p, pq2: 2 * p * q, q2: qSquared };
}

/** Prueba χ² de equilibrio de Hardy-Weinberg para un locus bialélico (1 g.l.). */
export function hardyWeinbergChi2(AA: number, Aa: number, aa: number) {
  const n = AA + Aa + aa;
  const p = (2 * AA + Aa) / (2 * n);
  const q = 1 - p;
  const exp = [p * p * n, 2 * p * q * n, q * q * n];
  const obs = [AA, Aa, aa];
  const chi2 = obs.reduce((s, o, i) => (exp[i] > 0 ? s + ((o - exp[i]) ** 2) / exp[i] : s), 0);
  return { n, p, q, expected: exp, chi2, critical05: 3.841, reject: chi2 > 3.841 };
}

/** Prueba χ² de bondad de ajuste a una proporción esperada. Valores críticos (α = 0,05). */
const CHI2_CRIT_05 = [3.841, 5.991, 7.815, 9.488, 11.07, 12.592, 14.067, 15.507];
export function chiSquareGoodness(observed: number[], expectedRatio: number[]) {
  const n = observed.reduce((a, b) => a + b, 0);
  const tot = expectedRatio.reduce((a, b) => a + b, 0);
  const expected = expectedRatio.map((r) => (r / tot) * n);
  const chi2 = observed.reduce((s, o, i) => s + ((o - expected[i]) ** 2) / expected[i], 0);
  const df = observed.length - 1;
  const critical = CHI2_CRIT_05[df - 1] ?? NaN;
  return { n, expected, chi2, df, critical, reject: chi2 > critical };
}
