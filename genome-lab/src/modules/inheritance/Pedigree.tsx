import { useMemo, useState } from 'react';
import { Panel, Simplifications, Callout, Slider } from '../../components/ui';
import { analyzeAll, examplePedigree, validatePedigree, MODE_LABEL, type Person, type Sex, type Status } from '../../lib/pedigree';
import { useStore } from '../../lib/store';

interface Couple { a: string; b: string }

function couplesFrom(people: Person[]): Couple[] {
  const set = new Map<string, Couple>();
  for (const p of people) if (p.motherId && p.fatherId) set.set(`${p.motherId}|${p.fatherId}`, { a: p.motherId, b: p.fatherId });
  return [...set.values()];
}

const SX = 120;
const SY = 120;

export default function Pedigree() {
  const [people, setPeople] = useState<Person[]>(() => examplePedigree('AR'));
  const [extraCouples, setExtraCouples] = useState<Couple[]>([]);
  const [sel, setSel] = useState<string | null>(null);
  const [logQ, setLogQ] = useState(-2);
  const q = Math.pow(10, logQ);
  const log = useStore((s) => s.logExperiment);

  const couples = useMemo(() => {
    const c = couplesFrom(people);
    for (const e of extraCouples) if (!c.some((x) => (x.a === e.a && x.b === e.b) || (x.a === e.b && x.b === e.a))) c.push(e);
    return c.filter((c2) => people.some((p) => p.id === c2.a) && people.some((p) => p.id === c2.b));
  }, [people, extraCouples]);

  // Disposición: por generación, ordenado por x
  const layout = useMemo(() => {
    const pos = new Map<string, { x: number; y: number }>();
    const gens = [...new Set(people.map((p) => p.generation))].sort((a, b) => a - b);
    for (const g of gens) {
      const row = people.filter((p) => p.generation === g).sort((a, b) => a.x - b.x);
      row.forEach((p, i) => pos.set(p.id, { x: 70 + i * SX, y: 60 + (g - 1) * SY }));
    }
    return pos;
  }, [people]);
  const width = Math.max(500, ...[...layout.values()].map((p) => p.x + 80));
  const height = Math.max(300, ...[...layout.values()].map((p) => p.y + 80));

  const errors = validatePedigree(people);
  const results = useMemo(() => (errors.length ? [] : analyzeAll(people, q)), [people, q, errors.length]);
  const selected = people.find((p) => p.id === sel) ?? null;

  const update = (id: string, patch: Partial<Person>) => setPeople((ps) => ps.map((p) => (p.id === id ? { ...p, ...patch } : p)));
  const nextId = () => `n${Date.now().toString(36)}${Math.floor(Math.random() * 1000)}`;
  const renumber = (ps: Person[]) => {
    const roman = ['I', 'II', 'III', 'IV', 'V', 'VI'];
    const gens = [...new Set(ps.map((p) => p.generation))].sort((a, b) => a - b);
    const out = ps.map((p) => ({ ...p }));
    gens.forEach((g) => {
      out.filter((p) => p.generation === g).sort((a, b) => a.x - b.x).forEach((p, i) => (p.name = `${roman[g - 1] ?? g}-${i + 1}`));
    });
    return out;
  };

  const addPartner = () => {
    if (!selected) return;
    const np: Person = { id: nextId(), name: '?', sex: selected.sex === 'F' ? 'M' : 'F', status: 'unaffected', generation: selected.generation, x: selected.x + 0.5 };
    setPeople((ps) => renumber([...ps, np]));
    setExtraCouples((c) => [...c, { a: selected.sex === 'F' ? selected.id : np.id, b: selected.sex === 'F' ? np.id : selected.id }]);
    setSel(np.id);
    log('pedigree');
  };
  const partnersOf = (id: string) => couples.filter((c) => c.a === id || c.b === id).map((c) => (c.a === id ? c.b : c.a));
  const [partnerChoice, setPartnerChoice] = useState<string>('');
  const addChild = (sex: Sex) => {
    if (!selected) return;
    const partners = partnersOf(selected.id);
    const pid = partnerChoice && partners.includes(partnerChoice) ? partnerChoice : partners[0];
    if (!pid) return;
    const partner = people.find((p) => p.id === pid)!;
    const mother = selected.sex === 'F' ? selected : partner;
    const father = selected.sex === 'M' ? selected : partner;
    const sibs = people.filter((p) => p.motherId === mother.id && p.fatherId === father.id);
    const np: Person = {
      id: nextId(), name: '?', sex, status: 'unknown', generation: selected.generation + 1,
      x: (mother.x + father.x) / 2 + sibs.length * 0.3 - 0.15, motherId: mother.id, fatherId: father.id,
    };
    setPeople((ps) => renumber([...ps, np]));
    setSel(np.id);
    log('pedigree');
  };
  const addParents = () => {
    if (!selected || selected.motherId) return;
    if (selected.generation === 1) {
      // desplazar todo una generación hacia abajo
      setPeople((ps) => ps.map((p) => ({ ...p, generation: p.generation + 1 })));
    }
    const g = selected.generation === 1 ? 1 : selected.generation - 1;
    const m: Person = { id: nextId(), name: '?', sex: 'F', status: 'unaffected', generation: g, x: selected.x - 0.2 };
    const f: Person = { id: nextId() + 'f', name: '?', sex: 'M', status: 'unaffected', generation: g, x: selected.x + 0.2 };
    setPeople((ps) => renumber([...ps.map((p) => (p.id === selected.id ? { ...p, motherId: m.id, fatherId: f.id } : p)), m, f]));
  };
  const remove = () => {
    if (!selected) return;
    const hasKids = people.some((p) => p.motherId === selected.id || p.fatherId === selected.id);
    if (hasKids) return;
    setPeople((ps) => renumber(ps.filter((p) => p.id !== selected.id)));
    setSel(null);
  };

  const symbol = (p: Person) => {
    const pos = layout.get(p.id)!;
    const fill = p.status === 'affected' ? '#4fd1ff' : p.status === 'unknown' ? 'url(#unk)' : '#0b1222';
    const stroke = sel === p.id ? '#ffc857' : '#cfe0ff';
    const sw = sel === p.id ? 3.5 : 2;
    const r = 20;
    return (
      <g key={p.id} onClick={() => setSel(p.id)} style={{ cursor: 'pointer' }}>
        {p.sex === 'M' ? (
          <rect x={pos.x - r} y={pos.y - r} width={2 * r} height={2 * r} fill={fill} stroke={stroke} strokeWidth={sw} rx={2} />
        ) : (
          <circle cx={pos.x} cy={pos.y} r={r} fill={fill} stroke={stroke} strokeWidth={sw} />
        )}
        {p.proband && <path d={`M ${pos.x - 40} ${pos.y + 34} L ${pos.x - 24} ${pos.y + 20}`} stroke="#ffc857" strokeWidth={2.5} markerEnd="url(#arr)" />}
        <text x={pos.x} y={pos.y + 40} textAnchor="middle" fill="#95a3c3" fontSize={12}>{p.name}</text>
      </g>
    );
  };

  return (
    <div className="split">
      <div className="col">
        <Panel title="Pedigrí" right={
          <div className="row">
            <button className="small" onClick={() => { setPeople(examplePedigree('AR')); setExtraCouples([]); setSel(null); }}>Ejemplo AR</button>
            <button className="small" onClick={() => { setPeople(examplePedigree('XLR')); setExtraCouples([]); setSel(null); }}>Ejemplo ligado al X</button>
            <button className="small" onClick={() => { setPeople(examplePedigree('AD')); setExtraCouples([]); setSel(null); }}>Ejemplo AD</button>
          </div>
        }>
          <div className="scroll-x" style={{ background: 'rgba(5,10,20,0.5)', borderRadius: 12 }}>
            <svg width={width} height={height} role="img" aria-label="Árbol genealógico">
              <defs>
                <pattern id="unk" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <rect width="8" height="8" fill="#0b1222" />
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#65739a" strokeWidth="3" />
                </pattern>
                <marker id="arr" markerWidth="8" markerHeight="8" refX="4" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#ffc857" /></marker>
              </defs>
              {couples.map((c) => {
                const A = layout.get(c.a);
                const B = layout.get(c.b);
                if (!A || !B) return null;
                const kids = people.filter((p) => (p.motherId === c.a && p.fatherId === c.b) || (p.motherId === c.b && p.fatherId === c.a));
                const midX = (A.x + B.x) / 2;
                const y = A.y;
                const kidPos = kids.map((k) => layout.get(k.id)!).filter(Boolean);
                const sibY = y + SY / 2;
                return (
                  <g key={`${c.a}-${c.b}`} stroke="#8aa0c8" strokeWidth={2} fill="none">
                    <line x1={Math.min(A.x, B.x) + 20} y1={y} x2={Math.max(A.x, B.x) - 20} y2={y} />
                    {kidPos.length > 0 && (
                      <>
                        <line x1={midX} y1={y} x2={midX} y2={sibY} />
                        <line x1={Math.min(midX, ...kidPos.map((k) => k.x))} y1={sibY} x2={Math.max(midX, ...kidPos.map((k) => k.x))} y2={sibY} />
                        {kidPos.map((k, i) => <line key={i} x1={k.x} y1={sibY} x2={k.x} y2={k.y - 20} />)}
                      </>
                    )}
                  </g>
                );
              })}
              {people.map(symbol)}
            </svg>
          </div>
          <div className="legend" style={{ marginTop: 8 }}>
            <span><i style={{ background: '#4fd1ff' }} />Afectado</span>
            <span><i style={{ background: '#0b1222', border: '1px solid #cfe0ff' }} />Sano</span>
            <span><i style={{ background: 'repeating-linear-gradient(45deg,#0b1222 0 3px,#65739a 3px 6px)' }} />Fenotipo desconocido (riesgo a calcular)</span>
            <span>□ varón · ○ mujer</span>
          </div>
        </Panel>
        <Panel title={selected ? `Editar ${selected.name}` : 'Editar'}>
          {!selected ? <small>Toca un símbolo del pedigrí para editarlo.</small> : (
            <div className="col">
              <div className="row">
                <span className="muted">Fenotipo:</span>
                {(['affected', 'unaffected', 'unknown'] as Status[]).map((s) => (
                  <button key={s} className={`small ${selected.status === s ? 'on' : ''}`} onClick={() => { update(selected.id, { status: s }); log('pedigree'); }}>
                    {s === 'affected' ? 'Afectado/a' : s === 'unaffected' ? 'Sano/a' : 'Desconocido'}
                  </button>
                ))}
              </div>
              <div className="row">
                <span className="muted">Sexo:</span>
                {(['F', 'M'] as Sex[]).map((s) => (
                  <button key={s} className={`small ${selected.sex === s ? 'on' : ''}`} disabled={people.some((p) => p.motherId === selected.id || p.fatherId === selected.id)} onClick={() => update(selected.id, { sex: s })}>
                    {s === 'F' ? 'Mujer' : 'Varón'}
                  </button>
                ))}
              </div>
              <div className="row">
                <button className="small" onClick={addPartner}>+ Pareja</button>
                {partnersOf(selected.id).length > 1 && (
                  <select style={{ width: 140, minHeight: 34 }} value={partnerChoice} onChange={(e) => setPartnerChoice(e.target.value)}>
                    {partnersOf(selected.id).map((pid) => <option key={pid} value={pid}>con {people.find((p) => p.id === pid)?.name}</option>)}
                  </select>
                )}
                <button className="small" disabled={!partnersOf(selected.id).length} onClick={() => addChild('F')}>+ Hija</button>
                <button className="small" disabled={!partnersOf(selected.id).length} onClick={() => addChild('M')}>+ Hijo</button>
                <button className="small" disabled={!!selected.motherId} onClick={addParents}>+ Padres</button>
                <button className="small danger" disabled={people.some((p) => p.motherId === selected.id || p.fatherId === selected.id)} onClick={remove}>Eliminar</button>
              </div>
            </div>
          )}
        </Panel>
      </div>
      <div className="col">
        <Panel title="Modos de herencia compatibles">
          <Slider label="Frecuencia del alelo en la población (q)" min={-5} max={-0.5} step={0.25} value={logQ} onChange={setLogQ} format={(v) => Math.pow(10, v).toExponential(1)} />
          {errors.length > 0 ? (
            <Callout kind="bad">{errors.map((e) => <div key={e}>{e}</div>)}</Callout>
          ) : (
            <table className="data">
              <thead><tr><th>Modo</th><th>¿Compatible?</th><th title="Mínimo de fundadores portadores">Fund. portadores</th></tr></thead>
              <tbody>
                {results.map(({ analysis }) => (
                  <tr key={analysis.mode}>
                    <td>{MODE_LABEL[analysis.mode]}</td>
                    <td>{analysis.consistent ? <span className="chip ok">Sí</span> : <span className="chip bad" title={analysis.reason}>No</span>}</td>
                    <td className="mono">{analysis.minFounderCarriers ?? '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {results.filter((r) => !r.analysis.consistent && r.analysis.reason).slice(0, 3).map((r) => (
            <small key={r.analysis.mode} className="faint" style={{ display: 'block', marginTop: 4 }}>✗ {MODE_LABEL[r.analysis.mode]}: {r.analysis.reason}</small>
          ))}
          <small className="faint" style={{ display: 'block', marginTop: 6 }}>Cuantos menos fundadores portadores requiere un modo, más parsimonioso es (para alelos raros).</small>
        </Panel>
        {selected && results.length > 0 && (
          <Panel title={`Riesgos para ${selected.name}`}>
            <table className="data">
              <thead><tr><th>Modo</th><th>P(afectado)</th><th>P(portador sano)</th></tr></thead>
              <tbody>
                {results.filter((r) => r.analysis.consistent).map(({ risk }) => (
                  <tr key={risk.mode}>
                    <td>{MODE_LABEL[risk.mode]}</td>
                    <td className="mono">{(risk.perPerson[selected.id].pAffected * 100).toFixed(2)} %</td>
                    <td className="mono">{(risk.perPerson[selected.id].pCarrier * 100).toFixed(2)} %</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <small className="faint">Probabilidades posteriores exactas, condicionadas a los fenotipos de todo el pedigrí (enumeración de genotipos).</small>
          </Panel>
        )}
        <Simplifications items={[
          'Penetrancia completa, sin fenocopias, mutaciones de novo ni mosaicismo germinal.',
          'Fundadores en equilibrio de Hardy-Weinberg con la frecuencia alélica elegida; sin consanguinidad salvo la dibujada.',
          'Herencia mitocondrial con homoplasmia (en la realidad la heteroplasmia produce expresión variable).',
          'En la herencia dominante ligada al X se asume la misma penetrancia en ambos sexos.',
        ]} />
      </div>
    </div>
  );
}
