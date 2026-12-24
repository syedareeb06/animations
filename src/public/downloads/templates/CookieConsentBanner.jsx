import { useState } from 'react';
import './templates.css';

export default function CookieConsentBanner() {
  const [status, setStatus] = useState('pending');

  return (
    <div className="tpl-card tpl-cookie-stage">
      {status === 'pending' ? (
        <div className="tpl-cookie-bar" role="region" aria-label="Cookie preferences">
          <div>
            <strong>We value your privacy</strong>
            <p>Essential cookies keep selections saved locally. No tracking scripts.</p>
          </div>
          <div className="tpl-cookie-actions">
            <button type="button" className="tpl-btn tpl-btn-ghost" style={{ padding: '7px 14px', fontSize: '0.8rem' }} onClick={() => setStatus('declined')}>
              Decline
            </button>
            <button type="button" className="tpl-btn tpl-btn-primary" style={{ padding: '7px 14px', fontSize: '0.8rem' }} onClick={() => setStatus('accepted')}>
              Accept All
            </button>
          </div>
        </div>
      ) : (
        <div className="tpl-cookie-done">
          <span>Preferences saved: <strong>{status === 'accepted' ? 'Accepted' : 'Essential only'}</strong></span>
          <button type="button" className="tpl-link-btn" onClick={() => setStatus('pending')}>
            Reset Banner
          </button>
        </div>
      )}
    </div>
  );
}
