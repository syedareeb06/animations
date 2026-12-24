import { useState } from 'react';
import './templates.css';

const BADGES = [
  'Zero Dependencies', '60fps Motion', 'Dark & Light Stages', 'Bulk ZIP Export',
  'Keyboard / Search', 'Accessible Focus', 'Mobile Responsive', 'Copy CLI Ready',
  'Code Viewer Modal', 'CSS Variables'
];

export default function FeatureBadgeWall() {
  const [selected, setSelected] = useState('Zero Dependencies');

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <span className="tpl-chart-eyebrow">Capability Wall</span>
        <small style={{ color: '#38bdf8', fontWeight: 700 }}>{selected}</small>
      </div>
      <div className="tpl-badge-wall">
        {BADGES.map(b => (
          <button
            key={b}
            type="button"
            className={`tpl-wall-pill ${selected === b ? 'active' : ''}`}
            onClick={() => setSelected(b)}
          >
            {b}
          </button>
        ))}
      </div>
    </div>
  );
}
