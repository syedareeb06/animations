import { useMemo, useState } from 'react';
import './templates.css';

export default function ActivityHeatmapMini() {
  const days = useMemo(
    () =>
      Array.from({ length: 50 }, (_, i) => {
        const level = ((i * 7 + (i % 5) * 3) % 5);
        return { id: i + 1, level, count: level * 3 };
      }),
    []
  );
  const [picked, setPicked] = useState(days[49]);

  return (
    <div className="tpl-card tpl-ahm-card">
      <div className="tpl-vw-head">
        <strong style={{ fontSize: '0.88rem' }}>50-Day Streak</strong>
        <span className="tpl-dt-muted" style={{ fontSize: '0.74rem' }}>
          Day {picked.id}: {picked.count} updates
        </span>
      </div>
      <div className="tpl-ahm-grid">
        {days.map(d => (
          <button
            key={d.id}
            type="button"
            className={`tpl-ahm-cell lv-${d.level} ${picked.id === d.id ? 'selected' : ''}`}
            aria-label={`Day ${d.id}: ${d.count} updates`}
            onClick={() => setPicked(d)}
          />
        ))}
      </div>
    </div>
  );
}
