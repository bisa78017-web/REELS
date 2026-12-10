// Modelo cinemático discreto de UNA horquilla de replicación que avanza hacia la derecha.
// Hebra parental superior: 5'→3' de izquierda a derecha. Hebra inferior: 3'→5'.
// La hebra adelantada usa como molde la hebra inferior y crece 5'→3' hacia la horquilla.
// La hebra retrasada usa como molde la hebra superior y se sintetiza en fragmentos de Okazaki
// que crecen 5'→3' en sentido opuesto al avance de la horquilla.

export interface EnzymeSwitches {
  topoisomerase: boolean;
  helicase: boolean;
  primase: boolean;
  polymerase: boolean;
  primerRemoval: boolean; // ARNasa H + FEN1 (eucariotas) / actividad 5'→3' exonucleasa de la ADN pol I (bacterias)
  ligase: boolean;
}

export const ALL_ON: EnzymeSwitches = {
  topoisomerase: true, helicase: true, primase: true, polymerase: true, primerRemoval: true, ligase: true,
};

export interface ReplicationParams {
  length: number; // pb de la región simulada
  okazaki: number; // longitud de cada fragmento de Okazaki (nt) en el modelo
  primer: number; // longitud del cebador de ARN (nt)
  speed: number; // pb desenrollados por paso
  /** Superenrollamiento (vueltas) que detiene la horquilla si la topoisomerasa está inhibida: valor DIDÁCTICO. */
  supercoilLimit: number;
  enzymes: EnzymeSwitches;
}

export const DEFAULT_PARAMS: ReplicationParams = {
  length: 120, okazaki: 24, primer: 6, speed: 2, supercoilLimit: 3, enzymes: ALL_ON,
};

/** Estado de cada nucleótido de una hebra hija. */
export type NtState = 'none' | 'rna' | 'dna';

export interface FragmentState {
  k: number;
  from: number; // extremo izquierdo de la región de molde (incl.)
  to: number; // extremo derecho (excl.)
  primed: boolean;
  primerFrom: number;
  primerTo: number;
  synthesizedFrom: number; // extremo 3' del ADN sintetizado (avanza hacia la izquierda)
  complete: boolean; // llegó al fragmento anterior
  primerRemoved: boolean; // su ARN fue sustituido por ADN
  ligatedLeft: boolean; // mella con el fragmento de la izquierda sellada
}

export interface ReplicationState {
  t: number;
  unwound: number; // posición de la helicasa
  supercoils: number; // vueltas positivas acumuladas por delante de la horquilla (si no hay topoisomerasa)
  stalled: string | null;
  leading: NtState[];
  lagging: NtState[];
  fragments: FragmentState[];
  nicks: number[]; // posiciones (borde izquierdo) de mellas sin sellar en la retrasada
  activity: string[]; // descripción de lo que ocurre en este paso
  done: boolean;
}

const HELIX_BP_PER_TURN = 10.5;

export function maxSteps(p: ReplicationParams): number {
  const ticksUnwind = Math.ceil(p.length / p.speed);
  const ticksFrag = Math.ceil(p.okazaki / p.speed);
  return ticksUnwind + ticksFrag + Math.ceil(p.primer / p.speed) + 4;
}

export function replicationState(p: ReplicationParams, t: number): ReplicationState {
  const e = p.enzymes;
  const activity: string[] = [];
  const N = p.length;
  let stalled: string | null = null;

  // 1. Desenrollamiento
  let unwound = 0;
  let supercoils = 0;
  if (!e.helicase) {
    stalled = 'Sin helicasa la doble hélice no se abre: no hay moldes de hebra simple.';
  } else {
    const wanted = Math.min(N, t * p.speed);
    if (e.topoisomerase) {
      unwound = wanted;
    } else {
      const limitBp = Math.floor(p.supercoilLimit * HELIX_BP_PER_TURN);
      unwound = Math.min(wanted, limitBp);
      supercoils = unwound / HELIX_BP_PER_TURN;
      if (wanted > limitBp) stalled = 'Sin topoisomerasa se acumula superenrollamiento positivo delante de la horquilla y esta se detiene.';
    }
  }
  if (e.helicase && unwound > 0 && unwound < N && !stalled) activity.push(`Helicasa: rompe puentes de hidrógeno y abre la hélice (posición ${unwound}).`);
  if (e.topoisomerase && e.helicase && unwound > 0 && unwound < N) activity.push('Topoisomerasa: alivia el superenrollamiento por delante de la horquilla.');
  if (unwound > 0 && unwound < N) activity.push('Proteínas SSB/RPA: estabilizan el ADN monocatenario.');

  // 2. Hebra adelantada
  const leading: NtState[] = new Array(N).fill('none');
  const canStart = e.primase && unwound >= p.primer;
  if (canStart) {
    for (let i = 0; i < p.primer; i++) leading[i] = 'rna';
    if (e.polymerase) {
      const end = Math.max(p.primer, unwound);
      for (let i = p.primer; i < end; i++) leading[i] = 'dna';
      if (unwound < N && unwound > p.primer) activity.push('ADN polimerasa (ε en eucariotas): extiende la hebra adelantada de forma continua 5′→3′.');
    }
  }
  if (!e.primase && unwound > 0) activity.push('Sin primasa no hay cebador: ninguna ADN polimerasa puede iniciar la síntesis de novo.');

  // 3. Hebra retrasada
  const lagging: NtState[] = new Array(N).fill('none');
  const fragments: FragmentState[] = [];
  const nicks: number[] = [];
  const nFrag = Math.ceil(N / p.okazaki);
  const rate = p.speed;
  for (let k = 0; k < nFrag; k++) {
    const from = k * p.okazaki;
    const to = Math.min(N, (k + 1) * p.okazaki);
    const f: FragmentState = {
      k, from, to, primed: false, primerFrom: Math.max(from, to - p.primer), primerTo: to,
      synthesizedFrom: to, complete: false, primerRemoved: false, ligatedLeft: false,
    };
    // Se ceba cuando la horquilla ha expuesto todo el tramo (o al final del molde)
    const exposed = unwound >= to;
    if (e.primase && exposed) {
      f.primed = true;
      const tPrimed = to / p.speed; // momento en que se expuso el tramo
      const synthTicks = Math.max(0, t - tPrimed - 1);
      for (let i = f.primerFrom; i < f.primerTo; i++) lagging[i] = 'rna';
      if (e.polymerase) {
        const len = Math.min(f.primerFrom - from, Math.floor(synthTicks * rate));
        f.synthesizedFrom = f.primerFrom - len;
        for (let i = f.synthesizedFrom; i < f.primerFrom; i++) lagging[i] = 'dna';
        f.complete = f.synthesizedFrom <= from;
        if (!f.complete && len > 0) activity.push(`ADN polimerasa (δ en eucariotas): sintetiza el fragmento de Okazaki ${k + 1} hacia la izquierda.`);
        if (len === 0) activity.push(`Primasa: deposita un cebador de ARN para el fragmento de Okazaki ${k + 1}.`);
      }
    }
    fragments.push(f);
  }
  // Eliminación de cebadores: el ARN del fragmento k−1 se sustituye cuando el fragmento k lo alcanza.
  for (let k = 0; k < nFrag; k++) {
    const f = fragments[k];
    const right = fragments[k + 1];
    if (!f.primed) continue;
    const reached = right ? right.complete : false;
    if (reached && e.primerRemoval && e.polymerase) {
      f.primerRemoved = true;
      for (let i = f.primerFrom; i < f.primerTo; i++) lagging[i] = 'dna';
    }
    if (reached && !e.primerRemoval) activity.push(`El cebador del fragmento ${k + 1} no se elimina (sin ARNasa H/FEN1): queda ARN en la hebra retrasada.`);
  }
  // Bordes de la región: el cebador de la hebra adelantada (en el origen) y el del último fragmento
  // los sustituye, en una replicación bidireccional, la horquilla vecina que llega en sentido opuesto.
  const allComplete = fragments.length > 0 && fragments.every((f) => f.complete);
  let edgesFilled = false;
  if (allComplete && unwound >= N && e.primerRemoval && e.polymerase) {
    edgesFilled = true;
    const last = fragments[fragments.length - 1];
    last.primerRemoved = true;
    for (let i = last.primerFrom; i < last.primerTo; i++) lagging[i] = 'dna';
    for (let i = 0; i < p.primer; i++) if (leading[i] === 'rna') leading[i] = 'dna';
  }
  // Ligación: la mella entre fragmento k (izquierda) y k+1 (derecha) queda en la posición primerFrom de k... tras sustituir el cebador
  for (let k = 0; k < nFrag - 1; k++) {
    const left = fragments[k];
    const right = fragments[k + 1];
    if (!(left.primerRemoved && right.complete)) continue;
    const nickPos = left.primerFrom;
    if (e.ligase) {
      right.ligatedLeft = true;
    } else {
      nicks.push(nickPos);
    }
  }
  const pendingLig = fragments.some((f, k) => k > 0 && fragments[k - 1].primerRemoved && f.complete && !f.ligatedLeft);
  if (fragments.some((f) => f.ligatedLeft) && !fragments.slice(1).every((f) => f.ligatedLeft))
    activity.push('ADN ligasa: sella las mellas (enlace fosfodiéster) entre fragmentos de Okazaki contiguos.');
  if (!e.ligase && pendingLig) activity.push('Sin ligasa los fragmentos de Okazaki quedan separados por mellas.');

  const done =
    edgesFilled && leading.every((x) => x === 'dna') && lagging.every((x) => x === 'dna') &&
    fragments.slice(1).every((f) => f.ligatedLeft);
  if (edgesFilled && !done) activity.push('Los cebadores de los bordes se sustituyen gracias a la horquilla vecina (origen bidireccional).');
  if (done) activity.push('Replicación de la región completada: cada molécula hija conserva una hebra parental (replicación semiconservativa).');
  if (stalled) activity.unshift(stalled);

  return { t, unwound, supercoils, stalled, leading, lagging, fragments, nicks, activity: [...new Set(activity)], done };
}
