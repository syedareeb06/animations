import { useMemo, useState } from 'react';
import './templates.css';

const DEFAULT_OPTIONS = ['React', 'Vite', 'TypeScript', 'CSS', 'WebGL', 'GSAP', 'Three.js', 'Motion'];

export default function ChipMultiSelect({ options = DEFAULT_OPTIONS, label = 'Stack Tags' }) {
  const [selected, setSelected] = useState(['React', 'Vite']);
  const [query, setQuery] = useState('');

  const available = useMemo(() => {
    const q = query.trim().toLowerCase();
    return options.filter(
      o => !selected.includes(o) && (!q || o.toLowerCase().includes(q))
    );
  }, [options, selected, query]);

  const add = tag => {
    if (!tag || selected.includes(tag)) return;
    setSelected(prev => [...prev, tag]);
    setQuery('');
  };

  const remove = tag => {
    setSelected(prev => prev.filter(t => t !== tag));
  };

  const handleKeyDown = e => {
    if (e.key === 'Enter' && query.trim()) {
      e.preventDefault();
      add(available[0] || query.trim());
    }
  };

  return (
    <div className="tpl-card tpl-chip-card">
      <div className="tpl-chart-head">
        <span className="tpl-chart-eyebrow">{label}</span>
        {selected.length > 0 && (
          <button type="button" className="tpl-link-btn" onClick={() => setSelected([])}>
            Clear all
          </button>
        )}
      </div>

      <div className="tpl-chip-box">
        {selected.map(tag => (
          <span key={tag} className="tpl-chip">
            {tag}
            <button type="button" onClick={() => remove(tag)} aria-label={`Remove ${tag}`}>
              ×
            </button>
          </span>
        ))}
        <input
          type="text"
          className="tpl-chip-input"
          placeholder="Search or add tag…"
          value={query}
          onChange={e => setQuery(e.target.value)}
          onKeyDown={handleKeyDown}
        />
      </div>

      <div className="tpl-chip-suggestions">
        {available.length === 0 ? (
          <span className="tpl-chart-sub">
            {query.trim() ? 'Press Enter to create custom tag.' : 'All preset tags selected.'}
          </span>
        ) : (
          available.map(opt => (
            <button key={opt} type="button" className="tpl-chip-suggest" onClick={() => add(opt)}>
              + {opt}
            </button>
          ))
        )}
      </div>
    </div>
  );
}
