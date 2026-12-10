import { describe, it, expect } from 'vitest';
import { nucleotide, basePair, distance } from './molecules';

const formula = (m: ReturnType<typeof nucleotide>) => {
  const c: Record<string, number> = {};
  for (const a of m.atoms) c[a.el] = (c[a.el] ?? 0) + 1;
  return c;
};

describe('modelos moleculares', () => {
  it('composición de las bases (átomos pesados)', () => {
    // dAMP: C10 N5 O6 P (sin H); el modelo incluye solo H de la base
    const damp = formula(nucleotide('A', 'desoxirribosa'));
    expect(damp.C).toBe(10);
    expect(damp.N).toBe(5);
    expect(damp.O).toBe(6);
    expect(damp.P).toBe(1);
    const amp = formula(nucleotide('A', 'ribosa'));
    expect(amp.O).toBe(7);
    const dtmp = formula(nucleotide('T', 'desoxirribosa'));
    expect(dtmp.C).toBe(10);
    expect(dtmp.N).toBe(2);
    expect(dtmp.O).toBe(8);
    const dgmp = formula(nucleotide('G', 'desoxirribosa'));
    expect(dgmp.N).toBe(5);
    expect(dgmp.O).toBe(7);
    const dcmp = formula(nucleotide('C', 'desoxirribosa'));
    expect(dcmp.C).toBe(9);
    expect(dcmp.N).toBe(3);
  });
  it('valencias de Kekulé de la base (C=4, N=3, O=2) contando H y enlaces', () => {
    for (const b of ['A', 'G', 'C', 'T', 'U'] as const) {
      const m = nucleotide(b, b === 'U' ? 'ribosa' : 'desoxirribosa');
      const baseAtoms = m.atoms.filter((a) => !a.id.includes("'") && !a.id.startsWith('OP') && a.id !== 'P' && a.el !== 'H' && a.id !== 'C7');
      for (const a of baseAtoms) {
        const v = m.bonds.filter((x) => x.a === a.id || x.b === a.id).reduce((s, x) => s + x.order, 0);
        const expected = a.el === 'C' ? 4 : a.el === 'N' ? 3 : 2;
        expect([b, a.id, v]).toEqual([b, a.id, expected]);
      }
    }
  });
  it('pares de bases: distancias de puente de H ≈ 2,9 Å y número correcto', () => {
    const at = basePair('A', 'T');
    expect(at.hbonds).toHaveLength(2);
    const gc = basePair('G', 'C');
    expect(gc.hbonds).toHaveLength(3);
    for (const h of [...at.hbonds, ...gc.hbonds]) {
      const d = distance(h.a, h.b);
      expect(d).toBeGreaterThan(2.2);
      expect(d).toBeLessThan(3.6);
    }
  });
});
