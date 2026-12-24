import { useState } from 'react';
import './templates.css';

const SOURCES = [
  { id: 1, title: 'WebGL Context Limits', domain: 'developer.mozilla.org', note: 'Browsers cap simultaneous active WebGL contexts around 8–16 per tab.' },
  { id: 2, title: 'IntersectionObserver API', domain: 'web.dev', note: 'Mounting heavy shaders only inside the viewport keeps scrolling at 60fps.' },
  { id: 3, title: 'CSS Backdrop Filter', domain: 'caniuse.com', note: 'Layered blur creates glass depth with GPU compositing.' }
];

export default function CitationChips() {
  const [active, setActive] = useState(1);
  const current = SOURCES.find(s => s.id === active) || SOURCES[0];

  return (
    <div className="tpl-card tpl-chart-card">
      <p className="tpl-cite-prose">
        Keeping off-screen WebGL canvases unmounted avoids hitting browser GPU context caps
        <button type="button" className={`tpl-cite-num ${active === 1 ? 'active' : ''}`} onClick={() => setActive(1)}>1</button>
        and pairs cleanly with viewport observers
        <button type="button" className={`tpl-cite-num ${active === 2 ? 'active' : ''}`} onClick={() => setActive(2)}>2</button>
        plus subtle frosted-glass overlays
        <button type="button" className={`tpl-cite-num ${active === 3 ? 'active' : ''}`} onClick={() => setActive(3)}>3</button>
        for crisp visual hierarchy.
      </p>

      <div className="tpl-cite-card">
        <div className="tpl-cite-meta">
          <span className="tpl-cite-num active">{current.id}</span>
          <strong>{current.title}</strong>
          <small>{current.domain}</small>
        </div>
        <p>{current.note}</p>
      </div>
    </div>
  );
}
