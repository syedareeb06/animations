import { useState } from 'react';
import './templates.css';

const MODELS = [
  { id: 'flash', name: 'Nova Flash', tag: 'Fast', desc: 'Instant answers & UI edits', ctx: '128k' },
  { id: 'pro', name: 'Nova Pro', tag: 'Balanced', desc: 'Strong coding & reasoning', ctx: '200k' },
  { id: 'think', name: 'Nova Deep', tag: 'Reasoning', desc: 'Multi-step planning & audits', ctx: '1M' }
];

export default function ModelSwitcherPill() {
  const [open, setOpen] = useState(true);
  const [activeId, setActiveId] = useState('pro');
  const active = MODELS.find(m => m.id === activeId) || MODELS[0];

  return (
    <div className="tpl-ms-wrap">
      <button type="button" className="tpl-ms-pill" onClick={() => setOpen(o => !o)}>
        <span className="tpl-ms-dot" />
        <strong>{active.name}</strong>
        <span className="tpl-cmp-pill">{active.tag}</span>
        <span className="tpl-caret">{open ? '▴' : '▾'}</span>
      </button>

      {open && (
        <div className="tpl-ms-menu" role="listbox">
          {MODELS.map(m => (
            <button
              key={m.id}
              type="button"
              role="option"
              aria-selected={m.id === activeId}
              className={`tpl-ms-opt ${m.id === activeId ? 'active' : ''}`}
              onClick={() => {
                setActiveId(m.id);
                setOpen(false);
              }}
            >
              <div>
                <strong>{m.name}</strong>
                <small>{m.desc}</small>
              </div>
              <span className="tpl-kbd">{m.ctx}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
