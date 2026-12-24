import { useState } from 'react';
import './templates.css';

const PRODUCTS = [
  { id: 1, name: 'Aero Desk Lamp', cat: 'Lighting', price: 79, oldPrice: 99, badge: '-20%', color: 'linear-gradient(135deg, #0ea5e9, #312e81)' },
  { id: 2, name: 'Pulse Mechanical Pad', cat: 'Hardware', price: 129, badge: 'New', color: 'linear-gradient(135deg, #6366f1, #0f172a)' },
  { id: 3, name: 'Nordic Ceramic Mug', cat: 'Studio', price: 24, badge: 'Popular', color: 'linear-gradient(135deg, #10b981, #0b2545)' }
];

export default function ProductCardGrid() {
  const [liked, setLiked] = useState([2]);
  const [cartCount, setCartCount] = useState(0);
  const [filter, setFilter] = useState('All');

  const cats = ['All', 'Lighting', 'Hardware', 'Studio'];
  const visible = filter === 'All' ? PRODUCTS : PRODUCTS.filter(p => p.cat === filter);

  const toggleLike = id => setLiked(prev => (prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id]));

  return (
    <div className="tpl-ecom-wrap">
      <div className="tpl-chart-head">
        <div className="tpl-segmented">
          {cats.map(c => (
            <button key={c} type="button" className={filter === c ? 'active' : ''} onClick={() => setFilter(c)}>
              {c}
            </button>
          ))}
        </div>
        <span className="tpl-sidebar-badge">Bag: {cartCount}</span>
      </div>

      <div className="tpl-prod-grid">
        {visible.map(p => {
          const isLiked = liked.includes(p.id);
          return (
            <article key={p.id} className="tpl-prod-card">
              <div className="tpl-prod-media" style={{ background: p.color }}>
                <span className="tpl-cmp-pill">{p.badge}</span>
                <button
                  type="button"
                  className={`tpl-heart-btn ${isLiked ? 'active' : ''}`}
                  onClick={() => toggleLike(p.id)}
                  aria-label="Toggle wishlist"
                >
                  {isLiked ? '♥' : '♡'}
                </button>
              </div>
              <div className="tpl-prod-body">
                <small>{p.cat}</small>
                <h4>{p.name}</h4>
                <div className="tpl-prod-foot">
                  <div>
                    <strong>${p.price}</strong>
                    {p.oldPrice && <span className="tpl-old-price">${p.oldPrice}</span>}
                  </div>
                  <button
                    type="button"
                    className="tpl-btn tpl-btn-primary"
                    style={{ padding: '6px 12px', fontSize: '0.8rem' }}
                    onClick={() => setCartCount(c => c + 1)}
                  >
                    + Add
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
