import { useState } from 'react';
import { PageHead, Tabs, useModuleVisit } from '../../components/ui';
import PCR from './PCR';
import Gel, { type Lane } from './Gel';
import Sanger from './Sanger';
import Crispr from './Crispr';

type Tab = 'pcr' | 'gel' | 'sanger' | 'crispr';

export default function Biotech() {
  useModuleVisit('biotec');
  const [tab, setTab] = useState<Tab>('pcr');
  const [extraLanes, setExtraLanes] = useState<Lane[]>([]);
  const sendToGel = (bp: number, label: string) => {
    setExtraLanes((l) => [...l.filter((x) => x.id !== `pcr-${bp}`), { id: `pcr-${bp}`, label, bands: [{ bp, mass: 1.2 }] }]);
    setTab('gel');
  };
  return (
    <div>
      <PageHead kicker="Módulo 7" title="Biotecnología">
        Simuladores de las técnicas básicas del laboratorio molecular, con algoritmos reales: diseño de PCR, electroforesis en gel de agarosa, secuenciación de Sanger y edición génica con CRISPR-Cas9.
      </PageHead>
      <Tabs<Tab> value={tab} onChange={setTab} tabs={[
        { id: 'pcr', label: 'PCR' },
        { id: 'gel', label: 'Electroforesis' },
        { id: 'sanger', label: 'Secuenciación (Sanger)' },
        { id: 'crispr', label: 'CRISPR-Cas9' },
      ]} />
      {tab === 'pcr' && <PCR onSendToGel={sendToGel} />}
      {tab === 'gel' && <Gel extraLanes={extraLanes} clearExtra={() => setExtraLanes([])} />}
      {tab === 'sanger' && <Sanger />}
      {tab === 'crispr' && <Crispr />}
    </div>
  );
}
