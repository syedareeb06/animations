import { useId, useMemo, useState } from 'react';
import './templates.css';

const DEFAULT_RANGES = {
  '7D': [124, 142, 138, 169, 161, 188, 204],
  '30D': [98, 112, 105, 129, 144, 138, 152, 166, 159, 178, 195, 204],
  '90D': [62, 74, 81, 79, 96, 108, 102, 119, 134, 128, 146, 158, 172, 189, 204]
};

export default function AreaSparkline({
  title = 'Traffic Growth',
  unit = ' visits',
  ranges = DEFAULT_RANGES,
  accent = '#38bdf8'
}) {
  const gradId = useId().replace(/:/g, '');
  const rangeKeys = Object.keys(ranges);
  const [range, setRange] = useState(rangeKeys[0]);
  const [focusIdx, setFocusIdx] = useState(null);

  const values = ranges[range] || [];
  const W = 520;
  const H = 170;
  const PAD = 14;

  const { linePath, areaPath, pts, deltaPct } = useMemo(() => {
    const min = Math.min(...values);
    const max = Math.max(...values);
    const span = Math.max(max - min, 1);
    const stepX = values.length > 1 ? (W - PAD * 2) / (values.length - 1) : 0;
    const points = values.map((v, i) => ({
      x: PAD + i * stepX,
      y: H - PAD - ((v - min) / span) * (H - PAD * 2),
      v
    }));

    const line = points
      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x.toFixed(1)} ${p.y.toFixed(1)}`)
      .join(' ');
    const area = points.length
      ? `${line} L ${points[points.length - 1].x.toFixed(1)} ${H - 4} L ${points[0].x.toFixed(1)} ${H - 4} Z`
      : '';
    const first = values[0] || 1;
    const last = values[values.length - 1] || 0;
    const delta = (((last - first) / first) * 100).toFixed(1);
    return { linePath: line, areaPath: area, pts: points, deltaPct: delta };
  }, [values]);

  const activePoint = focusIdx !== null && pts[focusIdx] ? pts[focusIdx] : pts[pts.length - 1];
  const isUp = Number(deltaPct) >= 0;

  const handleMove = e => {
    const rect = e.currentTarget.getBoundingClientRect();
    const relX = (e.clientX - rect.left) / Math.max(rect.width, 1);
    const idx = Math.round(relX * (pts.length - 1));
    setFocusIdx(Math.max(0, Math.min(pts.length - 1, idx)));
  };

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <div>
          <span className="tpl-chart-eyebrow">{title}</span>
          <div className="tpl-spark-kpi">
            <strong>{activePoint ? `${activePoint.v}${unit}` : '—'}</strong>
            <span className={`tpl-delta ${isUp ? 'up' : 'down'}`}>
              {isUp ? '↑' : '↓'} {Math.abs(Number(deltaPct))}%
            </span>
          </div>
        </div>
        <div className="tpl-segmented" role="tablist" aria-label="Time range">
          {rangeKeys.map(k => (
            <button
              key={k}
              type="button"
              role="tab"
              aria-selected={range === k}
              className={range === k ? 'active' : ''}
              onClick={() => {
                setRange(k);
                setFocusIdx(null);
              }}
            >
              {k}
            </button>
          ))}
        </div>
      </div>

      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="tpl-spark-svg"
        onMouseMove={handleMove}
        onMouseLeave={() => setFocusIdx(null)}
        role="img"
        aria-label={`${title} area chart`}
      >
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={accent} stopOpacity="0.42" />
            <stop offset="100%" stopColor={accent} stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <path d={areaPath} fill={`url(#${gradId})`} />
        <path d={linePath} fill="none" stroke={accent} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
        {activePoint && (
          <g>
            <line
              x1={activePoint.x}
              x2={activePoint.x}
              y1={8}
              y2={H - 4}
              stroke="rgba(148, 163, 184, 0.35)"
              strokeDasharray="4 4"
            />
            <circle cx={activePoint.x} cy={activePoint.y} r="7" fill={accent} opacity="0.25" />
            <circle cx={activePoint.x} cy={activePoint.y} r="4" fill="#070b14" stroke={accent} strokeWidth="2.2" />
          </g>
        )}
      </svg>
    </div>
  );
}
