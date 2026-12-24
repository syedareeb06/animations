import { useState } from 'react';
import './templates.css';

export default function ContactSection({ title = 'Get in touch', subtitle = 'Send us a note and we will respond promptly.', onSubmit }) {
  const [sent, setSent] = useState(false);

  const handleSubmit = async e => {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget).entries());
    await onSubmit?.(data);
    setSent(true);
    e.currentTarget.reset();
  };

  return (
    <section className="tpl-section">
      <div className="tpl-hero-grid">
        <div>
          <h2>{title}</h2>
          <p>{subtitle}</p>
        </div>
        <form className="tpl-card" style={{ display: 'flex', flexDirection: 'column', gap: 12 }} onSubmit={handleSubmit}>
          <input className="tpl-input" name="name" placeholder="Your name" required />
          <input className="tpl-input" name="email" type="email" placeholder="you@example.com" required />
          <textarea className="tpl-textarea" name="message" rows="4" placeholder="How can we help?" required />
          <button type="submit" className="tpl-btn tpl-btn-primary">Send Message</button>
          {sent && <span style={{ color: '#34d399', fontSize: '0.88rem' }}>Thanks! Your message has been sent.</span>}
        </form>
      </div>
    </section>
  );
}
