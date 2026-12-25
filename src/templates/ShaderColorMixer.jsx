import { useState } from 'react';
import './templates.css';

export default function ShaderColorMixer() {
  const [hueA, setHueA] = useState(198);
  const [hueB, setHueB] = useState(265);
  const [angle, setAngle] = useState(135);
  const [copied, setCopied] = useState(false);

  const grad = `linear-gradient(${angle}deg, hsl(${hueA} 92% 58%), hsl(${hueB} 88% 60%))`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`background: ${grad};`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="tpl-card tpl-cm-card">
      <div className="tpl-cm-swatch" style={{ background: grad }}>
        <span>Live Gradient Preview</span>
      </div>
      <div className="tpl-cm-controls">
        <label>
          <span>Color A ({hueA}°)</span>
          <input type="range" min={0} max={360} value={hueA} onChange={e => setHueA(Number(e.target.value))} />
        </label>
        <label>
          <span>Color B ({hueB}°)</span>
          <input type="range" min={0} max={360} value={hueB} onChange={e => setHueB(Number(e.target.value))} />
        </label>
        <label>
          <span>Angle ({angle}°)</span>
          <input type="range" min={0} max={360} value={angle} onChange={e => setAngle(Number(e.target.value))} />
        </label>
      </div>
      <button type="button" className="tpl-btn-sm" onClick={handleCopy}>
        {copied ? 'Copied CSS!' : 'Copy CSS Gradient'}
      </button>
    </div>
  );
}
