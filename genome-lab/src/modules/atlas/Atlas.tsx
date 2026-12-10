import { useMemo, useState } from 'react';
import { PageHead, Panel, Tabs, Simplifications, useModuleVisit, Toggle, Callout } from '../../components/ui';
import { Stage } from '../../three/Stage';
import { HelixModel, RnaHairpin, Nucleosome, ChromatinFiber, ChromatinLoops, Chromosome3D, B_DNA, A_RNA, HISTONE_COLORS } from '../../three/structures';
import { MoleculeView, HBonds } from '../../three/MoleculeView';
import { nucleotide, basePair, ELEMENT_NAME, type Atom, type BaseName } from '../../three/molecules';
import { validate, complement } from '../../lib/dna';
import { CHROMOSOMES, morphology, centromericIndex, type ChrId } from '../../lib/karyotype';
import { useStore } from '../../lib/store';

type Tab = 'helix' | 'nucleotide' | 'pair' | 'rna' | 'chromatin' | 'chromosome';

export default function Atlas() {
  useModuleVisit('atlas');
  const [tab, setTab] = useState<Tab>('helix');
  return (
    <div>
      <PageHead kicker="Módulo 1" title="Atlas molecular 3D">
        Explora la organización del material genético desde el átomo hasta el cromosoma. Gira con un dedo, amplía con dos y toca las estructuras para identificarlas.
      </PageHead>
      <Tabs<Tab>
        value={tab}
        onChange={setTab}
        tabs={[
          { id: 'helix', label: 'Doble hélice' },
          { id: 'nucleotide', label: 'Nucleótidos' },
          { id: 'pair', label: 'Pares de bases y enlaces' },
          { id: 'rna', label: 'ARN' },
          { id: 'chromatin', label: 'Cromatina' },
          { id: 'chromosome', label: 'Cromosomas' },
        ]}
      />
      {tab === 'helix' && <HelixTab />}
      {tab === 'nucleotide' && <NucleotideTab />}
      {tab === 'pair' && <PairTab />}
      {tab === 'rna' && <RnaTab />}
      {tab === 'chromatin' && <ChromatinTab />}
      {tab === 'chromosome' && <ChromosomeTab />}
    </div>
  );
}

function HelixTab() {
  const [input, setInput] = useState('ATGCGTACCGGATTACAGCT');
  const [sel, setSel] = useState<number | null>(null);
  const [hb, setHb] = useState(true);
  const [rot, setRot] = useState(true);
  const v = validate(input, 'DNA');
  const seq = v.ok ? v.seq.slice(0, 42) : 'ATGCGTACCGGATTACAGCT';
  const turns = seq.length / B_DNA.bpPerTurn;
  return (
    <div className="split">
      <Stage height={560} camera={[0, 0, 11]} autoRotate={rot}>
        <HelixModel seq={seq} selected={sel} onSelect={setSel} showHBonds={hb} />
      </Stage>
      <div className="col">
        <Panel title="Secuencia (hebra 5′→3′)">
          <textarea value={input} onChange={(e) => setInput(e.target.value)} aria-label="Secuencia de ADN" />
          {!v.ok && <Callout kind="bad">{v.message} Se muestra la secuencia de ejemplo.</Callout>}
          <small>Máximo 42 pb para el modelo 3D ({seq.length} pb ≈ {turns.toFixed(2)} vueltas).</small>
          <div className="row" style={{ marginTop: 8 }}>
            <Toggle label="Puentes de hidrógeno" checked={hb} onChange={setHb} />
            <Toggle label="Rotación automática" checked={rot} onChange={setRot} />
          </div>
        </Panel>
        <Panel title="Par seleccionado">
          {sel === null ? (
            <small>Toca un par de bases o un fosfato en el modelo.</small>
          ) : (
            <div className="col">
              <div className="row">
                <span className="chip">Posición {sel + 1}</span>
                <span className="chip">{seq[sel]}·{complement(seq, 'DNA')[sel]}</span>
                <span className="chip ok">{'GC'.includes(seq[sel]) ? 3 : 2} puentes de H</span>
              </div>
              <small>
                {'AG'.includes(seq[sel]) ? 'Purina' : 'Pirimidina'} ({seq[sel]}) frente a {'AG'.includes(seq[sel]) ? 'pirimidina' : 'purina'} ({complement(seq, 'DNA')[sel]}):
                cada par tiene un anillo doble y uno simple, por eso el diámetro de la hélice es constante (~2 nm).
              </small>
            </div>
          )}
        </Panel>
        <Panel title="Parámetros de la forma B">
          <table className="data">
            <tbody>
              <tr><td>Sentido de giro</td><td>Dextrógiro</td></tr>
              <tr><td>Pares por vuelta</td><td>≈ 10,5</td></tr>
              <tr><td>Elevación por par</td><td>≈ 0,34 nm</td></tr>
              <tr><td>Paso de hélice</td><td>≈ 3,4–3,6 nm</td></tr>
              <tr><td>Diámetro</td><td>≈ 2 nm</td></tr>
              <tr><td>Surcos</td><td>Mayor y menor (las hebras no están a 180°)</td></tr>
            </tbody>
          </table>
        </Panel>
        <Simplifications items={[
          'Esqueleto y bases representados como cilindros y esferas, no como átomos.',
          'Parámetros promedio de la forma B; el ADN real varía localmente según la secuencia.',
          'El desfase angular entre hebras (150°) es una aproximación para mostrar los surcos mayor y menor.',
        ]} />
      </div>
    </div>
  );
}

function NucleotideTab() {
  const [base, setBase] = useState<BaseName>('A');
  const [sugar, setSugar] = useState<'desoxirribosa' | 'ribosa'>('desoxirribosa');
  const [atom, setAtom] = useState<Atom | null>(null);
  const [labels, setLabels] = useState(true);
  const [showH, setShowH] = useState(true);
  const effBase: BaseName = sugar === 'ribosa' && base === 'T' ? 'U' : sugar === 'desoxirribosa' && base === 'U' ? 'T' : base;
  const mol = useMemo(() => nucleotide(effBase, sugar), [effBase, sugar]);
  const formula = useMemo(() => {
    const c: Record<string, number> = {};
    mol.atoms.forEach((a) => (c[a.el] = (c[a.el] ?? 0) + 1));
    return c;
  }, [mol]);
  const bondsOf = atom ? mol.bonds.filter((b) => b.a === atom.id || b.b === atom.id) : [];
  return (
    <div className="split">
      <Stage height={560} camera={[0, 0, 16]}>
        <MoleculeView mol={mol} selected={atom?.id} onSelect={setAtom} labels={labels} showH={showH} />
      </Stage>
      <div className="col">
        <Panel title="Construir nucleótido">
          <div className="col">
            <div className="row">
              {(['A', 'G', 'C', sugar === 'ribosa' ? 'U' : 'T'] as BaseName[]).map((b) => (
                <button key={b} className={effBase === b ? 'on' : ''} onClick={() => { setBase(b); setAtom(null); }}>
                  <b style={{ color: `var(--${b})` }}>{b}</b>
                </button>
              ))}
            </div>
            <div className="row">
              <button className={sugar === 'desoxirribosa' ? 'on' : ''} onClick={() => { setSugar('desoxirribosa'); setAtom(null); }}>Desoxirribosa (ADN)</button>
              <button className={sugar === 'ribosa' ? 'on' : ''} onClick={() => { setSugar('ribosa'); setAtom(null); }}>Ribosa (ARN)</button>
            </div>
            <div className="row">
              <Toggle label="Nombres de átomos" checked={labels} onChange={setLabels} />
              <Toggle label="Hidrógenos de la base" checked={showH} onChange={setShowH} />
            </div>
          </div>
        </Panel>
        <Panel title={mol.name}>
          <div className="row" style={{ marginBottom: 8 }}>
            {Object.entries(formula).map(([el, n]) => (
              <span key={el} className="chip">{el}{n > 1 ? n : ''}</span>
            ))}
          </div>
          <small>
            Base: {'AG'.includes(effBase) ? 'purina (dos anillos fusionados)' : 'pirimidina (un anillo)'}. Unida al C1′ de la pentosa por un enlace N-glicosídico
            ({'AG'.includes(effBase) ? 'N9' : 'N1'}–C1′). El fosfato se une al C5′ mediante un enlace fosfoéster; el 3′-OH permite enlazar el siguiente nucleótido (enlace fosfodiéster).
          </small>
          <div className="legend" style={{ marginTop: 10 }}>
            <span><i style={{ background: '#9aa3b5' }} />C</span>
            <span><i style={{ background: '#4f7dff' }} />N</span>
            <span><i style={{ background: '#ff4d4d' }} />O</span>
            <span><i style={{ background: '#ff9f1c' }} />P</span>
            <span><i style={{ background: '#f4f6fb' }} />H</span>
            <span><i style={{ background: '#5eead4' }} />Enlace glicosídico</span>
            <span><i style={{ background: '#ffb347' }} />Enlace fosfoéster</span>
          </div>
        </Panel>
        <Panel title="Átomo seleccionado">
          {atom ? (
            <div className="col">
              <div className="row"><span className="chip ok">{atom.id}</span><span className="chip">{ELEMENT_NAME[atom.el]}</span></div>
              {atom.role && <small>{atom.role}</small>}
              <small>Enlaces: {bondsOf.map((b) => `${b.a}${b.order === 2 ? '=' : '–'}${b.b}${b.kind && b.kind !== 'anillo' && b.kind !== 'exocíclico' ? ` (${b.kind})` : ''}`).join(', ')}</small>
            </div>
          ) : (
            <small>Toca un átomo del modelo.</small>
          )}
        </Panel>
        <Simplifications items={[
          'Geometría idealizada: anillos como polígonos regulares y sustituyentes radiales; distancias y ángulos aproximados.',
          'La pentosa se dibuja casi plana (en realidad adopta conformaciones de sobre, C2′-endo en la forma B).',
          'Los dobles enlaces siguen una estructura de Kekulé; en realidad los electrones están deslocalizados en el anillo.',
          'Solo se dibujan los hidrógenos de la base; el fosfato se representa sin protones (carga negativa a pH fisiológico).',
        ]} />
      </div>
    </div>
  );
}

function PairTab() {
  const [pair, setPair] = useState<'AT' | 'GC' | 'AU'>('GC');
  const [atom, setAtom] = useState<Atom | null>(null);
  const bp = useMemo(() => basePair(pair[0] as 'A' | 'G', pair[1] as 'T' | 'C' | 'U'), [pair]);
  const shift = useMemo<[number, number, number]>(() => {
    const all = [...bp.purine.atoms, ...bp.pyrimidine.atoms];
    const c = all.reduce((s, a) => [s[0] + a.p[0], s[1] + a.p[1], 0], [0, 0, 0]);
    return [-c[0] / all.length, -c[1] / all.length, 0];
  }, [bp]);
  return (
    <div className="split">
      <Stage height={540} camera={[0, 0, 15]}>
        <MoleculeView mol={bp.purine} center={false} offset={shift} labels selected={atom?.id} onSelect={setAtom} />
        <MoleculeView mol={bp.pyrimidine} center={false} offset={shift} labels selected={atom?.id} onSelect={setAtom} />
        <HBonds bonds={bp.hbonds} shift={shift} />
      </Stage>
      <div className="col">
        <Panel title="Par de bases de Watson-Crick">
          <div className="row">
            {(['GC', 'AT', 'AU'] as const).map((p) => (
              <button key={p} className={pair === p ? 'on' : ''} onClick={() => setPair(p)}>{p[0]}·{p[1]}</button>
            ))}
          </div>
          <table className="data" style={{ marginTop: 10 }}>
            <thead><tr><th>Puente</th><th>Donador → aceptor</th></tr></thead>
            <tbody>
              {bp.hbonds.map((h) => (
                <tr key={h.label}><td className="mono">{h.label}</td><td>{h.label.includes('–H···') ? 'purina dona H' : 'pirimidina dona H'}</td></tr>
              ))}
            </tbody>
          </table>
          <p className="muted" style={{ marginTop: 10 }}>
            {pair === 'GC'
              ? 'G·C forma 3 puentes de hidrógeno: los dúplex ricos en GC suelen ser más estables, aunque la contribución principal a la estabilidad es el apilamiento de bases.'
              : `${pair[0]}·${pair[1]} forma 2 puentes de hidrógeno.${pair === 'AU' ? ' El uracilo (ARN) carece del grupo 5-metilo de la timina pero empareja igual con A.' : ''}`}
          </p>
        </Panel>
        <Panel title="Átomo seleccionado">
          {atom ? <small><b>{atom.id}</b> · {ELEMENT_NAME[atom.el]} {atom.role ? `· ${atom.role}` : ''}</small> : <small>Toca un átomo.</small>}
        </Panel>
        <Simplifications items={[
          'Bases en un mismo plano con distancias donador–aceptor ajustadas a ≈2,9 Å por mínimos cuadrados; la geometría real incluye torsión de hélice (propeller twist).',
          'No se muestran los azúcares ni las interacciones de apilamiento con pares vecinos.',
        ]} />
      </div>
    </div>
  );
}

function RnaTab() {
  const [sel, setSel] = useState<number | null>(null);
  const [view, setView] = useState<'hairpin' | 'duplex'>('hairpin');
  const stem = 'GCGAUC';
  const loop = 'UUCG';
  return (
    <div className="split">
      <Stage height={540} camera={[0, 0, 10]} autoRotate>
        {view === 'hairpin' ? <RnaHairpin stem={stem} loop={loop} selected={sel} onSelect={setSel} /> : <HelixModel seq={'GCATGGCTAGCTAG'} form={A_RNA} strand2Kind="RNA" />}
      </Stage>
      <div className="col">
        <Panel title="Estructura del ARN">
          <div className="row">
            <button className={view === 'hairpin' ? 'on' : ''} onClick={() => setView('hairpin')}>Horquilla (tallo-bucle)</button>
            <button className={view === 'duplex' ? 'on' : ''} onClick={() => setView('duplex')}>Hélice tipo A</button>
          </div>
          <p className="muted" style={{ marginTop: 10 }}>
            El ARN suele ser monocatenario, pero se pliega sobre sí mismo formando tallos de pares complementarios y bucles. La horquilla mostrada tiene
            un tallo de 6 pb ({stem}/{complement(stem, 'RNA').split('').reverse().join('')}) y un tetrabucle {loop}. Las regiones dúplex del ARN adoptan la forma A
            (≈11 pb por vuelta, más ancha y compacta que la forma B).
          </p>
          {view === 'duplex' && <Callout kind="info">Modelo de dúplex en forma A con secuencia ilustrativa; se colorea con el código de bases del ADN para comparar la geometría.</Callout>}
        </Panel>
        <Panel title="ADN frente a ARN">
          <table className="data">
            <thead><tr><th></th><th>ADN</th><th>ARN</th></tr></thead>
            <tbody>
              <tr><td>Azúcar</td><td>2′-desoxirribosa</td><td>Ribosa (2′-OH)</td></tr>
              <tr><td>Bases</td><td>A, G, C, T</td><td>A, G, C, U</td></tr>
              <tr><td>Hebras</td><td>Dos, antiparalelas</td><td>Generalmente una</td></tr>
              <tr><td>Hélice típica</td><td>Forma B</td><td>Forma A (regiones dúplex)</td></tr>
              <tr><td>Estabilidad química</td><td>Mayor</td><td>Menor: el 2′-OH favorece la hidrólisis alcalina</td></tr>
            </tbody>
          </table>
        </Panel>
        <Simplifications items={['El bucle se dibuja como un arco; su conformación real depende de la secuencia (el tetrabucle UUCG tiene una estructura específica).', 'Representación de esqueleto y esferas, no atómica.']} />
      </div>
    </div>
  );
}

const LEVELS = [
  { id: 0, name: 'Doble hélice', size: '≈ 2 nm', text: 'El ADN desnudo: una doble hélice dextrógira de unos 2 nm de diámetro.' },
  { id: 1, name: 'Nucleosoma', size: '≈ 11 nm', text: 'Unos 147 pb enrollados ≈1,65 vueltas superhelicoidales levógiras alrededor de un octámero de histonas (2 × H2A, H2B, H3, H4). La histona H1 se une al ADN espaciador.' },
  { id: 2, name: 'Fibra de 10 nm ("collar de perlas")', size: '≈ 11 nm', text: 'Nucleosomas separados por ADN espaciador de longitud variable (≈ 20–80 pb).' },
  { id: 3, name: 'Fibra de 30 nm (modelo clásico)', size: '≈ 30 nm', text: 'Modelo de solenoide con ~6 nucleosomas por vuelta. Su existencia in vivo está en discusión: estudios recientes sugieren que la cromatina en el núcleo es más irregular.' },
  { id: 4, name: 'Bucles y dominios', size: '≈ 300 nm', text: 'La fibra forma bucles anclados en su base (cohesina, CTCF), organizados en dominios de asociación topológica (TAD).' },
  { id: 5, name: 'Cromosoma metafásico', size: '≈ 1400 nm', text: 'Máxima condensación durante la mitosis: dos cromátidas hermanas unidas por el centrómero.' },
];

function ChromatinTab() {
  const [level, setLevel] = useState(1);
  const [sel, setSel] = useState<string | null>(null);
  const L = LEVELS[level];
  const cam: Record<number, [number, number, number]> = { 0: [0, 0, 9], 1: [0, 4, 20], 2: [0, 10, 95], 3: [0, 10, 75], 4: [0, 40, 380], 5: [0, 0, 26] };
  return (
    <div className="split">
      <Stage key={level} height={560} camera={cam[level]} autoRotate={level !== 1}>
        {level === 0 && <HelixModel seq="ATGCGTACCGGATTACAGCTAG" showLabels={false} />}
        {level === 1 && <Nucleosome onSelect={setSel} selected={sel} />}
        {level === 2 && <ChromatinFiber kind="beads" />}
        {level === 3 && <ChromatinFiber kind="solenoid" />}
        {level === 4 && <ChromatinLoops />}
        {level === 5 && <Chromosome3D info={CHROMOSOMES[0]} maxLength={CHROMOSOMES[0].lengthMb} onSelect={setSel} selected={sel} />}
      </Stage>
      <div className="col">
        <Panel title="Niveles de compactación">
          <div className="col">
            {LEVELS.map((l) => (
              <button key={l.id} className={level === l.id ? 'on' : ''} style={{ justifyContent: 'space-between' }} onClick={() => { setLevel(l.id); setSel(null); }}>
                <span>{l.id + 1}. {l.name}</span>
                <span className="mono faint">{l.size}</span>
              </button>
            ))}
          </div>
        </Panel>
        <Panel title={L.name}>
          <p className="muted">{L.text}</p>
          {level === 1 && (
            <>
              <div className="legend">
                {Object.entries(HISTONE_COLORS).map(([k, c]) => (
                  <span key={k}><i style={{ background: c }} />{k}</span>
                ))}
                <span><i style={{ background: '#7cc8ff' }} />ADN</span>
              </div>
              {sel && <Callout kind="info"><b>{sel}</b>: {HISTONE_INFO[sel] ?? ''}</Callout>}
            </>
          )}
          {level === 5 && sel && <Callout kind="info"><b>{sel}</b>: {CHROMOSOME_PARTS[sel]}</Callout>}
        </Panel>
        <Simplifications items={[
          'Las histonas se dibujan como esferas; en realidad son proteínas con un dominio plegado y colas N-terminales flexibles.',
          'Escalas aproximadas de manual; cada nivel se dibuja con su propia escala.',
          'La fibra de 30 nm se muestra como modelo clásico de solenoide, cuya existencia in vivo se discute.',
          'Los bucles son esquemáticos: no reflejan tamaños ni posiciones reales de dominios.',
        ]} />
      </div>
    </div>
  );
}

const HISTONE_INFO: Record<string, string> = {
  H3: 'Histona del núcleo; con H4 forma el tetrámero (H3–H4)₂ central. Sus colas N-terminales se acetilan y metilan (p. ej., H3K4me3 en promotores activos, H3K27me3 en represión).',
  H4: 'Histona del núcleo, muy conservada; forma el tetrámero con H3. La acetilación de H4K16 descompacta la cromatina.',
  H2A: 'Histona del núcleo; forma dímeros H2A–H2B que flanquean al tetrámero. La variante H2A.X fosforilada (γH2AX) marca roturas de doble cadena.',
  H2B: 'Histona del núcleo; forma dímeros con H2A. Su ubiquitinación se asocia a transcripción activa.',
  H1: 'Histona de unión (linker): se asocia al ADN en la entrada y salida del nucleosoma y favorece la compactación.',
  ADN: 'Unos 147 pb de ADN dan ≈1,65 vueltas superhelicoidales levógiras alrededor del octámero.',
};
const CHROMOSOME_PARTS: Record<string, string> = {
  'cromátida': 'Cada una de las dos copias idénticas (cromátidas hermanas) producidas en la replicación; se separan en la anafase.',
  'centrómero': 'Constricción primaria donde se unen las cromátidas hermanas; ADN satélite α en humanos.',
  'cinetocoro': 'Complejo proteico ensamblado sobre el centrómero al que se unen los microtúbulos del huso.',
  'telómero': 'Repeticiones TTAGGG en los extremos; protegen el cromosoma. La telomerasa los alarga en células germinales y madre.',
};

function ChromosomeTab() {
  const [id, setId] = useState<ChrId>('1');
  const [sel, setSel] = useState<string | null>(null);
  const info = CHROMOSOMES.find((c) => c.id === id)!;
  const max = Math.max(...CHROMOSOMES.map((c) => c.lengthMb));
  const log = useStore((s) => s.logExperiment);
  return (
    <div className="split">
      <Stage height={560} camera={[0, 0, 26]} autoRotate>
        <Chromosome3D info={info} maxLength={max} selected={sel} onSelect={setSel} />
      </Stage>
      <div className="col">
        <Panel title="Cromosoma humano">
          <div className="row" style={{ gap: 6 }}>
            {CHROMOSOMES.map((c) => (
              <button key={c.id} className={`small ${id === c.id ? 'on' : ''}`} style={{ minWidth: 42 }} onClick={() => { setId(c.id); log('atlas-chr'); }}>{c.id}</button>
            ))}
          </div>
        </Panel>
        <Panel title={`Cromosoma ${id}`}>
          <table className="data">
            <tbody>
              <tr><td>Longitud (GRCh38)</td><td className="mono">{info.lengthMb.toFixed(1)} Mb</td></tr>
              <tr><td>Grupo de Denver</td><td>{info.group}</td></tr>
              <tr><td>Morfología</td><td>{morphology(id)}</td></tr>
              <tr><td>Índice centromérico (secuencia)</td><td className="mono">{(centromericIndex(id) * 100).toFixed(0)} %</td></tr>
              <tr><td>Satélites (NOR)</td><td>{info.acrocentric ? 'Sí (brazos p con genes de ARNr)' : 'No'}</td></tr>
            </tbody>
          </table>
          {sel && <Callout kind="info"><b>{sel}</b>: {CHROMOSOME_PARTS[sel]}</Callout>}
        </Panel>
        <Simplifications items={[
          'Altura proporcional a la longitud en pares de bases; en metafase la condensación no es perfectamente proporcional.',
          'El índice centromérico se calcula con coordenadas de secuencia; el índice citogenético medido al microscopio puede diferir (heterocromatina, satélites).',
          'No se dibujan bandas G.',
        ]} />
      </div>
    </div>
  );
}
