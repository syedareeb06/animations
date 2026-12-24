import { useState } from 'react';
import './templates.css';

export default function GlassModalDemo() {
  const [open, setOpen] = useState(true);

  return (
    <div className="tpl-gm-stage">
      <div className="tpl-gm-backdrop-art" aria-hidden="true">
        <div className="tpl-gm-orb a" />
        <div className="tpl-gm-orb b" />
      </div>

      {open ? (
        <div className="tpl-gm-dialog" role="dialog" aria-label="Frosted glass modal preview">
          <div className="tpl-gm-head">
            <strong>Confirm Publish</strong>
            <button type="button" className="tpl-link-btn" onClick={() => setOpen(false)} aria-label="Close modal">
              ×
            </button>
          </div>
          <p className="tpl-chart-sub">
            Your latest UI bundle is ready to deploy. All assets are optimized and verified cleanly.
          </p>
          <div className="tpl-gm-actions">
            <button type="button" className="tpl-btn tpl-btn-ghost" onClick={() => setOpen(false)}>
              Cancel
            </button>
            <button type="button" className="tpl-btn tpl-btn-primary" onClick={() => setOpen(false)}>
              Publish Now
            </button>
          </div>
        </div>
      ) : (
        <button type="button" className="tpl-btn tpl-btn-primary" style={{ position: 'relative', zIndex: 2 }} onClick={() => setOpen(true)}>
          Open Glass Modal
        </button>
      )}
    </div>
  );
}
