import { useState } from 'react';
import './templates.css';

const DEFAULT_EVENTS = [
  { id: 1, category: 'Deploy', title: 'Production build #412 live', meta: 'main · 2m ago', status: 'success' },
  { id: 2, category: 'Orders', title: 'New checkout completed (₹2,499)', meta: 'UPI · 6m ago', status: 'info' },
  { id: 3, category: 'Security', title: 'Rate-limit rule triggered on /api/auth', meta: 'Edge · 18m ago', status: 'warn' },
  { id: 4, category: 'Deploy', title: 'Preview branch deployed cleanly', meta: 'feat/charts · 41m ago', status: 'success' },
  { id: 5, category: 'Orders', title: 'Refund approved (#ORD-1842)', meta: 'Support · 1h ago', status: 'info' }
];

const FILTERS = ['All', 'Deploy', 'Orders', 'Security'];

export default function LiveActivityFeed({ title = 'Recent Activity', events = DEFAULT_EVENTS }) {
  const [filter, setFilter] = useState('All');
  const [expandedId, setExpandedId] = useState(null);

  const visible = filter === 'All' ? events : events.filter(e => e.category === filter);

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="tpl-live-dot" aria-hidden="true" />
          <h3 className="tpl-chart-title">{title}</h3>
        </div>
        <div className="tpl-segmented" role="tablist" aria-label="Filter activity">
          {FILTERS.map(f => (
            <button
              key={f}
              type="button"
              role="tab"
              aria-selected={filter === f}
              className={filter === f ? 'active' : ''}
              onClick={() => setFilter(f)}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <ul className="tpl-feed-list">
        {visible.map(ev => {
          const open = expandedId === ev.id;
          return (
            <li key={ev.id} className={`tpl-feed-item status-${ev.status}`}>
              <button
                type="button"
                className="tpl-feed-btn"
                onClick={() => setExpandedId(open ? null : ev.id)}
              >
                <span className="tpl-feed-indicator" />
                <span className="tpl-feed-body">
                  <strong>{ev.title}</strong>
                  <small>{ev.category} · {ev.meta}</small>
                </span>
                <span className="tpl-feed-badge">{ev.status}</span>
              </button>
              {open && (
                <div className="tpl-feed-detail">
                  Event ID: <code>EVT-{String(ev.id).padStart(4, '0')}</code> · Click again to collapse.
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
