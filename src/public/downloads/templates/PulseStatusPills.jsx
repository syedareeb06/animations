import { useState } from 'react';
import './templates.css';

const STATES = [
  { id: 'ok', label: 'Operational', color: '#34d399' },
  { id: 'deploy', label: 'Deploying', color: '#38bdf8' },
  { id: 'warn', label: 'Degraded', color: '#fbbf24' },
  { id: 'down', label: 'Offline', color: '#f87171' }
];

export default function PulseStatusPills() {
  const [active, setActive] = useState('ok');

  return (
    <div className="tpl-card tpl-chart-card">
      <span className="tpl-chart-eyebrow">Live Status Pills</span>
      <div className="tpl-status-row">
        {STATES.map(s => {
          const isAct = active === s.id;
          return (
            <button
              key={s.id}
              type="button"
              className={`tpl-status-pill ${isAct ? 'active' : ''}`}
              style={{ '--st-color': s.color }}
              onClick={() => setActive(s.id)}
            >
              <span className="tpl-st-dot" />
              <span>{s.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
