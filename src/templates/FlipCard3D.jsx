import { useState } from 'react';
import './templates.css';

export default function FlipCard3D({
  frontTitle = 'Front Face',
  frontDesc = 'Click anywhere on this card to flip smoothly in 3D space.',
  backTitle = 'Back Face',
  backDesc = 'Built with pure CSS preserve-3d and zero external dependencies.'
}) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div className="tpl-flip-stage">
      <button
        type="button"
        className={`tpl-flip-inner ${flipped ? 'is-flipped' : ''}`}
        onClick={() => setFlipped(f => !f)}
        aria-pressed={flipped}
      >
        <div className="tpl-flip-face tpl-flip-front">
          <span className="tpl-badge" style={{ marginBottom: 8 }}>3D Card</span>
          <h3>{frontTitle}</h3>
          <p>{frontDesc}</p>
          <small>Click to flip ↻</small>
        </div>
        <div className="tpl-flip-face tpl-flip-back">
          <span className="tpl-badge" style={{ marginBottom: 8 }}>Revealed</span>
          <h3>{backTitle}</h3>
          <p>{backDesc}</p>
          <small>Click to return ↺</small>
        </div>
      </button>
    </div>
  );
}
