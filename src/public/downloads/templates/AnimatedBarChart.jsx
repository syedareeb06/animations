import { useState } from 'react';
import './templates.css';

const DEFAULT_SERIES = {
  Revenue: [
    { label: 'Jan', value: 42 },
    { label: 'Feb', value: 58 },
    { label: 'Mar', value: 51 },
    { label: 'Apr', value: 74 },
    { label: 'May', value: 66 },
    { label: 'Jun', value: 89 },
    { label: 'Jul', value: 94 },
    { label: 'Aug', value: 81 }
  ],
  Orders: [
    { label: 'Jan', value: 120 },
    { label: 'Feb', value: 148 },
    { label: 'Mar', value: 136 },
    { label: 'Apr', value: 192 },
    { label: 'May', value: 175 },
    { label: 'Jun', value: 224 },
    { label: 'Jul', value: 248 },
    { label: 'Aug', value: 210 }
  ]
};

export default function AnimatedBarChart({
  title = 'Monthly Performance',
  subtitle = 'Hover any bar to inspect values or toggle the dataset.',
  series = DEFAULT_SERIES,
  targetRatio = 0.72
}) {
  const keys = Object.keys(series);
  const [activeKey, setActiveKey] = useState(keys[0]);
  const [hovered, setHovered] = useState(null);

  const data = series[activeKey] || [];
  const max = Math.max(...data.map(d => d.value), 1);
  const unit = activeKey === 'Revenue' ? 'k' : '';
  const prefix = activeKey === 'Revenue' ? '$' : '';
  const targetValue = Math.round(max * targetRatio);

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <div>
          <h3 className="tpl-chart-title">{title}</h3>
          <p className="tpl-chart-sub">{subtitle}</p>
        </div>
        <div className="tpl-segmented" role="tablist" aria-label="Chart dataset">
          {keys.map(k => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={activeKey === k}
              className={activeKey === k ? 'active' : ''}
              onClick={() => {
                setActiveKey(k);
                setHovered(null);
              }}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-bar-stage" onMouseLeave={() => setHovered(null)}>
        <div
          className="tpl-bar-target"
          style={{ bottom: `${Math.round(targetRatio * 100)}%` }}
        >
          <span>Goal {prefix}{targetValue}{unit}</span>
        </div>

        <div className="tpl-bar-grid">
          {data.map((point, idx) => {
            const pct = Math.max(6, Math.round((point.value / max) * 100));
            const isHover = hovered === idx;
            return (
              <div
                key={point.label}
                className={`tpl-bar-col ${isHover ? 'is-hovered' : ''}`}
                onMouseEnter={() => setHovered(idx)}
                onFocus={() => setHovered(idx)}
                tabIndex={0}
              >
                <div className={`tpl-bar-tooltip ${isHover ? 'show' : ''}`}>
                  {prefix}{point.value}{unit}
                </div>
                <div className="tpl-bar-track">
                  <div
                    className="tpl-bar-fill"
                    style={{
                      height: `${pct}%`,
                      transitionDelay: `${idx * 25}ms`
                    }}
                  />
                </div>
                <span className="tpl-bar-label">{point.label}</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
