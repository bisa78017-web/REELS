import { useState } from 'react';
import { PageHead, Tabs, useModuleVisit } from '../../components/ui';
import Cases from './Cases';
import Quiz from './Quiz';
import Flashcards from './Flashcards';
import Notebook from './Notebook';
import Progress from './Progress';

type Tab = 'cases' | 'quiz' | 'cards' | 'notes' | 'progress';

export default function Learning() {
  useModuleVisit('aprendizaje');
  const [tab, setTab] = useState<Tab>('cases');
  return (
    <div>
      <PageHead kicker="Módulo 8" title="Aprendizaje académico">
        Casos clínicos razonados, evaluaciones calificadas sobre 20, flashcards con repetición espaciada (algoritmo SM-2), un cuaderno de observaciones y el seguimiento de tu progreso. Todo se guarda en este dispositivo.
      </PageHead>
      <Tabs<Tab> value={tab} onChange={setTab} tabs={[
        { id: 'cases', label: 'Casos clínicos' },
        { id: 'quiz', label: 'Evaluaciones /20' },
        { id: 'cards', label: 'Flashcards' },
        { id: 'notes', label: 'Cuaderno' },
        { id: 'progress', label: 'Progreso' },
      ]} />
      {tab === 'cases' && <Cases />}
      {tab === 'quiz' && <Quiz />}
      {tab === 'cards' && <Flashcards />}
      {tab === 'notes' && <Notebook />}
      {tab === 'progress' && <Progress />}
    </div>
  );
}
