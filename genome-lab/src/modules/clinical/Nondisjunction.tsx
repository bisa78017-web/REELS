import { useState } from 'react';
import { Panel, Simplifications, Callout } from '../../components/ui';
import { meiosis, type Stage } from '../../lib/meiosis';
import { useStore } from '../../lib/store';

type Chr = '21' | '18' | '13' | 'sex';

const C1 = '#ff8fd0';
const C2 = '#4fd1ff';

function Homolog({ x, y, color, label, single = false }: { x: number; y: number; color: string; label: string; single?: boolean }) {
  return (
    <g>
      <rect x={x} y={y} width={7} height={34} rx={3.5} fill={color} />
      {!single && <rect x={x + 8} y={y} width={7} height={34} rx={3.5} fill={color} />}
      {!single && <circle cx={x + 7.5} cy={y + 12} r={3} fill="#0b1222" />}
      <text x={x + (single ? 3.5 : 7.5)} y={y + 48} textAnchor="middle" fontSize={10} fill="#95a3c3">{label}</text>
    </g>
  );
}

export default function Nondisjunction() {
  const [chr, setChr] = useState<Chr>('21');
  const [parent, setParent] = useState<'F' | 'M'>('F');
  const [stage, setStage] = useState<Stage>('MI');
  const [cell, setCell] = useState(0);
  const log = useStore((s) => s.logExperiment);
  const r = meiosis(stage, cell);
  const sex = chr === 'sex';
  // Etiquetas de homólogos según progenitor
  const h1 = sex ? 'X' : `${chr}`;
  const h2 = sex ? (parent === 'F' ? 'X' : 'Y') : `${chr}`;
  const name = (c: string) => (c.startsWith('M') ? h1 : h2);
  const colorOf = (c: string) => (c.startsWith('M') ? C1 : C2);
  const partnerGametes = sex ? (parent === 'F' ? ['X', 'Y'] : ['X']) : [chr];

  const zygote = (g: string[], other: string): { label: string; text: string; viable: string } => {
    if (!sex) {
      const n = g.length + 1;
      const label = n === 3 ? `47,+${chr}` : n === 1 ? `45,−${chr}` : '46 (disomía)';
      const syn: Record<string, string> = { '21': 'síndrome de Down', '18': 'síndrome de Edwards', '13': 'síndrome de Patau' };
      return { label, text: n === 3 ? `Trisomía ${chr} — ${syn[chr]}` : n === 1 ? `Monosomía ${chr}` : 'Número normal', viable: n === 1 ? 'No viable (pérdida gestacional temprana)' : n === 3 ? 'Viable en parte de los casos' : 'Normal' };
    }
    const sexStr = [...g.map(name), other].sort((a, b) => (a === 'Y' ? 1 : b === 'Y' ? -1 : 0)).join('');
    const total = 44 + sexStr.length;
    const map: Record<string, [string, string]> = {
      XX: ['46,XX', 'Normal'], XY: ['46,XY', 'Normal'], XXX: ['47,XXX — trisomía X', 'Viable'], XXY: ['47,XXY — síndrome de Klinefelter', 'Viable'],
      XYY: ['47,XYY', 'Viable'], X: ['45,X — síndrome de Turner', 'Viable (la mayoría se pierden en la gestación)'], Y: ['45,Y', 'No viable'], XXXY: ['48,XXXY', 'Viable, cuadro más grave'],
    };
    const [label, viable] = map[sexStr] ?? [`${total},${sexStr}`, '—'];
    return { label, text: label, viable };
  };

  const W = 760;
  return (
    <div className="split">
      <div className="col">
        <Panel title="Meiosis en el progenitor">
          <svg viewBox={`0 0 ${W} 330`} width="100%" aria-label="Meiosis">
            {/* Célula inicial */}
            <circle cx={90} cy={165} r={62} fill="rgba(79,209,255,0.05)" stroke="#4fd1ff" strokeWidth={1.5} />
            <Homolog x={62} y={140} color={C1} label={h1} />
            <Homolog x={98} y={140} color={C2} label={h2} />
            <text x={90} y={248} textAnchor="middle" fontSize={11} fill="#95a3c3">Célula 2n (tras replicar)</text>
            <text x={90} y={262} textAnchor="middle" fontSize={11} fill="#95a3c3">{parent === 'F' ? 'ovocito primario' : 'espermatocito primario'}</text>
            {/* Meiosis I */}
            <text x={235} y={30} textAnchor="middle" fontSize={12} fill={stage === 'MI' ? '#ff6b81' : '#95a3c3'} fontWeight={700}>Meiosis I{stage === 'MI' ? ' — no disyunción' : ''}</text>
            {r.afterMI.map((cellChr, i) => {
              const cy = i === 0 ? 95 : 235;
              return (
                <g key={i}>
                  <line x1={152} y1={165} x2={205} y2={cy} stroke="#65739a" />
                  <circle cx={250} cy={cy} r={48} fill="rgba(79,209,255,0.05)" stroke="#4fd1ff" strokeWidth={1.2} />
                  {cellChr.length === 0 && <text x={250} y={cy + 4} textAnchor="middle" fontSize={11} fill="#ff6b81">sin copias</text>}
                  {[...new Set(cellChr.map((c) => c[0]))].map((h, k, arr) => (
                    <Homolog key={h} x={250 - arr.length * 10 + k * 22} y={cy - 22} color={h === 'M' ? C1 : C2} label={h === 'M' ? h1 : h2} />
                  ))}
                </g>
              );
            })}
            {/* Meiosis II → gametos */}
            <text x={500} y={30} textAnchor="middle" fontSize={12} fill={stage === 'MII' ? '#ff6b81' : '#95a3c3'} fontWeight={700}>Meiosis II{stage === 'MII' ? ` — no disyunción en la célula ${cell + 1}` : ''}</text>
            {r.gametes.map((g, i) => {
              const cy = 50 + i * 72;
              const parentCy = i < 2 ? 95 : 235;
              return (
                <g key={i}>
                  <line x1={298} y1={parentCy} x2={458} y2={cy} stroke="#65739a" />
                  <circle cx={490} cy={cy} r={30} fill={g.copies === 1 ? 'rgba(61,220,151,0.08)' : 'rgba(255,107,129,0.1)'} stroke={g.copies === 1 ? '#3ddc97' : '#ff6b81'} />
                  {g.chromatids.map((c, k) => <Homolog key={c} single x={482 - (g.chromatids.length - 1) * 6 + k * 12} y={cy - 17} color={colorOf(c)} label="" />)}
                  <text x={530} y={cy + 4} fontSize={11} fill="#e8eefc">{g.label}{g.chromatids.length ? ` (${g.chromatids.map(name).join('+')})` : ''}</text>
                </g>
              );
            })}
          </svg>
          <Callout kind={stage === 'normal' ? 'ok' : 'info'}>{r.explanation}</Callout>
        </Panel>
        <Panel title="Fecundación con un gameto normal del otro progenitor">
          <table className="data">
            <thead><tr><th>Gameto</th>{partnerGametes.map((o) => <th key={o}>+ gameto {o}</th>)}</tr></thead>
            <tbody>
              {r.gametes.map((g, i) => (
                <tr key={i}>
                  <td>{g.label}</td>
                  {partnerGametes.map((o) => {
                    const z = zygote(g.chromatids, o);
                    return <td key={o}><b className="mono">{z.label}</b><div className="faint" style={{ fontSize: 12 }}>{z.viable}</div></td>;
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </Panel>
      </div>
      <div className="col">
        <Panel title="Condiciones">
          <div className="col">
            <label className="field">Cromosoma
              <select value={chr} onChange={(e) => { setChr(e.target.value as Chr); log('ndj'); }}>
                <option value="21">Cromosoma 21</option>
                <option value="18">Cromosoma 18</option>
                <option value="13">Cromosoma 13</option>
                <option value="sex">Cromosomas sexuales</option>
              </select>
            </label>
            <div className="row">
              <button className={parent === 'F' ? 'on' : ''} onClick={() => setParent('F')}>♀ Meiosis materna</button>
              <button className={parent === 'M' ? 'on' : ''} onClick={() => setParent('M')}>♂ Meiosis paterna</button>
            </div>
            <div className="row">
              {(['normal', 'MI', 'MII'] as Stage[]).map((s) => (
                <button key={s} className={stage === s ? 'on' : ''} onClick={() => { setStage(s); log('ndj'); }}>{s === 'normal' ? 'Normal' : s === 'MI' ? 'Error en MI' : 'Error en MII'}</button>
              ))}
            </div>
            {stage === 'MII' && (
              <div className="row">
                <span className="muted">Célula con el error:</span>
                {[0, 1].map((c) => <button key={c} className={`small ${cell === c ? 'on' : ''}`} onClick={() => setCell(c)}>Célula {c + 1} ({name(c === 0 ? 'M' : 'P')})</button>)}
              </div>
            )}
          </div>
        </Panel>
        <Panel title="Datos clínicos">
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li>En la trisomía 21 libre, la gran mayoría de los errores son de origen materno, sobre todo en la meiosis I; el riesgo aumenta con la edad materna.</li>
            <li>En meiosis femenina, los ovocitos permanecen detenidos en profase I desde la vida fetal hasta la ovulación, lo que podría favorecer errores de cohesión.</li>
            <li>Error en MI: el gameto disómico lleva los dos homólogos distintos (heterodisomía). Error en MII: lleva dos copias del mismo homólogo (isodisomía en las regiones sin recombinación).</li>
            <li>Un error en la meiosis paterna de XY en MI produce espermatozoides XY (→ 47,XXY) o sin sexuales (→ 45,X).</li>
          </ul>
        </Panel>
        <Simplifications items={[
          'Se sigue un solo par de cromosomas; los demás se segregan normalmente.',
          'No se representa la recombinación (entrecruzamiento), que mezcla segmentos entre homólogos.',
          'En la ovogénesis solo uno de los cuatro productos se convierte en óvulo (los demás son corpúsculos polares); aquí se muestran los cuatro por claridad.',
          'No se consideran la translocación robertsoniana ni el mosaicismo por errores mitóticos poscigóticos.',
        ]} />
      </div>
    </div>
  );
}
