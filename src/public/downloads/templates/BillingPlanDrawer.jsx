import { useState } from 'react';
import './templates.css';

const PLANS = [
  { id: 'starter', name: 'Starter', monthly: 12 },
  { id: 'team', name: 'Team', monthly: 29 },
  { id: 'scale', name: 'Scale', monthly: 59 }
];

export default function BillingPlanDrawer() {
  const [plan, setPlan] = useState('team');
  const [annual, setAnnual] = useState(true);
  const [seats, setSeats] = useState(4);
  const [saved, setSaved] = useState(false);

  const cur = PLANS.find(p => p.id === plan);
  const unit = annual ? Math.round(cur.monthly * 0.8) : cur.monthly;
  const total = unit * seats;

  return (
    <div className="tpl-card tpl-bpd-card">
      <div className="tpl-vw-head">
        <strong style={{ fontSize: '0.9rem' }}>Upgrade Workspace</strong>
        <button type="button" className={`tpl-bpd-bill ${annual ? 'active' : ''}`} onClick={() => { setAnnual(v => !v); setSaved(false); }}>
          {annual ? 'Annual · -20%' : 'Monthly'}
        </button>
      </div>
      <div className="tpl-bpd-plans">
        {PLANS.map(p => (
          <button
            key={p.id}
            type="button"
            className={`tpl-bpd-opt ${plan === p.id ? 'active' : ''}`}
            onClick={() => { setPlan(p.id); setSaved(false); }}
          >
            <strong>{p.name}</strong>
            <span>${annual ? Math.round(p.monthly * 0.8) : p.monthly}/seat</span>
          </button>
        ))}
      </div>
      <div className="tpl-bpd-seats">
        <span>Team seats</span>
        <div className="tpl-bpd-stepper">
          <button type="button" onClick={() => { setSeats(s => Math.max(1, s - 1)); setSaved(false); }}>−</button>
          <strong>{seats}</strong>
          <button type="button" onClick={() => { setSeats(s => Math.min(50, s + 1)); setSaved(false); }}>+</button>
        </div>
      </div>
      <div className="tpl-inv-total">
        <span>Estimated total</span>
        <strong>${total}/mo</strong>
      </div>
      <button type="button" className="tpl-bpd-cta" onClick={() => setSaved(true)}>
        {saved ? '✓ Plan Updated' : `Confirm ${cur.name} Plan`}
      </button>
    </div>
  );
}
