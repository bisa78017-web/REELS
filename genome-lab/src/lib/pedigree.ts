// Análisis de árboles genealógicos: compatibilidad con cada modo de herencia y
// cálculo bayesiano exacto (enumeración de genotipos) de riesgos individuales.
//
// Supuestos explícitos: penetrancia completa, sin mutaciones de novo, sin heterogeneidad
// de locus, apareamiento aleatorio y equilibrio de Hardy-Weinberg en los fundadores,
// homoplasmia para la herencia mitocondrial.

export type Sex = 'F' | 'M';
export type Status = 'affected' | 'unaffected' | 'unknown';

export interface Person {
  id: string;
  name: string;
  sex: Sex;
  status: Status;
  fatherId?: string;
  motherId?: string;
  generation: number; // para dibujar
  x: number; // posición horizontal para dibujar
  /** Hijo hipotético o persona cuyo riesgo interesa (no fija fenotipo). */
  proband?: boolean;
}

export type Mode = 'AD' | 'AR' | 'XLD' | 'XLR' | 'YL' | 'MT';

export const MODE_LABEL: Record<Mode, string> = {
  AD: 'Autosómica dominante',
  AR: 'Autosómica recesiva',
  XLD: 'Dominante ligada al X',
  XLR: 'Recesiva ligada al X',
  YL: 'Ligada al Y (holándrica)',
  MT: 'Mitocondrial (materna)',
};

/** Número de copias del alelo patológico que puede tener una persona según el modo y el sexo. */
function genotypeSpace(mode: Mode, sex: Sex): number[] {
  switch (mode) {
    case 'AD':
    case 'AR':
      return [0, 1, 2];
    case 'XLD':
    case 'XLR':
      return sex === 'F' ? [0, 1, 2] : [0, 1];
    case 'YL':
      return sex === 'M' ? [0, 1] : [0];
    case 'MT':
      return [0, 1];
  }
}

function isAffected(mode: Mode, sex: Sex, g: number): boolean {
  switch (mode) {
    case 'AD':
      return g >= 1;
    case 'AR':
      return g === 2;
    case 'XLD':
      return g >= 1;
    case 'XLR':
      return sex === 'F' ? g === 2 : g === 1;
    case 'YL':
      return sex === 'M' && g === 1;
    case 'MT':
      return g === 1;
  }
}

function founderPrior(mode: Mode, sex: Sex, g: number, q: number): number {
  const p = 1 - q;
  const diploid = [p * p, 2 * p * q, q * q];
  const haploid = [p, q];
  switch (mode) {
    case 'AD':
    case 'AR':
      return diploid[g];
    case 'XLD':
    case 'XLR':
      return sex === 'F' ? diploid[g] : haploid[g];
    case 'YL':
      return sex === 'M' ? haploid[g] : g === 0 ? 1 : 0;
    case 'MT':
      return haploid[g];
  }
}

/** Probabilidad de que un progenitor diploide transmita el alelo patológico. */
const tDiploid = (g: number) => g / 2;

/** P(genotipo del hijo | genotipos de los padres). Padre/madre ausentes ⇒ undefined. */
function transmission(mode: Mode, sex: Sex, g: number, gm: number, gf: number): number {
  switch (mode) {
    case 'AD':
    case 'AR': {
      const pm = tDiploid(gm);
      const pf = tDiploid(gf);
      const probs = [(1 - pm) * (1 - pf), pm * (1 - pf) + (1 - pm) * pf, pm * pf];
      return probs[g];
    }
    case 'XLD':
    case 'XLR': {
      const pm = tDiploid(gm);
      if (sex === 'M') return g === 1 ? pm : 1 - pm; // el hijo recibe la X de la madre
      const pf = gf; // el padre hemicigoto transmite su X a todas sus hijas
      const probs = [(1 - pm) * (1 - pf), pm * (1 - pf) + (1 - pm) * pf, pm * pf];
      return probs[g];
    }
    case 'YL':
      if (sex === 'F') return g === 0 ? 1 : 0;
      return g === gf ? 1 : 0;
    case 'MT':
      return g === gm ? 1 : 0;
  }
}

export interface ModeAnalysis {
  mode: Mode;
  consistent: boolean;
  /** Mínimo número de fundadores que deben portar el alelo (cuanto menor, más parsimonioso). */
  minFounderCarriers: number | null;
  /** Explicación del primer conflicto encontrado cuando no es compatible. */
  reason?: string;
}

export interface RiskResult {
  mode: Mode;
  likelihood: number;
  perPerson: Record<string, { pAffected: number; pCarrier: number; dist: number[] }>;
  truncated: boolean;
}

function order(people: Person[]): Person[] {
  const byId = new Map(people.map((p) => [p.id, p]));
  const out: Person[] = [];
  const seen = new Set<string>();
  const visit = (p: Person) => {
    if (seen.has(p.id)) return;
    seen.add(p.id);
    for (const pid of [p.motherId, p.fatherId]) {
      const par = pid ? byId.get(pid) : undefined;
      if (par) visit(par);
    }
    out.push(p);
  };
  people.forEach(visit);
  return out;
}

function isFounder(p: Person, byId: Map<string, Person>) {
  return !(p.motherId && byId.has(p.motherId) && p.fatherId && byId.has(p.fatherId));
}

export function validatePedigree(people: Person[]): string[] {
  const errors: string[] = [];
  const byId = new Map(people.map((p) => [p.id, p]));
  for (const p of people) {
    const m = p.motherId ? byId.get(p.motherId) : undefined;
    const f = p.fatherId ? byId.get(p.fatherId) : undefined;
    if (m && m.sex !== 'F') errors.push(`${p.name}: la madre registrada no es de sexo femenino.`);
    if (f && f.sex !== 'M') errors.push(`${p.name}: el padre registrado no es de sexo masculino.`);
    if ((m && !f) || (!m && f)) errors.push(`${p.name}: registra solo un progenitor; añade el otro para analizar la transmisión.`);
  }
  return errors;
}

const MAX_NODES = 3_000_000;

/** Enumeración exacta con pesos: verosimilitud y probabilidades posteriores por persona. */
export function analyzeMode(people: Person[], mode: Mode, q = 0.01): { analysis: ModeAnalysis; risk: RiskResult } {
  const byId = new Map(people.map((p) => [p.id, p]));
  const ord = order(people);
  const idx = new Map(ord.map((p, i) => [p.id, i]));
  const geno = new Array<number>(ord.length).fill(0);
  const marg = ord.map((p) => new Array<number>(genotypeSpace(mode, p.sex).length === 2 ? 2 : 3).fill(0));
  let total = 0;
  let nodes = 0;
  let truncated = false;
  let minCarriers = Infinity;
  let firstConflict: string | undefined;

  const rec = (i: number, w: number, carriers: number) => {
    if (truncated) return;
    if (++nodes > MAX_NODES) {
      truncated = true;
      return;
    }
    if (i === ord.length) {
      total += w;
      for (let k = 0; k < ord.length; k++) marg[k][geno[k]] += w;
      if (carriers < minCarriers) minCarriers = carriers;
      return;
    }
    const p = ord[i];
    const founder = isFounder(p, byId);
    let any = false;
    for (const g of genotypeSpace(mode, p.sex)) {
      if (p.status !== 'unknown' && isAffected(mode, p.sex, g) !== (p.status === 'affected')) continue;
      let pr: number;
      if (founder) pr = founderPrior(mode, p.sex, g, q);
      else {
        const gm = geno[idx.get(p.motherId!)!];
        const gf = geno[idx.get(p.fatherId!)!];
        pr = transmission(mode, p.sex, g, gm, gf);
      }
      if (pr <= 0) continue;
      any = true;
      geno[i] = g;
      rec(i + 1, w * pr, carriers + (founder && g > 0 ? 1 : 0));
    }
    if (!any && !firstConflict) {
      if (founder) firstConflict = `${p.name}: su fenotipo no es posible con este modo (p. ej., mujer afectada en herencia ligada al Y).`;
      else {
        const m = byId.get(p.motherId!)!;
        const f = byId.get(p.fatherId!)!;
        firstConflict = `${p.name} (${p.status === 'affected' ? 'afectado/a' : 'sano/a'}) no puede explicarse con los genotipos posibles de ${m.name} y ${f.name}.`;
      }
    }
  };
  rec(0, 1, 0);

  const perPerson: RiskResult['perPerson'] = {};
  ord.forEach((p, k) => {
    const dist = total > 0 ? marg[k].map((x) => x / total) : marg[k].map(() => 0);
    let pAffected = 0;
    let pCarrier = 0;
    dist.forEach((pr, g) => {
      if (isAffected(mode, p.sex, g)) pAffected += pr;
      else if (g > 0) pCarrier += pr;
    });
    perPerson[p.id] = { pAffected, pCarrier, dist };
  });

  const consistent = total > 0;
  return {
    analysis: {
      mode,
      consistent,
      minFounderCarriers: consistent ? minCarriers : null,
      reason: consistent ? undefined : truncated ? 'Pedigrí demasiado grande para la enumeración exacta.' : firstConflict,
    },
    risk: { mode, likelihood: total, perPerson, truncated },
  };
}

export function analyzeAll(people: Person[], q = 0.01) {
  return (Object.keys(MODE_LABEL) as Mode[]).map((m) => analyzeMode(people, m, q));
}

// ---------- Pedigríes de ejemplo ----------
let _id = 0;
const P = (name: string, sex: Sex, status: Status, generation: number, x: number, motherId?: string, fatherId?: string): Person => ({
  id: `p${++_id}`, name, sex, status, generation, x, motherId, fatherId,
});

export function examplePedigree(kind: 'AR' | 'XLR' | 'AD'): Person[] {
  _id = 0;
  if (kind === 'AR') {
    const gf = P('I-1', 'M', 'unaffected', 1, 1);
    const gm = P('I-2', 'F', 'unaffected', 1, 2);
    const a = P('II-1', 'F', 'unaffected', 2, 0.5, gm.id, gf.id);
    const b = P('II-2', 'M', 'affected', 2, 1.5, gm.id, gf.id);
    const c = P('II-3', 'F', 'unaffected', 2, 2.5, gm.id, gf.id);
    const sp = P('II-4', 'M', 'unaffected', 2, 3.5);
    const ch = P('III-1', 'F', 'unknown', 3, 3, c.id, sp.id);
    ch.proband = true;
    return [gf, gm, a, b, c, sp, ch];
  }
  if (kind === 'XLR') {
    const gf = P('I-1', 'M', 'unaffected', 1, 1);
    const gm = P('I-2', 'F', 'unaffected', 1, 2);
    const s1 = P('II-1', 'M', 'affected', 2, 0.5, gm.id, gf.id);
    const d1 = P('II-2', 'F', 'unaffected', 2, 1.5, gm.id, gf.id);
    const sp = P('II-3', 'M', 'unaffected', 2, 2.5);
    const s2 = P('II-4', 'M', 'unaffected', 2, 3.5, gm.id, gf.id);
    const g1 = P('III-1', 'M', 'affected', 3, 1.5, d1.id, sp.id);
    const g2 = P('III-2', 'M', 'unknown', 3, 2.5, d1.id, sp.id);
    g2.proband = true;
    return [gf, gm, s1, d1, sp, s2, g1, g2];
  }
  const gf = P('I-1', 'M', 'affected', 1, 1);
  const gm = P('I-2', 'F', 'unaffected', 1, 2);
  const a = P('II-1', 'M', 'affected', 2, 0.5, gm.id, gf.id);
  const sp1 = P('II-2', 'F', 'unaffected', 2, 1.5);
  const b = P('II-3', 'F', 'unaffected', 2, 2.5, gm.id, gf.id);
  const c = P('II-4', 'F', 'affected', 2, 3.5, gm.id, gf.id);
  const sp2 = P('II-5', 'M', 'unaffected', 2, 4.5);
  const g1 = P('III-1', 'F', 'affected', 3, 0.5, sp1.id, a.id);
  const g2 = P('III-2', 'M', 'unaffected', 3, 1.5, sp1.id, a.id);
  const g3 = P('III-3', 'M', 'affected', 3, 4, c.id, sp2.id);
  return [gf, gm, a, sp1, b, c, sp2, g1, g2, g3];
}
