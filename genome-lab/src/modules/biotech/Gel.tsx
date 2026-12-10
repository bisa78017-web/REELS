import { useEffect, useMemo, useState } from 'react';
import { Panel, Simplifications, Callout, Slider } from '../../components/ui';
import { ENZYMES, digest, relativeMobility, estimateSize, LADDER_1KB, LADDER_100, AGAROSE_RANGES, overhangType } from '../../lib/biotech';
import { useStore } from '../../lib/store';
import { PLASMID } from './samples';

export interface Lane { id: string; label: string; bands: { bp: number; mass: number }[] }

export default function Gel({ extraLanes, clearExtra }: { extraLanes: Lane[]; clearExtra: () => void }) {
  const [agarose, setAgarose] = useState<keyof typeof AGAROSE_RANGES>('1.0');
  const [ladder, setLadder] = useState<'1kb' | '100'>('1kb');
  const [run, setRun] = useState(1);
  const [running, setRunning] = useState(false);
  const [enzymes, setEnzymes] = useState<string[]>(['EcoRI']);
  const [circular, setCircular] = useState(true);
  const [customSizes, setCustomSizes] = useState('');
  const [picked, setPicked] = useState<{ lane: string; bp: number; mob: number } | null>(null);
  const log = useStore((s) => s.logExperiment);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => setRun((r) => {
      if (r >= 1) { setRunning(false); return 1; }
      return Math.min(1, r + 0.02);
    }), 60);
    return () => window.clearInterval(id);
  }, [running]);

  const ladderSizes = ladder === '1kb' ? LADDER_1KB : LADDER_100;
  const dig = useMemo(() => digest(PLASMID, ENZYMES.filter((e) => enzymes.includes(e.name)), circular), [enzymes, circular]);
  const lanes: Lane[] = [
    { id: 'ladder', label: ladder === '1kb' ? 'Escalera 1 kb' : 'Escalera 100 pb', bands: ladderSizes.map((bp) => ({ bp, mass: bp === 1000 || bp === 500 ? 2 : 1 })) },
    { id: 'uncut', label: circular ? 'Plásmido sin cortar*' : 'Lineal sin cortar', bands: [{ bp: PLASMID.length, mass: 1 }] },
    { id: 'digest', label: enzymes.length ? enzymes.join(' + ') : 'Sin enzima', bands: dig.fragments.map((bp) => ({ bp, mass: bp / 1000 })) },
    ...extraLanes,
  ];
  const custom = customSizes.split(/[,;\s]+/).map(Number).filter((x) => x > 0 && x < 100000);
  if (custom.length) lanes.push({ id: 'custom', label: 'Muestra propia', bands: custom.map((bp) => ({ bp, mass: 1 })) });

  const W = 120 * lanes.length + 40;
  const H = 420;
  const top = 40;
  const len = H - top - 20;
  return (
    <div className="split">
      <div className="col">
        <Panel title="Gel de agarosa">
          <div className="scroll-x">
            <svg viewBox={`0 0 ${W} ${H}`} width="100%" style={{ minWidth: Math.min(W, 520), background: 'linear-gradient(#0c1a2e,#081322)', borderRadius: 12 }} aria-label="Gel de electroforesis">
              <text x={10} y={20} fontSize={11} fill="#ff6b81">− cátodo (pocillos)</text>
              <text x={10} y={H - 4} fontSize={11} fill="#3ddc97">+ ánodo</text>
              {lanes.map((l, i) => {
                const x = 30 + i * 120;
                return (
                  <g key={l.id}>
                    <rect x={x + 10} y={top - 14} width={80} height={10} rx={2} fill="#1d2c48" stroke="#3a4d74" />
                    <text x={x + 50} y={top - 20} textAnchor="middle" fontSize={10} fill="#95a3c3">{l.label.length > 18 ? `${l.label.slice(0, 17)}…` : l.label}</text>
                    {l.bands.map((b, k) => {
                      const mob = relativeMobility(b.bp, agarose);
                      const y = top + mob * run * len;
                      const op = Math.min(1, 0.35 + Math.sqrt(b.mass) * 0.45);
                      return (
                        <g key={k} onClick={() => { setPicked({ lane: l.label, bp: b.bp, mob }); log('gel-band'); }} style={{ cursor: 'pointer' }}>
                          <rect x={x + 8} y={y - 8} width={84} height={16} fill="transparent" />
                          <rect x={x + 12} y={y - 3} width={76} height={6} rx={3} fill="#ff9be6" opacity={op} style={{ filter: 'drop-shadow(0 0 6px #ff5fd6)' }} />
                          {l.id === 'ladder' && run > 0.95 && <text x={x - 2} y={y + 3} textAnchor="end" fontSize={9} fill="#95a3c3">{b.bp}</text>}
                        </g>
                      );
                    })}
                  </g>
                );
              })}
            </svg>
          </div>
          <Slider label="Tiempo de carrera" min={0} max={1} step={0.01} value={run} onChange={(v) => { setRun(v); setRunning(false); }} format={(v) => `${Math.round(v * 100)} %`} />
          <div className="row">
            <button className="primary" onClick={() => { setRun(0); setRunning(true); log('gel-run'); }}>▶ Correr el gel</button>
            {extraLanes.length > 0 && <button className="small" onClick={clearExtra}>Quitar muestras de PCR</button>}
          </div>
          {picked && (
            <Callout kind="info">
              Banda en «{picked.lane}»: tamaño estimado con la curva de la escalera ≈ <b>{Number.isFinite(estimateSize(picked.mob, ladderSizes, agarose)) ? `${estimateSize(picked.mob, ladderSizes, agarose)} pb` : 'fuera del rango de la escalera'}</b> (valor real: {picked.bp} pb).
            </Callout>
          )}
          <small className="faint">*Un plásmido circular sin cortar no migra según su tamaño: aparece en varias formas (superenrollada, circular abierta) con movilidad distinta a la del ADN lineal. Aquí se dibuja como si fuera lineal.</small>
        </Panel>
      </div>
      <div className="col">
        <Panel title="Condiciones">
          <div className="row">
            {(Object.keys(AGAROSE_RANGES) as (keyof typeof AGAROSE_RANGES)[]).map((a) => (
              <button key={a} className={`small ${agarose === a ? 'on' : ''}`} onClick={() => setAgarose(a)}>{a.replace('.', ',')} %</button>
            ))}
          </div>
          <small className="faint">Separación eficaz aproximada al {agarose.replace('.', ',')} %: {AGAROSE_RANGES[agarose][0]}–{AGAROSE_RANGES[agarose][1]} pb. A más agarosa, mejor resolución de fragmentos pequeños.</small>
          <div className="row" style={{ marginTop: 8 }}>
            <button className={`small ${ladder === '1kb' ? 'on' : ''}`} onClick={() => setLadder('1kb')}>Escalera 1 kb</button>
            <button className={`small ${ladder === '100' ? 'on' : ''}`} onClick={() => setLadder('100')}>Escalera 100 pb</button>
          </div>
        </Panel>
        <Panel title={`Digestión del plásmido didáctico (${PLASMID.length} pb)`}>
          <div className="row" style={{ gap: 6 }}>
            {ENZYMES.map((e) => (
              <button key={e.name} className={`small ${enzymes.includes(e.name) ? 'on' : ''}`} title={`${e.site} · ${overhangType(e)}`} onClick={() => { setEnzymes((x) => (x.includes(e.name) ? x.filter((y) => y !== e.name) : [...x, e.name])); log('digest'); }}>{e.name}</button>
            ))}
          </div>
          <div className="row" style={{ marginTop: 6 }}>
            <button className={`small ${circular ? 'on' : ''}`} onClick={() => setCircular(true)}>Circular</button>
            <button className={`small ${!circular ? 'on' : ''}`} onClick={() => setCircular(false)}>Lineal</button>
          </div>
          <table className="data" style={{ marginTop: 8 }}>
            <thead><tr><th>Enzima</th><th>Sitio (^ corte)</th><th>Extremos</th><th>Sitios</th></tr></thead>
            <tbody>
              {ENZYMES.filter((e) => enzymes.includes(e.name)).map((e) => (
                <tr key={e.name}><td>{e.name}</td><td className="mono">{e.site.slice(0, e.cut)}^{e.site.slice(e.cut)}</td><td>{overhangType(e)}</td><td>{dig.sites.filter((s) => s.enzyme === e.name).length}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="mono" style={{ marginTop: 8 }}>Fragmentos: {dig.fragments.join(' + ')} = {dig.fragments.reduce((a, b) => a + b, 0)} pb</p>
        </Panel>
        <Panel title="Muestra propia">
          <label className="field">Tamaños en pb separados por comas<input value={customSizes} onChange={(e) => setCustomSizes(e.target.value)} placeholder="350, 1200, 4000" /></label>
        </Panel>
        <Simplifications items={[
          'Movilidad según la aproximación semilogarítmica (distancia ∝ −log tamaño) dentro del rango de resolución; fuera de él las bandas se comprimen.',
          'Rangos de separación por % de agarosa orientativos; dependen del tampón (TAE/TBE), voltaje y tiempo.',
          'Intensidad de banda proporcional a la masa de ADN (tamaño × número de copias); los tamaños de la escalera son genéricos.',
          'El plásmido es una secuencia didáctica generada (no un vector comercial).',
        ]} />
      </div>
    </div>
  );
}
