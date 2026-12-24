import { useState } from 'react';
import './templates.css';

const DEFAULT_FAQS = [
  { q: 'Can I customize colors and fonts?', a: 'Yes — adjust the CSS custom properties in templates.css once to restyle all blocks.' },
  { q: 'Are these templates mobile responsive?', a: 'Every grid and card collapses cleanly to a single column on narrow viewports.' },
  { q: 'Do I need any paid subscription?', a: 'No — all templates in this folder are original React + CSS source files you own.' }
];

export default function FaqAccordion({ items = DEFAULT_FAQS, title = 'Frequently asked questions' }) {
  const [open, setOpen] = useState(0);

  return (
    <section className="tpl-section" style={{ maxWidth: 820 }}>
      <div className="tpl-head"><h2>{title}</h2></div>
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div key={item.q} className="tpl-faq-item">
            <button type="button" className="tpl-faq-btn" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? -1 : i)}>
              <span>{item.q}</span>
              <span>{isOpen ? '−' : '+'}</span>
            </button>
            {isOpen && <div className="tpl-faq-body">{item.a}</div>}
          </div>
        );
      })}
    </section>
  );
}
