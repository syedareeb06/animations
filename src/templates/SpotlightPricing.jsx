import { useState } from 'react';
import './templates.css';

const PLANS = [
  { name: 'Hobby', monthly: 0, annual: 0, desc: 'Personal experiments', perks: ['10 projects', 'Community support', 'Core components'] },
  { name: 'Creator', monthly: 18, annual: 14, desc: 'Independent builders', featured: true, perks: ['Unlimited projects', 'Theme generator', 'Priority email'] },
  { name: 'Studio', monthly: 45, annual: 36, desc: 'Growing design teams', perks: ['Shared team kit', 'Custom branding', 'Direct Slack channel'] }
];

export default function SpotlightPricing() {
  const [annual, setAnnual] = useState(true);

  const handleMove = e => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`);
  };

  return (
    <div className="tpl-sp-wrap">
      <div className="tpl-sp-top">
        <div className="tpl-segmented">
          <button type="button" className={!annual ? 'active' : ''} onClick={() => setAnnual(false)}>
            Monthly
          </button>
          <button type="button" className={annual ? 'active' : ''} onClick={() => setAnnual(true)}>
            Annual <span className="tpl-sp-save">-20%</span>
          </button>
        </div>
      </div>

      <div className="tpl-sp-grid">
        {PLANS.map(p => {
          const price = annual ? p.annual : p.monthly;
          return (
            <div
              key={p.name}
              className={`tpl-spot-glow-card ${p.featured ? 'tpl-sp-featured' : ''}`}
              onMouseMove={handleMove}
            >
              <div className="tpl-spot-glow-inner tpl-sp-card">
                <div className="tpl-sp-head">
                  <strong>{p.name}</strong>
                  {p.featured && <span className="tpl-cmp-pill">Best Value</span>}
                </div>
                <p className="tpl-chart-sub">{p.desc}</p>
                <div className="tpl-sp-price">
                  ${price}<span>/mo</span>
                </div>
                <ul className="tpl-sp-perks">
                  {p.perks.map(perk => (
                    <li key={perk}><span>✓</span> {perk}</li>
                  ))}
                </ul>
                <button
                  type="button"
                  className={`tpl-btn ${p.featured ? 'tpl-btn-primary' : 'tpl-btn-ghost'}`}
                  style={{ width: '100%', marginTop: 'auto' }}
                >
                  Choose {p.name}
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
