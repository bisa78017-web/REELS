import { useMemo, useState } from 'react';
import { Panel, Simplifications, Callout, Slider, Stat, Seq, fmt } from '../../components/ui';
import { designPCR, pcrCycles } from '../../lib/biotech';
import { clean } from '../../lib/dna';
import { useStore } from '../../lib/store';
import { PCR_TEMPLATE } from './samples';

export default function PCR({ onSendToGel }: { onSendToGel: (bp: number, label: string) => void }) {
  const [tpl, setTpl] = useState(PCR_TEMPLATE.template);
  const [fwd, setFwd] = useState(PCR_TEMPLATE.forward);
  const [rev, setRev] = useState(PCR_TEMPLATE.reverse);
  const [cycles, setCycles] = useState(30);
  const [eff, setEff] = useState(0.95);
  const [n0, setN0] = useState(1000);
  const [mm, setMm] = useState(0);
  const log = useStore((s) => s.logExperiment);
  const T = clean(tpl).replace(/[^ACGT]/g, '');
  const F = clean(fwd).replace(/[^ACGT]/g, '');
  const R = clean(rev).replace(/[^ACGT]/g, '');
  const d = useMemo(() => (T.length > 20 && F.length >= 8 && R.length >= 8 ? designPCR(T, F, R, mm) : null), [T, F, R, mm]);
  const rows = useMemo(() => pcrCycles(n0, cycles, eff), [n0, cycles, eff]);
  const ideal = useMemo(() => pcrCycles(1, 5, 1), []);
  const ta = d?.annealingSuggestion ?? 55;

  // Perfil térmico de 3 ciclos
  const prof = [
    { t: 95, d: 3, l: 'Desnaturalización inicial' },
    ...Array.from({ length: 3 }, () => [{ t: 95, d: 1, l: 'Desnaturalización' }, { t: ta, d: 1, l: 'Hibridación' }, { t: 72, d: 1.4, l: 'Extensión' }]).flat(),
    { t: 72, d: 2.5, l: 'Extensión final' },
  ];
  const totalD = prof.reduce((s, p) => s + p.d, 0);
  let acc = 0;
  const W = 560;
  const yT = (t: number) => 150 - ((t - 40) / 60) * 120;

  const maxLog = Math.log10(Math.max(...rows.map((r) => r.total)));
  const minLog = Math.log10(n0);
  return (
    <div className="split">
      <div className="col">
        <Panel title="Molde y cebadores">
          <label className="field">Molde (hebra superior 5′→3′, {T.length} pb)<textarea value={tpl} onChange={(e) => setTpl(e.target.value)} style={{ minHeight: 110 }} /></label>
          <div className="grid g2" style={{ marginTop: 8 }}>
            <label className="field">Cebador directo 5′→3′<input className="mono" value={fwd} onChange={(e) => setFwd(e.target.value)} /></label>
            <label className="field">Cebador reverso 5′→3′<input className="mono" value={rev} onChange={(e) => setRev(e.target.value)} /></label>
          </div>
          <Slider label="Desapareamientos tolerados (excepto los 3 nt del extremo 3′)" min={0} max={3} value={mm} onChange={setMm} />
          {d && (
            <Callout kind={d.ok ? 'ok' : 'bad'}>{d.message}</Callout>
          )}
          {d?.ok && (
            <div className="duplex" style={{ marginTop: 8, whiteSpace: 'normal' }}>
              <Seq seq={d.amplicon!} highlight={[[0, F.length], [d.amplicon!.length - R.length, d.amplicon!.length]]} />
            </div>
          )}
          {d?.ok && <button className="primary" style={{ marginTop: 8 }} onClick={() => { onSendToGel(d.length!, `PCR ${d.length} pb`); log('pcr-gel'); }}>Cargar el producto en el gel →</button>}
        </Panel>
        {d && (
          <Panel title="Análisis de cebadores">
            <table className="data">
              <thead><tr><th></th><th>Long.</th><th>GC</th><th>Tm básica</th><th>Tm NN</th><th>Pinza GC</th></tr></thead>
              <tbody>
                {[['Directo', d.forward], ['Reverso', d.reverse]].map(([n, p]) => {
                  const r = p as typeof d.forward;
                  return <tr key={n as string}><td>{n as string}</td><td>{r.length}</td><td>{(r.gc * 100).toFixed(0)} %</td><td>{r.tmBasic.toFixed(1)} °C</td><td>{Number.isFinite(r.tmNN) ? `${r.tmNN.toFixed(1)} °C` : '—'}</td><td>{r.gcClamp ? 'Sí' : 'No'}</td></tr>;
                })}
              </tbody>
            </table>
            <div className="row" style={{ marginTop: 8 }}>
              <span className={`chip ${d.tmDifference <= 5 ? 'ok' : 'warn'}`}>ΔTm = {d.tmDifference.toFixed(1)} °C</span>
              <span className={`chip ${d.dimer < 4 ? 'ok' : 'warn'}`}>Complementariedad 3′: {d.dimer} nt</span>
              <span className="chip">Ta sugerida ≈ {ta} °C</span>
            </div>
            {[...d.forward.warnings.map((w) => `Directo: ${w}`), ...d.reverse.warnings.map((w) => `Reverso: ${w}`), ...(d.tmDifference > 5 ? ['Las Tm de los cebadores difieren más de 5 °C.'] : []), ...(d.dimer >= 4 ? ['Posible dímero de cebadores (extremos 3′ complementarios).'] : [])].map((w) => <small key={w} className="faint" style={{ display: 'block' }}>⚠ {w}</small>)}
          </Panel>
        )}
      </div>
      <div className="col">
        <Panel title="Perfil del termociclador (3 primeros ciclos)">
          <svg viewBox={`0 0 ${W} 180`} width="100%">
            {[50, 72, 95].map((t) => <g key={t}><line x1={30} x2={W} y1={yT(t)} y2={yT(t)} stroke="rgba(130,160,220,0.12)" /><text x={26} y={yT(t) + 4} textAnchor="end" fontSize={10} fill="#95a3c3">{t}°</text></g>)}
            {prof.map((p, i) => {
              const x1 = 30 + (acc / totalD) * (W - 40);
              acc += p.d;
              const x2 = 30 + (acc / totalD) * (W - 40);
              const color = p.t >= 90 ? '#ff6b81' : p.t === 72 ? '#3ddc97' : '#4fd1ff';
              return <g key={i}><line x1={x1} x2={x2} y1={yT(p.t)} y2={yT(p.t)} stroke={color} strokeWidth={4} />{i > 0 && <line x1={x1} x2={x1} y1={yT(prof[i - 1].t)} y2={yT(p.t)} stroke="#65739a" />}</g>;
            })}
            <text x={40} y={175} fontSize={10} fill="#ff6b81">95 °C desnaturalización</text>
            <text x={210} y={175} fontSize={10} fill="#4fd1ff">{ta} °C hibridación</text>
            <text x={360} y={175} fontSize={10} fill="#3ddc97">72 °C extensión (Taq)</text>
          </svg>
          {d?.ok && <small className="faint">Con Taq (~1 kb/min, valor orientativo) bastan ~{Math.max(15, Math.ceil((d.length! / 1000) * 60))} s de extensión para {d.length} pb.</small>}
        </Panel>
        <Panel title="Amplificación">
          <div className="grid g3">
            <Slider label="Ciclos" min={0} max={40} value={cycles} onChange={setCycles} />
            <Slider label="Eficiencia E" min={0.5} max={1} step={0.01} value={eff} onChange={setEff} format={(v) => `${Math.round(v * 100)} %`} />
            <Slider label="Copias iniciales (log)" min={0} max={6} step={1} value={Math.log10(n0)} onChange={(v) => setN0(Math.pow(10, v))} format={(v) => fmt(Math.pow(10, v), 0)} />
          </div>
          <svg viewBox="0 0 520 190" width="100%">
            {rows.map((r, i) => {
              const x = 40 + (i / Math.max(1, cycles)) * 460;
              const y = 170 - ((Math.log10(r.total) - minLog) / Math.max(1, maxLog - minLog)) * 150;
              return <circle key={i} cx={x} cy={y} r={3} fill="#4fd1ff" />;
            })}
            <line x1={40} x2={500} y1={170} y2={170} stroke="#65739a" />
            <text x={270} y={186} textAnchor="middle" fontSize={10} fill="#95a3c3">ciclo</text>
            <text x={10} y={20} fontSize={10} fill="#95a3c3">log₁₀ copias</text>
          </svg>
          <div className="grid g2">
            <Stat label={`Copias tras ${cycles} ciclos`} value={rows[cycles].total.toExponential(2)} sub={`N = N₀·(1+E)ⁿ`} />
            <Stat label="Factor de amplificación" value={(rows[cycles].total / n0).toExponential(2)} />
          </div>
        </Panel>
        <Panel title="Productos en los primeros ciclos (1 dúplex inicial, E = 100 %)">
          <table className="data">
            <thead><tr><th>Ciclo</th><th>Dúplex totales</th><th>Dúplex de longitud exacta</th></tr></thead>
            <tbody>{ideal.slice(1).map((r) => <tr key={r.cycle}><td>{r.cycle}</td><td>{r.total}</td><td>{r.target}</td></tr>)}</tbody>
          </table>
          <small className="faint">Los productos de la longitud exacta (delimitados por ambos cebadores) aparecen en el ciclo 3 y su número es 2ⁿ − 2n.</small>
        </Panel>
        <Simplifications items={[
          'Crecimiento exponencial ideal: no se modela la fase de meseta (agotamiento de cebadores y dNTP, inactivación de la enzima).',
          'La hibridación de cebadores se evalúa por coincidencia de secuencia (no por energía libre ni estructuras secundarias).',
          'Ta sugerida = Tm más baja − 5 °C: regla práctica que se ajusta empíricamente (gradiente de temperatura).',
        ]} />
      </div>
    </div>
  );
}
