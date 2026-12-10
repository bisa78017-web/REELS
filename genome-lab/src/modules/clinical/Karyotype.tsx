import { useMemo, useState } from 'react';
import { Panel, Simplifications, Callout } from '../../components/ui';
import { CHROMOSOMES, CHR_BY_ID, iscn, diagnose, normalCounts, type ChrId, type KaryotypeCounts } from '../../lib/karyotype';
import { seededRng } from '../../lib/dna';
import { useStore } from '../../lib/store';
import { ChromosomeGlyph, glyphHeight } from './ChromosomeGlyph';

const SCENARIOS: { id: string; label: string; make: () => KaryotypeCounts }[] = [
  { id: 'nf', label: 'Caso A', make: () => normalCounts('F') },
  { id: 'nm', label: 'Caso B', make: () => normalCounts('M') },
  { id: 't21', label: 'Caso C', make: () => ({ ...normalCounts('M'), '21': 3 }) },
  { id: 't18', label: 'Caso D', make: () => ({ ...normalCounts('F'), '18': 3 }) },
  { id: 't13', label: 'Caso E', make: () => ({ ...normalCounts('M'), '13': 3 }) },
  { id: 'turner', label: 'Caso F', make: () => ({ ...normalCounts('F'), X: 1 }) },
  { id: 'kline', label: 'Caso G', make: () => ({ ...normalCounts('M'), X: 2 }) },
  { id: 'xxx', label: 'Caso H', make: () => ({ ...normalCounts('F'), X: 3 }) },
  { id: 't21f', label: 'Caso I', make: () => ({ ...normalCounts('F'), '21': 3 }) },
];

interface Piece { uid: string; id: ChrId; x: number; y: number; rot: number }
const SLOTS: ChrId[] = CHROMOSOMES.map((c) => c.id);
const ORDERED_ROWS: ChrId[][] = [['1', '2', '3', '4', '5'], ['6', '7', '8', '9', '10', '11', '12'], ['13', '14', '15', '16', '17', '18'], ['19', '20', '21', '22', 'X', 'Y']];

export default function Karyotype() {
  const [scenario, setScenario] = useState(SCENARIOS[2].id);
  const [seed, setSeed] = useState(7);
  const counts = useMemo(() => SCENARIOS.find((s) => s.id === scenario)!.make(), [scenario]);
  const pieces = useMemo<Piece[]>(() => {
    const rng = seededRng(seed + scenario.length * 31);
    const out: Piece[] = [];
    for (const c of CHROMOSOMES) for (let k = 0; k < counts[c.id]; k++) out.push({ uid: `${c.id}-${k}`, id: c.id, x: 30 + rng() * 520, y: 30 + rng() * 260, rot: rng() * 160 - 80 });
    return out;
  }, [counts, seed, scenario]);
  const [placed, setPlaced] = useState<Record<string, ChrId>>({});
  const [pick, setPick] = useState<string | null>(null);
  const [answer, setAnswer] = useState('');
  const [checked, setChecked] = useState(false);
  const log = useStore((s) => s.logExperiment);
  const reset = (sc?: string) => {
    if (sc) setScenario(sc);
    setPlaced({});
    setPick(null);
    setAnswer('');
    setChecked(false);
    setSeed(Math.floor(Math.random() * 1000));
  };
  const unplaced = pieces.filter((p) => !placed[p.uid]);
  const correctPlacements = pieces.filter((p) => placed[p.uid] === p.id).length;
  const allPlaced = unplaced.length === 0;
  const truth = iscn(counts);
  const norm = (s: string) => s.replace(/\s+/g, '').toUpperCase();
  const iscnOK = norm(answer) === norm(truth);
  const autoSort = () => {
    const p: Record<string, ChrId> = {};
    pieces.forEach((x) => (p[x.uid] = x.id));
    setPlaced(p);
    log('karyotype-auto');
  };
  const placeIn = (slot: ChrId) => {
    if (!pick) return;
    setPlaced((pl) => ({ ...pl, [pick]: slot }));
    setPick(null);
    log('karyotype');
  };

  return (
    <div className="split">
      <div className="col">
        <Panel title="1. Metafase (toca un cromosoma)" right={
          <div className="row">
            <select value={scenario} onChange={(e) => reset(e.target.value)} style={{ width: 150, minHeight: 36 }}>
              {SCENARIOS.map((s) => <option key={s.id} value={s.id}>{s.label}</option>)}
            </select>
            <button className="small" onClick={() => reset()}>Nueva metafase</button>
          </div>
        }>
          <svg viewBox="0 0 600 340" width="100%" style={{ background: 'radial-gradient(circle,#1a2846,#0a1222)', borderRadius: 12 }} aria-label="Metafase">
            {unplaced.map((p) => (
              <g key={p.uid} onClick={() => setPick(p.uid)} style={{ cursor: 'pointer' }}>
                <rect x={p.x - 10} y={p.y - 10} width={36} height={glyphHeight(CHR_BY_ID[p.id], 0.38) + 20} fill="transparent" />
                <ChromosomeGlyph info={CHR_BY_ID[p.id]} x={p.x} y={p.y} scale={0.38} rotate={p.rot} color={pick === p.uid ? '#ffc857' : '#b9c7e6'} selected={pick === p.uid} />
              </g>
            ))}
            {unplaced.length === 0 && <text x={300} y={170} textAnchor="middle" fill="#95a3c3">Todos los cromosomas están colocados</text>}
          </svg>
          <div className="row" style={{ marginTop: 8 }}>
            <span className="muted">{pick ? 'Ahora toca su casilla en el cariograma →' : `${unplaced.length} cromosomas por colocar`}</span>
            <button className="small" onClick={autoSort}>Ordenar automáticamente</button>
            <button className="small" onClick={() => setPlaced({})}>Deshacer todo</button>
          </div>
        </Panel>
        <Panel title="2. Cariograma">
          <div className="col">
            {ORDERED_ROWS.map((row, r) => (
              <div key={r} className="row" style={{ gap: 6, alignItems: 'flex-end' }}>
                {row.map((slot) => {
                  const here = pieces.filter((p) => placed[p.uid] === slot);
                  const info = CHR_BY_ID[slot];
                  const H = glyphHeight(CHR_BY_ID['1'], 0.32) + 18;
                  return (
                    <div key={slot} onClick={() => placeIn(slot)} style={{ cursor: pick ? 'pointer' : 'default', border: `1px dashed ${pick ? 'var(--accent)' : 'var(--line)'}`, borderRadius: 8, padding: '4px 4px 0', minWidth: 52, textAlign: 'center' }}>
                      <svg width={Math.max(46, here.length * 18 + 6)} height={H}>
                        {here.map((p, i) => (
                          <g key={p.uid} onClick={(e) => { e.stopPropagation(); setPlaced((pl) => { const n = { ...pl }; delete n[p.uid]; return n; }); }} style={{ cursor: 'pointer' }}>
                            <ChromosomeGlyph info={CHR_BY_ID[p.id]} x={4 + i * 18} y={H - glyphHeight(CHR_BY_ID[p.id], 0.32) - 4} scale={0.32} color={checked ? (p.id === slot ? '#3ddc97' : '#ff6b81') : '#b9c7e6'} />
                          </g>
                        ))}
                      </svg>
                      <div className="mono" style={{ fontSize: 12, color: here.length !== 2 && here.length > 0 && info.id !== 'X' && info.id !== 'Y' ? 'var(--warn)' : 'var(--muted)' }}>{slot}</div>
                    </div>
                  );
                })}
              </div>
            ))}
          </div>
          <small className="faint">Toca un cromosoma ya colocado para devolverlo a la metafase. Usa el tamaño y la posición del centrómero (grupos de Denver A–G).</small>
        </Panel>
      </div>
      <div className="col">
        <Panel title="3. Informe citogenético">
          <label className="field">Fórmula ISCN (p. ej. 46,XY)
            <input className="mono" value={answer} onChange={(e) => { setAnswer(e.target.value); setChecked(false); }} placeholder="47,XX,+21" />
          </label>
          <div className="row" style={{ marginTop: 8 }}>
            <button className="primary" disabled={!allPlaced} onClick={() => { setChecked(true); log('karyotype-check'); }}>Comprobar</button>
            {!allPlaced && <small className="muted">Coloca todos los cromosomas para comprobar.</small>}
          </div>
          {checked && (
            <div className="col" style={{ marginTop: 10 }}>
              <Callout kind={correctPlacements === pieces.length ? 'ok' : 'bad'}>Emparejamiento: {correctPlacements}/{pieces.length} cromosomas en su casilla correcta.</Callout>
              <Callout kind={iscnOK ? 'ok' : 'bad'}>{iscnOK ? 'Fórmula correcta.' : `Fórmula esperada: ${truth}`}</Callout>
              <Callout kind="info"><b>Interpretación:</b> {diagnose(counts).name}{diagnose(counts).detail ? ` ${diagnose(counts).detail}` : ''}</Callout>
            </div>
          )}
        </Panel>
        <Panel title="Claves de identificación">
          <table className="data">
            <tbody>
              <tr><td>A (1–3)</td><td>Grandes; 1 y 3 metacéntricos, 2 submetacéntrico</td></tr>
              <tr><td>B (4–5)</td><td>Grandes submetacéntricos</td></tr>
              <tr><td>C (6–12, X)</td><td>Medianos submetacéntricos</td></tr>
              <tr><td>D (13–15)</td><td>Medianos acrocéntricos con satélites</td></tr>
              <tr><td>E (16–18)</td><td>Pequeños; 16 metacéntrico, 17–18 submetacéntricos</td></tr>
              <tr><td>F (19–20)</td><td>Pequeños metacéntricos</td></tr>
              <tr><td>G (21–22, Y)</td><td>Pequeños acrocéntricos (Y sin satélites)</td></tr>
            </tbody>
          </table>
          <small className="faint">El cromosoma 21 es, en realidad, más pequeño que el 22, pese a la numeración histórica.</small>
        </Panel>
        <Simplifications items={[
          'Sin bandas G: en el laboratorio real la identificación de cada par se basa en el patrón de bandas, no solo en tamaño y centrómero.',
          'Longitudes y centrómeros según la secuencia GRCh38 (no medidos en metafase).',
          'Solo aneuploidías numéricas completas; no se incluyen mosaicos ni reordenamientos estructurales.',
        ]} />
      </div>
    </div>
  );
}

export { SLOTS };
