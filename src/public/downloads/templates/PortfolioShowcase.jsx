import { useState } from 'react';
import './templates.css';

const DEFAULT_PROJECTS = [
  { title: 'Aquatic Storefront', tag: 'Web', desc: 'Responsive React catalog with cart and voucher checkout.' },
  { title: 'Analytics Dashboard', tag: 'UI', desc: 'Real-time KPI cards and interactive metrics chart.' },
  { title: 'Brand Launch Site', tag: 'Web', desc: 'Fast marketing page with clear calls to action.' },
  { title: 'Design System Kit', tag: 'UI', desc: 'Reusable accessible components and dark/light tokens.' }
];

export default function PortfolioShowcase({ projects = DEFAULT_PROJECTS }) {
  const tags = ['All', ...new Set(projects.map(p => p.tag))];
  const [active, setActive] = useState('All');
  const shown = active === 'All' ? projects : projects.filter(p => p.tag === active);

  return (
    <section className="tpl-section">
      <div className="tpl-head">
        <h2>Selected Work</h2>
        <div className="tpl-actions" style={{ justifyContent: 'center', marginTop: 14 }}>
          {tags.map(t => (
            <button key={t} type="button" className={`tpl-btn ${active === t ? 'tpl-btn-primary' : 'tpl-btn-ghost'}`} onClick={() => setActive(t)}>
              {t}
            </button>
          ))}
        </div>
      </div>
      <div className="tpl-grid-3">
        {shown.map(p => (
          <div key={p.title} className="tpl-card">
            <span className="tpl-badge">{p.tag}</span>
            <h3 style={{ margin: '0 0 8px' }}>{p.title}</h3>
            <p style={{ margin: 0, color: '#94a3b8' }}>{p.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
