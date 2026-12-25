import { useState } from 'react';
import './templates.css';

const STATS = [
  { id: 'live', label: 'Live Runtime', value: '740', delta: '+32 this batch', color: '#38bdf8' },
  { id: 'tpl', label: 'Templates', value: '95', delta: 'Zero deps', color: '#34d399' },
  { id: 'snd', label: 'UI Sounds', value: '200', delta: 'Web Audio API', color: '#a78bfa' },
  { id: 'zip', label: 'Self-Hosted', value: '100%', delta: 'Offline ready', color: '#fbbf24' }
];

export default function SpotlightMetricRow() {
  const [active, setActive] = useState('live');

  return (
    <div className="tpl-sm-row">
      {STATS.map(item => (
        <button
          key={item.id}
          type="button"
          className={`tpl-sm-tile ${active === item.id ? 'active' : ''}`}
          style={{ '--tile-accent': item.color }}
          onMouseEnter={() => setActive(item.id)}
          onFocus={() => setActive(item.id)}
        >
          <span className="tpl-sm-label">{item.label}</span>
          <strong className="tpl-sm-value">{item.value}</strong>
          <span className="tpl-sm-delta">{item.delta}</span>
        </button>
      ))}
    </div>
  );
}
