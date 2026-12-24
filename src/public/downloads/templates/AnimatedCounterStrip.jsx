import { useEffect, useState } from 'react';
import './templates.css';

const STATS = [
  { label: 'Components', target: 6162, suffix: '+' },
  { label: 'Live Previews', target: 302, suffix: '' },
  { label: 'Registries', target: 18, suffix: '' }
];

export default function AnimatedCounterStrip() {
  const [runKey, setRunKey] = useState(0);
  const [vals, setVals] = useState(STATS.map(() => 0));

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 950;
    const tick = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVals(STATS.map(s => Math.round(s.target * eased)));
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [runKey]);

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <span className="tpl-chart-eyebrow">Animated Milestones</span>
        <button type="button" className="tpl-link-btn" onClick={() => setRunKey(k => k + 1)}>
          ↻ Replay
        </button>
      </div>
      <div className="tpl-counter-grid">
        {STATS.map((s, idx) => (
          <div key={s.label} className="tpl-counter-cell">
            <strong>{vals[idx].toLocaleString()}{s.suffix}</strong>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
