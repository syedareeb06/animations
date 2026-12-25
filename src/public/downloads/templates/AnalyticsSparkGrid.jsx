import { useState } from 'react';
import './templates.css';

const DATASETS = {
  '7D': [
    { label: 'Users', val: '12.4k', pts: [20, 32, 28, 45, 50, 62, 74], color: '#38bdf8' },
    { label: 'Exports', val: '3.1k', pts: [12, 18, 22, 30, 29, 44, 58], color: '#34d399' },
    { label: 'Latency', val: '26ms', pts: [48, 42, 38, 35, 31, 28, 26], color: '#a78bfa' },
    { label: 'Score', val: '99%', pts: [94, 95, 96, 97, 98, 99, 99], color: '#fbbf24' }
  ],
  '30D': [
    { label: 'Users', val: '48.9k', pts: [15, 24, 38, 44, 60, 72, 88], color: '#38bdf8' },
    { label: 'Exports', val: '14.2k', pts: [10, 20, 28, 36, 48, 62, 79], color: '#34d399' },
    { label: 'Latency', val: '29ms', pts: [56, 49, 44, 39, 34, 31, 29], color: '#a78bfa' },
    { label: 'Score', val: '98%', pts: [91, 93, 95, 96, 97, 98, 98], color: '#fbbf24' }
  ],
  '90D': [
    { label: 'Users', val: '132k', pts: [8, 19, 32, 48, 64, 81, 96], color: '#38bdf8' },
    { label: 'Exports', val: '39.6k', pts: [6, 15, 27, 41, 56, 74, 92], color: '#34d399' },
    { label: 'Latency', val: '31ms', pts: [64, 58, 51, 44, 38, 34, 31], color: '#a78bfa' },
    { label: 'Score', val: '97%', pts: [88, 90, 92, 94, 95, 96, 97], color: '#fbbf24' }
  ]
};

function sparkPath(pts) {
  const max = Math.max(...pts);
  const min = Math.min(...pts);
  const range = Math.max(1, max - min);
  return pts
    .map((p, i) => {
      const x = (i / (pts.length - 1)) * 100;
      const y = 30 - ((p - min) / range) * 24;
      return `${i === 0 ? 'M' : 'L'} ${x.toFixed(1)} ${y.toFixed(1)}`;
    })
    .join(' ');
}

export default function AnalyticsSparkGrid() {
  const [range, setRange] = useState('30D');
  const cards = DATASETS[range];

  return (
    <div className="tpl-card tpl-asg-card">
      <div className="tpl-vw-head">
        <strong style={{ fontSize: '0.9rem' }}>Live Spark Metrics</strong>
        <div className="tpl-kb-tabs">
          {Object.keys(DATASETS).map(r => (
            <button key={r} type="button" className={`tpl-kb-tab ${range === r ? 'active' : ''}`} onClick={() => setRange(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-asg-grid">
        {cards.map(c => (
          <div key={c.label} className="tpl-asg-tile">
            <div className="tpl-asg-top">
              <span className="tpl-sm-label">{c.label}</span>
              <strong style={{ color: c.color }}>{c.val}</strong>
            </div>
            <svg viewBox="0 0 100 32" className="tpl-asg-svg" preserveAspectRatio="none">
              <path d={sparkPath(c.pts)} fill="none" stroke={c.color} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </div>
        ))}
      </div>
    </div>
  );
}
