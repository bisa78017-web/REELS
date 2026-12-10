// Datos cromosómicos humanos y nomenclatura ISCN simplificada.
// Longitudes: ensamblaje GRCh38 (Mb, redondeadas). Centrómero: punto medio aproximado de la región
// centromérica anotada en GRCh38 (Mb). Se usan para dibujar a escala; NO se dibujan bandas G reales.

export type ChrId = '1' | '2' | '3' | '4' | '5' | '6' | '7' | '8' | '9' | '10' | '11' | '12' | '13' | '14' | '15' | '16' | '17' | '18' | '19' | '20' | '21' | '22' | 'X' | 'Y';

export interface ChromosomeInfo {
  id: ChrId;
  lengthMb: number;
  centromereMb: number;
  group: 'A' | 'B' | 'C' | 'D' | 'E' | 'F' | 'G' | 'Sexual';
  /** Acrocéntrico con tallos y satélites (regiones organizadoras del nucléolo). */
  acrocentric: boolean;
}

const RAW: [ChrId, number, number][] = [
  ['1', 248.96, 123.4], ['2', 242.19, 93.9], ['3', 198.3, 90.9], ['4', 190.21, 50.0], ['5', 181.54, 48.8],
  ['6', 170.81, 59.8], ['7', 159.35, 60.1], ['8', 145.14, 45.2], ['9', 138.39, 43.0], ['10', 133.8, 39.8],
  ['11', 135.09, 53.4], ['12', 133.28, 35.5], ['13', 114.36, 17.7], ['14', 107.04, 17.2], ['15', 101.99, 19.0],
  ['16', 90.34, 36.8], ['17', 83.26, 25.1], ['18', 80.37, 18.5], ['19', 58.62, 26.2], ['20', 64.44, 28.1],
  ['21', 46.71, 12.0], ['22', 50.82, 15.0], ['X', 156.04, 60.6], ['Y', 57.23, 10.4],
];

const GROUP: Record<string, ChromosomeInfo['group']> = {
  '1': 'A', '2': 'A', '3': 'A', '4': 'B', '5': 'B', '6': 'C', '7': 'C', '8': 'C', '9': 'C', '10': 'C', '11': 'C', '12': 'C',
  '13': 'D', '14': 'D', '15': 'D', '16': 'E', '17': 'E', '18': 'E', '19': 'F', '20': 'F', '21': 'G', '22': 'G', X: 'Sexual', Y: 'Sexual',
};

export const CHROMOSOMES: ChromosomeInfo[] = RAW.map(([id, lengthMb, centromereMb]) => ({
  id, lengthMb, centromereMb, group: GROUP[id], acrocentric: ['13', '14', '15', '21', '22'].includes(id),
}));

export const CHR_BY_ID = Object.fromEntries(CHROMOSOMES.map((c) => [c.id, c])) as Record<ChrId, ChromosomeInfo>;

export const AUTOSOMES: ChrId[] = CHROMOSOMES.filter((c) => c.id !== 'X' && c.id !== 'Y').map((c) => c.id);

/** Índice centromérico = longitud del brazo corto / longitud total. */
export function centromericIndex(id: ChrId): number {
  const c = CHR_BY_ID[id];
  return c.centromereMb / c.lengthMb;
}

/**
 * Clasificación morfológica citogenética clásica de los textos de genética humana
 * (basada en cromosomas metafásicos, no en coordenadas de secuencia).
 */
const METACENTRIC: ChrId[] = ['1', '3', '16', '19', '20'];
export function morphology(id: ChrId): 'metacéntrico' | 'submetacéntrico' | 'acrocéntrico' {
  if (CHR_BY_ID[id].acrocentric || id === 'Y') return 'acrocéntrico';
  return METACENTRIC.includes(id) ? 'metacéntrico' : 'submetacéntrico';
}

export type KaryotypeCounts = Record<ChrId, number>;

export function normalCounts(sex: 'F' | 'M'): KaryotypeCounts {
  const c = Object.fromEntries(CHROMOSOMES.map((x) => [x.id, 2])) as KaryotypeCounts;
  if (sex === 'F') {
    c.X = 2;
    c.Y = 0;
  } else {
    c.X = 1;
    c.Y = 1;
  }
  return c;
}

/** Fórmula ISCN para aneuploidías numéricas completas (sin mosaicos ni reordenamientos estructurales). */
export function iscn(counts: KaryotypeCounts): string {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const sexStr = 'X'.repeat(counts.X) + 'Y'.repeat(counts.Y) || '';
  const parts: string[] = [String(total), sexStr || '0'];
  for (const id of AUTOSOMES) {
    const n = counts[id];
    if (n > 2) for (let i = 2; i < n; i++) parts.push(`+${id}`);
    if (n < 2) for (let i = n; i < 2; i++) parts.push(`-${id}`);
  }
  return parts.join(',');
}

export interface KaryotypeDiagnosis {
  name: string;
  detail: string;
}

export function diagnose(counts: KaryotypeCounts): KaryotypeDiagnosis {
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  const extra = AUTOSOMES.filter((id) => counts[id] > 2);
  const missing = AUTOSOMES.filter((id) => counts[id] < 2);
  const sx = 'X'.repeat(counts.X) + 'Y'.repeat(counts.Y);
  const notes: string[] = [];
  if (missing.length) {
    return {
      name: `Monosomía autosómica (${missing.join(', ')})`,
      detail: 'Las monosomías autosómicas completas no son viables: se asocian a pérdida gestacional temprana.',
    };
  }
  if (extra.length > 1) return { name: 'Aneuploidía múltiple', detail: 'Combinación de trisomías: generalmente incompatible con la vida.' };
  if (extra[0] === '21') notes.push('Trisomía 21 — síndrome de Down.');
  else if (extra[0] === '18') notes.push('Trisomía 18 — síndrome de Edwards.');
  else if (extra[0] === '13') notes.push('Trisomía 13 — síndrome de Patau.');
  else if (extra[0]) notes.push(`Trisomía ${extra[0]}: las trisomías completas de este autosoma no se observan en nacidos vivos (pérdida gestacional).`);
  if (sx === 'X') notes.push('45,X — síndrome de Turner.');
  else if (sx === 'XXY') notes.push('47,XXY — síndrome de Klinefelter.');
  else if (sx === 'XXX') notes.push('47,XXX — trisomía X (triple X).');
  else if (sx === 'XYY') notes.push('47,XYY — síndrome XYY.');
  else if (sx === 'Y' || sx === '') notes.push('Sin cromosoma X: no viable (el X contiene genes esenciales).');
  else if (sx.length > 3) notes.push(`${sx}: aneuploidía de cromosomas sexuales de grado alto.`);
  if (!notes.length) return { name: total === 46 ? `Cariotipo normal ${sx === 'XX' ? 'femenino' : 'masculino'}` : 'Cariotipo alterado', detail: '' };
  return { name: notes.join(' '), detail: '' };
}
