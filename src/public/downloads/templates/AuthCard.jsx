import { useState } from 'react';
import './templates.css';

export default function AuthCard({ onAuth }) {
  const [mode, setMode] = useState('login');

  const submit = e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    onAuth?.(mode, data);
  };

  return (
    <section className="tpl-section" style={{ maxWidth: 440 }}>
      <form className="tpl-card" style={{ display: 'flex', flexDirection: 'column', gap: 14 }} onSubmit={submit}>
        <div className="tpl-pricing-toggle" style={{ alignSelf: 'center', margin: 0 }}>
          <button type="button" className={mode === 'login' ? 'active' : ''} onClick={() => setMode('login')}>Sign In</button>
          <button type="button" className={mode === 'signup' ? 'active' : ''} onClick={() => setMode('signup')}>Sign Up</button>
        </div>
        {mode === 'signup' && <input className="tpl-input" name="name" placeholder="Full name" required />}
        <input className="tpl-input" name="email" type="email" placeholder="Email address" required />
        <input className="tpl-input" name="password" type="password" placeholder="Password" minLength={6} required />
        <button type="submit" className="tpl-btn tpl-btn-primary">
          {mode === 'login' ? 'Sign In' : 'Create Account'}
        </button>
      </form>
    </section>
  );
}
