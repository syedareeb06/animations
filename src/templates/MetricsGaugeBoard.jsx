import { useState } from 'react';
import './templates.css';

const PRESETS = {
  Idle: [
    { label: 'Latency', value: 18, max: 100, unit: 'ms', color: '#38bdf8' },
    { label: 'Uptime', value: 99, max: 100, unit: '%', color: '#34d399' },
    { label: 'Cache Hit', value: 96, max: 100, unit: '%', color: '#a78bfa' }
  ],
  Normal: [
    { label: 'Latency', value: 42, max: 100, unit: 'ms', color: '#38bdf8' },
    { label: 'Uptime', value: 99, max: 100, unit: '%', color: '#34d399' },
    { label: 'Cache Hit', value: 89, max: 100, unit: '%', color: '#a78bfa' }
  ],
  Peak: [
    { label: 'Latency', value: 78, max: 100, unit: 'ms', color: '#fbbf24' },
    { label: 'Uptime', value: 97, max: 100, unit: '%', color: '#34d399' },
    { label: 'Cache Hit', value: 74, max: 100, unit: '%', color: '#f472b6' }
  ]
};

export default function MetricsGaugeBoard() {
  const [mode, setMode] = useState('Normal');
  const gauges = PRESETS[mode];
  const r = 34;
  const semi = Math.PI * r;

  return (
    <div className="tpl-card tpl-mgb-card">
      <div className="tpl-vw-head">
        <strong style={{ fontSize: '0.88rem' }}>Service Health Gauges</strong>
        <div className="tpl-mgb-modes">
          {Object.keys(PRESETS).map(k => (
            <button key={k} type="button" className={mode === k ? 'active' : ''} onClick={() => setMode(k)}>
              {k}
            </button>
          ))}
        </div>
      </div>
      <div className="tpl-mgb-grid">
        {gauges.map(g => {
          const offset = semi * (1 - g.value / g.max);
          return (
            <div key={g.label} className="tpl-mgb-item">
              <svg viewBox="0 0 90 54" className="tpl-mgb-svg">
                <path d="M11 45 A34 34 0 0 1 79 45" fill="none" stroke="rgba(148,163,184,0.18)" strokeWidth="7" strokeLinecap="round" />
                <path
                  d="M11 45 A34 34 0 0 1 79 45"
                  fill="none"
                  stroke={g.color}
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeDasharray={semi}
                  strokeDashoffset={offset}
                  style={{ transition: 'stroke-dashoffset 0.45s cubic-bezier(.22,1,.36,1)' }}
                />
                <text x="45" y="42" textAnchor="middle" fill="#f8fafc" fontSize="13" fontWeight="700">
                  {g.value}{g.unit}
                </text>
              </svg>
              <span>{g.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
