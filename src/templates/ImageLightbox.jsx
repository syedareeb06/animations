import { useState } from 'react';
import './templates.css';

const SLIDES = [
  { id: 1, title: 'Aurora Horizon', caption: 'Vibrant layered gradient study', bg: 'linear-gradient(135deg, #0ea5e9 0%, #6366f1 55%, #0f172a 100%)' },
  { id: 2, title: 'Emerald Drift', caption: 'Clean aquatic glass palette', bg: 'linear-gradient(135deg, #10b981 0%, #0ea5e9 60%, #0b1220 100%)' },
  { id: 3, title: 'Solar Pulse', caption: 'High-contrast sunset accent', bg: 'linear-gradient(135deg, #f59e0b 0%, #ef4444 55%, #1e1b4b 100%)' },
  { id: 4, title: 'Obsidian Mist', caption: 'Subtle dark surface depth', bg: 'linear-gradient(135deg, #334155 0%, #0f172a 60%, #020617 100%)' }
];

export default function ImageLightbox({ slides = SLIDES }) {
  const [openIdx, setOpenIdx] = useState(null);
  const current = openIdx !== null ? slides[openIdx] : null;

  const step = dir => {
    setOpenIdx(prev => (prev === null ? 0 : (prev + dir + slides.length) % slides.length));
  };

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-lb-grid">
        {slides.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            className="tpl-lb-thumb"
            style={{ background: s.bg }}
            onClick={() => setOpenIdx(idx)}
          >
            <span>{s.title}</span>
          </button>
        ))}
      </div>

      {current && (
        <div className="tpl-lb-viewer" style={{ background: current.bg }} role="dialog" aria-label={current.title}>
          <div className="tpl-lb-bar">
            <div>
              <strong>{current.title}</strong>
              <small>{current.caption}</small>
            </div>
            <div className="tpl-lb-btns">
              <button type="button" onClick={() => step(-1)} aria-label="Previous">←</button>
              <button type="button" onClick={() => step(1)} aria-label="Next">→</button>
              <button type="button" onClick={() => setOpenIdx(null)} aria-label="Close">×</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
