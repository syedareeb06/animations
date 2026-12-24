import { useState } from 'react';
import './templates.css';

const DEFAULT_LOGOS = [
  'Northstar', 'Cloudloom', 'VektorLabs', 'Kiteflow', 'PulseGrid', 'Orbital', 'MarrowUI', 'Helios'
];

export default function LogoMarquee({
  title = 'Trusted by fast-moving product teams',
  logos = DEFAULT_LOGOS
}) {
  const [speed, setSpeed] = useState('normal');
  const durationMap = { slow: '34s', normal: '22s', fast: '12s' };
  const row = [...logos, ...logos];

  return (
    <div className="tpl-card tpl-marquee-card">
      <div className="tpl-chart-head">
        <span className="tpl-chart-eyebrow">{title}</span>
        <div className="tpl-segmented" role="tablist" aria-label="Marquee speed">
          {['slow', 'normal', 'fast'].map(s => (
            <button
              key={s}
              type="button"
              role="tab"
              aria-selected={speed === s}
              className={speed === s ? 'active' : ''}
              onClick={() => setSpeed(s)}
            >
              {s[0].toUpperCase() + s.slice(1)}
            </button>
          ))}
        </div>
      </div>

      <div className="tpl-marquee-viewport" aria-label="Partner logos">
        <div className="tpl-marquee-track" style={{ animationDuration: durationMap[speed] }}>
          {row.map((name, i) => (
            <div key={`${name}-${i}`} className="tpl-marquee-pill">
              <span className="tpl-marquee-mark" aria-hidden="true" />
              <span>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
