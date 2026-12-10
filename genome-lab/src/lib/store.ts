// Estado persistente local (localStorage). Todo el progreso queda en el dispositivo.
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { newCard, review as srsReview, type CardState } from './srs';

export type ModuleId = 'atlas' | 'herencia' | 'adn-arn' | 'replicacion' | 'expresion' | 'clinica' | 'biotec' | 'aprendizaje';

export interface QuizAttempt {
  quizId: string;
  date: number;
  correct: number;
  total: number;
  score20: number;
}

export interface Note {
  id: string;
  title: string;
  body: string;
  module: ModuleId | 'general';
  created: number;
  updated: number;
  tags: string[];
}

export interface CaseRecord {
  caseId: string;
  date: number;
  correct: number;
  total: number;
}

interface State {
  visits: Partial<Record<ModuleId, number>>;
  experiments: Record<string, number>; // contador de experimentos realizados por clave
  quizAttempts: QuizAttempt[];
  cases: CaseRecord[];
  cards: Record<string, CardState>;
  notes: Note[];
  settings: { reducedMotion: boolean; highContrast: boolean };
  visit: (m: ModuleId) => void;
  logExperiment: (key: string) => void;
  addQuizAttempt: (a: QuizAttempt) => void;
  addCase: (c: CaseRecord) => void;
  reviewCard: (id: string, q: number) => void;
  ensureCards: (ids: string[]) => void;
  saveNote: (n: Note) => void;
  deleteNote: (id: string) => void;
  setSetting: (k: keyof State['settings'], v: boolean) => void;
  importData: (json: string) => void;
  resetAll: () => void;
}

const initial = {
  visits: {},
  experiments: {},
  quizAttempts: [],
  cases: [],
  cards: {},
  notes: [],
  settings: { reducedMotion: false, highContrast: false },
};

export const useStore = create<State>()(
  persist(
    (set) => ({
      ...initial,
      visit: (m) => set((s) => ({ visits: { ...s.visits, [m]: (s.visits[m] ?? 0) + 1 } })),
      logExperiment: (key) => set((s) => ({ experiments: { ...s.experiments, [key]: (s.experiments[key] ?? 0) + 1 } })),
      addQuizAttempt: (a) => set((s) => ({ quizAttempts: [...s.quizAttempts, a] })),
      addCase: (c) => set((s) => ({ cases: [...s.cases, c] })),
      reviewCard: (id, q) => set((s) => ({ cards: { ...s.cards, [id]: srsReview(s.cards[id] ?? newCard(id), q) } })),
      ensureCards: (ids) =>
        set((s) => {
          const missing = ids.filter((id) => !s.cards[id]);
          if (!missing.length) return {};
          const cards = { ...s.cards };
          for (const id of missing) cards[id] = newCard(id);
          return { cards };
        }),
      saveNote: (n) => set((s) => ({ notes: s.notes.some((x) => x.id === n.id) ? s.notes.map((x) => (x.id === n.id ? n : x)) : [n, ...s.notes] })),
      deleteNote: (id) => set((s) => ({ notes: s.notes.filter((n) => n.id !== id) })),
      setSetting: (k, v) => set((s) => ({ settings: { ...s.settings, [k]: v } })),
      importData: (json) => {
        const data = JSON.parse(json);
        if (!data || typeof data !== 'object' || !('state' in data)) throw new Error('Archivo de copia de seguridad no válido.');
        set({ ...initial, ...data.state });
      },
      resetAll: () => set({ ...initial }),
    }),
    { name: 'genome-lab-v1', storage: createJSONStorage(() => localStorage), version: 1 },
  ),
);

export function exportData(): string {
  const raw = localStorage.getItem('genome-lab-v1') ?? '{}';
  return raw;
}
