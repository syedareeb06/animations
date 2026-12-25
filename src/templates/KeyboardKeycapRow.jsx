import { useState } from 'react';
import './templates.css';

const KEYS = [
  { key: '⌘', label: 'Command' },
  { key: 'K', label: 'Search' },
  { key: '↵', label: 'Open' },
  { key: 'Esc', label: 'Close' }
];

export default function KeyboardKeycapRow() {
  const [last, setLast] = useState('Press any keycap');

  return (
    <div className="tpl-card tpl-kkr-card">
      <div className="tpl-kkr-row">
        {KEYS.map(item => (
          <button
            key={item.key}
            type="button"
            className="tpl-kkr-cap"
            onClick={() => setLast(`${item.label} (${item.key}) triggered`)}
          >
            {item.key}
          </button>
        ))}
      </div>
      <div className="tpl-kb-foot">{last}</div>
    </div>
  );
}
