import { useState } from 'react';
import './templates.css';

export default function FooterMega({ brand = 'YourBrand', onSubscribe }) {
  const [done, setDone] = useState(false);

  const submit = e => {
    e.preventDefault();
    const email = new FormData(e.currentTarget).get('email');
    onSubscribe?.(email);
    setDone(true);
    e.currentTarget.reset();
  };

  return (
    <footer style={{ borderTop: '1px solid rgba(148,163,184,0.18)', background: '#050912' }}>
      <div className="tpl-section" style={{ paddingTop: 48, paddingBottom: 32 }}>
        <div className="tpl-grid-4">
          <div>
            <h3 style={{ margin: '0 0 8px' }}>{brand}</h3>
            <p style={{ margin: 0, color: '#94a3b8', fontSize: '0.9rem' }}>Clean, fast, reusable React sections.</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 10px' }}>Product</h4>
            <p style={{ margin: '6px 0', color: '#94a3b8', fontSize: '0.9rem' }}>Features</p>
            <p style={{ margin: '6px 0', color: '#94a3b8', fontSize: '0.9rem' }}>Pricing</p>
            <p style={{ margin: '6px 0', color: '#94a3b8', fontSize: '0.9rem' }}>Changelog</p>
          </div>
          <div>
            <h4 style={{ margin: '0 0 10px' }}>Company</h4>
            <p style={{ margin: '6px 0', color: '#94a3b8', fontSize: '0.9rem' }}>About</p>
            <p style={{ margin: '6px 0', color: '#94a3b8', fontSize: '0.9rem' }}>Privacy</p>
            <p style={{ margin: '6px 0', color: '#94a3b8', fontSize: '0.9rem' }}>Terms</p>
          </div>
          <form onSubmit={submit} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <h4 style={{ margin: '0 0 4px' }}>Newsletter</h4>
            <input className="tpl-input" name="email" type="email" placeholder="you@example.com" required />
            <button type="submit" className="tpl-btn tpl-btn-primary">Subscribe</button>
            {done && <span style={{ color: '#34d399', fontSize: '0.82rem' }}>Subscribed!</span>}
          </form>
        </div>
        <p style={{ marginTop: 32, textAlign: 'center', color: '#64748b', fontSize: '0.85rem' }}>
          © {new Date().getFullYear()} {brand}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
