import { useState } from 'react';
import './templates.css';

const ROLES = ['Developer', 'Designer', 'Founder', 'Student'];
const GOALS = ['Ship faster', 'Learn UI motion', 'Build portfolio', 'Client site'];

export default function OnboardingWizard() {
  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [role, setRole] = useState('Developer');
  const [selectedGoals, setSelectedGoals] = useState(['Ship faster']);
  const [done, setDone] = useState(false);

  const toggleGoal = g => {
    setSelectedGoals(prev => (prev.includes(g) ? prev.filter(x => x !== g) : [...prev, g]));
  };

  const progress = done ? 100 : Math.round(((step + 1) / 3) * 100);

  return (
    <div className="tpl-card tpl-wiz-card">
      <div className="tpl-wiz-progress">
        <div className="tpl-wiz-bar" style={{ width: `${progress}%` }} />
      </div>

      {done ? (
        <div className="tpl-wiz-done">
          <div className="tpl-wiz-check">✓</div>
          <h4>Welcome aboard{name.trim() ? `, ${name.trim()}` : ''}!</h4>
          <p className="tpl-chart-sub">
            Role: <strong>{role}</strong> · Goals: <strong>{selectedGoals.join(', ') || 'General'}</strong>
          </p>
          <button
            type="button"
            className="tpl-btn tpl-btn-ghost"
            onClick={() => {
              setStep(0);
              setDone(false);
            }}
          >
            Restart Wizard
          </button>
        </div>
      ) : (
        <>
          <div className="tpl-wiz-step-meta">Step {step + 1} of 3</div>

          {step === 0 && (
            <div className="tpl-wiz-body">
              <h4>What should we call you?</h4>
              <input
                type="text"
                className="tpl-input"
                placeholder="Your display name"
                value={name}
                onChange={e => setName(e.target.value)}
              />
            </div>
          )}

          {step === 1 && (
            <div className="tpl-wiz-body">
              <h4>Pick your primary role</h4>
              <div className="tpl-wiz-options">
                {ROLES.map(r => (
                  <button
                    key={r}
                    type="button"
                    className={`tpl-wiz-opt ${role === r ? 'active' : ''}`}
                    onClick={() => setRole(r)}
                  >
                    {r}
                  </button>
                ))}
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="tpl-wiz-body">
              <h4>Choose your goals</h4>
              <div className="tpl-wiz-options">
                {GOALS.map(g => (
                  <button
                    key={g}
                    type="button"
                    className={`tpl-wiz-opt ${selectedGoals.includes(g) ? 'active' : ''}`}
                    onClick={() => toggleGoal(g)}
                  >
                    {selectedGoals.includes(g) ? '✓ ' : ''}{g}
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="tpl-wiz-actions">
            <button
              type="button"
              className="tpl-btn tpl-btn-ghost"
              disabled={step === 0}
              onClick={() => setStep(s => Math.max(0, s - 1))}
            >
              ← Back
            </button>
            <button
              type="button"
              className="tpl-btn tpl-btn-primary"
              onClick={() => (step === 2 ? setDone(true) : setStep(s => s + 1))}
            >
              {step === 2 ? 'Finish Setup ✓' : 'Continue →'}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
