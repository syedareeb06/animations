import { useState } from 'react';
import './templates.css';

export default function SplitCompareSlider({
  beforeLabel = 'Before',
  afterLabel = 'After'
}) {
  const [split, setSplit] = useState(52);

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-cmp-slider-stage">
        <div className="tpl-cmp-after">
          <span className="tpl-cmp-tag right">{afterLabel}</span>
          <strong>Enhanced UI</strong>
          <small>Gradients · Glow · Motion</small>
        </div>
        <div className="tpl-cmp-before" style={{ width: `${split}%` }}>
          <span className="tpl-cmp-tag left">{beforeLabel}</span>
          <strong>Plain Wireframe</strong>
          <small>Static · Flat · Minimal</small>
        </div>
        <div className="tpl-cmp-handle" style={{ left: `${split}%` }} aria-hidden="true">
          <span>⇄</span>
        </div>
        <input
          type="range"
          min={10}
          max={90}
          value={split}
          onChange={e => setSplit(Number(e.target.value))}
          className="tpl-cmp-range"
          aria-label="Compare before and after"
        />
      </div>
    </div>
  );
}
