import { useState } from 'react';
import './templates.css';

const DEFAULT_PLANS = [
  { name: 'Starter', monthly: 0, yearly: 0, desc: 'For personal projects & prototypes.', features: ['3 projects', 'Core components', 'Community support'] },
  { name: 'Pro', monthly: 19, yearly: 15, desc: 'Best for freelancers & growing teams.', featured: true, features: ['Unlimited projects', 'All templates', 'Priority support', 'Custom domains'] },
  { name: 'Team', monthly: 49, yearly: 39, desc: 'Built for multi-team organizations.', features: ['10 seats included', 'Shared design kit', 'SSO & audit logs', 'Dedicated SLA'] }
];

export default function PricingTable({ plans = DEFAULT_PLANS, currency = '$', onSelectPlan }) {
  const [annual, setAnnual] = useState(true);

  return (
    <section className="tpl-section">
      <div className="tpl-head">
        <h2>Simple, transparent pricing</h2>
        <p>Switch between monthly and annual billing anytime.</p>
        <div className="tpl-pricing-toggle">
          <button type="button" className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>Monthly</button>
          <button type="button" className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>Annual (Save 20%)</button>
        </div>
      </div>
      <div className="tpl-grid-3">
        {plans.map(plan => {
          const price = annual ? plan.yearly : plan.monthly;
          return (
            <div key={plan.name} className={`tpl-card tpl-price-card ${plan.featured ? 'featured' : ''}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3 style={{ margin: 0 }}>{plan.name}</h3>
                {plan.featured && <span className="tpl-badge" style={{ margin: 0 }}>Popular</span>}
              </div>
              <p style={{ color: '#94a3b8', margin: '8px 0' }}>{plan.desc}</p>
              <div className="tpl-price">{currency}{price}<span style={{ fontSize: '0.95rem', color: '#94a3b8', fontWeight: 500 }}>/mo</span></div>
              <ul style={{ paddingLeft: 18, color: '#cbd5e1', margin: '0 0 22px', lineHeight: 1.8 }}>
                {plan.features.map(f => <li key={f}>{f}</li>)}
              </ul>
              <button
                type="button"
                className={`tpl-btn ${plan.featured ? 'tpl-btn-primary' : 'tpl-btn-ghost'}`}
                style={{ width: '100%' }}
                onClick={() => onSelectPlan?.(plan, annual ? 'annual' : 'monthly')}
              >
                Choose {plan.name}
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
