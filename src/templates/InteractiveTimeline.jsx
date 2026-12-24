import { useState } from 'react';
import './templates.css';

const STEPS = [
  { id: 'plan', title: 'Plan', label: '01', desc: 'Define layout hierarchy, user flow, and visual tokens before writing markup.' },
  { id: 'build', title: 'Build', label: '02', desc: 'Compose modular React components with scoped CSS variables for fast restyling.' },
  { id: 'animate', title: 'Animate', label: '03', desc: 'Layer purposeful hover, scroll, and state transitions without sacrificing 60fps.' },
  { id: 'ship', title: 'Ship', label: '04', desc: 'Verify mobile responsiveness, accessibility, and production bundle size.' }
];

export default function InteractiveTimeline({ steps = STEPS }) {
  const [active, setActive] = useState(1);
  const progressPct = steps.length > 1 ? (active / (steps.length - 1)) * 100 : 100;
  const current = steps[active];

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-it-track">
        <div className="tpl-it-line-bg" />
        <div className="tpl-it-line-fill" style={{ width: `${progressPct}%` }} />
        <div className="tpl-it-nodes">
          {steps.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              className={`tpl-it-node ${idx <= active ? 'done' : ''} ${idx === active ? 'active' : ''}`}
              onClick={() => setActive(idx)}
            >
              <span>{s.label}</span>
              <small>{s.title}</small>
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-it-detail">
        <span className="tpl-badge" style={{ marginBottom: 8 }}>Phase {current.label}</span>
        <h4>{current.title}</h4>
        <p>{current.desc}</p>
      </div>
    </div>
  );
}
