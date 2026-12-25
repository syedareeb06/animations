import { useState } from 'react';
import './templates.css';

const STAGES = ['Build', 'Test', 'Optimize', 'Deploy'];

export default function ProgressPillTracker() {
  const [step, setStep] = useState(2);

  return (
    <div className="tpl-card tpl-ppt-card">
      <div className="tpl-ppt-track">
        {STAGES.map((name, i) => (
          <button
            key={name}
            type="button"
            className={`tpl-ppt-pill ${i < step ? 'done' : i === step ? 'active' : ''}`}
            onClick={() => setStep(i)}
          >
            {i < step ? '✓ ' : ''}
            {name}
          </button>
        ))}
      </div>
      <div className="tpl-vw-foot">
        <span className="tpl-dt-muted" style={{ fontSize: '0.76rem' }}>
          Stage {step + 1} of {STAGES.length}: <strong style={{ color: 'var(--tpl-accent)' }}>{STAGES[step]}</strong>
        </span>
        <button type="button" className="tpl-kb-tab" onClick={() => setStep(s => (s + 1) % STAGES.length)}>
          Next →
        </button>
      </div>
    </div>
  );
}
