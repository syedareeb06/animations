import { useRef, useState } from 'react';
import './templates.css';

export default function OtpCodeInput({ length = 6 }) {
  const [digits, setDigits] = useState(Array(length).fill(''));
  const refs = useRef([]);

  const update = (idx, raw) => {
    const clean = raw.replace(/\D/g, '');
    if (!clean) {
      setDigits(prev => prev.map((d, i) => (i === idx ? '' : d)));
      return;
    }
    const next = [...digits];
    clean.split('').slice(0, length - idx).forEach((ch, offset) => {
      next[idx + offset] = ch;
    });
    setDigits(next);
    const focusAt = Math.min(length - 1, idx + clean.length);
    refs.current[focusAt]?.focus();
  };

  const onKeyDown = (idx, e) => {
    if (e.key === 'Backspace' && !digits[idx] && idx > 0) {
      refs.current[idx - 1]?.focus();
    }
  };

  const code = digits.join('');
  const complete = code.length === length;

  return (
    <div className="tpl-card tpl-type-stage">
      <span className="tpl-chart-eyebrow">OTP Verification</span>
      <div className="tpl-otp-row">
        {digits.map((d, i) => (
          <input
            key={i}
            ref={el => { refs.current[i] = el; }}
            type="text"
            inputMode="numeric"
            maxLength={length}
            value={d}
            className={`tpl-otp-box ${complete ? 'done' : ''}`}
            onChange={e => update(i, e.target.value)}
            onKeyDown={e => onKeyDown(i, e)}
            aria-label={`Digit ${i + 1}`}
          />
        ))}
      </div>
      <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
        <small className="tpl-chart-sub" style={{ margin: 0, color: complete ? '#34d399' : undefined }}>
          {complete ? `✓ Code ready: ${code}` : 'Type or paste a 6-digit code'}
        </small>
        {code && (
          <button type="button" className="tpl-link-btn" onClick={() => { setDigits(Array(length).fill('')); refs.current[0]?.focus(); }}>
            Clear
          </button>
        )}
      </div>
    </div>
  );
}
