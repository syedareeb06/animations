import { useRef, useState } from 'react';
import './templates.css';

export default function ScrollProgressRail() {
  const scrollerRef = useRef(null);
  const [pct, setPct] = useState(0);

  const onScroll = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const max = Math.max(1, el.scrollHeight - el.clientHeight);
    setPct(Math.round((el.scrollTop / max) * 100));
  };

  return (
    <div className="tpl-card tpl-rail-card">
      <div className="tpl-chart-head">
        <span className="tpl-chart-eyebrow">Scroll Progress Demo</span>
        <strong style={{ color: '#38bdf8', fontSize: '0.88rem' }}>{pct}%</strong>
      </div>
      <div className="tpl-rail-track">
        <div className="tpl-rail-fill" style={{ width: `${pct}%` }} />
      </div>
      <div className="tpl-rail-scroll" ref={scrollerRef} onScroll={onScroll}>
        {[1, 2, 3, 4, 5].map(n => (
          <div key={n} className="tpl-rail-block">
            <strong>Section {n}</strong>
            <span>Scroll inside this box to animate the top progress rail cleanly with zero libraries.</span>
          </div>
        ))}
      </div>
    </div>
  );
}
