import { useMemo, useState } from 'react';
import './templates.css';

const ROWS = [
  { id: 1, name: 'NeonText', category: 'Text', status: 'Live', size: 46 },
  { id: 2, name: 'GlobeDotCanvas', category: 'FX', status: 'Live', size: 5 },
  { id: 3, name: 'ModelViewer', category: '3D', status: 'Live', size: 372 },
  { id: 4, name: 'OtpCodeInput', category: 'Form', status: 'Draft', size: 2 },
  { id: 5, name: 'AnimatedBarChart', category: 'Data', status: 'Live', size: 4 }
];

export default function DataTableSortable() {
  const [query, setQuery] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [asc, setAsc] = useState(true);
  const [checked, setChecked] = useState([1]);

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = ROWS.filter(r => !q || r.name.toLowerCase().includes(q) || r.category.toLowerCase().includes(q));
    return [...list].sort((a, b) => {
      const av = a[sortBy];
      const bv = b[sortBy];
      if (typeof av === 'number') return asc ? av - bv : bv - av;
      return asc ? String(av).localeCompare(String(bv)) : String(bv).localeCompare(String(av));
    });
  }, [query, sortBy, asc]);

  const toggleSort = col => {
    if (sortBy === col) setAsc(a => !a);
    else { setSortBy(col); setAsc(true); }
  };

  const toggleRow = id => setChecked(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <input
          type="search"
          className="tpl-input"
          style={{ maxWidth: 240, padding: '7px 11px', fontSize: '0.84rem' }}
          placeholder="Filter rows…"
          value={query}
          onChange={e => setQuery(e.target.value)}
        />
        <span className="tpl-sidebar-badge">{checked.length} selected</span>
      </div>

      <div className="tpl-cmp-scroll">
        <table className="tpl-dt-table">
          <thead>
            <tr>
              <th style={{ width: 32 }} />
              <th><button type="button" onClick={() => toggleSort('name')}>Name {sortBy === 'name' ? (asc ? '↑' : '↓') : ''}</button></th>
              <th><button type="button" onClick={() => toggleSort('category')}>Type {sortBy === 'category' ? (asc ? '↑' : '↓') : ''}</button></th>
              <th><button type="button" onClick={() => toggleSort('size')}>KB {sortBy === 'size' ? (asc ? '↑' : '↓') : ''}</button></th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id} className={checked.includes(r.id) ? 'selected' : ''}>
                <td><input type="checkbox" checked={checked.includes(r.id)} onChange={() => toggleRow(r.id)} aria-label={`Select ${r.name}`} /></td>
                <td><strong>{r.name}</strong></td>
                <td className="tpl-dt-muted">{r.category}</td>
                <td className="tpl-dt-muted">{r.size} kB</td>
                <td><span className={`tpl-tl-tag ${r.status === 'Live' ? 'type-perf' : 'type-fix'}`}>{r.status}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
