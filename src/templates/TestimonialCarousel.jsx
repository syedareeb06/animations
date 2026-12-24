import { useEffect, useState } from 'react';
import './templates.css';

const QUOTES = [
  { name: 'Riya Sharma', role: 'Frontend Lead', initials: 'RS', text: 'Having live previews, code copy, and ZIP download in one gallery saved our team hours.' },
  { name: 'Arjun Nair', role: 'Indie Builder', initials: 'AN', text: 'Zero-dependency templates let me ship clean dashboards without fighting Tailwind configs.' },
  { name: 'Maya Patel', role: 'UI Designer', initials: 'MP', text: 'Testing transparent shaders on dark, light, and checker stages is super convenient.' }
];

export default function TestimonialCarousel() {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIdx(i => (i + 1) % QUOTES.length), 4500);
    return () => window.clearInterval(id);
  }, []);

  const q = QUOTES[idx];

  return (
    <div className="tpl-card tpl-testi-card">
      <div className="tpl-rev-stars" aria-label="5 out of 5 stars">★★★★★</div>
      <p className="tpl-testi-quote">&ldquo;{q.text}&rdquo;</p>
      <div className="tpl-testi-foot">
        <div className="tpl-testi-author">
          <span className="tpl-skel-ava-real">{q.initials}</span>
          <div>
            <strong>{q.name}</strong>
            <small>{q.role}</small>
          </div>
        </div>
        <div className="tpl-testi-dots">
          {QUOTES.map((item, i) => (
            <button
              key={item.name}
              type="button"
              className={i === idx ? 'active' : ''}
              onClick={() => setIdx(i)}
              aria-label={`Show review ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
