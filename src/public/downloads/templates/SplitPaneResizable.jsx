import { useRef, useState } from 'react';
import './templates.css';

const PRESETS = [
  { label: '30 / 70', value: 30 },
  { label: '50 / 50', value: 50 },
  { label: '70 / 30', value: 70 }
];

export default function SplitPaneResizable() {
  const containerRef = useRef(null);
  const [ratio, setRatio] = useState(52);
  const [dragging, setDragging] = useState(false);

  const updateFromClientX = clientX => {
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return;
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setRatio(Math.round(Math.min(78, Math.max(22, pct))));
  };

  const onPointerMove = e => {
    if (!dragging) return;
    updateFromClientX(e.clientX);
  };

  return (
    <div className="tpl-card tpl-sp-wrap">
      <div className="tpl-hm-head" style={{ marginBottom: 12 }}>
        <div>
          <h4 style={{ margin: 0 }}>Resizable Split Pane Workspace</h4>
          <span className="tpl-dt-muted" style={{ fontSize: '0.8rem' }}>
            Drag the center handle or choose a ratio ({ratio}% / {100 - ratio}%)
          </span>
        </div>
        <div className="tpl-kb-tabs">
          {PRESETS.map(p => (
            <button
              key={p.label}
              type="button"
              className={`tpl-kb-tab ${Math.abs(ratio - p.value) <= 2 ? 'active' : ''}`}
              onClick={() => setRatio(p.value)}
            >
              {p.label}
            </button>
          ))}
        </div>
      </div>

      <div
        ref={containerRef}
        className={`tpl-sp-shell ${dragging ? 'is-dragging' : ''}`}
        onPointerMove={onPointerMove}
        onPointerUp={() => setDragging(false)}
        onPointerLeave={() => setDragging(false)}
      >
        <div className="tpl-sp-pane" style={{ width: `${ratio}%` }}>
          <div className="tpl-sp-label">EDITOR</div>
          <pre className="tpl-sp-code">{`export function StatusCard() {
  return (
    <div className="glow-card">
      <h3>99.98% Uptime</h3>
      <p>All regions healthy</p>
    </div>
  );
}`}</pre>
        </div>

        <button
          type="button"
          className="tpl-sp-handle"
          aria-label="Resize split panes"
          onPointerDown={e => {
            e.currentTarget.setPointerCapture?.(e.pointerId);
            setDragging(true);
          }}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft') setRatio(r => Math.max(22, r - 4));
            if (e.key === 'ArrowRight') setRatio(r => Math.min(78, r + 4));
          }}
        >
          <span />
        </button>

        <div className="tpl-sp-pane tpl-sp-preview" style={{ width: `${100 - ratio}%` }}>
          <div className="tpl-sp-label">LIVE PREVIEW</div>
          <div className="tpl-sp-mock">
            <span className="tpl-sp-dot" />
            <h5>99.98% Uptime</h5>
            <p>All 12 edge regions healthy · 28ms avg</p>
          </div>
        </div>
      </div>
    </div>
  );
}
