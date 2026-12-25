import { useState } from 'react';
import './templates.css';

const CYCLES = [
  { id: 'monthly', label: 'Monthly', mult: 1, save: '' },
  { id: 'quarterly', label: 'Quarterly', mult: 0.9, save: 'Save 10%' },
  { id: 'annual', label: 'Annual', mult: 0.75, save: 'Save 25%' }
];

export default function PricingTogglePro() {
  const [cycle, setCycle] = useState('annual');
  const current = CYCLES.find(c => c.id === cycle) || CYCLES[0];
  const price = Math.round(40 * current.mult);

  return (
    <div className="tpl-card tpl-ptp-card">
      <div className="tpl-ptp-pills" role="tablist" aria-label="Billing cycle">
        {CYCLES.map(c => (
          <button
            key={c.id}
            type="button"
            role="tab"
            aria-selected={cycle === c.id}
            className={`tpl-ptp-pill ${cycle === c.id ? 'active' : ''}`}
            onClick={() => setCycle(c.id)}
          >
            {c.label}
          </button>
        ))}
      </div>
      <div className="tpl-ptp-price-row">
        <strong>${price}</strong>
        <span>/ month</span>
        {current.save && <em className="tpl-ptp-badge">{current.save}</em>}
      </div>
      <p className="tpl-dt-muted" style={{ margin: 0, fontSize: '0.78rem' }}>
        Billed {current.label.toLowerCase()} · Cancel anytime · Full self-hosted export.
      </p>
    </div>
  );
}
