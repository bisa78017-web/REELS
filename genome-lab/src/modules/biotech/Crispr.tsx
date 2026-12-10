import { useMemo, useState } from 'react';
import { Panel, Simplifications, Callout, Slider } from '../../components/ui';
import { findGuides, offTargets, nhejOutcome, hdrOutcome } from '../../lib/biotech';
import { clean, dnaToRna } from '../../lib/dna';
import { translate } from '../../lib/geneticCode';
import { useStore } from '../../lib/store';
import { CRISPR_TARGET, offTargetGenome } from './samples';

function protein(seq: string) {
  const s = dnaToRna(seq);
  const i = s.indexOf('AUG');
  if (i < 0) return { p: '', stop: false };
  const t = translate(s, i);
  return { p: t.protein, stop: t.stoppedAtStop };
}

export default function Crispr() {
  const [raw, setRaw] = useState(CRISPR_TARGET);
  const seq = clean(raw).replace(/[^ACGT]/g, '');
  const guides = useMemo(() => findGuides(seq), [seq]);
  const [gi, setGi] = useState(0);
  const g = guides[Math.min(gi, guides.length - 1)];
  const [repair, setRepair] = useState<'nhej' | 'hdr'>('nhej');
  const [indel, setIndel] = useState(-1);
  const [insert, setInsert] = useState('TAG');
  const log = useStore((s) => s.logExperiment);
  const genome = useMemo(() => (g ? offTargetGenome(g.protospacer) : ''), [g]);
  const ots = useMemo(() => (g ? offTargets(genome, g.protospacer, 3) : []), [g, genome]);

  const edited = useMemo(() => {
    if (!g) return null;
    if (repair === 'nhej') return { ok: true as const, result: nhejOutcome(seq, g.cutSite, indel) };
    const L = seq.slice(Math.max(0, g.cutSite - 15), g.cutSite);
    const R = seq.slice(g.cutSite, g.cutSite + 15);
    return hdrOutcome(seq, L, clean(insert).replace(/[^ACGT]/g, ''), R);
  }, [g, seq, repair, indel, insert]);
  const before = protein(seq);
  const after = edited?.ok ? protein(edited.result) : null;

  if (!g) {
    return (
      <Panel title="CRISPR-Cas9">
        <textarea value={raw} onChange={(e) => setRaw(e.target.value)} />
        <Callout kind="bad">No hay ningún PAM NGG con 20 nt delante en la secuencia.</Callout>
      </Panel>
    );
  }

  const hlP: [number, number] = g.strand === '+' ? [g.cutSite - 17, g.cutSite + 3] : [g.pamPos + 3, g.pamPos + 23];
  const hlPam: [number, number] = [g.pamPos, g.pamPos + 3];

  return (
    <div className="split">
      <div className="col">
        <Panel title="Secuencia diana (hebra superior 5′→3′)">
          <textarea value={raw} onChange={(e) => { setRaw(e.target.value); setGi(0); }} />
          <div className="seq" style={{ marginTop: 8 }}>
            {[...seq].map((c, i) => {
              const inP = i >= hlP[0] && i < hlP[1];
              const inPam = i >= hlPam[0] && i < hlPam[1];
              return (
                <span key={i} className={`b-${c}`} style={{ background: inPam ? 'rgba(255,200,87,0.35)' : inP ? 'rgba(79,209,255,0.22)' : undefined, borderLeft: i === g.cutSite ? '2px solid #ff6b81' : undefined }}>{c}</span>
              );
            })}
          </div>
          <div className="legend">
            <span><i style={{ background: 'rgba(79,209,255,0.5)' }} />Protoespaciador (20 nt)</span>
            <span><i style={{ background: 'rgba(255,200,87,0.6)' }} />PAM (NGG)</span>
            <span><i style={{ background: '#ff6b81' }} />Corte romo de Cas9</span>
          </div>
        </Panel>
        <Panel title={`Guías candidatas (${guides.length})`}>
          <div className="scroll-x" style={{ maxHeight: 260, overflowY: 'auto' }}>
            <table className="data">
              <thead><tr><th></th><th>Hebra</th><th>Protoespaciador 5′→3′</th><th>PAM</th><th>GC</th><th>Corte</th><th>Avisos</th></tr></thead>
              <tbody>
                {guides.map((x, i) => (
                  <tr key={i} onClick={() => { setGi(i); log('crispr-guide'); }} style={{ cursor: 'pointer', background: i === gi ? 'rgba(79,209,255,0.12)' : undefined }}>
                    <td>{i === gi ? '●' : ''}</td><td>{x.strand}</td><td className="mono">{x.protospacer}</td><td className="mono">{x.pam}</td>
                    <td>{(x.gc * 100).toFixed(0)} %</td><td className="mono">{x.cutSite}</td>
                    <td>{x.polyT ? <span className="chip warn">TTTT</span> : ''}{x.gc < 0.4 || x.gc > 0.7 ? <span className="chip warn">GC</span> : ''}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <small className="faint">El ARN guía lleva la secuencia del protoespaciador (con U). TTTT termina la transcripción desde el promotor U6. Se suele preferir GC ≈ 40–70 %.</small>
        </Panel>
      </div>
      <div className="col">
        <Panel title="Búsqueda de sitios fuera de diana (≤ 3 desapareamientos + NGG)">
          <table className="data">
            <thead><tr><th>Desapareamientos</th><th>Posición</th><th>Hebra</th></tr></thead>
            <tbody>{ots.map((o, i) => <tr key={i}><td>{o.mismatches}</td><td className="mono">{o.pos}</td><td>{o.strand}</td></tr>)}</tbody>
          </table>
          {ots.length === 0 ? <small>Sin coincidencias.</small> : <small className="faint">En un «genoma» didáctico de 6 kb con una copia casi idéntica plantada. Los desapareamientos cercanos al PAM (región semilla) toleran peor el corte que los distales.</small>}
        </Panel>
        <Panel title="Reparación de la rotura de doble cadena">
          <div className="row">
            <button className={repair === 'nhej' ? 'on' : ''} onClick={() => { setRepair('nhej'); log('crispr-repair'); }}>NHEJ (unión de extremos)</button>
            <button className={repair === 'hdr' ? 'on' : ''} onClick={() => { setRepair('hdr'); log('crispr-repair'); }}>HDR (plantilla donante)</button>
          </div>
          {repair === 'nhej' ? (
            <>
              <Slider label="Indel introducido en el corte" min={-10} max={10} value={indel} onChange={setIndel} format={(v) => (v === 0 ? 'sin cambio' : v > 0 ? `+${v} nt` : `${v} nt`)} />
              <small className="faint">La NHEJ es propensa a errores: suele dejar pequeñas inserciones o deleciones. Si el indel no es múltiplo de 3 en una CDS, desplaza el marco (gen inactivado, «knockout»).</small>
            </>
          ) : (
            <>
              <label className="field">Secuencia a insertar en el corte<input className="mono" value={insert} onChange={(e) => setInsert(e.target.value.toUpperCase())} /></label>
              <small className="faint">La HDR usa una plantilla con brazos de homología para introducir cambios precisos. Es mucho menos eficiente que la NHEJ y actúa sobre todo en las fases S/G2.</small>
            </>
          )}
        </Panel>
        <Panel title="Efecto sobre la proteína">
          {edited?.ok === false ? <Callout kind="bad">{edited.message}</Callout> : (
            <div className="col">
              <small className="faint">Antes: {before.p.length} aa{before.stop ? '' : ' (sin stop)'}</small>
              <div className="mono" style={{ wordBreak: 'break-all' }}>{before.p || '—'}</div>
              <small className="faint">Después: {after?.p.length ?? 0} aa{after?.stop ? '' : ' (sin stop)'}</small>
              <div className="mono" style={{ wordBreak: 'break-all' }}>{after?.p || '—'}</div>
              <Callout kind={after && after.p === before.p ? 'ok' : 'bad'}>
                {repair === 'nhej'
                  ? indel === 0 ? 'Sin indel no hay cambio (la célula puede volver a cortar).' : indel % 3 !== 0 ? 'Desplazamiento del marco de lectura: proteína alterada → probable gen inactivado (knockout).' : `Deleción/inserción en marco de ${Math.abs(indel) / 3} codón(es): la proteína cambia pero mantiene el marco.`
                  : after && after.p !== before.p ? 'Edición dirigida: la plantilla introdujo el cambio previsto (knock-in).' : 'La plantilla no modifica la proteína resultante.'}
              </Callout>
            </div>
          )}
        </Panel>
        <Simplifications items={[
          'Solo SpCas9 con PAM NGG y corte romo 3 nt 5′ del PAM; otras nucleasas (Cas12a, variantes de PAM) no se incluyen.',
          'La búsqueda fuera de diana usa coincidencia de secuencia con ≤ 3 desapareamientos; los algoritmos reales ponderan la posición (semilla) y predicen eficiencia.',
          'NHEJ y HDR modeladas de forma determinista: en la célula el resultado es una mezcla de eventos con eficiencias variables.',
          'No se representan bulges (desapareamientos por inserción/deleción) en la hibridación del ARN guía.',
        ]} />
      </div>
    </div>
  );
}
