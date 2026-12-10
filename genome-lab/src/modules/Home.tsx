import { Link } from 'react-router-dom';
import { MODULES } from './registry';
import { useStore } from '../lib/store';
import { PageHead, Panel, Stat } from '../components/ui';
import { FLASHCARDS } from '../data/flashcards';

export default function Home() {
  const { visits, quizAttempts, cards, notes, experiments, cases } = useStore();
  const visited = MODULES.filter((m) => (visits[m.id] ?? 0) > 0).length;
  const avg = quizAttempts.length ? quizAttempts.reduce((s, a) => s + a.score20, 0) / quizAttempts.length : null;
  const due = FLASHCARDS.filter((f) => !cards[f.id] || cards[f.id].due <= Date.now()).length;
  const expCount = Object.values(experiments).reduce((a, b) => a + b, 0);
  return (
    <div>
      <PageHead kicker="Panel de laboratorio" title="GENOME LAB">
        Laboratorio educativo de genética humana y biología molecular aplicada a la medicina. Cada simulación usa algoritmos reales
        y declara explícitamente sus simplificaciones. Todo tu progreso se guarda en este dispositivo y funciona sin conexión.
      </PageHead>
      <div className="grid g4" style={{ marginBottom: 14 }}>
        <Stat label="Módulos explorados" value={`${visited}/${MODULES.length}`} />
        <Stat label="Experimentos realizados" value={expCount} />
        <Stat label="Promedio de evaluaciones" value={avg === null ? '—' : `${avg.toFixed(1)}/20`} sub={`${quizAttempts.length} evaluaciones · ${cases.length} casos`} />
        <Stat label="Flashcards pendientes hoy" value={due} sub={`${notes.length} notas en el cuaderno`} />
      </div>
      <div className="grid g4">
        {MODULES.map((m, i) => (
          <Link key={m.id} to={m.path} className="panel module-card" style={{ animationDelay: `${i * 40}ms` }}>
            <div className="row between">
              <span className="big">{m.icon}</span>
              <span className="chip">{visits[m.id] ? `${visits[m.id]} visitas` : 'Nuevo'}</span>
            </div>
            <h3>{m.title}</h3>
            <small>{m.description}</small>
          </Link>
        ))}
      </div>
      <Panel title="Cómo usar GENOME LAB" className="" >
        <div className="grid g3">
          <div><b>1. Explora</b><p className="muted">Gira y amplía los modelos 3D con los dedos: un dedo rota, dos dedos amplían y desplazan. Toca una estructura para ver su descripción.</p></div>
          <div><b>2. Experimenta</b><p className="muted">Introduce tus propias secuencias, cruzamientos o cebadores. Los resultados se calculan en el momento, sin datos inventados.</p></div>
          <div><b>3. Consolida</b><p className="muted">Resuelve casos clínicos, evaluaciones sobre 20 y repasa con flashcards espaciadas (algoritmo SM-2).</p></div>
        </div>
      </Panel>
    </div>
  );
}
