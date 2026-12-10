import { useEffect, useRef, useState, type ReactNode } from 'react';
import { useStore, type ModuleId } from '../lib/store';

export function PageHead({ kicker, title, children, actions }: { kicker: string; title: string; children?: ReactNode; actions?: ReactNode }) {
  return (
    <header className="page-head">
      <div>
        <div className="kicker">{kicker}</div>
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
      {actions && <div className="row">{actions}</div>}
    </header>
  );
}

export function Panel({ title, children, className = '', right }: { title?: ReactNode; children: ReactNode; className?: string; right?: ReactNode }) {
  return (
    <section className={`panel fade-in ${className}`}>
      {title && (
        <div className="row between" style={{ marginBottom: 10 }}>
          <h3>{title}</h3>
          {right}
        </div>
      )}
      {children}
    </section>
  );
}

export function Tabs<T extends string>({ tabs, value, onChange }: { tabs: { id: T; label: string }[]; value: T; onChange: (v: T) => void }) {
  return (
    <nav className="tabs" role="tablist">
      {tabs.map((t) => (
        <button key={t.id} role="tab" aria-selected={value === t.id} className={value === t.id ? 'active' : ''} onClick={() => onChange(t.id)}>
          {t.label}
        </button>
      ))}
    </nav>
  );
}

export function Slider({ label, value, min, max, step = 1, onChange, unit = '', format }: {
  label: string; value: number; min: number; max: number; step?: number; onChange: (v: number) => void; unit?: string; format?: (v: number) => string;
}) {
  return (
    <label className="field">
      <span className="row between">
        <span>{label}</span>
        <b className="mono" style={{ color: 'var(--text)' }}>{format ? format(value) : value}{unit}</b>
      </span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} />
    </label>
  );
}

export function Toggle({ label, checked, onChange }: { label: ReactNode; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} />
      <span>{label}</span>
    </label>
  );
}

export function Stat({ label, value, sub }: { label: string; value: ReactNode; sub?: ReactNode }) {
  return (
    <div className="stat">
      <div className="l">{label}</div>
      <div className="v">{value}</div>
      {sub && <div className="faint" style={{ fontSize: 12 }}>{sub}</div>}
    </div>
  );
}

/** Recuadro obligatorio que declara las simplificaciones de cada simulación. */
export function Simplifications({ items, title = 'Simplificaciones de este modelo' }: { items: ReactNode[]; title?: string }) {
  return (
    <div className="callout simp">
      <b>⚠ {title}</b>
      <ul>
        {items.map((x, i) => (
          <li key={i}>{x}</li>
        ))}
      </ul>
    </div>
  );
}

export function Callout({ kind = 'info', children }: { kind?: 'info' | 'bad' | 'ok' | 'simp'; children: ReactNode }) {
  return <div className={`callout ${kind}`}>{children}</div>;
}

export function Seq({ seq, highlight, className = '' }: { seq: string; highlight?: [number, number][]; className?: string }) {
  const hl = (i: number) => highlight?.some(([a, b]) => i >= a && i < b);
  const inner = [...seq].map((c, i) => (
    <span key={i} className={`b-${c.toUpperCase()} ${hl(i) ? 'hl' : ''}`}>{c}</span>
  ));
  if (className.includes('inline')) return <span className={`seq ${className}`} style={{ letterSpacing: 0, wordBreak: 'normal' }}>{inner}</span>;
  return <div className={`seq ${className}`}>{inner}</div>;
}

export function useModuleVisit(m: ModuleId) {
  const visit = useStore((s) => s.visit);
  useEffect(() => {
    visit(m);
  }, [m, visit]);
}

export function usePlayer(max: number, intervalMs = 260) {
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(false);
  const ref = useRef<number | null>(null);
  useEffect(() => {
    if (!playing) return;
    ref.current = window.setInterval(() => {
      setT((x) => {
        if (x >= max) {
          setPlaying(false);
          return x;
        }
        return x + 1;
      });
    }, intervalMs);
    return () => {
      if (ref.current) window.clearInterval(ref.current);
    };
  }, [playing, max, intervalMs]);
  useEffect(() => {
    if (t > max) setT(max);
  }, [max, t]);
  return { t, setT, playing, setPlaying };
}

export function PlayerControls({ t, max, setT, playing, setPlaying, label }: { t: number; max: number; setT: (n: number) => void; playing: boolean; setPlaying: (b: boolean) => void; label?: string }) {
  return (
    <div className="col">
      <div className="row">
        <button className="icon" title="Inicio" aria-label="Inicio" onClick={() => { setPlaying(false); setT(0); }}>⏮</button>
        <button className="icon" title="Paso atrás" aria-label="Paso atrás" onClick={() => { setPlaying(false); setT(Math.max(0, t - 1)); }}>◀</button>
        <button className="primary" style={{ minWidth: 120 }} onClick={() => { if (t >= max) setT(0); setPlaying(!playing); }}>{playing ? '⏸ Pausa' : '▶ Reproducir'}</button>
        <button className="icon" title="Paso adelante" aria-label="Paso adelante" onClick={() => { setPlaying(false); setT(Math.min(max, t + 1)); }}>▶</button>
        <button className="icon" title="Final" aria-label="Final" onClick={() => { setPlaying(false); setT(max); }}>⏭</button>
        <span className="mono muted">{label ?? `Paso ${t}/${max}`}</span>
      </div>
      <input type="range" min={0} max={max} value={t} onChange={(e) => { setPlaying(false); setT(Number(e.target.value)); }} aria-label="Posición en la simulación" />
    </div>
  );
}

export const pct = (x: number, d = 1) => `${(x * 100).toFixed(d)} %`;
export const fmt = (x: number, d = 2) => (Number.isFinite(x) ? x.toLocaleString('es-ES', { maximumFractionDigits: d, minimumFractionDigits: 0 }) : '—');
export function fraction(p: number): string {
  // Representa probabilidades exactas frecuentes como fracción
  for (const d of [2, 3, 4, 6, 8, 9, 12, 16, 32, 64]) {
    const n = Math.round(p * d);
    if (Math.abs(n / d - p) < 1e-9) return n === 0 ? '0' : n === d ? '1' : `${n}/${d}`;
  }
  return p.toFixed(4);
}
