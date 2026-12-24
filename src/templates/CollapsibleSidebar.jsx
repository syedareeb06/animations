import { useState } from 'react';
import './templates.css';

const DEFAULT_SECTIONS = [
  {
    title: 'Workspace',
    items: [
      { id: 'overview', label: 'Overview', icon: '⌂' },
      { id: 'projects', label: 'Projects', icon: '◫', badge: '6' },
      { id: 'analytics', label: 'Analytics', icon: '◔' }
    ]
  },
  {
    title: 'System',
    items: [
      { id: 'members', label: 'Members', icon: '◎' },
      { id: 'alerts', label: 'Notifications', icon: '◉', badge: '3' },
      { id: 'settings', label: 'Settings', icon: '⚙' }
    ]
  }
];

export default function CollapsibleSidebar({ sections = DEFAULT_SECTIONS }) {
  const [collapsed, setCollapsed] = useState(false);
  const [activeId, setActiveId] = useState('overview');

  return (
    <div className="tpl-sidebar-demo">
      <aside className={`tpl-sidebar ${collapsed ? 'is-collapsed' : ''}`} aria-label="App sidebar">
        <div className="tpl-sidebar-head">
          {!collapsed && <strong>Console</strong>}
          <button
            type="button"
            className="tpl-sidebar-toggle"
            onClick={() => setCollapsed(c => !c)}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            title={collapsed ? 'Expand' : 'Collapse'}
          >
            {collapsed ? '»' : '«'}
          </button>
        </div>

        <div className="tpl-sidebar-groups">
          {sections.map(sec => (
            <div key={sec.title} className="tpl-sidebar-group">
              {!collapsed && <div className="tpl-sidebar-label">{sec.title}</div>}
              {sec.items.map(item => {
                const isActive = item.id === activeId;
                return (
                  <button
                    key={item.id}
                    type="button"
                    className={`tpl-sidebar-item ${isActive ? 'active' : ''}`}
                    onClick={() => setActiveId(item.id)}
                    title={collapsed ? item.label : undefined}
                  >
                    <span className="tpl-sidebar-ico" aria-hidden="true">{item.icon}</span>
                    {!collapsed && <span className="tpl-sidebar-text">{item.label}</span>}
                    {!collapsed && item.badge && <span className="tpl-sidebar-badge">{item.badge}</span>}
                  </button>
                );
              })}
            </div>
          ))}
        </div>
      </aside>

      <div className="tpl-sidebar-content">
        <span className="tpl-chart-eyebrow">Current View</span>
        <h4>{sections.flatMap(s => s.items).find(i => i.id === activeId)?.label}</h4>
        <p className="tpl-chart-sub">Click the « button in the sidebar header to toggle compact icon-rail mode.</p>
      </div>
    </div>
  );
}
