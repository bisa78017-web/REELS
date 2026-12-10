import { useEffect, useMemo, useState } from 'react';
import { Panel, Callout, Stat } from '../../components/ui';
import { FLASHCARDS } from '../../data/flashcards';
import { useStore } from '../../lib/store';
import { DAY } from '../../lib/srs';

const GRADES = [
  { q: 0, label: 'Otra vez', color: 'var(--bad)', hint: 'No la recordaba' },
  { q: 3, label: 'Difícil', color: 'var(--warn)', hint: 'Con esfuerzo' },
  { q: 4, label: 'Bien', color: 'var(--accent)', hint: 'Con una pausa' },
  { q: 5, label: 'Fácil', color: 'var(--ok)', hint: 'Al instante' },
];

export default function Flashcards() {
  const { cards, ensureCards, reviewCard } = useStore();
  const [topic, setTopic] = useState('Todos');
  const topics = useMemo(() => ['Todos', ...new Set(FLASHCARDS.map((f) => f.topic))], []);
  useEffect(() => {
    ensureCards(FLASHCARDS.map((f) => f.id));
  }, [ensureCards]);

  const pool = FLASHCARDS.filter((f) => topic === 'Todos' || f.topic === topic);
  const now = Date.now();
  const due = pool.filter((f) => !cards[f.id] || cards[f.id].due <= now);
  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);
  const card = due[Math.min(idx, Math.max(0, due.length - 1))];

  const grade = (q: number) => {
    if (!card) return;
    reviewCard(card.id, q);
    setFlipped(false);
    setIdx(0);
  };

  const studied = pool.filter((f) => cards[f.id]?.reps > 0).length;
  const matured = pool.filter((f) => cards[f.id] && cards[f.id].interval >= 21).length;

  return (
    <div className="split-r">
      <div className="col">
        <Panel title="Mazos">
          <div className="col" style={{ gap: 6 }}>
            {topics.map((t) => {
              const n = FLASHCARDS.filter((f) => t === 'Todos' || f.topic === t);
              const d = n.filter((f) => !cards[f.id] || cards[f.id].due <= now).length;
              return (
                <button key={t} className={topic === t ? 'on' : ''} style={{ justifyContent: 'space-between' }} onClick={() => { setTopic(t); setIdx(0); setFlipped(false); }}>
                  <span>{t}</span><span className={`chip ${d ? 'warn' : 'ok'}`} style={{ fontSize: 11 }}>{d} hoy</span>
                </button>
              );
            })}
          </div>
        </Panel>
        <Panel title="Estado del mazo">
          <div className="grid g2">
            <Stat label="Tarjetas" value={pool.length} />
            <Stat label="Pendientes hoy" value={due.length} />
            <Stat label="Estudiadas" value={studied} />
            <Stat label="Consolidadas (≥21 d)" value={matured} />
          </div>
          <Callout kind="info">Repetición espaciada (SM-2): las tarjetas que recuerdas bien se espacian cada vez más; las que fallas vuelven a aparecer pronto.</Callout>
        </Panel>
      </div>
      <Panel title={`Repaso — ${topic}`}>
        {due.length === 0 ? (
          <Callout kind="ok">No hay tarjetas pendientes en este mazo. La próxima revisión programada es {nextDue(pool, cards)}.</Callout>
        ) : card ? (
          <div className="col">
            <small className="faint">{due.length} pendiente(s) · tema: {card.topic}</small>
            <div className={`card-flip ${flipped ? 'flipped' : ''}`} onClick={() => setFlipped((f) => !f)}>
              <div className="card-inner">
                <div className="card-face">
                  <small className="faint" style={{ position: 'absolute', top: 14 }}>Pregunta — toca para ver la respuesta</small>
                  <div>{card.front}</div>
                </div>
                <div className="card-face back">
                  <small className="faint" style={{ position: 'absolute', top: 14 }}>Respuesta</small>
                  <div style={{ fontSize: 15 }}>{card.back}</div>
                </div>
              </div>
            </div>
            {flipped ? (
              <div className="col">
                <small className="faint">¿Cómo te fue?</small>
                <div className="grid g4">
                  {GRADES.map((g) => (
                    <button key={g.q} onClick={() => grade(g.q)} style={{ borderColor: g.color, flexDirection: 'column', gap: 2, minHeight: 56 }}>
                      <b style={{ color: g.color }}>{g.label}</b>
                      <small className="faint" style={{ fontSize: 10 }}>{nextInterval(card.id, g.q, cards)}</small>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <button className="primary" onClick={() => setFlipped(true)}>Mostrar respuesta</button>
            )}
          </div>
        ) : null}
      </Panel>
    </div>
  );
}

function nextInterval(id: string, q: number, cards: ReturnType<typeof useStore.getState>['cards']): string {
  const c = cards[id];
  if (!c) return q < 3 ? '1 d' : q === 3 ? '1 d' : '1 d';
  if (q < 3) return '1 d';
  let interval: number;
  if (c.reps === 0) interval = 1;
  else if (c.reps === 1) interval = 6;
  else interval = Math.round(c.interval * c.ease);
  return interval >= 30 ? `${Math.round(interval / 30)} mes(es)` : `${interval} d`;
}

function nextDue(pool: typeof FLASHCARDS, cards: ReturnType<typeof useStore.getState>['cards']): string {
  const times = pool.map((f) => cards[f.id]?.due).filter((x): x is number => !!x);
  if (!times.length) return 'ahora';
  const min = Math.min(...times);
  const days = Math.ceil((min - Date.now()) / DAY);
  return days <= 0 ? 'ahora' : days === 1 ? 'mañana' : `en ${days} días`;
}
