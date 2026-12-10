import { useMemo, useState } from 'react';
import { Panel, Simplifications, Callout, Seq } from '../../components/ui';
import { sanger } from '../../lib/biotech';
import { clean, reverseComplement } from '../../lib/dna';
import { useStore } from '../../lib/store';
import { SANGER_TEMPLATE } from './samples';

const COLORS: Record<string, string> = { A: '#3ddc84', C: '#4ea8ff', G: '#e8eefc', T: '#ff5d6c' };

export default function Sanger() {
  const [tpl, setTpl] = useState(SANGER_TEMPLATE);
  const T = clean(tpl).replace(/[^ACGT]/g, '');
  const [primerLen, setPrimerLen] = useState(15);
  const primer = reverseComplement(T).slice(0, primerLen);
  const [readN, setReadN] = useState(0);
  const log = useStore((s) => s.logExperiment);
  const r = useMemo(() => (T.length > primerLen + 5 ? sanger(T, primer) : null), [T, primer, primerLen]);
  if (!r || !r.ok) return <Panel title="Secuenciación de Sanger"><textarea value={tpl} onChange={(e) => setTpl(e.target.value)} /><Callout kind="bad">El molde es demasiado corto.</Callout></Panel>;
  const n = r.fragments.length;
  const shown = Math.min(readN || n, n);
  const W = 760;
  const peakW = (W - 40) / Math.max(1, n);
  // Electroferograma idealizado: un pico gaussiano por fragmento, ordenados por tamaño
  const trace = (base: string) => {
    let d = '';
    for (let px = 0; px <= W - 40; px += 2) {
      let y = 0;
      r.fragments.forEach((f, i) => {
        if (f.ddNTP !== base || i >= shown) return;
        const cx = (i + 0.5) * peakW;
        const h = 0.75 + 0.25 * Math.cos(i * 1.7); // altura variable ilustrativa
        y += h * Math.exp(-Math.pow((px - cx) / (peakW * 0.28), 2));
      });
      d += `${px === 0 ? 'M' : 'L'}${20 + px},${150 - y * 110}`;
    }
    return d;
  };
  return (
    <div className="split">
      <div className="col">
        <Panel title="Gel de 4 reacciones (método clásico)">
          <div className="scroll-x">
            <svg viewBox={`0 0 320 ${Math.max(200, n * 9 + 40)}`} width="100%" style={{ maxWidth: 380, background: '#0a1222', borderRadius: 12 }}>
              {['A', 'C', 'G', 'T'].map((b, j) => (
                <g key={b}>
                  <text x={50 + j * 60} y={16} textAnchor="middle" fill={COLORS[b]} fontSize={12}>dd{b}TP</text>
                  {r.fragments.map((f, i) => f.ddNTP === b && i < shown && (
                    <rect key={i} x={30 + j * 60} y={Math.max(200, n * 9 + 40) - 14 - i * 9} width={40} height={4} rx={2} fill={COLORS[b]} opacity={0.9} />
                  ))}
                </g>
              ))}
              <text x={300} y={30} fontSize={10} fill="#95a3c3" textAnchor="end">−</text>
              <text x={300} y={Math.max(200, n * 9 + 40) - 4} fontSize={10} fill="#95a3c3" textAnchor="end">+</text>
            </svg>
          </div>
          <small className="faint">Los fragmentos más cortos migran más: se lee de abajo arriba = 5′→3′ de la hebra sintetizada.</small>
        </Panel>
        <Panel title="Electroferograma (electroforesis capilar con ddNTP fluorescentes)">
          <div className="scroll-x">
            <svg viewBox={`0 0 ${W} 190`} width="100%" style={{ minWidth: 560, background: '#0a1222', borderRadius: 12 }}>
              {['A', 'C', 'G', 'T'].map((b) => <path key={b} d={trace(b)} stroke={COLORS[b]} strokeWidth={1.6} fill="none" />)}
              {r.fragments.slice(0, shown).map((f, i) => (
                <text key={i} x={20 + (i + 0.5) * peakW} y={176} textAnchor="middle" fontSize={Math.min(12, peakW * 0.9)} fill={COLORS[f.ddNTP]} fontFamily="JetBrains Mono">{f.ddNTP}</text>
              ))}
            </svg>
          </div>
          <input type="range" min={1} max={n} value={shown} onChange={(e) => { setReadN(Number(e.target.value)); log('sanger'); }} aria-label="Lectura" />
          <small className="faint">Desliza para ir leyendo los picos en orden de tamaño.</small>
        </Panel>
      </div>
      <div className="col">
        <Panel title="Molde">
          <textarea value={tpl} onChange={(e) => { setTpl(e.target.value); setReadN(0); }} />
          <label className="field" style={{ marginTop: 8 }}>Longitud del cebador: {primerLen} nt
            <input type="range" min={10} max={25} value={primerLen} onChange={(e) => setPrimerLen(Number(e.target.value))} />
          </label>
          <div className="duplex">
            <div>Cebador 5′-{primer}-3′ → hibrida con el extremo 3′ del molde</div>
          </div>
        </Panel>
        <Panel title="Lectura">
          <small className="faint">Secuencia sintetizada (5′→3′, tras el cebador):</small>
          <Seq seq={r.synthesized.slice(0, shown)} />
          <small className="faint">Equivale al complemento inverso del molde. Región del molde leída (5′→3′):</small>
          <Seq seq={r.templateRead.slice(r.templateRead.length - shown)} />
        </Panel>
        <Simplifications items={[
          'Picos idealizados (gaussianos, separados de forma uniforme); los electroferogramas reales tienen alturas variables, ruido y pierden resolución tras ~700–900 nt.',
          'Cada posición produce exactamente un fragmento terminado; no se consideran errores ni terminaciones prematuras.',
          'Molde didáctico generado; el cebador se toma del complemento inverso del extremo 3′ del molde.',
        ]} />
      </div>
    </div>
  );
}
