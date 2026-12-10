// Biotecnología: enzimas de restricción, PCR, electroforesis, secuenciación de Sanger y CRISPR-Cas9.
import { reverseComplement, composition, tmBasic, nearestNeighbor, complement } from './dna';

// ---------------- Enzimas de restricción ----------------
export interface RestrictionEnzyme {
  name: string;
  site: string; // 5'→3'
  cut: number; // posición de corte en la hebra superior (nº de nt antes del corte)
  origin: string;
}

// Sitios y posiciones de corte (hebra superior) de enzimas clásicas de tipo II (palíndromos).
export const ENZYMES: RestrictionEnzyme[] = [
  { name: 'EcoRI', site: 'GAATTC', cut: 1, origin: 'Escherichia coli' },
  { name: 'BamHI', site: 'GGATCC', cut: 1, origin: 'Bacillus amyloliquefaciens' },
  { name: 'HindIII', site: 'AAGCTT', cut: 1, origin: 'Haemophilus influenzae' },
  { name: 'XhoI', site: 'CTCGAG', cut: 1, origin: 'Xanthomonas holcicola' },
  { name: 'PstI', site: 'CTGCAG', cut: 5, origin: 'Providencia stuartii' },
  { name: 'SmaI', site: 'CCCGGG', cut: 3, origin: 'Serratia marcescens' },
  { name: 'EcoRV', site: 'GATATC', cut: 3, origin: 'Escherichia coli' },
  { name: 'NotI', site: 'GCGGCCGC', cut: 2, origin: 'Nocardia otitidiscaviarum' },
];

export function overhangType(e: RestrictionEnzyme): string {
  const bottomCut = e.site.length - e.cut;
  if (bottomCut === e.cut) return 'extremos romos';
  return e.cut < bottomCut ? "extremos cohesivos 5′ protuberantes" : "extremos cohesivos 3′ protuberantes";
}

export function findSites(seq: string, site: string): number[] {
  const out: number[] = [];
  for (let i = seq.indexOf(site); i >= 0; i = seq.indexOf(site, i + 1)) out.push(i);
  return out;
}

/** Digestión de ADN lineal o circular. Devuelve tamaños de fragmentos (pb) en orden. */
export function digest(seq: string, enzymes: RestrictionEnzyme[], circular = false) {
  const cuts = new Set<number>();
  const sites: { enzyme: string; pos: number }[] = [];
  for (const e of enzymes) {
    // En circular, buscar también sitios que cruzan el origen
    const search = circular ? seq + seq.slice(0, e.site.length - 1) : seq;
    for (const p of findSites(search, e.site)) {
      if (p >= seq.length) continue;
      cuts.add((p + e.cut) % seq.length);
      sites.push({ enzyme: e.name, pos: p });
    }
  }
  const sorted = [...cuts].sort((a, b) => a - b);
  const fragments: number[] = [];
  if (sorted.length === 0) fragments.push(seq.length);
  else if (circular) {
    for (let i = 0; i < sorted.length; i++) {
      const a = sorted[i];
      const b = sorted[(i + 1) % sorted.length];
      fragments.push(i === sorted.length - 1 ? seq.length - a + b : b - a);
    }
  } else {
    let prev = 0;
    for (const c of sorted) {
      if (c > 0 && c < seq.length) {
        fragments.push(c - prev);
        prev = c;
      }
    }
    fragments.push(seq.length - prev);
  }
  return { cuts: sorted, sites, fragments };
}

// ---------------- PCR ----------------
export interface PrimerSite {
  strand: '+' | '-';
  pos: number; // índice en la hebra superior del extremo 5' del sitio
  mismatches: number;
}

function mismatches(a: string, b: string) {
  let m = 0;
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) m++;
  return m;
}

/** Busca dónde hibrida un cebador permitiendo `maxMm` desapareamientos, exigiendo 3' terminal perfecto (3 nt). */
export function primerSites(template: string, primer: string, maxMm = 0): PrimerSite[] {
  const out: PrimerSite[] = [];
  const L = primer.length;
  const rc = reverseComplement(primer);
  for (let i = 0; i + L <= template.length; i++) {
    const w = template.slice(i, i + L);
    // Cebador directo: idéntico a la hebra superior (hibrida con la inferior)
    const mf = mismatches(w, primer);
    if (mf <= maxMm && w.slice(-3) === primer.slice(-3)) out.push({ strand: '+', pos: i, mismatches: mf });
    // Cebador reverso: idéntico a la hebra inferior → su complemento inverso aparece en la superior
    const mr = mismatches(w, rc);
    if (mr <= maxMm && w.slice(0, 3) === rc.slice(0, 3)) out.push({ strand: '-', pos: i, mismatches: mr });
  }
  return out;
}

export interface PrimerReport {
  seq: string;
  length: number;
  gc: number;
  tmBasic: number;
  tmNN: number;
  gcClamp: boolean; // G o C en el extremo 3'
  warnings: string[];
}

export function primerReport(p: string, naM = 0.05, primerM = 0.5e-6): PrimerReport {
  const c = composition(p);
  const warnings: string[] = [];
  if (p.length < 18 || p.length > 30) warnings.push('Longitud fuera del intervalo habitual (18–30 nt).');
  if (c.gcFraction < 0.4 || c.gcFraction > 0.6) warnings.push('Contenido GC fuera del intervalo recomendado (40–60 %).');
  if (/(A{5,}|C{5,}|G{5,}|T{5,})/.test(p)) warnings.push('Repetición de ≥5 nucleótidos iguales (riesgo de deslizamiento).');
  const last5 = p.slice(-5);
  const gc3 = [...last5].filter((x) => x === 'G' || x === 'C').length;
  if (gc3 > 3) warnings.push('Más de 3 G/C en los últimos 5 nt del extremo 3′ (riesgo de cebado inespecífico).');
  let tmNN = NaN;
  try {
    tmNN = nearestNeighbor(p, naM, primerM).tm;
  } catch {
    /* sin NN */
  }
  return { seq: p, length: p.length, gc: c.gcFraction, tmBasic: tmBasic(p).tm, tmNN, gcClamp: /[GC]$/.test(p), warnings };
}

/** Complementariedad entre extremos 3' de dos cebadores (posible dímero): nº de pb contiguos complementarios al final. */
export function primerDimer3(a: string, b: string): number {
  const rcB = reverseComplement(b);
  let best = 0;
  // Alinear el extremo 3' de a contra cualquier posición de b (antiparalelo)
  for (let k = 3; k <= Math.min(a.length, b.length); k++) {
    const tail = a.slice(-k);
    if (rcB.includes(tail)) best = k;
  }
  return best;
}

export interface PCRDesign {
  ok: boolean;
  message: string;
  forwardSite?: PrimerSite;
  reverseSite?: PrimerSite;
  ampliconStart?: number;
  ampliconEnd?: number; // exclusivo
  amplicon?: string;
  length?: number;
  forward: PrimerReport;
  reverse: PrimerReport;
  annealingSuggestion: number;
  tmDifference: number;
  dimer: number;
}

export function designPCR(template: string, fwd: string, rev: string, maxMm = 0): PCRDesign {
  const forward = primerReport(fwd);
  const reverse = primerReport(rev);
  const fSites = primerSites(template, fwd, maxMm).filter((s) => s.strand === '+');
  const rSites = primerSites(template, rev, maxMm).filter((s) => s.strand === '-');
  const tmMin = Math.min(forward.tmNN || forward.tmBasic, reverse.tmNN || reverse.tmBasic);
  const base = {
    forward, reverse,
    annealingSuggestion: Math.round(tmMin - 5),
    tmDifference: Math.abs((forward.tmNN || forward.tmBasic) - (reverse.tmNN || reverse.tmBasic)),
    dimer: Math.max(primerDimer3(fwd, rev), primerDimer3(rev, fwd), primerDimer3(fwd, fwd), primerDimer3(rev, rev)),
  };
  if (!fSites.length) return { ...base, ok: false, message: 'El cebador directo no hibrida en la hebra molde (debe ser idéntico a la hebra superior 5′→3′).' };
  if (!rSites.length) return { ...base, ok: false, message: 'El cebador reverso no hibrida (debe ser el complemento inverso de la hebra superior, escrito 5′→3′).' };
  // Producto: primer par (f, r) con f antes que r
  for (const f of fSites)
    for (const r of rSites) {
      const end = r.pos + rev.length;
      if (end > f.pos + fwd.length) {
        const amplicon = template.slice(f.pos, end);
        return {
          ...base, ok: true, message: `Producto esperado de ${amplicon.length} pb.`,
          forwardSite: f, reverseSite: r, ampliconStart: f.pos, ampliconEnd: end, amplicon, length: amplicon.length,
        };
      }
    }
  return { ...base, ok: false, message: 'Los cebadores hibridan pero no apuntan uno hacia el otro: no hay producto exponencial.' };
}

/**
 * Número de moléculas por ciclo a partir de N0 dúplex de molde (modelo ideal de "producto corto"):
 *  - Total de dúplex: N0·(1+E)^n.
 *  - Con E = 1, los dúplex del tamaño exacto del amplicón son N0·(2^n − 2n) (Ruijter/clásico).
 * No se modela la meseta (agotamiento de reactivos, inactivación enzimática).
 */
export function pcrCycles(n0: number, cycles: number, efficiency = 1) {
  const rows: { cycle: number; total: number; target: number }[] = [];
  for (let c = 0; c <= cycles; c++) {
    const total = n0 * Math.pow(1 + efficiency, c);
    const target = efficiency === 1 ? Math.max(0, n0 * (Math.pow(2, c) - 2 * c)) : NaN;
    rows.push({ cycle: c, total, target });
  }
  return rows;
}

// ---------------- Electroforesis ----------------
export const LADDER_1KB = [250, 500, 750, 1000, 1500, 2000, 2500, 3000, 4000, 5000, 6000, 8000, 10000];
export const LADDER_100 = [100, 200, 300, 400, 500, 600, 700, 800, 900, 1000, 1200, 1500];

/** Intervalos de separación eficaz aproximados para geles de agarosa (pb). */
export const AGAROSE_RANGES: Record<string, [number, number]> = {
  '0.7': [800, 12000],
  '1.0': [500, 10000],
  '1.5': [200, 3000],
  '2.0': [50, 2000],
};

/**
 * Movilidad relativa (0 = pocillo, 1 = frente) con la aproximación semilogarítmica:
 * la distancia recorrida es aproximadamente lineal con log10(tamaño) dentro del intervalo de resolución.
 * Fuera del intervalo, los fragmentos se comprimen (no se resuelven bien).
 */
export function relativeMobility(bp: number, agarose: keyof typeof AGAROSE_RANGES): number {
  const [lo, hi] = AGAROSE_RANGES[agarose];
  const x = (Math.log10(hi) - Math.log10(bp)) / (Math.log10(hi) - Math.log10(lo)); // 0 en hi, 1 en lo
  const inRange = 0.12 + 0.76 * x;
  if (x < 0) return Math.max(0.04, 0.12 + 0.12 * x); // grandes: comprimidos cerca del pocillo
  if (x > 1) return Math.min(0.98, 0.88 + 0.06 * (x - 1)); // pequeños: comprimidos cerca del frente
  return inRange;
}

/** Estima tamaño interpolando log10(pb) entre las bandas de la escalera (curva estándar). */
export function estimateSize(mobility: number, ladder: number[], agarose: keyof typeof AGAROSE_RANGES): number {
  const pts = ladder.map((bp) => ({ m: relativeMobility(bp, agarose), l: Math.log10(bp) })).sort((a, b) => a.m - b.m);
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (mobility >= a.m && mobility <= b.m && b.m !== a.m) {
      const t = (mobility - a.m) / (b.m - a.m);
      return Math.round(Math.pow(10, a.l + t * (b.l - a.l)));
    }
  }
  return NaN;
}

// ---------------- Secuenciación de Sanger ----------------
export interface SangerFragment {
  length: number; // longitud desde el extremo 5' del cebador
  ddNTP: 'A' | 'C' | 'G' | 'T';
}

/**
 * El cebador hibrida con el molde y la polimerasa sintetiza la hebra complementaria.
 * Cada fragmento termina en un ddNTP; ordenados por tamaño, se lee la secuencia sintetizada 5'→3'.
 * @param template molde escrito 3'→5' de izquierda a derecha NO; aquí el molde se da 5'→3' y
 *                 el cebador debe ser complementario a su extremo 3'.
 */
export function sanger(template: string, primer: string) {
  const rc = reverseComplement(template); // hebra que se sintetiza, 5'→3'
  if (!rc.startsWith(primer)) {
    return { ok: false as const, message: 'El cebador debe ser idéntico al inicio (5′) de la hebra complementaria del molde, es decir, hibridar con el extremo 3′ del molde.' };
  }
  const synthesized = rc.slice(primer.length);
  const fragments: SangerFragment[] = [...synthesized].map((b, i) => ({ length: primer.length + i + 1, ddNTP: b as SangerFragment['ddNTP'] }));
  return { ok: true as const, synthesized, fragments, templateRead: complement(synthesized).split('').reverse().join('') };
}

// ---------------- CRISPR-Cas9 (SpCas9) ----------------
export interface GuideCandidate {
  strand: '+' | '-';
  protospacer: string; // 20 nt, 5'→3' en su hebra
  pam: string; // NGG
  pamPos: number; // índice en la hebra superior del primer nt del PAM (para '+') o del CCN (para '-')
  cutSite: number; // índice en la hebra superior: el corte queda entre cutSite-1 y cutSite
  gc: number;
  polyT: boolean;
  offTargets: { mismatches: number; pos: number; strand: '+' | '-' }[];
}

/** Busca protoespaciadores de 20 nt seguidos de PAM NGG en ambas hebras. Corte romo 3 nt 5′ del PAM. */
export function findGuides(seq: string): GuideCandidate[] {
  const out: GuideCandidate[] = [];
  for (let i = 20; i + 3 <= seq.length; i++) {
    if (seq[i + 1] === 'G' && seq[i + 2] === 'G') {
      const proto = seq.slice(i - 20, i);
      out.push(makeGuide(seq, proto, '+', i, i - 3));
    }
  }
  // Hebra inferior: en la superior aparece CCN seguido de 20 nt
  for (let i = 0; i + 23 <= seq.length; i++) {
    if (seq[i] === 'C' && seq[i + 1] === 'C') {
      const proto = reverseComplement(seq.slice(i + 3, i + 23));
      out.push(makeGuide(seq, proto, '-', i, i + 6));
    }
  }
  return out;
}

function makeGuide(seq: string, proto: string, strand: '+' | '-', pamPos: number, cutSite: number): GuideCandidate {
  const pam = strand === '+' ? seq.slice(pamPos, pamPos + 3) : reverseComplement(seq.slice(pamPos, pamPos + 3));
  return {
    strand, protospacer: proto, pam, pamPos, cutSite,
    gc: composition(proto).gcFraction,
    polyT: proto.includes('TTTT'),
    offTargets: [],
  };
}

/** Sitios con ≤ maxMm desapareamientos (y PAM NGG) en una secuencia de búsqueda, excluyendo el sitio diana. */
export function offTargets(searchSeq: string, guide: string, maxMm = 3) {
  const hits: { mismatches: number; pos: number; strand: '+' | '-' }[] = [];
  const rcSeq = reverseComplement(searchSeq);
  for (const [s, strand] of [[searchSeq, '+'], [rcSeq, '-']] as const) {
    for (let i = 0; i + 23 <= s.length; i++) {
      if (s[i + 21] !== 'G' || s[i + 22] !== 'G') continue;
      const mm = mismatches(s.slice(i, i + 20), guide);
      if (mm <= maxMm) hits.push({ mismatches: mm, pos: strand === '+' ? i : s.length - i - 23, strand });
    }
  }
  return hits.sort((a, b) => a.mismatches - b.mismatches);
}

/** Aplica una reparación por NHEJ con un indel definido por el usuario en el sitio de corte. */
export function nhejOutcome(seq: string, cutSite: number, indel: number): string {
  if (indel < 0) return seq.slice(0, cutSite + indel) + seq.slice(cutSite);
  if (indel > 0) return seq.slice(0, cutSite) + seq[cutSite - 1].repeat(indel) + seq.slice(cutSite);
  return seq;
}

/** Reparación dirigida por homología con una plantilla donante: sustituye la región entre brazos homólogos. */
export function hdrOutcome(seq: string, leftArm: string, insert: string, rightArm: string) {
  const l = seq.indexOf(leftArm);
  const r = seq.indexOf(rightArm, l + leftArm.length);
  if (l < 0 || r < 0) return { ok: false as const, message: 'Los brazos de homología no coinciden con la secuencia diana.' };
  return { ok: true as const, result: seq.slice(0, l + leftArm.length) + insert + seq.slice(r) };
}
