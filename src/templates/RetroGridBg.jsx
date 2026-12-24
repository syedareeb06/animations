import { useState } from 'react';
import './templates.css';

export default function RetroGridBg({
  headline = 'Perspective Retro Grid',
  sub = 'Pure CSS 3D scrolling grid horizon with speed toggle.'
}) {
  const [fast, setFast] = useState(false);

  return (
    <div className={`tpl-retro-stage ${fast ? 'is-fast' : ''}`}>
      <div className="tpl-retro-grid" aria-hidden="true" />
      <div className="tpl-retro-fade" aria-hidden="true" />
      <div className="tpl-retro-content">
        <h3>{headline}</h3>
        <p>{sub}</p>
        <button type="button" className="tpl-btn tpl-btn-ghost" onClick={() => setFast(f => !f)}>
          Speed: {fast ? 'Fast' : 'Smooth'}
        </button>
      </div>
    </div>
  );
}
