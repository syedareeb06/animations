import { useEffect, useState } from 'react';
import './templates.css';

const DEFAULT_METRICS = [
  { label: 'Monthly Revenue', target: 48200, prefix: '$', suffix: '', delta: '+18.4%', spark: [24, 30, 28, 35, 39, 44, 48] },
  { label: 'Active Users', target: 12480, prefix: '', suffix: '', delta: '+12.1%', spark: [82, 88, 91, 95, 102, 114, 125] },
  { label: 'Conversion Rate', target: 4.8, decimals: 1, prefix: '', suffix: '%', delta: '+0.6%', spark: [3.4, 3.6, 3.9, 4.1, 4.3, 4.6, 4.8] },
  { label: 'Avg. Response', target: 142, prefix: '', suffix: 'ms', delta: '-19%', positiveDown: true, spark: [196, 184, 178, 165, 158, 149, 142] }
];

function CountValue({ target, decimals = 0, prefix = '', suffix = '' }) {
  const [val, setVal] = useState(0);

  useEffect(() => {
    let raf;
    const start = performance.now();
    const duration = 800;
    const tick = now => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setVal(target * eased);
      if (t < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [target]);

  const formatted = decimals > 0
    ? val.toFixed(decimals)
    : Math.round(val).toLocaleString();

  return <>{prefix}{formatted}{suffix}</>;
}

function MiniSpark({ data, color }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const span = Math.max(max - min, 1);
  const pts = data
    .map((v, i) => `${((i / (data.length - 1)) * 78 + 2).toFixed(1)},${(24 - ((v - min) / span) * 20).toFixed(1)}`)
    .join(' ');
  return (
    <svg viewBox="0 0 82 28" className="tpl-mini-spark" aria-hidden="true">
      <polyline fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" points={pts} />
    </svg>
  );
}

export default function KpiMetricGrid({ metrics = DEFAULT_METRICS }) {
  const handleMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div className="tpl-kpi-grid">
      {metrics.map(m => {
        const good = m.positiveDown ? m.delta.startsWith('-') : !m.delta.startsWith('-');
        const accent = good ? '#34d399' : '#f87171';
        return (
          <div key={m.label} className="tpl-bento-card tpl-kpi-card" onMouseMove={handleMove}>
            <div className="tpl-kpi-top">
              <span className="tpl-chart-eyebrow">{m.label}</span>
              <span className={`tpl-delta ${good ? 'up' : 'down'}`}>{m.delta}</span>
            </div>
            <div className="tpl-kpi-bottom">
              <strong className="tpl-kpi-num">
                <CountValue target={m.target} decimals={m.decimals} prefix={m.prefix} suffix={m.suffix} />
              </strong>
              <MiniSpark data={m.spark} color={accent} />
            </div>
          </div>
        );
      })}
    </div>
  );
}
