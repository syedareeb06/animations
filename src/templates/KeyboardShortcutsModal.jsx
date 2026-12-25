import { useMemo, useState } from 'react';
import './templates.css';

const SHORTCUTS = [
  { id: 'search', cat: 'Nav', label: 'Quick Search', keys: ['Ctrl', 'K'], note: 'Focus global command search' },
  { id: 'slash', cat: 'Nav', label: 'Filter Gallery', keys: ['/'], note: 'Jump straight to search input' },
  { id: 'palette', cat: 'Editor', label: 'Toggle Inspector', keys: ['Ctrl', 'Shift', 'I'], note: 'Open live prop controls' },
  { id: 'save', cat: 'Editor', label: 'Save Snapshot', keys: ['Ctrl', 'S'], note: 'Bookmark current config' },
  { id: 'copy', cat: 'Editor', label: 'Copy Snippet', keys: ['Ctrl', 'C'], note: 'Copy active component code' },
  { id: 'theme', cat: 'View', label: 'Cycle Stage BG', keys: ['Alt', 'B'], note: 'Dark / Light / Checkerboard' },
  { id: 'grid', cat: 'View', label: 'Toggle Grid Lines', keys: ['Alt', 'G'], note: 'Inspect card spacing rhythm' },
  { id: 'escape', cat: 'Nav', label: 'Close Overlay', keys: ['Esc'], note: 'Dismiss modal or drawer' }
];

const CATS = ['All', 'Nav', 'Editor', 'View'];

export default function KeyboardShortcutsModal() {
  const [cat, setCat] = useState('All');
  const [query, setQuery] = useState('');
  const [activeId, setActiveId] = useState('search');

  const items = useMemo(() => {
    const q = query.trim().toLowerCase();
    return SHORTCUTS.filter(s => {
      if (cat !== 'All' && s.cat !== cat) return false;
      if (!q) return true;
      return s.label.toLowerCase().includes(q) || s.keys.join('+').toLowerCase().includes(q);
    });
  }, [cat, query]);

  const active = SHORTCUTS.find(s => s.id === activeId) || items[0];

  return (
    <div className="tpl-card tpl-kb-card">
      <div className="tpl-kb-head">
        <div>
          <h4 style={{ margin: 0 }}>Keyboard Shortcuts</h4>
          <span className="tpl-dt-muted" style={{ fontSize: '0.78rem' }}>
            Click a row to test its key chord highlight
          </span>
        </div>
        <div className="tpl-kb-tabs">
          {CATS.map(c => (
            <button
              key={c}
              type="button"
              className={`tpl-kb-tab ${cat === c ? 'active' : ''}`}
              onClick={() => setCat(c)}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <input
        type="search"
        className="tpl-kb-search"
        placeholder="Filter shortcuts (e.g. Ctrl, Search)..."
        value={query}
        onChange={e => setQuery(e.target.value)}
      />

      <div className="tpl-kb-list">
        {items.length === 0 ? (
          <div className="tpl-dt-muted" style={{ padding: '14px 4px', fontSize: '0.82rem' }}>
            No shortcuts match &ldquo;{query}&rdquo;.
          </div>
        ) : (
          items.map(s => (
            <button
              key={s.id}
              type="button"
              className={`tpl-kb-row ${activeId === s.id ? 'active' : ''}`}
              onClick={() => setActiveId(s.id)}
            >
              <span>{s.label}</span>
              <span className="tpl-kb-keys">
                {s.keys.map((k, idx) => (
                  <span key={`${s.id}-${k}`} className="tpl-kb-keywrap">
                    <kbd className={`tpl-kbd ${activeId === s.id ? 'lit' : ''}`}>{k}</kbd>
                    {idx < s.keys.length - 1 && <span className="tpl-kb-plus">+</span>}
                  </span>
                ))}
              </span>
            </button>
          ))
        )}
      </div>

      {active && (
        <div className="tpl-kb-foot">
          <strong>{active.label}:</strong> {active.note}
        </div>
      )}
    </div>
  );
}
