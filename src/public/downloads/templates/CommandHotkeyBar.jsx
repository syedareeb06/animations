import { useState } from 'react';
import './templates.css';

const ACTIONS = [
  { key: '⌘K', label: 'Search' },
  { key: 'B', label: 'Basket' },
  { key: 'C', label: 'Customize' },
  { key: 'Z', label: 'Download' }
];

export default function CommandHotkeyBar() {
  const [active, setActive] = useState('Search');

  return (
    <div className="tpl-card tpl-chb-card">
      <div className="tpl-chb-bar" role="toolbar" aria-label="Quick hotkeys">
        {ACTIONS.map(a => (
          <button
            key={a.label}
            type="button"
            className={`tpl-chb-btn ${active === a.label ? 'active' : ''}`}
            onClick={() => setActive(a.label)}
          >
            <kbd className="tpl-kbd">{a.key}</kbd>
            <span>{a.label}</span>
          </button>
        ))}
      </div>
      <div className="tpl-kb-foot">Active shortcut: <strong>{active}</strong></div>
    </div>
  );
}
