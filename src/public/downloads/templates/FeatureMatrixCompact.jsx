import { useState } from 'react';
import './templates.css';

const ROWS = [
  { label: 'Live Self-Hosted Items', free: '250', pro: '1,000+', team: 'Unlimited' },
  { label: 'Single & Bulk ZIP Export', free: true, pro: true, team: true },
  { label: 'Custom Theme Tokens', free: false, pro: true, team: true },
  { label: 'Team Shared Presets', free: false, pro: false, team: true }
];

const TIERS = ['free', 'pro', 'team'];

export default function FeatureMatrixCompact() {
  const [tier, setTier] = useState('pro');

  const renderCell = val => {
    if (val === true) return <span style={{ color: '#34d399', fontWeight: 800 }}>✓</span>;
    if (val === false) return <span className="tpl-dt-muted">—</span>;
    return val;
  };

  return (
    <div className="tpl-card tpl-fm-card">
      <div className="tpl-vw-head">
        <strong style={{ fontSize: '0.9rem' }}>Feature Matrix</strong>
        <div className="tpl-kb-tabs">
          {TIERS.map(t => (
            <button key={t} type="button" className={`tpl-kb-tab ${tier === t ? 'active' : ''}`} onClick={() => setTier(t)} style={{ textTransform: 'capitalize' }}>
              {t}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-fm-grid">
        <div className="tpl-fm-head">Capability</div>
        {TIERS.map(t => (
          <div key={t} className={`tpl-fm-head center ${tier === t ? 'is-hi' : ''}`} style={{ textTransform: 'capitalize' }}>{t}</div>
        ))}
        {ROWS.map(r => (
          <div key={r.label} className="tpl-fm-row">
            <div className="tpl-fm-label">{r.label}</div>
            {TIERS.map(t => (
              <div key={t} className={`tpl-fm-cell ${tier === t ? 'is-hi' : ''}`}>{renderCell(r[t])}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
