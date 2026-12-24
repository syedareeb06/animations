import { useState } from 'react';
import './templates.css';

export default function CtaBanner({
  badge = 'Ready to ship?',
  title = 'Build interfaces people actually remember',
  description = 'Drop clean, animated React blocks straight into your codebase. Join the newsletter for weekly drops.',
  ctaLabel = 'Get Updates'
}) {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = e => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubmitted(true);
  };

  return (
    <div className="tpl-cta-banner">
      <div className="tpl-cta-glow" aria-hidden="true" />
      <div className="tpl-cta-inner">
        <span className="tpl-badge">{badge}</span>
        <h2>{title}</h2>
        <p>{description}</p>

        {submitted ? (
          <div className="tpl-cta-done">
            ✓ Thanks! We&apos;ll send new releases to <strong>{email}</strong>.
          </div>
        ) : (
          <form className="tpl-cta-form" onSubmit={handleSubmit}>
            <input
              type="email"
              required
              className="tpl-input"
              placeholder="you@domain.com"
              value={email}
              onChange={e => setEmail(e.target.value)}
              aria-label="Email address"
            />
            <button type="submit" className="tpl-btn tpl-btn-primary">
              {ctaLabel} →
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
