import type { ModuleId } from '../lib/store';

export interface ModuleMeta {
  id: ModuleId;
  path: string;
  icon: string;
  title: string;
  short: string;
  description: string;
}

export const MODULES: ModuleMeta[] = [
  { id: 'atlas', path: '/atlas', icon: '🧬', title: 'Atlas molecular 3D', short: 'Atlas 3D', description: 'ADN, ARN, nucleótidos, pares de bases, cromatina y cromosomas en 3D interactivo.' },
  { id: 'herencia', path: '/herencia', icon: '🧮', title: 'Laboratorio de herencia', short: 'Herencia', description: 'Cuadros de Punnett, leyes de Mendel, ABO/Rh, herencia ligada al X, árboles genealógicos y Hardy-Weinberg.' },
  { id: 'adn-arn', path: '/adn-arn', icon: '🔬', title: 'Laboratorio de ADN y ARN', short: 'ADN y ARN', description: 'Construye secuencias, comprueba complementariedad, antiparalelismo, Chargaff y simula la desnaturalización.' },
  { id: 'replicacion', path: '/replicacion', icon: '🔁', title: 'Replicación del ADN', short: 'Replicación', description: 'Horquilla de replicación paso a paso: helicasa, primasa, polimerasas, ligasa, topoisomerasa y fragmentos de Okazaki.' },
  { id: 'expresion', path: '/expresion', icon: '🧫', title: 'Expresión génica', short: 'Expresión', description: 'Transcripción, procesamiento y empalme del ARN, traducción con codones y anticodones.' },
  { id: 'clinica', path: '/clinica', icon: '🩺', title: 'Genética clínica', short: 'Clínica', description: 'Cariotipo interactivo, no disyunción, mutaciones y enfermedades hereditarias.' },
  { id: 'biotec', path: '/biotecnologia', icon: '⚗️', title: 'Biotecnología', short: 'Biotecnología', description: 'PCR, electroforesis en gel, secuenciación de Sanger y edición con CRISPR-Cas9.' },
  { id: 'aprendizaje', path: '/aprendizaje', icon: '🎓', title: 'Aprendizaje académico', short: 'Aprendizaje', description: 'Casos médicos, evaluaciones sobre 20, flashcards con repetición espaciada, cuaderno y progreso.' },
];
