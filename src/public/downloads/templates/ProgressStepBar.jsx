import { useState } from 'react';
import './templates.css';

const STAGES = ['Placed', 'Packed', 'In Transit', 'Delivered'];

export default function ProgressStepBar() {
  const [step, setStep] = useState(2);
  const pct = (step / (STAGES.length - 1)) * 100;

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <span className="tpl-chart-eyebrow">Order Status</span>
        <span className="tpl-tl-tag type-perf">{STAGES[step]}</span>
      </div>

      <div className="tpl-it-track">
        <div className="tpl-it-line-bg" />
        <div className="tpl-it-line-fill" style={{ width: `${Math.min(80, pct * 0.8)}%` }} />
        <div className="tpl-it-nodes">
          {STAGES.map((label, idx) => (
            <button
              key={label}
              type="button"
              className={`tpl-it-node ${idx <= step ? 'done' : ''} ${idx === step ? 'active' : ''}`}
              onClick={() => setStep(idx)}
            >
              <span>{idx < step ? '✓' : idx + 1}</span>
              <small>{label}</small>
            </button>
          ))}
        </div>
      </div>

      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button type="button" className="tpl-btn tpl-btn-ghost" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => setStep(0)}>
          Reset
        </button>
        <button type="button" className="tpl-btn tpl-btn-primary" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={() => setStep(s => (s + 1) % STAGES.length)}>
          Advance →
        </button>
      </div>
    </div>
  );
}
