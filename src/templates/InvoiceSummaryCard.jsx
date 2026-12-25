import { useState } from 'react';
import './templates.css';

const LINES = [
  { id: 'ui', item: 'Custom UI Bundle', qty: 1, rate: 240 },
  { id: 'fx', item: 'Shader & Motion Pack', qty: 2, rate: 65 },
  { id: 'sup', item: 'Priority Hosting Setup', qty: 1, rate: 90 }
];

export default function InvoiceSummaryCard() {
  const [applyDiscount, setApplyDiscount] = useState(true);
  const [includeTax, setIncludeTax] = useState(true);

  const subtotal = LINES.reduce((s, l) => s + l.qty * l.rate, 0);
  const discount = applyDiscount ? Math.round(subtotal * 0.1) : 0;
  const tax = includeTax ? Math.round((subtotal - discount) * 0.18) : 0;
  const total = subtotal - discount + tax;

  return (
    <div className="tpl-card tpl-inv-card">
      <div className="tpl-vw-head">
        <div>
          <strong style={{ fontSize: '0.92rem' }}>Invoice #INV-2026-08</strong>
          <div className="tpl-dt-muted" style={{ fontSize: '0.72rem' }}>Due Jan 15, 2027 · Self-Hosted</div>
        </div>
        <span className="tpl-ptp-badge">Ready</span>
      </div>

      <div className="tpl-inv-lines">
        {LINES.map(l => (
          <div key={l.id} className="tpl-inv-row">
            <span>{l.item} <small className="tpl-dt-muted">×{l.qty}</small></span>
            <strong>${l.qty * l.rate}</strong>
          </div>
        ))}
      </div>

      <div className="tpl-inv-toggles">
        <label><input type="checkbox" checked={applyDiscount} onChange={e => setApplyDiscount(e.target.checked)} /> 10% Discount (-${discount})</label>
        <label><input type="checkbox" checked={includeTax} onChange={e => setIncludeTax(e.target.checked)} /> 18% Tax (+${tax})</label>
      </div>

      <div className="tpl-inv-total">
        <span>Total Due</span>
        <strong>${total}</strong>
      </div>
    </div>
  );
}
