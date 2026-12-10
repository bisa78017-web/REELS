import { useMemo, useState } from 'react';
import { PageHead, Panel, Simplifications, useModuleVisit, Toggle, Slider, PlayerControls, usePlayer, Callout } from '../../components/ui';
import { replicationState, maxSteps, ALL_ON, type EnzymeSwitches, type ReplicationParams, type NtState } from '../../lib/replication';
import { useStore } from '../../lib/store';

const ENZ: { key: keyof EnzymeSwitches; name: string; role: string; prok: string; euk: string }[] = [
  { key: 'topoisomerase', name: 'Topoisomerasa', role: 'Corta y vuelve a unir el ADN para aliviar el superenrollamiento positivo por delante de la horquilla.', prok: 'Girasa (topo II), topo IV', euk: 'Topo I y topo II' },
  { key: 'helicase', name: 'Helicasa', role: 'Separa las hebras rompiendo los puentes de hidrógeno (consume ATP).', prok: 'DnaB (5′→3′ sobre la hebra retrasada)', euk: 'CMG (Cdc45-MCM2-7-GINS), 3′→5′ sobre la adelantada' },
  { key: 'primase', name: 'Primasa', role: 'Sintetiza cebadores cortos de ARN; ninguna ADN polimerasa puede iniciar una cadena de novo.', prok: 'DnaG', euk: 'Pol α-primasa (cebador mixto ARN-ADN)' },
  { key: 'polymerase', name: 'ADN polimerasas', role: 'Añaden dNTP al extremo 3′-OH (síntesis 5′→3′) copiando el molde; corrigen errores con exonucleasa 3′→5′.', prok: 'Pol III (síntesis), Pol I (relleno)', euk: 'Pol ε (adelantada), Pol δ (retrasada)' },
  { key: 'primerRemoval', name: 'Eliminación de cebadores', role: 'Retira el ARN de los cebadores y lo sustituye por ADN.', prok: 'Pol I (exonucleasa 5′→3′)', euk: 'ARNasa H2, FEN1 y Pol δ' },
  { key: 'ligase', name: 'ADN ligasa', role: 'Sella las mellas formando el enlace fosfodiéster entre fragmentos de Okazaki.', prok: 'Ligasa (NAD⁺)', euk: 'Ligasa I (ATP)' },
];

const COL: Record<NtState, string> = { none: 'transparent', rna: '#ff5fa2', dna: '#4fd1ff' };

export default function Replication() {
  useModuleVisit('replicacion');
  const [enzymes, setEnzymes] = useState<EnzymeSwitches>(ALL_ON);
  const [okazaki, setOkazaki] = useState(24);
  const [speed, setSpeed] = useState(2);
  const log = useStore((s) => s.logExperiment);
  const params: ReplicationParams = { length: 120, okazaki, primer: 6, speed, supercoilLimit: 3, enzymes };
  const max = maxSteps(params);
  const player = usePlayer(max, 220);
  const st = useMemo(() => replicationState(params, player.t), [player.t, enzymes, okazaki, speed]); // eslint-disable-line

  const W = 860;
  const x0 = 40;
  const dx = (W - 80) / params.length;
  const X = (i: number) => x0 + i * dx;
  const yTop = 80;
  const yBot = 220;
  const yMid = 150;
  const fx = X(st.unwound);
  // Hebras parentales: separadas a la izquierda de la horquilla, juntas a la derecha
  const topPath = `M${X(0)},${yTop} L${Math.max(X(0), fx - 30)},${yTop} Q${fx},${yTop} ${fx + 18},${yMid - 6} L${X(params.length)},${yMid - 6}`;
  const botPath = `M${X(0)},${yBot} L${Math.max(X(0), fx - 30)},${yBot} Q${fx},${yBot} ${fx + 18},${yMid + 6} L${X(params.length)},${yMid + 6}`;
  const showFork = st.unwound > 0;
  const lagActive = st.fragments.find((f) => f.primed && !f.complete && enzymes.polymerase);
  const lastLig = st.fragments.filter((f) => f.ligatedLeft).slice(-1)[0];

  const toggle = (k: keyof EnzymeSwitches, v: boolean) => {
    setEnzymes((e) => ({ ...e, [k]: v }));
    log('replication-toggle');
  };

  return (
    <div>
      <PageHead kicker="Módulo 4" title="Replicación del ADN">
        Simulación de una horquilla de replicación. Avanza, retrocede o inhibe enzimas para ver las consecuencias mecánicas de cada una.
      </PageHead>
      <div className="split">
        <div className="col">
          <Panel title="Horquilla de replicación">
            <div className="scroll-x">
              <svg viewBox={`0 0 ${W} 300`} width="100%" style={{ minWidth: 640 }} role="img" aria-label="Horquilla de replicación">
                <defs>
                  <marker id="ah" markerWidth="8" markerHeight="8" refX="6" refY="4" orient="auto"><path d="M0,0 L8,4 L0,8 z" fill="#95a3c3" /></marker>
                </defs>
                {/* Superenrollamiento por delante */}
                {!enzymes.topoisomerase && st.supercoils > 0 && Array.from({ length: Math.ceil(st.supercoils * 2) }, (_, k) => (
                  <path key={k} d={`M${fx + 30 + k * 22},${yMid - 16} q 11 32 22 0`} stroke="#ffc857" strokeWidth={2} fill="none" opacity={0.8} />
                ))}
                {/* Hebras parentales */}
                <path d={showFork ? topPath : `M${X(0)},${yMid - 6} L${X(params.length)},${yMid - 6}`} stroke="#8a97b8" strokeWidth={5} fill="none" strokeLinecap="round" />
                <path d={showFork ? botPath : `M${X(0)},${yMid + 6} L${X(params.length)},${yMid + 6}`} stroke="#a7b0c9" strokeWidth={5} fill="none" strokeLinecap="round" />
                <text x={X(0) - 6} y={(showFork ? yTop : yMid - 6) + 4} textAnchor="end" fontSize={12} fill="#95a3c3">5′</text>
                <text x={X(0) - 6} y={(showFork ? yBot : yMid + 6) + 4} textAnchor="end" fontSize={12} fill="#95a3c3">3′</text>
                <text x={X(params.length) + 6} y={yMid - 2} fontSize={12} fill="#95a3c3">3′</text>
                <text x={X(params.length) + 6} y={yMid + 14} fontSize={12} fill="#95a3c3">5′</text>
                {/* Hebra adelantada (molde inferior) */}
                {st.leading.map((s, i) => s !== 'none' && i < st.unwound && (
                  <rect key={`l${i}`} x={X(i)} y={yBot - 18} width={dx + 0.4} height={8} fill={COL[s]} />
                ))}
                {/* Hebra retrasada (molde superior) */}
                {st.lagging.map((s, i) => s !== 'none' && i < st.unwound && (
                  <rect key={`g${i}`} x={X(i)} y={yTop + 10} width={dx + 0.4} height={8} fill={s === 'dna' ? '#a78bfa' : COL[s]} />
                ))}
                {/* Límites de fragmentos de Okazaki y mellas */}
                {st.fragments.map((f) => f.primed && (
                  <g key={`f${f.k}`}>
                    {f.k > 0 && !f.ligatedLeft && f.complete && (
                      <line x1={X(st.fragments[f.k - 1].primerRemoved ? st.fragments[f.k - 1].primerFrom : f.from)} x2={X(st.fragments[f.k - 1].primerRemoved ? st.fragments[f.k - 1].primerFrom : f.from)} y1={yTop + 6} y2={yTop + 22} stroke="#ffc857" strokeWidth={2.5} />
                    )}
                    <text x={X((f.from + f.to) / 2)} y={yTop + 36} textAnchor="middle" fontSize={10} fill="#65739a">Ok{f.k + 1}</text>
                  </g>
                ))}
                {/* SSB en hebra simple expuesta */}
                {Array.from({ length: Math.floor(st.unwound / 6) }, (_, k) => {
                  const i = k * 6 + 3;
                  const exposedTop = st.lagging[i] === 'none';
                  return exposedTop ? <circle key={`s${k}`} cx={X(i)} cy={yTop - 6} r={3.5} fill="#5eead4" opacity={0.8} /> : null;
                })}
                {/* Enzimas */}
                {enzymes.helicase && showFork && st.unwound < params.length && (
                  <g><circle cx={fx + 4} cy={yMid} r={16} fill="none" stroke="#3ddc84" strokeWidth={6} /><text x={fx + 4} y={yMid + 34} textAnchor="middle" fontSize={11} fill="#3ddc84">Helicasa</text></g>
                )}
                {enzymes.topoisomerase && st.unwound < params.length && showFork && (
                  <g><ellipse cx={fx + 60} cy={yMid} rx={14} ry={20} fill="rgba(255,200,87,0.25)" stroke="#ffc857" strokeWidth={2} /><text x={fx + 60} y={yMid - 26} textAnchor="middle" fontSize={11} fill="#ffc857">Topo</text></g>
                )}
                {enzymes.polymerase && enzymes.primase && st.unwound > 6 && st.unwound < params.length && (
                  <g><rect x={X(st.unwound) - 34} y={yBot - 30} width={28} height={30} rx={10} fill="rgba(79,209,255,0.3)" stroke="#4fd1ff" /><text x={X(st.unwound) - 20} y={yBot + 22} textAnchor="middle" fontSize={11} fill="#4fd1ff">Pol ε</text></g>
                )}
                {lagActive && (
                  <g><rect x={X(lagActive.synthesizedFrom) - 14} y={yTop + 2} width={28} height={28} rx={10} fill="rgba(167,139,250,0.3)" stroke="#a78bfa" /><text x={X(lagActive.synthesizedFrom)} y={yTop + 48} textAnchor="middle" fontSize={11} fill="#a78bfa">Pol δ</text></g>
                )}
                {enzymes.primase && st.unwound > 0 && st.unwound < params.length && (
                  <g><circle cx={X(Math.max(0, st.unwound - 8))} cy={yTop - 22} r={9} fill="rgba(255,95,162,0.3)" stroke="#ff5fa2" /><text x={X(Math.max(0, st.unwound - 8))} y={yTop - 36} textAnchor="middle" fontSize={11} fill="#ff5fa2">Primasa</text></g>
                )}
                {enzymes.ligase && lastLig && !st.done && (
                  <g><polygon points={`${X(st.fragments[lastLig.k - 1]?.primerFrom ?? lastLig.from)},${yTop + 26} l 8,12 l -16,0 z`} fill="#3ddc84" /><text x={X(st.fragments[lastLig.k - 1]?.primerFrom ?? lastLig.from)} y={yTop + 62} textAnchor="middle" fontSize={11} fill="#3ddc84">Ligasa</text></g>
                )}
                {/* Direcciones */}
                <line x1={X(4)} x2={X(20)} y1={yBot + 40} y2={yBot + 40} stroke="#95a3c3" markerEnd="url(#ah)" />
                <text x={X(22)} y={yBot + 44} fontSize={11} fill="#95a3c3">adelantada 5′→3′ (continua)</text>
                <line x1={X(60)} x2={X(44)} y1={yBot + 40} y2={yBot + 40} stroke="#95a3c3" markerEnd="url(#ah)" />
                <text x={X(62)} y={yBot + 44} fontSize={11} fill="#95a3c3">retrasada 5′→3′ (fragmentos de Okazaki)</text>
                <text x={W - 40} y={yBot + 62} textAnchor="end" fontSize={11} fill="#65739a">avance de la horquilla →</text>
              </svg>
            </div>
            <div className="legend">
              <span><i style={{ background: '#8a97b8' }} />Hebras parentales</span>
              <span><i style={{ background: '#4fd1ff' }} />ADN nuevo (adelantada)</span>
              <span><i style={{ background: '#a78bfa' }} />ADN nuevo (retrasada)</span>
              <span><i style={{ background: '#ff5fa2' }} />Cebador de ARN</span>
              <span><i style={{ background: '#ffc857' }} />Mella / superenrollamiento</span>
              <span><i style={{ background: '#5eead4' }} />SSB/RPA</span>
            </div>
            <div style={{ marginTop: 10 }}>
              <PlayerControls {...player} max={max} label={`Paso ${player.t}/${max} · horquilla en ${st.unwound} pb`} />
            </div>
          </Panel>
          <Panel title="Qué está ocurriendo">
            {st.activity.length === 0 ? <small>Pulsa reproducir o avanza paso a paso.</small> : (
              <ul style={{ margin: 0, paddingLeft: 18 }}>{st.activity.map((a) => <li key={a}>{a}</li>)}</ul>
            )}
            {st.stalled && <Callout kind="bad">{st.stalled}</Callout>}
            {st.done && <Callout kind="ok">Replicación completa sin mellas ni ARN residual.</Callout>}
            {!enzymes.ligase && st.nicks.length > 0 && <Callout kind="bad">{st.nicks.length} mella(s) sin sellar en la hebra retrasada.</Callout>}
          </Panel>
        </div>
        <div className="col">
          <Panel title="Enzimas (activar / inhibir)">
            {ENZ.map((e) => (
              <div key={e.key} style={{ borderBottom: '1px solid var(--line)', padding: '6px 0' }}>
                <Toggle label={<b>{e.name}</b>} checked={enzymes[e.key]} onChange={(v) => toggle(e.key, v)} />
                <small className="muted" style={{ display: 'block' }}>{e.role}</small>
                <small className="faint">Procariotas: {e.prok} · Eucariotas: {e.euk}</small>
              </div>
            ))}
            <button className="small" style={{ marginTop: 8 }} onClick={() => setEnzymes(ALL_ON)}>Restablecer todas</button>
          </Panel>
          <Panel title="Parámetros del modelo">
            <Slider label="Longitud de los fragmentos de Okazaki (modelo)" min={12} max={40} step={2} value={okazaki} onChange={setOkazaki} unit=" nt" />
            <Slider label="Velocidad (pb por paso)" min={1} max={4} value={speed} onChange={setSpeed} />
            <small className="faint">Valores reales: fragmentos de ~1000–2000 nt en bacterias y ~100–200 nt en eucariotas; la horquilla avanza ~1000 nt/s en E. coli y del orden de decenas de nt/s en células humanas.</small>
          </Panel>
          <Simplifications items={[
            'Una sola horquilla y 120 pb; los fragmentos de Okazaki se acortan para que se vean.',
            'Síntesis determinista: todas las enzimas actúan a velocidad constante y sin errores.',
            'El límite de superenrollamiento que detiene la horquilla sin topoisomerasa es un valor didáctico.',
            'Los cebadores de los extremos los completa la horquilla vecina (origen bidireccional); en los extremos de cromosomas lineales esto no es posible (problema de la replicación de los extremos, resuelto por la telomerasa).',
            'No se representan la abrazadera deslizante (PCNA/β), el cargador de la abrazadera ni el trombón de la hebra retrasada.',
          ]} />
        </div>
      </div>
    </div>
  );
}
