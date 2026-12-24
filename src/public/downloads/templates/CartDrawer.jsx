import { useState } from 'react';
import './templates.css';

const INITIAL = [
  { id: 1, name: 'Studio Desk Mat', variant: 'Midnight · XL', price: 39, qty: 1 },
  { id: 2, name: 'USB-C Braided Cable', variant: 'Slate · 2m', price: 19, qty: 2 }
];
const FREE_SHIP_THRESHOLD = 100;

export default function CartDrawer() {
  const [items, setItems] = useState(INITIAL);

  const subtotal = items.reduce((sum, i) => sum + i.price * i.qty, 0);
  const shipPct = Math.min(100, Math.round((subtotal / FREE_SHIP_THRESHOLD) * 100));
  const remaining = Math.max(0, FREE_SHIP_THRESHOLD - subtotal);

  const updateQty = (id, delta) => {
    setItems(prev =>
      prev
        .map(i => (i.id === id ? { ...i, qty: i.qty + delta } : i))
        .filter(i => i.qty > 0)
    );
  };

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-chart-head">
        <h3 className="tpl-chart-title">Your Bag ({items.reduce((s, i) => s + i.qty, 0)})</h3>
        {items.length === 0 && (
          <button type="button" className="tpl-link-btn" onClick={() => setItems(INITIAL)}>
            Restore Demo Items
          </button>
        )}
      </div>

      <div className="tpl-ship-box">
        <span>
          {remaining === 0 ? '🎉 Free express shipping unlocked!' : `Add $${remaining} more for free shipping`}
        </span>
        <div className="tpl-rail-track">
          <div className="tpl-rail-fill" style={{ width: `${shipPct}%` }} />
        </div>
      </div>

      <ul className="tpl-cart-list">
        {items.length === 0 ? (
          <li className="tpl-cmd-empty">Your bag is empty.</li>
        ) : (
          items.map(i => (
            <li key={i.id} className="tpl-cart-item">
              <div className="tpl-cart-info">
                <strong>{i.name}</strong>
                <small>{i.variant}</small>
              </div>
              <div className="tpl-qty">
                <button type="button" onClick={() => updateQty(i.id, -1)} aria-label="Decrease">−</button>
                <span>{i.qty}</span>
                <button type="button" onClick={() => updateQty(i.id, 1)} aria-label="Increase">+</button>
              </div>
              <strong className="tpl-cart-price">${i.price * i.qty}</strong>
            </li>
          ))
        )}
      </ul>

      <div className="tpl-cart-foot">
        <div className="tpl-cart-total">
          <span>Subtotal</span>
          <strong>${subtotal.toFixed(2)}</strong>
        </div>
        <button type="button" className="tpl-btn tpl-btn-primary" style={{ width: '100%' }} disabled={items.length === 0}>
          Proceed to Checkout →
        </button>
      </div>
    </div>
  );
}
