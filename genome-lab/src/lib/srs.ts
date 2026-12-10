// Repetición espaciada: algoritmo SM-2 (Wozniak, SuperMemo 2).
export interface CardState {
  id: string;
  ease: number; // factor de facilidad (EF), mínimo 1,3
  interval: number; // días
  reps: number; // repeticiones correctas consecutivas
  due: number; // marca de tiempo (ms) de la próxima revisión
  lapses: number;
  lastReviewed?: number;
}

export const DAY = 86_400_000;

export function newCard(id: string, now = Date.now()): CardState {
  return { id, ease: 2.5, interval: 0, reps: 0, due: now, lapses: 0 };
}

/** @param q calidad de la respuesta 0–5 (0 = olvido total, 5 = respuesta perfecta) */
export function review(c: CardState, q: number, now = Date.now()): CardState {
  const quality = Math.max(0, Math.min(5, Math.round(q)));
  let { ease, interval, reps, lapses } = c;
  if (quality < 3) {
    reps = 0;
    interval = 1;
    lapses += 1;
  } else {
    if (reps === 0) interval = 1;
    else if (reps === 1) interval = 6;
    else interval = Math.round(interval * ease);
    reps += 1;
  }
  ease = Math.max(1.3, ease + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  return { ...c, ease, interval, reps, lapses, due: now + interval * DAY, lastReviewed: now };
}

/** Escala vigesimal: nota sobre 20 con redondeo a 2 decimales. */
export function scoreOver20(correct: number, total: number): number {
  if (total === 0) return 0;
  return Math.round((20 * correct * 100) / total) / 100;
}

export function gradeLabel(n: number): string {
  if (n >= 18) return 'Sobresaliente';
  if (n >= 14) return 'Muy bueno';
  if (n >= 11) return 'Aprobado';
  return 'Desaprobado';
}
