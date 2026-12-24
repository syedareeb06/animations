import { useState } from 'react';
import './templates.css';

export default function RangeSliderDual({ min = 0, max = 1000 }) {
  const [low, setLow] = useState(200);
  const [high, setHigh] = useState(760);

  const leftPct = ((low - min) / (max - min)) * 100;
  const rightPct = ((high - min) / (max - min)) * 100;

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <span className="tpl-chart-eyebrow">Price Range Filter</span>
        <strong style={{ color: '#38bdf8', fontSize: '0.92rem' }}>
          ${low} – ${high}
        </strong>
      </div>
      <div className="tpl-dual-wrap">
        <div className="tpl-dual-track" />
        <div
          className="tpl-dual-fill"
          style={{ left: `${leftPct}%`, width: `${Math.max(0, rightPct - leftPct)}%` }}
        />
        <input
          type="range"
          min={min}
          max={max}
          value={low}
          onChange={e => setLow(Math.min(Number(e.target.value), high - 20))}
          className="tpl-dual-input"
          aria-label="Minimum price"
        />
        <input
          type="range"
          min={min}
          max={max}
          value={high}
          onChange={e => setHigh(Math.max(Number(e.target.value), low + 20))}
          className="tpl-dual-input"
          aria-label="Maximum price"
        />
      </div>
    </div>
  );
}
