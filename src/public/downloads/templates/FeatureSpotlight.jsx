import { useState } from 'react';
import './templates.css';

const DEFAULT_FEATURES = [
  {
    id: 'speed',
    label: 'Instant Setup',
    headline: 'Drop into any React or Vite app in seconds',
    body: 'Zero lock-in, clean CSS variables, and readable JSX source files you completely own.',
    stat: '< 2 min',
    statLabel: 'Average integration',
    bars: [55, 78, 92, 86]
  },
  {
    id: 'motion',
    label: '60fps Motion',
    headline: 'Hardware-accelerated transitions by default',
    body: 'GPU-friendly transforms, opacity easing, and viewport awareness keep scrolling effortless.',
    stat: '60 fps',
    statLabel: 'Target frame rate',
    bars: [88, 96, 94, 99]
  },
  {
    id: 'theme',
    label: 'Theme Tokens',
    headline: 'Restyle every surface from one CSS block',
    body: 'Swap accent, surface, border, and radius tokens globally without hunting through component styles.',
    stat: '1 file',
    statLabel: 'Central design tokens',
    bars: [68, 74, 89, 95]
  }
];

export default function FeatureSpotlight({ features = DEFAULT_FEATURES }) {
  const [activeId, setActiveId] = useState(features[0]?.id);
  const current = features.find(f => f.id === activeId) || features[0];

  return (
    <div className="tpl-card tpl-spotlight-grid">
      <div className="tpl-spotlight-tabs" role="tablist" aria-label="Feature highlights">
        {features.map(f => (
          <button
            key={f.id}
            type="button"
            role="tab"
            aria-selected={current.id === f.id}
            className={`tpl-spot-tab ${current.id === f.id ? 'active' : ''}`}
            onClick={() => setActiveId(f.id)}
          >
            <strong>{f.label}</strong>
            <span>{f.headline}</span>
          </button>
        ))}
      </div>

      <div className="tpl-spotlight-stage" role="tabpanel">
        <span className="tpl-badge" style={{ marginBottom: 10 }}>{current.label}</span>
        <h3>{current.headline}</h3>
        <p>{current.body}</p>
        <div className="tpl-spot-preview">
          <div className="tpl-spot-metric">
            <strong>{current.stat}</strong>
            <span>{current.statLabel}</span>
          </div>
          <div className="tpl-spot-bars">
            {current.bars.map((v, i) => (
              <div key={i} className="tpl-spot-bar" style={{ height: `${v}%` }} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
