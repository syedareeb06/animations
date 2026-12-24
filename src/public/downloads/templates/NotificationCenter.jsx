import { useState } from 'react';
import './templates.css';

const DEFAULT_NOTIFS = [
  { id: 1, title: 'Deployment succeeded', desc: 'syedareeb06/animations is now live on Pages.', time: '2m ago', unread: true },
  { id: 2, title: 'New template ready', desc: 'Batch 4 App & Form components added.', time: '14m ago', unread: true },
  { id: 3, title: 'Audit passed', desc: '242/242 React Bits items synced with registry.', time: '1h ago', unread: false }
];

export default function NotificationCenter({ initialItems = DEFAULT_NOTIFS }) {
  const [items, setItems] = useState(initialItems);
  const [tab, setTab] = useState('all');

  const unreadCount = items.filter(i => i.unread).length;
  const visible = tab === 'unread' ? items.filter(i => i.unread) : items;

  const markRead = id => setItems(prev => prev.map(i => (i.id === id ? { ...i, unread: false } : i)));
  const markAllRead = () => setItems(prev => prev.map(i => ({ ...i, unread: false })));
  const dismiss = id => setItems(prev => prev.filter(i => i.id !== id));

  return (
    <div className="tpl-card tpl-notif-card">
      <div className="tpl-chart-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <h3 className="tpl-chart-title">Notifications</h3>
          {unreadCount > 0 && <span className="tpl-sidebar-badge">{unreadCount}</span>}
        </div>
        <button type="button" className="tpl-link-btn" onClick={markAllRead} disabled={unreadCount === 0}>
          Mark all read
        </button>
      </div>

      <div className="tpl-segmented" role="tablist" style={{ alignSelf: 'flex-start' }}>
        <button type="button" role="tab" aria-selected={tab === 'all'} className={tab === 'all' ? 'active' : ''} onClick={() => setTab('all')}>
          All ({items.length})
        </button>
        <button type="button" role="tab" aria-selected={tab === 'unread'} className={tab === 'unread' ? 'active' : ''} onClick={() => setTab('unread')}>
          Unread ({unreadCount})
        </button>
      </div>

      <ul className="tpl-notif-list">
        {visible.length === 0 ? (
          <li className="tpl-cmd-empty">You&apos;re all caught up!</li>
        ) : (
          visible.map(item => (
            <li key={item.id} className={`tpl-notif-item ${item.unread ? 'is-unread' : ''}`}>
              <button type="button" className="tpl-notif-body" onClick={() => markRead(item.id)}>
                <div className="tpl-notif-title">
                  {item.unread && <span className="tpl-notif-dot" />}
                  <strong>{item.title}</strong>
                  <small>{item.time}</small>
                </div>
                <p>{item.desc}</p>
              </button>
              <button type="button" className="tpl-link-btn" onClick={() => dismiss(item.id)} aria-label="Dismiss notification">
                ×
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}
