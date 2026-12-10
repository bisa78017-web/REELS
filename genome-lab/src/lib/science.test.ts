import { describe, it, expect } from 'vitest';
import * as D from './dna';
import * as GC from './geneticCode';
import * as E from './expression';
import * as PN from './punnett';
import * as PD from './pedigree';
import * as R from './replication';
import * as K from './karyotype';
import * as M from './meiosis';
import * as MU from './mutations';
import * as B from './biotech';
import * as S from './srs';

describe('ADN básico', () => {
  it('complemento inverso y Chargaff', () => {
    expect(D.reverseComplement('ATGC')).toBe('GCAT');
    expect(D.complement('ATGC')).toBe('TACG');
    const c = D.chargaffDuplex('AAAGC');
    expect(c.A).toBe(c.T);
    expect(c.G).toBe(c.C);
    expect(c.purinePyrimidineRatio).toBeCloseTo(1);
  });
  it('puentes de hidrógeno', () => {
    expect(D.hydrogenBonds('ATGC')).toBe(2 + 2 + 3 + 3);
  });
  it('validación ADN/ARN', () => {
    expect(D.validate('ACGU', 'DNA').ok).toBe(false);
    expect(D.validate('acg t', 'DNA').ok).toBe(true);
  });
  it('Tm de Wallace', () => {
    expect(D.tmBasic('ATGCATGC').tm).toBe(2 * 4 + 4 * 4);
  });
  it('vecinos más próximos: ejemplo de SantaLucia (CGTTGA)', () => {
    // ΔH° y ΔS° a 1 M para CGTTGA/TCAACG: suma de pares + iniciaciones
    const t = D.nearestNeighbor('CGTTGA', 1, 1e-4);
    // CG -10.6, GT -8.4, TT -7.9, TG -8.5, GA -8.2 ; init G·C 0.1 + init A·T 2.3
    expect(t.dH).toBeCloseTo(-10.6 - 8.4 - 7.9 - 8.5 - 8.2 + 0.1 + 2.3, 5);
    expect(t.dS).toBeCloseTo(-27.2 - 22.4 - 22.2 - 22.7 - 22.2 - 2.8 + 4.1, 5);
  });
  it('fracción en dúplex = 0,5 en la Tm', () => {
    for (const seq of ['GCGCATATGCGC', 'ACGTTGCAAGGCTTAC']) {
      const th = D.nearestNeighbor(seq, 0.05, 1e-6);
      expect(D.fractionDuplex(th, th.tm, 1e-6)).toBeCloseTo(0.5, 3);
      expect(D.fractionDuplex(th, th.tm - 25, 1e-6)).toBeGreaterThan(0.95);
      expect(D.fractionDuplex(th, th.tm + 25, 1e-6)).toBeLessThan(0.05);
    }
  });
});

describe('Código genético y expresión', () => {
  it('tabla estándar', () => {
    expect(Object.keys(GC.CODON_TABLE)).toHaveLength(64);
    expect(GC.codonToAA('AUG')).toBe('M');
    expect(GC.codonToAA('UGG')).toBe('W');
    expect(GC.codonToAA('UGA')).toBe('*');
    expect(GC.codonToAA('GGC')).toBe('G');
    expect(GC.codonToAA('AGA')).toBe('R');
    expect(GC.codonsFor('L')).toHaveLength(6);
    expect(GC.codonsFor('*')).toHaveLength(3);
  });
  it('anticodón', () => {
    expect(GC.anticodon('AUG')).toBe('CAU');
  });
  it('gen de ejemplo: empalme y traducción', () => {
    const r = E.processGene(E.EXAMPLE_GENE);
    expect(r.introns.every((i) => i.donorOK && i.acceptorOK)).toBe(true);
    expect(r.translation?.protein).toBe('MASKVERWLYRDPGG');
    const skip = E.processGene(E.EXAMPLE_GENE, [2]);
    expect(skip.translation?.protein).toBe('MASKRDPGG');
  });
});

describe('Punnett', () => {
  it('monohíbrido 3:1 y 1:2:1', () => {
    const r = PN.cross([PN.LOCI.seed], { loci: [['Y', 'y']] }, { loci: [['Y', 'y']] });
    expect(PN.toRatio(r.phenotypes.map((p) => p.prob))).toEqual([3, 1]);
    expect(PN.toRatio(r.genotypes.map((p) => p.prob))).toEqual([2, 1, 1]);
  });
  it('dihíbrido 9:3:3:1', () => {
    const r = PN.cross([PN.LOCI.seed, PN.LOCI.shape], { loci: [['Y', 'y'], ['R', 'r']] }, { loci: [['Y', 'y'], ['R', 'r']] });
    expect(r.grid.length).toBe(4);
    expect(PN.toRatio(r.phenotypes.map((p) => p.prob))).toEqual([9, 3, 3, 1]);
  });
  it('ABO: IAi × IBi da A, B, AB, O 1:1:1:1', () => {
    const r = PN.cross([PN.LOCI.abo], { loci: [['IA', 'i']] }, { loci: [['IB', 'i']] });
    expect(r.phenotypes.map((p) => p.prob)).toEqual([0.25, 0.25, 0.25, 0.25]);
  });
  it('ligado al X: portadora × sano', () => {
    const r = PN.cross([PN.LOCI.hemophiliaA], { sex: 'F', loci: [['H', 'h']] }, { sex: 'M', loci: [['H', 'Y']] });
    const affected = r.phenotypes.find((p) => p.label.includes('♂ Hemofilia'));
    expect(affected?.prob).toBeCloseTo(0.25);
  });
  it('Hardy-Weinberg FQ 1/2500 → portadores ≈ 1/25', () => {
    const hw = PN.hardyWeinbergFromRecessive(1 / 2500);
    expect(1 / hw.pq2).toBeCloseTo(25.5, 0);
  });
  it('χ² Mendel (315, 108, 101, 32)', () => {
    const r = PN.chiSquareGoodness([315, 108, 101, 32], [9, 3, 3, 1]);
    expect(r.chi2).toBeCloseTo(0.47, 2);
    expect(r.reject).toBe(false);
  });
});

describe('Pedigríes', () => {
  it('AR: hermana sana de afectado es portadora con 2/3', () => {
    const ped = PD.examplePedigree('AR');
    const { analysis, risk } = PD.analyzeMode(ped, 'AR', 0.0001);
    expect(analysis.consistent).toBe(true);
    const sis = ped.find((p) => p.name === 'II-3')!;
    expect(risk.perPerson[sis.id].pCarrier).toBeCloseTo(2 / 3, 3);
  });
  it('AR excluye AD (padres sanos con hijo afectado)', () => {
    const ped = PD.examplePedigree('AR');
    expect(PD.analyzeMode(ped, 'AD').analysis.consistent).toBe(false);
    expect(PD.analyzeMode(ped, 'YL').analysis.consistent).toBe(false); // varón afectado con padre sano
  });
  it('XLR: nieto con madre portadora obligada → 1/2', () => {
    const ped = PD.examplePedigree('XLR');
    const { analysis, risk } = PD.analyzeMode(ped, 'XLR', 0.00001);
    expect(analysis.consistent).toBe(true);
    const g2 = ped.find((p) => p.name === 'III-2')!;
    expect(risk.perPerson[g2.id].pAffected).toBeCloseTo(0.5, 3);
    expect(PD.analyzeMode(ped, 'MT').analysis.consistent).toBe(false);
  });
  it('AD: varón afectado transmite a hijo (excluye ligado al X)', () => {
    const ped = PD.examplePedigree('AD');
    expect(PD.analyzeMode(ped, 'AD').analysis.consistent).toBe(true);
    expect(PD.analyzeMode(ped, 'XLD').analysis.consistent).toBe(false);
    // XLR es lógicamente posible solo si varias fundadoras sanas son portadoras: menos parsimonioso
    const xlr = PD.analyzeMode(ped, 'XLR').analysis;
    const ad = PD.analyzeMode(ped, 'AD').analysis;
    expect(xlr.minFounderCarriers!).toBeGreaterThan(ad.minFounderCarriers!);
  });
});

describe('Replicación', () => {
  it('llega al final con todas las enzimas', () => {
    const p = R.DEFAULT_PARAMS;
    const s = R.replicationState(p, R.maxSteps(p));
    expect(s.done).toBe(true);
    expect(s.lagging.every((x) => x === 'dna')).toBe(true);
    expect(s.nicks).toHaveLength(0);
  });
  it('sin ligasa quedan mellas', () => {
    const p = { ...R.DEFAULT_PARAMS, enzymes: { ...R.ALL_ON, ligase: false } };
    const s = R.replicationState(p, R.maxSteps(p));
    expect(s.nicks.length).toBe(Math.ceil(p.length / p.okazaki) - 1);
    expect(s.done).toBe(false);
  });
  it('sin primasa no hay síntesis', () => {
    const p = { ...R.DEFAULT_PARAMS, enzymes: { ...R.ALL_ON, primase: false } };
    const s = R.replicationState(p, R.maxSteps(p));
    expect(s.leading.every((x) => x === 'none') && s.lagging.every((x) => x === 'none')).toBe(true);
  });
  it('sin topoisomerasa la horquilla se detiene', () => {
    const p = { ...R.DEFAULT_PARAMS, enzymes: { ...R.ALL_ON, topoisomerase: false } };
    const s = R.replicationState(p, R.maxSteps(p));
    expect(s.stalled).not.toBeNull();
    expect(s.unwound).toBeLessThan(p.length);
  });
  it('sin eliminación de cebadores queda ARN', () => {
    const p = { ...R.DEFAULT_PARAMS, enzymes: { ...R.ALL_ON, primerRemoval: false } };
    const s = R.replicationState(p, R.maxSteps(p));
    expect(s.lagging.includes('rna')).toBe(true);
  });
});

describe('Citogenética', () => {
  it('ISCN', () => {
    const c = K.normalCounts('F');
    expect(K.iscn(c)).toBe('46,XX');
    c['21'] = 3;
    expect(K.iscn(c)).toBe('47,XX,+21');
    expect(K.diagnose(c).name).toContain('Down');
    const t = K.normalCounts('F');
    t.X = 1;
    expect(K.iscn(t)).toBe('45,X');
    const k = K.normalCounts('M');
    k.X = 2;
    expect(K.iscn(k)).toBe('47,XXY');
  });
  it('morfología', () => {
    expect(K.morphology('1')).toBe('metacéntrico');
    expect(K.morphology('21')).toBe('acrocéntrico');
    expect(K.morphology('4')).toBe('submetacéntrico');
  });
  it('no disyunción', () => {
    expect(M.meiosis('MI').gametes.map((g) => g.copies).sort()).toEqual([0, 0, 2, 2]);
    expect(M.meiosis('MII').gametes.map((g) => g.copies).sort()).toEqual([0, 1, 1, 2]);
    expect(M.meiosis('normal').gametes.every((g) => g.copies === 1)).toBe(true);
  });
});

describe('Mutaciones', () => {
  it('anemia falciforme c.20A>T p.Glu7Val', () => {
    const r = MU.analyzeMutation(MU.HBB_START, { kind: 'substitution', pos: 20, alt: 'T' });
    expect(r.cNotation).toBe('c.20A>T');
    expect(r.pNotation).toBe('p.(Glu7Val)');
    expect(r.consequence).toContain('missense');
  });
  it('silenciosa y sin sentido', () => {
    expect(MU.analyzeMutation(MU.HBB_START, { kind: 'substitution', pos: 21, alt: 'A' }).consequence).toContain('silenciosa');
    // CAG→TAG no está; AAG (K9) → TAG en pos 25
    expect(MU.analyzeMutation(MU.HBB_START, { kind: 'substitution', pos: 25, alt: 'T' }).consequence).toContain('nonsense');
  });
  it('F508del', () => {
    const { seq, offsetCodon } = MU.CFTR_F508_REGION;
    const r = MU.analyzeMutation(seq, { kind: 'deletion', pos: 15, length: 3 }, offsetCodon);
    expect(r.cNotation).toBe('c.1521_1523delCTT');
    expect(r.pNotation).toBe('p.(Phe508del)');
  });
  it('frameshift', () => {
    const r = MU.analyzeMutation(MU.HBB_START, { kind: 'deletion', pos: 10, length: 1 });
    expect(r.consequence).toContain('frameshift');
  });
});

describe('Biotecnología', () => {
  it('digestión EcoRI lineal', () => {
    const seq = 'AAAAAGAATTCAAAAAAAAAGAATTCAAAA';
    const d = B.digest(seq, [B.ENZYMES[0]]);
    expect(d.fragments).toEqual([6, 15, 9]);
    expect(d.fragments.reduce((a, b) => a + b)).toBe(seq.length);
  });
  it('digestión circular', () => {
    const seq = 'GAATTCAAAAAAAAAAGGATCCAAAAAA';
    const d = B.digest(seq, [B.ENZYMES[0], B.ENZYMES[1]], true);
    expect(d.fragments.reduce((a, b) => a + b)).toBe(seq.length);
    expect(d.fragments).toHaveLength(2);
  });
  it('PCR', () => {
    const tpl = 'TTTTTACGTAGCTAGCTAGGCTAACCCCGGGAAATTTCCCGATCGATGCATGCAAAAA';
    const fwd = 'ACGTAGCTAGCTAGGC';
    const rev = D.reverseComplement('CGATCGATGCATGCAA');
    const r = B.designPCR(tpl, fwd, rev);
    expect(r.ok).toBe(true);
    expect(r.amplicon!.startsWith(fwd)).toBe(true);
    expect(r.amplicon!.endsWith('CGATCGATGCATGCAA')).toBe(true);
    const cycles = B.pcrCycles(1, 3);
    expect(cycles[3].target).toBe(2);
    expect(cycles[3].total).toBe(8);
  });
  it('Sanger', () => {
    const tpl = 'ACGTTGCA' + 'GGGGCCCCAAAA';
    const primer = D.reverseComplement(tpl).slice(0, 6);
    const r = B.sanger(tpl, primer);
    expect(r.ok).toBe(true);
    if (r.ok) expect(primer + r.synthesized).toBe(D.reverseComplement(tpl));
  });
  it('CRISPR: PAM NGG y corte a 3 nt', () => {
    const proto = 'GACGTTACCGGATTACAGCA';
    const seq = 'TTT' + proto + 'TGG' + 'AAAA';
    const gs = B.findGuides(seq).filter((g) => g.strand === '+' && g.protospacer === proto);
    expect(gs).toHaveLength(1);
    expect(gs[0].cutSite).toBe(3 + 17);
    const ot = B.offTargets(seq, proto, 0);
    expect(ot).toHaveLength(1);
  });
  it('movilidad decreciente con el tamaño', () => {
    expect(B.relativeMobility(500, '1.0')).toBeGreaterThan(B.relativeMobility(5000, '1.0'));
    const m = B.relativeMobility(1200, '1.0');
    expect(B.estimateSize(m, B.LADDER_1KB, '1.0')).toBeCloseTo(1200, -1);
  });
});

describe('SM-2', () => {
  it('intervalos 1, 6, 15…', () => {
    let c = S.newCard('x', 0);
    c = S.review(c, 5, 0);
    expect(c.interval).toBe(1);
    c = S.review(c, 5, 0);
    expect(c.interval).toBe(6);
    c = S.review(c, 5, 0);
    expect(c.interval).toBe(16); // 6 × EF previo (2,7)
    c = S.review(c, 1, 0);
    expect(c.interval).toBe(1);
    expect(c.reps).toBe(0);
  });
  it('nota sobre 20', () => {
    expect(S.scoreOver20(7, 10)).toBe(14);
  });
});
