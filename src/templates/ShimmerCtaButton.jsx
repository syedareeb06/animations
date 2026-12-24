import { useState } from 'react';
import './templates.css';

export default function ShimmerCtaButton({ label = 'Get Started Free' }) {
  const [clicks, setClicks] = useState(0);
  const [variant, setVariant] = useState('cyan');

  return (
    <div className="tpl-card tpl-type-stage">
      <div className="tpl-segmented" style={{ marginBottom: 6 }}>
        {['cyan', 'indigo', 'emerald'].map(v => (
          <button key={v} type="button" className={variant === v ? 'active' : ''} onClick={() => setVariant(v)}>
            {v[0].toUpperCase() + v.slice(1)}
          </button>
        ))}
      </div>
      <button
        type="button"
        className={`tpl-shimmer-cta var-${variant}`}
        onClick={() => setClicks(c => c + 1)}
      >
        <span className="tpl-shimmer-sweep" aria-hidden="true" />
        <span className="tpl-shimmer-label">{label} →</span>
      </button>
      <small className="tpl-chart-sub">Clicks: {clicks}</small>
    </div>
  );
}
