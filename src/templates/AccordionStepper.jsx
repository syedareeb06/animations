import { useState } from 'react';
import './templates.css';

const STEPS = [
  { title: 'Choose Components', body: 'Browse 6,177+ animations, UI blocks, and sound effects across every tab.' },
  { title: 'Preview & Customize', body: 'Adjust sliders, colors, and backgrounds live inside the Customize modal.' },
  { title: 'Download or Copy CLI', body: 'Grab a single ready-to-use .zip bundle or paste the CLI install command.' }
];

export default function AccordionStepper() {
  const [active, setActive] = useState(0);

  return (
    <div className="tpl-card tpl-chart-card">
      {STEPS.map((s, idx) => {
        const isOpen = idx === active;
        const done = idx < active;
        return (
          <div key={s.title} className={`tpl-astep ${isOpen ? 'open' : ''} ${done ? 'done' : ''}`}>
            <button type="button" className="tpl-astep-head" onClick={() => setActive(idx)}>
              <span className="tpl-astep-num">{done ? '✓' : idx + 1}</span>
              <strong>{s.title}</strong>
              <span className="tpl-caret">{isOpen ? '▴' : '▾'}</span>
            </button>
            {isOpen && (
              <div className="tpl-astep-body">
                <p>{s.body}</p>
                <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                  {idx > 0 && (
                    <button type="button" className="tpl-btn tpl-btn-ghost" style={{ padding: '5px 12px', fontSize: '0.78rem' }} onClick={() => setActive(idx - 1)}>
                      Back
                    </button>
                  )}
                  {idx < STEPS.length - 1 && (
                    <button type="button" className="tpl-btn tpl-btn-primary" style={{ padding: '5px 12px', fontSize: '0.78rem' }} onClick={() => setActive(idx + 1)}>
                      Next Step →
                    </button>
                  )}
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
