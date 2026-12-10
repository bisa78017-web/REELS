import { useState } from 'react';
import { Link } from 'react-router-dom';
import { PageHead, Panel, Tabs, useModuleVisit } from '../../components/ui';
import { DISEASES } from '../../data/diseases';
import Karyotype from './Karyotype';
import Nondisjunction from './Nondisjunction';
import Mutations from './Mutations';

type Tab = 'karyo' | 'ndj' | 'mut' | 'dis';

export default function Clinical() {
  useModuleVisit('clinica');
  const [tab, setTab] = useState<Tab>('karyo');
  return (
    <div>
      <PageHead kicker="Módulo 6" title="Genética clínica">
        Cariotipo interactivo con nomenclatura ISCN, simulador de no disyunción meiótica, analizador de mutaciones y fichas de enfermedades hereditarias.
      </PageHead>
      <Tabs<Tab> value={tab} onChange={setTab} tabs={[
        { id: 'karyo', label: 'Cariotipo interactivo' },
        { id: 'ndj', label: 'No disyunción' },
        { id: 'mut', label: 'Mutaciones' },
        { id: 'dis', label: 'Enfermedades hereditarias' },
      ]} />
      {tab === 'karyo' && <Karyotype />}
      {tab === 'ndj' && <Nondisjunction />}
      {tab === 'mut' && <Mutations />}
      {tab === 'dis' && <Diseases />}
    </div>
  );
}

function Diseases() {
  const [cat, setCat] = useState<string>('Todas');
  const [sel, setSel] = useState(DISEASES[0].id);
  const [q, setQ] = useState('');
  const cats = ['Todas', ...new Set(DISEASES.map((d) => d.category))];
  const list = DISEASES.filter((d) => (cat === 'Todas' || d.category === cat) && (d.name + (d.gene ?? '')).toLowerCase().includes(q.toLowerCase()));
  const d = DISEASES.find((x) => x.id === sel)!;
  return (
    <div className="split-r">
      <Panel title="Catálogo">
        <input placeholder="Buscar enfermedad o gen…" value={q} onChange={(e) => setQ(e.target.value)} />
        <div className="row" style={{ margin: '8px 0', gap: 6 }}>
          {cats.map((c) => <button key={c} className={`small ${cat === c ? 'on' : ''}`} onClick={() => setCat(c)}>{c}</button>)}
        </div>
        <div className="col" style={{ gap: 6 }}>
          {list.map((x) => (
            <button key={x.id} className={sel === x.id ? 'on' : ''} style={{ justifyContent: 'space-between' }} onClick={() => setSel(x.id)}>
              <span>{x.name}</span><span className="faint mono" style={{ fontSize: 12 }}>{x.gene ?? x.karyotype}</span>
            </button>
          ))}
        </div>
      </Panel>
      <Panel title={d.name} right={<span className="chip">{d.category}</span>}>
        <div className="col">
          <div className="row">
            {d.gene && <span className="chip ok">Gen {d.gene}</span>}
            {d.locus && <span className="chip">Locus {d.locus}</span>}
            {d.karyotype && <span className="chip">{d.karyotype}</span>}
          </div>
          <p><b>Herencia:</b> {d.inheritance}</p>
          <p><b>Frecuencia aproximada:</b> {d.frequency}</p>
          <p><b>Mecanismo:</b> {d.mechanism}</p>
          <div className="grid g3">
            <div><b>Clínica</b><ul>{d.clinical.map((c) => <li key={c}>{c}</li>)}</ul></div>
            <div><b>Diagnóstico</b><ul>{d.diagnosis.map((c) => <li key={c}>{c}</li>)}</ul></div>
            <div><b>Manejo</b><ul>{d.management.map((c) => <li key={c}>{c}</li>)}</ul></div>
          </div>
          <div className="callout info"><b>Clave:</b> {d.keyFact}</div>
          <div className="row">
            {d.category === 'Cromosómica' && <span className="muted">Practica en las pestañas «Cariotipo» y «No disyunción».</span>}
            {['cf', 'sickle'].includes(d.id) && <span className="muted">Analiza la variante en la pestaña «Mutaciones».</span>}
            {d.category !== 'Cromosómica' && <Link to="/herencia" className="btn small">Calcular riesgos en el Laboratorio de herencia →</Link>}
          </div>
          <small className="faint">Contenido educativo: las cifras son aproximadas y varían entre poblaciones. No sustituye la valoración clínica ni el asesoramiento genético.</small>
        </div>
      </Panel>
    </div>
  );
}
