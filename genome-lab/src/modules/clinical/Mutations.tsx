import { useMemo, useState } from 'react';
import { Panel, Simplifications, Callout } from '../../components/ui';
import { analyzeMutation, HBB_START, CFTR_F508_REGION, type MutationKind, type MutationSpec } from '../../lib/mutations';
import { AMINO_ACIDS } from '../../lib/geneticCode';
import { clean } from '../../lib/dna';
import { useStore } from '../../lib/store';

const REFS = [
  { id: 'hbb', label: 'HBB (β-globina), codones 1–11', seq: HBB_START, offset: 0 },
  { id: 'cftr', label: 'CFTR, codones 503–513', seq: CFTR_F508_REGION.seq, offset: CFTR_F508_REGION.offsetCodon },
  { id: 'custom', label: 'Secuencia propia (CDS)', seq: 'ATGGCTTCAAAGGTTGAACGCTGGCTTTATCGTGATCCTGGTGGCTAA', offset: 0 },
];

export default function Mutations() {
  const [refId, setRefId] = useState('hbb');
  const [custom, setCustom] = useState(REFS[2].seq);
  const ref = REFS.find((r) => r.id === refId)!;
  const cds = refId === 'custom' ? clean(custom).replace(/U/g, 'T').replace(/[^ACGT]/g, '') : ref.seq;
  const [kind, setKind] = useState<MutationKind>('substitution');
  const [pos, setPos] = useState(20);
  const [alt, setAlt] = useState('T');
  const [ins, setIns] = useState('A');
  const [len, setLen] = useState(1);
  const log = useStore((s) => s.logExperiment);
  const p = Math.min(Math.max(1, pos), cds.length);
  const spec: MutationSpec = kind === 'substitution' ? { kind, pos: p, alt } : kind === 'insertion' ? { kind, pos: p, alt: clean(ins).replace(/[^ACGT]/g, '') || 'A' } : { kind, pos: p, length: Math.min(len, cds.length - p + 1) };
  const sameBase = kind === 'substitution' && cds[p - 1] === alt;
  const res = useMemo(() => (cds.length >= 3 && !sameBase ? analyzeMutation(cds, spec, ref.offset) : null), [cds, JSON.stringify(spec), ref.offset, sameBase]); // eslint-disable-line

  const preset = (r: string, s: MutationSpec) => {
    setRefId(r);
    setKind(s.kind);
    setPos(s.pos);
    if (s.kind === 'substitution') setAlt(s.alt!);
    if (s.kind === 'insertion') setIns(s.alt!);
    if (s.kind === 'deletion') setLen(s.length ?? 1);
    log('mutation');
  };

  const codons = cds.match(/.{1,3}/g) ?? [];
  return (
    <div className="split">
      <div className="col">
        <Panel title="Secuencia de referencia">
          <div className="row">
            {REFS.map((r) => <button key={r.id} className={`small ${refId === r.id ? 'on' : ''}`} onClick={() => setRefId(r.id)}>{r.label}</button>)}
          </div>
          {refId === 'custom' && <textarea style={{ marginTop: 8 }} value={custom} onChange={(e) => setCustom(e.target.value)} />}
          <div className="row" style={{ marginTop: 10, gap: 4 }}>
            {codons.map((c, i) => (
              <div key={i} style={{ textAlign: 'center', padding: '2px 4px', borderRadius: 6, background: Math.ceil(p / 3) === i + 1 ? 'rgba(79,209,255,0.18)' : 'transparent' }}>
                <div className="faint mono" style={{ fontSize: 10 }}>{i + 1 + ref.offset}</div>
                <div className="seq" style={{ fontSize: 13 }}>{[...c].map((b, j) => <span key={j} className={`b-${b}`} style={{ textDecoration: i * 3 + j + 1 === p ? 'underline' : 'none' }}>{b}</span>)}</div>
                <div className="mono" style={{ fontSize: 11 }}>{c.length === 3 ? AMINO_ACIDS[(res?.refProtein ?? '')[i] ?? '']?.three ?? '' : ''}</div>
              </div>
            ))}
          </div>
          <small className="faint">Numeración c. desde la A del ATG (= c.1){ref.offset ? `; el fragmento empieza en c.${ref.offset * 3 + 1}` : ''}.</small>
        </Panel>
        <Panel title="Introducir una mutación">
          <div className="col">
            <div className="row">
              {(['substitution', 'insertion', 'deletion'] as MutationKind[]).map((k) => (
                <button key={k} className={kind === k ? 'on' : ''} onClick={() => setKind(k)}>{k === 'substitution' ? 'Sustitución' : k === 'insertion' ? 'Inserción' : 'Deleción'}</button>
              ))}
            </div>
            <div className="grid g2">
              <label className="field">Posición en el fragmento (1–{cds.length})
                <input type="number" min={1} max={cds.length} value={pos} onChange={(e) => setPos(Number(e.target.value) || 1)} />
              </label>
              {kind === 'substitution' && (
                <label className="field">Base nueva (actual: {cds[p - 1]})
                  <select value={alt} onChange={(e) => setAlt(e.target.value)}>{'ACGT'.split('').map((b) => <option key={b}>{b}</option>)}</select>
                </label>
              )}
              {kind === 'insertion' && <label className="field">Bases insertadas (tras la posición)<input className="mono" value={ins} onChange={(e) => setIns(e.target.value.toUpperCase())} /></label>}
              {kind === 'deletion' && <label className="field">Nº de bases eliminadas<input type="number" min={1} max={30} value={len} onChange={(e) => setLen(Math.max(1, Number(e.target.value) || 1))} /></label>}
            </div>
            <div className="row">
              <span className="muted">Ejemplos:</span>
              <button className="small" onClick={() => preset('hbb', { kind: 'substitution', pos: 20, alt: 'T' })}>Anemia falciforme</button>
              <button className="small" onClick={() => preset('cftr', { kind: 'deletion', pos: 15, length: 3 })}>F508del</button>
              <button className="small" onClick={() => preset('hbb', { kind: 'substitution', pos: 25, alt: 'T' })}>Sin sentido</button>
              <button className="small" onClick={() => preset('hbb', { kind: 'deletion', pos: 10, length: 1 })}>Desplazamiento de marco</button>
              <button className="small" onClick={() => preset('hbb', { kind: 'substitution', pos: 21, alt: 'A' })}>Silenciosa</button>
            </div>
          </div>
        </Panel>
      </div>
      <div className="col">
        <Panel title="Resultado">
          {sameBase ? <Callout kind="info">La base elegida es igual a la de referencia: no hay mutación.</Callout> : !res ? <Callout kind="bad">Secuencia demasiado corta.</Callout> : (
            <div className="col">
              <div className="row"><span className="chip">{res.cNotation}</span><span className="chip">{res.pNotation}</span></div>
              <Callout kind={res.consequence.includes('silenciosa') ? 'ok' : 'bad'}><b>{res.consequence[0].toUpperCase() + res.consequence.slice(1)}.</b> {res.explanation}</Callout>
              <div>
                <small className="faint">Proteína de referencia</small>
                <div className="seq">{[...res.refProtein].map((a, i) => <span key={i} style={{ color: res.firstChangedAA && i + 1 >= res.firstChangedAA ? 'var(--warn)' : undefined }}>{a}</span>)}</div>
                <small className="faint">Proteína mutante</small>
                <div className="seq">{[...res.altProtein].map((a, i) => <span key={i} style={{ color: res.refProtein[i] !== a ? 'var(--bad)' : undefined }}>{a}</span>)}</div>
              </div>
              {refId === 'hbb' && kind === 'substitution' && p === 20 && alt === 'T' && <Callout kind="info">Esta es la variante de la HbS. En la nomenclatura clásica se llama Glu6Val porque la metionina inicial se elimina de la cadena madura.</Callout>}
            </div>
          )}
        </Panel>
        <Simplifications items={[
          'Nomenclatura tipo HGVS simplificada: no se aplica la regla de desplazamiento 3′ ni se describen duplicaciones o delins complejas.',
          'Solo se evalúa el efecto sobre la secuencia proteica; no se predicen efectos sobre el empalme, la estabilidad del ARNm (NMD) ni la función.',
          'Fragmentos de HBB y CFTR reducidos a pocos codones para la enseñanza; la proteína mostrada es parcial.',
        ]} />
      </div>
    </div>
  );
}
