import { useEffect, useMemo, useState } from 'react';
import { PageHead, Panel, Tabs, Simplifications, useModuleVisit, Callout, Stat, Slider, Seq, fmt } from '../../components/ui';
import * as D from '../../lib/dna';
import { useStore } from '../../lib/store';

type Tab = 'build' | 'melt';

export default function DnaRna() {
  useModuleVisit('adn-arn');
  const [tab, setTab] = useState<Tab>('build');
  return (
    <div>
      <PageHead kicker="Módulo 3" title="Laboratorio de ADN y ARN">
        Construye secuencias, comprueba la complementariedad y el antiparalelismo, verifica las reglas de Chargaff y estudia la desnaturalización y renaturalización con termodinámica de vecinos más próximos.
      </PageHead>
      <Tabs<Tab> value={tab} onChange={setTab} tabs={[{ id: 'build', label: 'Constructor de secuencias' }, { id: 'melt', label: 'Desnaturalización y renaturalización' }]} />
      {tab === 'build' ? <Builder /> : <Melting />}
    </div>
  );
}

// Pesos moleculares de oligonucleótidos monocatenarios (fórmula anhidra de OligoCalc, g/mol)
function oligoMW(seq: string, kind: D.NucleicKind) {
  const c = D.composition(seq);
  if (kind === 'DNA') return c.A * 313.21 + c.T * 304.2 + c.C * 289.18 + c.G * 329.21 - 61.96;
  return c.A * 329.21 + c.U * 306.17 + c.C * 305.18 + c.G * 345.21 + 159.0;
}

function Builder() {
  const [kind, setKind] = useState<D.NucleicKind>('DNA');
  const [raw, setRaw] = useState('ATGGCTAGCAAGGAGTTCCTAGCG');
  const [guess, setGuess] = useState('');
  const log = useStore((s) => s.logExperiment);
  const v = D.validate(raw, kind);
  const seq = v.seq;
  const comp = D.complement(seq, kind);
  const revComp = D.reverseComplement(seq, kind);
  const bases = kind === 'DNA' ? ['A', 'T', 'G', 'C'] : ['A', 'U', 'G', 'C'];
  const c = D.composition(seq);
  const chargaff = kind === 'DNA' && v.ok ? D.chargaffDuplex(seq) : null;
  const guessClean = D.clean(guess);
  const guessCheck = useMemo(() => {
    if (!guessClean || !v.ok) return null;
    if (guessClean === revComp) return { ok: true, msg: '¡Correcto! Es la hebra complementaria escrita 5′→3′ (complemento inverso).' };
    if (guessClean === comp) return { ok: false, msg: 'Has escrito el complemento en el mismo sentido. Recuerda el antiparalelismo: alineada bajo la hebra original se lee 3′→5′; escrita 5′→3′ debe invertirse.' };
    const errs = [...guessClean].map((x, i) => (x !== revComp[i] ? i : -1)).filter((i) => i >= 0);
    return { ok: false, msg: `${errs.length} posición(es) incorrecta(s)${guessClean.length !== revComp.length ? ` y longitud distinta (${guessClean.length} vs ${revComp.length})` : ''}.`, errs };
  }, [guessClean, revComp, comp, v.ok]);

  let tmInfo: { basic: number; nn: number | null } | null = null;
  if (v.ok && kind === 'DNA' && seq.length >= 2) {
    let nn: number | null = null;
    try { nn = seq.length <= 60 ? D.nearestNeighbor(seq).tm : null; } catch { nn = null; }
    tmInfo = { basic: D.tmBasic(seq).tm, nn };
  }

  const pairLine = [...seq].map((b) => ('GC'.includes(b) ? '⋮' : ':')).join('');
  return (
    <div className="split">
      <div className="col">
        <Panel title="Hebra de trabajo (5′→3′)" right={
          <div className="row">
            <button className={`small ${kind === 'DNA' ? 'on' : ''}`} onClick={() => { setKind('DNA'); setRaw(D.rnaToDna(raw.toUpperCase())); }}>ADN</button>
            <button className={`small ${kind === 'RNA' ? 'on' : ''}`} onClick={() => { setKind('RNA'); setRaw(D.dnaToRna(raw.toUpperCase())); }}>ARN</button>
          </div>
        }>
          <textarea value={raw} onChange={(e) => setRaw(e.target.value)} aria-label="Secuencia" />
          <div className="row" style={{ marginTop: 8 }}>
            {bases.map((b) => (
              <button key={b} className="small" style={{ minWidth: 48 }} onClick={() => { setRaw(raw + b); log('adn-build'); }}><b style={{ color: `var(--${b})` }}>+{b}</b></button>
            ))}
            <button className="small" onClick={() => setRaw(raw.slice(0, -1))}>⌫</button>
            <button className="small" onClick={() => setRaw(D.randomSequence(24, kind === 'DNA' ? 'ACGT' : 'ACGU'))}>Aleatoria</button>
            <button className="small" onClick={() => setRaw('')}>Vaciar</button>
          </div>
          {!v.ok && raw.length > 0 && <Callout kind="bad">{v.message}</Callout>}
        </Panel>
        {v.ok && (
          <Panel title={kind === 'DNA' ? 'Dúplex antiparalelo' : 'Hibridación con su complementaria'}>
            <div className="duplex">
              <div>5′-<Seq seq={seq} className="inline" />-3′</div>
              <div className="bonds">{'   '}{pairLine}</div>
              <div>3′-<Seq seq={comp} className="inline" />-5′</div>
            </div>
            <small className="faint">: = 2 puentes de hidrógeno (A·{kind === 'DNA' ? 'T' : 'U'}) · ⋮ = 3 puentes (G·C). La hebra inferior se lee 3′→5′ de izquierda a derecha.</small>
            <hr />
            <label className="field">Pon a prueba tu comprensión: escribe la hebra complementaria en sentido 5′→3′
              <input value={guess} onChange={(e) => setGuess(e.target.value)} placeholder="5′- … -3′" className="mono" />
            </label>
            {guessCheck && (
              <Callout kind={guessCheck.ok ? 'ok' : 'bad'}>
                {guessCheck.msg}
                {!guessCheck.ok && guessCheck.errs && guessCheck.errs.length > 0 && (
                  <div className="seq" style={{ marginTop: 6 }}>
                    {[...guessClean].map((x, i) => <span key={i} style={{ color: guessCheck.errs!.includes(i) ? 'var(--bad)' : 'var(--ok)' }}>{x}</span>)}
                  </div>
                )}
              </Callout>
            )}
            <details style={{ marginTop: 8 }}><summary className="muted">Ver la solución</summary><div className="mono">5′-{revComp}-3′</div></details>
          </Panel>
        )}
      </div>
      <div className="col">
        {v.ok && (
          <Panel title="Propiedades">
            <div className="grid g2">
              <Stat label="Longitud" value={`${seq.length} ${kind === 'DNA' ? 'pb' : 'nt'}`} />
              <Stat label="Contenido GC" value={`${(c.gcFraction * 100).toFixed(1)} %`} />
              <Stat label="Puentes de H (dúplex)" value={D.hydrogenBonds(seq)} />
              <Stat label="Masa (hebra simple)" value={`${fmt(oligoMW(seq, kind), 0)} g/mol`} />
              {tmInfo && <Stat label="Tm básica" value={`${tmInfo.basic.toFixed(1)} °C`} sub={D.tmBasic(seq).method} />}
              {tmInfo?.nn != null && <Stat label="Tm vecinos próximos" value={`${tmInfo.nn.toFixed(1)} °C`} sub="50 mM Na⁺, 0,5 µM de hebras" />}
            </div>
          </Panel>
        )}
        {chargaff && (
          <Panel title="Reglas de Chargaff">
            <table className="data">
              <thead><tr><th></th><th>A</th><th>T</th><th>G</th><th>C</th></tr></thead>
              <tbody>
                <tr><td>Hebra 5′→3′</td><td>{c.A}</td><td>{c.T}</td><td>{c.G}</td><td>{c.C}</td></tr>
                <tr><td>Dúplex (%)</td>{(['A', 'T', 'G', 'C'] as const).map((b) => <td key={b} className="mono">{chargaff.pct[b].toFixed(1)}</td>)}</tr>
              </tbody>
            </table>
            <div className="grid g3" style={{ marginTop: 10 }}>
              <Stat label="A/T (dúplex)" value={fmt(chargaff.ratioAT, 3)} sub={`hebra sola: ${fmt(chargaff.singleStrand.ratioAT, 3)}`} />
              <Stat label="G/C (dúplex)" value={fmt(chargaff.ratioGC, 3)} sub={`hebra sola: ${fmt(chargaff.singleStrand.ratioGC, 3)}`} />
              <Stat label="Purinas/pirimidinas" value={fmt(chargaff.purinePyrimidineRatio, 3)} sub={`hebra sola: ${fmt(chargaff.singleStrand.purinePyrimidineRatio, 3)}`} />
            </div>
            <small className="faint">En ADN bicatenario A = T y G = C, por lo que purinas = pirimidinas. Una hebra aislada no tiene por qué cumplirlo.</small>
          </Panel>
        )}
        {kind === 'RNA' && v.ok && <Callout kind="info">El ARN suele ser monocatenario: las reglas de Chargaff no se aplican a su composición global. Aquí ves su hibridación con una hebra complementaria de ARN.</Callout>}
        <Simplifications items={[
          'Se consideran solo pares de Watson-Crick (no pares G·U ni Hoogsteen).',
          'Masa molecular con las fórmulas de OligoCalc: ADN como oligo sintético (sin fosfato 5′); ARN como transcrito con trifosfato 5′.',
          'La Tm básica es empírica; la de vecinos próximos (SantaLucia, 1998) solo es válida para dúplex cortos y perfectos.',
        ]} />
      </div>
    </div>
  );
}

function MeltCurve({ th, ct, temp, curve }: { th: D.NNThermo; ct: number; temp: number; curve: { t: number; f: number }[] }) {
  const W = 520;
  const H = 260;
  const x = (t: number) => 40 + ((t - 10) / 90) * (W - 60);
  const y = (f: number) => 20 + (1 - f) * (H - 50);
  const path = curve.map((p, i) => `${i ? 'L' : 'M'}${x(p.t).toFixed(1)},${y(1 - p.f).toFixed(1)}`).join(' ');
  const fNow = D.fractionDuplex(th, temp, ct);
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Curva de fusión">
      {[0, 0.25, 0.5, 0.75, 1].map((v) => (
        <g key={v}>
          <line x1={40} x2={W - 20} y1={y(v)} y2={y(v)} stroke="rgba(130,160,220,0.12)" />
          <text x={34} y={y(v) + 4} textAnchor="end" fontSize={11} fill="#95a3c3">{v * 100}%</text>
        </g>
      ))}
      {[10, 30, 50, 70, 90].map((t) => <text key={t} x={x(t)} y={H - 10} textAnchor="middle" fontSize={11} fill="#95a3c3">{t} °C</text>)}
      <path d={path} fill="none" stroke="#4fd1ff" strokeWidth={3} />
      <line x1={x(th.tm)} x2={x(th.tm)} y1={20} y2={H - 30} stroke="#ffc857" strokeDasharray="4 4" />
      <text x={x(th.tm) + 4} y={30} fontSize={11} fill="#ffc857">Tm {th.tm.toFixed(1)} °C</text>
      <circle cx={x(temp)} cy={y(1 - fNow)} r={7} fill="#ff5d6c" stroke="#fff" strokeWidth={2} />
      <text x={W / 2} y={14} textAnchor="middle" fontSize={11} fill="#95a3c3">Fracción de hebras separadas (monocatenarias)</text>
    </svg>
  );
}

function Melting() {
  const [raw, setRaw] = useState('GCGTTACGATCCATGCA');
  const [na, setNa] = useState(50);
  const [ctUm, setCtUm] = useState(1);
  const [temp, setTemp] = useState(37);
  const [ramp, setRamp] = useState<null | 'up' | 'down'>(null);
  const log = useStore((s) => s.logExperiment);
  const v = D.validate(raw, 'DNA');
  const ok = v.ok && v.seq.length >= 4 && v.seq.length <= 60;
  const ct = ctUm * 1e-6;
  const th = useMemo(() => (ok ? D.nearestNeighbor(v.seq, na / 1000, ct) : null), [ok, v.seq, na, ct]);
  const curve = useMemo(() => (th ? Array.from({ length: 181 }, (_, i) => ({ t: 10 + i * 0.5, f: D.fractionDuplex(th, 10 + i * 0.5, ct) })) : []), [th, ct]);

  useEffect(() => {
    if (!ramp) return;
    const id = window.setInterval(() => {
      setTemp((t) => {
        const nt = ramp === 'up' ? t + 1 : t - 1;
        if (nt >= 100 || nt <= 10) {
          setRamp(null);
          return Math.max(10, Math.min(100, nt));
        }
        return nt;
      });
    }, 70);
    return () => window.clearInterval(id);
  }, [ramp]);

  if (!th) {
    return (
      <Panel title="Secuencia">
        <textarea value={raw} onChange={(e) => setRaw(e.target.value)} />
        <Callout kind="bad">{v.ok ? 'Usa entre 4 y 60 nucleótidos (validez del modelo de vecinos próximos).' : v.message}</Callout>
      </Panel>
    );
  }
  const f = D.fractionDuplex(th, temp, ct);
  const N = 24;
  const paired = Math.round(f * N);
  // Hipercromicidad: absorbancia relativa a 260 nm (aprox. +37 % al separarse completamente)
  const a260 = 1 + 0.37 * (1 - f);
  return (
    <div className="split">
      <div className="col">
        <Panel title="Curva de fusión (equilibrio de dos estados)">
          <MeltCurve th={th} ct={ct} temp={temp} curve={curve} />
          <Slider label="Temperatura" min={10} max={100} step={0.5} value={temp} onChange={(t) => { setTemp(t); setRamp(null); }} unit=" °C" />
          <div className="row">
            <button className="primary" onClick={() => { setTemp(10); setRamp('up'); log('melt'); }}>🔥 Calentar (desnaturalizar)</button>
            <button onClick={() => { setTemp(100); setRamp('down'); log('melt'); }}>❄ Enfriar lentamente (renaturalizar)</button>
          </div>
        </Panel>
        <Panel title={`Población de moléculas a ${temp.toFixed(1)} °C`}>
          <svg viewBox="0 0 520 150" width="100%" aria-label="Población de moléculas">
            {Array.from({ length: N }, (_, i) => {
              const cx = 20 + (i % 12) * 42;
              const cy = 30 + Math.floor(i / 12) * 70;
              const isPaired = i < paired;
              return isPaired ? (
                <g key={i}>
                  <line x1={cx} x2={cx + 30} y1={cy} y2={cy} stroke="#7cc8ff" strokeWidth={4} strokeLinecap="round" />
                  <line x1={cx} x2={cx + 30} y1={cy + 8} y2={cy + 8} stroke="#b9a4ff" strokeWidth={4} strokeLinecap="round" />
                  {[0, 1, 2, 3, 4].map((k) => <line key={k} x1={cx + 3 + k * 6} x2={cx + 3 + k * 6} y1={cy + 2} y2={cy + 6} stroke="#5eead4" strokeWidth={1.5} />)}
                </g>
              ) : (
                <g key={i}>
                  <path d={`M${cx} ${cy - 4} q 8 -8 15 0 t 15 0`} stroke="#7cc8ff" strokeWidth={4} fill="none" strokeLinecap="round" />
                  <path d={`M${cx} ${cy + 16} q 8 8 15 0 t 15 0`} stroke="#b9a4ff" strokeWidth={4} fill="none" strokeLinecap="round" />
                </g>
              );
            })}
          </svg>
          <div className="grid g3">
            <Stat label="En dúplex" value={`${(f * 100).toFixed(1)} %`} />
            <Stat label="Separadas" value={`${((1 - f) * 100).toFixed(1)} %`} />
            <Stat label="A260 relativa" value={a260.toFixed(2)} sub="efecto hipercrómico" />
          </div>
        </Panel>
      </div>
      <div className="col">
        <Panel title="Condiciones del experimento">
          <label className="field">Secuencia (4–60 nt, hebra superior 5′→3′)
            <textarea value={raw} onChange={(e) => setRaw(e.target.value)} />
          </label>
          <Slider label="[Na⁺]" min={10} max={1000} step={10} value={na} onChange={setNa} unit=" mM" />
          <Slider label="Concentración total de hebras" min={0.1} max={50} step={0.1} value={ctUm} onChange={setCtUm} unit=" µM" />
        </Panel>
        <Panel title="Termodinámica (vecinos más próximos)">
          <div className="grid g2">
            <Stat label="ΔH°" value={`${th.dH.toFixed(1)} kcal/mol`} />
            <Stat label="ΔS° (con sal)" value={`${th.dS.toFixed(1)} cal/(K·mol)`} />
            <Stat label="ΔG°37" value={`${th.dG37.toFixed(2)} kcal/mol`} />
            <Stat label="Tm" value={`${th.tm.toFixed(1)} °C`} sub={th.selfComplementary ? 'autocomplementaria' : 'no autocomplementaria'} />
          </div>
          <p className="muted" style={{ marginTop: 8 }}>
            Prueba: aumentar la [Na⁺] estabiliza el dúplex (los cationes apantallan la repulsión entre fosfatos) y sube la Tm. Más GC y mayor concentración de hebras también la elevan.
          </p>
        </Panel>
        <Simplifications items={[
          'Modelo de dos estados (todo o nada): cada molécula está totalmente apareada o separada; no hay intermedios parcialmente abiertos.',
          'Parámetros de SantaLucia (1998) con corrección de sal de Na⁺; no incluye Mg²⁺, desapareamientos ni extremos colgantes.',
          'Renaturalización tratada como el mismo equilibrio (reversible, sin histéresis ni cinética de reasociación).',
          'La hipercromicidad del 37 % es un valor ilustrativo (en el rango típico ~30–40 %); depende de la secuencia y la longitud.',
        ]} />
      </div>
    </div>
  );
}
