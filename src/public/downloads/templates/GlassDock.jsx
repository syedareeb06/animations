import { useState } from 'react';
import './templates.css';

const DEFAULT_ITEMS = [
  { id: 'home', label: 'Home', icon: '⌂' },
  { id: 'explore', label: 'Explore', icon: '◈' },
  { id: 'layers', label: 'Components', icon: '◫' },
  { id: 'sound', label: 'Sounds', icon: '♪' },
  { id: 'charts', label: 'Analytics', icon: '▤' },
  { id: 'settings', label: 'Settings', icon: '⚙' }
];

export default function GlassDock({ items = DEFAULT_ITEMS, onSelect }) {
  const [hoveredIdx, setHoveredIdx] = useState(null);
  const [activeId, setActiveId] = useState(items[0]?.id);

  const getScale = idx => {
    if (hoveredIdx === null) return 1;
    const dist = Math.abs(idx - hoveredIdx);
    if (dist === 0) return 1.38;
    if (dist === 1) return 1.18;
    if (dist === 2) return 1.06;
    return 1;
  };

  return (
    <div className="tpl-dock-stage">
      <div className="tpl-dock-status">
        Active: <strong>{items.find(i => i.id === activeId)?.label || 'Home'}</strong>
      </div>
      <nav
        className="tpl-dock"
        aria-label="Floating dock navigation"
        onMouseLeave={() => setHoveredIdx(null)}
      >
        {items.map((item, idx) => {
          const scale = getScale(idx);
          const lift = (scale - 1) * 18;
          const isActive = item.id === activeId;
          return (
            <button
              key={item.id}
              type="button"
              className={`tpl-dock-item ${isActive ? 'is-active' : ''}`}
              style={{ transform: `translateY(-${lift.toFixed(1)}px) scale(${scale.toFixed(2)})` }}
              onMouseEnter={() => setHoveredIdx(idx)}
              onFocus={() => setHoveredIdx(idx)}
              onClick={() => {
                setActiveId(item.id);
                onSelect?.(item);
              }}
              aria-label={item.label}
            >
              <span className="tpl-dock-tooltip">{item.label}</span>
              <span className="tpl-dock-icon">{item.icon}</span>
              {isActive && <span className="tpl-dock-dot" />}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
