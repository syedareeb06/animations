import { useState } from 'react';
import './templates.css';

const NOTES = [
  { id: 1, title: 'Batch 17 shipped', detail: '95 original live templates ready.' },
  { id: 2, title: 'Self-hosted bundle', detail: 'Zero external demo redirects.' },
  { id: 3, title: 'Zip export ready', detail: 'Download single or multiple items.' }
];

export default function NotificationBellBadge() {
  const [unread, setUnread] = useState(3);
  const [open, setOpen] = useState(false);

  return (
    <div className="tpl-card tpl-nb-card">
      <div className="tpl-nb-top">
        <button
          type="button"
          className={`tpl-nb-bell ${unread > 0 ? 'has-unread' : ''}`}
          onClick={() => {
            setOpen(v => !v);
            setUnread(0);
          }}
          aria-label="Toggle notifications"
        >
          <span className="tpl-nb-icon">🔔</span>
          {unread > 0 && <span className="tpl-nb-count">{unread}</span>}
        </button>
        <button type="button" className="tpl-kb-tab" onClick={() => setUnread(n => n + 1)}>
          + Trigger Alert
        </button>
        <button type="button" className="tpl-kb-tab" onClick={() => setUnread(0)}>
          Mark Read
        </button>
      </div>

      {open && (
        <div className="tpl-nb-panel">
          {NOTES.map(n => (
            <div key={n.id} className="tpl-nb-item">
              <strong>{n.title}</strong>
              <span>{n.detail}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
