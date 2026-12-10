import { useState } from 'react';
import { Panel, Callout, Stat } from '../../components/ui';
import { QUIZZES } from '../../data/quizzes';
import { scoreOver20, gradeLabel } from '../../lib/srs';
import { useStore } from '../../lib/store';

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function Quiz() {
  const [id, setId] = useState(QUIZZES[0].id);
  const quiz = QUIZZES.find((q) => q.id === id)!;
  const [order, setOrder] = useState(() => quiz.questions.map((_, i) => i));
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [responses, setResponses] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);
  const addQuizAttempt = useStore((s) => s.addQuizAttempt);

  const questions = order.map((idx) => quiz.questions[idx]);
  const q = questions[i];

  const start = (newId?: string) => {
    const qz = newId ? QUIZZES.find((x) => x.id === newId)! : quiz;
    if (newId) setId(newId);
    setOrder(shuffle(qz.questions.map((_, k) => k)));
    setI(0);
    setPicked(null);
    setResponses({});
    setDone(false);
  };

  const confirm = () => {
    if (picked === null) return;
    setResponses((r) => ({ ...r, [i]: picked }));
  };
  const next = () => {
    if (i + 1 >= questions.length) {
      const correct = questions.filter((qq, k) => responses[k] === qq.answer).length;
      addQuizAttempt({ quizId: quiz.id, date: Date.now(), correct, total: questions.length, score20: scoreOver20(correct, questions.length) });
      setDone(true);
    } else {
      setI(i + 1);
      setPicked(responses[i + 1] ?? null);
    }
  };

  const correct = questions.filter((qq, k) => responses[k] === qq.answer).length;
  const score = scoreOver20(correct, questions.length);

  const allAttempts = useStore((s) => s.quizAttempts).filter((a) => a.quizId === quiz.id);
  const best = allAttempts.length ? Math.max(...allAttempts.map((a) => a.score20)) : null;

  return (
    <div className="split-r">
      <Panel title="Evaluaciones">
        <div className="col" style={{ gap: 6 }}>
          {QUIZZES.map((x) => (
            <button key={x.id} className={id === x.id ? 'on' : ''} style={{ justifyContent: 'space-between' }} onClick={() => start(x.id)}>
              <span style={{ textAlign: 'left' }}>{x.title}</span>
              <span className="faint" style={{ fontSize: 11 }}>{x.questions.length} preg.</span>
            </button>
          ))}
        </div>
        {best !== null && <Callout kind="info">Mejor nota en «{quiz.title}»: {best.toFixed(2)}/20</Callout>}
      </Panel>
      <Panel title={quiz.title}>
        {!done ? (
          <div className="col">
            <div className="progress"><div style={{ width: `${(i / questions.length) * 100}%` }} /></div>
            <small className="faint">Pregunta {i + 1} de {questions.length} · tema: {quiz.topic}</small>
            <h3>{q.q}</h3>
            <div className="col" style={{ gap: 8 }}>
              {q.options.map((o, k) => {
                const resolved = responses[i] !== undefined;
                const cls = resolved ? (k === q.answer ? 'on' : k === responses[i] ? 'danger' : '') : picked === k ? 'on' : '';
                return (
                  <button key={k} className={cls} style={{ justifyContent: 'flex-start', textAlign: 'left' }} disabled={resolved} onClick={() => setPicked(k)}>
                    <span style={{ opacity: 0.6, marginRight: 6 }}>{String.fromCharCode(65 + k)}.</span>{o}
                  </button>
                );
              })}
            </div>
            {responses[i] !== undefined ? (
              <>
                <Callout kind={responses[i] === q.answer ? 'ok' : 'bad'}>{responses[i] === q.answer ? '✓ Correcto. ' : '✗ Incorrecto. '}{q.explanation}</Callout>
                <button className="primary" onClick={next} style={{ alignSelf: 'flex-start' }}>{i + 1 >= questions.length ? 'Ver resultado' : 'Siguiente →'}</button>
              </>
            ) : (
              <button className="primary" disabled={picked === null} onClick={confirm} style={{ alignSelf: 'flex-start' }}>Responder</button>
            )}
          </div>
        ) : (
          <div className="col">
            <div className="grid g3">
              <Stat label="Nota" value={`${score.toFixed(2)}/20`} sub={gradeLabel(score)} />
              <Stat label="Aciertos" value={`${correct}/${questions.length}`} />
              <Stat label="Porcentaje" value={`${Math.round((correct / questions.length) * 100)} %`} />
            </div>
            <Callout kind={score >= 11 ? 'ok' : 'bad'}>{score >= 11 ? '¡Aprobado! Revisa las preguntas falladas para consolidar.' : 'Por debajo del aprobado (11/20). Repasa el tema y las flashcards relacionadas.'}</Callout>
            <div className="col" style={{ gap: 6 }}>
              {questions.map((qq, k) => (
                <div key={k} className="row" style={{ gap: 8, alignItems: 'flex-start' }}>
                  <span className={`chip ${responses[k] === qq.answer ? 'ok' : 'bad'}`}>{k + 1}</span>
                  <small style={{ flex: 1 }}>{qq.q} <b>{qq.options[qq.answer]}</b></small>
                </div>
              ))}
            </div>
            <button className="primary" onClick={() => start()} style={{ alignSelf: 'flex-start' }}>Repetir (preguntas barajadas)</button>
          </div>
        )}
      </Panel>
    </div>
  );
}
