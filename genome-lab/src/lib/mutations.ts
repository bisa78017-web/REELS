// Análisis de mutaciones en una secuencia codificante (CDS, desde el ATG).
// Nomenclatura inspirada en HGVS (c. y p.) con simplificaciones: no se aplica la regla de
// desplazamiento 3' en repeticiones ni se describen duplicaciones o delins.
import { translate, AMINO_ACIDS } from './geneticCode';
import { dnaToRna } from './dna';

export type MutationKind = 'substitution' | 'insertion' | 'deletion';

export interface MutationSpec {
  kind: MutationKind;
  pos: number; // 1-based en la CDS (para inserción: se inserta DESPUÉS de esta posición)
  alt?: string; // base nueva (sustitución) o bases insertadas
  length?: number; // nº de bases eliminadas
}

export type Consequence =
  | 'silenciosa (sinónima)'
  | 'de sentido erróneo (missense)'
  | 'sin sentido (nonsense)'
  | 'pérdida del codón stop (stop-loss)'
  | 'pérdida del codón de inicio'
  | 'desplazamiento del marco de lectura (frameshift)'
  | 'deleción en marco'
  | 'inserción en marco'
  | 'sin cambio';

export interface MutationResult {
  mutated: string;
  cNotation: string;
  pNotation: string;
  consequence: Consequence;
  refProtein: string;
  altProtein: string;
  firstChangedAA: number | null; // 1-based
  explanation: string;
}

const three = (a: string) => (a === '*' ? 'Ter' : AMINO_ACIDS[a]?.three ?? '?');

export function applyMutation(cds: string, m: MutationSpec): string {
  const i = m.pos - 1;
  if (m.kind === 'substitution') return cds.slice(0, i) + (m.alt ?? 'N') + cds.slice(i + 1);
  if (m.kind === 'insertion') return cds.slice(0, m.pos) + (m.alt ?? '') + cds.slice(m.pos);
  return cds.slice(0, i) + cds.slice(i + (m.length ?? 1));
}

function proteinWithStop(cds: string): string {
  const t = translate(dnaToRna(cds), 0);
  return t.protein + (t.stoppedAtStop ? '*' : '');
}

/**
 * @param offsetCodon nº de codones que preceden al fragmento en la CDS real (0 si empieza en el ATG),
 *                    solo afecta a la numeración c./p.
 */
export function analyzeMutation(cds: string, m: MutationSpec, offsetCodon = 0): MutationResult {
  const oN = offsetCodon * 3;
  const mutated = applyMutation(cds, m);
  const ref = proteinWithStop(cds);
  const alt = proteinWithStop(mutated);

  // Notación c.
  let c: string;
  if (m.kind === 'substitution') c = `c.${m.pos + oN}${cds[m.pos - 1]}>${m.alt}`;
  else if (m.kind === 'insertion') c = `c.${m.pos + oN}_${m.pos + oN + 1}ins${m.alt}`;
  else {
    const len = m.length ?? 1;
    const delSeq = cds.slice(m.pos - 1, m.pos - 1 + len);
    c = len === 1 ? `c.${m.pos + oN}del${delSeq}` : `c.${m.pos + oN}_${m.pos + oN + len - 1}del${delSeq}`;
  }

  let first: number | null = null;
  for (let i = 0; i < Math.max(ref.length, alt.length); i++) {
    if (ref[i] !== alt[i]) {
      first = i + 1;
      break;
    }
  }

  const A = (i: number) => i + offsetCodon; // numeración real del aminoácido
  const netChange = m.kind === 'insertion' ? (m.alt ?? '').length : m.kind === 'deletion' ? -(m.length ?? 1) : 0;
  let consequence: Consequence;
  let p: string;
  let explanation: string;

  if (first === null) {
    consequence = m.kind === 'substitution' ? 'silenciosa (sinónima)' : 'sin cambio';
    const aaPos = Math.ceil(m.pos / 3);
    p = m.kind === 'substitution' ? `p.(${three(ref[aaPos - 1])}${A(aaPos)}=)` : 'p.(=)';
    explanation = 'La proteína no cambia: el nuevo codón codifica el mismo aminoácido (redundancia del código genético).';
  } else if (offsetCodon === 0 && first === 1 && ref[0] === 'M' && alt[0] !== 'M') {
    consequence = 'pérdida del codón de inicio';
    p = 'p.(Met1?)';
    explanation = 'Se pierde el AUG iniciador; el efecto real depende de si existe un AUG alternativo (no predecible aquí).';
  } else if (netChange % 3 !== 0) {
    consequence = 'desplazamiento del marco de lectura (frameshift)';
    const newStopIdx = alt.indexOf('*');
    const fsLen = newStopIdx >= 0 ? newStopIdx - (first - 1) + 1 : null;
    p = `p.(${three(ref[first - 1])}${A(first)}${three(alt[first - 1] ?? '?')}fs${fsLen ? `Ter${fsLen}` : 'Ter?'})`;
    explanation = `Al ${netChange > 0 ? 'insertar' : 'eliminar'} ${Math.abs(netChange)} nucleótido(s) (no múltiplo de 3) cambian todos los codones posteriores. ${fsLen ? `Aparece un stop prematuro ${fsLen} codones después.` : 'No aparece un stop en la secuencia disponible.'}`;
  } else if (m.kind === 'substitution') {
    const r = ref[first - 1];
    const a = alt[first - 1];
    if (a === '*') {
      consequence = 'sin sentido (nonsense)';
      p = `p.(${three(r)}${A(first)}Ter)`;
      explanation = 'Se crea un codón de terminación prematuro: proteína truncada (y posible degradación del ARNm por NMD si el stop queda antes del último exón).';
    } else if (r === '*') {
      consequence = 'pérdida del codón stop (stop-loss)';
      p = `p.(Ter${A(first)}${three(a)}ext*?)`;
      explanation = 'El codón de terminación se convierte en un codón con sentido: la proteína se alarga hasta el siguiente stop.';
    } else {
      consequence = 'de sentido erróneo (missense)';
      p = `p.(${three(r)}${A(first)}${three(a)})`;
      const gr = AMINO_ACIDS[r]?.group;
      const ga = AMINO_ACIDS[a]?.group;
      explanation = `Cambia un aminoácido: ${AMINO_ACIDS[r]?.name} (${gr}) → ${AMINO_ACIDS[a]?.name} (${ga}). ${gr === ga ? 'Sustitución conservadora (mismo grupo químico).' : 'Sustitución no conservadora (cambia el grupo químico).'} El impacto funcional real depende de la posición en la proteína.`;
    }
  } else if (netChange < 0) {
    consequence = 'deleción en marco';
    const n = -netChange / 3;
    const cleanDeletion = alt.slice(first - 1) === ref.slice(first - 1 + n);
    if (cleanDeletion) {
      const delAAs = ref.slice(first - 1, first - 1 + n);
      p = n === 1 ? `p.(${three(delAAs[0])}${A(first)}del)` : `p.(${three(delAAs[0])}${A(first)}_${three(delAAs[n - 1])}${A(first + n - 1)}del)`;
      explanation = `Se eliminan ${-netChange} nucleótidos (múltiplo de 3): se pierde(n) ${n} aminoácido(s) sin alterar el marco de lectura. Observa que la deleción puede abarcar dos codones y aun así eliminar un único aminoácido (como F508del en CFTR).`;
    } else {
      p = `p.(${three(ref[first - 1])}${A(first)}_${three(ref[first - 1 + n] ?? '?')}${A(first + n)}delins${three(alt[first - 1] ?? '?')})`;
      explanation = `Deleción en marco de ${-netChange} nt que, además de eliminar ${n} aminoácido(s), modifica el codón en el punto de corte.`;
      if (alt.includes('*') && alt.indexOf('*') < ref.indexOf('*') - n) consequence = 'sin sentido (nonsense)';
    }
  } else {
    consequence = 'inserción en marco';
    p = `p.(${three(ref[first - 2] ?? '?')}${A(first - 1)}_${three(ref[first - 1] ?? '?')}${A(first)}ins${[...alt.slice(first - 1, first - 1 + netChange / 3)].map(three).join('')})`;
    explanation = `Se insertan ${netChange} nucleótidos (múltiplo de 3): se añaden ${netChange / 3} aminoácido(s) manteniendo el marco.`;
  }

  return { mutated, cNotation: c, pNotation: p, consequence, refProtein: ref, altProtein: alt, firstChangedAA: first, explanation };
}

/**
 * Fragmento DIDÁCTICO: primeros 11 codones de la CDS de HBB (β-globina) humana
 * (NM_000518): ATG GTG CAC CTG ACT CCT GAG GAG AAG TCT GCC → M V H L T P E E K S A.
 * La mutación de la anemia falciforme es c.20A>T (GAG→GTG), p.Glu7Val
 * (llamada clásicamente Glu6Val porque no se contaba la Met inicial).
 */
export const HBB_START = 'ATGGTGCATCTGACTCCTGAGGAGAAGTCTGCC';

/**
 * Fragmento DIDÁCTICO de la CDS de CFTR alrededor de F508 (codones 503–513):
 * AAA GAA AAT ATC ATC TTT GGT GTT TCC TAT GAT → K E N I I F G V S Y D.
 * F508del = c.1521_1523delCTT: elimina la última C del codón 507 (ATC) y TT del 508 (TTT);
 * queda ATT (Ile) y se pierde una Phe → p.Phe508del.
 */
export const CFTR_F508_REGION = { seq: 'AAAGAAAATATCATCTTTGGTGTTTCCTATGAT', offsetCodon: 502 };
