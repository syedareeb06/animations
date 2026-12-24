import { useState } from 'react';
import './templates.css';

export default function VideoBannerHero({
  title = 'Launch products that feel alive',
  subtitle = 'Ambient animated media hero with zero external video weight and instant glass controls.'
}) {
  const [playing, setPlaying] = useState(true);

  return (
    <div className={`tpl-vb-hero ${playing ? 'is-playing' : ''}`}>
      <div className="tpl-vb-bg" aria-hidden="true" />
      <div className="tpl-vb-overlay">
        <div className="tpl-vb-glass">
          <span className="tpl-badge" style={{ marginBottom: 10 }}>Ambient Media Hero</span>
          <h2>{title}</h2>
          <p>{subtitle}</p>
          <div className="tpl-actions" style={{ justifyContent: 'center' }}>
            <button type="button" className="tpl-btn tpl-btn-primary">Start Building</button>
            <button type="button" className="tpl-btn tpl-btn-ghost" onClick={() => setPlaying(p => !p)}>
              {playing ? '❚❚ Pause Motion' : '▶ Resume Motion'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
