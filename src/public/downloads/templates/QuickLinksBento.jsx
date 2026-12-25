import { useState } from 'react';
import './templates.css';

const LINKS = [
  { id: 'docs', label: 'Docs', sub: 'API & guides', icon: '📘', cat: 'Build' },
  { id: 'ui', label: 'UI Kit', sub: '1,100+ items', icon: '✨', cat: 'Build' },
  { id: 'deploys', label: 'Deploys', sub: 'CI pipelines', icon: '🚀', cat: 'Ops' },
  { id: 'logs', label: 'Metrics', sub: '99.98% uptime', icon: '📊', cat: 'Ops' }
];

export default function QuickLinksBento() {
  const [cat, setCat] = useState('All');
  const [pinned, setPinned] = useState(['ui']);

  const shown = cat === 'All' ? LINKS : LINKS.filter(l => l.cat === cat);
  const togglePin = id => setPinned(p => (p.includes(id) ? p.filter(x => x !== id) : [...p, id]));

  return (
    <div className="tpl-card tpl-qlb-card">
      <div className="tpl-vw-head">
        <strong style={{ fontSize: '0.88rem' }}>Quick Launch</strong>
        <div className="tpl-mgb-modes">
          {['All', 'Build', 'Ops'].map(c => (
            <button key={c} type="button" className={cat === c ? 'active' : ''} onClick={() => setCat(c)}>{c}</button>
          ))}
        </div>
      </div>
      <div className="tpl-qlb-grid">
        {shown.map(l => {
          const isPin = pinned.includes(l.id);
          return (
            <div key={l.id} className={`tpl-qlb-tile ${isPin ? 'pinned' : ''}`}>
              <span className="tpl-qlb-ico">{l.icon}</span>
              <div>
                <strong>{l.label}</strong>
                <small>{l.sub}</small>
              </div>
              <button type="button" className="tpl-qlb-pin" aria-label={`Pin ${l.label}`} onClick={() => togglePin(l.id)}>
                {isPin ? '★' : '☆'}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}
