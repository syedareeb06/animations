import { useState } from 'react';
import './templates.css';

const DEFAULT_MENUS = [
  {
    label: 'Products',
    items: [
      { title: 'UI Library', desc: 'Reusable animated blocks & cards' },
      { title: 'Data Studio', desc: 'Charts, sparklines & live KPIs' },
      { title: 'Sound Engine', desc: 'Synthesized Web Audio micro-FX' },
      { title: 'CLI Sync', desc: 'Add components in one command' }
    ],
    featured: { tag: 'New', title: 'Templates v2', desc: 'Zero-dependency React + CSS starters ready to drop in.' }
  },
  {
    label: 'Resources',
    items: [
      { title: 'Docs', desc: 'Setup guides and prop references' },
      { title: 'Templates', desc: 'Heroes, bento grids & dashboards' },
      { title: 'Changelog', desc: 'Weekly updates and new releases' },
      { title: 'Community', desc: 'Share patterns and ideas' }
    ],
    featured: { tag: 'Guide', title: 'Performance Tips', desc: 'Keep WebGL & motion smooth at 60fps across devices.' }
  }
];

export default function MegaDropdown({ menus = DEFAULT_MENUS }) {
  const [openMenu, setOpenMenu] = useState(menus[0]?.label || null);

  const active = menus.find(m => m.label === openMenu);

  return (
    <div className="tpl-mega-wrap" onMouseLeave={() => setOpenMenu(null)}>
      <header className="tpl-mega-bar">
        <div className="tpl-mega-brand">
          <span className="tpl-mega-logo" />
          <strong>NovaUI</strong>
        </div>
        <nav className="tpl-mega-nav" aria-label="Primary">
          {menus.map(m => (
            <button
              key={m.label}
              type="button"
              className={`tpl-mega-trigger ${openMenu === m.label ? 'open' : ''}`}
              aria-expanded={openMenu === m.label}
              onMouseEnter={() => setOpenMenu(m.label)}
              onClick={() => setOpenMenu(prev => (prev === m.label ? null : m.label))}
            >
              {m.label} <span className="tpl-caret">▾</span>
            </button>
          ))}
          <a href="#pricing" className="tpl-mega-link" onClick={e => e.preventDefault()}>Pricing</a>
        </nav>
        <button type="button" className="tpl-btn tpl-btn-primary" style={{ padding: '7px 14px', fontSize: '0.82rem' }}>
          Get Started
        </button>
      </header>

      {active && (
        <div className="tpl-mega-panel" role="region" aria-label={`${active.label} menu`}>
          <div className="tpl-mega-links">
            {active.items.map(item => (
              <a
                key={item.title}
                href={`#${item.title.toLowerCase().replace(/\s+/g, '-')}`}
                className="tpl-mega-item"
                onClick={e => e.preventDefault()}
              >
                <strong>{item.title}</strong>
                <span>{item.desc}</span>
              </a>
            ))}
          </div>
          <div className="tpl-mega-featured">
            <span className="tpl-badge" style={{ marginBottom: 8 }}>{active.featured.tag}</span>
            <h4>{active.featured.title}</h4>
            <p>{active.featured.desc}</p>
          </div>
        </div>
      )}
    </div>
  );
}
