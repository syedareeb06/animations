import { useEffect, useState } from 'react';
import './templates.css';

const PHRASES = [
  'Ship smooth interfaces.',
  'Craft motion with purpose.',
  'Own every line of code.'
];

export default function TypewriterLoop({ phrases = PHRASES }) {
  const [idx, setIdx] = useState(0);
  const [sub, setSub] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = phrases[idx];
    const delay = deleting ? 36 : sub === word.length ? 1200 : 62;

    const timer = window.setTimeout(() => {
      if (!deleting && sub < word.length) {
        setSub(s => s + 1);
      } else if (!deleting && sub === word.length) {
        setDeleting(true);
      } else if (deleting && sub > 0) {
        setSub(s => s - 1);
      } else {
        setDeleting(false);
        setIdx(i => (i + 1) % phrases.length);
      }
    }, delay);

    return () => window.clearTimeout(timer);
  }, [sub, deleting, idx, phrases]);

  return (
    <div className="tpl-card tpl-type-stage">
      <span className="tpl-chart-eyebrow">Typewriter Loop</span>
      <h3 className="tpl-type-line">
        {phrases[idx].slice(0, sub)}
        <span className="tpl-type-caret" aria-hidden="true">|</span>
      </h3>
    </div>
  );
}
