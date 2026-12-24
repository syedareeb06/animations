import { useState } from 'react';
import './templates.css';

const BAR_SEEDS = [0.2, 0.55, 0.85, 0.35, 0.95, 0.65, 0.4, 0.8, 0.5, 0.9, 0.3, 0.6, 0.75, 0.45, 0.88, 0.38];
const PALETTES = {
  Cyan: 'linear-gradient(180deg, #38bdf8, #6366f1)',
  Emerald: 'linear-gradient(180deg, #34d399, #0ea5e9)',
  Sunset: 'linear-gradient(180deg, #fbbf24, #f43f5e)'
};

export default function AudioVisualizerBars({ title = 'Ambient Equalizer' }) {
  const [playing, setPlaying] = useState(true);
  const [palette, setPalette] = useState('Cyan');

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <div>
          <h3 className="tpl-chart-title">{title}</h3>
          <p className="tpl-chart-sub">{playing ? 'Playing visual rhythm' : 'Paused'}</p>
        </div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <div className="tpl-segmented">
            {Object.keys(PALETTES).map(p => (
              <button
                key={p}
                type="button"
                className={palette === p ? 'active' : ''}
                onClick={() => setPalette(p)}
              >
                {p}
              </button>
            ))}
          </div>
          <button type="button" className="tpl-btn tpl-btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => setPlaying(p => !p)}>
            {playing ? '❚❚ Pause' : '▶ Play'}
          </button>
        </div>
      </div>

      <div className={`tpl-eq-stage ${playing ? 'is-playing' : ''}`}>
        {BAR_SEEDS.map((seed, idx) => (
          <span
            key={idx}
            className="tpl-eq-bar"
            style={{
              background: PALETTES[palette],
              animationDelay: `${(idx * 0.08).toFixed(2)}s`,
              animationDuration: `${(0.75 + seed * 0.65).toFixed(2)}s`,
              '--eq-h': `${Math.round(28 + seed * 68)}%`
            }}
          />
        ))}
      </div>
    </div>
  );
}
