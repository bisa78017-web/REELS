import { useRef } from 'react';
import { Panel, Callout, Stat } from '../../components/ui';
import { useStore, exportData } from '../../lib/store';
import { MODULES } from '../registry';
import { FLASHCARDS } from '../../data/flashcards';
import { QUIZZES } from '../../data/quizzes';
import { CASES } from '../../data/cases';

export default function Progress() {
  const store = useStore();
  const { visits, quizAttempts, cases, cards, experiments, settings, setSetting, importData, resetAll } = store;
  const fileRef = useRef<HTMLInputElement>(null);

  const doExport = () => {
    const blob = new Blob([exportData()], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `genome-lab-progreso-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };
  const doImport = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        importData(String(reader.result));
        alert('Progreso importado correctamente.');
      } catch (e) {
        alert('No se pudo importar: ' + (e as Error).message);
      }
    };
    reader.readAsText(file);
  };

  const avg = quizAttempts.length ? quizAttempts.reduce((s, a) => s + a.score20, 0) / quizAttempts.length : null;
  const studied = FLASHCARDS.filter((f) => cards[f.id]?.reps > 0).length;
  const matured = FLASHCARDS.filter((f) => cards[f.id] && cards[f.id].interval >= 21).length;
  const totalExp = Object.values(experiments).reduce((a, b) => a + b, 0);

  // Historial de notas por quiz
  const byQuiz = QUIZZES.map((q) => {
    const att = quizAttempts.filter((a) => a.quizId === q.id);
    return { title: q.title, attempts: att.length, best: att.length ? Math.max(...att.map((a) => a.score20)) : null, last: att.length ? att[att.length - 1].score20 : null };
  });
  const casesDone = new Set(cases.map((c) => c.caseId)).size;

  return (
    <div className="col">
      <div className="grid g4">
        <Stat label="Módulos explorados" value={`${MODULES.filter((m) => visits[m.id]).length}/${MODULES.length}`} />
        <Stat label="Experimentos" value={totalExp} />
        <Stat label="Promedio de evaluaciones" value={avg === null ? '—' : `${avg.toFixed(1)}/20`} />
        <Stat label="Flashcards consolidadas" value={`${matured}/${FLASHCARDS.length}`} />
      </div>
      <div className="split">
        <div className="col">
          <Panel title="Uso por módulo">
            <div className="col" style={{ gap: 10 }}>
              {MODULES.map((m) => {
                const v = visits[m.id] ?? 0;
                const maxV = Math.max(1, ...MODULES.map((x) => visits[x.id] ?? 0));
                return (
                  <div key={m.id}>
                    <div className="row between"><small>{m.icon} {m.title}</small><small className="mono faint">{v}</small></div>
                    <div className="progress"><div style={{ width: `${(v / maxV) * 100}%` }} /></div>
                  </div>
                );
              })}
            </div>
          </Panel>
          <Panel title="Evaluaciones por tema">
            <table className="data">
              <thead><tr><th>Evaluación</th><th>Intentos</th><th>Última</th><th>Mejor</th></tr></thead>
              <tbody>
                {byQuiz.map((q) => (
                  <tr key={q.title}><td>{q.title}</td><td>{q.attempts}</td><td className="mono">{q.last === null ? '—' : q.last.toFixed(1)}</td><td className="mono">{q.best === null ? '—' : q.best.toFixed(1)}</td></tr>
                ))}
              </tbody>
            </table>
            <small className="faint">{casesDone}/{CASES.length} casos clínicos completados · {quizAttempts.length} evaluaciones realizadas · {studied} flashcards en estudio.</small>
          </Panel>
        </div>
        <div className="col">
          <Panel title="Datos y copia de seguridad">
            <Callout kind="info">Todo tu progreso se guarda únicamente en este dispositivo (almacenamiento local del navegador). Exporta una copia para no perderlo o pasarlo a otro dispositivo.</Callout>
            <div className="row">
              <button className="primary" onClick={doExport}>⬇ Exportar progreso (.json)</button>
              <button onClick={() => fileRef.current?.click()}>⬆ Importar progreso</button>
              <input ref={fileRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => e.target.files?.[0] && doImport(e.target.files[0])} />
            </div>
            <hr />
            <button className="danger" onClick={() => { if (confirm('¿Seguro que quieres borrar TODO el progreso? Esta acción no se puede deshacer.')) resetAll(); }}>Borrar todo el progreso</button>
          </Panel>
          <Panel title="Accesibilidad y preferencias">
            <label className="toggle"><input type="checkbox" checked={settings.reducedMotion} onChange={(e) => setSetting('reducedMotion', e.target.checked)} /><span>Reducir animaciones (desactiva la rotación automática y las transiciones)</span></label>
            <label className="toggle"><input type="checkbox" checked={settings.highContrast} onChange={(e) => setSetting('highContrast', e.target.checked)} /><span>Alto contraste</span></label>
            <small className="faint">Los modelos 3D siguen siendo manipulables con el dedo aunque desactives las animaciones.</small>
          </Panel>
        </div>
      </div>
    </div>
  );
}
