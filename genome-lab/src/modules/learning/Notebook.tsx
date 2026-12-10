import { useState } from 'react';
import { Panel, Callout } from '../../components/ui';
import { useStore, type Note, type ModuleId } from '../../lib/store';
import { MODULES } from '../registry';

const MODULE_OPTIONS: { id: ModuleId | 'general'; label: string }[] = [
  { id: 'general', label: 'General' },
  ...MODULES.map((m) => ({ id: m.id, label: m.title })),
];

function emptyNote(): Note {
  return { id: `n-${Date.now()}`, title: '', body: '', module: 'general', created: Date.now(), updated: Date.now(), tags: [] };
}

export default function Notebook() {
  const { notes, saveNote, deleteNote } = useStore();
  const [draft, setDraft] = useState<Note>(emptyNote());
  const [editing, setEditing] = useState(false);
  const [filter, setFilter] = useState('');

  const save = () => {
    if (!draft.title.trim() && !draft.body.trim()) return;
    saveNote({ ...draft, title: draft.title.trim() || 'Sin título', updated: Date.now() });
    setDraft(emptyNote());
    setEditing(false);
  };
  const edit = (n: Note) => {
    setDraft(n);
    setEditing(true);
  };
  const list = notes.filter((n) => (n.title + n.body + n.tags.join(' ')).toLowerCase().includes(filter.toLowerCase()));

  return (
    <div className="split-r">
      <Panel title={editing ? 'Editar nota' : 'Nueva observación'} right={editing ? <button className="small" onClick={() => { setDraft(emptyNote()); setEditing(false); }}>Cancelar</button> : undefined}>
        <div className="col">
          <label className="field">Título<input value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="p. ej. Dudas sobre el empalme alternativo" /></label>
          <label className="field">Módulo
            <select value={draft.module} onChange={(e) => setDraft({ ...draft, module: e.target.value as ModuleId | 'general' })}>
              {MODULE_OPTIONS.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}
            </select>
          </label>
          <label className="field">Observación<textarea style={{ minHeight: 160, fontFamily: 'var(--sans)' }} value={draft.body} onChange={(e) => setDraft({ ...draft, body: e.target.value })} placeholder="Escribe aquí tus notas, dudas o conclusiones de los experimentos…" /></label>
          <label className="field">Etiquetas (separadas por comas)<input value={draft.tags.join(', ')} onChange={(e) => setDraft({ ...draft, tags: e.target.value.split(',').map((t) => t.trim()).filter(Boolean) })} /></label>
          <button className="primary" onClick={save}>{editing ? 'Guardar cambios' : 'Añadir al cuaderno'}</button>
        </div>
      </Panel>
      <Panel title={`Cuaderno (${notes.length})`}>
        <input placeholder="Buscar en el cuaderno…" value={filter} onChange={(e) => setFilter(e.target.value)} />
        {notes.length === 0 ? (
          <Callout kind="info" >Aún no tienes notas. Usa el cuaderno para registrar dudas, hipótesis y conclusiones mientras experimentas.</Callout>
        ) : (
          <div className="col" style={{ marginTop: 10 }}>
            {list.map((n) => (
              <div key={n.id} className="panel tight" style={{ boxShadow: 'none', background: 'rgba(10,16,30,0.5)' }}>
                <div className="row between">
                  <b>{n.title}</b>
                  <div className="row" style={{ gap: 6 }}>
                    <button className="small ghost" onClick={() => edit(n)}>Editar</button>
                    <button className="small danger" onClick={() => deleteNote(n.id)}>Borrar</button>
                  </div>
                </div>
                <small className="faint">{MODULE_OPTIONS.find((o) => o.id === n.module)?.label} · {new Date(n.updated).toLocaleDateString('es-ES', { day: 'numeric', month: 'short', year: 'numeric' })}</small>
                {n.body && <p style={{ whiteSpace: 'pre-wrap', margin: '8px 0 0' }}>{n.body}</p>}
                {n.tags.length > 0 && <div className="row" style={{ gap: 4, marginTop: 6 }}>{n.tags.map((t) => <span key={t} className="chip" style={{ fontSize: 11 }}>#{t}</span>)}</div>}
              </div>
            ))}
            {list.length === 0 && <small className="faint">Sin resultados para «{filter}».</small>}
          </div>
        )}
      </Panel>
    </div>
  );
}
