import { useEffect, useState } from 'react';
import './templates.css';

const DEFAULT_RINGS = [
  { label: 'Core Web Vitals', value: 92, color: '#38bdf8' },
  { label: 'Accessibility', value: 84, color: '#818cf8' },
  { label: 'Test Coverage', value: 76, color: '#34d399' }
];

export default function ProgressRings({ title = 'Quality Score', rings = DEFAULT_RINGS }) {
  const [mounted, setMounted] = useState(false);
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    const id = requestAnimationFrame(() => setMounted(true));
    return () => cancelAnimationFrame(id);
  }, []);

  const active = rings[selected] || rings[0];
  const center = 95;

  return (
    <div className="tpl-card tpl-rings-card">
      <div className="tpl-rings-visual">
        <svg viewBox="0 0 190 190" className="tpl-rings-svg" role="img" aria-label={title}>
          {rings.map((ring, idx) => {
            const r = 74 - idx * 17;
            const c = 2 * Math.PI * r;
            const progress = mounted ? Math.max(0, Math.min(100, ring.value)) / 100 : 0;
            const offset = c * (1 - progress);
            const isDim = selected !== null && selected !== idx;
            return (
              <g
                key={ring.label}
                style={{ opacity: isDim ? 0.42 : 1, transition: 'opacity 0.22s ease', cursor: 'pointer' }}
                onClick={() => setSelected(idx)}
              >
                <circle
                  cx={center}
                  cy={center}
                  r={r}
                  fill="none"
                  stroke="rgba(148, 163, 184, 0.14)"
                  strokeWidth="12"
                />
                <circle
                  cx={center}
                  cy={center}
                  r={r}
                  fill="none"
                  stroke={ring.color}
                  strokeWidth="12"
                  strokeLinecap="round"
                  strokeDasharray={c}
                  strokeDashoffset={offset}
                  transform={`rotate(-90 ${center} ${center})`}
                  style={{ transition: `stroke-dashoffset 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${idx * 100}ms` }}
                />
              </g>
            );
          })}
        </svg>
        <div className="tpl-rings-center">
          <strong style={{ color: active.color }}>{active.value}%</strong>
          <span>{active.label}</span>
        </div>
      </div>

      <div className="tpl-rings-legend">
        <h3 className="tpl-chart-title" style={{ marginBottom: 10 }}>{title}</h3>
        {rings.map((ring, idx) => (
          <button
            key={ring.label}
            type="button"
            className={`tpl-ring-item ${selected === idx ? 'active' : ''}`}
            onClick={() => setSelected(idx)}
          >
            <span className="tpl-ring-dot" style={{ background: ring.color }} />
            <span className="tpl-ring-name">{ring.label}</span>
            <strong>{ring.value}%</strong>
          </button>
        ))}
      </div>
    </div>
  );
}
