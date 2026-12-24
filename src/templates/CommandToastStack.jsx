import { useState } from 'react';
import './templates.css';

const KINDS = [
  { kind: 'success', label: 'Success', text: 'Build deployed cleanly to Pages.' },
  { kind: 'info', label: 'Info', text: '3 new animations ready to preview.' },
  { kind: 'warn', label: 'Warning', text: 'High WebGL count — paging enabled.' }
];

export default function CommandToastStack() {
  const [toasts, setToasts] = useState([
    { id: 1, kind: 'success', text: 'Build deployed cleanly to Pages.' }
  ]);

  const spawn = item => {
    setToasts(prev => [{ id: Date.now() + Math.random(), ...item }, ...prev].slice(0, 3));
  };

  const dismiss = id => setToasts(prev => prev.filter(t => t.id !== id));

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-toast-triggers">
        {KINDS.map(k => (
          <button
            key={k.kind}
            type="button"
            className={`tpl-wall-pill toast-btn-${k.kind}`}
            onClick={() => spawn(k)}
          >
            + {k.label}
          </button>
        ))}
      </div>

      <div className="tpl-toast-stack" aria-live="polite">
        {toasts.length === 0 ? (
          <div className="tpl-cmd-empty">Click a button above to spawn a toast.</div>
        ) : (
          toasts.map(t => (
            <div key={t.id} className={`tpl-toast-item kind-${t.kind}`}>
              <span className="tpl-toast-dot" />
              <span className="tpl-toast-text">{t.text}</span>
              <button type="button" className="tpl-link-btn" onClick={() => dismiss(t.id)} aria-label="Dismiss">
                ×
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
