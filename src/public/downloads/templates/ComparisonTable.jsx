import { useState } from 'react';
import './templates.css';

const DEFAULT_PLANS = [
  { id: 'free', name: 'Starter', price: '$0', desc: 'For solo builds' },
  { id: 'pro', name: 'Pro', price: '$19', desc: 'For growing apps', featured: true },
  { id: 'team', name: 'Team', price: '$49', desc: 'For product teams' }
];

const DEFAULT_ROWS = [
  { label: 'React + CSS Components', values: ['240+', '240+', '240+'] },
  { label: 'Commercial Projects', values: [true, true, true] },
  { label: 'CLI & Registry Sync', values: [true, true, true] },
  { label: 'Custom Theme Presets', values: [false, true, true] },
  { label: 'Shared Team Library', values: [false, false, true] },
  { label: 'Priority Support', values: [false, 'Email', 'Dedicated'] }
];

export default function ComparisonTable({ plans = DEFAULT_PLANS, rows = DEFAULT_ROWS }) {
  const [highlightCol, setHighlightCol] = useState(1);

  const renderCell = val => {
    if (val === true) return <span className="tpl-check yes" aria-label="Included">✓</span>;
    if (val === false) return <span className="tpl-check no" aria-label="Not included">—</span>;
    return <span className="tpl-cell-text">{val}</span>;
  };

  return (
    <div className="tpl-card tpl-cmp-wrap">
      <div className="tpl-cmp-scroll">
        <table className="tpl-cmp-table">
          <thead>
            <tr>
              <th className="tpl-cmp-feature-col">Features</th>
              {plans.map((p, idx) => (
                <th
                  key={p.id}
                  className={highlightCol === idx ? 'is-featured' : ''}
                  onMouseEnter={() => setHighlightCol(idx)}
                  onClick={() => setHighlightCol(idx)}
                >
                  <div className="tpl-cmp-plan-name">
                    {p.name}
                    {p.featured && <span className="tpl-cmp-pill">Popular</span>}
                  </div>
                  <div className="tpl-cmp-price">{p.price}<span>/mo</span></div>
                  <div className="tpl-cmp-desc">{p.desc}</div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map(row => (
              <tr key={row.label}>
                <td className="tpl-cmp-feature-col">{row.label}</td>
                {row.values.map((val, idx) => (
                  <td
                    key={idx}
                    className={highlightCol === idx ? 'is-featured' : ''}
                    onMouseEnter={() => setHighlightCol(idx)}
                  >
                    {renderCell(val)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
