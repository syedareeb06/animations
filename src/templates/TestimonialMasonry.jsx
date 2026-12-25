import { useState } from 'react';
import './templates.css';

const REVIEWS = [
  { id: 1, role: 'Dev', name: 'Riya S.', quote: 'Zero external demo redirects made picking animations effortless.' },
  { id: 2, role: 'Design', name: 'Karan M.', quote: 'Having Customize controls right inside every card saves hours.' },
  { id: 3, role: 'Dev', name: 'Arjun P.', quote: 'Bulk ZIP download dropped straight into our Vite app cleanly.' },
  { id: 4, role: 'Founder', name: 'Neha T.', quote: 'Use-case categories feel 10× clearer than browsing by library.' }
];

const ROLES = ['All', 'Dev', 'Design', 'Founder'];

export default function TestimonialMasonry() {
  const [role, setRole] = useState('All');
  const shown = role === 'All' ? REVIEWS : REVIEWS.filter(r => r.role === role);

  return (
    <div className="tpl-card tpl-tm-card">
      <div className="tpl-vw-head">
        <strong style={{ fontSize: '0.9rem' }}>Maker Feedback</strong>
        <div className="tpl-kb-tabs">
          {ROLES.map(r => (
            <button key={r} type="button" className={`tpl-kb-tab ${role === r ? 'active' : ''}`} onClick={() => setRole(r)}>
              {r}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-tm-grid">
        {shown.map(r => (
          <blockquote key={r.id} className="tpl-tm-item">
            <p>&ldquo;{r.quote}&rdquo;</p>
            <footer>
              <strong>{r.name}</strong> · <span>{r.role}</span>
            </footer>
          </blockquote>
        ))}
      </div>
    </div>
  );
}
