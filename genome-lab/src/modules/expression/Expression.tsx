import { useMemo, useState } from 'react';
import { PageHead, Panel, Tabs, Simplifications, useModuleVisit, Callout, Seq, Stat, PlayerControls, usePlayer, fmt } from '../../components/ui';
import { processGene, transcribe, EXAMPLE_GENE, findORFs } from '../../lib/expression';
import { AMINO_ACIDS, CODON_TABLE, proteinToThree, proteinMass, translate, anticodon } from '../../lib/geneticCode';
import { dnaToRna, reverseComplement, clean } from '../../lib/dna';
import { useStore } from '../../lib/store';

type Tab = 'pipeline' | 'translate' | 'orf' | 'code';

export default function Expression() {
  useModuleVisit('expresion');
  const [tab, setTab] = useState<Tab>('pipeline');
  return (
    <div>
      <PageHead kicker="Módulo 5" title="Expresión génica">
        Del gen a la proteína con algoritmos reales: transcripción, caperuza, empalme (splicing) con comprobación de sitios GU-AG, poliadenilación y traducción codón a codón con el código genético estándar.
      </PageHead>
      <Tabs<Tab> value={tab} onChange={setTab} tabs={[
        { id: 'pipeline', label: 'Gen → ARNm maduro' },
        { id: 'translate', label: 'Traducción en el ribosoma' },
        { id: 'orf', label: 'Marcos de lectura (6 marcos)' },
        { id: 'code', label: 'Código genético' },
      ]} />
      {tab === 'pipeline' && <Pipeline />}
      {tab === 'translate' && <Translation />}
      {tab === 'orf' && <OrfFinder />}
      {tab === 'code' && <CodeTable />}
    </div>
  );
}

function Pipeline() {
  const [gene, setGene] = useState(EXAMPLE_GENE);
  const [excluded, setExcluded] = useState<number[]>([]);
  const log = useStore((s) => s.logExperiment);
  const res = useMemo(() => processGene(gene, excluded), [gene, excluded]);
  const coding = res.segments.map((s) => s.seq).join('');
  const tr = transcribe(coding);
  const exons = res.segments.filter((s) => s.type === 'exon');
  const invalid = /[^ACGTacgt\s]/.test(gene);
  return (
    <div className="split">
      <div className="col">
        <Panel title="1. Gen (hebra codificante 5′→3′)">
          <textarea value={gene} onChange={(e) => { setGene(e.target.value); setExcluded([]); }} aria-label="Gen" />
          <small className="faint">Escribe los exones en MAYÚSCULAS y los intrones en minúsculas. El ejemplo es una secuencia didáctica construida (no es un gen humano).</small>
          {invalid && <Callout kind="bad">Solo se admiten A, C, G y T.</Callout>}
          <div className="seq" style={{ marginTop: 8 }}>
            {res.segments.map((s, i) => (
              <span key={i} className={s.type === 'intron' ? 'intron' : ''} title={`${s.type === 'exon' ? 'Exón' : 'Intrón'} ${s.index}`}>
                {[...s.seq].map((c, j) => <span key={j} className={`b-${c}`}>{s.type === 'intron' ? c.toLowerCase() : c}</span>)}
              </span>
            ))}
          </div>
        </Panel>
        <Panel title="2. Transcripción (ARN polimerasa II)">
          <div className="duplex">
            <div>Codificante 5′-<Seq seq={tr.coding} className="inline" />-3′</div>
            <div>Molde       3′-<Seq seq={tr.template} className="inline" />-5′</div>
            <div style={{ marginTop: 6 }}>pre-ARNm    5′-<Seq seq={tr.preMRNA} className="inline" />-3′</div>
          </div>
          <small className="faint">La polimerasa lee el molde 3′→5′ y sintetiza ARN 5′→3′: el transcrito es igual a la hebra codificante con U en lugar de T.</small>
        </Panel>
        <Panel title="3. Procesamiento del pre-ARNm">
          <div className="col">
            <div className="row">
              <span className="chip ok">Caperuza 5′ (m⁷G unida por enlace 5′-5′ trifosfato)</span>
              <span className="chip ok">Cola poli(A) 3′ (~200–250 A)</span>
              {/AATAAA/.test(coding) ? <span className="chip ok">Señal AAUAAA presente</span> : <span className="chip warn">Sin señal AAUAAA</span>}
            </div>
            {res.introns.length === 0 ? <small>Sin intrones.</small> : (
              <table className="data">
                <thead><tr><th>Intrón</th><th>Longitud</th><th>5′ GU</th><th>3′ AG</th></tr></thead>
                <tbody>
                  {res.introns.map((i) => (
                    <tr key={i.index}><td>{i.index}</td><td>{i.length} nt</td>
                      <td>{i.donorOK ? <span className="chip ok">GU</span> : <span className="chip bad">no canónico</span>}</td>
                      <td>{i.acceptorOK ? <span className="chip ok">AG</span> : <span className="chip bad">no canónico</span>}</td></tr>
                  ))}
                </tbody>
              </table>
            )}
            {res.introns.some((i) => !i.donorOK || !i.acceptorOK) && <Callout kind="bad">Algún intrón no cumple la regla GU-AG (~99 % de los intrones humanos la cumplen). En la célula probablemente no se reconocería como intrón.</Callout>}
            {exons.length > 2 && (
              <div className="col">
                <b style={{ fontSize: 13 }}>Empalme alternativo: incluir exones</b>
                <div className="row">
                  {exons.map((e) => (
                    <button key={e.index} className={`small ${excluded.includes(e.index) ? '' : 'on'}`} disabled={e.index === 1 || e.index === exons.length}
                      onClick={() => { setExcluded((x) => (x.includes(e.index) ? x.filter((y) => y !== e.index) : [...x, e.index])); log('splicing'); }}>
                      Exón {e.index} ({e.seq.length} nt{e.seq.length % 3 === 0 ? ', múltiplo de 3' : ''})
                    </button>
                  ))}
                </div>
                <small className="faint">Omitir un exón cuya longitud no es múltiplo de 3 desplaza el marco de lectura aguas abajo.</small>
              </div>
            )}
          </div>
        </Panel>
      </div>
      <div className="col">
        <Panel title="ARNm maduro">
          <div className="seq">
            <span className="faint">m⁷G-</span>
            <span className="faint">{res.utr5}</span>
            <Seq seq={res.cds} className="inline" />
            <span className="faint">{res.utr3}</span>
            <span className="faint">-A(n)</span>
          </div>
          <div className="legend" style={{ marginTop: 6 }}><span>gris: UTR 5′ y 3′</span><span>color: secuencia codificante (CDS)</span></div>
        </Panel>
        <Panel title="Proteína">
          {res.translation ? (
            <div className="col">
              <div className="mono" style={{ fontSize: 18, letterSpacing: 2 }}>{res.translation.protein || '—'}</div>
              <small className="mono">{proteinToThree(res.translation.protein)}</small>
              <div className="grid g3">
                <Stat label="Aminoácidos" value={res.translation.protein.length} />
                <Stat label="Masa aprox." value={`${fmt(proteinMass(res.translation.protein) / 1000, 2)} kDa`} />
                <Stat label="Stop" value={res.translation.stoppedAtStop ? res.translation.steps[res.translation.steps.length - 1].codon : 'no'} />
              </div>
              {!res.translation.stoppedAtStop && <Callout kind="bad">No hay codón de terminación en el marco: la traducción llegaría al final del ARNm (en la célula, ARNm sin stop se degradan por la vía «non-stop decay»).</Callout>}
            </div>
          ) : <Callout kind="bad">No hay ningún AUG en el ARNm maduro: no se inicia la traducción.</Callout>}
        </Panel>
        <Simplifications items={[
          'El inicio se asigna al primer AUG del ARNm maduro (modelo de barrido del ribosoma); no se evalúa el contexto Kozak ni AUG alternativos.',
          'Intrones marcados por el usuario: no se predicen sitios de empalme; solo se comprueban los dinucleótidos GU-AG.',
          'No se modelan el punto de ramificación, el tracto de polipirimidinas ni los potenciadores/silenciadores de empalme.',
          'La cola poli(A) y la caperuza se representan de forma simbólica.',
        ]} />
      </div>
    </div>
  );
}

function Translation() {
  const [raw, setRaw] = useState('AUGGCUUCAAAGGUUGAACGCUGGCUUUAUUAA');
  const mrna = clean(raw).replace(/T/g, 'U');
  const start = mrna.indexOf('AUG');
  const t = useMemo(() => (start >= 0 ? translate(mrna, start) : null), [mrna, start]);
  const steps = t?.steps.length ?? 0;
  const player = usePlayer(steps, 650);
  const k = Math.min(player.t, steps);
  const W = 760;
  const cw = 54;
  const visibleFrom = Math.max(0, k - 6);
  const current = t?.steps[k - 1];
  const chain = t ? t.steps.slice(0, k).filter((s) => s.aa !== '*').map((s) => s.aa) : [];
  return (
    <div className="split">
      <div className="col">
        <Panel title="Ribosoma">
          {!t ? <Callout kind="bad">El ARNm no contiene AUG.</Callout> : (
            <>
              <div className="scroll-x">
                <svg viewBox={`0 0 ${W} 300`} width="100%" style={{ minWidth: 560 }} aria-label="Traducción">
                  {/* ribosoma */}
                  <ellipse cx={W / 2 - 10} cy={150} rx={170} ry={60} fill="rgba(167,139,250,0.14)" stroke="#a78bfa" strokeWidth={2} />
                  <ellipse cx={W / 2 - 10} cy={95} rx={130} ry={45} fill="rgba(79,209,255,0.12)" stroke="#4fd1ff" strokeWidth={2} />
                  {['E', 'P', 'A'].map((s, i) => (
                    <text key={s} x={W / 2 - 10 + (i - 1) * cw - 0} y={210} textAnchor="middle" fontSize={13} fill="#95a3c3" fontWeight={700}>{s}</text>
                  ))}
                  {/* ARNm */}
                  <line x1={10} x2={W - 10} y1={178} y2={178} stroke="#ff8fd0" strokeWidth={3} />
                  {t.steps.map((s, i) => {
                    const x = W / 2 - 10 + (i - (k - 1) + 1) * cw; // el codón actual ocupa el sitio A
                    if (x < -cw || x > W + cw) return null;
                    return (
                      <g key={i}>
                        {[...s.codon].map((c, j) => (
                          <text key={j} x={x - 14 + j * 14} y={196} textAnchor="middle" fontSize={15} fontFamily="JetBrains Mono" fill={`var(--${c})`}>{c}</text>
                        ))}
                      </g>
                    );
                  })}
                  {/* ARNt en P y A */}
                  {current && [-1, 0].map((off) => {
                    const s = t.steps[k - 1 + off];
                    if (!s) return null;
                    const x = W / 2 - 10 + (off + 1) * cw; // off −1 → sitio P, 0 → sitio A
                    if (s.aa === '*') {
                      return <g key={off}><rect x={x - 24} y={120} width={48} height={40} rx={8} fill="rgba(255,107,129,0.2)" stroke="#ff6b81" /><text x={x} y={145} textAnchor="middle" fontSize={11} fill="#ffb3c0">eRF1</text></g>;
                    }
                    return (
                      <g key={off}>
                        <path d={`M${x - 18} 160 L${x - 18} 120 Q${x} 100 ${x + 18} 120 L${x + 18} 160`} fill="rgba(61,220,151,0.12)" stroke="#3ddc97" strokeWidth={2} />
                        <text x={x} y={172} textAnchor="middle" fontSize={11} fontFamily="JetBrains Mono" fill="#3ddc97">{[...s.anticodon].reverse().join('')}</text>
                        <circle cx={x} cy={98} r={15} fill="#ffc857" />
                        <text x={x} y={102} textAnchor="middle" fontSize={10} fill="#111" fontWeight={700}>{AMINO_ACIDS[s.aa].three}</text>
                      </g>
                    );
                  })}
                  {/* cadena polipeptídica */}
                  {chain.slice(0, -1).slice(-8).map((aa, i, arr) => (
                    <g key={i}>
                      <circle cx={W / 2 - 10 - 26 - (arr.length - 1 - i) * 32} cy={60 - (arr.length - 1 - i) * 4} r={14} fill="#ffc857" opacity={0.85} />
                      <text x={W / 2 - 10 - 26 - (arr.length - 1 - i) * 32} y={64 - (arr.length - 1 - i) * 4} textAnchor="middle" fontSize={10} fill="#111" fontWeight={700}>{AMINO_ACIDS[aa].three}</text>
                    </g>
                  ))}
                  <text x={20} y={290} fontSize={11} fill="#65739a">5′</text>
                  <text x={W - 30} y={290} fontSize={11} fill="#65739a">3′</text>
                  <text x={W / 2} y={286} textAnchor="middle" fontSize={11} fill="#65739a">el ribosoma avanza 5′→3′ de codón en codón (visible desde el codón {visibleFrom + 1})</text>
                </svg>
              </div>
              <PlayerControls {...player} max={steps} label={`Codón ${k}/${steps}`} />
            </>
          )}
        </Panel>
        {current && (
          <Panel title={`Paso ${k}`}>
            {current.aa === '*' ? (
              <p>Codón <b className="mono">{current.codon}</b> en el sitio A: no existe ARNt para él. Un factor de liberación (eRF1) lo reconoce y se libera la proteína.</p>
            ) : (
              <p>Codón <b className="mono">{current.codon}</b> · anticodón del ARNt <b className="mono">5′-{current.anticodon}-3′</b> → <b>{AMINO_ACIDS[current.aa].name}</b> ({AMINO_ACIDS[current.aa].three}).
                {k === 1 ? ' El ARNt iniciador (Met-ARNtᵢ) entra directamente al sitio P.' : ' La peptidil transferasa (ARNr de la subunidad grande, una ribozima) forma el enlace peptídico.'}</p>
            )}
          </Panel>
        )}
      </div>
      <div className="col">
        <Panel title="ARNm (5′→3′)">
          <textarea value={raw} onChange={(e) => { setRaw(e.target.value); player.setT(0); }} />
          <small className="faint">Se aceptan T o U. La traducción empieza en el primer AUG.</small>
        </Panel>
        <Panel title="Polipéptido">
          <div className="mono" style={{ fontSize: 17 }}>{chain.length ? `H₂N-${chain.map((a) => AMINO_ACIDS[a].three).join('-')}${current?.aa === '*' ? '-COOH' : '…'}` : '—'}</div>
          {t && <small className="faint">Proteína completa: {t.protein} ({t.protein.length} aa)</small>}
        </Panel>
        <Simplifications items={[
          'Emparejamiento codón-anticodón estrictamente de Watson-Crick; en realidad la tercera posición admite balanceo (wobble, p. ej. G·U o inosina), por lo que un mismo ARNt lee varios codones.',
          'No se muestran los factores de iniciación, elongación (eEF1A, eEF2) ni el gasto de GTP.',
          'El anticodón se dibuja 3′→5′ para alinearlo con el codón; se informa también 5′→3′.',
        ]} />
      </div>
    </div>
  );
}

function OrfFinder() {
  const [raw, setRaw] = useState('CCATGAAACGCATTAGCACCACCATTACCACCACCATCACCATTACCACAGGTAACGGTGCGGGCTGACGCGTACAGG');
  const seq = clean(raw).replace(/U/g, 'T');
  const [minAA, setMinAA] = useState(5);
  const fwd = useMemo(() => findORFs(seq, minAA).map((o) => ({ ...o, strand: '+' as const })), [seq, minAA]);
  const rev = useMemo(() => findORFs(reverseComplement(seq), minAA).map((o) => ({ ...o, strand: '−' as const })), [seq, minAA]);
  const all = [...fwd, ...rev].sort((a, b) => b.protein.length - a.protein.length);
  return (
    <div className="split">
      <Panel title="Secuencia de ADN">
        <textarea value={raw} onChange={(e) => setRaw(e.target.value)} />
        <label className="field" style={{ width: 200, marginTop: 8 }}>Longitud mínima (aa)
          <input type="number" min={1} value={minAA} onChange={(e) => setMinAA(Math.max(1, Number(e.target.value) || 1))} />
        </label>
        <div className="col" style={{ marginTop: 10 }}>
          {[0, 1, 2].map((f) => (
            <div key={f}>
              <small className="faint">Marco +{f + 1}</small>
              <div className="seq" style={{ fontSize: 12 }}>{translate(dnaToRna(seq), f).steps.map((s) => s.aa).join('') || '—'}</div>
            </div>
          ))}
        </div>
      </Panel>
      <div className="col">
        <Panel title={`ORF encontrados (${all.length})`}>
          {all.length === 0 ? <small>No hay ORF AUG…stop con esa longitud mínima.</small> : (
            <table className="data">
              <thead><tr><th>Hebra</th><th>Marco</th><th>Posición</th><th>aa</th><th>Proteína</th></tr></thead>
              <tbody>
                {all.map((o, i) => (
                  <tr key={i}><td>{o.strand}</td><td>{o.frame + 1}</td><td className="mono">{o.start + 1}–{o.end}</td><td>{o.protein.length}</td><td className="mono" style={{ wordBreak: 'break-all' }}>{o.protein}</td></tr>
                ))}
              </tbody>
            </table>
          )}
          <small className="faint">Posiciones referidas a la hebra en la que está el ORF (en la hebra − se cuentan sobre el complemento inverso).</small>
        </Panel>
        <Simplifications items={['Un ORF es una predicción: no garantiza que exista una proteína real (faltan promotor, contexto de inicio y evidencia experimental).']} />
      </div>
    </div>
  );
}

function CodeTable() {
  const B = ['U', 'C', 'A', 'G'];
  const [sel, setSel] = useState<string | null>('AUG');
  const aa = sel ? CODON_TABLE[sel] : null;
  const groupColor: Record<string, string> = { 'no polar': '#ffc857', 'polar sin carga': '#3ddc84', 'ácido (carga −)': '#ff6b81', 'básico (carga +)': '#4ea8ff', aromático: '#a78bfa', stop: '#94a3b8' };
  return (
    <div className="split">
      <Panel title="Código genético estándar (ARNm 5′→3′)">
        <div className="scroll-x">
          <table className="data" style={{ textAlign: 'center' }}>
            <thead><tr><th>1.ª</th>{B.map((b) => <th key={b} style={{ textAlign: 'center' }}>2.ª = {b}</th>)}</tr></thead>
            <tbody>
              {B.map((a) => (
                <tr key={a}>
                  <th style={{ textAlign: 'center' }}>{a}</th>
                  {B.map((b) => (
                    <td key={b}>
                      {B.map((c) => {
                        const codon = a + b + c;
                        const x = CODON_TABLE[codon];
                        return (
                          <div key={c} onClick={() => setSel(codon)} style={{ cursor: 'pointer', padding: '2px 4px', borderRadius: 6, background: sel === codon ? 'rgba(79,209,255,0.25)' : 'transparent', color: groupColor[AMINO_ACIDS[x].group] }} className="mono">
                            {codon} {AMINO_ACIDS[x].three}
                          </div>
                        );
                      })}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="legend">{Object.entries(groupColor).map(([g, c]) => <span key={g}><i style={{ background: c }} />{g}</span>)}</div>
      </Panel>
      <div className="col">
        {sel && aa && (
          <Panel title={`Codón ${sel}`}>
            <p><b>{AMINO_ACIDS[aa].name}</b> ({AMINO_ACIDS[aa].three}{aa !== '*' ? ` / ${aa}` : ''}) · {AMINO_ACIDS[aa].group}</p>
            <p className="muted">Anticodón (Watson-Crick): <span className="mono">5′-{anticodon(sel)}-3′</span></p>
            {aa !== '*' && <p className="muted">Codones sinónimos: {Object.keys(CODON_TABLE).filter((k) => CODON_TABLE[k] === aa).join(', ')}</p>}
            {sel === 'AUG' && <Callout kind="info">AUG es el codón de inicio y codifica metionina.</Callout>}
            {aa === '*' && <Callout kind="info">Codón de terminación: lo reconocen factores de liberación, no ARNt.</Callout>}
          </Panel>
        )}
        <Panel title="Propiedades del código">
          <ul style={{ margin: 0, paddingLeft: 18 }}>
            <li>Tripletes: 64 codones (61 con sentido, 3 de terminación).</li>
            <li>Degenerado (redundante): la mayoría de aminoácidos tienen varios codones.</li>
            <li>No ambiguo: cada codón codifica un único aminoácido.</li>
            <li>Casi universal: el genoma mitocondrial humano usa variantes (p. ej., UGA = Trp, AUA = Met; AGA/AGG actúan como terminación).</li>
          </ul>
        </Panel>
      </div>
    </div>
  );
}
