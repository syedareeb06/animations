import { useState } from 'react';
import './templates.css';

const DEFAULT_TRAIL = [
  { id: 'root', label: 'Workspace' },
  { id: 'apps', label: 'Apps', options: ['Apps', 'Packages', 'Docs'] },
  { id: 'store', label: 'Storefront', options: ['Storefront', 'Admin', 'Analytics'] },
  { id: 'theme', label: 'Theme Settings' }
];

export default function BreadcrumbBar({ trail = DEFAULT_TRAIL }) {
  const [items, setItems] = useState(trail);
  const [openIdx, setOpenIdx] = useState(null);
  const [copied, setCopied] = useState(false);

  const pathString = items.map(i => i.label).join(' / ');

  const copyPath = () => {
    navigator.clipboard?.writeText(pathString).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div className="tpl-card tpl-crumb-card">
      <nav className="tpl-crumb-nav" aria-label="Breadcrumb">
        <ol className="tpl-crumb-list">
          {items.map((item, idx) => {
            const isLast = idx === items.length - 1;
            const hasMenu = Array.isArray(item.options) && item.options.length > 0;
            return (
              <li key={item.id} className="tpl-crumb-li">
                {idx > 0 && <span className="tpl-crumb-sep" aria-hidden="true">/</span>}
                {hasMenu ? (
                  <div className="tpl-crumb-menu-wrap">
                    <button
                      type="button"
                      className="tpl-crumb-btn"
                      aria-expanded={openIdx === idx}
                      onClick={() => setOpenIdx(prev => (prev === idx ? null : idx))}
                    >
                      {item.label} <span className="tpl-caret">▾</span>
                    </button>
                    {openIdx === idx && (
                      <div className="tpl-crumb-dropdown" role="menu">
                        {item.options.map(opt => (
                          <button
                            key={opt}
                            type="button"
                            role="menuitem"
                            className={`tpl-crumb-option ${opt === item.label ? 'active' : ''}`}
                            onClick={() => {
                              setItems(prev =>
                                prev.map((entry, i) => (i === idx ? { ...entry, label: opt } : entry))
                              );
                              setOpenIdx(null);
                            }}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                ) : (
                  <span className={isLast ? 'tpl-crumb-current' : 'tpl-crumb-static'} aria-current={isLast ? 'page' : undefined}>
                    {item.label}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        <button type="button" className="tpl-crumb-copy" onClick={copyPath}>
          {copied ? '✓ Copied' : 'Copy path'}
        </button>
      </nav>
      <div className="tpl-crumb-preview">Resolved path: <code>{pathString}</code></div>
    </div>
  );
}
