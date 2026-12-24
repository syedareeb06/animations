import { useRef, useState } from 'react';
import './templates.css';

const CHARS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#$%';

export default function ScrambleHoverText({ text = 'HOVER TO DECODE' }) {
  const [display, setDisplay] = useState(text);
  const timerRef = useRef(null);

  const runScramble = () => {
    window.clearInterval(timerRef.current);
    let iter = 0;
    timerRef.current = window.setInterval(() => {
      setDisplay(
        text
          .split('')
          .map((ch, idx) => {
            if (ch === ' ') return ' ';
            if (idx < iter) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join('')
      );
      iter += 0.5;
      if (iter >= text.length) {
        window.clearInterval(timerRef.current);
        setDisplay(text);
      }
    }, 30);
  };

  return (
    <div className="tpl-card tpl-type-stage">
      <span className="tpl-chart-eyebrow">Scramble Decode</span>
      <button
        type="button"
        className="tpl-scramble-btn"
        onMouseEnter={runScramble}
        onClick={runScramble}
      >
        {display}
      </button>
      <small className="tpl-chart-sub">Hover or click to trigger scramble lock-in.</small>
    </div>
  );
}
