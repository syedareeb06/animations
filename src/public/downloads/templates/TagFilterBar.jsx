import { useMemo, useState } from 'react';
import './templates.css';

const FILTERS = ['All', 'Shaders', 'Motion', 'Cards', 'Forms', 'Charts'];
const CATALOG = [
  { name: 'AuroraBeam', tag: 'Shaders', popularity: 98 },
  { name: 'MagneticPill', tag: 'Motion', popularity: 94 },
  { name: 'TiltGlassCard', tag: 'Cards', popularity: 91 },
  { name: 'OtpDigits', tag: 'Forms', popularity: 87 },
  { name: 'ParticleBars', tag: 'Charts', popularity: 96 },
  { name: 'SpotlightGrid', tag: 'Cards', popularity: 89 },
  { name: 'WaveCanvas', tag: 'Shaders', popularity: 82 },
  { name: 'SpringDrawer', tag: 'Motion', popularity: 85 },
  { name: 'HeatmapWeek', tag: 'Charts', popularity: 90 }
];

export default function TagFilterBar() {
  const [selected, setSelected] = useState('All');
  const [sortBy, setSortBy] = useState('popular');

  const results = useMemo(() => {
    const base = selected === 'All' ? [...CATALOG] : CATALOG.filter(i => i.tag === selected);
    if (sortBy === 'name') base.sort((a, b) => a.name.localeCompare(b.name));
    else base.sort((a, b) => b.popularity - a.popularity);
    return base;
  }, [selected, sortBy]);

  return (
    <div className="tpl-card tpl-tf-card">
      <div className="tpl-tf-bar">
        <div className="tpl-tf-pills" role="tablist" aria-label="Component tags">
          {FILTERS.map(f => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={selected === f}
              className={`tpl-tf-pill ${selected === f ? 'active' : ''}`}
              onClick={() => setSelected(f)}
            >
              {f}
            </button>
          ))}
        </div>
        <select
          className="tpl-tf-select"
          value={sortBy}
          onChange={e => setSortBy(e.target.value)}
          aria-label="Sort results"
        >
          <option value="popular">Popular</option>
          <option value="name">A → Z</option>
        </select>
      </div>

      <div className="tpl-tf-meta">
        <span>
          Showing <strong>{results.length}</strong> of {CATALOG.length} items
        </span>
        {(selected !== 'All' || sortBy !== 'popular') && (
          <button
            type="button"
            className="tpl-tf-reset"
            onClick={() => {
              setSelected('All');
              setSortBy('popular');
            }}
          >
            Reset
          </button>
        )}
      </div>

      <div className="tpl-tf-grid">
        {results.map(item => (
          <div key={item.name} className="tpl-tf-chip">
            <span className="tpl-tf-name">{item.name}</span>
            <span className="tpl-tf-score">{item.tag} · {item.popularity}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
