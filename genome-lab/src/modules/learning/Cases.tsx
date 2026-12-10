import { useState } from 'react';
import { Panel, Callout } from '../../components/ui';
import { CASES } from '../../data/cases';
import { useStore } from '../../lib/store';

export default function Cases() {
  const [id, setId] = useState(CASES[0].id);
  const c = CASES.find((x) => x.id === id)!;
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<number | null>(null);
  const [answers, setAnswers] = useState<boolean[]>([]);
  const [done, setDone] = useState(false);
  const addCase = useStore((s) => s.addCase);

  const reset = (newId?: string) => {
    if (newId) setId(newId);
    setStep(0);
    setPicked(null);
    setAnswers([]);
    setDone(false);
  };
  const current = c.steps[step];
  const confirm = () => {
    if (picked === null) return;
    const correct = picked === current.answer;
    const na = [...answers, correct];
    setAnswers(na);
    if (step + 1 >= c.steps.length) {
      setDone(true);
      addCase({ caseId: c.id, date: Date.now(), correct: na.filter(Boolean).length, total: c.steps.length });
    }
  };
  const next = () => {
    setStep((s) => s + 1);
    setPicked(null);
  };
  const answered = answers.length > step;

  return (
    <div className="split-r">
      <Panel title="Casos disponibles">
        <div className="col" style={{ gap: 6 }}>
          {CASES.map((x) => (
            <button key={x.id} className={id === x.id ? 'on' : ''} style={{ textAlign: 'left', justifyContent: 'flex-start', flexDirection: 'column', alignItems: 'flex-start', gap: 2, padding: '10px 12px' }} onClick={() => reset(x.id)}>
              <b style={{ fontSize: 13 }}>{x.title}</b>
              <span className="row" style={{ gap: 4 }}>{x.tags.map((t) => <span key={t} className="chip" style={{ fontSize: 10 }}>{t}</span>)}</span>
            </button>
          ))}
        </div>
      </Panel>
      <div className="col">
        <Panel title={c.title}>
          <Callout kind="info">{c.vignette}</Callout>
          <div className="row" style={{ margin: '10px 0' }}>
            {c.steps.map((_, i) => (
              <span key={i} className="chip" style={{ background: i < step || (i === step && answered) ? (answers[i] ? 'rgba(61,220,151,0.2)' : 'rgba(255,107,129,0.2)') : undefined }}>Pregunta {i + 1}</span>
            ))}
          </div>
          {!done ? (
            <div className="col">
              <h3>Paso {step + 1}. {current.prompt}</h3>
              <div className="col" style={{ gap: 8 }}>
                {current.options.map((o, i) => {
                  const show = answered;
                  const kind = show ? (i === current.answer ? 'on' : i === picked ? 'danger' : '') : picked === i ? 'on' : '';
                  return (
                    <button key={i} className={kind} style={{ justifyContent: 'flex-start', textAlign: 'left' }} disabled={answered} onClick={() => setPicked(i)}>
                      {show && i === current.answer ? '✓ ' : show && i === picked ? '✗ ' : ''}{o}
                    </button>
                  );
                })}
              </div>
              {answered ? (
                <>
                  <Callout kind={answers[step] ? 'ok' : 'bad'}>{current.explanation}</Callout>
                  <button className="primary" onClick={next} style={{ alignSelf: 'flex-start' }}>{step + 1 >= c.steps.length ? 'Finalizar' : 'Siguiente pregunta →'}</button>
                </>
              ) : (
                <button className="primary" disabled={picked === null} onClick={confirm} style={{ alignSelf: 'flex-start' }}>Responder</button>
              )}
            </div>
          ) : (
            <div className="col">
              <Callout kind={answers.filter(Boolean).length === c.steps.length ? 'ok' : 'info'}>
                Has acertado {answers.filter(Boolean).length} de {c.steps.length} pasos.
              </Callout>
              <Callout kind="info"><b>Conclusión:</b> {c.takeaway}</Callout>
              <button onClick={() => reset()} style={{ alignSelf: 'flex-start' }}>Repetir caso</button>
            </div>
          )}
        </Panel>
      </div>
    </div>
  );
}
