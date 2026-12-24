import { useEffect, useState } from 'react';
import './templates.css';

const STEPS = [
  'Reading component structure',
  'Matching design tokens & spacing',
  'Checking mobile breakpoints',
  'Ready to render cleanly'
];

export default function ThinkingIndicator() {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStepIdx(i => (i + 1) % STEPS.length);
    }, 1400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <span className="tpl-think-orb" aria-hidden="true" />
          <strong style={{ fontSize: '0.94rem' }}>Agent Reasoning</strong>
        </div>
        <button type="button" className="tpl-link-btn" onClick={() => setStepIdx(0)}>
          ↻ Replay
        </button>
      </div>
      <ul className="tpl-think-list">
        {STEPS.map((label, idx) => {
          const state = idx < stepIdx ? 'done' : idx === stepIdx ? 'active' : 'pending';
          return (
            <li key={label} className={`tpl-think-step is-${state}`}>
              <span className="tpl-think-ico">
                {state === 'done' ? '✓' : state === 'active' ? '●' : '○'}
              </span>
              <span>{label}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
