// Construcción de modelos atómicos de nucleótidos con GEOMETRÍA IDEALIZADA:
// anillos aromáticos como polígonos regulares (lado ≈ 1,39 Å), sustituyentes en dirección radial
// con longitudes de enlace típicas. La conectividad, los elementos y los órdenes de enlace
// (estructura de Kekulé) son correctos; los ángulos y las distancias son aproximados.

export type Element = 'C' | 'N' | 'O' | 'P' | 'H';
export interface Atom { id: string; el: Element; p: [number, number, number]; role?: string }
export interface Bond { a: string; b: string; order: 1 | 2; kind?: 'glicosídico' | 'fosfoéster' | 'anillo' | 'exocíclico' }
export interface Molecule { name: string; atoms: Atom[]; bonds: Bond[] }

export const CPK: Record<Element, string> = { C: '#9aa3b5', N: '#4f7dff', O: '#ff4d4d', P: '#ff9f1c', H: '#f4f6fb' };
export const RADIUS: Record<Element, number> = { C: 0.34, N: 0.33, O: 0.33, P: 0.42, H: 0.2 };
export const ELEMENT_NAME: Record<Element, string> = { C: 'Carbono', N: 'Nitrógeno', O: 'Oxígeno', P: 'Fósforo', H: 'Hidrógeno' };

type V2 = [number, number];
const add = (a: V2, b: V2): V2 => [a[0] + b[0], a[1] + b[1]];
const sub = (a: V2, b: V2): V2 => [a[0] - b[0], a[1] - b[1]];
const mul = (a: V2, s: number): V2 => [a[0] * s, a[1] * s];
const norm = (a: V2): V2 => {
  const l = Math.hypot(a[0], a[1]) || 1;
  return [a[0] / l, a[1] / l];
};
const rot = (a: V2, ang: number): V2 => [a[0] * Math.cos(ang) - a[1] * Math.sin(ang), a[0] * Math.sin(ang) + a[1] * Math.cos(ang)];
const centroid = (pts: V2[]): V2 => mul(pts.reduce((s, p) => add(s, p), [0, 0] as V2), 1 / pts.length);

const RING = 1.39;

function polygon(n: number, side: number, start = Math.PI / 2): V2[] {
  const r = side / (2 * Math.sin(Math.PI / n));
  return Array.from({ length: n }, (_, i) => [r * Math.cos(start + (2 * Math.PI * i) / n), r * Math.sin(start + (2 * Math.PI * i) / n)] as V2);
}

class Builder {
  atoms = new Map<string, Atom>();
  bonds: Bond[] = [];
  pos2 = new Map<string, V2>();
  atom(id: string, el: Element, p: V2, role?: string) {
    this.pos2.set(id, p);
    this.atoms.set(id, { id, el, p: [p[0], p[1], 0], role });
  }
  bond(a: string, b: string, order: 1 | 2 = 1, kind: Bond['kind'] = 'anillo') {
    this.bonds.push({ a, b, order, kind });
  }
  /** Sustituyente radial desde `from` alejándose del centro `c`, girado `ang` rad. */
  radial(id: string, el: Element, from: string, c: V2, len: number, order: 1 | 2 = 1, ang = 0, role?: string) {
    const p0 = this.pos2.get(from)!;
    const dir = rot(norm(sub(p0, c)), ang);
    this.atom(id, el, add(p0, mul(dir, len)), role);
    this.bond(from, id, order, 'exocíclico');
  }
  /** Dos H de un grupo amino (sp2) a ±60° del eje C–N. */
  amino(n: string, c: string, prefix: string) {
    const pn = this.pos2.get(n)!;
    const pc = this.pos2.get(c)!;
    const axis = norm(sub(pn, pc));
    for (const [k, a] of [[1, Math.PI / 3], [2, -Math.PI / 3]] as const) {
      this.atom(`${prefix}${k}`, 'H', add(pn, mul(rot(axis, a), 1.01)));
      this.bond(n, `${prefix}${k}`, 1, 'exocíclico');
    }
  }
}

export type BaseName = 'A' | 'G' | 'C' | 'T' | 'U';

/** Base nitrogenada en el plano XY. Devuelve también el átomo unido al azúcar (N9 o N1). */
function buildBase(b: Builder, base: BaseName): { link: string; center: V2 } {
  if (base === 'A' || base === 'G') {
    // Anillo de 6: N1, C2, N3, C4, C5, C6 (sentido horario desde arriba)
    const hex = polygon(6, RING, Math.PI / 2);
    const names = ['N1', 'C2', 'N3', 'C4', 'C5', 'C6'];
    names.forEach((n, i) => b.atom(n, n[0] as Element, hex[i]));
    const c6 = centroid(hex);
    // Anillo de 5 sobre el enlace C4–C5, hacia fuera
    const p4 = b.pos2.get('C4')!;
    const p5 = b.pos2.get('C5')!;
    const mid = mul(add(p4, p5), 0.5);
    const out = norm(sub(mid, c6));
    const rp = RING / (2 * Math.sin(Math.PI / 5));
    const apothem = RING / (2 * Math.tan(Math.PI / 5));
    const c5 = add(mid, mul(out, apothem));
    // Vértices restantes del pentágono (orden C5 → N7 → C8 → N9 → C4)
    const a5 = Math.atan2(p5[1] - c5[1], p5[0] - c5[0]);
    const a4 = Math.atan2(p4[1] - c5[1], p4[0] - c5[0]);
    let step = (2 * Math.PI) / 5;
    // elegir sentido que va de C5 a C4 pasando por los otros tres vértices
    const test = (s: number) => Math.abs(((a5 + 4 * s - a4 + 3 * Math.PI) % (2 * Math.PI)) - Math.PI) < 1e-6;
    if (!test(step)) step = -step;
    ['N7', 'C8', 'N9'].forEach((n, i) => b.atom(n, n[0] as Element, add(c5, [rp * Math.cos(a5 + (i + 1) * step), rp * Math.sin(a5 + (i + 1) * step)])));
    b.bond('C4', 'C5', 2);
    b.bond('C5', 'N7');
    b.bond('N9', 'C4');
    b.bond('C8', 'N9');
    b.bond('N7', 'C8', 2);
    b.bond('N3', 'C4');
    b.bond('C2', 'N3', 2);
    b.bond('C5', 'C6');
    b.radial('H8', 'H', 'C8', c5, 1.08);
    if (base === 'A') {
      b.bond('N1', 'C2');
      b.bond('C6', 'N1', 2);
      b.radial('N6', 'N', 'C6', c6, 1.34, 1, 0, 'donador (N6–H)');
      b.amino('N6', 'C6', 'H6');
      b.radial('H2', 'H', 'C2', c6, 1.08);
      b.atoms.get('N1')!.role = 'aceptor';
    } else {
      b.bond('N1', 'C2');
      b.bond('C6', 'N1');
      b.radial('O6', 'O', 'C6', c6, 1.24, 2, 0, 'aceptor');
      b.radial('N2', 'N', 'C2', c6, 1.34, 1, 0, 'donador (N2–H)');
      b.amino('N2', 'C2', 'H2');
      b.radial('H1', 'H', 'N1', c6, 1.01);
      b.atoms.get('N1')!.role = 'donador (N1–H)';
    }
    return { link: 'N9', center: c6 };
  }
  // Pirimidinas: N1, C2, N3, C4, C5, C6
  const hex = polygon(6, RING, -Math.PI / 2);
  const names = ['N1', 'C2', 'N3', 'C4', 'C5', 'C6'];
  names.forEach((n, i) => b.atom(n, n[0] as Element, hex[i]));
  const c = centroid(hex);
  b.bond('N1', 'C2');
  b.bond('C2', 'N3');
  b.bond('C6', 'N1');
  b.radial('O2', 'O', 'C2', c, 1.24, 2, 0, 'aceptor');
  b.radial('H6', 'H', 'C6', c, 1.08);
  if (base === 'C') {
    b.bond('N3', 'C4', 2);
    b.bond('C4', 'C5');
    b.bond('C5', 'C6', 2);
    b.radial('N4', 'N', 'C4', c, 1.34, 1, 0, 'donador (N4–H)');
    b.amino('N4', 'C4', 'H4');
    b.radial('H5', 'H', 'C5', c, 1.08);
    b.atoms.get('N3')!.role = 'aceptor';
  } else {
    b.bond('N3', 'C4');
    b.bond('C4', 'C5');
    b.bond('C5', 'C6', 2);
    b.radial('O4', 'O', 'C4', c, 1.24, 2, 0, 'aceptor');
    b.radial('H3', 'H', 'N3', c, 1.01);
    b.atoms.get('N3')!.role = 'donador (N3–H)';
    if (base === 'T') {
      b.radial('C7', 'C', 'C5', c, 1.5, 1, 0, 'grupo metilo (5-metil)');
    } else {
      b.radial('H5', 'H', 'C5', c, 1.08);
    }
  }
  return { link: 'N1', center: c };
}

/** Nucleótido 5′-monofosfato completo (base + pentosa + fosfato). */
export function nucleotide(base: BaseName, sugar: 'ribosa' | 'desoxirribosa'): Molecule {
  const b = new Builder();
  const { link, center } = buildBase(b, base);
  // Enlace N-glicosídico: C1' en dirección radial desde el átomo de unión
  const pl = b.pos2.get(link)!;
  const dir = norm(sub(pl, center));
  const c1: V2 = add(pl, mul(dir, 1.47));
  // El anillo de la pentosa se coloca fuera del plano de la base (eje z), como en los nucleótidos reales
  const ring = polygon(5, 1.5, 0);
  const sugarNames = ["C1'", "C2'", "C3'", "C4'", "O4'"];
  // Posicionamos el pentágono en el plano (dir, z) desde C1'
  const perp: V2 = [-dir[1], dir[0]];
  const base3 = (p: V2): [number, number, number] => {
    const q = sub(p, ring[0]);
    // q[0] a lo largo de dir, q[1] a lo largo de z, con ligero desplazamiento perpendicular
    return [c1[0] + dir[0] * q[0] + perp[0] * q[1] * 0.35, c1[1] + dir[1] * q[0] + perp[1] * q[1] * 0.35, q[1] * 0.94];
  };
  const posS: Record<string, [number, number, number]> = {};
  sugarNames.forEach((n, i) => (posS[n] = base3(ring[i])));
  const atom3 = (id: string, el: Element, p: [number, number, number], role?: string) => {
    b.atoms.set(id, { id, el, p, role });
  };
  sugarNames.forEach((n) => atom3(n, n[0] as Element, posS[n]));
  b.bond(link, "C1'", 1, 'glicosídico');
  b.bond("C1'", "C2'");
  b.bond("C2'", "C3'");
  b.bond("C3'", "C4'");
  b.bond("C4'", "O4'");
  b.bond("O4'", "C1'");
  const sc = sugarNames.map((n) => posS[n]).reduce((s, p) => [s[0] + p[0] / 5, s[1] + p[1] / 5, s[2] + p[2] / 5], [0, 0, 0]);
  const out3 = (from: string, len: number, tilt: [number, number, number] = [0, 0, 0]): [number, number, number] => {
    const p = b.atoms.get(from)!.p;
    let d: [number, number, number] = [p[0] - sc[0] + tilt[0], p[1] - sc[1] + tilt[1], p[2] - sc[2] + tilt[2]];
    const l = Math.hypot(...d) || 1;
    d = [d[0] / l, d[1] / l, d[2] / l];
    return [p[0] + d[0] * len, p[1] + d[1] * len, p[2] + d[2] * len];
  };
  atom3("O3'", 'O', out3("C3'", 1.43, [0, 0, -0.6]), "3′-OH (sitio de unión del siguiente nucleótido)");
  b.bond("C3'", "O3'", 1, 'exocíclico');
  if (sugar === 'ribosa') {
    atom3("O2'", 'O', out3("C2'", 1.43, [0, 0, -0.6]), "2′-OH (distingue el ARN del ADN)");
    b.bond("C2'", "O2'", 1, 'exocíclico');
  }
  atom3("C5'", 'C', out3("C4'", 1.52, [0, 0, 0.8]));
  b.bond("C4'", "C5'", 1, 'exocíclico');
  const c5p = b.atoms.get("C5'")!.p;
  const o5: [number, number, number] = [c5p[0] + 0.5, c5p[1] + 0.3, c5p[2] + 1.35];
  atom3("O5'", 'O', o5);
  b.bond("C5'", "O5'", 1, 'exocíclico');
  const P: [number, number, number] = [o5[0] + 0.4, o5[1] + 0.2, o5[2] + 1.5];
  atom3('P', 'P', P, 'fosfato en 5′');
  b.bond("O5'", 'P', 1, 'fosfoéster');
  const tet: [number, number, number][] = [[1.2, 0.6, 0.6], [-1.0, 0.9, 0.5], [0.1, -1.4, 0.6]];
  tet.forEach((d, i) => {
    const id = `OP${i + 1}`;
    atom3(id, 'O', [P[0] + d[0] * 0.95, P[1] + d[1] * 0.95, P[2] + d[2] * 0.95], 'oxígeno del fosfato (carga − a pH fisiológico)');
    b.bond('P', id, i === 0 ? 2 : 1, 'exocíclico');
  });
  const nm: Record<BaseName, string> = { A: 'adenosina', G: 'guanosina', C: 'citidina', T: 'timidina', U: 'uridina' };
  const name = `${sugar === 'desoxirribosa' ? 'Desoxi' : ''}${sugar === 'desoxirribosa' ? nm[base] : nm[base][0].toUpperCase() + nm[base].slice(1)} 5′-monofosfato`;
  return { name, atoms: [...b.atoms.values()], bonds: b.bonds };
}

/** Base aislada (para pares de bases). */
export function baseOnly(base: BaseName): Molecule & { link: string } {
  const b = new Builder();
  const { link } = buildBase(b, base);
  return { name: base, atoms: [...b.atoms.values()], bonds: b.bonds, link };
}

/** Puentes de hidrógeno de Watson-Crick: [átomo de la purina, átomo de la pirimidina, donador→aceptor]. */
export const WC_HBONDS: Record<'AT' | 'GC' | 'AU', [string, string, string][]> = {
  AT: [['N6', 'O4', 'N6–H···O4'], ['N1', 'N3', 'N1···H–N3']],
  AU: [['N6', 'O4', 'N6–H···O4'], ['N1', 'N3', 'N1···H–N3']],
  GC: [['O6', 'N4', 'O6···H–N4'], ['N1', 'N3', 'N1–H···N3'], ['N2', 'O2', 'N2–H···O2']],
};

/**
 * Coloca una pirimidina frente a una purina de modo que los átomos que forman puentes de
 * hidrógeno queden a ≈2,9 Å (ajuste rígido por mínimos cuadrados en 2D).
 */
export function basePair(pur: 'A' | 'G', pyr: 'T' | 'C' | 'U'): { purine: Molecule; pyrimidine: Molecule; hbonds: { a: [number, number, number]; b: [number, number, number]; label: string }[] } {
  const P = baseOnly(pur);
  const Y = baseOnly(pyr);
  const key = (pur + (pyr === 'U' ? 'U' : pyr)) as 'AT' | 'GC' | 'AU';
  const pairs = WC_HBONDS[key === ('AC' as string) ? 'GC' : key] ?? WC_HBONDS.GC;
  const pp = (m: Molecule, id: string): V2 => {
    const a = m.atoms.find((x) => x.id === id)!;
    return [a.p[0], a.p[1]];
  };
  const pc = centroid(P.atoms.filter((a) => a.el !== 'H').map((a) => [a.p[0], a.p[1]] as V2));
  // Ajuste iterativo: destinos a 2,9 Å de cada átomo de la purina, empezando hacia fuera de su centro
  const srcAll = pairs.map(([, b]) => pp(Y, b));
  let targets = pairs.map(([a]) => add(pp(P, a), mul(norm(sub(pp(P, a), pc)), 2.9)));
  let ang = 0;
  let cs: V2 = [0, 0];
  let ct: V2 = [0, 0];
  const fit = () => {
    ct = centroid(targets);
    cs = centroid(srcAll);
    let sxx = 0;
    let sxy = 0;
    srcAll.forEach((s0, i) => {
      const a = sub(s0, cs);
      const b2 = sub(targets[i], ct);
      sxx += a[0] * b2[0] + a[1] * b2[1];
      sxy += a[0] * b2[1] - a[1] * b2[0];
    });
    ang = Math.atan2(sxy, sxx);
  };
  const place = (p: V2): V2 => add(rot(sub(p, cs), ang), ct);
  for (let it = 0; it < 60; it++) {
    fit();
    targets = pairs.map(([a], i) => {
      const pa = pp(P, a);
      return add(pa, mul(norm(sub(place(srcAll[i]), pa)), 2.9));
    });
  }
  fit();
  const tf = (p: [number, number, number]): [number, number, number] => {
    const r = place([p[0], p[1]]);
    return [r[0], r[1], p[2]];
  };
  const pyrimidine: Molecule = { ...Y, atoms: Y.atoms.map((a) => ({ ...a, p: tf(a.p) })) };
  const hbonds = pairs.map(([a, b, label]) => ({
    a: P.atoms.find((x) => x.id === a)!.p,
    b: pyrimidine.atoms.find((x) => x.id === b)!.p,
    label,
  }));
  return { purine: P, pyrimidine, hbonds };
}

export function distance(a: [number, number, number], b: [number, number, number]) {
  return Math.hypot(a[0] - b[0], a[1] - b[1], a[2] - b[2]);
}
