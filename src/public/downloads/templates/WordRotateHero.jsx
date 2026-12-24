import { useEffect, useState } from 'react';
import './templates.css';

const WORDS = ['faster', 'sharper', 'smoother', 'bolder'];

export default function WordRotateHero({ words = WORDS }) {
  const [idx, setIdx] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => setIdx(i => (i + 1) % words.length), 1800);
    return () => window.clearInterval(id);
  }, [words.length]);

  return (
    <div className="tpl-card tpl-type-stage">
      <span className="tpl-chart-eyebrow">Slot Word Rotator</span>
      <h3 className="tpl-rotate-heading">
        Build websites{' '}
        <span className="tpl-rotate-slot">
          <span key={words[idx]} className="tpl-rotate-word">
            {words[idx]}
          </span>
        </span>
      </h3>
    </div>
  );
}
