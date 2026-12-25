import { useMemo, useState } from 'react';
import './templates.css';

const PALETTES = {
  Emerald: ['#0f172a', '#064e3b', '#059669', '#10b981', '#6ee7b7'],
  Cyan: ['#0f172a', '#164e63', '#0284c7', '#38bdf8', '#bae6fd'],
  Violet: ['#0f172a', '#3b0764', '#7c3aed', '#a78bfa', '#ddd6fe'],
  Amber: ['#0f172a', '#78350f', '#d97706', '#f59e0b', '#fde68a']
};

function generateGrid(weeks = 24) {
  const cells = [];
  for (let w = 0; w < weeks; w++) {
    const col = [];
    for (let d = 0; d < 7; d++) {
      const seed = (w * 17 + d * 31 + w * d * 7) % 19;
      const count = seed < 5 ? 0 : seed < 9 ? 1 : seed < 13 ? 3 : seed < 17 ? 6 : 11;
      const level = count === 0 ? 0 : count <= 1 ? 1 : count <= 3 ? 2 : count <= 6 ? 3 : 4;
      const dayLabel = `W${w + 1} · ${['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'][d]}`;
      col.push({ key: `${w}-${d}`, level, count, dayLabel });
    }
    cells.push(col);
  }
  return cells;
}

export default function HeatmapGrid() {
  const [palette, setPalette] = useState('Cyan');
  const [hovered, setHovered] = useState(null);

  const weeks = useMemo(() => generateGrid(24), []);
  const total = useMemo(
    () => weeks.flat().reduce((sum, c) => sum + c.count, 0),
    [weeks]
  );
  const colors = PALETTES[palette];

  return (
    <div className="tpl-card tpl-hm-card">
      <div className="tpl-hm-head">
        <div>
          <h4 style={{ margin: 0 }}>Activity Heatmap</h4>
          <span className="tpl-dt-muted" style={{ fontSize: '0.8rem' }}>
            {total} contributions in the last 24 weeks
            {hovered ? ` — ${hovered.dayLabel}: ${hovered.count} commits` : ''}
          </span>
        </div>
        <div className="tpl-kb-tabs">
          {Object.keys(PALETTES).map(name => (
            <button
              key={name}
              type="button"
              className={`tpl-kb-tab ${palette === name ? 'active' : ''}`}
              onClick={() => setPalette(name)}
            >
              {name}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-hm-scroll">
        <div className="tpl-hm-grid" role="img" aria-label="24-week contribution heatmap">
          {weeks.map((col, wIdx) => (
            <div key={wIdx} className="tpl-hm-col">
              {col.map(cell => (
                <button
                  key={cell.key}
                  type="button"
                  className="tpl-hm-cell"
                  style={{ background: colors[cell.level] }}
                  aria-label={`${cell.dayLabel}: ${cell.count} contributions`}
                  onMouseEnter={() => setHovered(cell)}
                  onFocus={() => setHovered(cell)}
                  onMouseLeave={() => setHovered(null)}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <div className="tpl-hm-legend">
        <span>Less</span>
        {colors.map((c, i) => (
          <span key={i} className="tpl-hm-swatch" style={{ background: c }} />
        ))}
        <span>More</span>
      </div>
    </div>
  );
}
