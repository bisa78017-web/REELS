import { lazy, Suspense, useEffect, useState } from 'react';
import { HashRouter, NavLink, Route, Routes } from 'react-router-dom';
import { MODULES } from './modules/registry';
import { Logo } from './components/Icons';
import { useStore } from './lib/store';
import Home from './modules/Home';

const Atlas = lazy(() => import('./modules/atlas/Atlas'));
const Inheritance = lazy(() => import('./modules/inheritance/Inheritance'));
const DnaRna = lazy(() => import('./modules/dnarna/DnaRna'));
const Replication = lazy(() => import('./modules/replication/Replication'));
const Expression = lazy(() => import('./modules/expression/Expression'));
const Clinical = lazy(() => import('./modules/clinical/Clinical'));
const Biotech = lazy(() => import('./modules/biotech/Biotech'));
const Learning = lazy(() => import('./modules/learning/Learning'));

const COMPONENTS: Record<string, React.ComponentType> = {
  atlas: Atlas, herencia: Inheritance, 'adn-arn': DnaRna, replicacion: Replication,
  expresion: Expression, clinica: Clinical, biotec: Biotech, aprendizaje: Learning,
};

export default function App() {
  const [collapsed, setCollapsed] = useState(false);
  const settings = useStore((s) => s.settings);
  const [online, setOnline] = useState(navigator.onLine);
  useEffect(() => {
    const on = () => setOnline(true);
    const off = () => setOnline(false);
    window.addEventListener('online', on);
    window.addEventListener('offline', off);
    return () => {
      window.removeEventListener('online', on);
      window.removeEventListener('offline', off);
    };
  }, []);
  useEffect(() => {
    document.body.classList.toggle('reduced-motion', settings.reducedMotion);
    document.body.classList.toggle('high-contrast', settings.highContrast);
  }, [settings]);

  return (
    <HashRouter>
      <div className={`app ${collapsed ? 'collapsed' : ''}`}>
        <aside className="sidebar" aria-label="Módulos">
          <div className="brand">
            <Logo />
            <div>
              <b>GENOME LAB</b>
              <span>Genética humana · Biología molecular</span>
            </div>
          </div>
          <NavLink to="/" end className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <span className="ico">◈</span>
            <span className="lbl">Panel</span>
          </NavLink>
          {MODULES.map((m) => (
            <NavLink key={m.id} to={m.path} className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
              <span className="ico">{m.icon}</span>
              <span className="lbl">{m.short}</span>
            </NavLink>
          ))}
          <div className="spacer" />
          <div className="nav-item faint" style={{ fontSize: 12 }} title={online ? 'Con conexión' : 'Sin conexión: la app funciona igual'}>
            <span className="ico">{online ? '●' : '○'}</span>
            <span className="lbl">{online ? 'En línea' : 'Modo sin conexión'}</span>
          </div>
          <button className="ghost collapse-btn" onClick={() => setCollapsed(!collapsed)} aria-label="Contraer menú">
            {collapsed ? '»' : '« Contraer'}
          </button>
        </aside>
        <main className="main">
          <Suspense fallback={<div className="panel pulse">Cargando módulo…</div>}>
            <Routes>
              <Route path="/" element={<Home />} />
              {MODULES.map((m) => {
                const C = COMPONENTS[m.id];
                return <Route key={m.id} path={`${m.path}/*`} element={<C />} />;
              })}
              <Route path="*" element={<Home />} />
            </Routes>
          </Suspense>
        </main>
      </div>
    </HashRouter>
  );
}
