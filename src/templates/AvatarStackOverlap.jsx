import { useState } from 'react';
import './templates.css';

const TEAM = [
  { initials: 'AR', name: 'Areeb', role: 'Lead Dev', bg: 'linear-gradient(135deg, #0ea5e9, #6366f1)' },
  { initials: 'RS', name: 'Riya', role: 'UI Designer', bg: 'linear-gradient(135deg, #34d399, #0ea5e9)' },
  { initials: 'AN', name: 'Arjun', role: 'Motion Eng', bg: 'linear-gradient(135deg, #f59e0b, #ef4444)' },
  { initials: 'MP', name: 'Maya', role: 'Product', bg: 'linear-gradient(135deg, #ec4899, #8b5cf6)' },
  { initials: 'KT', name: 'Kabir', role: 'Shaders', bg: 'linear-gradient(135deg, #22d3ee, #3b82f6)' }
];

export default function AvatarStackOverlap() {
  const [hovered, setHovered] = useState(null);

  return (
    <div className="tpl-card tpl-type-stage">
      <span className="tpl-chart-eyebrow">Active Contributors</span>
      <div className="tpl-ava-stack" onMouseLeave={() => setHovered(null)}>
        {TEAM.map((m, idx) => (
          <button
            key={m.initials}
            type="button"
            className="tpl-ava-item"
            style={{ background: m.bg, zIndex: hovered === idx ? 10 : TEAM.length - idx }}
            onMouseEnter={() => setHovered(idx)}
            onFocus={() => setHovered(idx)}
            aria-label={`${m.name} — ${m.role}`}
          >
            {m.initials}
            {hovered === idx && (
              <span className="tpl-ava-tip">
                <strong>{m.name}</strong> · {m.role}
              </span>
            )}
          </button>
        ))}
        <span className="tpl-ava-more">+12</span>
      </div>
      <small className="tpl-chart-sub">Hover any avatar to lift and inspect member details.</small>
    </div>
  );
}
