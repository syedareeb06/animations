import { useState } from 'react';
import './templates.css';

export default function MagneticButton({
  label = 'Hover Magnetically',
  strength = 0.28,
  accentLabel = 'Clicked!'
}) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [flash, setFlash] = useState(false);

  const handleMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - (r.left + r.width / 2);
    const dy = e.clientY - (r.top + r.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
  };

  const reset = () => setOffset({ x: 0, y: 0 });

  const handleClick = () => {
    setFlash(true);
    window.setTimeout(() => setFlash(false), 1200);
  };

  return (
    <div className="tpl-magnet-stage">
      <div className="tpl-magnet-zone" onMouseMove={handleMove} onMouseLeave={reset}>
        <button
          type="button"
          className="tpl-magnet-btn"
          style={{ transform: `translate3d(${offset.x.toFixed(1)}px, ${offset.y.toFixed(1)}px, 0)` }}
          onClick={handleClick}
        >
          <span>{flash ? accentLabel : label}</span>
        </button>
      </div>
      <p className="tpl-chart-sub">Move your cursor around the button to feel the magnetic pull.</p>
    </div>
  );
}
