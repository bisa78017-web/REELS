import { useMemo, useState } from 'react';
import { PageHead, Panel, Tabs, Simplifications, useModuleVisit, Callout, fraction, Stat, fmt } from '../../components/ui';
import * as PN from '../../lib/punnett';
import { useStore } from '../../lib/store';
import Pedigree from './Pedigree';

type Tab = 'punnett' | 'mendel' | 'pedigree' | 'hw';

export default function Inheritance() {
  useModuleVisit('herencia');
  const [tab, setTab] = useState<Tab>('punnett');
  return (
    <div>
      <PageHead kicker="Módulo 2" title="Laboratorio de herencia">
        Cruzamientos con cuadros de Punnett generados a partir de los gametos reales de cada progenitor, experimentos de Mendel, análisis de pedigríes con cálculo bayesiano exacto y genética de poblaciones.
      </PageHead>
      <Tabs<Tab> value={tab} onChange={setTab} tabs={[
        { id: 'punnett', label: 'Cuadro de Punnett' },
        { id: 'mendel', label: 'Leyes de Mendel' },
        { id: 'pedigree', label: 'Árbol genealógico' },
        { id: 'hw', label: 'Hardy-Weinberg' },
      ]} />
      {tab === 'punnett' && <PunnettTab />}
      {tab === 'mendel' && <MendelTab />}
      {tab === 'pedigree' && <Pedigree />}
      {tab === 'hw' && <HardyWeinbergTab />}
    </div>
  );
}

const PRESETS: { id: string; label: string; loci: PN.LocusKey[] }[] = [
  { id: 'mono', label: 'Monohíbrido (color de semilla)', loci: ['seed'] },
  { id: 'di', label: 'Dihíbrido (color × forma)', loci: ['seed', 'shape'] },
  { id: 'inc', label: 'Dominancia incompleta (boca de dragón)', loci: ['snapdragon'] },
  { id: 'abo', label: 'Grupos ABO (codominancia + alelos múltiples)', loci: ['abo'] },
  { id: 'rh', label: 'Factor Rh', loci: ['rh'] },
  { id: 'aborh', label: 'ABO + Rh', loci: ['abo', 'rh'] },
  { id: 'cf', label: 'Fibrosis quística (autosómica recesiva)', loci: ['cf'] },
  { id: 'hemo', label: 'Hemofilia A (recesiva ligada al X)', loci: ['hemophiliaA'] },
  { id: 'dalt', label: 'Daltonismo (recesivo ligado al X)', loci: ['colorBlind'] },
];

const PHENO_COLORS = ['#4fd1ff', '#a78bfa', '#3ddc84', '#ffc857', '#ff5d6c', '#5eead4', '#ff8fd0', '#f97316', '#94a3b8', '#e879f9', '#84cc16', '#fb7185'];

function PunnettTab() {
  const [presetId, setPresetId] = useState('di');
  const preset = PRESETS.find((p) => p.id === presetId)!;
  const loci = preset.loci.map((k) => PN.LOCI[k]);
  const sexLinked = loci.some((l) => l.xLinked);
  const defaultG = (l: PN.LocusDef, sex: 'F' | 'M') => {
    const opts = PN.possibleGenotypes(l, sex);
    return l.xLinked ? opts[sex === 'F' ? 1 : 0] : opts.find((g) => g[0] !== g[1]) ?? opts[0];
  };
  const [mother, setMother] = useState<Record<string, PN.LocusGenotype>>({});
  const [father, setFather] = useState<Record<string, PN.LocusGenotype>>({});
  const mg = loci.map((l) => mother[`${presetId}-${l.id}`] ?? defaultG(l, 'F'));
  const fg = loci.map((l) => father[`${presetId}-${l.id}`] ?? defaultG(l, 'M'));
  const result = useMemo(() => PN.cross(loci, { sex: 'F', loci: mg }, { sex: 'M', loci: fg }), [presetId, JSON.stringify(mg), JSON.stringify(fg)]); // eslint-disable-line
  const phenoColor = new Map(result.phenotypes.map((p, i) => [p.label, PHENO_COLORS[i % PHENO_COLORS.length]]));
  const ratio = PN.toRatio(result.phenotypes.map((p) => p.prob));
  const log = useStore((s) => s.logExperiment);

  // Simulación de descendencia
  const [n, setN] = useState(200);
  const [sim, setSim] = useState<number[] | null>(null);
  const simulate = () => {
    const counts = result.phenotypes.map(() => 0);
    for (let i = 0; i < n; i++) {
      let r = Math.random();
      let k = 0;
      while (k < result.phenotypes.length - 1 && r > result.phenotypes[k].prob) {
        r -= result.phenotypes[k].prob;
        k++;
      }
      counts[k]++;
    }
    setSim(counts);
    log('punnett-sim');
  };
  const chi = sim ? PN.chiSquareGoodness(sim, result.phenotypes.map((p) => p.prob)) : null;

  const select = (who: 'F' | 'M', l: PN.LocusDef, idx: number) => {
    const opts = PN.possibleGenotypes(l, who);
    const cur = who === 'F' ? mg[idx] : fg[idx];
    return (
      <select
        value={PN.genotypeLabel(l, cur)}
        onChange={(e) => {
          const g = opts.find((o) => PN.genotypeLabel(l, o) === e.target.value)!;
          (who === 'F' ? setMother : setFather)((s) => ({ ...s, [`${presetId}-${l.id}`]: g }));
          setSim(null);
          log('punnett');
        }}
      >
        {opts.map((o) => (
          <option key={PN.genotypeLabel(l, o)} value={PN.genotypeLabel(l, o)}>
            {PN.genotypeLabel(l, o)} — {l.phenotype(...PN.canonicalPair(l, o[0], o[1]))}
          </option>
        ))}
      </select>
    );
  };

  const rhRisk = preset.loci.includes('rh') && (() => {
    const i = preset.loci.indexOf('rh');
    return mg[i][0] === 'd' && mg[i][1] === 'd' && fg[i].includes('D');
  })();

  return (
    <div className="split-r">
      <div className="col">
        <Panel title="Cruzamiento">
          <div className="col">
            <label className="field">Tipo de cruzamiento
              <select value={presetId} onChange={(e) => { setPresetId(e.target.value); setSim(null); }}>
                {PRESETS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
              </select>
            </label>
            {loci.map((l, i) => (
              <div key={l.id} className="col" style={{ gap: 6 }}>
                <b style={{ fontSize: 13 }}>{l.name}</b>
                <div className="grid g2">
                  <label className="field">{sexLinked ? '♀ Madre' : 'Progenitor 1'}{select('F', l, i)}</label>
                  <label className="field">{sexLinked ? '♂ Padre' : 'Progenitor 2'}{select('M', l, i)}</label>
                </div>
              </div>
            ))}
          </div>
        </Panel>
        <Panel title="Proporciones esperadas">
          <table className="data">
            <thead><tr><th>Fenotipo</th><th>Prob.</th><th>Proporción</th></tr></thead>
            <tbody>
              {result.phenotypes.map((p, i) => (
                <tr key={p.label}>
                  <td><span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: 3, background: phenoColor.get(p.label), marginRight: 6 }} />{p.label}</td>
                  <td className="mono">{fraction(p.prob)}</td>
                  <td className="mono">{ratio[i]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <hr />
          <table className="data">
            <thead><tr><th>Genotipo</th><th>Prob.</th></tr></thead>
            <tbody>
              {result.genotypes.map((g) => (
                <tr key={g.label}><td className="mono">{g.label}</td><td className="mono">{fraction(g.prob)}</td></tr>
              ))}
            </tbody>
          </table>
          {rhRisk && (
            <Callout kind="bad">
              Madre Rh− (dd) y padre portador de D: un feto Rh+ puede sensibilizar a la madre (habitualmente en el parto) y causar enfermedad hemolítica del feto y del recién nacido en embarazos posteriores.
              Se previene con inmunoglobulina anti-D.
            </Callout>
          )}
        </Panel>
      </div>
      <div className="col">
        <Panel title={`Cuadro de Punnett (${result.motherGametes.length} × ${result.fatherGametes.length})`}>
          <div className="scroll-x">
            <table className="data" style={{ textAlign: 'center' }}>
              <thead>
                <tr>
                  <th style={{ textAlign: 'center' }}>{sexLinked ? '♀ \\ ♂' : 'Gametos'}</th>
                  {result.fatherGametes.map((g) => (
                    <th key={g.label} style={{ textAlign: 'center' }} className="mono">{g.label}<div className="faint" style={{ fontSize: 10 }}>{fraction(g.prob)}</div></th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {result.grid.map((row, i) => (
                  <tr key={i}>
                    <th className="mono" style={{ textAlign: 'center' }}>{result.motherGametes[i].label}<div className="faint" style={{ fontSize: 10 }}>{fraction(result.motherGametes[i].prob)}</div></th>
                    {row.map((c, j) => (
                      <td key={j} style={{ background: `${phenoColor.get(c.phenotype)}22`, borderLeft: `3px solid ${phenoColor.get(c.phenotype)}` }}>
                        <div className="mono" style={{ fontWeight: 700 }}>{c.genotypeLabel}</div>
                        <div style={{ fontSize: 11 }} className="muted">{c.phenotype}</div>
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <small className="faint">Cada celda tiene probabilidad (gameto materno) × (gameto paterno). Los gametos se obtienen por segregación{loci.length > 1 ? ' y distribución independiente' : ''}.</small>
        </Panel>
        <Panel title="Simular una descendencia y prueba χ²">
          <div className="row">
            <label className="field" style={{ width: 160 }}>Nº de descendientes
              <input type="number" min={10} max={100000} value={n} onChange={(e) => setN(Math.max(10, Math.min(100000, Number(e.target.value) || 10)))} />
            </label>
            <button className="primary" onClick={simulate}>Simular</button>
          </div>
          {sim && chi && (
            <div className="col" style={{ marginTop: 10 }}>
              <table className="data">
                <thead><tr><th>Fenotipo</th><th>Observado</th><th>Esperado</th></tr></thead>
                <tbody>
                  {result.phenotypes.map((p, i) => (
                    <tr key={p.label}><td>{p.label}</td><td className="mono">{sim[i]}</td><td className="mono">{chi.expected[i].toFixed(1)}</td></tr>
                  ))}
                </tbody>
              </table>
              {chi.df > 0 ? (
                <Callout kind={chi.reject ? 'bad' : 'ok'}>
                  χ² = {chi.chi2.toFixed(3)} con {chi.df} g.l. (valor crítico α = 0,05: {chi.critical}). {chi.reject ? 'Se rechaza' : 'No se rechaza'} la hipótesis de la proporción esperada.
                  {chi.reject ? ' Con muestreo aleatorio esto ocurre ~5 % de las veces aunque la hipótesis sea cierta.' : ''}
                </Callout>
              ) : <small>Un único fenotipo posible: no procede la prueba χ².</small>}
            </div>
          )}
        </Panel>
        <Simplifications items={[
          'Penetrancia completa y expresividad constante.',
          'Distribución independiente: los loci no están ligados (sin recombinación ni ligamiento).',
          'Viabilidad igual de todos los genotipos.',
          'Herencia ligada al X: se asume proporción de sexos 1:1 y se ignora la inactivación del X (lionización) en las portadoras.',
          'ABO y Rh simplificados a sus alelos principales (existen subgrupos A1/A2, variantes de D, fenotipo Bombay, etc.).',
        ]} />
      </div>
    </div>
  );
}

function MendelTab() {
  const [stage, setStage] = useState(0);
  const seed = PN.LOCI.seed;
  const shape = PN.LOCI.shape;
  const f1 = PN.cross([seed, shape], { loci: [['Y', 'Y'], ['R', 'R']] }, { loci: [['y', 'y'], ['r', 'r']] });
  const f2 = PN.cross([seed, shape], { loci: [['Y', 'y'], ['R', 'r']] }, { loci: [['Y', 'y'], ['R', 'r']] });
  const mendelData = [315, 108, 101, 32];
  const chi = PN.chiSquareGoodness(mendelData, [9, 3, 3, 1]);
  const labels = ['Amarilla · Lisa', 'Verde · Lisa', 'Amarilla · Rugosa', 'Verde · Rugosa'];
  const exp = PN.toRatio(f2.phenotypes.map((p) => p.prob));
  return (
    <div className="grid g2">
      <Panel title="Experimento dihíbrido de Mendel">
        <div className="row" style={{ marginBottom: 10 }}>
          {['P', 'F1', 'F2', 'Datos reales'].map((s, i) => (
            <button key={s} className={stage === i ? 'on' : ''} onClick={() => setStage(i)}>{s}</button>
          ))}
        </div>
        {stage === 0 && (
          <div className="col">
            <p>Generación parental: líneas puras <b className="mono">YYRR</b> (amarilla, lisa) × <b className="mono">yyrr</b> (verde, rugosa).</p>
            <small>Cada progenitor homocigoto produce un único tipo de gameto: <span className="mono">YR</span> y <span className="mono">yr</span>.</small>
          </div>
        )}
        {stage === 1 && (
          <div className="col">
            <p>F1: el 100 % es <b className="mono">{f1.genotypes[0].label}</b> → {f1.phenotypes[0].label}.</p>
            <Callout kind="info"><b>1.ª ley (uniformidad):</b> el cruce de dos líneas puras que difieren en un carácter produce una F1 uniforme que muestra el carácter dominante.</Callout>
          </div>
        )}
        {stage === 2 && (
          <div className="col">
            <p>F2 (autofecundación de F1 YyRr): {f2.motherGametes.length} gametos por progenitor, {f2.grid.length * f2.grid[0].length} combinaciones.</p>
            <table className="data">
              <tbody>
                {f2.phenotypes.map((p, i) => <tr key={p.label}><td>{p.label}</td><td className="mono">{exp[i]}/16</td></tr>)}
              </tbody>
            </table>
            <Callout kind="info"><b>2.ª ley (segregación):</b> los dos alelos de cada gen se separan en la formación de gametos. <b>3.ª ley (distribución independiente):</b> los alelos de genes distintos se reparten de forma independiente → 9:3:3:1.</Callout>
          </div>
        )}
        {stage === 3 && (
          <div className="col">
            <p>Recuento publicado por Mendel (1866) en la F2 dihíbrida (556 semillas):</p>
            <table className="data">
              <thead><tr><th>Fenotipo</th><th>Observado</th><th>Esperado 9:3:3:1</th></tr></thead>
              <tbody>
                {labels.map((l, i) => <tr key={l}><td>{l}</td><td className="mono">{mendelData[i]}</td><td className="mono">{chi.expected[i].toFixed(1)}</td></tr>)}
              </tbody>
            </table>
            <Callout kind="ok">χ² = {chi.chi2.toFixed(2)} (3 g.l.; crítico 7,815): los datos son compatibles con 9:3:3:1.</Callout>
          </div>
        )}
      </Panel>
      <Panel title="Datos monohíbridos de Mendel">
        <table className="data">
          <thead><tr><th>Carácter</th><th>Dominante</th><th>Recesivo</th><th>Proporción</th></tr></thead>
          <tbody>
            <tr><td>Forma de la semilla</td><td>5474 lisas</td><td>1850 rugosas</td><td className="mono">2,96 : 1</td></tr>
            <tr><td>Color de la semilla</td><td>6022 amarillas</td><td>2001 verdes</td><td className="mono">3,01 : 1</td></tr>
          </tbody>
        </table>
        <p className="muted" style={{ marginTop: 10 }}>
          Mendel no conocía los cromosomas: la explicación física de sus leyes llegó con la teoría cromosómica de la herencia (Sutton y Boveri), que identificó la segregación con la separación de homólogos en la meiosis I.
        </p>
        <Simplifications items={['La 3.ª ley solo se cumple para genes en cromosomas distintos o muy alejados; los genes ligados se heredan juntos salvo recombinación.']} />
      </Panel>
    </div>
  );
}

function HardyWeinbergTab() {
  const [oneIn, setOneIn] = useState(2500);
  const [AA, setAA] = useState(360);
  const [Aa, setAa] = useState(480);
  const [aa, setaa] = useState(160);
  const hw = PN.hardyWeinbergFromRecessive(1 / oneIn);
  const chi = PN.hardyWeinbergChi2(AA, Aa, aa);
  return (
    <div className="grid g2">
      <Panel title="Desde la incidencia de una enfermedad recesiva">
        <label className="field">Incidencia de afectados (1 de cada N nacimientos)
          <input type="number" min={2} value={oneIn} onChange={(e) => setOneIn(Math.max(2, Number(e.target.value) || 2))} />
        </label>
        <div className="grid g2" style={{ marginTop: 10 }}>
          <Stat label="q (alelo recesivo) = √q²" value={hw.q.toFixed(4)} />
          <Stat label="p = 1 − q" value={hw.p.toFixed(4)} />
          <Stat label="Portadores (2pq)" value={`1/${fmt(1 / hw.pq2, 1)}`} sub={`${(hw.pq2 * 100).toFixed(2)} %`} />
          <Stat label="Varones afectados si fuera ligada al X (q)" value={`1/${fmt(1 / hw.q, 0)}`} />
        </div>
        <Callout kind="info">Ejemplo: con la fibrosis quística (~1/2500 en población de ascendencia europea) ≈ 1 de cada 25 personas es portadora.</Callout>
      </Panel>
      <Panel title="Prueba de equilibrio con genotipos observados">
        <div className="grid g3">
          <label className="field">AA<input type="number" min={0} value={AA} onChange={(e) => setAA(Math.max(0, Number(e.target.value) || 0))} /></label>
          <label className="field">Aa<input type="number" min={0} value={Aa} onChange={(e) => setAa(Math.max(0, Number(e.target.value) || 0))} /></label>
          <label className="field">aa<input type="number" min={0} value={aa} onChange={(e) => setaa(Math.max(0, Number(e.target.value) || 0))} /></label>
        </div>
        {chi.n > 0 && (
          <>
            <table className="data" style={{ marginTop: 10 }}>
              <thead><tr><th></th><th>AA</th><th>Aa</th><th>aa</th></tr></thead>
              <tbody>
                <tr><td>Observado</td><td>{AA}</td><td>{Aa}</td><td>{aa}</td></tr>
                <tr><td>Esperado</td>{chi.expected.map((e, i) => <td key={i} className="mono">{e.toFixed(1)}</td>)}</tr>
              </tbody>
            </table>
            <p className="mono" style={{ marginTop: 8 }}>p = {chi.p.toFixed(4)} · q = {chi.q.toFixed(4)} · χ² = {chi.chi2.toFixed(3)} (1 g.l.)</p>
            <Callout kind={chi.reject ? 'bad' : 'ok'}>{chi.reject ? 'Se rechaza el equilibrio de Hardy-Weinberg (χ² > 3,841, α = 0,05).' : 'Compatible con el equilibrio de Hardy-Weinberg (χ² ≤ 3,841, α = 0,05).'}</Callout>
          </>
        )}
        <Simplifications items={['Supuestos de Hardy-Weinberg: población grande, apareamiento aleatorio, sin selección, mutación ni migración.', 'La prueba χ² con 1 g.l. es aproximada si algún valor esperado es < 5.']} />
      </Panel>
    </div>
  );
}
