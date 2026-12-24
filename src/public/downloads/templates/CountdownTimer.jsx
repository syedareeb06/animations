import { useEffect, useState } from 'react';
import './templates.css';

const DEFAULT_SECONDS = 2 * 86400 + 14 * 3600 + 28 * 60 + 45;

export default function CountdownTimer({ initialSeconds = DEFAULT_SECONDS }) {
  const [secs, setSecs] = useState(initialSeconds);

  useEffect(() => {
    const id = window.setInterval(() => setSecs(s => (s > 0 ? s - 1 : initialSeconds)), 1000);
    return () => window.clearInterval(id);
  }, [initialSeconds]);

  const days = Math.floor(secs / 86400);
  const hours = Math.floor((secs % 86400) / 3600);
  const mins = Math.floor((secs % 3600) / 60);
  const rem = secs % 60;
  const pad = n => String(n).padStart(2, '0');

  return (
    <div className="tpl-card tpl-type-stage">
      <div className="tpl-chart-head" style={{ width: '100%' }}>
        <span className="tpl-chart-eyebrow">Launch Countdown</span>
        <button type="button" className="tpl-link-btn" onClick={() => setSecs(initialSeconds)}>
          ↻ Reset
        </button>
      </div>
      <div className="tpl-cd-grid">
        {[
          { val: pad(days), label: 'Days' },
          { val: pad(hours), label: 'Hours' },
          { val: pad(mins), label: 'Min' },
          { val: pad(rem), label: 'Sec' }
        ].map(box => (
          <div key={box.label} className="tpl-cd-box">
            <strong>{box.val}</strong>
            <span>{box.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
