import { useState } from 'react';
import './templates.css';

export default function PasswordStrengthMeter() {
  const [pw, setPw] = useState('');
  const [show, setShow] = useState(false);

  const checks = [
    { label: '8+ characters', ok: pw.length >= 8 },
    { label: 'Uppercase letter', ok: /[A-Z]/.test(pw) },
    { label: 'Number', ok: /\d/.test(pw) },
    { label: 'Symbol', ok: /[^A-Za-z0-9]/.test(pw) }
  ];
  const score = checks.filter(c => c.ok).length;
  const meta = [
    { label: 'Enter password', color: '#475569' },
    { label: 'Weak', color: '#f87171' },
    { label: 'Fair', color: '#fbbf24' },
    { label: 'Good', color: '#38bdf8' },
    { label: 'Strong', color: '#34d399' }
  ][score];

  return (
    <div className="tpl-card tpl-chart-card">
      <div className="tpl-pw-wrap">
        <input
          type={show ? 'text' : 'password'}
          className="tpl-input"
          placeholder="Test a password…"
          value={pw}
          onChange={e => setPw(e.target.value)}
        />
        <button type="button" className="tpl-link-btn" onClick={() => setShow(s => !s)}>
          {show ? 'Hide' : 'Show'}
        </button>
      </div>

      <div className="tpl-pw-meter">
        <div className="tpl-pw-bar" style={{ width: `${(score / 4) * 100}%`, background: meta.color }} />
      </div>
      <div className="tpl-chart-head">
        <small style={{ color: meta.color, fontWeight: 700 }}>{meta.label}</small>
        <small className="tpl-chart-sub" style={{ margin: 0 }}>{score}/4 checks</small>
      </div>
      <div className="tpl-pw-checks">
        {checks.map(c => (
          <span key={c.label} className={c.ok ? 'ok' : ''}>
            {c.ok ? '✓' : '○'} {c.label}
          </span>
        ))}
      </div>
    </div>
  );
}
